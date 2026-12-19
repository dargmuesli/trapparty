import { createHash, timingSafeEqual } from 'node:crypto'

import { createError, defineEventHandler, useRuntimeConfig } from 'nuxt/server'

import type { TwinAdminStatus } from '../../../shared/types/twin.ts'

const digest = (value: string) => createHash('sha256').update(value).digest()

const isAdmin = (token: unknown) => {
  const adminToken = useRuntimeConfig().trapparty.admin.token
  return (
    !!adminToken &&
    typeof token === 'string' &&
    timingSafeEqual(digest(token), digest(adminToken))
  )
}

const status = async (eventId: number): Promise<TwinAdminStatus> => {
  const now = Date.now()
  const rounds = await twinRounds(eventId)

  return {
    event: { id: eventId, name: await twinEventName(eventId) },
    games: await Promise.all(
      rounds.map(async (round) => {
        const state = await twinStateLoad(round.id)
        return {
          id: round.id,
          isActive: round.isActive,
          matches: state.pairs.filter((p) => p.matchedAt).length,
          name: round.name,
          openTwins: state.pairs.filter(twinIsOpen).length,
          players: Object.keys(state.players).length,
          searching: Object.values(state.players).filter((p) =>
            twinIsActive(p, now, TWIN_CONFIG_DEFAULT),
          ).length,
        }
      }),
    ),
  }
}

/** Runs the given round alone, or none when no id is given. */
const activate = async (eventId: number, gameId?: number) => {
  const sql = useDatabase()
  await sql`
    UPDATE trapparty.game SET is_active = (id IS NOT DISTINCT FROM ${gameId ?? null}::INT)
    WHERE event_id = ${eventId} AND type = 'twin'`
  twinFeedPush(eventId, { data: { gameId }, event: 'round' })
}

export default defineEventHandler(async (event) => {
  const { action, attendanceId, gameId, token } = await twinBody(event)

  if (!isAdmin(token))
    throw createError({ status: 401, statusText: 'Unauthorized' })

  const round = await twinRound(twinGameId(gameId))
  const { eventId } = round

  await twinQueue(async () => {
    switch (action) {
      case 'status':
        return
      case 'start':
        return activate(eventId, round.id)
      case 'stop':
        return activate(eventId)
      // stops the running round and opens a fresh one with the same players and who already met
      case 'next': {
        const rounds = await twinRounds(eventId)
        const latest = rounds.at(-1)!
        const [created] = await useDatabase()<{ id: number }[]>`
          INSERT INTO trapparty.game (event_id, type, name, is_active)
          VALUES (${eventId}, 'twin', ${`Trap Twin ${rounds.length + 1}`}, FALSE)
          RETURNING id`
        await twinStateSave(
          created!.id,
          twinRoundNext(await twinStateLoad(latest.id)),
        )
        return activate(eventId, created!.id)
      }
      // lets a guest sign in by wristband again, e.g. after someone else claimed it
      case 'unclaim': {
        const guest = await vibetypeGuestByAttendanceId(
          twinUuid(attendanceId, 'attendanceId'),
        )
        if (!guest || (await twinEventOf(guest)) !== eventId)
          throw createError({ status: 404, statusText: 'Unknown guest' })
        return twinUnclaim({ eventId, guestId: guest.guestId })
      }
      // wipes every round's play and all sign-ins of the event, keeping the rounds themselves
      case 'reset': {
        const ids = (await twinRounds(eventId)).map((r) => r.id)
        const sql = useDatabase()
        await sql.begin((tx) => [
          tx`DELETE FROM trapparty.game_twin_player WHERE game_id = ANY(${ids})`,
          tx`DELETE FROM trapparty.twin_scan WHERE event_id = ${eventId}`,
          tx`DELETE FROM trapparty.twin_claim WHERE event_id = ${eventId}`,
          tx`DELETE FROM trapparty.twin_session WHERE event_id = ${eventId}`,
        ])
        twinStatesForget(ids)
        const running = await twinRoundActive(eventId)
        twinFeedPush(eventId, { data: { gameId: running?.id }, event: 'round' })
        return
      }
      default:
        throw createError({ status: 400, statusText: 'Unknown action' })
    }
  })

  return status(eventId)
})
