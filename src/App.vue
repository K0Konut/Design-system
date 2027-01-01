<script setup lang="ts">
import DocSidebar from './components/site/DocSidebar.vue'
import SiteFooter from './components/site/SiteFooter.vue'
import SiteHeader from './components/site/SiteHeader.vue'
import { useSite } from './composables/useSite'

const { t } = useSite()
</script>

<template>
  <RouterView v-if="$route.meta.bare" />
  <!-- Avant la première route résolue, rien : ni en-tête sur une démo, ni saut de mise en page -->
  <template v-else-if="$route.matched.length">
    <a class="skip" href="#contenu">{{ t('skip') }}</a>
    <SiteHeader />
    <div :class="{ shell: $route.meta.sidebar }">
      <aside v-if="$route.meta.sidebar" class="side"><DocSidebar /></aside>
      <main id="contenu" tabindex="-1" :class="{ doc: $route.meta.sidebar }">
        <RouterView :key="$route.path" />
      </main>
    </div>
    <SiteFooter />
  </template>
</template>

<style scoped>
main:focus {
  outline: none;
}
.doc {
  min-width: 0;
  max-width: var(--doc-width);
  padding: var(--space-7) var(--gutter) var(--space-9);
}
.side {
  display: none;
}
@media (min-width: 1024px) {
  .shell {
    display: grid;
    grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
  }
  .side {
    display: block;
    position: sticky;
    top: var(--header-height);
    height: calc(100vh - var(--header-height));
    overflow-y: auto;
    padding: var(--space-5) var(--space-4);
    border-right: var(--border-thin) solid var(--color-border);
  }
}
.skip {
  position: fixed;
  z-index: 30;
  top: var(--space-2);
  left: var(--space-4);
  display: inline-flex;
  align-items: center;
  min-height: var(--target-min);
  padding: 0 var(--space-5);
  border-radius: var(--radius-pill);
  background: var(--color-action);
  color: var(--color-on-action);
  font-weight: var(--weight-bold);
  text-decoration: none;
}
.skip:not(:focus) {
  opacity: 0;
  pointer-events: none;
}
</style>
