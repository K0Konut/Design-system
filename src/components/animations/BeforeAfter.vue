<script setup lang="ts">
import { ref } from 'vue'

/* Deux états superposés, qu'une poignée découvre. Un vrai curseur, transparent, couvre la scène : souris, doigt et
   clavier viennent avec lui. */
const props = withDefaults(
  defineProps<{
    label: string
    /** Position de départ (%) */
    start?: number
  }>(),
  { start: 50 },
)
const at = ref(props.start)
</script>

<template>
  <div class="compare" :style="{ '--at': at / 100 }">
    <div class="side"><slot name="before" /></div>
    <div class="side after"><slot name="after" /></div>
    <input v-model.number="at" type="range" min="0" max="100" :aria-label="label" />
    <span class="bar" aria-hidden="true"><i /></span>
  </div>
</template>

<style scoped>
.compare {
  /* Où se trouve le milieu de la poignée : elle ne sort jamais du cadre, comme celle du curseur */
  --x: calc(var(--target-min) / 2 + (100% - var(--target-min)) * var(--at));
  position: relative;
  display: grid;
  overflow: clip;
  border-radius: var(--radius-md);
}
.side {
  display: grid;
  grid-area: 1 / 1;
  min-width: 0;
}
.after {
  clip-path: inset(0 0 0 var(--x));
}
input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  appearance: none;
  background: none;
  opacity: 0;
  cursor: ew-resize;
  /* Le doigt fait toujours défiler la page de haut en bas */
  touch-action: pan-y;
}
input::-webkit-slider-thumb {
  appearance: none;
  width: var(--target-min);
  height: 100vh;
}
input::-moz-range-thumb {
  width: var(--target-min);
  height: 100vh;
  border: 0;
}
.bar {
  position: absolute;
  inset-block: 0;
  left: var(--x);
  display: grid;
  place-items: center;
  width: var(--target-min);
  translate: -50% 0;
  pointer-events: none;
}
.bar::before {
  content: '';
  position: absolute;
  inset-block: 0;
  width: 3px;
  background: var(--color-text);
}
i {
  position: relative;
  width: var(--target-min);
  height: calc(var(--target-min) / 2);
  border: 3px solid var(--color-text);
  border-radius: var(--radius-sm);
  background: var(--color-action);
  transition: transform var(--duration-fast) var(--ease-out);
}
input:active + .bar i {
  transform: scale(var(--grab-scale));
}
input:focus-visible + .bar i {
  outline: var(--focus-width) solid var(--color-focus);
  outline-offset: var(--focus-offset);
}
</style>
