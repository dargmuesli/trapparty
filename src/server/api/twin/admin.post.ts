import { createError, defineEventHandler, useRuntimeConfig } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const { action, guestId, token } = await twinBody(event)
  const adminToken = useRuntimeConfig().trapparty.admin.token

  if (!adminToken || token !== adminToken)
    throw createError({ status: 401, statusText: 'Unauthorized' })

  switch (action) {
    case 'reset':
      await twinStoreReset()
      return { ok: true }
    // lets a guest sign in by wristband again, e.g. after someone else claimed it
    case 'unclaim': {
      const id = twinUuid(guestId, 'guestId')
      await twinStoreChange((current) => {
        current.claimed = current.claimed.filter((c) => c !== id)
        current.sessions = Object.fromEntries(
          Object.entries(current.sessions).filter(([, g]) => g !== id),
        )
      })
      return { ok: true }
    }
    default:
      throw createError({ status: 400, statusText: 'Unknown action' })
  }
})
