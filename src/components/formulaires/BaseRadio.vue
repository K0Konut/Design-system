<script setup lang="ts">
import { useId } from 'vue'
import BaseField from './BaseField.vue'
import type { FieldOption, FieldProps } from './field'

/* Un choix parmi quelques-uns : de vrais boutons radio, les flèches du clavier viennent avec eux. */
defineProps<
  FieldProps & {
    options: FieldOption[]
    /** Sur une ligne, tant que la place suffit */
    inline?: boolean
    disabled?: boolean
    /** Nom envoyé par un formulaire natif, généré sinon */
    name?: string
    required?: boolean
  }
>()
const model = defineModel<string>({ required: true })
const generated = useId()
</script>

<template>
  <BaseField
    group
    v-bind="{ label, hint, error }"
    role="radiogroup"
    :aria-invalid="error ? true : undefined"
    :disabled="disabled"
  >
    <div :class="['options', { inline }]">
      <label v-for="option in options" :key="option.value">
        <input
          v-model="model"
          type="radio"
          :name="name ?? generated"
          :value="option.value"
          :required="required"
        />
        <span>{{ option.label }}</span>
      </label>
    </div>
  </BaseField>
</template>

<style scoped>
.options {
  display: grid;
  justify-items: start;
}
.inline {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-5);
}
label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--target-min);
  line-height: var(--leading-snug);
  cursor: pointer;
}
fieldset:disabled label {
  opacity: var(--disabled-opacity);
  cursor: not-allowed;
}
input {
  appearance: none;
  flex: none;
  display: grid;
  place-items: center;
  width: var(--space-5);
  height: var(--space-5);
  margin: 0;
  border: var(--underline) solid var(--color-text-subtle);
  border-radius: var(--radius-pill);
  cursor: inherit;
}
input::after {
  content: '';
  width: 60%;
  height: 60%;
  border-radius: inherit;
  background: var(--color-action);
  opacity: 0;
  transform: scale(var(--pop-scale));
  transition:
    opacity var(--duration-fast) var(--ease-out),
    transform var(--duration-move) var(--ease-out);
}
fieldset:enabled label:hover input {
  border-color: var(--color-text);
}
input:checked {
  border-color: var(--color-action);
}
input:checked::after {
  opacity: 1;
  transform: none;
}
@media (forced-colors: active) {
  input {
    appearance: auto;
  }
  input::after {
    content: none;
  }
}
</style>
