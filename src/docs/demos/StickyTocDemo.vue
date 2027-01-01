<script setup lang="ts">
import { computed } from 'vue'
import StickyToc from '../../components/ui/StickyToc.vue'
import type { Lang } from '../fiche'
import { STEPS } from '../samples'

// Le sommaire suit des blocs de la page : de quoi faire défiler dans le cadre
const props = defineProps<{ count: number; lang: Lang }>()
const items = computed(() =>
  STEPS[props.lang].slice(0, props.count).map((s, i) => ({ id: `bloc-${i + 1}`, label: s.title })),
)
</script>

<template>
  <div class="demo">
    <StickyToc :items="items" :label="lang === 'fr' ? 'Sommaire' : 'Contents'" />
    <div>
      <section v-for="(item, i) in items" :id="item.id" :key="item.id" class="block">
        <h2 class="display">{{ item.label }}</h2>
        <p>{{ STEPS[lang][i]!.text }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--space-7);
}
@media (min-width: 1024px) {
  .demo {
    grid-template-columns: var(--toc-width) minmax(0, 1fr);
    align-items: start;
  }
}
.block {
  min-height: 80vh;
}
h2 {
  font-size: var(--text-h2);
}
</style>
