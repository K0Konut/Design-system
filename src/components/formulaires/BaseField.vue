<script setup lang="ts">
import { computed, useId } from 'vue'
import type { FieldProps } from './field'

/* Le tour d'un champ : nom, aide et erreur, reliés au contrôle par les attributs que reçoit le slot. */
const props = defineProps<
  FieldProps & {
    /** Plusieurs contrôles sous un même nom : fieldset et legend */
    group?: boolean
  }
>()

const id = useId()
const messages = computed(
  () =>
    [props.hint && `${id}-hint`, props.error && `${id}-error`].filter(Boolean).join(' ') ||
    undefined,
)
const field = computed(() =>
  props.group
    ? {}
    : { id, 'aria-describedby': messages.value, 'aria-invalid': props.error ? true : undefined },
)
</script>

<template>
  <component
    :is="group ? 'fieldset' : 'div'"
    class="field"
    :aria-describedby="group ? messages : undefined"
  >
    <component :is="group ? 'legend' : 'label'" class="label" :for="group ? undefined : id">
      {{ label }}
    </component>
    <slot v-bind="field" />
    <p v-if="hint" :id="`${id}-hint`">{{ hint }}</p>
    <p v-if="error" :id="`${id}-error`" class="error">{{ error }}</p>
  </component>
</template>

<style scoped>
.field {
  display: grid;
  gap: var(--space-2);
  align-content: start;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
.label {
  padding: 0;
  font-weight: var(--weight-bold);
  line-height: var(--leading-snug);
}
p {
  margin: 0;
  color: var(--color-text-subtle);
  font-size: var(--text-sm);
  line-height: var(--leading-snug);
}
.error {
  color: var(--color-detail);
  font-weight: var(--weight-bold);
}
</style>
