<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useOnScreen } from '../../composables/useOnScreen'

/* Un mur cache le contenu ; à l'arrivée à l'écran, ses briques tombent une à une. */
const props = withDefaults(
  defineProps<{
    /** Briques par rang */
    columns?: number
    rows?: number
    /** Temps pour démonter tout le mur (ms) */
    duration?: number
    /** Token de couleur des briques ; par défaut, la mise en valeur du fond */
    tone?: string
  }>(),
  { columns: 6, rows: 6, duration: 900, tone: 'color-highlight' },
)

const root = ref<HTMLElement>()
// Pas de mur dans le HTML : sans script, le contenu est là
const state = ref<'none' | 'up' | 'falling'>('none')

const bricks = computed(() =>
  Array.from({ length: props.rows }, (_, row) =>
    // Un rang sur deux est décalé d'une demi-brique, et en compte une de plus
    Array.from({ length: props.columns + (row % 2) }, (_, col) => ({
      key: `${row}:${col}`,
      left: `${((col - (row % 2) / 2) / props.columns) * 100}%`,
      top: `${(row / props.rows) * 100}%`,
      // Le haut du mur part d'abord, avec un peu de désordre
      '--wait': `${((row + ((col * 7 + row * 3) % 5) / 2) / (props.rows + 2)) * props.duration}ms`,
      '--turn': `${((col * 5 + row * 3) % 7) * 8 - 24}deg`,
    })),
  ).flat(),
)

/** Un peu plus que la chute de la dernière brique */
const FALL = 800
let timer: ReturnType<typeof setTimeout> | undefined
onMounted(() => (state.value = 'up'))
useOnScreen(root, (visible) => {
  if (!visible || state.value !== 'up') return
  state.value = 'falling'
  timer = setTimeout(() => (state.value = 'none'), props.duration + FALL)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div ref="root" class="reveal-wall">
    <slot />
    <div
      v-if="state !== 'none'"
      :class="['wall', { falling: state === 'falling' }]"
      :style="{
        '--w': `${100 / columns}%`,
        '--h': `${100 / rows}%`,
        '--tone': `var(--${tone})`,
      }"
      aria-hidden="true"
    >
      <i v-for="{ key, ...style } in bricks" :key="key" :style="style" />
    </div>
  </div>
</template>

<style scoped>
.reveal-wall {
  position: relative;
  isolation: isolate;
  overflow: clip;
}
.wall {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}
i {
  position: absolute;
  width: var(--w);
  /* Un pixel de plus : aucun jour entre deux rangs */
  height: calc(var(--h) + 1px);
  border: 1px solid color-mix(in srgb, var(--tone), var(--color-bg) 35%);
  border-radius: 4px;
  background: var(--tone);
}
.falling i {
  animation: fall 700ms cubic-bezier(0.5, 0, 0.9, 0.5) var(--wait) both;
}
@keyframes fall {
  to {
    opacity: 0;
    transform: translateY(140%) rotate(var(--turn));
  }
}
/* Le mur s'efface d'un bloc */
@media (prefers-reduced-motion: reduce) {
  .falling i {
    animation: none;
  }
  .falling {
    opacity: 0;
    transition: opacity var(--duration-reduced) var(--ease-out);
  }
}
</style>
