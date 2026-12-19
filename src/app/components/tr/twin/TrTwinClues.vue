<template>
  <ul class="m-0 flex list-none flex-col gap-2 p-0">
    <li
      v-for="clue in clues"
      :key="clue.name"
      class="flex items-center gap-2.5 text-[15px] text-gray-800 dark:text-neutral-300"
    >
      <span
        class="flex size-7 shrink-0 items-center justify-center rounded-lg bg-gray-200 dark:bg-[#2a2a2a]"
      >
        <svg
          aria-hidden="true"
          class="size-4"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2.25"
          viewBox="0 0 24 24"
        >
          <template v-if="clue.relation === 'earlier'">
            <path d="M12 19V5" />
            <path d="m6 11 6-6 6 6" />
          </template>
          <template v-else>
            <path d="M12 5v14" />
            <path d="m6 13 6 6 6-6" />
          </template>
        </svg>
      </span>
      {{
        clue.relation === 'earlier'
          ? t('earlier', { name: clue.name })
          : t('later', { name: clue.name })
      }}
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{ clues: TwinClue[] }>()

const { t } = useI18n()
</script>

<i18n lang="yaml">
de:
  earlier: 'Kam früher als {name}'
  later: 'Kam später als {name}'
en:
  earlier: 'Arrived before {name}'
  later: 'Arrived after {name}'
</i18n>
