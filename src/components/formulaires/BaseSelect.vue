<script setup lang="ts">
import { useAttrs } from 'vue'
import BaseIcon from '../ui/BaseIcon.vue'
import BaseField from './BaseField.vue'
import type { FieldAttrs, FieldOption, FieldProps } from './field'

/* Liste déroulante : un vrai <select>, donc le menu du système, au clavier comme au doigt. */
defineOptions({ inheritAttrs: false })
defineProps<
  FieldProps & {
    options: FieldOption[]
    /** Première ligne, tant que rien n'est choisi (valeur vide) */
    placeholder?: string
    disabled?: boolean
  }
>()
const model = defineModel<string>({ required: true })
const attrs = useAttrs() as FieldAttrs
</script>

<template>
  <BaseField
    :id="attrs.id"
    v-slot="field"
    :class="$attrs.class"
    :describedby="attrs['aria-describedby']"
    v-bind="{ label, hint, error }"
  >
    <span class="box">
      <select
        v-model="model"
        v-bind="{ ...$attrs, ...field, class: 'control' }"
        :disabled="disabled"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
      <BaseIcon name="chevron-down" />
    </span>
  </BaseField>
</template>

<style scoped>
.box {
  position: relative;
  display: block;
}
select {
  appearance: none;
  padding-right: var(--space-7);
  text-overflow: ellipsis;
  cursor: pointer;
}
.icon {
  position: absolute;
  top: calc(50% - var(--icon-sm) / 2);
  right: var(--space-4);
  pointer-events: none;
}
</style>
