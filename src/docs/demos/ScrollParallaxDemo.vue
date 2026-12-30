<script setup lang="ts">
import ScrollParallax from '../../components/animations/ScrollParallax.vue'
import type { Lang } from '../fiche'

// L'effet suit le défilement de la page : une section, puis de quoi faire défiler dans le cadre
defineProps<{ speed?: number; fade?: boolean; until?: number; lang: Lang }>()
</script>

<template>
  <section class="top">
    <ScrollParallax :speed="speed" :fade="fade" :until="until">
      <p class="display big">{{ lang === 'fr' ? 'Fais défiler' : 'Scroll down' }}</p>
    </ScrollParallax>
  </section>
  <p class="after">{{ lang === 'fr' ? 'La suite de la page.' : 'The rest of the page.' }}</p>
</template>

<style scoped>
.top {
  min-height: 80vh;
  display: grid;
  place-items: center;
}
.big {
  font-size: var(--text-h1);
}
.after {
  min-height: 100vh;
  margin: 0;
  padding: var(--space-6);
  border-top: var(--border-strong) solid var(--color-text);
}
</style>
