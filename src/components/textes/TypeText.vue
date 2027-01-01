<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { reducedMotion } from '../../composables/motion'
import { useOnScreen } from '../../composables/useOnScreen'

/* Texte tapé au clavier : les phrases se suivent, la dernière reste. Pas de boucle (WCAG 2.2.2).
   La place de la plus longue est réservée : rien ne bouge autour. */
const props = withDefaults(
  defineProps<{
    phrases: string[]
    /** Balise de l'élément (h1, p, span…) */
    as?: string
    /** Temps entre deux lettres (ms) */
    speed?: number
    /** Pause sur une phrase finie (ms) */
    hold?: number
  }>(),
  { as: 'span', speed: 60, hold: 1400 },
)

const root = ref<HTMLElement>()
const last = computed(() => props.phrases.length - 1)
// Sans script, ou en animations réduites : la dernière phrase, entière
const current = ref(last.value)
const length = ref(Infinity)
const typing = ref(false)
const shown = computed(() =>
  [...(props.phrases[current.value] ?? '')].slice(0, length.value).join(''),
)

let timer: ReturnType<typeof setTimeout> | undefined
const stop = () => clearTimeout(timer)

function type() {
  const full = [...(props.phrases[current.value] ?? '')].length
  if (length.value < full) {
    length.value++
    timer = setTimeout(type, props.speed)
  } else if (current.value < last.value) timer = setTimeout(erase, props.hold)
  else typing.value = false
}
function erase() {
  if (length.value > 0) {
    length.value--
    timer = setTimeout(erase, props.speed / 2)
  } else {
    current.value++
    type()
  }
}
function reset() {
  stop()
  const still = reducedMotion().matches
  current.value = still ? last.value : 0
  length.value = still ? Infinity : 0
  typing.value = !still
}

let seen = false
onMounted(reset)
useOnScreen(root, (visible) => {
  if (!visible || seen) return
  seen = true
  if (typing.value) type()
})
// Les phrases, pas le tableau : un parent peut en recréer un à chaque rendu
watch(
  () => props.phrases.join('\n'),
  () => {
    reset()
    if (seen && typing.value) type()
  },
)
onBeforeUnmount(stop)
</script>

<template>
  <component :is="as" ref="root" class="type">
    <span class="sr-only">{{ phrases.join(', ') }}</span>
    <span v-for="phrase in phrases" :key="phrase" class="ghost" aria-hidden="true">{{
      phrase
    }}</span>
    <span class="typed" aria-hidden="true">{{ shown }}<i :class="['caret', { typing }]" /></span>
  </component>
</template>

<style scoped>
.type {
  display: inline-grid;
}
.ghost,
.typed {
  grid-area: 1 / 1;
}
.ghost {
  visibility: hidden;
  /* La place du curseur */
  padding-right: 0.7em;
}
/* Le curseur est une brique ; il clignote trois fois à la fin, puis disparaît */
.caret {
  display: inline-block;
  width: 0.5em;
  height: 0.7em;
  margin-left: 0.12em;
  border-radius: 0.1em;
  background: var(--color-highlight);
  opacity: 0;
  animation: caret 800ms steps(1) 3;
}
.caret.typing {
  opacity: 1;
  animation: none;
}
@keyframes caret {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .caret {
    animation: none;
  }
}
</style>
