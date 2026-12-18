import { randomUUID } from 'node:crypto'

import { createError } from 'nuxt/server'

import type { TwinFeedMatch, TwinFeedRound } from '../../shared/types/twin.ts'
import { twinAssign, twinStateCreate, type TwinState } from './twin.ts'

export interface TwinRound {
  id: number
  eventId: number
  name: string
  isActive: boolean
}

export interface TwinSession {
  eventId: number
  guestId: string
}

type TwinFeedListener = (
  message:
    | { event: 'match'; data: TwinFeedMatch }
    | { event: 'round'; data: TwinFeedRound },
) => void

// The server runs as a single instance, so the states it loaded stay authoritative and the database only persists them.
const states = new Map<number, TwinState>()
const listeners = new Map<number, Set<TwinFeedListener>>()
let queue: Promise<unknown> = Promise.resolve()

/** Runs one change at a time, so concurrent scans cannot lose each other's writes. */
export const twinQueue = <T>(task: () => Promise<T> | T) => {
  const run = queue.then(task)
  queue = run.catch(() => undefined)
  return run
}

const roundFromRow = (row: {
  id: number
  event_id: number
  name: string
  is_active: boolean
}): TwinRound => ({
  eventId: row.event_id,
  id: row.id,
  isActive: row.is_active,
  name: row.name,
})

export const twinRound = async (gameId: number) => {
  const [row] = await useDatabase()<
    { id: number; event_id: number; name: string; is_active: boolean }[]
  >`SELECT id, event_id, name, is_active FROM trapparty.game WHERE id = ${gameId} AND type = 'twin'`
  if (!row) throw createError({ status: 404, statusText: 'Unknown game' })
  return roundFromRow(row)
}

export const twinRounds = async (eventId: number) =>
  (
    await useDatabase()<
      { id: number; event_id: number; name: string; is_active: boolean }[]
    >`SELECT id, event_id, name, is_active FROM trapparty.game WHERE event_id = ${eventId} AND type = 'twin' ORDER BY id`
  ).map(roundFromRow)

export const twinRoundActive = async (eventId: number) =>
  (await twinRounds(eventId)).findLast((r) => r.isActive)

export const twinRoundsActive = async () =>
  (
    await useDatabase()<
      { id: number; event_id: number; name: string; is_active: boolean }[]
    >`SELECT id, event_id, name, is_active FROM trapparty.game WHERE type = 'twin' AND is_active`
  ).map(roundFromRow)

export const twinEventByVibetypeEventId = async (vibetypeEventId: string) => {
  const [row] = await useDatabase()<
    { id: number }[]
  >`SELECT id FROM trapparty.event WHERE vibetype_event_id = ${vibetypeEventId}`
  return row?.id
}

export const twinEventName = async (eventId: number) => {
  const [row] = await useDatabase()<
    { name: string }[]
  >`SELECT name FROM trapparty.event WHERE id = ${eventId}`
  return row?.name ?? '?'
}

export const twinStateLoad = async (gameId: number) => {
  const cached = states.get(gameId)
  if (cached) return cached

  const [row] = await useDatabase()<
    { state: TwinState }[]
  >`SELECT state FROM trapparty.game_twin WHERE game_id = ${gameId}`
  const state = row?.state ?? twinStateCreate()
  states.set(gameId, state)
  return state
}

export const twinStateSave = async (gameId: number, state: TwinState) => {
  states.set(gameId, state)
  const sql = useDatabase()
  await sql`
    INSERT INTO trapparty.game_twin (game_id, state) VALUES (${gameId}, ${sql.json(state as never)})
    ON CONFLICT (game_id) DO UPDATE SET state = EXCLUDED.state, updated_at = CURRENT_TIMESTAMP`
}

/** Applies a change to a round, hands out twins and persists the result. */
export const twinStoreChange = <T>(
  gameId: number,
  change: (state: TwinState) => T,
) =>
  twinQueue(async () => {
    const state = await twinStateLoad(gameId)
    const result = change(state)
    twinAssign({ idCreate: randomUUID, now: Date.now(), state })
    await twinStateSave(gameId, state)
    return result
  })

export const twinStatesForget = (gameIds: number[]) => {
  for (const id of gameIds) states.delete(id)
}

export const twinSession = async (token: unknown) => {
  const [row] =
    typeof token === 'string' && /^[0-9a-f-]{36}$/i.test(token)
      ? await useDatabase()<
          { event_id: number; guest_id: string }[]
        >`SELECT event_id, guest_id FROM trapparty.twin_session WHERE token = ${token}`
      : []
  if (!row) throw createError({ status: 401, statusText: 'Unknown session' })
  return { eventId: row.event_id, guestId: row.guest_id } as TwinSession
}

export const twinSessionCreate = async (session: TwinSession) => {
  const [row] = await useDatabase()<
    { token: string }[]
  >`INSERT INTO trapparty.twin_session (event_id, guest_id) VALUES (${session.eventId}, ${session.guestId}) RETURNING token`
  return row!.token
}

/** Records the first claim of a wristband and tells whether this was it. */
export const twinClaim = async (session: TwinSession) =>
  (
    await useDatabase()`
      INSERT INTO trapparty.twin_claim (event_id, guest_id) VALUES (${session.eventId}, ${session.guestId})
      ON CONFLICT DO NOTHING RETURNING guest_id`
  ).length > 0

export const twinUnclaim = async (session: TwinSession) => {
  const sql = useDatabase()
  await sql.begin((tx) => [
    tx`DELETE FROM trapparty.twin_claim WHERE event_id = ${session.eventId} AND guest_id = ${session.guestId}`,
    tx`DELETE FROM trapparty.twin_session WHERE event_id = ${session.eventId} AND guest_id = ${session.guestId}`,
  ])
}

export const twinFeedPush = (
  eventId: number,
  message: Parameters<TwinFeedListener>[0],
) => {
  for (const listener of listeners.get(eventId) ?? []) listener(message)
}

export const twinFeedListen = (eventId: number, listener: TwinFeedListener) => {
  const set = listeners.get(eventId) ?? new Set()
  set.add(listener)
  listeners.set(eventId, set)
  return () => set.delete(listener)
}
