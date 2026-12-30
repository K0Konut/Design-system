<script setup lang="ts">
import { ref } from 'vue'
import { reducedMotion } from '../../composables/motion'

/* Le contenu bascule vers la souris, comme une plaque posée sur un ressort. */
const props = withDefaults(
  defineProps<{
    /** Bascule la plus forte, au bord (degrés) */
    max?: number
    /** Grossissement au survol */
    scale?: number
  }>(),
  { max: 12, scale: 1.03 },
)

const root = ref<HTMLElement>()
const transform = ref<string>()
function onMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !root.value || reducedMotion().matches) return
  // Le cadre, qui ne bouge pas : mesurer la plaque basculée la ferait trembler
  const { left, top, width, height } = root.value.getBoundingClientRect()
  const x = Math.min(1, Math.max(-1, ((event.clientX - left) / width) * 2 - 1))
  const y = Math.min(1, Math.max(-1, ((event.clientY - top) / height) * 2 - 1))
  transform.value = `rotateX(${-y * props.max}deg) rotateY(${x * props.max}deg) scale(${props.scale})`
}
</script>

<template>
  <div ref="root" class="tilt" @pointermove="onMove" @pointerleave="transform = undefined">
    <div class="plate" :style="{ transform }"><slot /></div>
  </div>
</template>

<style scoped>
.tilt {
  perspective: 800px;
}
.plate {
  transform: rotateX(0deg) rotateY(0deg) scale(1);
  transition: transform var(--duration-fast) var(--ease-out);
}
</style>
