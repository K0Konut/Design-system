<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'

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
const attrs = useAttrs()
const generated = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generated)

/* La valeur telle que le navigateur la montre : dans les bornes, sur un pas. Sans ça, le texte et la trace
   contrediraient la poignée. */
const value = computed(() => {
  const { min, max, step } = props
  const steps = Math.min(Math.round((model.value - min) / step), Math.floor((max - min) / step))
  // Les pas décimaux s'additionnent mal : 0.1 × 3 = 0.30000000000000004
  return Number((min + Math.max(0, steps) * step).toFixed(10))
})
const shown = computed(() => (props.unit ? `${value.value} ${props.unit}` : `${value.value}`))
const ratio = computed(() => (value.value - props.min) / (props.max - props.min || 1))
</script>

<template>
  <div :class="['slider', $attrs.class, { disabled }]" :style="{ '--ratio': ratio }">
    <label :for="id">{{ label }}</label>
    <!-- Le curseur annonce déjà sa valeur -->
    <span class="value" aria-hidden="true">{{ shown }}</span>
    <input
      v-bind="{ ...$attrs, class: undefined }"
      :id="id"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :value="value"
      :aria-valuetext="unit ? shown : undefined"
      @input="model = Number(($event.target as HTMLInputElement).value)"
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
/* Contrastes forcés (Windows) : le même dessin, aux couleurs du système */
@media (forced-colors: active) {
  input {
    --color-action: Highlight;
    --color-text-subtle: CanvasText;
    forced-color-adjust: none;
  }
}
</style>
