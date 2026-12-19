import { createError, defineEventHandler } from 'nuxt/server'

import type { TwinScanResult } from '../../../shared/types/twin.ts'

export default defineEventHandler(async (event): Promise<TwinScanResult> => {
  const body = await twinBody(event)
  const { round, session } = await twinContext(body.token)

  if (!round) return { result: 'stopped', view: await twinViewOf(session) }

  const scanned = await vibetypeGuestByAttendanceId(
    twinUuid(body.attendanceId, 'attendanceId'),
  )

  if (!scanned || (await twinEventOf(scanned)) !== session.eventId)
    throw createError({ status: 404, statusText: 'Unknown guest' })

  const scannerId = session.guestId
  const { match, result } = await twinStoreChange(round.id, (state) => {
    twinPlayerUpdate(state, scanned)
    const scanner = state.players[scannerId]
    if (scanner) scanner.seenAt = Date.now()

    if (scanned.guestId === scannerId) return { result: 'self' as const }

    const now = Date.now()
    const pair = twinScan({ now, scannedId: scanned.guestId, scannerId, state })

    if (!pair) {
      twinClueAdd({ scanned, scannerId, state })
      return { result: 'miss' as const }
    }

    twinFeedPush(session.eventId, {
      data: {
        at: now,
        names: [state.players[pair.a]!.name, state.players[pair.b]!.name],
        points: pair.points,
        symbol: pair.symbol,
      },
      event: 'match',
    })

    return {
      match: twinMatchView(state, pair, scannerId),
      result: 'match' as const,
    }
  })

  return { match, result, view: await twinViewOf(session, round) }
})
