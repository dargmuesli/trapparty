export type TwinRelation = 'earlier' | 'later'

export interface TwinClue {
  name: string
  relation: TwinRelation
}

export interface TwinViewTwin {
  id: string
  since: number
  /** The twin's first initial, revealed a few minutes after pairing. */
  initial?: string
  clues: TwinClue[]
}

export interface TwinViewMatch {
  at: number
  name: string
  points: number
  symbol: string
  /** The twin's vibetype attendance, to open their contact card. */
  attendanceId?: string
}

export interface TwinView {
  /** The running round of the player's event, if one runs. */
  gameId?: number
  roundName?: string
  name: string
  searching: boolean
  /** Fewer players are searching than needed to hand out twins. */
  poolWaiting: boolean
  twins: TwinViewTwin[]
  matches: TwinViewMatch[]
}

export interface TwinScanResult {
  /** `stopped` when no round runs. */
  result: 'match' | 'miss' | 'self' | 'stopped'
  match?: TwinViewMatch
  view: TwinView
}

/** Totals over all rounds of an event. */
export interface TwinLeaderboard {
  entries: { name: string; points: number; twins: number }[]
  matchesTotal: number
}

export interface TwinFeedMatch {
  at: number
  names: [string, string]
  points: number
  symbol: string
}

/** Sent on the feed when a round starts or stops. */
export interface TwinFeedRound {
  gameId?: number
}

export interface TwinAdminGame {
  id: number
  name: string
  isActive: boolean
  players: number
  searching: number
  openTwins: number
  matches: number
}

export interface TwinAdminStatus {
  event: { id: number; name: string }
  games: TwinAdminGame[]
}
