import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import { reducedMotion } from './motion'
import { useOnScreen } from './useOnScreen'

interface Scene {
  /** La place a changé (px) */
  resize(width: number, height: number): void
  /** Dessine une image ; `dt` : secondes depuis la précédente, 0 en animations réduites */
  draw(context: CanvasRenderingContext2D, dt: number): void
}

/** Un canvas 2D décoratif : net sur tous les écrans, à l'arrêt hors de l'écran et onglet caché, fixe en animations
    réduites. Rend `redraw`, pour un réglage qui change. */
export function useCanvasLoop(canvas: Ref<HTMLCanvasElement | undefined>, scene: Scene) {
  let context: CanvasRenderingContext2D | null = null
  let reduced: MediaQueryList | undefined
  let observer: ResizeObserver | undefined
  let visible = false
  let frame = 0
  let previous = 0

  function paint(dt: number) {
    const el = canvas.value
    if (!el || !context) return
    context.clearRect(0, 0, el.clientWidth, el.clientHeight)
    scene.draw(context, dt)
    context.globalAlpha = 1
  }
  function loop(now: number) {
    frame = requestAnimationFrame(loop)
    // Une image très en retard ne fait pas sauter la scène
    const dt = Math.min(0.1, (now - previous) / 1000)
    previous = now
    paint(dt)
  }
  function sync() {
    cancelAnimationFrame(frame)
    if (reduced?.matches) return paint(0)
    if (!visible || document.hidden) return
    previous = performance.now()
    frame = requestAnimationFrame(loop)
  }
  function measure() {
    const el = canvas.value
    if (!el || !context) return
    const ratio = Math.min(devicePixelRatio, 2)
    el.width = el.clientWidth * ratio
    el.height = el.clientHeight * ratio
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    scene.resize(el.clientWidth, el.clientHeight)
    paint(0)
  }

  onMounted(() => {
    if (!canvas.value) return
    context = canvas.value.getContext('2d')
    reduced = reducedMotion()
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    // Les couleurs suivent le fond, même à l'arrêt : leur transition prévient (voir le style du canvas)
    canvas.value.addEventListener('transitionend', sync)
    observer = new ResizeObserver(measure)
    observer.observe(canvas.value)
  })
  useOnScreen(canvas, (on) => {
    visible = on
    sync()
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    observer?.disconnect()
    reduced?.removeEventListener('change', sync)
    document.removeEventListener('visibilitychange', sync)
  })
  return { redraw: measure }
}
