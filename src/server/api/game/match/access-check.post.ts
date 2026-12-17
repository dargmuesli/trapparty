import { defineEventHandler, readBody } from 'nuxt/server'

import { assertAdminToken } from '../../../utils/match'

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as Record<string, unknown>

  assertAdminToken(body.token)

  return {
    allowed: true,
  }
})
