<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Lang } from '../fiche'

/* v-reveal ne cache que ce qui est sous la ligne de flottaison, et l'aperçu montre tout : la démo pose
   elle-même les classes de la directive (.reveal, .is-pending) et part de l'état caché à chaque montage. */
defineProps<{ count: number; lang: Lang }>()
const pending = ref(true)
onMounted(() => requestAnimationFrame(() => requestAnimationFrame(() => (pending.value = false))))
</script>

<template>
  <div class="blocks">
    <div
      v-for="i in count"
      :key="i"
      :class="['reveal', 'block', { 'is-pending': pending }]"
      :style="{ '--i': i - 1 }"
    >
      {{ lang === 'fr' ? 'Bloc' : 'Block' }} {{ i }}
    </div>
  </div>
</template>

<style scoped>
.blocks {
  display: grid;
  gap: var(--space-4);
  max-width: 32rem;
  margin-inline: auto;
}
.block {
  padding: var(--space-5);
  border: var(--border-strong) solid var(--color-text);
  border-radius: var(--radius-md);
  font-weight: var(--weight-bold);
}
</style>
