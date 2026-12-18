import { createError, getQuery, readBody } from 'nuxt/server'

import type { TwinView } from '../../shared/types/twin.ts'
import type { VibetypeGuest } from './vibetype.ts'
import { twinView, type TwinState } from './twin.ts'
import type { TwinRound, TwinSession } from './twinStore.ts'

type H3Event = Parameters<typeof readBody>[0]

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export const twinUuid = (value: unknown, name: string) => {
  if (typeof value !== 'string' || !UUID_REGEX.test(value))
    throw createError({ status: 400, statusText: `${name} must be a UUID` })
  return value.toLowerCase()
}

export const twinGameId = (value: unknown) => {
  const id = Number(value)
  if (!Number.isSafeInteger(id))
    throw createError({ status: 400, statusText: 'gameId must be an integer' })
  return id
}

export const twinBody = async (event: H3Event) =>
  ((await readBody(event)) ?? {}) as Record<string, unknown>

export const twinQueryGameId = (event: H3Event) =>
  twinGameId(getQuery(event).gameId)

/** Adds a guest to a round or keeps their vibetype details current. */
export const twinPlayerUpdate = (state: TwinState, guest: VibetypeGuest) => {
  const player = (state.players[guest.guestId] ??= {
    guestId: guest.guestId,
    name: guest.name,
    searching: false,
    seenAt: Date.now(),
  })

  Object.assign(player, {
    arrivedAt: guest.arrivedAt,
    attendanceId: guest.attendanceId,
    checkedOut: guest.checkedOut,
    name: guest.name,
  })
}

/** The TrapParty event a vibetype guest belongs to. */
export const twinEventOf = async (guest: VibetypeGuest) => {
  const eventId = await twinEventByVibetypeEventId(guest.vibetypeEventId)
  if (eventId === undefined)
    throw createError({ status: 404, statusText: 'Unknown event' })
  return eventId
}

/** The session's running round, into which its player is brought when missing, e.g. after joining between rounds. */
export const twinContext = async (token: unknown) => {
  const session = await twinSession(token)
  const round = await twinRoundActive(session.eventId)

  if (round && !(await twinStateLoad(round.id)).players[session.guestId]) {
    const guest = await vibetypeGuestByGuestId(session.guestId)
    if (guest)
      await twinStoreChange(round.id, (s) => twinPlayerUpdate(s, guest))
  }

  return { round, session }
}

export const twinViewOf = async (
  session: TwinSession,
  round?: TwinRound,
): Promise<TwinView> => {
  const now = Date.now()

  if (round)
    return {
      ...twinView({
        guestId: session.guestId,
        now,
        state: await twinStateLoad(round.id),
      }),
      gameId: round.id,
      roundName: round.name,
    }

  // between rounds the latest round the player took part in still shows their matches
  for (const past of (await twinRounds(session.eventId)).reverse()) {
    const state = await twinStateLoad(past.id)
    if (state.players[session.guestId])
      return {
        ...twinView({ guestId: session.guestId, now, state }),
        poolWaiting: false,
        searching: false,
        twins: [],
      }
  }

  return {
    matches: [],
    name: '',
    poolWaiting: false,
    searching: false,
    twins: [],
  }
}
