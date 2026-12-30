<script setup lang="ts">
import BentoGrid from '../../components/mise-en-page/BentoGrid.vue'
import DeviceFrame from '../../components/ui/DeviceFrame.vue'
import type { Lang } from '../fiche'
import { STEPS } from '../samples'

defineProps<{ count: number; glow?: boolean; reach?: number; tilt?: number; lang: Lang }>()
</script>

<template>
  <BentoGrid :glow="glow" :reach="reach" :tilt="tilt">
    <article v-for="(step, i) in STEPS[lang].slice(0, count)" :key="step.title" class="card">
      <DeviceFrame :device="i % 2 ? 'phone' : 'browser'" :label="step.title" />
      <div>
        <h3 class="display">{{ step.title }}</h3>
        <p>{{ step.text }}</p>
      </div>
    </article>
  </BentoGrid>
</template>

<style scoped>
.card {
  display: grid;
  gap: var(--space-4);
  align-content: start;
  padding: var(--space-5);
  border-radius: var(--radius-md);
  /* La carte garde ses couleurs sombres sur les six fonds */
  background: var(--neutral-900);
  color: var(--neutral-50);
}
h3 {
  font-size: var(--card-title, var(--text-h3));
}
p {
  margin: var(--space-2) 0 0;
}
</style>
