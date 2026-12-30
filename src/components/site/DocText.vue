<script setup lang="ts">
// Texte d'une fiche : ce qui est entre accents graves devient du code
defineProps<{ text: string }>()
</script>

<template>
  <template v-for="(part, i) in text.split('`')" :key="i">
    <code v-if="i % 2">{{ part }}</code>
    <template v-else>{{ part }}</template>
  </template>
</template>

<style scoped>
code {
  font-family: var(--font-mono);
  font-size: 0.9em;
  color: var(--color-text);
  overflow-wrap: anywhere;
}
</style>
