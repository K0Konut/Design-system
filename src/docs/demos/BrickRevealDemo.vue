<script setup lang="ts">
import BrickReveal from '../../components/animations/BrickReveal.vue'
import PosterCard from '../../components/ui/PosterCard.vue'
import type { Lang } from '../fiche'

defineProps<{ columns?: number; rows?: number; duration?: number; tone?: string; lang: Lang }>()
</script>

<template>
  <BrickReveal v-bind="{ columns, rows, duration, tone }">
    <PosterCard fond="rose" :lift="false">
      <p class="display">{{ lang === 'fr' ? 'Le mur est ouvert.' : 'The wall is open.' }}</p>
    </PosterCard>
  </BrickReveal>
</template>

<style scoped>
.display {
  display: grid;
  align-items: end;
  min-height: 12rem;
  font-size: var(--text-h1);
}
</style>
