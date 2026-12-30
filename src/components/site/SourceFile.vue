<script setup lang="ts">
import { ref } from 'vue'
import { source } from '../../docs/sources'
import CodeBlock from './CodeBlock.vue'
import LoadError from './LoadError.vue'

/* Un fichier à copier, replié : son code n'est téléchargé qu'à l'ouverture. */
const props = defineProps<{ file: string }>()
const code = ref<string>()
const failed = ref(false)
async function onToggle(event: Event) {
  if (!(event.target as HTMLDetailsElement).open) return
  try {
    code.value ??= await source(props.file)
  } catch {
    failed.value = true
  }
}
</script>

<template>
  <details @toggle="onToggle">
    <summary>src/{{ file }}</summary>
    <CodeBlock v-if="code" :code="code" :label="file.split('/').pop()!" />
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
