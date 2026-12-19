<template>
  <div class="mx-auto flex w-full max-w-3xl flex-col gap-6">
    <h1 class="text-center">{{ t('title') }}</h1>

    <!-- token -->
    <form class="flex flex-col gap-2" @submit.prevent="tokenSave">
      <label class="text-lg font-semibold" for="twin-admin-token">
        {{ t('token') }}
      </label>
      <div class="flex gap-2">
        <input
          id="twin-admin-token"
          v-model="tokenInput"
          autocomplete="off"
          class="form-input min-w-0 grow px-4 py-2 text-lg"
          type="password"
        />
        <VioButtonColored
          :aria-label="t('tokenSave')"
          :disabled="!tokenInput"
          type="submit"
        >
          {{ t('tokenSave') }}
        </VioButtonColored>
      </div>
    </form>

    <VioCardStateAlert v-if="error">{{ error }}</VioCardStateAlert>

    <template v-if="status">
      <p class="text-center text-xl">{{ status.event.name }}</p>

      <!-- rounds -->
      <section class="flex flex-col gap-3">
        <h2>{{ t('rounds') }}</h2>
        <VioCardStateInfo v-if="!status.games.length">
          {{ t('roundsNone') }}
        </VioCardStateInfo>
        <ul class="flex list-none flex-col gap-3 p-0">
          <li v-for="game in status.games" :key="game.id">
            <VioCard class="flex flex-col gap-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xl font-bold">{{ game.name }}</span>
                <span
                  class="rounded-full px-3 py-1 text-sm font-bold"
                  :class="
                    game.isActive
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-500 text-white'
                  "
                >
                  {{ game.isActive ? t('active') : t('inactive') }}
                </span>
              </div>
              <dl class="m-0 grid grid-cols-4 gap-2 text-center">
                <div>
                  <dt class="text-xs text-gray-500 dark:text-gray-400">
                    {{ t('players') }}
                  </dt>
                  <dd class="m-0 text-2xl font-bold">{{ game.players }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-gray-500 dark:text-gray-400">
                    {{ t('searching') }}
                  </dt>
                  <dd class="m-0 text-2xl font-bold">{{ game.searching }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-gray-500 dark:text-gray-400">
                    {{ t('openTwins') }}
                  </dt>
                  <dd class="m-0 text-2xl font-bold">{{ game.openTwins }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-gray-500 dark:text-gray-400">
                    {{ t('matches') }}
                  </dt>
                  <dd class="m-0 text-2xl font-bold">{{ game.matches }}</dd>
                </div>
              </dl>
              <div class="flex flex-wrap gap-2">
                <VioButtonColored
                  :aria-label="
                    armed === `stop-${game.id}`
                      ? t('confirm')
                      : game.isActive
                        ? t('stop')
                        : t('start')
                  "
                  class="grow"
                  :class="
                    armed === `stop-${game.id}`
                      ? 'border-red-400! bg-red-800! text-white! ring-4 ring-red-400'
                      : game.isActive
                        ? 'border-red-600! bg-red-600! text-white!'
                        : ''
                  "
                  :disabled="busy"
                  @click="
                    game.isActive
                      ? confirmClick(`stop-${game.id}`, () =>
                          act('stop', game.id),
                        )
                      : act('start', game.id)
                  "
                >
                  {{
                    armed === `stop-${game.id}`
                      ? t('confirm')
                      : game.isActive
                        ? t('stop')
                        : t('start')
                  }}
                </VioButtonColored>
                <VioButtonColored
                  :aria-label="t('screen')"
                  :is-primary="false"
                  :to="localePath({ path: `/game/${game.id}/statistic` })"
                >
                  {{ t('screen') }}
                </VioButtonColored>
                <VioButtonColored
                  :aria-label="t('player')"
                  :is-primary="false"
                  :to="localePath({ path: `/game/${game.id}` })"
                >
                  {{ t('player') }}
                </VioButtonColored>
              </div>
            </VioCard>
          </li>
        </ul>
      </section>

      <!-- start next round -->
      <VioButtonColored
        :aria-label="armed === 'next' ? t('confirm') : t('next')"
        class="px-6 py-8 text-3xl font-bold"
        :class="
          armed === 'next' ? 'border-red-600! bg-red-600! text-white!' : ''
        "
        :disabled="busy"
        @click="confirmClick('next', () => act('next'))"
      >
        {{ armed === 'next' ? t('confirm') : t('next') }}
      </VioButtonColored>

      <!-- advanced -->
      <details class="flex flex-col gap-6">
        <summary class="cursor-pointer text-2xl font-bold">
          {{ t('advanced') }}
        </summary>

        <!-- unclaim -->
        <section class="mt-6 flex flex-col gap-3">
          <h2>{{ t('unclaim') }}</h2>
          <p>{{ t('unclaimHint') }}</p>
          <VioButtonColored
            :aria-label="nfcScanning ? t('nfcWaiting') : t('nfcTap')"
            class="px-6 py-4 text-xl font-bold"
            :disabled="busy || nfcScanning"
            @click="nfcUnclaim"
          >
            {{ nfcScanning ? t('nfcWaiting') : t('nfcTap') }}
          </VioButtonColored>
          <form class="flex gap-2" @submit.prevent="unclaimManual">
            <input
              v-model="attendanceInput"
              :aria-label="t('attendanceId')"
              autocomplete="off"
              class="form-input min-w-0 grow px-4 py-2 text-lg"
              :placeholder="t('attendanceId')"
              type="text"
            />
            <VioButtonColored
              :aria-label="t('unclaimAction')"
              :disabled="busy || !attendanceInput.trim()"
              type="submit"
            >
              {{ t('unclaimAction') }}
            </VioButtonColored>
          </form>
          <VioCardState v-if="unclaimed" background-color="bg-green-600">
            {{ t('unclaimDone', { id: unclaimed }) }}
          </VioCardState>
        </section>

        <!-- reset -->
        <section class="flex flex-col gap-3">
          <h2>{{ t('reset') }}</h2>
          <p>{{ t('resetHint') }}</p>
          <VioButtonColored
            :aria-label="armed === 'reset' ? t('confirm') : t('resetAction')"
            class="px-6 py-4 text-xl font-bold"
            :class="
              armed === 'reset' ? 'border-red-600! bg-red-600! text-white!' : ''
            "
            :disabled="busy"
            :is-primary="armed === 'reset'"
            @click="confirmClick('reset', () => act('reset'))"
          >
            {{ armed === 'reset' ? t('confirm') : t('resetAction') }}
          </VioButtonColored>
        </section>
      </details>
    </template>
  </div>
</template>

<script setup lang="ts">
const { gameId } = defineProps<{ gameId: number }>()

const { t } = useI18n()
const localePath = useLocalePath()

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
  title: Trap Twin Admin
  token: Admin-Token
  tokenSave: Speichern
  tokenWrong: Das Admin-Token ist falsch.
  failed: Das hat nicht geklappt. Versuche es nochmal.
  next: Nächste Runde starten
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
  title: Trap Twin admin
  token: Admin token
  tokenSave: Save
  tokenWrong: The admin token is wrong.
  failed: That did not work. Please try again.
  next: Start next round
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
