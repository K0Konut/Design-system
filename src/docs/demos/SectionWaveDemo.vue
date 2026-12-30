<script setup lang="ts">
import type { Fond } from '../../components/fonds/fonds'
import SectionWave from '../../components/fonds/SectionWave.vue'
import type { Lang } from '../fiche'

// La vague n'a de sens qu'entre deux sections ; transparente, elle se pose dans celle du dessus
defineProps<{ seed: number; from: Fond; to: Fond; transparent?: boolean; lang: Lang }>()
</script>

<template>
  <div :class="`fond-${from}`">
    <p>{{ lang === 'fr' ? 'La section du dessus' : 'The section above' }}</p>
    <SectionWave :seed="seed" :from="from" :to="to" :transparent="transparent" />
  </div>
  <div :class="`fond-${to}`">
    <p>{{ lang === 'fr' ? 'La section du dessous' : 'The section below' }}</p>
  </div>
</template>

<style scoped>
p {
  margin: 0;
  padding: var(--space-8) var(--gutter);
  font-weight: var(--weight-bold);
}
</style>
