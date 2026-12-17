import { randomUUID } from 'node:crypto'

import { useStorage } from 'nitro/storage'
import { createError, useRuntimeConfig } from 'nuxt/server'

import type { TwinFeedMatch } from '../../shared/types/twin.ts'
import {
  TWIN_CONFIG_DEFAULT,
  twinAssign,
  twinStateCreate,
  type TwinConfig,
  type TwinState,
} from './twin.ts'

// the pool minimum is configurable to allow testing with only a few phones
export const twinConfig = (): TwinConfig => ({
  ...TWIN_CONFIG_DEFAULT,
  poolMin: Number(useRuntimeConfig().trapparty.twin.poolMin),
})

interface TwinStoreData {
  state: TwinState
  /** Session token to guest id. */
  sessions: Record<string, string>
  /** Guest ids whose wristband was tapped to sign in, which is allowed once, as anyone can tap any band. */
  claimed: string[]
  feed: TwinFeedMatch[]
}

const STORAGE_KEY = 'game:twin'
const FEED_REPLAY = 10

let data: TwinStoreData | undefined
let queue: Promise<unknown> = Promise.resolve()
const listeners = new Set<(match: TwinFeedMatch) => void>()

const load = async () => {
  data ??= (await useStorage('fs').getItem<TwinStoreData>(STORAGE_KEY)) ?? {
    claimed: [],
    feed: [],
    sessions: {},
    state: twinStateCreate(),
  }
  return data
}

/** Runs one change at a time against the state, then assigns twins and saves, so concurrent scans cannot lose each other's writes. */
export const twinStoreChange = <T>(change: (data: TwinStoreData) => T) => {
  const run = queue.then(async () => {
    const current = await load()
    const result = await change(current)
    twinAssign({
      config: twinConfig(),
      idCreate: randomUUID,
      now: Date.now(),
      state: current.state,
    })
    await useStorage('fs').setItem(STORAGE_KEY, current)
    return result
  })
  queue = run.catch(() => undefined)
  return run
}

export const twinStoreRead = () => queue.then(load)

export const twinStoreReset = () =>
  twinStoreChange((current) => {
    Object.assign(current, {
      claimed: [],
      feed: [],
      sessions: {},
      state: twinStateCreate(),
    } satisfies TwinStoreData)
  })

export const twinSessionGuestId = (current: TwinStoreData, token?: unknown) => {
  const guestId =
    typeof token === 'string' ? current.sessions[token] : undefined
  const player = guestId ? current.state.players[guestId] : undefined
  if (!guestId || !player)
    throw createError({ status: 401, statusText: 'Unknown session' })

  player.seenAt = Date.now()
  return guestId
}

export const twinFeedPush = (current: TwinStoreData, match: TwinFeedMatch) => {
  current.feed = [...current.feed, match].slice(-FEED_REPLAY)
  for (const listener of listeners) listener(match)
}

export const twinFeedListen = (listener: (match: TwinFeedMatch) => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
