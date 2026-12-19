<template>
  <div class="mx-auto flex w-full max-w-md flex-1 flex-col gap-7">
    <h1
      v-if="!isResult"
      class="m-0 text-[34px] leading-[1.1] font-extrabold tracking-tight"
    >
      {{ t('title') }}
    </h1>

    <!-- not joined -->
    <template v-if="!store.twinToken">
      <TrTwinState :title="t('claimTitle')">
        <template #icon>
          <TrTwinIconWristband class="size-16" />
        </template>
        <span class="text-lg text-gray-900 dark:text-white">
          {{ t('claimQuestion') }}
        </span>
      </TrTwinState>
      <TrTwinAlert v-if="error">{{ error }}</TrTwinAlert>
      <!-- equal answers, so guests read the question instead of tapping the first button they see -->
      <section v-if="!isNotMine" class="grid grid-cols-2 gap-3">
        <button
          class="flex min-h-18 flex-col items-center justify-center gap-1.5 rounded-[14px] border border-gray-300 p-3 font-bold transition active:scale-[0.98] disabled:opacity-50 dark:border-neutral-600"
          :disabled="busy"
          type="button"
          @click="isNotMine = true"
        >
          <svg
            aria-hidden="true"
            class="size-5.5"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.25"
            viewBox="0 0 24 24"
          >
            <path d="M6 6l12 12" />
            <path d="M18 6 6 18" />
          </svg>
          {{ t('answerNo') }}
        </button>
        <button
          class="flex min-h-18 flex-col items-center justify-center gap-1.5 rounded-[14px] border border-gray-300 p-3 font-bold transition active:scale-[0.98] disabled:opacity-50 dark:border-neutral-600"
          :disabled="busy || !attendanceId"
          type="button"
          @click="join"
        >
          <svg
            aria-hidden="true"
            class="size-5.5"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.25"
            viewBox="0 0 24 24"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
          {{ busy ? t('scanning') : t('answerYes') }}
        </button>
      </section>
      <section
        v-else
        class="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-gray-100 p-4.5 dark:border-[#2e2e2e] dark:bg-[#1f1f1f]"
      >
        <p class="m-0 text-[17px] font-bold">{{ t('notMineTitle') }}</p>
        <p
          class="m-0 text-[15px] leading-normal text-gray-700 dark:text-neutral-300"
        >
          {{ t('notMineText') }}
        </p>
        <button
          class="h-11 self-start text-[15px] text-gray-600 underline underline-offset-3 dark:text-neutral-400"
          type="button"
          @click="isNotMine = false"
        >
          {{ t('notMineUndo') }}
        </button>
      </section>
    </template>

    <p v-else-if="busy" class="m-0 text-center text-xl">{{ t('scanning') }}</p>

    <template v-else-if="error">
      <TrTwinAlert>{{ error }}</TrTwinAlert>
      <TrTwinButton :to="backPath" variant="secondary">
        {{ t('back') }}
      </TrTwinButton>
    </template>

    <template v-else-if="scan">
      <!-- match -->
      <template v-if="scan.result === 'match' && scan.match">
        <section
          class="flex flex-1 flex-col items-center justify-center gap-3.5 rounded-3xl bg-[#d4f73a] px-6 py-8 text-center text-[#161616]"
        >
          <h1 class="m-0 text-lg font-extrabold tracking-[0.08em] uppercase">
            {{ t('match') }}
          </h1>
          <span
            class="flex size-37 items-center justify-center rounded-full bg-[#161616] text-[80px] leading-none"
          >
            {{ scan.match.symbol }}
          </span>
          <p
            class="m-0 text-[44px] leading-[1.05] font-extrabold tracking-tight"
          >
            {{ scan.match.name }}
          </p>
          <p
            class="m-0 rounded-full bg-[#161616] px-3.5 py-1.5 text-[17px] font-bold text-[#d4f73a]"
          >
            {{ t('points', { count: scan.match.points }) }}
          </p>
        </section>
        <section class="flex flex-col gap-3">
          <TrTwinButton arrow :disabled="busy" @click="findNext">
            {{ t('findNext') }}
          </TrTwinButton>
          <TrTwinButton
            v-if="scan.match.attendanceId"
            :to="vibetypeLink(scan.match.attendanceId)"
            variant="secondary"
          >
            <template #icon>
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
            </template>
            {{ t('connect', { name: scan.match.name }) }}
          </TrTwinButton>
        </section>
      </template>

      <!-- miss -->
      <template v-else-if="scan.result === 'miss'">
        <section class="flex flex-col items-center gap-4 pt-6 text-center">
          <div
            class="flex size-26 items-center justify-center rounded-full bg-gray-200 dark:bg-[#262626]"
          >
            <svg
              aria-hidden="true"
              class="size-12"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path d="M6 6l12 12" />
              <path d="M18 6 6 18" />
            </svg>
          </div>
          <h1
            class="m-0 text-[32px] leading-[1.1] font-extrabold tracking-tight"
          >
            {{ t('miss') }}
          </h1>
          <p class="m-0 text-base text-gray-600 dark:text-neutral-400">
            {{ t('missHint') }}
          </p>
        </section>
        <ul class="m-0 flex list-none flex-col gap-2.5 p-0">
          <li
            v-for="(twin, i) in scan.view.twins"
            :key="twin.id"
            class="flex flex-col gap-2 rounded-[14px] border border-gray-200 bg-gray-100 p-4 dark:border-[#2e2e2e] dark:bg-[#1f1f1f]"
          >
            <span
              class="text-[13px] font-bold tracking-[0.08em] text-gray-600 uppercase dark:text-neutral-400"
            >
              {{
                twin.initial
                  ? t('twinInitial', { n: i + 1, initial: twin.initial })
                  : t('twinSoon', { n: i + 1 })
              }}
            </span>
            <TrTwinClues :clues="twin.clues" />
          </li>
        </ul>
        <div class="flex-1" />
        <TrTwinButton :to="backPath" variant="secondary">
          <template #icon>
            <svg
              aria-hidden="true"
              class="size-4.5"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.25"
              viewBox="0 0 24 24"
            >
              <path d="M19 12H5" />
              <path d="m11 18-6-6 6-6" />
            </svg>
          </template>
          {{ t('back') }}
        </TrTwinButton>
      </template>

      <!-- stopped, self -->
      <template v-else>
        <TrTwinState
          dashed
          :title="scan.result === 'stopped' ? t('noRoundTitle') : t('self')"
        >
          <template #icon>
            <svg
              v-if="scan.result === 'stopped'"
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
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
          </template>
          {{ scan.result === 'stopped' ? t('noRound') : t('selfText') }}
        </TrTwinState>
        <TrTwinButton :to="backPath" variant="secondary">
          {{ t('back') }}
        </TrTwinButton>
      </template>
    </template>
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
const isNotMine = ref(false)
const error = ref('')
const scan = ref<TwinScanResult>()

