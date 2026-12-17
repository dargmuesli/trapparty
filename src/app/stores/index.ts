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

    const twinToken = ref<string | undefined>()

    const twinTokenSet = (token: string | undefined) =>
      (twinToken.value = token)

    return {
      invitationCode,
      participationData,
      participationDataSet,
      twinToken,
      twinTokenSet,
    }
  },
  { persist: true },
)
