<template>
  <div class="mx-auto flex w-full max-w-md flex-col gap-7">
    <section class="flex flex-col gap-1.5">
      <h1 class="m-0 text-[34px] leading-[1.1] font-extrabold tracking-tight">
        {{ t('title') }}
      </h1>
      <p
        v-if="status"
        class="m-0 text-[17px] text-gray-600 dark:text-neutral-400"
      >
        {{ status.event.name }}
      </p>
    </section>

    <!-- token -->
    <form class="flex flex-col gap-2" @submit.prevent="tokenSave">
      <label class="text-[15px] font-semibold" for="twin-admin-token">
        {{ t('token') }}
      </label>
      <div class="flex gap-2">
        <input
          id="twin-admin-token"
          v-model="tokenInput"
          autocomplete="off"
          class="form-input h-12 min-w-0 grow rounded-[10px] border border-gray-300 bg-white px-3.5 text-base dark:border-neutral-600 dark:bg-[#0f0f0f]"
          type="password"
        />
        <TrTwinButton
          :disabled="!tokenInput"
          inline
          type="submit"
          variant="secondary"
        >
          {{ t('tokenSave') }}
        </TrTwinButton>
      </div>
    </form>

    <TrTwinAlert v-if="error">{{ error }}</TrTwinAlert>

    <template v-if="status">
      <!-- rounds -->
      <section class="flex flex-col gap-3">
        <TrTwinHeading>{{ t('rounds') }}</TrTwinHeading>
        <p
          v-if="!status.games.length"
          class="m-0 text-[15px] text-gray-600 dark:text-neutral-400"
        >
          {{ t('roundsNone') }}
        </p>
        <ul class="m-0 flex list-none flex-col gap-3 p-0">
          <li
            v-for="game in status.games"
            :key="game.id"
            class="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-gray-100 p-4 dark:border-[#2e2e2e] dark:bg-[#1f1f1f]"
          >
            <div class="flex items-center justify-between gap-2">
              <h3 class="m-0 text-xl font-bold">{{ game.name }}</h3>
              <span
                class="rounded-full px-2.5 py-1 text-[13px] font-bold"
                :class="
                  game.isActive
                    ? 'bg-[#d4f73a] text-[#161616]'
                    : 'bg-gray-200 text-gray-800 dark:bg-[#333] dark:text-neutral-300'
                "
              >
                {{ game.isActive ? t('active') : t('inactive') }}
              </span>
            </div>
            <dl class="m-0 grid grid-cols-4 gap-2 text-center">
              <div v-for="stat in statsOf(game)" :key="stat.label">
                <dt class="text-xs text-gray-600 dark:text-neutral-400">
                  {{ stat.label }}
                </dt>
                <dd class="m-0 text-[22px] font-extrabold">{{ stat.value }}</dd>
              </div>
            </dl>
            <div class="flex flex-col gap-2">
              <TrTwinButton
                v-if="game.isActive"
                class="ring-red-400"
                :class="armed === `stop-${game.id}` ? 'ring-4' : ''"
                danger
                :disabled="busy"
                variant="secondary"
                @click="
                  confirmClick(`stop-${game.id}`, () => act('stop', game.id))
                "
              >
                {{ armed === `stop-${game.id}` ? t('confirm') : t('stop') }}
              </TrTwinButton>
              <TrTwinButton
                v-else
                :disabled="busy"
                @click="act('start', game.id)"
              >
                {{ t('start') }}
              </TrTwinButton>
              <div class="flex gap-2">
                <TrTwinButton
                  :to="localePath({ path: `/game/${game.id}/statistic` })"
                  variant="secondary"
                >
                  {{ t('screen') }}
                </TrTwinButton>
                <TrTwinButton
                  :to="localePath({ path: `/game/${game.id}` })"
                  variant="secondary"
                >
                  {{ t('player') }}
                </TrTwinButton>
              </div>
            </div>
          </li>
        </ul>
      </section>

      <!-- advanced -->
      <details class="border-t border-gray-200 pt-4 dark:border-[#2e2e2e]">
        <summary
          class="flex min-h-11 cursor-pointer items-center text-[17px] font-bold"
        >
          {{ t('advanced') }}
        </summary>

        <div class="mt-2 flex flex-col gap-7">
          <!-- start next round -->
          <section class="flex flex-col gap-2.5">
            <p
              class="m-0 text-[15px] leading-snug text-gray-600 dark:text-neutral-400"
            >
              {{ t('nextHint') }}
            </p>
            <TrTwinButton
              class="ring-red-400"
              :class="armed === 'next' ? 'ring-4' : ''"
              :danger="armed === 'next'"
              :disabled="busy"
              variant="secondary"
              @click="confirmClick('next', () => act('next'))"
            >
              {{ armed === 'next' ? t('confirm') : t('next') }}
            </TrTwinButton>
          </section>

          <!-- unclaim -->
          <section class="flex flex-col gap-3">
            <TrTwinHeading>{{ t('unclaim') }}</TrTwinHeading>
            <p
              class="m-0 text-[15px] leading-snug text-gray-600 dark:text-neutral-400"
            >
              {{ t('unclaimHint') }}
            </p>
            <TrTwinButton
              :disabled="busy || nfcScanning"
              variant="secondary"
              @click="nfcUnclaim"
            >
              {{ nfcScanning ? t('nfcWaiting') : t('nfcTap') }}
            </TrTwinButton>
            <form class="flex gap-2" @submit.prevent="unclaimManual">
              <input
                v-model="attendanceInput"
                :aria-label="t('attendanceId')"
                autocomplete="off"
                class="form-input h-12 min-w-0 grow rounded-[10px] border border-gray-300 bg-white px-3.5 text-base dark:border-neutral-600 dark:bg-[#0f0f0f]"
                :placeholder="t('attendanceId')"
                type="text"
              />
              <TrTwinButton
                :disabled="busy || !attendanceInput.trim()"
                inline
                type="submit"
                variant="secondary"
              >
                {{ t('unclaimAction') }}
              </TrTwinButton>
            </form>
            <p
              v-if="unclaimed"
              class="m-0 rounded-xl bg-green-100 px-4 py-3 text-[15px] text-green-900 dark:bg-green-950 dark:text-green-200"
              role="status"
            >
              {{ t('unclaimDone', { id: unclaimed }) }}
            </p>
          </section>

          <!-- reset -->
          <section class="flex flex-col gap-3">
            <TrTwinHeading>{{ t('reset') }}</TrTwinHeading>
            <p
              class="m-0 text-[15px] leading-snug text-gray-600 dark:text-neutral-400"
            >
              {{ t('resetHint') }}
            </p>
            <TrTwinButton
              class="ring-red-400"
              :class="armed === 'reset' ? 'ring-4' : ''"
              danger
              :disabled="busy"
              variant="secondary"
              @click="confirmClick('reset', () => act('reset'))"
            >
              {{ armed === 'reset' ? t('confirm') : t('resetAction') }}
            </TrTwinButton>
          </section>
        </div>
      </details>
    </template>
  </div>
