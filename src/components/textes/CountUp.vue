<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { cubicEase, reducedMotion } from '../../composables/motion'
import { useOnScreen } from '../../composables/useOnScreen'

/* Nombre qui défile jusqu'à sa valeur, vite puis de plus en plus lentement. Le nombre final est dans la page
   dès le départ, pour les lecteurs d'écran et pour réserver sa place. */
const props = withDefaults(
  defineProps<{
    value: number
    /** Point de départ */
    from?: number
    /** Durée (ms) */
    duration?: number
    decimals?: number
    /** Écriture du nombre : « 1 234,5 » en fr, « 1,234.5 » en en */
    locale?: string
  }>(),
  { from: 0, duration: 1600, decimals: 0, locale: 'fr' },
)

const root = ref<HTMLElement>()
const now = ref(props.value)
/** Départ du défilement en cours : il réserve sa place, s'il est plus long que l'arrivée */
const begun = ref<number>()
const formatter = computed(
  () =>
    new Intl.NumberFormat(props.locale, {
      minimumFractionDigits: props.decimals,
      maximumFractionDigits: props.decimals,
    }),
)

let frame = 0
const stop = () => cancelAnimationFrame(frame)
function play(start: number) {
  stop()
  if (reducedMotion().matches) {
    now.value = props.value
    begun.value = undefined
    return
  }
  const ease = cubicEase('--ease-out')
  let begin = 0
  const step = (time: number) => {
    begin ||= time
    const p = Math.min(1, (time - begin) / props.duration)
    // La valeur exacte à la fin, sans l'arrondi de la courbe
    now.value = p < 1 ? start + (props.value - start) * ease(p) : props.value
    if (p < 1) frame = requestAnimationFrame(step)
    else begun.value = undefined
  }
  now.value = begun.value = start
  frame = requestAnimationFrame(step)
}

let seen = false
onMounted(() => {
  if (!reducedMotion().matches) now.value = begun.value = props.from
})
useOnScreen(root, (visible) => {
  if (!visible || seen) return
  seen = true
  play(props.from)
})
// Une valeur qui change repart du nombre affiché
watch(
  () => props.value,
  () => seen && play(now.value),
)
onBeforeUnmount(stop)
</script>

<template>
  <span ref="root" class="count">
    <span class="final">{{ formatter.format(value) }}</span>
    <span v-if="begun !== undefined" class="begun" aria-hidden="true">{{
      formatter.format(begun)
    }}</span>
    <span class="now" aria-hidden="true">{{ formatter.format(now) }}</span>
  </span>
</template>

<style scoped>
.count {
  display: inline-grid;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* Superposés : la place est celle du plus long */
.count > * {
  grid-area: 1 / 1;
  text-align: center;
}
.begun {
  visibility: hidden;
}
/* Transparent plutôt que caché : il reste lu */
.final {
  -webkit-text-fill-color: transparent;
}
</style>
