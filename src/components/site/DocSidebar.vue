<script setup lang="ts">
import { useSite } from '../../composables/useSite'
import { GROUPS } from '../../docs/catalogue'
import { FAMILY_NAMES } from '../../docs/ui'
import type { PageName } from '../../router/pages'

/* Navigation de la documentation : Démarrer, puis les familles. Dans la page sur bureau, dans le menu ailleurs. */
const { t, tr, to } = useSite()
const START: PageName[] = ['introduction', 'utiliser', 'design-system']
</script>

<template>
  <nav :aria-label="t('docNav')">
    <p>{{ t('start') }}</p>
    <ul>
      <li v-for="page in START" :key="page">
        <RouterLink :to="to(page)">{{ t(page) }}</RouterLink>
      </li>
    </ul>
    <template v-for="group in GROUPS" :key="group.family">
      <p>{{ tr(FAMILY_NAMES[group.family].name) }}</p>
      <ul>
        <li v-for="entry in group.entries" :key="entry.slug">
          <RouterLink :to="to('composants', entry.slug)">{{ entry.name }}</RouterLink>
        </li>
      </ul>
    </template>
  </nav>
</template>

<style scoped>
nav {
  font-size: var(--text-sm);
}
p {
  margin: var(--space-5) 0 var(--space-2) var(--space-3);
  font-weight: var(--weight-bold);
  color: var(--color-text-subtle);
}
p:first-child {
  margin-top: 0;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
a {
  display: flex;
  align-items: center;
  min-height: var(--target-min);
  padding-inline: var(--space-3);
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
  text-decoration: none;
}
/* À la souris, la liste se resserre : 38 noms doivent tenir sous les yeux */
@media (pointer: fine) {
  a {
    min-height: 32px;
  }
}
a:hover {
  background: var(--color-surface);
  color: var(--color-text);
}
a[aria-current] {
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  background: var(--color-surface);
  box-shadow: inset var(--underline) 0 0 var(--color-action);
  color: var(--color-action);
  font-weight: var(--weight-bold);
}
a:focus-visible {
  outline-offset: calc(-1 * var(--focus-width));
}
</style>
