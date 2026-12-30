<script setup lang="ts">
import { computed, useId } from 'vue'
import type { FieldProps } from './field'

/* Le tour d'un champ : nom, aide et erreur, reliés au contrôle par les attributs que reçoit le slot. */
const props = defineProps<
  FieldProps & {
    /** Plusieurs contrôles sous un même nom : fieldset et legend */
    group?: boolean
    /** Identifiant du contrôle, généré sinon */
    id?: string
    /** Autres textes qui décrivent le contrôle (identifiants) */
    describedby?: string
  }
>()

const generated = useId()
const id = computed(() => props.id ?? generated)
const messages = computed(
  () =>
    [props.describedby, props.hint && `${id.value}-hint`, props.error && `${id.value}-error`]
      .filter(Boolean)
      .join(' ') || undefined,
)
const field = computed(() =>
  props.group
    ? {}
    : {
        id: id.value,
        'aria-describedby': messages.value,
        'aria-invalid': props.error ? true : undefined,
      },
)
</script>

<template>
  <component
    :is="group ? 'fieldset' : 'div'"
    :id="group ? props.id : undefined"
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
