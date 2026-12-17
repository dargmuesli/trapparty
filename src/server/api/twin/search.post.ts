import { defineEventHandler } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const { searching, token } = await twinBody(event)

  const guestId = await twinStoreChange((current) => {
    const id = twinSessionGuestId(current, token)
    current.state.players[id]!.searching = searching === true
    return id
  })

  return twinViewOf(guestId)
})
