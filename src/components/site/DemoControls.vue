<script setup lang="ts">
import { useSite } from '../../composables/useSite'
import type { Control, Values } from '../../docs/fiche'
import { FOND_NAMES } from '../../docs/ui'
import BaseSwitch from './BaseSwitch.vue'

/* « Personnaliser » : un contrôle par réglage, qui agit tout de suite sur l'aperçu, et « Animations réduites ». */
defineProps<{ controls: Control[]; systemReduced: boolean }>()
const values = defineModel<Values>({ required: true })
const reduced = defineModel<boolean>('reduced', { required: true })
const { t, tr } = useSite()

const set = (key: string, value: string | number | boolean) =>
  (values.value = { ...values.value, [key]: value })
const read = (event: Event) => (event.target as HTMLInputElement | HTMLSelectElement).value
const optionName = (option: string) =>
  option === '' ? t('none') : FOND_NAMES[option] ? tr(FOND_NAMES[option]) : option
</script>

<template>
  <form @submit.prevent>
    <template v-for="c in controls" :key="c.key">
      <BaseSwitch
        v-if="c.type === 'boolean'"
        class="toggle"
        :model-value="!!values[c.key]"
        @update:model-value="set(c.key, $event)"
        >{{ tr(c.label) }}</BaseSwitch
      >
      <label v-else class="field">
        <span class="name"
          >{{ tr(c.label)
          }}<b v-if="c.type === 'number'" aria-hidden="true">{{ values[c.key] }}</b></span
        >
        <input
          v-if="c.type === 'number'"
          type="range"
          :min="c.min"
          :max="c.max"
          :step="c.step ?? 1"
          :value="values[c.key]"
          @input="set(c.key, Number(read($event)))"
        />
        <select
          v-else-if="c.type === 'select'"
          :value="values[c.key]"
          @change="set(c.key, read($event))"
        >
          <option v-for="option in c.options" :key="option" :value="option">
            {{ optionName(option) }}
          </option>
        </select>
        <input
          v-else
          type="text"
          maxlength="80"
          :value="values[c.key]"
          @input="set(c.key, read($event))"
        />
      </label>
    </template>
    <div class="toggle">
      <BaseSwitch v-model="reduced">{{ t('reducedMotion') }}</BaseSwitch>
      <p v-if="systemReduced">{{ t('systemReduced') }}</p>
    </div>
  </form>
</template>

<style scoped>
form {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
  gap: var(--space-5);
  padding: var(--space-5);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}
.field {
  display: grid;
  gap: var(--space-2);
  align-content: start;
}
.name {
  display: flex;
  justify-content: space-between;
}
/* Pas <output> : le label nommerait la valeur au lieu du curseur, qui annonce déjà la sienne */
.name b {
  font-weight: var(--weight-regular);
  color: var(--color-action);
  font-family: var(--font-mono);
}
.toggle {
  align-self: end;
}
input[type='text'],
select {
  width: 100%;
  min-height: var(--target-min);
  padding-inline: var(--space-3);
  border: var(--border-thin) solid var(--color-text-subtle);
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  color: var(--color-text);
  font: inherit;
}
input[type='range'] {
  width: 100%;
  min-height: var(--target-min);
  margin: 0;
  accent-color: var(--color-action);
}
p {
  margin: 0;
  color: var(--color-text-subtle);
}
</style>
