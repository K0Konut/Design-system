<script setup lang="ts">
import { useSite } from '../../composables/useSite'
import type { NamedDoc, PropDoc } from '../../docs/fiche'
import DocText from './DocText.vue'

/* Options, slots ou événements d'un composant ; défile à l'horizontale sur mobile. */
defineProps<{ rows: (PropDoc | NamedDoc)[]; label: string }>()
const { t, tr } = useSite()
</script>

<template>
  <div class="scroll" role="region" :aria-label="label" tabindex="0">
    <table>
      <thead>
        <tr>
          <th scope="col">{{ t('name') }}</th>
          <template v-if="rows.some((r) => 'type' in r)">
            <th scope="col">{{ t('type') }}</th>
            <th scope="col">{{ t('default') }}</th>
          </template>
          <th scope="col">{{ t('role') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.name">
          <th scope="row">
            <code>{{ row.name }}</code>
          </th>
          <template v-if="'type' in row">
            <td>
              <code>{{ row.type }}</code>
            </td>
            <td>
              <strong v-if="row.required">{{ t('required') }}</strong>
              <code v-else-if="row.default">{{ row.default }}</code>
            </td>
          </template>
          <td><DocText :text="tr(row.description)" /></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.scroll {
  overflow-x: auto;
}
table {
  width: 100%;
  min-width: 36rem;
  border-collapse: collapse;
  font-size: var(--text-sm);
}
th,
td {
  padding: var(--space-3) var(--space-4) var(--space-3) 0;
  border-bottom: var(--border-thin) solid var(--color-border);
  text-align: left;
  vertical-align: top;
}
thead th {
  color: var(--color-text-subtle);
  font-weight: var(--weight-medium);
}
code {
  font-family: var(--font-mono);
}
tbody th code {
  color: var(--color-action);
  font-weight: var(--weight-regular);
  white-space: nowrap;
}
</style>
