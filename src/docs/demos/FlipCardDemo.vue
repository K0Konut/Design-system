<script setup lang="ts">
import FlipCard from '../../components/animations/FlipCard.vue'
import PosterCard from '../../components/ui/PosterCard.vue'
import type { Lang } from '../fiche'

defineProps<{ flipLabel?: string; backLabel?: string; lang: Lang }>()
</script>

<template>
  <FlipCard :flip-label="flipLabel" :back-label="backLabel">
    <template #front>
      <PosterCard fond="lime" :lift="false">
        <p class="display">{{ lang === 'fr' ? 'Qui a posé la première brique\u00a0?' : 'Who laid the first brick?' }}</p>
      </PosterCard>
    </template>
    <template #back>
      <PosterCard fond="rose" :lift="false">
        <p class="display">{{ lang === 'fr' ? 'Toi, en la copiant.' : 'You did, by copying it.' }}</p>
      </PosterCard>
    </template>
  </FlipCard>
</template>

<style scoped>
.display {
  min-height: 9rem;
  font-size: var(--text-h2);
}
</style>
