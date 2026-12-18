<template>
  <div
    class="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 bg-gray-950 p-4 text-center text-white"
  >
    <h1 class="text-4xl font-bold">{{ t('title') }}</h1>
    <p v-if="loading" class="text-xl">{{ t('loading') }}</p>
    <template v-else>
      <p v-if="error" class="rounded-xl bg-red-900 p-4">{{ error }}</p>
      <p class="rounded-xl bg-gray-800 p-4 text-lg">
        {{ store.twinToken ? t('noRound') : t('howToJoin') }}
      </p>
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
  howToJoin: Tippe dein eigenes Armband an oder öffne deinen Einladungslink, um mitzuspielen.
  noRound: Gerade läuft keine Runde. Diese Seite zeigt dein Spiel, sobald eine startet. Tippe dazu erneut dein Armband an oder lade die Seite neu.
  claimed: Dieses Armband gehört schon jemand anderem. Frag bitte die Gastgeber.
  failed: Anmeldung fehlgeschlagen. Öffne deinen Einladungslink oder tippe dein Armband an.
en:
  title: Trap Twin
  loading: Redirecting you …
  howToJoin: Tap your own wristband or open your invitation link to play.
  noRound: No round is running right now. This page shows your game as soon as one starts. Tap your wristband again or reload the page.
  claimed: This wristband already belongs to someone else. Please ask the hosts.
  failed: Sign-in failed. Open your invitation link or tap your wristband.
</i18n>
