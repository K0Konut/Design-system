<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import TextLink from './TextLink.vue'

/* Le chemin jusqu'à la page en cours, qui le termine sans lien. */
withDefaults(
  defineProps<{
    items: { label: string; to?: RouteLocationRaw; href?: string }[]
    label?: string
  }>(),
  { label: 'Fil d’Ariane' },
)
</script>

<template>
  <nav :aria-label="label">
    <ol>
      <li v-for="(item, i) in items" :key="i">
        <span v-if="i === items.length - 1" aria-current="page">{{ item.label }}</span>
        <span v-else-if="!item.to && !item.href">{{ item.label }}</span>
        <TextLink v-else :to="item.to" :href="item.href">{{ item.label }}</TextLink>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
ol {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--text-sm);
}
li {
  display: inline-flex;
  align-items: center;
  min-height: var(--target-min);
}
/* Une brique entre deux étapes */
li + li::before {
  content: '';
  width: var(--space-3);
  height: calc(var(--space-3) / 2);
  margin-inline: var(--space-3);
  border-radius: 2px;
  background: var(--color-detail);
}
[aria-current] {
  font-weight: var(--weight-bold);
}
</style>
