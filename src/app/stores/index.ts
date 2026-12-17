import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useStore = defineStore(
  'trapparty',
  () => {
    const participationData = ref<ParticipationData>({ role: 'watcher' })

    const participationDataSet = (participationDataNew: ParticipationData) =>
      (participationData.value = participationDataNew)

    const twinToken = ref<string | undefined>()

    const twinTokenSet = (token: string | undefined) =>
      (twinToken.value = token)

    return {
      participationData,
      participationDataSet,
      twinToken,
      twinTokenSet,
    }
  },
  { persist: true },
)
