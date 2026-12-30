<script setup lang="ts">
import InfiniteMarquee from '../../components/animations/InfiniteMarquee.vue'
import type { Lang } from '../fiche'
import { MARQUEE } from '../samples'

defineProps<{
  speed?: number
  reverse?: boolean
  pauseLabel?: string
  playLabel?: string
  lang: Lang
}>()
</script>

<template>
  <InfiniteMarquee
    :speed="speed"
    :reverse="reverse"
    :pause-label="pauseLabel"
    :play-label="playLabel"
  >
    <span v-for="word in MARQUEE[lang]" :key="word" class="display">{{ word }}</span>
  </InfiniteMarquee>
</template>

<style scoped>
.display {
  font-size: var(--text-h2);
}
</style>
