<script setup lang="ts">
import PosterGrid from '../../components/mise-en-page/PosterGrid.vue'
import PosterCard from '../../components/ui/PosterCard.vue'
import type { Lang } from '../fiche'
import { STEPS } from '../samples'

defineProps<{ columns: 3 | 5; count: number; lang: Lang }>()
const FONDS = ['lime', 'rose', 'creme', 'vif', 'nuit'] as const
</script>

<template>
  <PosterGrid :columns="columns">
    <PosterCard
      v-for="(step, i) in STEPS[lang].slice(0, count)"
      :key="step.title"
      as="article"
      :fond="FONDS[i]"
    >
      <h2 class="display">{{ step.title }}</h2>
      <p>{{ step.text }}</p>
    </PosterCard>
  </PosterGrid>
</template>

<style scoped>
h2 {
  font-size: var(--text-h3);
}
p {
  margin: var(--space-3) 0 0;
}
</style>
