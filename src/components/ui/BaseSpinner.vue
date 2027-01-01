<script setup lang="ts">
/* Attente sans durée connue : quatre briques qui se posent l'une après l'autre. */
withDefaults(
  defineProps<{
    label?: string
    /** Montrer le texte, et pas seulement le faire lire */
    showLabel?: boolean
  }>(),
  { label: 'Chargement…' },
)
</script>

<template>
  <span class="spinner" role="status">
    <span class="bricks" aria-hidden="true"><i v-for="n in 4" :key="n" /></span>
    <span :class="{ 'sr-only': !showLabel }">{{ label }}</span>
  </span>
</template>

<style scoped>
.spinner {
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
}
/* En em : l'attente prend la taille du texte autour */
.bricks {
  display: grid;
  grid-template-columns: repeat(2, 0.8em);
  gap: 0.12em;
}
i {
  height: 0.4em;
  border-radius: 0.1em;
  background: var(--color-highlight);
  animation: lay 1.6s var(--ease-out) infinite both;
}
/* De bas en haut, comme un mur */
i:nth-child(3) {
  animation-delay: 0s;
}
i:nth-child(4) {
  animation-delay: 0.2s;
}
i:nth-child(1) {
  animation-delay: 0.4s;
}
i:nth-child(2) {
  animation-delay: 0.6s;
}
@keyframes lay {
  0% {
    opacity: 0;
    transform: translateY(-0.5em);
  }
  25%,
  75% {
    opacity: 1;
    transform: none;
  }
  100% {
    opacity: 0;
    transform: none;
  }
}
/* L'attente reste visible, sans déplacement */
@media (prefers-reduced-motion: reduce) {
  i {
    animation-name: glow;
  }
  @keyframes glow {
    50% {
      opacity: 0.25;
    }
  }
}
</style>
