import { createError, readBody } from 'nuxt/server'

import type { VibetypeGuest } from './vibetype.ts'
import type { TwinState } from './twin.ts'

type H3Event = Parameters<typeof readBody>[0]

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export const twinUuid = (value: unknown, name: string) => {
  if (typeof value !== 'string' || !UUID_REGEX.test(value))
    throw createError({ status: 400, statusText: `${name} must be a UUID` })
  return value.toLowerCase()
}

export const twinBody = async (event: H3Event) =>
  ((await readBody(event)) ?? {}) as Record<string, unknown>

/** Keeps a known player's vibetype details current. */
export const twinPlayerUpdate = (state: TwinState, guest: VibetypeGuest) => {
  const player = state.players[guest.guestId]
  if (!player) return

  Object.assign(player, {
    arrivedAt: guest.arrivedAt,
    attendanceId: guest.attendanceId,
    checkedOut: guest.checkedOut,
    name: guest.name,
  })
}

export const twinViewOf = async (guestId: string) => {
  const { state } = await twinStoreRead()
  return twinView({ config: twinConfig(), guestId, now: Date.now(), state })
}
