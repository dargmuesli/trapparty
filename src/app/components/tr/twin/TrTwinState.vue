<template>
  <section
    class="flex flex-1 flex-col items-center justify-center gap-6 text-center"
  >
    <div
      class="flex size-30 items-center justify-center rounded-full border text-gray-900 dark:text-white"
      :class="
        dashed
          ? 'border-dashed border-gray-400 dark:border-neutral-600'
          : 'border-gray-200 bg-gray-100 dark:border-[#2e2e2e] dark:bg-[#1f1f1f]'
      "
    >
      <slot name="icon" />
    </div>
    <div class="flex flex-col gap-2">
      <p class="m-0 text-2xl font-bold">{{ title }}</p>
      <p
        class="m-0 max-w-75 text-base leading-normal text-gray-600 dark:text-neutral-400"
      >
        <slot />
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
const { dashed = false } = defineProps<{
  dashed?: boolean
  title: string
}>()
</script>
