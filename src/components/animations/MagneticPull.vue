<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { reducedMotion } from '../../composables/motion'

/* Le contenu est attiré par la souris quand elle passe près de lui, puis revient à sa place. */
const props = withDefaults(
  defineProps<{
    /** Part de la distance parcourue vers la souris : 0 immobile, 1 collé à elle */
    strength?: number
    /** Distance d'attraction autour du contenu (px) */
    reach?: number
  }>(),
  { strength: 0.35, reach: 60 },
)

const root = ref<HTMLElement>()
const pull = ref({ x: 0, y: 0 })

function onMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !root.value) return
  // Le cadre, qui ne bouge pas : mesurer le contenu attiré le ferait trembler
  const { left, top, width, height } = root.value.getBoundingClientRect()
  const x = event.clientX - left - width / 2
  const y = event.clientY - top - height / 2
  const near =
    Math.abs(x) < width / 2 + props.reach &&
    Math.abs(y) < height / 2 + props.reach &&
    !reducedMotion().matches
  if (near) pull.value = { x: x * props.strength, y: y * props.strength }
  else if (pull.value.x || pull.value.y) release()
}
const release = () => (pull.value = { x: 0, y: 0 })

onMounted(() => {
  addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', release)
})
onBeforeUnmount(() => {
  removeEventListener('pointermove', onMove)
  document.documentElement.removeEventListener('pointerleave', release)
})
</script>

<template>
  <span ref="root" class="magnet">
    <span class="pulled" :style="{ translate: `${pull.x}px ${pull.y}px` }"><slot /></span>
  </span>
</template>

<style scoped>
.magnet,
.pulled {
  display: inline-block;
}
.pulled {
  transition: translate var(--duration-fast) var(--ease-out);
}
</style>
