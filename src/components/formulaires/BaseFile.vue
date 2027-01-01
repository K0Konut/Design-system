<script setup lang="ts">
import { ref, useAttrs, watch } from 'vue'
import BaseIcon from '../ui/BaseIcon.vue'
import BaseField from './BaseField.vue'
import type { FieldAttrs, FieldProps } from './field'

/* Choisir un fichier, ou le déposer. Le vrai champ, transparent, couvre la zone : le dépôt vient avec lui. */
defineOptions({ inheritAttrs: false })
withDefaults(
  defineProps<
    FieldProps & {
      /** Consigne dans la zone, tant qu'elle est vide */
      text?: string
      multiple?: boolean
      disabled?: boolean
    }
  >(),
  { hint: undefined, error: undefined, text: 'Dépose un fichier ici, ou choisis-le' },
)
const model = defineModel<File[]>({ required: true })
const attrs = useAttrs() as FieldAttrs

const input = ref<HTMLInputElement>()
const over = ref(false)
function onChange() {
  over.value = false
  model.value = [...(input.value?.files ?? [])]
}
// Liste vidée par la page : le champ l'est aussi, sinon rechoisir le même fichier ne dirait rien
watch(model, (files) => {
  if (!files.length && input.value) input.value.value = ''
})
</script>

<template>
  <BaseField
    :id="attrs.id"
    v-slot="field"
    :class="$attrs.class"
    :describedby="attrs['aria-describedby']"
    v-bind="{ label, hint, error }"
  >
    <div :class="['zone', { over, disabled, invalid: error }]">
      <input
        ref="input"
        v-bind="{ ...$attrs, ...field, class: undefined }"
        type="file"
        :multiple="multiple"
        :disabled="disabled"
        @change="onChange"
        @dragenter="over = true"
        @dragleave="over = false"
        @drop="over = false"
      />
      <BaseIcon name="upload" size="md" />
      <ul v-if="model.length">
        <li v-for="(file, i) in model" :key="i">{{ file.name }}</li>
      </ul>
      <span v-else aria-hidden="true">{{ text }}</span>
    </div>
  </BaseField>
</template>

<style scoped>
.zone {
  position: relative;
  display: grid;
  gap: var(--space-3);
  place-items: center;
  padding: var(--space-5);
  border: var(--border-strong) dashed var(--color-text-subtle);
  border-radius: var(--radius-md);
  text-align: center;
  text-wrap: balance;
  line-height: var(--leading-snug);
  transition: border-color var(--duration-fast) var(--ease-out);
}
input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
.zone:not(.disabled):hover,
.over {
  border-color: var(--color-action);
}
.over {
  border-style: solid;
}
.over .icon {
  transform: translateY(calc(-1 * var(--hover-nudge)));
}
.icon {
  transition: transform var(--duration-fast) var(--ease-out);
}
.zone:has(:focus-visible) {
  outline: var(--focus-width) solid var(--color-focus);
  outline-offset: var(--focus-offset);
}
.invalid {
  border-color: var(--color-detail);
}
.disabled {
  opacity: var(--disabled-opacity);
}
.disabled input {
  cursor: not-allowed;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
  font-weight: var(--weight-bold);
  overflow-wrap: anywhere;
}
</style>
