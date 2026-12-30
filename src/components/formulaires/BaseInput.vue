<script setup lang="ts">
import { useAttrs } from 'vue'
import BaseField from './BaseField.vue'
import type { FieldAttrs, FieldProps } from './field'

/* Champ de texte. Les attributs natifs (name, required, autocomplete, placeholder…) vont au champ lui-même. */
defineOptions({ inheritAttrs: false })
withDefaults(
  defineProps<
    FieldProps & {
      type?: 'text' | 'email' | 'tel' | 'url' | 'password' | 'search'
      /** Champ sur plusieurs lignes, de cette hauteur */
      rows?: number
      disabled?: boolean
    }
  >(),
  { type: 'text', hint: undefined, error: undefined, rows: undefined },
)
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
    <textarea
      v-if="rows"
      v-model="model"
      v-bind="{ ...$attrs, ...field, class: 'control' }"
      :rows="rows"
      :disabled="disabled"
    />
    <input
      v-else
      v-model="model"
      v-bind="{ ...$attrs, ...field, class: 'control' }"
      :type="type"
      :disabled="disabled"
    />
  </BaseField>
</template>

<style scoped>
textarea {
  resize: vertical;
}
</style>
