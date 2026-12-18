<script setup lang="ts">
/** Button from the wireframe: Primary (filled) / Secondary (outlined) / Icon (square). */
withDefaults(defineProps<{ variant?: 'primary' | 'secondary' | 'icon'; type?: 'button' | 'submit' }>(), {
  variant: 'secondary',
  type: 'button',
})
</script>

<template>
  <button
    :type="type"
    class="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-neutral-900 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40"
    :class="{
      'bg-neutral-900 px-4 text-white hover:bg-neutral-700': variant === 'primary',
      'bg-white px-3 text-neutral-900 hover:bg-neutral-100': variant === 'secondary',
      'size-9 bg-white text-neutral-900 hover:bg-neutral-100': variant === 'icon',
    }"
  >
    <slot />
  </button>
</template>
