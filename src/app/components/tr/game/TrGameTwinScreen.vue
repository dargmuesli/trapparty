<template>
  <div class="flex flex-col gap-6">
    <h1 class="text-center text-8xl">{{ t('title') }}</h1>
    <p v-if="leaderboard" class="text-center text-5xl">
      {{ t('total', { count: leaderboard.matchesTotal }) }}
    </p>
    <div class="grid grid-cols-2 gap-10">
      <section>
        <h2 class="mb-4 text-5xl">{{ t('leaderboard') }}</h2>
        <ol class="flex list-none flex-col gap-2 p-0 text-4xl">
          <li v-for="(entry, i) in leaderboard?.entries.slice(0, 10)" :key="i">
            <VioCard class="flex justify-between px-6 py-3">
              <span>{{ `${i + 1}. ${entry.name}` }}</span>
              <span class="font-bold">{{
                t('points', { count: entry.points })
              }}</span>
            </VioCard>
          </li>
        </ol>
      </section>
      <section>
        <h2 class="mb-4 text-5xl">{{ t('live') }}</h2>
        <p
          v-for="match in feed"
          :key="match.at + match.symbol"
          class="mb-4 text-4xl"
        >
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
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { gameId } = defineProps<{ gameId: number }>()
const { feed, leaderboard, round } = useTwinLive(() => gameId)

// a new round started
watch(round, (r) => {
  if (r?.gameId !== undefined && r.gameId !== gameId)
    navigateTo(localePath({ path: `/game/${r.gameId}/statistic` }))
})
</script>

<i18n lang="yaml">
de:
  title: Trap Twin
  total: '{count} Twins heute Nacht gefunden'
  leaderboard: Bestenliste
  live: Live
  foundEachOther: '{a} & {b} haben sich gefunden (+{points})'
  points: '{count} Punkte'
en:
  title: Trap Twin
  total: '{count} twins found tonight'
  leaderboard: Leaderboard
  live: Live
  foundEachOther: '{a} & {b} found each other (+{points})'
  points: '{count} points'
</i18n>
