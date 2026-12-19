<template>
  <div class="mx-auto flex w-full max-w-md flex-1 flex-col gap-7">
    <section class="flex flex-col gap-1.5">
      <h1 class="m-0 text-[34px] leading-[1.1] font-extrabold tracking-tight">
        {{ t('title') }}
      </h1>
      <p
        v-if="view?.roundName && view.roundName !== t('title')"
        class="m-0 text-sm text-gray-600 dark:text-neutral-400"
      >
        {{ view.roundName }}
      </p>
      <p
        v-if="store.twinToken && view"
        class="m-0 text-[17px] text-gray-600 dark:text-neutral-400"
      >
        {{
          view.gameId === undefined
            ? t('hello', { name: view.name })
            : t('helloPoints', { name: view.name }, points)
        }}
      </p>
    </section>

    <!-- not joined -->
    <TrTwinState v-if="!store.twinToken" dashed :title="t('howToJoinTitle')">
      <template #icon>
        <svg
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
      {{ t('howToJoin') }}
    </TrTwinState>

    <template v-else-if="view">
      <!-- no round -->
      <TrTwinState
        v-if="view.gameId === undefined"
        dashed
        :title="t('noRoundTitle')"
      >
        <template #icon>
          <svg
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
        </template>
        {{ t('noRound') }}
      </TrTwinState>

      <!-- not searching -->
      <section v-else-if="!view.searching" class="flex flex-col gap-3">
        <TrTwinButton arrow :disabled="busy" @click="search(true)">
          {{ view.matches.length ? t('findNext') : t('find') }}
        </TrTwinButton>
        <p class="m-0 text-center text-sm text-gray-600 dark:text-neutral-400">
          {{ t('findHint') }}
        </p>
      </section>

      <!-- searching -->
      <template v-else>
        <TrTwinState v-if="view.poolWaiting" dashed :title="t('waitingTitle')">
          <template #icon>
            <svg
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
          </template>
          {{ t('waiting') }}
        </TrTwinState>
        <template v-else>
          <section class="flex items-center gap-3.5">
            <span
              class="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#d4f73a] text-[#161616]"
            >
              <svg
                aria-hidden="true"
                class="size-6"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 8.5a6 6 0 0 1 0 7" />
                <path d="M9.5 6a10 10 0 0 1 0 12" />
                <path d="M13 3.5a14 14 0 0 1 0 17" />
              </svg>
            </span>
            <div class="flex flex-col gap-0.5">
              <p class="m-0 text-xl font-bold">{{ t('searchingTitle') }}</p>
              <p
                class="m-0 text-[15px] leading-snug text-gray-600 dark:text-neutral-400"
              >
                {{ t('searching') }}
              </p>
            </div>
          </section>
          <ul class="m-0 flex list-none flex-col gap-3 p-0">
            <li
              v-for="(twin, i) in view.twins"
              :key="twin.id"
              class="flex flex-col gap-3.5 rounded-2xl border border-gray-200 bg-gray-100 p-4.5 dark:border-[#2e2e2e] dark:bg-[#1f1f1f]"
            >
              <div class="flex items-center gap-3.5">
                <span
                  class="flex size-14 shrink-0 items-center justify-center rounded-[14px] bg-gray-200 text-[28px] font-extrabold dark:bg-[#2a2a2a]"
                >
                  {{ twin.initial ?? '?' }}
                </span>
                <div class="flex flex-col gap-0.5">
                  <span
                    class="text-[13px] font-bold tracking-[0.08em] text-gray-600 uppercase dark:text-neutral-400"
                  >
                    {{ t('twinLabel', { n: i + 1 }) }}
                  </span>
                  <span class="text-[17px] font-semibold">
                    {{
                      twin.initial
                        ? t('twinInitial', { initial: twin.initial })
                        : t('twinSoon')
                    }}
                  </span>
                </div>
              </div>
              <TrTwinClues :clues="twin.clues" />
            </li>
          </ul>
        </template>
        <TrTwinButton
          :disabled="busy"
          variant="secondary"
          @click="search(false)"
        >
          {{ t('stop') }}
        </TrTwinButton>
      </template>

      <!-- history -->
      <section v-if="view.matches.length" class="flex flex-col gap-3">
        <TrTwinHeading>{{ t('history') }}</TrTwinHeading>
        <ul class="m-0 flex list-none flex-col gap-2 p-0">
          <li
            v-for="match in [...view.matches].sort((a, b) => b.at - a.at)"
            :key="match.at"
            class="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-100 p-3 dark:border-[#2e2e2e] dark:bg-[#1f1f1f]"
          >
            <span
              class="flex size-11 shrink-0 items-center justify-center rounded-full bg-gray-200 text-2xl dark:bg-[#2a2a2a]"
            >
              {{ match.symbol }}
            </span>
            <span class="flex min-w-0 flex-1 flex-col">
              <span class="truncate text-[17px] font-semibold">
                {{ match.name }}
              </span>
              <span class="text-sm text-lime-800 dark:text-[#d4f73a]">
                {{ t('pointsGained', { count: match.points }) }}
              </span>
            </span>
            <VioLink
              v-if="match.attendanceId"
              class="flex h-11 items-center gap-1.5 rounded-[10px] border border-gray-300 px-3.5 text-[15px] font-semibold no-underline dark:border-neutral-600"
              :is-colored="false"
              :to="vibetypeLink(match.attendanceId)"
            >
              <svg
                aria-hidden="true"
                class="size-4.5"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                viewBox="0 0 24 24"
              >
                <circle cx="9" cy="8" r="4" />
                <path d="M2 21a7 7 0 0 1 14 0" />
                <path d="M19 8v6" />
                <path d="M16 11h6" />
              </svg>
              {{ t('connectShort') }}
            </VioLink>
          </li>
        </ul>
      </section>
    </template>

    <!-- live -->
    <section v-if="feed.length" class="flex flex-col gap-3">
      <TrTwinHeading live>{{ t('live') }}</TrTwinHeading>
      <ul class="m-0 flex list-none flex-col p-0">
        <li
          v-for="match in feed"
          :key="match.at + match.symbol"
          class="flex items-center gap-3 border-b border-gray-200 py-2.5 text-[15px] dark:border-[#262626]"
        >
          <span class="w-7 text-center text-xl">{{ match.symbol }}</span>
          <span class="flex-1">
            {{ t('foundEachOther', { a: match.names[0], b: match.names[1] }) }}
          </span>
          <span class="font-bold text-lime-800 dark:text-[#d4f73a]">
            {{ t('pointsShort', { count: match.points }) }}
          </span>
        </li>
      </ul>
    </section>

    <section v-if="leaderboard" class="flex flex-col gap-3">
      <div class="flex items-baseline justify-between gap-2">
        <TrTwinHeading>{{ t('leaderboard') }}</TrTwinHeading>
        <span class="text-sm text-gray-600 dark:text-neutral-400">
          {{ t('total', { count: leaderboard.matchesTotal }) }}
        </span>
      </div>
      <ol class="m-0 flex list-none flex-col gap-1.5 p-0">
        <li
          v-for="(entry, i) in leaderboard.entries.slice(0, 10)"
          :key="i"
          class="flex items-center gap-3 rounded-[10px] px-3.5 py-3 text-base"
          :class="
            view && entry.name === view.name
              ? 'bg-gray-900 text-white dark:bg-white dark:text-[#161616]'
              : 'bg-gray-100 dark:bg-[#1f1f1f]'
          "
        >
          <span class="w-6 tabular-nums opacity-70">{{ i + 1 }}</span>
          <span class="flex-1 font-semibold">
            {{
              view && entry.name === view.name
                ? t('you', { name: entry.name })
                : entry.name
            }}
          </span>
          <span class="font-bold tabular-nums">{{ entry.points }}</span>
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

