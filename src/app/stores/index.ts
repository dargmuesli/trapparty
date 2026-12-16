import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useStore = defineStore(
  'trapparty',
  () => {
    const participationData = ref<ParticipationData>({ role: 'watcher' })

    const participationDataSet = (participationDataNew: ParticipationData) =>
      (participationData.value = participationDataNew)

    const invitationCode = computed(() =>
      participationData.value.role === 'player'
        ? participationData.value.invitationCode
        : undefined,
    )

    return {
      invitationCode,
      participationData,
      participationDataSet,
    }
  },
  { persist: true },
)
