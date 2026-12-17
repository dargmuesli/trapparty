import { createHash, timingSafeEqual } from 'node:crypto'

import { useStorage } from 'nitro/storage'
import { createError, useRuntimeConfig } from 'nuxt/server'

export interface GameConfig {
  startAt: string // ISO timestamp
  endAt: string // ISO timestamp
  players: string[] // invitation codes of currently participating players
  // A wristband carries a tag id instead of the invitation code, as a written tag can always be read and copied (maevsi/vibetype#989).
  tags?: Record<string, string> // tag id -> invitation code
  targetMatches: number // target number of matches by end
}

export interface MatchTry {
  a: string // invitation code
  b: string // other invitation code
  ts: number // timestamp (ms since epoch)
  value: number // awarded match value for this try (>= 0)
}

export const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export const isUuid = (id: unknown): id is string =>
  typeof id === 'string' && UUID_REGEX.test(id)

const digest = (value: string) => createHash('sha256').update(value).digest()

export const assertAdminToken = (token: unknown) => {
  const adminToken = useRuntimeConfig().trapparty?.admin?.token as
    string | undefined

  if (!adminToken) {
    throw createError({ status: 500, statusText: 'Admin token not configured' })
  }

  if (
    typeof token !== 'string' ||
    !timingSafeEqual(digest(token), digest(adminToken))
  ) {
    throw createError({
      status: 401,
      statusText: 'Unauthorized: invalid admin credentials',
    })
  }
}

export const getMatchConfig = async () =>
  (await useStorage('fs').getItem<GameConfig>('game:match:config')) || null

export const setMatchConfig = (config: GameConfig) =>
  useStorage('fs').setItem('game:match:config', config)

export const getMatchTries = async () =>
  (await useStorage('fs').getItem<MatchTry[]>('game:match:tries')) || []

export const setMatchTries = (tries: MatchTry[]) =>
  useStorage('fs').setItem('game:match:tries', tries)

export const sumMatches = (tries: MatchTry[]) =>
  tries.reduce((acc, t) => acc + (typeof t.value === 'number' ? t.value : 0), 0)

export const getMatchStats = (config: GameConfig, tries: MatchTry[]) => {
  const nowMs = Date.now()
  const elapsedMs = Math.max(nowMs - Date.parse(config.startAt), 0)
  const remainingMs = Math.max(Date.parse(config.endAt) - nowMs, 0)
  const tryRatePerMs = elapsedMs > 0 ? tries.length / elapsedMs : 0

  return {
    now: new Date(nowMs).toISOString(),
    startAt: config.startAt,
    endAt: config.endAt,
    triedCount: tries.length,
    matchesSoFar: sumMatches(tries),
    targetMatches: config.targetMatches,
    elapsedMs,
    remainingMs,
    expectedRemainingTries: tryRatePerMs * remainingMs,
  }
}
