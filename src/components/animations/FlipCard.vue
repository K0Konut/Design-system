<script setup lang="ts">
import BaseButton from '../ui/BaseButton.vue'

/* Une carte à deux faces, retournée par un bouton et non au survol : le doigt et le clavier y ont droit aussi. */
withDefaults(
  defineProps<{
    /** Nom du bouton côté face, puis côté dos */
    flipLabel?: string
    backLabel?: string
  }>(),
  { flipLabel: 'Retourner', backLabel: 'Revenir' },
)
/** Le dos est visible */
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <div class="flip">
    <div :class="['faces', { flipped: model }]">
      <!-- inert : la face cachée n'est ni lue, ni au clavier -->
      <div class="face" :inert="model"><slot name="front" /></div>
      <div class="face back" :inert="!model"><slot name="back" /></div>
    </div>
    <BaseButton compact @click="model = !model">{{ model ? backLabel : flipLabel }}</BaseButton>
  </div>
</template>

<style scoped>
.flip {
  display: grid;
  gap: var(--space-4);
  justify-items: center;
  perspective: 1000px;
}
/* Les deux faces ont la taille de la plus grande */
.faces {
  display: grid;
  width: 100%;
  transform-style: preserve-3d;
  transition: transform var(--duration-base) var(--ease-out);
}
.flipped {
  transform: rotateY(180deg);
}
.face {
  display: grid;
  grid-area: 1 / 1;
  min-width: 0;
  backface-visibility: hidden;
}
.back {
  transform: rotateY(180deg);
}
/* Un fondu d'une face à l'autre */
@media (prefers-reduced-motion: reduce) {
  .flipped,
  .back {
    transform: none;
  }
  .face {
    transition: opacity var(--duration-reduced) var(--ease-out);
  }
  .face[inert] {
    opacity: 0;
  }
}
</style>
