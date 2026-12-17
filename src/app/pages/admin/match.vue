<template>
  <div class="flex flex-col gap-8 p-6">
    <h1 class="text-4xl font-bold">{{ t('adminMatchTitle') }}</h1>

    <div v-if="error" class="rounded bg-red-100 p-4 text-red-700">
      {{ error }}
    </div>

    <form
      v-if="accessDenied"
      class="flex flex-col gap-2 rounded border border-gray-600 bg-gray-900 p-6"
      @submit.prevent="handleTokenSubmit"
    >
      <label class="font-semibold text-gray-100" for="token">
        {{ t('adminToken') }}
      </label>
      <input
        id="token"
        v-model="tokenInput"
        autocomplete="current-password"
        class="rounded border border-gray-600 bg-gray-800 px-3 py-2 text-gray-100"
        type="password"
      />
      <button
        class="rounded bg-blue-700 px-6 py-2 font-semibold text-white disabled:opacity-50"
        :disabled="loading || !tokenInput"
        type="submit"
      >
        {{ t('signIn') }}
      </button>
    </form>

    <template v-else>
      <!-- Configuration Form -->
      <section class="rounded border border-gray-600 bg-gray-900 p-6">
        <h2 class="mb-4 text-2xl font-semibold text-gray-100">
          {{ t('configTitle') }}
        </h2>
        <form class="flex flex-col gap-6" @submit.prevent="handleSubmit">
          <!-- Start Date -->
          <div class="flex flex-col gap-2">
            <label class="font-semibold text-gray-100" for="startAt">
              {{ t('startAt') }}
            </label>
            <input
              id="startAt"
              v-model="form.startAt"
              class="rounded border border-gray-600 bg-gray-800 px-3 py-2 text-gray-100"
              type="datetime-local"
            />
          </div>

          <!-- End Date -->
          <div class="flex flex-col gap-2">
            <label class="font-semibold text-gray-100" for="endAt">
              {{ t('endAt') }}
            </label>
            <input
              id="endAt"
              v-model="form.endAt"
              class="rounded border border-gray-600 bg-gray-800 px-3 py-2 text-gray-100"
              type="datetime-local"
            />
          </div>

          <!-- Target Matches -->
          <div class="flex flex-col gap-2">
            <label class="font-semibold text-gray-100" for="targetMatches">
              {{ t('targetMatches') }}
            </label>
            <input
              id="targetMatches"
              v-model.number="form.targetMatches"
              class="rounded border border-gray-600 bg-gray-800 px-3 py-2 text-gray-100"
              min="0"
              type="number"
            />
          </div>

          <!-- Players -->
          <div class="flex flex-col gap-2">
            <label class="font-semibold text-gray-100" for="players">
              {{ t('players') }}
            </label>
            <textarea
              id="players"
              v-model="form.playersText"
              class="rounded border border-gray-600 bg-gray-800 px-3 py-2 font-mono text-sm text-gray-100 placeholder-gray-500"
              :placeholder="t('enterPlayerUUIDs')"
              rows="6"
            />
            <p class="text-xs text-gray-400">
              {{ form.parsedPlayers.length }} {{ t('validUUIDs') }}
            </p>
          </div>

          <!-- Submit Button -->
          <div class="flex gap-4">
            <button
              class="rounded bg-blue-700 px-6 py-2 font-semibold text-white disabled:opacity-50"
              :disabled="loading"
              type="submit"
            >
              {{ loading ? t('updating') : t('updateConfig') }}
            </button>
            <button
              class="rounded bg-gray-700 px-6 py-2 font-semibold text-white disabled:opacity-50"
              :disabled="loading"
              type="button"
              @click="handleRefresh"
            >
              {{ t('refresh') }}
            </button>
          </div>
        </form>
      </section>

      <!-- Stats Section -->
      <section
        v-if="stats"
        class="rounded border border-gray-600 bg-gray-900 p-6"
      >
        <h2 class="mb-4 text-2xl font-semibold text-gray-100">
          {{ t('statsTitle') }}
        </h2>
        <div class="grid grid-cols-2 gap-4 md:grid-cols-3">
          <div>
            <p class="text-sm text-gray-400">{{ t('matchesSoFar') }}</p>
            <p class="text-2xl font-bold text-gray-100">
              {{ stats.matchesSoFar }}
            </p>
          </div>
          <div>
            <p class="text-sm text-gray-400">{{ t('targetMatches') }}</p>
            <p class="text-2xl font-bold text-gray-100">
              {{ stats.targetMatches }}
            </p>
          </div>
          <div>
            <p class="text-sm text-gray-400">{{ t('triedCount') }}</p>
            <p class="text-2xl font-bold text-gray-100">
              {{ stats.triedCount }}
            </p>
          </div>
          <div>
            <p class="text-sm text-gray-400">{{ t('elapsedTime') }}</p>
            <p class="text-sm text-gray-100">{{ formatMs(stats.elapsedMs) }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-400">{{ t('remainingTime') }}</p>
            <p class="text-sm text-gray-100">
              {{ formatMs(stats.remainingMs) }}
            </p>
          </div>
          <div>
            <p class="text-sm text-gray-400">
              {{ t('expectedRemainingTries') }}
            </p>
            <p class="text-sm text-gray-100">
              {{ Math.floor(stats.expectedRemainingTries) }}
            </p>
          </div>
        </div>
      </section>

      <!-- Wristbands -->
      <section
        v-if="tagUrls.length"
        class="rounded border border-gray-600 bg-gray-900 p-6"
      >
        <h2 class="mb-4 text-2xl font-semibold text-gray-100">
          {{ t('tagsTitle') }}
        </h2>
        <p class="mb-2 text-sm text-gray-400">{{ t('tagsDescription') }}</p>
        <textarea
          class="w-full rounded border border-gray-600 bg-gray-800 px-3 py-2 font-mono text-sm text-gray-100"
          readonly
          rows="6"
          :value="tagUrls.join('\n')"
        />
      </section>

      <!-- Export Section -->
      <section class="rounded border border-gray-600 bg-gray-900 p-6">
        <h2 class="mb-4 text-2xl font-semibold text-gray-100">
          {{ t('exportTitle') }}
        </h2>
        <div class="flex flex-wrap gap-3">
          <button
            class="rounded bg-green-700 px-4 py-2 font-semibold text-white disabled:opacity-50"
            :disabled="loading || !stats"
            type="button"
            @click="exportData('all')"
          >
            {{ t('exportAll') }}
          </button>
          <button
            class="rounded bg-green-600 px-4 py-2 font-semibold text-white disabled:opacity-50"
            :disabled="loading || !stats"
            type="button"
            @click="exportData('success')"
          >
            {{ t('exportSuccessOnly') }}
          </button>
          <button
            class="rounded bg-yellow-700 px-4 py-2 font-semibold text-white disabled:opacity-50"
            :disabled="loading || !stats"
            type="button"
            @click="exportData('failed')"
          >
            {{ t('exportFailedOnly') }}
          </button>
          <button
            class="rounded bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-50"
            :disabled="loading || !stats"
            type="button"
            @click="handleResetTries"
          >
            {{ t('resetTries') }}
          </button>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ robots: false })

