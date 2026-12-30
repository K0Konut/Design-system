<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useSite } from '../../composables/useSite'
import { source } from '../../docs/sources'
import CodeBlock from './CodeBlock.vue'
import LoadError from './LoadError.vue'

/* Un fichier à copier, replié : son code n'est téléchargé qu'à l'ouverture. */
const props = defineProps<{ file: string }>()
const { t } = useSite()
const code = ref<string>()
const failed = ref(false)
const details = ref<HTMLDetailsElement>()
async function load() {
  if (!details.value?.open) return
  try {
    code.value ??= await source(props.file)
  } catch {
    failed.value = true
  }
}
// Déplié dans le HTML pré-rendu, avant que Vue n'écoute
onMounted(load)
</script>

<template>
  <details ref="details" @toggle="load">
    <summary>src/{{ file }}</summary>
    <CodeBlock v-if="code" :code="code" :label="file.split('/').pop()!" />
    <p class="sans-js">{{ t('noScriptFile') }}</p>
    <LoadError v-if="failed" />
  </details>
</template>

<style scoped>
summary {
  display: list-item;
  padding-block: var(--space-3);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  overflow-wrap: anywhere;
  cursor: pointer;
}
summary:hover {
  color: var(--color-action);
}
summary::marker {
  color: var(--color-action);
}
</style>