// the match and miss results bring their own heading
const isResult = computed(
  () =>
    !!store.twinToken &&
    !busy.value &&
    !error.value &&
    (scan.value?.result === 'miss' ||
      (scan.value?.result === 'match' && !!scan.value.match)),
)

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
  claimTitle: Du hast ein Armband angetippt
  claimQuestion: Trägst du dieses Armband?
  answerNo: Nein, von jemand anderem
  answerYes: Ja, beanspruchen
  notMineTitle: Spiel mit deinem eigenen Armband mit
  notMineText: Tippe das Armband an, das du trägst, oder öffne den Link aus deiner Einladung. Sobald du mitspielst, prüft das Antippen anderer Armbänder, ob sie dein Twin sind.
  notMineUndo: Es ist doch meins
  scanning: Armband wird geprüft …
  match: Ihr seid Twins!
  connect: '{name} auf vibetype als Freund hinzufügen'
  findNext: Nächsten Twin finden
  miss: Nicht dein Twin
  missHint: Such weiter. Das weißt du bisher.
  noRoundTitle: Noch keine Runde
  noRound: Gerade läuft keine Runde.
  self: Das ist dein Armband
  selfText: Tippe die Armbänder anderer Gäste an, nicht dein eigenes.
  twinInitial: 'Twin {n} · Name beginnt mit {initial}'
  twinSoon: 'Twin {n} · Initial bald sichtbar'
  back: Zurück zu meinem Spiel
  claimed: Dieses Armband gehört schon jemand anderem. Frag bitte die Gastgeber.
  failed: Das hat nicht geklappt. Versuche es nochmal.
  unavailable: Trap Twin erreicht vibetype gerade nicht. Sag bitte den Gastgebern Bescheid.
  unknown: Dieses Armband gehört zu keinem Gast dieser Party. Frag bitte die Gastgeber.
en:
  points: '+{count} points'
  title: Trap Twin
  claimTitle: You just tapped a wristband
  claimQuestion: Is it the one you're wearing?
  answerNo: No, someone else's
  answerYes: Yes, claim it
  notMineTitle: Join with your own wristband
  notMineText: Tap the wristband you're wearing with your phone, or open the link from your invitation. Once you play, tapping other guests' wristbands checks whether they're your twin.
  notMineUndo: It's mine after all
  scanning: Checking wristband …
  match: You're twins!
  connect: Add {name} as a friend on vibetype
  findNext: Find next twin
  miss: Not your twin
  missHint: Keep looking. Here's what you know so far.
  noRoundTitle: No round yet
  noRound: No round is running right now.
  self: That's your own wristband
  selfText: Tap other guests' wristbands, not your own.
  twinInitial: 'Twin {n} · starts with {initial}'
  twinSoon: 'Twin {n} · initial soon'
  back: Back to my game
  claimed: This wristband already belongs to someone else. Please ask the hosts.
  failed: That did not work. Please try again.
  unavailable: Trap Twin can't reach vibetype right now. Please tell the hosts.
  unknown: This wristband doesn't belong to a guest of this party. Please ask the hosts.
</i18n>
