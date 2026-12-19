import type {
  TwinClue,
  TwinLeaderboard,
  TwinView,
  TwinViewMatch,
} from '../../shared/types/twin.ts'

export interface TwinConfig {
  /** A searching player without any interaction for this long gets a new twin, keeping the old one findable. */
  inactiveAfterMs: number
  /** Open twins per player: the current one plus the backlog. */
  openMax: number
  /** When a twin's first initial is revealed. */
  initialAfterMs: number
}

export interface TwinPlayer {
  guestId: string
  attendanceId?: string
  name: string
  arrivedAt?: number
  checkedOut?: boolean
  searching: boolean
  seenAt: number
}

export interface TwinPair {
  id: string
  a: string
  b: string
  symbol: string
  createdAt: number
  /** What finding each other is worth: the number of possible twins when the pair was made, so an obvious match in a small crowd counts little. */
  points: number
  matchedAt?: number
  closedAt?: number
  clues: (TwinClue & { by: string })[]
}

export interface TwinState {
  players: Record<string, TwinPlayer>
  pairs: TwinPair[]
  /** Unordered guest id pairs that scanned each other, as they most likely know each other already. */
  scans: string[]
}

export const TWIN_CONFIG_DEFAULT: TwinConfig = {
  inactiveAfterMs: 5 * 60 * 1000,
  openMax: 3,
  initialAfterMs: 3 * 60 * 1000,
}

export const TWIN_SYMBOLS = [
  '🦊',
  '🐙',
  '🦄',
  '🐝',
  '🦉',
  '🐢',
  '🦩',
  '🐳',
  '🦔',
  '🐸',
  '🦋',
  '🐧',
  '🦁',
  '🐌',
  '🦀',
  '🐼',
  '🦜',
  '🐞',
  '🦦',
  '🐲',
]

export const twinStateCreate = (): TwinState => ({
  players: {},
  pairs: [],
  scans: [],
})

const scanKey = (x: string, y: string) => (x < y ? `${x}|${y}` : `${y}|${x}`)

const isBetween = (pair: TwinPair, x: string, y: string) =>
  (pair.a === x && pair.b === y) || (pair.a === y && pair.b === x)

export const twinPartner = (pair: TwinPair, guestId: string) =>
  pair.a === guestId ? pair.b : pair.a

export const twinIsOpen = (pair: TwinPair) => !pair.matchedAt && !pair.closedAt

export const twinPairsOpen = (state: TwinState, guestId: string) =>
  state.pairs.filter(
    (p) => twinIsOpen(p) && (p.a === guestId || p.b === guestId),
  )

export const twinIsActive = (
  player: TwinPlayer | undefined,
  now: number,
  config: TwinConfig,
) =>
  !!player &&
  player.searching &&
  // only guests checked in at the party can be found
  player.arrivedAt !== undefined &&
  !player.checkedOut &&
  now - player.seenAt < config.inactiveAfterMs

const hasActiveTwin = (
  state: TwinState,
  guestId: string,
  now: number,
  config: TwinConfig,
) =>
  twinPairsOpen(state, guestId).some((p) =>
    twinIsActive(state.players[twinPartner(p, guestId)], now, config),
  )

const shuffle = <T>(items: T[], random: () => number) => {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}

const backlogTrim = (
  state: TwinState,
  guestId: string,
  now: number,
  config: TwinConfig,
) => {
  const open = twinPairsOpen(state, guestId).sort(
    (x, y) => x.createdAt - y.createdAt,
  )
  for (const pair of open.slice(0, Math.max(open.length - config.openMax, 0)))
    pair.closedAt = now
}

/** Gives every active player without an active twin a new one, preferring partners who need one too. Returns the created pairs. */
export const twinAssign = ({
  config = TWIN_CONFIG_DEFAULT,
  idCreate,
  now,
  random = Math.random,
  state,
}: {
  config?: TwinConfig
  idCreate: () => string
  now: number
  random?: () => number
  state: TwinState
}) => {
  const created: TwinPair[] = []
  const active = Object.values(state.players).filter((p) =>
    twinIsActive(p, now, config),
  )
  const scans = new Set(state.scans)

  for (const player of shuffle(active, random)) {
    if (hasActiveTwin(state, player.guestId, now, config)) continue

    const candidates = shuffle(
      active.filter(
        (q) =>
          q.guestId !== player.guestId &&
          !scans.has(scanKey(q.guestId, player.guestId)) &&
          !state.pairs.some((p) => isBetween(p, q.guestId, player.guestId)),
      ),
      random,
    )
      .map((q) => ({
        q,
        needs: !hasActiveTwin(state, q.guestId, now, config),
        open: twinPairsOpen(state, q.guestId).length,
      }))
      // a stable sort keeps the shuffled order among equals
      .sort((x, y) => Number(y.needs) - Number(x.needs) || x.open - y.open)

    const partner = candidates[0]?.q
    if (!partner) continue

    const symbolsUsed = new Set(
      [
        ...twinPairsOpen(state, player.guestId),
        ...twinPairsOpen(state, partner.guestId),
      ].map((p) => p.symbol),
    )
    const symbols = TWIN_SYMBOLS.filter((s) => !symbolsUsed.has(s))
    const pair: TwinPair = {
      id: idCreate(),
      a: player.guestId,
      b: partner.guestId,
      symbol:
        symbols[Math.floor(random() * symbols.length)] ?? TWIN_SYMBOLS[0]!,
      createdAt: now,
      points: active.length - 1,
      clues: [],
    }

    state.pairs.push(pair)
    created.push(pair)
    backlogTrim(state, player.guestId, now, config)
    backlogTrim(state, partner.guestId, now, config)
  }

  return created
}

