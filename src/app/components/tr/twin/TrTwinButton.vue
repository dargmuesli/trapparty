<template>
  <VioLink v-if="to" :class="classComputed" :is-colored="false" :to>
    <slot name="icon" />
    <slot />
    <TrTwinIconArrow v-if="arrow" />
  </VioLink>
  <button v-else :class="classComputed" :disabled :type>
    <slot name="icon" />
    <slot />
    <TrTwinIconArrow v-if="arrow" />
  </button>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const {
  arrow = false,
  danger = false,
  disabled = false,
  inline = false,
  to = undefined,
  type = 'button',
  variant = 'primary',
} = defineProps<{
  arrow?: boolean
  /** Red outline, for secondary buttons that end or erase something. */
  danger?: boolean
  disabled?: boolean
  /** Sizes to its content instead of the full width, for beside an input. */
  inline?: boolean
  to?: RouteLocationRaw
  type?: 'button' | 'submit'
  variant?: 'primary' | 'secondary'
}>()

const classComputed = computed(() => [
  'flex items-center justify-center gap-2.5 rounded-xl no-underline transition active:scale-[0.98] disabled:opacity-50',
  inline ? 'shrink-0 px-5' : 'w-full',
  variant === 'primary'
    ? 'h-14 bg-gray-900 text-[17px] font-bold text-white shadow-lg dark:bg-white dark:text-[#161616]'
    : danger
      ? 'h-12 border border-red-600 bg-transparent font-semibold text-red-700 dark:border-red-400 dark:text-red-300'
      : 'h-12 border border-gray-300 bg-transparent font-semibold text-gray-900 dark:border-neutral-600 dark:text-white',
])
</script>