</template>

<script setup lang="ts">
const { gameId } = defineProps<{ gameId: number }>()

const { t } = useI18n()
const localePath = useLocalePath()

const statsOf = (game: TwinAdminGame) => [
  { label: t('players'), value: game.players },
  { label: t('searching'), value: game.searching },
  { label: t('openTwins'), value: game.openTwins },
  { label: t('matches'), value: game.matches },
]

const tokenKey = 'trapparty-twin-admin-token'

type AdminAction = 'status' | 'start' | 'stop' | 'next' | 'unclaim' | 'reset'

const token = ref('')
const tokenInput = ref('')
const status = ref<TwinAdminStatus>()
const error = ref('')
const busy = ref(false)
const attendanceInput = ref('')
const unclaimed = ref('')
const nfcScanning = ref(false)
const armed = ref<string>()
let armedTimer: ReturnType<typeof setTimeout> | undefined
let refreshTimer: ReturnType<typeof setInterval> | undefined
let nfcAbort: AbortController | undefined

const uuidRegex =
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i

const tokenSave = async () => {
  token.value = tokenInput.value.trim()
  try {
    localStorage.setItem(tokenKey, token.value)
  } catch {
    // storage unavailable, the token then only lives until reload
  }
  await act('status')
}

const act = async (
  action: AdminAction,
  targetGameId: number = gameId,
  attendanceId?: string,
) => {
  if (!token.value) return
  busy.value = true
  error.value = ''
  try {
    status.value = await $fetch<TwinAdminStatus>('/api/twin/admin', {
      method: 'POST',
      body: {
        token: token.value,
        action,
        gameId: targetGameId,
        ...(attendanceId ? { attendanceId } : {}),
      },
    })

    if (action === 'next') {
      const newest = status.value.games
        .filter((g) => g.isActive)
        .reduce<TwinAdminGame | undefined>(
          (latest, g) => (!latest || g.id > latest.id ? g : latest),
          undefined,
        )
      if (newest && newest.id !== gameId)
        await navigateTo(localePath({ path: `/game/${newest.id}/admin` }))
    }
    return true
  } catch (e) {
    error.value =
      (e as { statusCode?: number })?.statusCode === 401
        ? t('tokenWrong')
        : t('failed')
  } finally {
    busy.value = false
  }
}

const unclaim = async (attendanceId: string) => {
  unclaimed.value = ''
  if (await act('unclaim', gameId, attendanceId)) unclaimed.value = attendanceId
}

const unclaimManual = async () => {
  const id = attendanceInput.value.trim()
  if (!uuidRegex.test(id)) {
    error.value = t('attendanceInvalid')
    return
  }
  await unclaim(id)
  if (unclaimed.value) attendanceInput.value = ''
}

const attendanceIdFromUrl = (text: string) =>
  text
    .match(
      /[?&]attendance=([0-9a-f-]{36})|\/attendance\/view\/([0-9a-f-]{36})/i,
    )
    ?.slice(1)
    .find(Boolean)