/** Records a scan and returns the matched pair, if the two were open twins. A match ends the search for both until they ask for the next twin. */
export const twinScan = ({
  now,
  scannedId,
  scannerId,
  state,
}: {
  now: number
  scannedId: string
  scannerId: string
  state: TwinState
}) => {
  if (scannedId === scannerId) return undefined

  const key = scanKey(scannedId, scannerId)
  if (!state.scans.includes(key)) state.scans.push(key)

  const pair = state.pairs.find(
    (p) => twinIsOpen(p) && isBetween(p, scannedId, scannerId),
  )
  if (!pair) return undefined

  pair.matchedAt = now
  for (const id of [scannedId, scannerId]) {
    const player = state.players[id]
    if (player) player.searching = false
  }

  return pair
}

/** Tells the scanner, for each open twin, whether the twin arrived earlier or later than the scanned guest. */
export const twinClueAdd = ({
  scanned,
  scannerId,
  state,
}: {
  scanned: { arrivedAt?: number; name: string }
  scannerId: string
  state: TwinState
}) => {
  if (scanned.arrivedAt === undefined) return

  for (const pair of twinPairsOpen(state, scannerId)) {
    const arrivedAt = state.players[twinPartner(pair, scannerId)]?.arrivedAt
    if (arrivedAt === undefined || arrivedAt === scanned.arrivedAt) continue

    pair.clues.push({
      by: scannerId,
      name: scanned.name,
      relation: arrivedAt < scanned.arrivedAt ? 'earlier' : 'later',
    })
  }
}

export const twinMatchView = (
  state: TwinState,
  pair: TwinPair,
  guestId: string,
): TwinViewMatch => {
  const partner = state.players[twinPartner(pair, guestId)]
  return {
    at: pair.matchedAt ?? 0,
    attendanceId: partner?.attendanceId,
    name: partner?.name ?? '?',
    points: pair.points,
    symbol: pair.symbol,
  }
}

export const twinView = ({
  config = TWIN_CONFIG_DEFAULT,
  guestId,
  now,
  state,
}: {
  config?: TwinConfig
  guestId: string
  now: number
  state: TwinState
}): TwinView => {
  const player = state.players[guestId]
  const mine = state.pairs.filter((p) => p.a === guestId || p.b === guestId)

  return {
    matches: mine
      .filter((p) => p.matchedAt)
      .sort((x, y) => y.matchedAt! - x.matchedAt!)
      .map((p) => twinMatchView(state, p, guestId)),
    name: player?.name ?? '?',
    poolWaiting:
      Object.values(state.players).filter((p) => twinIsActive(p, now, config))
        .length < 2,
    searching: !!player?.searching,
    twins: mine
      .filter(twinIsOpen)
      .sort((x, y) => y.createdAt - x.createdAt)
      .map((p) => ({
        clues: p.clues
          .filter((c) => c.by === guestId)
          .map(({ name, relation }) => ({ name, relation })),
        id: p.id,
        initial:
          now - p.createdAt >= config.initialAfterMs
            ? state.players[twinPartner(p, guestId)]?.name
                .charAt(0)
                .toUpperCase()
            : undefined,
        since: p.createdAt,
      })),
  }
}

/** Totals over the given rounds, listing only players with a match, as listing everyone would reveal who is playing. */
export const twinLeaderboard = (states: TwinState[]): TwinLeaderboard => {
  const totals = new Map<
    string,
    { name: string; points: number; twins: number }
  >()
  let matchesTotal = 0

  for (const state of states)
    for (const pair of state.pairs.filter((p) => p.matchedAt)) {
      matchesTotal++
      for (const id of [pair.a, pair.b]) {
        const total = totals.get(id) ?? { name: '?', points: 0, twins: 0 }
        totals.set(id, {
          name: state.players[id]?.name ?? total.name,
          points: total.points + pair.points,
          twins: total.twins + 1,
        })
      }
    }

  return {
    entries: [...totals.values()]
      .sort((x, y) => y.points - x.points)
      .slice(0, 10),
    matchesTotal,
  }
}

/** Starts the next round with the same players, who keep searching if they did, and the knowledge of who already met. */
export const twinRoundNext = (state?: TwinState): TwinState => ({
  pairs: [],
  players: structuredClone(state?.players ?? {}),
  scans: [...(state?.scans ?? [])],
})
