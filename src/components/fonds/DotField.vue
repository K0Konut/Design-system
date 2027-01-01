<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useCanvasLoop } from '../../composables/useCanvasLoop'

/* Une grille de points qui s'écartent de la souris, puis reviennent. Une houle légère les fait vivre sans elle. */
const props = withDefaults(
  defineProps<{
    /** Token de couleur des points écartés ; par défaut, la mise en valeur du fond */
    tone?: string
    /** Distance entre deux points (px) */
    gap?: number
    /** Rayon d'action de la souris (px) */
    reach?: number
  }>(),
  { tone: 'color-highlight', gap: 28, reach: 120 },
)

const SIZE = 1.6
/** Écart le plus grand, en part du rayon d'action */
const PUSH = 0.35
/** Vitesse du retour (par seconde) */
const SPEED = 9

const canvas = ref<HTMLCanvasElement>()
let dots: { x: number; y: number; dx: number; dy: number }[] = []
let time = 0
/** Position de la souris dans la fenêtre ; aucune tant qu'elle n'a pas bougé */
let mouse: { x: number; y: number } | undefined

const { redraw } = useCanvasLoop(canvas, {
  resize(width, height) {
    const gap = Math.max(8, props.gap)
    dots = []
    for (let y = gap / 2; y < height; y += gap)
      for (let x = gap / 2; x < width; x += gap) dots.push({ x, y, dx: 0, dy: 0 })
  },
  draw(context, dt) {
    const el = canvas.value!
    const { color, caretColor } = getComputedStyle(el)
    const { left, top } = el.getBoundingClientRect()
    time += dt
    const ease = 1 - Math.exp(-dt * SPEED)
    for (const dot of dots) {
      let toX = 0
      let toY = 0
      if (mouse && dt) {
        const x = dot.x - (mouse.x - left)
        const y = dot.y - (mouse.y - top)
        const far = Math.hypot(x, y) || 1
        const push = Math.max(0, 1 - far / props.reach) * props.reach * PUSH
        toX = (x / far) * push
        toY = (y / far) * push
      }
      dot.dx += (toX - dot.dx) * ease
      dot.dy += (toY - dot.dy) * ease
      const moved = Math.min(1, Math.hypot(dot.dx, dot.dy) / 8)
      const swell = Math.sin(time * 1.2 + dot.x / 90 + dot.y / 60)
      context.globalAlpha = 0.28 + 0.1 * swell + 0.6 * moved
      context.fillStyle = moved > 0.15 ? caretColor : color
      context.beginPath()
      context.arc(dot.x + dot.dx, dot.y + dot.dy, SIZE * (1 + moved), 0, 2 * Math.PI)
      context.fill()
    }
  },
})
watch(() => [props.gap, props.reach], redraw)

function onMove(event: PointerEvent) {
  mouse = { x: event.clientX, y: event.clientY }
}
const onLeave = () => (mouse = undefined)
onMounted(() => {
  addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
})
onBeforeUnmount(() => {
  removeEventListener('pointermove', onMove)
  document.documentElement.removeEventListener('pointerleave', onLeave)
})
</script>

<template>
  <canvas ref="canvas" :style="{ caretColor: `var(--${tone})` }" aria-hidden="true" />
</template>

<style scoped>
/* color : les points ; caret-color : ceux qui s'écartent. Le canvas lit ses couleurs dans son propre style */
canvas {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  color: var(--color-text);
  /* Imperceptible : elle ne sert qu'à prévenir useCanvasLoop d'un changement de fond */
  transition:
    color 1ms,
    caret-color 1ms;
}
</style>
