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

const date = (ms?: number) => (ms === undefined ? null : new Date(ms))
const ms = (value: Date | null) => value?.getTime() ?? undefined

export const twinStateLoad = async (gameId: number) => {
  const cached = states.get(gameId)
  if (cached) return cached

  const sql = useDatabase()
  const [players, pairs, clues, scans] = await Promise.all([
    sql<
      {
        guest_id: string
        attendance_id: string | null
        name: string
        arrived_at: Date | null
        checked_out: boolean
        searching: boolean
        seen_at: Date
      }[]
    >`SELECT guest_id, attendance_id, name, arrived_at, checked_out, searching, seen_at FROM trapparty.game_twin_player WHERE game_id = ${gameId}`,
    sql<
      {
        id: string
        guest_a: string
        guest_b: string
        symbol: string
        points: number
        created_at: Date
        matched_at: Date | null
        closed_at: Date | null
      }[]
    >`SELECT id, guest_a, guest_b, symbol, points, created_at, matched_at, closed_at FROM trapparty.game_twin_pair WHERE game_id = ${gameId} ORDER BY created_at, id`,
    sql<
      {
        pair_id: string
        by_guest_id: string
        name: string
        relation: 'earlier' | 'later'
      }[]
    >`SELECT c.pair_id, c.by_guest_id, c.name, c.relation FROM trapparty.game_twin_clue c JOIN trapparty.game_twin_pair p ON p.id = c.pair_id WHERE p.game_id = ${gameId} ORDER BY c.pair_id, c."position"`,
    sql<
      { guest_a: string; guest_b: string }[]
    >`SELECT s.guest_a, s.guest_b FROM trapparty.twin_scan s JOIN trapparty.game g ON g.event_id = s.event_id WHERE g.id = ${gameId}`,
  ])

  const state = twinStateCreate()
  for (const p of players)
    state.players[p.guest_id] = {
      guestId: p.guest_id,
      attendanceId: p.attendance_id ?? undefined,
      name: p.name,
      arrivedAt: ms(p.arrived_at),
      checkedOut: p.checked_out,
      searching: p.searching,
      seenAt: p.seen_at.getTime(),
    }
  const pairById = new Map<string, TwinState['pairs'][number]>()
  for (const p of pairs) {
    const pair = {
      id: p.id,
      a: p.guest_a,
      b: p.guest_b,
      symbol: p.symbol,
      createdAt: p.created_at.getTime(),
      points: p.points,
      matchedAt: ms(p.matched_at),
      closedAt: ms(p.closed_at),
      clues: [],
    }
    pairById.set(p.id, pair)
    state.pairs.push(pair)
  }
  for (const c of clues)
    pairById
      .get(c.pair_id)!
      .clues.push({ by: c.by_guest_id, name: c.name, relation: c.relation })
  state.scans = scans.map((s) => `${s.guest_a}|${s.guest_b}`)

  states.set(gameId, state)
  return state
}

/** Writes the round in one transaction: players and pairs are upserted, and clues and scans only ever grow. */
export const twinStateSave = async (gameId: number, state: TwinState) => {
  states.set(gameId, state)

  const players = Object.values(state.players).map((p) => ({
    game_id: gameId,
    guest_id: p.guestId,
    attendance_id: p.attendanceId ?? null,
    name: p.name,
    arrived_at: date(p.arrivedAt),
    checked_out: p.checkedOut ?? false,
    searching: p.searching,
    seen_at: new Date(p.seenAt),
  }))
  const pairs = state.pairs.map((p) => ({
    id: p.id,
    game_id: gameId,
    guest_a: p.a,
    guest_b: p.b,
    symbol: p.symbol,
    points: p.points,
    created_at: new Date(p.createdAt),
    matched_at: date(p.matchedAt),
    closed_at: date(p.closedAt),
  }))
  const clues = state.pairs.flatMap((p) =>
    p.clues.map((c, position) => ({
      pair_id: p.id,
      position,
      by_guest_id: c.by,
      name: c.name,
      relation: c.relation,
    })),
  )
  const scans = state.scans.map((s) => s.split('|') as [string, string])

  const sql = useDatabase()
  await sql.begin(async (tx) => {
    if (players.length)
      await tx`
        INSERT INTO trapparty.game_twin_player ${tx(players)}
        ON CONFLICT (game_id, guest_id) DO UPDATE SET
          attendance_id = EXCLUDED.attendance_id, name = EXCLUDED.name, arrived_at = EXCLUDED.arrived_at,
          checked_out = EXCLUDED.checked_out, searching = EXCLUDED.searching, seen_at = EXCLUDED.seen_at`
    if (pairs.length)
      await tx`
        INSERT INTO trapparty.game_twin_pair ${tx(pairs)}
        ON CONFLICT (id) DO UPDATE SET
          points = EXCLUDED.points, matched_at = EXCLUDED.matched_at, closed_at = EXCLUDED.closed_at`
    if (clues.length)
      await tx`INSERT INTO trapparty.game_twin_clue ${tx(clues)} ON CONFLICT DO NOTHING`
    if (scans.length)
      await tx`
        INSERT INTO trapparty.twin_scan (event_id, guest_a, guest_b)
        SELECT g.event_id, s.a, s.b
        FROM trapparty.game g, unnest(${scans.map((s) => s[0])}::UUID[], ${scans.map((s) => s[1])}::UUID[]) AS s(a, b)
        WHERE g.id = ${gameId}
        ON CONFLICT DO NOTHING`
  })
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
