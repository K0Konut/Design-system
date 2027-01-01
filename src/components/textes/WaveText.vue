<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useOnScreen } from '../../composables/useOnScreen'

/* Une vague passe dans les lettres, à l'arrivée à l'écran puis au survol. Le texte reste lisible tout du long. */
const props = withDefaults(
  defineProps<{
    text: string
    /** Balise de l'élément (h1, p, span…) */
    as?: string
    /** Hauteur de la vague (em) */
    height?: number
  }>(),
  { as: 'span', height: 0.25 },
)

const root = ref<HTMLElement>()
const words = computed(() => {
  let i = 0
  return props.text.split(' ').map((word) => [...word].map((letter) => ({ letter, i: i++ })))
})
const count = computed(() => words.value.flat().length)

/** La vague en cours : finie quand la dernière lettre est retombée */
const waving = ref(false)
let seen = false
useOnScreen(root, (visible) => {
  if (!visible || seen) return
  seen = waving.value = true
})
// La dernière lettre attendue a pu disparaître
watch(
  () => props.text,
  () => (waving.value = false),
)
function onEnd(event: AnimationEvent) {
  const letter = event.target as HTMLElement
  if (Number(letter.dataset.i) === count.value - 1) waving.value = false
}
</script>

<template>
  <component :is="as" ref="root" @pointerenter="waving = true">
    <span class="sr-only">{{ text }}</span>
    <span
      aria-hidden="true"
      :class="{ waving }"
      :style="{ '--rise': `${-height}em` }"
      @animationend="onEnd"
    >
      <template v-for="(word, w) in words" :key="w">
        <span class="word"
          ><span
            v-for="{ letter, i } in word"
            :key="i"
            class="letter"
            :data-i="i"
            :style="{ '--i': i }"
            >{{ letter }}</span
          ></span
        >{{ w < words.length - 1 ? ' ' : '' }}
      </template>
    </span>
  </component>
</template>

<style scoped>
.word {
  white-space: nowrap;
}
.letter {
  display: inline-block;
}
.waving .letter {
  animation: wave var(--duration-letter) ease-in-out calc(var(--i) * var(--stagger-letter)) both;
}
@keyframes wave {
  40% {
    color: var(--color-highlight);
    transform: translateY(var(--rise));
  }
}
@media (prefers-reduced-motion: reduce) {
  .waving .letter {
    animation: none;
  }
}
</style>
