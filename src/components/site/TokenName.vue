<script setup lang="ts">
import { useCopy } from '../../composables/useCopy'
import { useSite } from '../../composables/useSite'

// Nom d'un token ; un clic copie « var(--nom) »
defineProps<{ name: string }>()
const { t } = useSite()
const { status, copy } = useCopy()
</script>

<template>
  <button type="button" class="lisible" @click="copy(`var(--${name})`)">
    <span class="sr-only">{{ t('copy') }} </span>--{{ name }}
    <span role="status">{{
      status === 'copied' ? t('copied') : status === 'failed' ? t('copyBlocked') : ''
    }}</span>
  </button>
</template>

<style scoped>
button {
  min-height: var(--target-min);
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: var(--text-sm) / var(--leading-snug) var(--font-mono);
  text-align: left;
  overflow-wrap: anywhere;
  cursor: copy;
}
button:hover {
  color: var(--color-action);
}
[role='status'] {
  color: var(--color-action);
}
</style>
