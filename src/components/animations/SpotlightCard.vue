<script setup lang="ts">
import { ref } from 'vue'

/* Carte éclairée par la souris : un halo suit le curseur, et le contour s'allume là où il passe. */
withDefaults(
  defineProps<{
    /** Token de couleur du halo ; par défaut, la couleur de mise en valeur du fond */
    tone?: string
    /** Rayon du halo (px) */
    size?: number
    /** Balise de l'élément (article, li…) */
    as?: string
  }>(),
  { tone: 'color-highlight', size: 260, as: 'div' },
)

const card = ref<HTMLElement>()
function onMove(event: PointerEvent) {
  const el = card.value
  if (!el) return
  const { left, top } = el.getBoundingClientRect()
  el.style.setProperty('--x', `${event.clientX - left}px`)
  el.style.setProperty('--y', `${event.clientY - top}px`)
}
</script>

<template>
  <component
    :is="as"
    ref="card"
    class="spot"
    :style="{ '--tone': `var(--${tone})`, '--size': `${size}px` }"
    @pointermove="onMove"
  >
    <slot />
  </component>
</template>

<style scoped>
.spot {
  --x: 50%;
  --y: 50%;
  position: relative;
  isolation: isolate;
  padding: var(--space-6);
  border: var(--border-strong) solid var(--color-text-subtle);
  border-radius: var(--radius-md);
}
.spot::before,
.spot::after {
  content: '';
  position: absolute;
  z-index: -1;
  inset: calc(-1 * var(--border-strong));
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--duration-fast) var(--ease-out);
}
.spot::before {
  background: radial-gradient(
    var(--size) circle at var(--x) var(--y),
    color-mix(in srgb, var(--tone) 28%, transparent),
    transparent
  );
}
/* Le contour : le même halo, plein, dont un masque ne garde que le bord */
.spot::after {
  z-index: 0;
  padding: var(--underline);
  background: radial-gradient(var(--size) circle at var(--x) var(--y), var(--tone), transparent);
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
}
.spot:is(:hover, :focus-within)::before,
.spot:is(:hover, :focus-within)::after {
  opacity: 1;
}
/* Animations réduites : la carte s'éclaire tout entière, sans suivre la souris */
@media (prefers-reduced-motion: reduce) {
  .spot::before {
    background: color-mix(in srgb, var(--tone) 14%, transparent);
  }
  .spot::after {
    background: var(--tone);
  }
}
</style>
