<template>
  <div
    class="flex items-start gap-3 rounded-xl bg-red-100 px-4 py-3.5 text-left text-[15px] leading-snug text-red-900 dark:bg-[#3a1414] dark:text-red-200"
    role="alert"
  >
    <svg
      aria-hidden="true"
      class="mt-px size-5 shrink-0"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5" />
      <path d="M12 16.5v.01" />
    </svg>
    <span><slot /></span>
  </div>
</template>
