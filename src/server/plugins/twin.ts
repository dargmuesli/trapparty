import { definePlugin } from 'nitro'

const ASSIGN_INTERVAL_MS = 30 * 1000

// re-pairs players whose twin went inactive even while nobody sends a request
export default definePlugin(() => {
  setInterval(async () => {
    try {
      for (const round of await twinRoundsActive())
        await twinStoreChange(round.id, () => {})
    } catch (error) {
      console.error('Twin assignment failed', error)
    }
  }, ASSIGN_INTERVAL_MS)
})
