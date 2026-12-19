<template>
  <div
    class="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-6 text-center"
  >
    <h1>{{ t('title') }}</h1>

    <!-- not joined -->
    <template v-if="!store.twinToken">
      <VioCardStateAlert v-if="error">{{ error }}</VioCardStateAlert>
      <button
        class="rounded-xl bg-pink-500 px-6 py-8 text-2xl font-bold text-white shadow-lg transition hover:bg-pink-600 active:scale-95 disabled:opacity-50"
        :disabled="busy || !attendanceId"
        type="button"
        @click="join"
      >
        {{ busy ? t('scanning') : t('mine') }}
      </button>
      <p class="text-gray-500 dark:text-gray-400">
        {{ t('invitationAlternative') }}
      </p>
    </template>

    <p v-else-if="busy" class="text-xl">{{ t('scanning') }}</p>

    <VioCardStateAlert v-else-if="error">{{ error }}</VioCardStateAlert>

    <template v-else-if="scan">
      <!-- match -->
      <div
        v-if="scan.result === 'match' && scan.match"
        class="flex flex-col items-center gap-4 rounded-lg bg-purple-800 p-6 text-white"
      >
        <p class="text-xl">{{ t('match') }}</p>
        <p class="text-9xl">{{ scan.match.symbol }}</p>
        <p class="text-4xl font-bold">{{ scan.match.name }}</p>
        <p class="text-2xl">{{ t('points', { count: scan.match.points }) }}</p>
        <VioLink
          v-if="scan.match.attendanceId"
          class="block w-full rounded-md bg-pink-500 px-4 py-3 text-2xl font-bold text-white"
          :is-colored="false"
          :to="vibetypeLink(scan.match.attendanceId)"
        >
          {{ t('connect') }}
        </VioLink>
        <VioButtonColored
          :aria-label="t('findNext')"
          class="w-full px-4 py-3 text-2xl font-bold"
          :disabled="busy"
          @click="findNext"
        >
          {{ t('findNext') }}
        </VioButtonColored>
      </div>

      <!-- miss -->
      <div v-else-if="scan.result === 'miss'" class="flex flex-col gap-3">
        <p class="text-4xl font-bold">{{ t('miss') }}</p>
        <ul class="flex list-none flex-col gap-3 p-0">
          <li v-for="(twin, i) in scan.view.twins" :key="twin.id">
            <VioCard class="text-left">
              <p class="text-xl font-bold">
                {{
                  twin.initial
                    ? t('twinInitial', { n: i + 1, initial: twin.initial })
                    : t('twinSoon', { n: i + 1 })
                }}
              </p>
              <p
                v-for="clue in twin.clues"
                :key="clue.name"
                class="text-sm text-gray-500 dark:text-gray-400"
              >
                {{
                  clue.relation === 'earlier'
                    ? t('earlier', { name: clue.name })
                    : t('later', { name: clue.name })
                }}
              </p>
            </VioCard>
          </li>
        </ul>
      </div>

      <!-- self -->
      <VioCardStateInfo v-else-if="scan.result === 'stopped'">
        {{ t('noRound') }}
      </VioCardStateInfo>

      <p v-else class="text-3xl font-bold">{{ t('self') }}</p>
    </template>

    <VioLink class="self-center" :to="backPath">
      {{ t('back') }}
    </VioLink>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
const store = useStore()
const config = useRuntimeConfig()
const localePath = useLocalePath()

const attendanceId = computed(() =>
  typeof route.query.attendance === 'string'
    ? route.query.attendance
    : undefined,
)
const busy = ref(false)
const error = ref('')
const scan = ref<TwinScanResult>()

const pathFor = (view?: TwinView) =>
  localePath({
    path: view?.gameId === undefined ? '/twin' : `/game/${view.gameId}`,
  })
const backPath = computed(() => pathFor(scan.value?.view))

const vibetypeLink = (id: string) =>
  `${config.public.trapparty.vibetypeUrl}/attendance/view/${id}`

