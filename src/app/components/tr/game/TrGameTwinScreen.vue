<template>
  <div class="grid min-h-screen grid-cols-3 gap-18 px-22 py-18">
    <section class="flex flex-col gap-10">
      <h1 class="m-0 text-[76px] leading-none font-extrabold tracking-tight">
        {{ t('title') }}
      </h1>
      <div v-if="leaderboard" class="flex flex-col gap-1">
        <span
          class="text-[220px] leading-[0.9] font-extrabold tracking-tighter text-lime-700 tabular-nums dark:text-[#d4f73a]"
        >
          {{ leaderboard.matchesTotal }}
        </span>
        <span class="text-[40px] font-semibold">
          {{ t('total', leaderboard.matchesTotal) }}
        </span>
      </div>
      <ol
        class="mt-auto mb-0 flex list-none flex-col gap-5 p-0 text-[30px] leading-snug text-gray-700 dark:text-neutral-300"
      >
        <li
          v-for="(step, i) in [t('how1'), t('how2'), t('how3')]"
          :key="i"
          class="flex items-baseline gap-5"
        >
          <span class="font-extrabold text-gray-900 dark:text-white">{{
            i + 1
          }}</span>
          {{ step }}
        </li>
      </ol>
    </section>

    <section class="flex flex-col gap-6">
      <h2
        class="m-0 text-[28px] font-bold tracking-widest text-gray-600 uppercase dark:text-neutral-400"
      >
        {{ t('leaderboard') }}
      </h2>
      <ol class="m-0 flex list-none flex-col gap-3 p-0">
        <li
          v-for="(entry, i) in leaderboard?.entries.slice(0, 8)"
          :key="i"
          class="flex items-center gap-6 rounded-2xl bg-gray-100 px-7 py-4.5 text-[38px] dark:bg-[#1f1f1f]"
        >
          <span class="w-11 text-gray-600 tabular-nums dark:text-neutral-400">
            {{ i + 1 }}
          </span>
          <span class="flex-1 font-semibold">{{ entry.name }}</span>
          <span class="font-extrabold tabular-nums">{{ entry.points }}</span>
        </li>
      </ol>
    </section>

    <section class="flex flex-col gap-6 overflow-hidden">
      <TrTwinHeading class="text-[28px]! tracking-widest! [&>span]:size-4" live>
        {{ t('live') }}
      </TrTwinHeading>
      <ul class="m-0 flex list-none flex-col p-0">
        <li
          v-for="match in feed.slice(0, 6)"
          :key="match.at + match.symbol"
          class="flex items-center gap-6 border-b border-gray-200 py-5.5 text-[34px] dark:border-[#262626]"
        >
          <span class="w-16 text-center text-5xl">{{ match.symbol }}</span>
          <span class="flex-1 leading-tight">
            {{ t('names', { a: match.names[0], b: match.names[1] }) }}
          </span>
          <span class="font-extrabold text-lime-700 dark:text-[#d4f73a]">
            {{ t('pointsShort', { count: match.points }) }}
          </span>
        </li>
      </ul>
    </section>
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
  total: 'Twin heute Nacht gefunden | Twins heute Nacht gefunden'
  how1: Tippe dein eigenes Armband an und beanspruche es.
  how2: Erhalte Hinweise auf deinen geheimen Twin.
  how3: Tippe Armbänder an, bis du ihn findest.
  leaderboard: Bestenliste
  live: Live
  names: '{a} & {b}'
  pointsShort: '+{count}'
en:
  title: Trap Twin
  total: 'twin found tonight | twins found tonight'
  how1: Tap your own wristband and claim it.
  how2: Get clues about your secret twin.
  how3: Tap wristbands until you find them.
  leaderboard: Leaderboard
  live: Live
  names: '{a} & {b}'
  pointsShort: '+{count}'
</i18n>