const { t } = useI18n()
const localePath = useLocalePath()

interface MatchStats {
  now: string
  startAt: string
  endAt: string
  triedCount: number
  matchesSoFar: number
  targetMatches: number
  elapsedMs: number
  remainingMs: number
  expectedRemainingTries: number
}

interface MatchConfig {
  startAt: string
  endAt: string
  players: string[]
  tags?: Record<string, string>
  targetMatches: number
}

// The token lives in session storage only, so it is never part of a URL or the persisted store.
const ADMIN_TOKEN_KEY = 'trapparty-match-admin-token'

const loading = ref(false)
const error = ref('')
const stats = ref<MatchStats | null>(null)
const accessDenied = ref(true)
const adminToken = ref('')
const tokenInput = ref('')
const tags = ref<Record<string, string>>({})

const form = reactive({
  startAt: '',
  endAt: '',
  targetMatches: 0,
  playersText: '',
  get parsedPlayers(): string[] {
    const UUID_REGEX =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    return this.playersText
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && UUID_REGEX.test(line))
  },
})

const tagUrls = computed(() =>
  import.meta.client
    ? Object.entries(tags.value).map(
        ([tag, invitationCode]) =>
          `${invitationCode} ${window.location.origin}${localePath({ path: '/event/2025/dashboard', query: { tag } })}`,
      )
    : [],
)

