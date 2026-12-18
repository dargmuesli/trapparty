<template>
  <div
    class="mx-auto flex min-h-screen max-w-md flex-col gap-6 bg-gray-950 p-4 text-center text-white"
  >
    <h1 class="text-4xl font-bold">{{ t('title') }}</h1>

    <!-- not joined -->
    <div v-if="!store.twinToken" class="flex flex-col gap-4">
      <p v-if="joining" class="text-xl">{{ t('joining') }}</p>
      <template v-else>
        <p v-if="error" class="rounded-xl bg-red-900 p-4">{{ error }}</p>
        <p class="rounded-xl bg-gray-800 p-4 text-lg">{{ t('howToJoin') }}</p>
      </template>
    </div>

    <template v-else-if="view">
      <p class="text-xl">{{ t('hello', { name: view.name }) }}</p>

      <!-- latest match celebration -->
      <div
        v-if="!view.searching && lastMatch"
        class="flex flex-col items-center gap-2 rounded-3xl bg-purple-900 p-6"
      >
        <p class="text-lg">{{ t('foundTwin') }}</p>
        <p class="text-8xl">{{ lastMatch.symbol }}</p>
        <p class="text-3xl font-bold">{{ lastMatch.name }}</p>
        <a
          v-if="lastMatch.attendanceId"
          class="mt-2 block w-full rounded-2xl bg-pink-500 px-6 py-4 text-xl font-bold"
          :href="vibetypeLink(lastMatch.attendanceId)"
        >
          {{ t('connect') }}
        </a>
      </div>

      <!-- not searching -->
      <button
        v-if="!view.searching"
        class="rounded-3xl bg-green-500 px-6 py-8 text-3xl font-bold text-black disabled:opacity-50"
        :disabled="busy"
        @click="search(true)"
      >
        {{ lastMatch ? t('findNext') : t('find') }}
      </button>

      <!-- searching -->
      <template v-else>
        <p v-if="view.poolWaiting" class="rounded-3xl bg-gray-800 p-6 text-xl">
          {{ t('waiting') }}
        </p>
        <template v-else>
          <p class="text-lg">{{ t('searching') }}</p>
          <ul class="flex flex-col gap-3">
            <li
              v-for="(twin, i) in view.twins"
              :key="twin.id"
              class="rounded-2xl bg-gray-800 p-4 text-left"
            >
              <p class="text-2xl font-bold">
                {{
                  twin.initial
                    ? t('twinInitial', { n: i + 1, initial: twin.initial })
                    : t('twinSoon', { n: i + 1 })
                }}
              </p>
              <p
                v-for="clue in twin.clues"
                :key="clue.name"
                class="text-sm opacity-80"
              >
                {{
                  clue.relation === 'earlier'
                    ? t('earlier', { name: clue.name })
                    : t('later', { name: clue.name })
                }}
              </p>
            </li>
          </ul>
        </template>
        <button
          class="self-center rounded-xl px-4 py-3 text-sm underline opacity-70"
          :disabled="busy"
          @click="search(false)"
        >
          {{ t('stop') }}
        </button>
      </template>

      <!-- history -->
      <section v-if="view.matches.length" class="flex flex-col gap-2">
        <h2 class="text-2xl font-bold">{{ t('history') }}</h2>
        <div
          v-for="match in [...view.matches].sort((a, b) => b.at - a.at)"
          :key="match.at"
          class="flex items-center gap-3 rounded-2xl bg-gray-800 p-3 text-left"
        >
          <span class="text-4xl">{{ match.symbol }}</span>
          <span class="grow text-lg font-semibold">{{ match.name }}</span>
          <a
            v-if="match.attendanceId"
            class="rounded-xl bg-pink-500 px-3 py-2 text-sm font-bold"
            :href="vibetypeLink(match.attendanceId)"
          >
            {{ t('connectShort') }}
          </a>
        </div>
      </section>
    </template>

    <!-- live -->
    <section v-if="feed.length" class="flex flex-col gap-2">
      <h2 class="text-2xl font-bold">{{ t('live') }}</h2>
      <p v-for="match in feed" :key="match.at + match.symbol" class="text-lg">
        {{ match.symbol }}
        {{
          t('foundEachOther', {
            a: match.names[0],
            b: match.names[1],
            points: match.points,
          })
        }}
      </p>
    </section>

    <section v-if="leaderboard" class="flex flex-col gap-2">
      <h2 class="text-2xl font-bold">{{ t('leaderboard') }}</h2>
      <p>{{ t('total', { count: leaderboard.matchesTotal }) }}</p>
      <ol class="flex flex-col gap-1 text-left">
        <li
          v-for="(entry, i) in leaderboard.entries.slice(0, 10)"
          :key="i"
          class="flex justify-between rounded-xl bg-gray-800 px-4 py-2"
        >
          <span>{{ `${i + 1}. ${entry.name}` }}</span>
          <span class="font-bold">{{
            t('points', { count: entry.points })
          }}</span>
        </li>
      </ol>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
