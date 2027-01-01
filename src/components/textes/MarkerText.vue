<script setup lang="ts">
import { ref } from 'vue'
import { useOnScreen } from '../../composables/useOnScreen'

/* Quelques mots passés au surligneur à leur arrivée à l'écran, même sur plusieurs lignes. */
withDefaults(
  defineProps<{
    /** Durée du trait (ms) */
    duration?: number
    /** Attente avant le trait (ms) */
    delay?: number
  }>(),
  { duration: 700, delay: 0 },
)

const root = ref<HTMLElement>()
// Surligné d'emblée dans le HTML : sans script, rien ne manque
const state = ref<'done' | 'pending' | 'drawing'>('done')
let first = true
useOnScreen(root, (visible) => {
  if (state.value === 'pending' && visible) state.value = 'drawing'
  else if (first) {
    state.value = 'pending'
    // L'état vide doit avoir été affiché pour que le trait se voie
    if (visible) requestAnimationFrame(() => requestAnimationFrame(() => (state.value = 'drawing')))
  }
  first = false
})
</script>

<template>
  <mark ref="root" :class="state" :style="{ '--time': `${duration}ms`, '--wait': `${delay}ms` }"
    ><slot
  /></mark>
</template>

<style scoped>
mark {
  padding: 0.05em 0.25em;
  border-radius: 0.2em;
  background: linear-gradient(var(--color-highlight), var(--color-highlight)) no-repeat 0 / 100%
    100%;
  color: var(--color-bg);
  /* Chaque ligne garde ses marges et ses arrondis */
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.pending {
  background-size: 0 100%;
  color: inherit;
}
.drawing {
  transition:
    background-size var(--time) var(--ease-out) var(--wait),
    color calc(var(--time) / 3) var(--wait);
}
/* Le fond apparaît sans se tracer */
@media (prefers-reduced-motion: reduce) {
  .pending {
    background-size: 100% 100%;
    color: var(--color-bg);
  }
}
@media (forced-colors: active) {
  mark {
    background: Mark;
    color: MarkText;
  }
}
</style>
