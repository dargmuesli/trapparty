<template>
  <div class="mx-auto flex w-full max-w-md flex-1 flex-col gap-7">
    <h1 class="m-0 text-[34px] leading-[1.1] font-extrabold tracking-tight">
      {{ t('title') }}
    </h1>
    <p v-if="loading" class="m-0 text-center text-xl">{{ t('loading') }}</p>
    <template v-else>
      <TrTwinAlert v-if="error">{{ error }}</TrTwinAlert>
      <TrTwinState
        dashed
        :title="store.twinToken ? t('noRoundTitle') : t('howToJoinTitle')"
      >
        <template #icon>
          <svg
            v-if="store.twinToken"
            aria-hidden="true"
            class="size-13"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <svg
            v-else
            aria-hidden="true"
            class="size-13"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            viewBox="0 0 24 24"
          >
            <rect height="18" rx="5" width="10" x="7" y="3" />
            <path d="M12 8v3" />
            <path d="M3.5 9a6 6 0 0 0 0 6" />
            <path d="M20.5 9a6 6 0 0 1 0 6" />
          </svg>
        </template>
        {{ store.twinToken ? t('noRound') : t('howToJoin') }}
      </TrTwinState>
    </template>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
const store = useStore()
const localePath = useLocalePath()

const loading = ref(true)
const error = ref('')

const statusCode = (e: unknown) => (e as { statusCode?: number })?.statusCode

const redirect = async (view: TwinView) => {
  if (view.gameId !== undefined)
    await navigateTo(localePath({ path: `/game/${view.gameId}` }))
}

onMounted(async () => {
  try {
    if (store.twinToken) {
      try {
        const view = await $fetch<TwinView>('/api/twin/view', {
          method: 'POST',
          body: { token: store.twinToken },
        })
        await redirect(view)
        return
      } catch (e) {
        if (statusCode(e) !== 401) throw e
        store.twinTokenSet(undefined)
      }
    }

    const invitationCode =
      typeof route.query.ic === 'string' ? route.query.ic : undefined
    if (invitationCode) {
      const res = await $fetch<{ token: string; view: TwinView }>(
        '/api/twin/join',
        { method: 'POST', body: { invitationCode } },
      )
      store.twinTokenSet(res.token)
      await redirect(res.view)
    }
  } catch (e) {
    error.value = statusCode(e) === 409 ? t('claimed') : t('failed')
  } finally {
    loading.value = false
  }
})

const title = t('title')
useHeadDefault({ title })
</script>

<i18n lang="yaml">
de:
  title: Trap Twin
  loading: Du wirst weitergeleitet …
  howToJoinTitle: Mitspielen
  howToJoin: Tippe dein eigenes Armband an oder öffne deinen Einladungslink, um mitzuspielen.
  noRoundTitle: Noch keine Runde
  noRound: Lass diese Seite offen. Dein Spiel erscheint hier, sobald die Gastgeber eine Runde starten.
  claimed: Dieses Armband gehört schon jemand anderem. Frag bitte die Gastgeber.
  failed: Anmeldung fehlgeschlagen. Öffne deinen Einladungslink oder tippe dein Armband an.
en:
  title: Trap Twin
  loading: Redirecting you …
  howToJoinTitle: Join the game
  howToJoin: Tap your own wristband or open your invitation link to play.
  noRoundTitle: No round yet
  noRound: Keep this page open. Your game shows up here as soon as the hosts start a round.
  claimed: This wristband already belongs to someone else. Please ask the hosts.
  failed: Sign-in failed. Open your invitation link or tap your wristband.
</i18n>
