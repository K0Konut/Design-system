<script setup lang="ts">
import TiltCard from '../../components/animations/TiltCard.vue'
import PosterCard from '../../components/ui/PosterCard.vue'
import type { Lang } from '../fiche'

defineProps<{ max?: number; scale?: number; lang: Lang }>()
</script>

<template>
  <TiltCard :max="max" :scale="scale">
    <PosterCard fond="lime" :lift="false">
      <p class="display">{{ lang === 'fr' ? 'Plaque de chantier' : 'Site plate' }}</p>
    </PosterCard>
  </TiltCard>
</template>

<style scoped>
.display {
  font-size: var(--text-h2);
}
</style>
