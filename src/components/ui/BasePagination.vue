<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from './BaseIcon.vue'

/* Aller de page en page : la première, la dernière et les voisines ; le reste est abrégé. */
const props = withDefaults(
  defineProps<{
    /** Nombre de pages */
    total: number
    label?: string
    pageLabel?: string
    previousLabel?: string
    nextLabel?: string
  }>(),
  {
    label: 'Pagination',
    pageLabel: 'Page',
    previousLabel: 'Page précédente',
    nextLabel: 'Page suivante',
  },
)
const model = defineModel<number>({ required: true })

/** Le total a pu diminuer sous la page en cours */
const current = computed(() => Math.max(1, Math.min(model.value, props.total)))

/** Numéros affichés ; 0 pour des pages sautées. Une seule page sautée se montre plutôt que de s'abréger */
const pages = computed(() => {
  const shown: number[] = []
  for (let n = 1; n <= props.total; n++) {
    const near = Math.abs(n - current.value) <= 1 || n === 1 || n === props.total
    const alone =
      (n === 2 && current.value === 4) || (n === props.total - 1 && current.value === n - 2)
    if (near || alone) shown.push(n)
    else if (shown.at(-1) !== 0) shown.push(0)
  }
  return shown
})
</script>

<template>
  <nav :aria-label="label">
    <button
      type="button"
      :aria-label="previousLabel"
      :disabled="current <= 1"
      @click="model = current - 1"
    >
      <BaseIcon name="arrow-left" />
    </button>
    <!-- role : Safari oublie la liste sans ses puces -->
    <ol role="list">
      <li v-for="(page, i) in pages" :key="page || `gap-${i}`">
        <button
          v-if="page"
          type="button"
          :aria-label="`${pageLabel} ${page}`"
          :aria-current="page === current ? 'page' : undefined"
          @click="model = page"
        >
          {{ page }}
        </button>
        <span v-else aria-hidden="true">…</span>
      </li>
    </ol>
    <button
      type="button"
      :aria-label="nextLabel"
      :disabled="current >= total"
      @click="model = current + 1"
    >
      <BaseIcon name="arrow-right" />
    </button>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
}
/* Flèches et numéros passent à la ligne ensemble */
ol {
  display: contents;
  list-style: none;
}
button,
span {
  display: grid;
  place-items: center;
  min-width: var(--target-min);
  min-height: var(--target-min);
}
span {
  min-width: var(--space-5);
}
button {
  padding: var(--space-2);
  border: var(--border-strong) solid transparent;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--color-text);
  font: var(--weight-bold) var(--text-ui) / var(--leading-none) var(--font-body);
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: border-color var(--duration-fast) var(--ease-out);
}
button:enabled:hover {
  border-color: var(--color-text);
}
[aria-current] {
  background: var(--color-action);
  color: var(--color-on-action);
}
button:disabled {
  opacity: var(--disabled-opacity);
  cursor: not-allowed;
}
@media (forced-colors: active) {
  [aria-current] {
    border-color: Highlight;
  }
}
</style>
