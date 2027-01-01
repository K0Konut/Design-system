<script setup lang="ts">
import { ref, watch } from 'vue'
import { useCanvasLoop } from '../../composables/useCanvasLoop'

/* Des briques tombent derrière une section, en silence. Les plus petites, au loin, vont moins vite. */
const props = withDefaults(
  defineProps<{
    /** Token de couleur d'une brique sur quatre ; les autres prennent celle du texte */
    tone?: string
    /** Nombre de briques, pour un écran de bureau */
    count?: number
    /** Vitesse des plus proches (px par seconde) */
    speed?: number
  }>(),
  { tone: 'color-highlight', count: 40, speed: 70 },
)

/** Surface d'un écran de bureau : une petite section reçoit moins de briques */
const AREA = 1280 * 600
const WIDTH = 46
const canvas = ref<HTMLCanvasElement>()
const bricks: { x: number; y: number; near: number; turn: number; spin: number; lit: boolean }[] =
  []
let width = 0
let height = 0

const { redraw } = useCanvasLoop(canvas, {
  resize(w, h) {
    // Les briques déjà là gardent leur place relative : un redimensionnement ne rebat pas le fond
    for (const brick of bricks) {
      brick.x *= w / (width || w)
      brick.y *= h / (height || h)
    }
    width = w
    height = h
    const count = w && h ? Math.max(1, Math.round(props.count * Math.min(1, (w * h) / AREA))) : 0
    bricks.length = Math.min(bricks.length, count)
    while (bricks.length < count)
      bricks.push({
        x: Math.random() * w,
        y: Math.random() * h,
        near: 0.35 + Math.random() * 0.65,
        turn: Math.random() * Math.PI,
        spin: Math.random() - 0.5,
        lit: bricks.length % 4 === 0,
      })
  },
  draw(context, dt) {
    const { color, caretColor } = getComputedStyle(canvas.value!)
    for (const brick of bricks) {
      const w = WIDTH * brick.near
      brick.y += props.speed * brick.near * dt
      brick.turn += brick.spin * dt
      if (brick.y > height + w) {
        brick.y = -w
        brick.x = Math.random() * width
      }
      context.save()
      context.translate(brick.x, brick.y)
      context.rotate(brick.turn)
      context.globalAlpha = (brick.lit ? 0.7 : 0.16) * brick.near
      context.fillStyle = brick.lit ? caretColor : color
      context.beginPath()
      context.roundRect(-w / 2, -w / 4, w, w / 2, 4 * brick.near)
      context.fill()
      context.restore()
    }
  },
})
watch(() => props.count, redraw)
</script>

<template>
  <canvas ref="canvas" :style="{ caretColor: `var(--${tone})` }" aria-hidden="true" />
</template>

<style scoped>
/* color et caret-color : les deux couleurs des briques. Le canvas les lit dans son propre style */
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
