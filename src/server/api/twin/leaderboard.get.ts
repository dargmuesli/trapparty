import { defineEventHandler } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const { eventId } = await twinRound(twinQueryGameId(event))
  const rounds = await twinRounds(eventId)
  return twinLeaderboard(
    await Promise.all(rounds.map((r) => twinStateLoad(r.id))),
  )
})
