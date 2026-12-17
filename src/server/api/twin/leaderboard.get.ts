import { defineEventHandler } from 'nuxt/server'

export default defineEventHandler(async () =>
  twinLeaderboard((await twinStoreRead()).state),
)
