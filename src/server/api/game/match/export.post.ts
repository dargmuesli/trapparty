import { createError, defineEventHandler, readBody } from 'nuxt/server'

import {
  assertAdminToken,
  getMatchConfig,
  getMatchTries,
} from '../../../utils/match'

type ExportFilterType = 'all' | 'success' | 'failed'

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as Record<string, unknown>

  const filterType = (body.filterType as ExportFilterType) || 'all'

  assertAdminToken(body.token)

  if (!['all', 'success', 'failed'].includes(filterType)) {
    throw createError({
      status: 400,
      statusText: 'Invalid filterType. Must be all, success, or failed',
    })
  }

  const config = await getMatchConfig()
  const tries = await getMatchTries()

  if (!config) {
    throw createError({
      status: 404,
      statusText: 'Game not configured',
    })
  }

  // Filter tries based on success/failure
  let filteredTries = tries
  if (filterType === 'success') {
    filteredTries = tries.filter((t) => t.value > 0)
  } else if (filterType === 'failed') {
    filteredTries = tries.filter((t) => t.value === 0)
  }

  const totalMatches = filteredTries.reduce(
    (acc, t) => acc + (typeof t.value === 'number' ? t.value : 0),
    0,
  )

  return {
    exportedAt: new Date().toISOString(),
    filterType,
    config,
    stats: {
      totalTries: filteredTries.length,
      totalMatches,
    },
    data: filteredTries.map((t) => ({
      playerA: t.a,
      playerB: t.b,
      timestamp: new Date(t.ts).toISOString(),
      matchValue: t.value,
      isSuccess: t.value > 0,
    })),
  }
})
