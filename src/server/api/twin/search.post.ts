import { createError, defineEventHandler } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const { searching, token } = await twinBody(event)
  const { round, session } = await twinContext(token)

  if (!round) throw createError({ status: 409, statusText: 'No round running' })

  await twinStoreChange(round.id, (state) => {
    const player = state.players[session.guestId]
    if (!player) return
    player.searching = searching === true
    player.seenAt = Date.now()
  })

  return twinViewOf(session, round)
})
