<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useId } from 'vue'

/* Infobulle : une précision au survol et au focus. Elle se place au-dessus, ou dessous si la place manque. */
defineProps<{ text: string }>()

const id = useId()
const bubble = ref<HTMLElement>()
const open = ref(false)
const below = ref(false)
const shift = ref(0)
/** Distance gardée avec les bords de la fenêtre */
const EDGE = 8

async function show() {
  if (open.value) return
  open.value = true
  below.value = false
  shift.value = 0
  document.addEventListener('keydown', onKey)
  await nextTick()
  if (!bubble.value) return
  const { left, right, top } = bubble.value.getBoundingClientRect()
  below.value = top < 0
  shift.value =
    Math.max(0, EDGE - left) || Math.min(0, document.documentElement.clientWidth - EDGE - right)
}
function hide() {
  open.value = false
  document.removeEventListener('keydown', onKey)
}
// Sur le document : l'infobulle ouverte au survol se ferme aussi, où que soit le focus
function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') hide()
}
onBeforeUnmount(hide)
</script>

<template>
  <span class="tip" @mouseenter="show" @mouseleave="hide" @focusin="show" @focusout="hide">
    <slot v-bind="{ 'aria-describedby': id }" />
    <!-- .bubble déborde jusqu'au bouton : la souris peut passer dessus sans la fermer -->
    <span ref="bubble" :class="['bubble', { open, below }]" :style="{ '--shift': `${shift}px` }">
      <span :id="id" role="tooltip">{{ text }}</span>
    </span>
  </span>
</template>

<style scoped>
.tip {
  position: relative;
  display: inline-flex;
}
.bubble {
  position: absolute;
  z-index: 1;
  bottom: 100%;
  left: calc(50% + var(--shift));
  width: max-content;
  max-width: min(16rem, 100vw - 2 * var(--space-2));
  padding-block: var(--space-2);
  translate: -50% 0;
  opacity: 0;
  visibility: hidden;
  transition:
    opacity var(--duration-fast) var(--ease-out),
    visibility var(--duration-fast);
}
.below {
  top: 100%;
  bottom: auto;
}
.open {
  opacity: 1;
  visibility: visible;
}
[role='tooltip'] {
  display: block;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  background: var(--color-text);
  color: var(--color-bg);
  font-size: var(--text-sm);
  line-height: var(--leading-snug);
  overflow-wrap: anywhere;
}
</style>
