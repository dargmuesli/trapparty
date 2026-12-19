<template>
  <TrGameTwinAdmin v-if="isTwin" :game-id="+route.params.gameId!" />
  <VioButtonColored v-else :aria-label="t('nfcRead')" @click="nfcScan">
    {{ t('nfcRead') }}
  </VioButtonColored>
</template>

<script setup lang="ts">
import { getGameItem } from '~~/gql/documents/fragments/gameItem'
import { useGameByIdQuery } from '~~/gql/documents/queries/game/gameById'
import { useGameRandomFactsRoundCreateMutation } from '~~/gql/documents/mutations/game/gameRandomFactsRoundCreate'

definePageMeta({ robots: false })

const { t } = useI18n()
const route = useRoute()
const alertError = useAlertError()
const gameRandomFactsRoundCreateMutation =
  useGameRandomFactsRoundCreateMutation()

// queries
const gameByIdQuery = await useGameByIdQuery({
  gameId: +route.params.gameId!,
})

// data
const isTwin = computed(
  () => getGameItem(gameByIdQuery.data.value?.gameByRowId)?.type === 'twin',
)
const isNfcWritableErrorMessage = ref<string>()

// methods
const checkNfcErrors = async () => {
  if (!('NDEFReader' in window)) {
    return Promise.reject(Error('Web NFC is not supported!'))
  }

  if (!navigator.permissions) {
    return Promise.reject(Error('Navigator permissions are not supported!'))
  } else {
    const nfcPermissionStatus = await navigator.permissions.query({
      name: 'nfc' as PermissionName,
    })

    if (nfcPermissionStatus.state === 'granted') {
      return Promise.resolve()
    } else {
      return Promise.reject(Error(nfcPermissionStatus.state))
    }
  }
}
const gameRandomFactsRoundCreate = async ({
  gameId,
  invitationCode,
}: {
  gameId: number
  invitationCode: string
}) => {
  const result = await gameRandomFactsRoundCreateMutation.executeMutation({
    gameId,
    invitationCode,
  })

  if (result.error)
    alertError({ error: result.error, messageI18n: t('errorRoundCreate') })

  if (!result.data) return

  toast.success(t('roundCreateSuccess'))
}
const nfcScan = async () => {
  if (!route.params.gameId) return

  try {
    if (process.env.NODE_ENV === 'production') {
      const ndefReader = new NDEFReader()
      await ndefReader.scan()

      ndefReader.onreading = async (event) => {
        if (!route.params.gameId) return

        const decoder = new TextDecoder()

        for (const record of event.message.records) {
          await gameRandomFactsRoundCreate({
            gameId: +route.params.gameId,
            invitationCode: decoder.decode(record.data),
          })
        }
      }
    } else {
      await gameRandomFactsRoundCreate({
        gameId: +route.params.gameId,
        invitationCode: 'f10ea826-3c0d-11eb-805b-af16ca5c3a48',
      })
    }
  } catch (error) {
    alertError({
      ...(error instanceof Error ? { error } : {}),
      messageI18n: t('errorNfcScan'),
    })
  }
}

// lifecycle
onMounted(() => {
  checkNfcErrors().catch((err: Error) => {
    isNfcWritableErrorMessage.value = err.message
  })
})
</script>

<script lang="ts">
export default {
  name: 'IndexPage',
}
</script>

<i18n lang="yaml">
de:
  errorNfcScan: Es gab einen Fehler beim Scannen des NFC-Tags.
  errorRoundCreate: Es gab einen Fehler beim Erstellen der Runde.
  nfcRead: NFC scannen
  roundCreateSuccess: Neue Runde erstellt
en:
  errorNfcScan: There was an error scanning the NFC tag.
  errorRoundCreate: There was an error creating the round.
  nfcRead: Scan NFC
  roundCreateSuccess: New round created
</i18n>
