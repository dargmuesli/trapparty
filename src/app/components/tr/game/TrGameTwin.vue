<template>
  <div class="mx-auto flex w-full max-w-md flex-col gap-6 text-center">
    <div>
      <h1>{{ t('title') }}</h1>
      <p v-if="view?.roundName" class="text-xl">
        {{ view.roundName }}
      </p>
    </div>

    <!-- not joined -->
    <VioCardStateInfo v-if="!store.twinToken">
      {{ t('howToJoin') }}
    </VioCardStateInfo>

    <template v-else-if="view">
      <p class="text-xl">{{ t('hello', { name: view.name }) }}</p>

      <!-- latest match celebration -->
      <div
        v-if="!view.searching && lastMatch"
        class="flex flex-col items-center gap-2 rounded-lg bg-purple-800 p-6 text-white"
      >
        <p class="text-lg">{{ t('foundTwin') }}</p>
        <p class="text-8xl">{{ lastMatch.symbol }}</p>
        <p class="text-3xl font-bold">{{ lastMatch.name }}</p>
        <VioLink
          v-if="lastMatch.attendanceId"
          class="mt-2 block w-full rounded-md bg-pink-500 px-4 py-3 text-xl font-bold text-white"
          :is-colored="false"
          :to="vibetypeLink(lastMatch.attendanceId)"
        >
          {{ t('connect') }}
        </VioLink>
      </div>

      <!-- no round -->
      <VioCardStateInfo v-if="view.gameId === undefined">
        {{ t('noRound') }}
      </VioCardStateInfo>

      <!-- not searching -->
      <VioButtonColored
        v-else-if="!view.searching"
        :aria-label="lastMatch ? t('findNext') : t('find')"
        class="px-6 py-8 text-3xl font-bold"
        :disabled="busy"
        @click="search(true)"
      >
        {{ lastMatch ? t('findNext') : t('find') }}
      </VioButtonColored>

      <!-- searching -->
      <template v-else>
        <VioCardStateInfo v-if="view.poolWaiting">
          {{ t('waiting') }}
        </VioCardStateInfo>
        <template v-else>
          <p class="text-lg">{{ t('searching') }}</p>
          <ul class="flex list-none flex-col gap-3 p-0">
            <li v-for="(twin, i) in view.twins" :key="twin.id">
              <VioCard class="text-left">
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
        </template>
        <VioButtonColored
          :aria-label="t('stop')"
          class="self-center"
          :disabled="busy"
          :is-primary="false"
          @click="search(false)"
        >
          {{ t('stop') }}
        </VioButtonColored>
      </template>

      <!-- history -->
      <section v-if="view.matches.length" class="flex flex-col gap-2">
        <h2>{{ t('history') }}</h2>
        <VioCard
          v-for="match in [...view.matches].sort((a, b) => b.at - a.at)"
          :key="match.at"
        >
          <div class="flex items-center gap-3 text-left">
            <span class="text-4xl">{{ match.symbol }}</span>
            <span class="grow text-lg font-semibold">{{ match.name }}</span>
            <VioLink
              v-if="match.attendanceId"
              class="rounded-md bg-pink-500 px-3 py-2 text-sm font-bold text-white"
              :is-colored="false"
              :to="vibetypeLink(match.attendanceId)"
            >
              {{ t('connectShort') }}
            </VioLink>
          </div>
        </VioCard>
      </section>
    </template>

    <!-- live -->
    <section v-if="feed.length" class="flex flex-col gap-2">
      <h2>{{ t('live') }}</h2>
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
      <h2>{{ t('leaderboard') }}</h2>
      <p>{{ t('total', { count: leaderboard.matchesTotal }) }}</p>
      <ol class="flex list-none flex-col gap-1 p-0 text-left">
        <li v-for="(entry, i) in leaderboard.entries.slice(0, 10)" :key="i">
          <VioCard class="flex justify-between">
            <span>{{ `${i + 1}. ${entry.name}` }}</span>
            <span class="font-bold">{{
              t('points', { count: entry.points })
            }}</span>
          </VioCard>
        </li>
      </ol>
    </section>
  </div>
</template>

<script setup lang="ts">
const { gameId } = defineProps<{ gameId: number }>()

const { t } = useI18n()
const store = useStore()
const config = useRuntimeConfig()
const localePath = useLocalePath()
const { feed, leaderboard, round } = useTwinLive(() => gameId)

const view = ref<TwinView>()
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

const viewSet = async (v: TwinView) => {
  view.value = v
  // a new round started
  if (v.gameId !== undefined && v.gameId !== gameId)
    await navigateTo(localePath({ path: `/game/${v.gameId}` }))
}

const refresh = async () => {
  if (!store.twinToken) return
  try {
    await viewSet(
      await $fetch<TwinView>('/api/twin/view', {
        method: 'POST',
        body: { token: store.twinToken },
      }),
    )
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
    await viewSet(
      await $fetch<TwinView>('/api/twin/search', {
        method: 'POST',
        body: { token: store.twinToken, searching },
      }),
    )
  } catch (e) {
    if (isUnauthorized(e)) store.twinTokenSet(undefined)
  } finally {
    busy.value = false
  }
}

const onVisibility = () => {
  if (document.visibilityState === 'visible') refresh()
}

// a match elsewhere may have changed this player's own state
watch(feed, () => refresh())
// a round started or stopped
watch(round, () => refresh())

onMounted(async () => {
  await refresh()

  document.addEventListener('visibilitychange', onVisibility)
  timer = setInterval(() => {
    if (document.visibilityState === 'visible') refresh()
  }, 30_000)
})

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', onVisibility)
  clearInterval(timer)
})
</script>

<i18n lang="yaml">
de:
  title: Trap Twin
  noRound: Gerade läuft keine Runde.
  howToJoin: Öffne deinen Einladungslink oder tippe dein eigenes Armband an und wähle „Das ist mein Armband“.
  hello: 'Hi {name}!'
  foundTwin: Du hast deinen Twin gefunden!
  connect: Als Freund auf vibetype hinzufügen
  connectShort: Befreunden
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
  noRound: No round is running right now.
  howToJoin: Open your invitation link, or tap your own wristband and choose "This is my wristband".
  hello: 'Hi {name}!'
  foundTwin: You found your twin!
  connect: Add as friend on vibetype
  connectShort: Add friend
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