const points = computed(
  () => view.value?.matches.reduce((sum, m) => sum + m.points, 0) ?? 0,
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
  noRoundTitle: Noch keine Runde
  noRound: Lass diese Seite offen. Dein Spiel erscheint hier, sobald die Gastgeber eine Runde starten.
  howToJoinTitle: Mitspielen
  howToJoin: Öffne deinen Einladungslink oder tippe dein eigenes Armband an und beanspruche es.
  hello: 'Hi {name}.'
  helloPoints: 'Hi {name}. Du hast noch keine Punkte. | Hi {name}. Du hast 1 Punkt. | Hi {name}. Du hast {count} Punkte.'
  connectShort: Befreunden
  find: Finde meinen Twin
  findNext: Nächsten Twin finden
  findHint: Du bekommst einen neuen Twin und Hinweise, wer es ist.
  waitingTitle: Wir warten auf Mitspieler
  waiting: Ein paar weitere Gäste müssen noch beitreten, bevor Twins verteilt werden. Es geht gleich los.
  searchingTitle: Du suchst
  searching: Tippe die Armbänder anderer Gäste mit deinem Handy an, um sie zu prüfen.
  twinLabel: 'Twin {n}'
  twinInitial: 'Name beginnt mit {initial}'
  twinSoon: Initial in ein paar Minuten sichtbar
  stop: Aufhören zu spielen
  history: Deine Twins
  live: Live
  foundEachOther: '{a} & {b} haben sich gefunden'
  pointsGained: '+{count} Punkte'
  pointsShort: '+{count}'
  you: '{name} (du)'
  leaderboard: Bestenliste
  total: '{count} Twins heute Nacht gefunden'
en:
  title: Trap Twin
  noRoundTitle: No round yet
  noRound: Keep this page open. Your game shows up here as soon as the hosts start a round.
  howToJoinTitle: Join the game
  howToJoin: Open your invitation link, or tap your own wristband and claim it.
  hello: 'Hi {name}.'
  helloPoints: 'Hi {name}. You have no points yet. | Hi {name}. You have 1 point. | Hi {name}. You have {count} points.'
  connectShort: Add friend
  find: Find my twin
  findNext: Find next twin
  findHint: You get a new twin and clues about who it is.
  waitingTitle: Waiting for players
  waiting: A few more guests need to join before twins are handed out. It starts any moment.
  searchingTitle: You're searching
  searching: Tap other guests' wristbands with your phone to check them.
  twinLabel: 'Twin {n}'
  twinInitial: 'Name starts with {initial}'
  twinSoon: Initial revealed in a few minutes
  stop: Stop playing
  history: Your twins
  live: Live
  foundEachOther: '{a} & {b} found each other'
  pointsGained: '+{count} points'
  pointsShort: '+{count}'
  you: '{name} (you)'
  leaderboard: Leaderboard
  total: '{count} twins found tonight'
</i18n>
