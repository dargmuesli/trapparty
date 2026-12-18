import { createError, defineEventHandler } from 'nuxt/server'

import type { TwinScanResult } from '../../../shared/types/twin.ts'

export default defineEventHandler(async (event): Promise<TwinScanResult> => {
  const body = await twinBody(event)
  const scanned = await vibetypeGuestByAttendanceId(
    twinUuid(body.attendanceId, 'attendanceId'),
  )

  if (!scanned) throw createError({ status: 404, statusText: 'Unknown guest' })

  const { guestId, match, result } = await twinStoreChange((current) => {
    const scannerId = twinSessionGuestId(current, body.token)
    const { state } = current
    twinPlayerUpdate(state, scanned)

    if (scanned.guestId === scannerId)
      return { guestId: scannerId, result: 'self' as const }

    const now = Date.now()
    const pair = twinScan({
      now,
      scannedId: scanned.guestId,
      scannerId,
      state,
    })

    if (!pair) {
      twinClueAdd({ scanned, scannerId, state })
      return { guestId: scannerId, result: 'miss' as const }
    }

    twinFeedPush(current, {
      at: now,
      names: [state.players[pair.a]!.name, state.players[pair.b]!.name],
      points: pair.points,
      symbol: pair.symbol,
    })

    return {
      guestId: scannerId,
      match: twinMatchView(state, pair, scannerId),
      result: 'match' as const,
    }
  })

  return { match, result, view: await twinViewOf(guestId) }
})
