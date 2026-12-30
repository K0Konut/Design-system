<script setup lang="ts">
import { useSite } from '../composables/useSite'
import { ENTRIES, GROUPS } from '../docs/catalogue'
import { FAMILY_NAMES } from '../docs/ui'

const { lang, t, tr, to } = useSite()
</script>

<template>
  <div class="page container">
    <header>
      <h1 class="display">{{ t('composants') }}</h1>
      <p class="lead">
        {{ ENTRIES.length }}
        {{ lang === 'fr' ? 'briques Vue, prêtes à copier.' : 'Vue bricks, ready to copy.' }}
      </p>
    </header>
    <section v-for="group in GROUPS" :id="FAMILY_NAMES[group.family].anchor" :key="group.family">
      <div class="family">
        <h2 class="display">{{ tr(FAMILY_NAMES[group.family].name) }}</h2>
        <p>{{ tr(FAMILY_NAMES[group.family].text) }}</p>
      </div>
      <ul>
        <li v-for="entry in group.entries" :key="entry.slug">
          <RouterLink :to="to('composants', entry.slug)">
            <b>{{ entry.name }}</b>
            <span>{{ tr(entry.usage) }}</span>
          </RouterLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.page {
  padding: var(--space-8) var(--gutter) var(--space-9);
}
h1 {
  font-size: var(--text-h1);
}
.lead {
  margin-top: var(--space-4);
}
section {
  display: grid;
  gap: var(--space-4) var(--space-7);
  margin-top: var(--space-8);
}
@media (min-width: 900px) {
  section {
    grid-template-columns: 18rem minmax(0, 1fr);
  }
  .family {
    position: sticky;
    top: calc(var(--header-height) + var(--space-5));
    align-self: start;
  }
}
h2 {
  font-size: var(--text-h2);
}
.family p {
  margin: var(--space-3) 0 0;
  color: var(--color-text-muted);
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
a {
  display: grid;
  gap: var(--space-1) var(--space-5);
  padding: var(--space-4);
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
  text-decoration: none;
}
@media (min-width: 640px) {
  a {
    grid-template-columns: 11rem minmax(0, 1fr);
  }
}
a:hover {
  background: var(--color-surface);
}
b {
  color: var(--color-text);
}
a:hover b {
  color: var(--color-action);
}
</style>
