<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { Fond } from '../fonds/fonds'

/* Une personne : sa photo, ou ses initiales sur une couleur qui reste toujours la sienne. */
const props = withDefaults(
  defineProps<{
    name: string
    src?: string
    /** Côté (px) */
    size?: number
  }>(),
  { src: undefined, size: 48 },
)

const TINTS: Fond[] = ['violet', 'vif', 'lime', 'rose', 'creme']
const initials = computed(() => {
  const words = props.name.trim().split(/\s+/)
  const kept = words.length > 1 ? [words[0], words.at(-1)] : words
  return kept
    .map((word) => [...(word ?? '')][0] ?? '')
    .join('')
    .toUpperCase()
})
const tint = computed(
  () => TINTS[[...props.name].reduce((sum, c) => sum + c.codePointAt(0)!, 0) % TINTS.length],
)

const image = ref<HTMLImageElement>()
const failed = ref(false)
watch(
  () => props.src,
  () => (failed.value = false),
)
// Page pré-rendue : l'image a pu échouer avant que Vue n'écoute
onMounted(() => {
  if (image.value?.complete && !image.value.naturalWidth) failed.value = true
})
</script>

<template>
  <img
    v-if="src && !failed"
    ref="image"
    class="avatar"
    :src="src"
    :alt="name"
    :width="size"
    :height="size"
    :style="{ '--size': `${size}px` }"
    @error="failed = true"
  />
  <span
    v-else
    :class="['avatar', `fond-${tint}`]"
    role="img"
    :aria-label="name"
    :style="{ '--size': `${size}px` }"
    >{{ initials }}</span
  >
</template>

<style scoped>
.avatar {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: var(--size);
  height: var(--size);
  border-radius: 28%;
  /* Sur un fond de sa couleur, l'avatar garde un bord */
  box-shadow: inset 0 0 0 var(--border-strong)
    color-mix(in srgb, var(--color-text) 35%, transparent);
  object-fit: cover;
  font-family: var(--font-display);
  font-size: calc(var(--size) * 0.42);
  line-height: 1;
  user-select: none;
}
</style>