const nfcUnclaim = async () => {
  error.value = ''
  if (!('NDEFReader' in window)) {
    error.value = t('nfcUnsupported')
    return
  }

  nfcAbort?.abort()
  nfcAbort = new AbortController()
  const abort = nfcAbort
  try {
    const reader = new NDEFReader()
    reader.onreading = async (event) => {
      const decoder = new TextDecoder()
      for (const record of event.message.records) {
        if (record.recordType !== 'url' && record.recordType !== 'text')
          continue
        const id = attendanceIdFromUrl(decoder.decode(record.data))
        if (id) {
          abort.abort()
          nfcScanning.value = false
          await unclaim(id)
          return
        }
      }
      error.value = t('nfcNoAttendance')
    }
    await reader.scan({ signal: abort.signal })
    nfcScanning.value = true
  } catch {
    nfcScanning.value = false
    error.value = t('nfcFailed')
  }
}

// a disruptive action runs only on a second tap within five seconds, as a misclick would hit every player
const confirmClick = async (key: string, run: () => Promise<unknown>) => {
  clearTimeout(armedTimer)
  if (armed.value !== key) {
    armed.value = key
    armedTimer = setTimeout(() => (armed.value = undefined), 5000)
    return
  }
  armed.value = undefined
  await run()
}

onMounted(() => {
  try {
    token.value = localStorage.getItem(tokenKey) ?? ''
  } catch {
    // storage unavailable
  }
  tokenInput.value = token.value
  act('status')

  refreshTimer = setInterval(() => {
    if (document.visibilityState === 'visible' && !busy.value) act('status')
  }, 10_000)
})

onBeforeUnmount(() => {
  clearInterval(refreshTimer)
  clearTimeout(armedTimer)
  nfcAbort?.abort()
})

useHeadDefault({ title: t('title') })
</script>

<i18n lang="yaml">
de:
  title: Trap Twin Gastgeber
  token: Admin-Token
  tokenSave: Speichern
  tokenWrong: Das Admin-Token ist falsch.
  failed: Das hat nicht geklappt. Versuche es nochmal.
  next: Nächste Runde starten
  nextHint: Beendet die laufende Runde und startet eine neue mit frischen Twins.
  advanced: Erweitert
  rounds: Runden
  roundsNone: Noch keine Runden.
  active: Aktiv
  inactive: Inaktiv
  players: Spieler
  searching: Suchend
  openTwins: Offene Twins
  matches: Treffer
  start: Starten
  stop: Stoppen
  screen: Großbild
  player: Spieleransicht
  unclaim: Armband freigeben
  unclaimHint: Gibt ein Armband frei, damit sein Besitzer es erneut zuordnen kann. Die Sitzungen dieses Gastes enden.
  nfcTap: Armband antippen
  nfcWaiting: Halte das Armband ans Gerät …
  nfcUnsupported: Web NFC wird hier nicht unterstützt (Chrome auf Android). Nutze das Eingabefeld.
  nfcNoAttendance: Auf diesem Tag wurde keine Teilnahme gefunden.
  nfcFailed: NFC konnte nicht gestartet werden.
  attendanceId: Teilnahme-UUID
  attendanceInvalid: Das ist keine gültige UUID.
  unclaimAction: Freigeben
  unclaimDone: 'Armband {id} wurde freigegeben.'
  reset: Zurücksetzen
  resetHint: Löscht alle Trap-Twin-Daten dieses Events (Sitzungen, Zuordnungen, Rundenstände). Die Runden bleiben bestehen.
  resetAction: Alles zurücksetzen
  confirm: Nochmal tippen zum Bestätigen
en:
  title: Trap Twin hosts
  token: Admin token
  tokenSave: Save
  tokenWrong: The admin token is wrong.
  failed: That did not work. Please try again.
  next: Start next round
  nextHint: Ends the running round and starts a new one with fresh twins.
  advanced: Advanced
  rounds: Rounds
  roundsNone: No rounds yet.
  active: Active
  inactive: Inactive
  players: Players
  searching: Searching
  openTwins: Open twins
  matches: Matches
  start: Start
  stop: Stop
  screen: Big screen
  player: Player view
  unclaim: Release wristband
  unclaimHint: Releases a wristband so its owner can claim it again. This guest's sessions end.
  nfcTap: Tap wristband
  nfcWaiting: Hold the wristband to the device …
  nfcUnsupported: Web NFC is not supported here (Chrome on Android). Use the input field.
  nfcNoAttendance: No attendance found on this tag.
  nfcFailed: NFC could not be started.
  attendanceId: Attendance UUID
  attendanceInvalid: That is not a valid UUID.
  unclaimAction: Release
  unclaimDone: 'Wristband {id} was released.'
  reset: Reset
  resetHint: Deletes all Trap Twin data of this event (sessions, claims, round states). The rounds stay.
  resetAction: Reset everything
  confirm: Tap again to confirm
</i18n>