const errorText = (e: unknown) => {
  const code = (e as { statusCode?: number })?.statusCode ?? 0
  if (code === 409) return t('claimed')
  if (code === 404) return t('unknown')
  if (code >= 500) return t('unavailable')
  return t('failed')
}

const doScan = async () => {
  if (!attendanceId.value) return
  busy.value = true
  error.value = ''
  try {
    const participation = store.participationData
    if (!store.twinToken && participation.role === 'player') {
      const res = await $fetch<{ token: string }>('/api/twin/join', {
        method: 'POST',
        body: { invitationCode: participation.invitationCode },
      })
      store.twinTokenSet(res.token)
    }
    if (!store.twinToken) return

    scan.value = await $fetch<TwinScanResult>('/api/twin/scan', {
      method: 'POST',
      body: { token: store.twinToken, attendanceId: attendanceId.value },
    })
  } catch (e) {
    if ((e as { statusCode?: number })?.statusCode === 401)
      store.twinTokenSet(undefined)
    else error.value = errorText(e)
  } finally {
    busy.value = false
  }
}

const join = async () => {
  busy.value = true
  error.value = ''
  try {
    const res = await $fetch<{ token: string; view?: TwinView }>(
      '/api/twin/join',
      {
        method: 'POST',
        body: { attendanceId: attendanceId.value },
      },
    )
    store.twinTokenSet(res.token)
    await navigateTo(pathFor(res.view))
  } catch (e) {
    error.value = errorText(e)
  } finally {
    busy.value = false
  }
}

const findNext = async () => {
  busy.value = true
  try {
    const view = await $fetch<TwinView>('/api/twin/search', {
      method: 'POST',
      body: { token: store.twinToken, searching: true },
    })
    await navigateTo(pathFor(view))
  } catch {
    error.value = t('failed')
  } finally {
    busy.value = false
  }
}

onMounted(doScan)

const title = t('title')
useHeadDefault({ title })
</script>

<i18n lang="yaml">
de:
  points: '+{count} Punkte'
  title: Trap Twin
  mine: Das ist mein Armband
  invitationAlternative: Alternativ öffne den Link aus deiner Einladung.
  scanning: Armband wird geprüft …
  match: Ihr seid Twins!
  connect: Auf vibetype verbinden
  findNext: Nächsten Twin finden
  miss: Nicht dein Twin
  noRound: Gerade läuft keine Runde.
  self: Das ist dein eigenes Armband.
  twinInitial: 'Twin {n}: {initial}…'
  twinSoon: 'Twin {n}: Initial bald sichtbar'
  earlier: 'Dein Twin kam früher als {name}.'
  later: 'Dein Twin kam später als {name}.'
  back: Zurück zu Trap Twin
  claimed: Dieses Armband gehört schon jemand anderem. Frag bitte die Gastgeber.
  failed: Das hat nicht geklappt. Versuche es nochmal.
  unavailable: Trap Twin erreicht vibetype gerade nicht. Sag bitte den Gastgebern Bescheid.
  unknown: Dieses Armband gehört zu keinem Gast dieser Party. Frag bitte die Gastgeber.
en:
  points: '+{count} points'
  title: Trap Twin
  mine: This is my wristband
  invitationAlternative: Or open the link from your invitation.
  scanning: Checking wristband …
  match: You are twins!
  connect: Connect on vibetype
  findNext: Find next twin
  miss: Not your twin
  noRound: No round is running right now.
  self: That's your own wristband.
  twinInitial: 'Twin {n}: {initial}…'
  twinSoon: 'Twin {n}: initial revealed soon'
  earlier: 'Your twin arrived earlier than {name}.'
  later: 'Your twin arrived later than {name}.'
  back: Back to Trap Twin
  claimed: This wristband already belongs to someone else. Please ask the hosts.
  failed: That did not work. Please try again.
  unavailable: Trap Twin can't reach vibetype right now. Please tell the hosts.
  unknown: This wristband doesn't belong to a guest of this party. Please ask the hosts.
</i18n>
