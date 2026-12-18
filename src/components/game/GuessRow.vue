<script setup lang="ts">
import { computed } from 'vue'
import { useAirportsStore } from '@/stores/airports'
import type { Guess } from '@/types'
import { bearingArrow } from '@/utils/geo'

const props = defineProps<{ guess: Guess; index: number }>()
const airports = useAirportsStore()

const airport = computed(() => airports.find(props.guess.iata))
const isCorrect = computed(() => props.guess.distanceKm === 0)
const km = computed(() => props.guess.distanceKm.toLocaleString('cs-CZ'))
</script>

<template>
  <li>
    <div class="flex items-center gap-3 text-sm">
      <span class="flex-1 truncate">
        {{ index + 1 }} · {{ airport?.city ?? airport?.name ?? guess.iata }} ({{ guess.iata }})
      </span>
      <span class="text-neutral-600">{{ km }} km</span>
      <span class="w-4 text-center font-bold" :aria-label="isCorrect ? 'correct' : `direction ${Math.round(guess.bearingDeg)}°`">
        {{ isCorrect ? '✓' : bearingArrow(guess.bearingDeg) }}
      </span>
      <span class="w-11 text-right font-bold">{{ guess.closeness }} %</span>
    </div>
    <div class="mt-1.5 h-1.5 rounded-full bg-neutral-200">
      <div class="h-full rounded-full bg-neutral-500" :style="{ width: `${guess.closeness}%` }" />
    </div>
  </li>
</template>
