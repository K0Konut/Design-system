<script setup lang="ts">
import { ref } from 'vue'
import { useOnScreen } from '../../composables/useOnScreen'

/* Trois rideaux de lumière qui dérivent derrière une section. Tout est en CSS : des dégradés déplacés, sans flou
   ni WebGL ; à l'arrêt hors de l'écran. */
withDefaults(
  defineProps<{
    /** Tokens de couleur des trois rideaux */
    first?: string
    second?: string
    third?: string
    speed?: number
    /** Force de la lumière, de 0 à 1 */
    intensity?: number
  }>(),
  { first: 'violet-500', second: 'pink-500', third: 'topo-via', speed: 1, intensity: 0.7 },
)
const root = ref<HTMLElement>()
const visible = ref(true)
useOnScreen(root, (on) => (visible.value = on))
</script>

<template>
  <div
    ref="root"
    :class="['aurora', { paused: !visible || !speed }]"
    :style="{ '--rate': speed || 1, '--intensity': intensity }"
    aria-hidden="true"
  >
    <i
      v-for="(tone, i) in [first, second, third]"
      :key="i"
      :style="{ '--tone': `var(--${tone})` }"
    />
  </div>
</template>

<style scoped>
.aurora {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  opacity: var(--intensity);
}
i {
  --turn: 18deg;
  position: absolute;
  inset: -40% -20%;
  background: radial-gradient(closest-side, var(--tone), transparent);
  transform: translate(-28%, -12%) rotate(var(--turn)) scale(0.75, 0.8);
  animation: drift calc(19s / var(--rate)) ease-in-out infinite alternate;
}
i:nth-child(2) {
  --turn: -24deg;
  transform: translate(24%, 14%) rotate(var(--turn)) scale(0.6, 0.6);
  animation: drift-back calc(23s / var(--rate)) ease-in-out infinite alternate;
}
i:nth-child(3) {
  --turn: 40deg;
  transform: translate(6%, -26%) rotate(var(--turn)) scale(0.7, 0.45);
  animation: drift calc(29s / var(--rate)) ease-in-out infinite alternate-reverse;
}
.paused i {
  animation-play-state: paused;
}
@keyframes drift {
  to {
    transform: translate(16%, 16%) rotate(calc(var(--turn) * -1)) scale(0.95, 0.6);
  }
}
@keyframes drift-back {
  to {
    transform: translate(-22%, -18%) rotate(calc(var(--turn) * -1)) scale(0.85, 0.75);
  }
}
@media (prefers-reduced-motion: reduce) {
  i,
  i:nth-child(n) {
    animation: none;
  }
}
</style>