const store = useStore()
const config = useRuntimeConfig()
const { feed, leaderboard } = useTwinLive()

const view = ref<TwinView>()
const error = ref('')
const joining = ref(false)
const busy = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

const lastMatch = computed(() =>
  view.value?.matches.reduce<TwinViewMatch | undefined>(
    (latest, m) => (!latest || m.at > latest.at ? m : latest),
    undefined,
  ),
)

const vibetypeLink = (attendanceId: string) =>
  `${config.public.trapparty.vibetypeUrl}/attendance/view/${attendanceId}`

const isUnauthorized = (e: unknown) =>
  (e as { statusCode?: number })?.statusCode === 401

const refresh = async () => {
  if (!store.twinToken) return
  try {
    view.value = await $fetch<TwinView>('/api/twin/view', {
      method: 'POST',
      body: { token: store.twinToken },
    })
  } catch (e) {
    if (isUnauthorized(e)) {
      store.twinTokenSet(undefined)
      view.value = undefined
    }
  }
}

const search = async (searching: boolean) => {
  busy.value = true
  try {
    view.value = await $fetch<TwinView>('/api/twin/search', {
      method: 'POST',
      body: { token: store.twinToken, searching },
    })
  } catch (e) {
    if (isUnauthorized(e)) store.twinTokenSet(undefined)
  } finally {
    busy.value = false
  }
}

const join = async (invitationCode: string) => {
  joining.value = true
  error.value = ''
  try {
    const res = await $fetch<{ token: string; view: TwinView }>(
      '/api/twin/join',
      { method: 'POST', body: { invitationCode } },
    )
    store.twinTokenSet(res.token)
    view.value = res.view
  } catch (e) {
    const code = (e as { statusCode?: number })?.statusCode
    error.value = code === 409 ? t('claimed') : t('joinFailed')
  } finally {
    joining.value = false
  }
}

const onVisibility = () => {
  if (document.visibilityState === 'visible') refresh()
}

// a match elsewhere may have changed this player's own state
watch(feed, () => refresh())

onMounted(async () => {
  const pd = store.participationData
  const invitationCode =
    (typeof route.query.ic === 'string' ? route.query.ic : undefined) ||
    (pd.role === 'player' ? pd.invitationCode : undefined)

  if (store.twinToken) await refresh()
  if (!store.twinToken && invitationCode) await join(invitationCode)

  document.addEventListener('visibilitychange', onVisibility)
  timer = setInterval(() => {
    if (document.visibilityState === 'visible') refresh()
  }, 30_000)
})

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', onVisibility)
  clearInterval(timer)
})

const title = t('title')
useHeadDefault({ title })
</script>

<i18n lang="yaml">
de:
  title: Trap Twin
  joining: Du wirst angemeldet …
  howToJoin: Öffne deinen Einladungslink oder tippe dein eigenes Armband an und wähle „Das ist mein Armband“.
  claimed: Dieses Armband gehört schon jemand anderem. Frag bitte die Gastgeber.
  joinFailed: Anmeldung fehlgeschlagen. Öffne deinen Einladungslink oder tippe dein Armband an.
  hello: 'Hi {name}!'
  foundTwin: Du hast deinen Twin gefunden!
  connect: Auf vibetype verbinden
  connectShort: vibetype
  find: Finde meinen Twin
  findNext: Nächsten Twin finden
  waiting: Wir warten auf weitere Mitspieler. Es geht gleich los!
  searching: Tippe Armbänder an, um deinen Twin zu finden.
  twinInitial: 'Twin {n}: {initial}…'
  twinSoon: 'Twin {n}: Initial bald sichtbar'
  earlier: 'Dein Twin kam früher als {name}.'
  later: 'Dein Twin kam später als {name}.'
  stop: Aufhören zu spielen
  history: Deine Twins
  live: Live
  foundEachOther: '{a} & {b} haben sich gefunden (+{points})'
  points: '{count} Punkte'
  leaderboard: Bestenliste
  total: '{count} Twins heute Nacht gefunden'
en:
  title: Trap Twin
  joining: Signing you in …
  howToJoin: Open your invitation link, or tap your own wristband and choose "This is my wristband".
  claimed: This wristband already belongs to someone else. Please ask the hosts.
  joinFailed: Sign-in failed. Open your invitation link or tap your wristband.
  hello: 'Hi {name}!'
  foundTwin: You found your twin!
  connect: Connect on vibetype
  connectShort: vibetype
  find: Find my twin
  findNext: Find next twin
  waiting: Waiting for more players. We start soon!
  searching: Tap wristbands to find your twin.
  twinInitial: 'Twin {n}: {initial}…'
  twinSoon: 'Twin {n}: initial revealed soon'
  earlier: 'Your twin arrived earlier than {name}.'
  later: 'Your twin arrived later than {name}.'
  stop: Stop playing
  history: Your twins
  live: Live
  foundEachOther: '{a} & {b} found each other (+{points})'
  points: '{count} points'
  leaderboard: Leaderboard
  total: '{count} twins found tonight'
</i18n>