const toIsoString = (datetimeLocal: string): string => {
  if (!datetimeLocal) return ''
  const dt = new Date(datetimeLocal)
  return dt.toISOString()
}

const fromIsoString = (iso: string): string => {
  if (!iso) return ''
  const dt = new Date(iso)
  const year = dt.getFullYear()
  const month = String(dt.getMonth() + 1).padStart(2, '0')
  const day = String(dt.getDate()).padStart(2, '0')
  const hours = String(dt.getHours()).padStart(2, '0')
  const minutes = String(dt.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

const formatMs = (ms: number): string => {
  if (ms < 1000) return `${Math.round(ms)}ms`
  const seconds = Math.floor(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) return `${days}d ${hours % 24}h`
  if (hours > 0) return `${hours}h ${minutes % 60}m`
  if (minutes > 0) return `${minutes}m ${seconds % 60}s`
  return `${seconds}s`
}

const getErrorMessage = (err: unknown, fallback: string) =>
  (((err as Record<string, unknown>)?.data as Record<string, unknown>)
    ?.statusMessage as string) || fallback

const applyResponse = (response: unknown) => {
  if (!response || typeof response !== 'object') return

  const res = response as { config?: MatchConfig; stats?: MatchStats }

  stats.value = res.stats || null

  if (res.config) {
    form.startAt = fromIsoString(res.config.startAt || '')
    form.endAt = fromIsoString(res.config.endAt || '')
    form.targetMatches = res.config.targetMatches || 0
    form.playersText = (res.config.players || []).join('\n')
    tags.value = res.config.tags || {}
  }
}

const exportData = async (filterType: 'all' | 'success' | 'failed') => {
  try {
    const response = await $fetch('/api/game/match/export', {
      method: 'POST',
      body: {
        token: adminToken.value,
        filterType,
      },
    })

    if (response && typeof response === 'object') {
      const blob = new Blob([JSON.stringify(response, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `match-data-${filterType}-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }
  } catch (err) {
    error.value = getErrorMessage(err, 'Failed to export data')
  }
}

const checkAdminAccess = async (token: string) => {
  try {
    await $fetch('/api/game/match/access-check', {
      method: 'POST',
      body: { token },
    })
    adminToken.value = token
    sessionStorage.setItem(ADMIN_TOKEN_KEY, token)
    accessDenied.value = false
  } catch {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY)
    accessDenied.value = true
  }
}

const loadStats = async () => {
  try {
    error.value = ''
    applyResponse(
      await $fetch('/api/game/match', {
        method: 'POST',
        body: { token: adminToken.value },
      }),
    )
  } catch (err) {
    error.value = getErrorMessage(err, 'Failed to load game status')
  }
}

const handleTokenSubmit = async () => {
  loading.value = true
  try {
    error.value = ''
    await checkAdminAccess(tokenInput.value)
    tokenInput.value = ''
    if (accessDenied.value) {
      error.value = t('accessDenied')
      return
    }
    await loadStats()
  } finally {
    loading.value = false
  }
}

const handleRefresh = async () => {
  loading.value = true
  try {
    await loadStats()
  } finally {
    loading.value = false
  }
}

const handleResetTries = async () => {
  if (!confirm(t('resetTriesConfirm'))) return

  loading.value = true
  try {
    error.value = ''
    await $fetch('/api/game/match/reset', {
      method: 'POST',
      body: {
        token: adminToken.value,
      },
    })

    await loadStats()
  } catch (err) {
    error.value = getErrorMessage(err, 'Failed to reset tries')
  } finally {
    loading.value = false
  }
}

const handleSubmit = async () => {
  loading.value = true
  try {
    error.value = ''
    const payload: Record<string, unknown> = {
      token: adminToken.value,
    }

    if (form.startAt) payload.startAt = toIsoString(form.startAt)
    if (form.endAt) payload.endAt = toIsoString(form.endAt)
    if (form.targetMatches !== null) payload.targetMatches = form.targetMatches
    if (form.parsedPlayers.length > 0) payload.players = form.parsedPlayers

    applyResponse(
      await $fetch('/api/game/match', {
        method: 'POST',
        body: payload,
      }),
    )
  } catch (err) {
    error.value = getErrorMessage(err, 'Failed to update configuration')
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  const token = sessionStorage.getItem(ADMIN_TOKEN_KEY)
  if (!token) return

  await checkAdminAccess(token)
  if (!accessDenied.value) {
    await loadStats()
  }
})
</script>

<i18n lang="yaml">
en:
  adminMatchTitle: Match Game Admin
  statsTitle: Game Statistics
  matchesSoFar: Matches So Far
  targetMatches: Target Matches
  triedCount: Total Tries
  elapsedTime: Elapsed Time
  remainingTime: Remaining Time
  expectedRemainingTries: Expected Remaining Tries
  exportTitle: Export Match Data
  exportAll: Export All
  exportSuccessOnly: Export Successful Matches
  exportFailedOnly: Export Failed Attempts
  resetTries: Reset All Tries
  resetTriesConfirm: Are you sure you want to delete all match tries? This cannot be undone.
  configTitle: Game Configuration
  startAt: Start Date & Time
  endAt: End Date & Time
  players: Participating Players (UUIDs)
  enterPlayerUUIDs: Enter player UUIDs, one per line
  validUUIDs: valid UUIDs
  updateConfig: Update Configuration
  updating: Updating...
  refresh: Refresh Stats
  accessDenied: Access Denied
  adminToken: Admin token
  signIn: Sign in
  tagsDescription: Write each URL onto the wristband of the guest with the invitation code before it. The URL holds no invitation code, so a copied wristband cannot sign anyone in.
  tagsTitle: Wristbands
de:
  adminMatchTitle: Match-Spiel Admin
  statsTitle: Spielstatistiken
  matchesSoFar: Treffer bisher
  targetMatches: Ziel-Treffer
  triedCount: Gesamtversuche
  elapsedTime: Verstrichene Zeit
  remainingTime: Verbleibende Zeit
  expectedRemainingTries: Erwartete verbleibende Versuche
  exportTitle: Match-Daten exportieren
  exportAll: Alle exportieren
  exportSuccessOnly: Erfolgreiche Treffer exportieren
  exportFailedOnly: Fehlgeschlagene Versuche exportieren
  resetTries: Alle Versuche zurücksetzen
  resetTriesConfirm: Bist du sicher, dass du alle Match-Versuche löschen möchtest? Dies kann nicht rückgängig gemacht werden.
  configTitle: Spielkonfiguration
  startAt: Startdatum & -uhrzeit
  endAt: Enddatum & -uhrzeit
  players: Teilnehmende Spieler (UUIDs)
  enterPlayerUUIDs: Spieler-UUIDs eingeben, eine pro Zeile
  validUUIDs: gültige UUIDs
  updateConfig: Konfiguration aktualisieren
  updating: Wird aktualisiert...
  refresh: Statistiken aktualisieren
  accessDenied: Zugriff verweigert
  adminToken: Admin-Token
  signIn: Anmelden
  tagsDescription: Schreibe jede URL auf das Armband des Gastes mit dem davorstehenden Teilnahmecode. Die URL enthält keinen Teilnahmecode, sodass ein kopiertes Armband niemanden anmeldet.
  tagsTitle: Armbänder
</i18n>
