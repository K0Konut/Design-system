<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { reducedMotion } from '../../composables/motion'
import { useOnScreen } from '../../composables/useOnScreen'

/* Des mots se remplacent au même endroit, quelques tours, puis le dernier reste (WCAG 2.2.2). La place du plus
   long est réservée : la phrase autour ne bouge pas. */
const props = withDefaults(
  defineProps<{
    words: string[]
    /** Temps passé sur un mot (ms) */
    hold?: number
    /** Nombre de tours avant de s'arrêter */
    rounds?: number
  }>(),
  { hold: 1600, rounds: 2 },
)

const root = ref<HTMLElement>()
// Sans script, ou en animations réduites : le dernier mot
const end = computed(() => Math.max(0, props.words.length * Math.max(1, props.rounds) - 1))
const step = ref(end.value)
const current = computed(() => step.value % props.words.length)

let timer: ReturnType<typeof setTimeout> | undefined
function next() {
  clearTimeout(timer)
  if (step.value >= end.value) return
  timer = setTimeout(() => {
    step.value++
    next()
  }, props.hold)
}
function reset() {
  clearTimeout(timer)
  step.value = reducedMotion().matches ? end.value : 0
}
let visible = false
onMounted(reset)
useOnScreen(root, (on) => {
  visible = on
  if (on) next()
  else clearTimeout(timer)
})
// Les mots, pas le tableau : un parent peut en recréer un à chaque rendu
watch(
  () => [props.words.join('\n'), props.rounds, props.hold],
  () => {
    reset()
    if (visible) next()
  },
)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <span ref="root" class="rotate">
    <span class="sr-only">{{ words.join(', ') }}</span>
    <span
      v-for="(word, i) in words"
      :key="i"
      :class="['word', { on: i === current }]"
      aria-hidden="true"
      >{{ word }}</span
    >
  </span>
</template>

<style scoped>
.rotate {
  display: inline-grid;
  /* Les mots entrent et sortent par les bords ; la marge garde les jambages */
  overflow: clip;
  overflow-clip-margin: 0.1em;
  vertical-align: bottom;
}
.word {
  grid-area: 1 / 1;
  color: var(--color-highlight);
  text-align: left;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(-90%);
  transition:
    transform var(--duration-letter) var(--ease-out),
    opacity var(--duration-fast) var(--ease-out);
}
.on {
  opacity: 1;
  transform: none;
}
/* Le mot suivant attend dessous, sans traverser le mot affiché */
.on ~ .word {
  transform: translateY(90%);
}
@media (prefers-reduced-motion: reduce) {
  .word {
    transform: none;
    transition: opacity var(--duration-reduced) var(--ease-out);
  }
  .on ~ .word {
    transform: none;
  }
}
</style>
