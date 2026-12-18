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
  name: string
  searching: boolean
  /** Fewer players are searching than needed to hand out twins. */
  poolWaiting: boolean
  twins: TwinViewTwin[]
  matches: TwinViewMatch[]
}

export interface TwinScanResult {
  result: 'match' | 'miss' | 'self'
  match?: TwinViewMatch
  view: TwinView
}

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
