<script setup lang="ts" generic="T extends string">
import { ref, useId } from 'vue'

/* Onglets (motif « tabs » de l'ARIA) : flèches, Début et Fin changent d'onglet ; un slot par onglet.
   Les panneaux restent montés : leur contenu garde son état d'un onglet à l'autre. */
const props = defineProps<{ tabs: { id: T; label: string }[]; label: string }>()
const current = defineModel<T>({ required: true })
const uid = useId()
const buttons = ref<HTMLButtonElement[]>([])

function onKey(event: KeyboardEvent, i: number) {
  const last = props.tabs.length - 1
  const next = {
    ArrowRight: i === last ? 0 : i + 1,
    ArrowLeft: i === 0 ? last : i - 1,
    Home: 0,
    End: last,
  }[event.key]
  if (next === undefined) return
  event.preventDefault()
  current.value = props.tabs[next]!.id
  buttons.value[next]?.focus()
}
</script>

<template>
  <div>
    <div class="tabs" role="tablist" :aria-label="label">
      <button
        v-for="(tab, i) in tabs"
        :id="`${uid}-${tab.id}`"
        :key="tab.id"
        ref="buttons"
        type="button"
        role="tab"
        :aria-selected="tab.id === current"
        :aria-controls="`${uid}-${tab.id}-panel`"
        :tabindex="tab.id === current ? 0 : -1"
        @click="current = tab.id"
        @keydown="onKey($event, i)"
      >
        {{ tab.label }}
      </button>
    </div>
    <div
      v-for="tab in tabs"
      :id="`${uid}-${tab.id}-panel`"
      :key="tab.id"
      role="tabpanel"
      :aria-labelledby="`${uid}-${tab.id}`"
      :hidden="tab.id !== current"
    >
      <slot :name="tab.id" />
    </div>
  </div>
</template>

<style scoped>
.tabs {
  display: inline-flex;
  flex-wrap: wrap;
  margin-bottom: var(--space-4);
  padding: var(--space-1);
  border: var(--border-thin) solid var(--color-text-subtle);
  border-radius: var(--radius-lg);
}
button {
  min-height: var(--target-min);
  padding: 0 var(--space-5);
  border: 0;
  border-radius: var(--radius-pill);
  background: none;
  color: var(--color-text-muted);
  font: var(--weight-bold) var(--text-sm) / var(--leading-none) var(--font-body);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-out);
}
button:hover {
  color: var(--color-text);
}
button[aria-selected='true'] {
  background: var(--color-action);
  color: var(--color-on-action);
}
</style>
