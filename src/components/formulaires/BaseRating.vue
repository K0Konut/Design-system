<script setup lang="ts">
import { ref, useId } from 'vue'
import BaseIcon from '../ui/BaseIcon.vue'
import BaseField from './BaseField.vue'
import type { FieldProps } from './field'

/* Une note en étoiles : de vrais boutons radio, les flèches du clavier viennent avec eux. */
withDefaults(
  defineProps<
    FieldProps & {
      max?: number
      disabled?: boolean
      /** Entre la note et le maximum : « 3 sur 5 » */
      ofLabel?: string
      /** Nom envoyé par un formulaire natif, généré sinon */
      name?: string
      required?: boolean
    }
  >(),
  { hint: undefined, error: undefined, max: 5, ofLabel: 'sur', name: undefined },
)
/** 0 : pas encore de note */
const model = defineModel<number>({ required: true })
const generated = useId()
const hovered = ref(0)
</script>

<template>
  <BaseField
    group
    v-bind="{ label, hint, error }"
    role="radiogroup"
    :aria-invalid="error ? true : undefined"
    :disabled="disabled"
  >
    <div class="stars" @pointerleave="hovered = 0">
      <label
        v-for="n in max"
        :key="n"
        :class="{ on: n <= (hovered || model) }"
        @pointerenter="!disabled && (hovered = n)"
      >
        <input
          v-model="model"
          class="sr-only"
          type="radio"
          :name="name ?? generated"
          :value="n"
          :required="required"
        />
        <span class="sr-only">{{ n }} {{ ofLabel }} {{ max }}</span>
        <BaseIcon name="star" size="md" />
      </label>
    </div>
  </BaseField>
</template>

<style scoped>
.stars {
  display: flex;
  flex-wrap: wrap;
}
label {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--target-min);
  height: var(--target-min);
  border-radius: var(--radius-sm);
  color: var(--color-text-subtle);
  cursor: pointer;
}
.on {
  color: var(--color-action);
}
.icon {
  transition: transform var(--duration-press) var(--ease-out);
}
.on .icon {
  fill: currentColor;
}
label:active .icon {
  transform: scale(var(--grab-scale));
}
label:has(:focus-visible) {
  outline: var(--focus-width) solid var(--color-focus);
  outline-offset: calc(-1 * var(--focus-width));
}
fieldset:disabled label {
  opacity: var(--disabled-opacity);
  cursor: not-allowed;
}
</style>
