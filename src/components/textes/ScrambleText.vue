<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { reducedMotion } from '../../composables/motion'
import { useOnScreen } from '../../composables/useOnScreen'

/* Texte qui se décode : des signes au hasard, puis les vraies lettres, de gauche à droite. Chaque signe est posé
   par-dessus sa lettre, qui garde sa place : rien ne bouge autour. */
const props = withDefaults(
  defineProps<{
    text: string
    /** Balise de l'élément (h1, p, span…) */
    as?: string
    /** Durée du décodage (ms) */
    duration?: number
    /** Rejoue au survol */
    hover?: boolean
  }>(),
  { as: 'span', duration: 1000, hover: false },
)

const SIGNS = 'KOJDESIGN0123456789#%&?+*'
/** Un nouveau tirage toutes les 50 ms : plus vite, l'œil ne voit qu'un gris */
const TICK = 50

const root = ref<HTMLElement>()
const words = computed(() => {
  let i = 0
  return props.text.split(' ').map((word) => [...word].map((letter) => ({ letter, i: i++ })))
})
const count = computed(() => words.value.flat().length)
/** Signe affiché à la place de chaque lettre ; absent : la lettre est posée */
const signs = ref<(string | undefined)[]>([])

let timer: ReturnType<typeof setInterval> | undefined
const stop = () => clearInterval(timer)
function play() {
  stop()
  signs.value = []
  if (reducedMotion().matches) return
  const from = performance.now()
  const draw = () => {
    const settled = ((performance.now() - from) / props.duration) * count.value
    if (settled >= count.value) stop()
    signs.value = Array.from({ length: count.value }, (_, i) =>
      i < settled ? undefined : SIGNS[Math.floor(Math.random() * SIGNS.length)],
    )
  }
  timer = setInterval(draw, TICK)
  draw()
}
defineExpose({ play })

let seen = false
useOnScreen(root, (visible) => {
  if (!visible || seen) return
  seen = true
  play()
})
watch(
  () => props.text,
  () => seen && play(),
)
onBeforeUnmount(stop)
</script>

<template>
  <component :is="as" ref="root" @mouseenter="hover && play()">
    <span class="sr-only">{{ text }}</span>
    <span aria-hidden="true">
      <template v-for="(word, w) in words" :key="w">
        <span class="word"
          ><span
            v-for="{ letter, i } in word"
            :key="i"
            :class="['letter', { hidden: signs[i] }]"
            :data-sign="signs[i]"
            >{{ letter }}</span
          ></span
        >{{ w < words.length - 1 ? ' ' : '' }}
      </template>
    </span>
  </component>
</template>

<style scoped>
.word {
  display: inline-block;
}
.letter {
  position: relative;
}
.hidden {
  -webkit-text-fill-color: transparent;
}
.hidden::after {
  content: attr(data-sign);
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  -webkit-text-fill-color: var(--color-highlight);
}
</style>
