<script setup lang="ts">
import { computed, useId } from 'vue'

/* Curseur : un vrai input range. La poignée est une brique, qui laisse une trace pleine derrière elle. */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    label: string
    min?: number
    max?: number
    step?: number
    /** Écrite après la valeur, et lue avec elle */
    unit?: string
    disabled?: boolean
  }>(),
  { min: 0, max: 100, step: 1, unit: undefined },
)
const model = defineModel<number>({ required: true })
const id = useId()
const shown = computed(() => (props.unit ? `${model.value} ${props.unit}` : `${model.value}`))
const ratio = computed(() =>
  Math.min(1, Math.max(0, (model.value - props.min) / (props.max - props.min || 1))),
)
</script>

<template>
  <div :class="['slider', $attrs.class, { disabled }]" :style="{ '--ratio': ratio }">
    <label :for="id">{{ label }}</label>
    <!-- Le curseur annonce déjà sa valeur -->
    <span class="value" aria-hidden="true">{{ shown }}</span>
    <input
      :id="id"
      v-model.number="model"
      v-bind="{ ...$attrs, class: undefined }"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :aria-valuetext="unit ? shown : undefined"
    />
  </div>
</template>

<style scoped>
.slider {
  --thumb: var(--space-5);
  display: grid;
  grid-template-columns: 1fr auto;
  column-gap: var(--space-4);
  align-content: start;
  line-height: var(--leading-snug);
}
.disabled {
  opacity: var(--disabled-opacity);
}
label {
  font-weight: var(--weight-bold);
}
.value {
  font-variant-numeric: tabular-nums;
}
input {
  appearance: none;
  grid-column: 1 / -1;
  width: 100%;
  min-height: var(--target-min);
  margin: 0;
  /* Le rail : un trait plein jusqu'au centre de la poignée, un trait fin ensuite */
  background:
    linear-gradient(var(--color-action), var(--color-action)) no-repeat left center /
      calc(var(--ratio) * (100% - var(--thumb)) + var(--thumb) / 2) var(--space-2),
    linear-gradient(var(--color-text-subtle), var(--color-text-subtle)) no-repeat center / 100%
      var(--underline);
  cursor: grab;
}
input:active {
  cursor: grabbing;
}
input:disabled {
  cursor: not-allowed;
}
/* Deux règles : un navigateur ignore toute règle qui contient un sélecteur inconnu de lui */
input::-webkit-slider-thumb {
  appearance: none;
  width: var(--thumb);
  height: var(--thumb);
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--color-action);
  transition: transform var(--duration-move) var(--ease-out);
}
input::-moz-range-thumb {
  width: var(--thumb);
  height: var(--thumb);
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--color-action);
  transition: transform var(--duration-move) var(--ease-out);
}
input:active::-webkit-slider-thumb {
  transform: scale(var(--grab-scale));
}
input:active::-moz-range-thumb {
  transform: scale(var(--grab-scale));
}
@media (forced-colors: active) {
  input {
    appearance: auto;
  }
}
</style>
