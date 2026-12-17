export interface TwinConfig {
  /** Nobody gets a twin before this many players are searching, so early birds cannot deduce each other. */
  poolMin: number
  /** A searching player without any interaction for this long gets a new twin, keeping the old one findable. */
  inactiveAfterMs: number
  /** Open twins per player: the current one plus the backlog. */
  openMax: number
}

export interface TwinPlayer {
  guestId: string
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
  matchedAt?: number
  closedAt?: number
}

export interface TwinState {
  players: Record<string, TwinPlayer>
  pairs: TwinPair[]
  /** Unordered guest id pairs that scanned each other, as they most likely know each other already. */
  scans: string[]
}

export const TWIN_CONFIG_DEFAULT: TwinConfig = {
  poolMin: 8,
  inactiveAfterMs: 5 * 60 * 1000,
  openMax: 3,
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
  if (active.length < config.poolMin) return created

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
