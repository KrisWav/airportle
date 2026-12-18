<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { APP_NAME } from '@/config'
import { useGameStore } from '@/stores/game'
import { useUiStore } from '@/stores/ui'
import { formatLongDate, today } from '@/utils/date'

const ui = useUiStore()
const game = useGameStore()

const dateLabel = computed(() => formatLongDate(game.date ?? today()))
</script>

<template>
  <header class="mb-4 border-b border-neutral-300 py-5 md:mb-6">
    <div class="flex items-center gap-2 md:gap-4">
      <RouterLink :to="{ name: 'today' }" class="flex-1 text-xl font-bold tracking-[0.2em] md:flex-none md:text-2xl">
        {{ APP_NAME.toUpperCase() }}
      </RouterLink>
      <p class="hidden flex-1 text-sm text-neutral-500 md:block">{{ dateLabel }}</p>

      <!-- Desktop: text buttons -->
      <nav class="hidden gap-2 md:flex">
        <BaseButton @click="ui.open('help')">? How to play</BaseButton>
        <BaseButton @click="$router.push({ name: 'archive' })">Archive</BaseButton>
        <BaseButton @click="ui.open('stats')">Stats</BaseButton>
      </nav>

      <!-- Mobile: icon buttons -->
      <nav class="flex gap-2 md:hidden">
        <BaseButton variant="icon" aria-label="How to play" @click="ui.open('help')">?</BaseButton>
        <BaseButton variant="icon" aria-label="Archive" @click="$router.push({ name: 'archive' })">📅</BaseButton>
        <BaseButton variant="icon" aria-label="Statistics" @click="ui.open('stats')">📊</BaseButton>
      </nav>
    </div>
    <p class="mt-3 text-sm text-neutral-500 md:hidden">{{ dateLabel }}</p>
  </header>
</template>
