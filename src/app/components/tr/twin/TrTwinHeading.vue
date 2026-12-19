<template>
  <h2
    class="m-0 flex items-center gap-2 text-[13px] font-bold tracking-[0.08em] text-gray-600 uppercase dark:text-neutral-400"
  >
    <span
      v-if="live"
      aria-hidden="true"
      class="size-2 rounded-full bg-lime-600 dark:bg-[#d4f73a]"
    />
    <slot />
  </h2>
</template>

<script setup lang="ts">
const { live = false } = defineProps<{ live?: boolean }>()
</script>
