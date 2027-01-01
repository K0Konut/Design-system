<script setup lang="ts">
import BeforeAfter from '../../components/animations/BeforeAfter.vue'
import type { Lang } from '../fiche'

// Le même mur, au trait puis en couleur
defineProps<{ label: string; start?: number; lang: Lang }>()
</script>

<template>
  <BeforeAfter :label="label" :start="start">
    <template #before>
      <div class="wall fond-violet">
        <p class="display">{{ lang === 'fr' ? 'Le plan' : 'The plan' }}</p>
        <i v-for="n in 24" :key="n" />
      </div>
    </template>
    <template #after>
      <div class="wall built fond-lime">
        <p class="display">{{ lang === 'fr' ? 'Le mur' : 'The wall' }}</p>
        <i v-for="n in 24" :key="n" />
      </div>
    </template>
  </BeforeAfter>
</template>

<style scoped>
.wall {
  position: relative;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 6px;
  padding: var(--space-5);
}
i {
  height: 2.5rem;
  border: 2px dashed var(--color-text);
  border-radius: 6px;
}
.built i {
  border-style: solid;
  background: var(--color-highlight);
}
.built i:nth-of-type(5n) {
  background: var(--pink-500);
}
p {
  grid-column: 1 / -1;
  font-size: var(--text-h2);
}
.built p {
  text-align: right;
}
</style>
