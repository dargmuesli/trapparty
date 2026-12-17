import { definePlugin } from 'nitro'

const ASSIGN_INTERVAL_MS = 30 * 1000

// re-pairs players whose twin went inactive even while nobody sends a request
export default definePlugin(() => {
  setInterval(() => {
    twinStoreChange(() => {}).catch((error) =>
      console.error('Twin assignment failed', error),
    )
  }, ASSIGN_INTERVAL_MS)
})
