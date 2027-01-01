<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import BaseIcon from '../ui/BaseIcon.vue'
import BaseField from './BaseField.vue'
import type { FieldAttrs, FieldProps } from './field'

/* Un nombre exact, tapé ou réglé avec les deux boutons. La valeur est ramenée dans les bornes à la sortie du champ. */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<
    FieldProps & {
      min?: number
      max?: number
      step?: number
      disabled?: boolean
      lessLabel?: string
      moreLabel?: string
    }
  >(),
  {
    hint: undefined,
    error: undefined,
    min: -Infinity,
    max: Infinity,
    step: 1,
    lessLabel: 'Enlever',
    moreLabel: 'Ajouter',
  },
)
const model = defineModel<number>({ required: true })
const attrs = useAttrs() as FieldAttrs

/** Décimales d'un nombre, « 1e-7 » compris */
function decimals(n: number) {
  const [digits = '', power = '0'] = String(n).split('e')
  return Math.max(0, (digits.split('.')[1]?.length ?? 0) - Number(power))
}
/** Le dernier cran avant `max` : au-delà, le navigateur refuserait la valeur */
const highest = computed(() => {
  if (!Number.isFinite(props.max)) return props.max
  const base = Number.isFinite(props.min) ? props.min : 0
  const steps = Math.floor((props.max - base) / props.step + 1e-9)
  return Number((base + steps * props.step).toFixed(Math.max(decimals(base), decimals(props.step))))
})
function set(value: number) {
  model.value = Math.min(highest.value, Math.max(props.min, value))
}
// 0,1 + 0,2 : garder autant de décimales que le pas ou la valeur, pas plus
const move = (way: 1 | -1) =>
  set(
    Number(
      (model.value + way * props.step).toFixed(
        Math.max(decimals(model.value), decimals(props.step)),
      ),
    ),
  )
function onChange(event: Event) {
  const input = event.target as HTMLInputElement
  if (!Number.isNaN(input.valueAsNumber)) set(input.valueAsNumber)
  // Champ vidé, ou valeur ramenée à celle d'avant : Vue ne verrait rien à réécrire
  input.value = String(model.value)
}
const bound = computed(() => ({
  min: Number.isFinite(props.min) ? props.min : undefined,
  max: Number.isFinite(props.max) ? props.max : undefined,
}))
</script>

<template>
  <BaseField
    :id="attrs.id"
    v-slot="field"
    :class="$attrs.class"
    :describedby="attrs['aria-describedby']"
    v-bind="{ label, hint, error }"
  >
    <span class="number">
      <button
        type="button"
        :aria-label="`${lessLabel} : ${label}`"
        :disabled="disabled || model <= min"
        @click="move(-1)"
      >
        <BaseIcon name="minus" />
      </button>
      <input
        v-bind="{ ...$attrs, ...field, ...bound, class: 'control' }"
        type="number"
        :step="step"
        :value="model"
        :disabled="disabled"
        @change="onChange"
      />
      <button
        type="button"
        :aria-label="`${moreLabel} : ${label}`"
        :disabled="disabled || model >= highest"
        @click="move(1)"
      >
        <BaseIcon name="plus" />
      </button>
    </span>
  </BaseField>
</template>

<style scoped>
.number {
  display: flex;
  gap: var(--space-2);
}
input {
  appearance: textfield;
  width: 7rem;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
input::-webkit-inner-spin-button,
input::-webkit-outer-spin-button {
  appearance: none;
  margin: 0;
}
button {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--target-min);
  min-height: var(--target-min);
  padding: 0;
  border: var(--border-strong) solid var(--color-text-subtle);
  border-radius: var(--radius-sm);
  background: none;
  color: var(--color-text);
  cursor: pointer;
  transition:
    border-color var(--duration-fast) var(--ease-out),
    transform var(--duration-press) var(--ease-out);
}
button:enabled:hover {
  border-color: var(--color-text);
}
button:enabled:active {
  transform: scale(var(--press-scale));
}
button:disabled {
  opacity: var(--disabled-opacity);
  cursor: not-allowed;
}
</style>
