<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { reducedMotion } from '../../composables/motion'
import { useOnScreen } from '../../composables/useOnScreen'

/* Un mur de briques derrière une section : celles que la souris frôle s'allument, puis s'éteignent. De temps en
   temps, une brique s'allume seule, pour les écrans tactiles. Dessiné en canvas 2D, à l'arrêt hors de l'écran. */
const props = withDefaults(
  defineProps<{
    /** Token de couleur d'une brique allumée ; par défaut, la mise en valeur du fond */
    tone?: string
    /** Largeur d'une brique (px) ; sa hauteur en fait la moitié */
    size?: number
    /** Rayon éclairé autour de la souris (px) */
    reach?: number
  }>(),
  { tone: 'color-highlight', size: 64, reach: 90 },
)

const GAP = 4
/** Part de lumière gardée après une seconde */
const KEPT = 0.12
/** Secondes entre deux briques qui s'allument seules */
const IDLE = 0.5

const canvas = ref<HTMLCanvasElement>()
let context: CanvasRenderingContext2D | null = null
let width = 0
let height = 0
/** Lumière de chaque brique allumée, par position « rang:colonne » */
const light = new Map<string, number>()
const mouse = { x: 0, y: 0, moved: false }

/** Appelle `use` pour chaque brique, rangs décalés d'une demi-brique */
function eachBrick(use: (key: string, x: number, y: number) => void) {
  const w = props.size
  const h = w / 2
  for (let row = 0; row * h < height; row++)
    for (let col = row % 2 ? -0.5 : 0; col * w < width; col++)
      use(`${row}:${col}`, col * w, row * h)
}

function draw() {
  if (!context || !canvas.value) return
  // Relues à chaque image : les couleurs suivent le fond de la section
  const { color, caretColor } = getComputedStyle(canvas.value)
  const w = props.size - GAP
  const h = props.size / 2 - GAP
  context.clearRect(0, 0, width, height)
  context.lineWidth = 1
  context.strokeStyle = color
  context.fillStyle = caretColor
  eachBrick((key, x, y) => {
    context!.beginPath()
    context!.roundRect(x + GAP / 2, y + GAP / 2, w, h, 4)
    context!.globalAlpha = 0.16
    context!.stroke()
    const lit = light.get(key)
    if (!lit) return
    context!.globalAlpha = lit
    context!.fill()
  })
  context.globalAlpha = 1
}

let frame = 0
let previous = 0
let idle = 0
function loop(now: number) {
  frame = requestAnimationFrame(loop)
  const dt = Math.min(0.1, (now - previous) / 1000)
  previous = now
  for (const [key, value] of light) {
    const next = value * KEPT ** dt
    if (next < 0.02) light.delete(key)
    else light.set(key, next)
  }
  if (mouse.moved) {
    mouse.moved = false
    eachBrick((key, x, y) => {
      const far = Math.hypot(x + props.size / 2 - mouse.x, y + props.size / 4 - mouse.y)
      const lit = 0.9 * (1 - far / props.reach)
      if (lit > (light.get(key) ?? 0)) light.set(key, lit)
    })
  }
  idle += dt
  if (idle > IDLE) {
    idle = 0
    lightOne(0.5)
  }
  draw()
}
function lightOne(value: number) {
  const row = Math.floor(Math.random() * Math.ceil(height / (props.size / 2)))
  const col = Math.floor(Math.random() * Math.ceil(width / props.size)) + (row % 2 ? 0.5 : 0)
  light.set(`${row}:${col}`, value)
}

let reduced: MediaQueryList | undefined
let visible = false
/** Une seule règle pour tourner ou s'arrêter */
function sync() {
  cancelAnimationFrame(frame)
  if (reduced?.matches) return still()
  if (!visible || document.hidden) return
  previous = performance.now()
  frame = requestAnimationFrame(loop)
}
/** Animations réduites : quelques briques allumées, une fois pour toutes */
function still() {
  light.clear()
  for (let i = 0; i < 6; i++) lightOne(0.4)
  draw()
}

function onMove(event: PointerEvent) {
  if (!canvas.value || !visible) return
  const { left, top } = canvas.value.getBoundingClientRect()
  mouse.x = event.clientX - left
  mouse.y = event.clientY - top
  mouse.moved = true
}

/** Sans boucle, rien ne relit les couleurs : la fin de leur transition dit que le fond a changé */
function onColour() {
  if (reduced?.matches) draw()
}

let observer: ResizeObserver | undefined
function resize() {
  const el = canvas.value
  if (!el || !context) return
  width = el.clientWidth
  height = el.clientHeight
  const ratio = Math.min(devicePixelRatio, 2)
  el.width = width * ratio
  el.height = height * ratio
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  if (reduced?.matches) still()
  else draw()
}

onMounted(() => {
  if (!canvas.value) return
  context = canvas.value.getContext('2d')
  reduced = reducedMotion()
  reduced.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  addEventListener('pointermove', onMove, { passive: true })
  observer = new ResizeObserver(resize)
  observer.observe(canvas.value)
})
useOnScreen(canvas, (on) => {
  visible = on
  sync()
})
watch(
  () => [props.size, props.tone],
  () => {
    light.clear()
    if (reduced?.matches) still()
  },
  { flush: 'post' },
)
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer?.disconnect()
  reduced?.removeEventListener('change', sync)
  document.removeEventListener('visibilitychange', sync)
  removeEventListener('pointermove', onMove)
})
</script>

<template>
  <canvas
    ref="canvas"
    class="wall"
    :style="{ caretColor: `var(--${tone})` }"
    aria-hidden="true"
    @transitionend="onColour"
  />
</template>

<style scoped>
/* color : le trait ; caret-color : les briques allumées. Le canvas lit ses couleurs dans son propre style */
.wall {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  color: var(--color-text);
  /* Imperceptible : elle ne sert qu'à prévenir (onColour) */
  transition:
    color 1ms,
    caret-color 1ms;
}
</style>
