import { defineEventHandler } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const { token } = await twinBody(event)

  // a player who joined before checking in becomes able to play once vibetype knows their arrival
  const known = await twinStoreRead()
  const knownId = twinSessionGuestId(known, token)
  const guest = known.state.players[knownId]?.attendanceId
    ? undefined
    : await vibetypeGuestByGuestId(knownId)

  const guestId = await twinStoreChange((current) => {
    const id = twinSessionGuestId(current, token)
    if (guest) twinPlayerUpdate(current.state, guest)
    return id
  })

  return twinViewOf(guestId)
})
