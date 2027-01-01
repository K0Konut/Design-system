<script setup lang="ts">
/* La forme d'un contenu qui arrive : la page garde sa place et ne saute pas. */
withDefaults(
  defineProps<{
    /** Lignes de texte ; la dernière est plus courte */
    lines?: number
    /** Une image au-dessus */
    media?: boolean
  }>(),
  { lines: 3 },
)
</script>

<template>
  <div class="skeleton" aria-hidden="true">
    <i v-if="media" class="media" />
    <i v-for="n in lines" :key="n" />
  </div>
</template>

<style scoped>
.skeleton {
  display: grid;
  gap: var(--space-3);
  animation: breathe 1.8s ease-in-out infinite alternate;
}
i {
  height: 0.9em;
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--color-text) 22%, transparent);
}
i:last-child:not(:first-child) {
  width: 60%;
}
.media {
  height: auto;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-md);
}
/* Un fondu lent : gardé en animations réduites, rien ne se déplace */
@keyframes breathe {
  to {
    opacity: 0.45;
  }
}
</style>
