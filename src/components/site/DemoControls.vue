<script setup lang="ts">
import { useSite } from '../../composables/useSite'
import type { Control, Values } from '../../docs/fiche'
import { FOND_NAMES } from '../../docs/ui'
import BaseInput from '../formulaires/BaseInput.vue'
import BaseSelect from '../formulaires/BaseSelect.vue'
import BaseSlider from '../formulaires/BaseSlider.vue'
import BaseSwitch from '../formulaires/BaseSwitch.vue'

/* « Personnaliser » : un contrôle par réglage, qui agit tout de suite sur l'aperçu, et « Animations réduites ». */
defineProps<{ controls: Control[]; systemReduced: boolean }>()
const values = defineModel<Values>({ required: true })
const reduced = defineModel<boolean>('reduced', { required: true })
const { t, tr } = useSite()

const set = (key: string, value: string | number | boolean) =>
  (values.value = { ...values.value, [key]: value })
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
      <BaseSlider
        v-else-if="c.type === 'number'"
        :model-value="Number(values[c.key])"
        :label="tr(c.label)"
        :min="c.min"
        :max="c.max"
        :step="c.step"
        @update:model-value="set(c.key, $event)"
      />
      <BaseSelect
        v-else-if="c.type === 'select'"
        :model-value="String(values[c.key])"
        :label="tr(c.label)"
        :options="c.options.map((value) => ({ value, label: optionName(value) }))"
        @update:model-value="set(c.key, $event)"
      />
      <BaseInput
        v-else
        :model-value="String(values[c.key])"
        :label="tr(c.label)"
        maxlength="80"
        @update:model-value="set(c.key, $event)"
      />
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
.toggle {
  align-self: end;
}
p {
  margin: 0;
  color: var(--color-text-subtle);
}
</style>
