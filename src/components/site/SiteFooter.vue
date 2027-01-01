<script setup lang="ts">
import { useSite } from '../../composables/useSite'
import { SITE } from '../../docs/ui'
import TextLink from '../ui/TextLink.vue'

const { lang, t } = useSite()
</script>

<template>
  <footer>
    <p>
      {{ lang === 'fr' ? 'Fait par l’auteur de' : 'Made by the author of' }}
      <TextLink :href="SITE.portfolio" :new-tab-label="t('newTab')">costamask.dev</TextLink>
    </p>
    <ul>
      <li>
        <TextLink :href="SITE.github" :new-tab-label="t('newTab')">GitHub</TextLink>
      </li>
      <li>
        <TextLink :href="SITE.licence" :new-tab-label="t('newTab')">{{
          lang === 'fr' ? 'Licence MIT' : 'MIT license'
        }}</TextLink>
      </li>
      <li>
        <TextLink :href="SITE.legal[lang]" :new-tab-label="t('newTab')">{{
          lang === 'fr' ? 'Mentions légales' : 'Legal notice'
        }}</TextLink>
      </li>
    </ul>
  </footer>
</template>

<style scoped>
footer {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-3) var(--space-6);
  padding: var(--space-6) var(--gutter);
  border-top: var(--border-thin) solid var(--color-border);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}
p,
ul {
  margin: 0;
}
ul {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
  padding: 0;
  list-style: none;
}
</style>
