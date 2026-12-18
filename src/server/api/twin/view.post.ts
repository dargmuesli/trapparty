import { defineEventHandler } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const { token } = await twinBody(event)
  const { round, session } = await twinContext(token)

  if (round) {
    // a player who joined before checking in becomes able to play once vibetype knows their arrival
    const known = (await twinStateLoad(round.id)).players[session.guestId]
    const guest = known?.attendanceId
      ? undefined
      : await vibetypeGuestByGuestId(session.guestId)

    await twinStoreChange(round.id, (state) => {
      if (guest) twinPlayerUpdate(state, guest)
      const player = state.players[session.guestId]
      if (player) player.seenAt = Date.now()
    })
  }

  return twinViewOf(session, round)
})
