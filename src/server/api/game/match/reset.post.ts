import { defineEventHandler, readBody } from 'nuxt/server'

import { assertAdminToken, setMatchTries } from '../../../utils/match'

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as Record<string, unknown>

  assertAdminToken(body.token)

  await setMatchTries([])

  return {
    ok: true,
    message: 'All match tries have been reset',
  }
})
