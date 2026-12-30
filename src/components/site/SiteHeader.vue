<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSite } from '../../composables/useSite'
import { SITE } from '../../docs/ui'
import { pathTo } from '../../router/pages'
import BaseButton from '../ui/BaseButton.vue'
import BaseIcon from '../ui/BaseIcon.vue'
import DocSidebar from './DocSidebar.vue'
import SiteLogo from './SiteLogo.vue'

const { lang, t, to } = useSite()
const route = useRoute()

/** La même page dans l'autre langue ; l'accueil depuis une adresse inconnue */
const other = computed(() => (lang.value === 'fr' ? 'en' : 'fr'))
const otherPath = computed(() =>
  pathTo(route.meta.page ?? 'accueil', other.value, route.params.slug as string | undefined),
)

// Sous 1024 px, la barre latérale s'ouvre dans un <dialog> : page inerte, Échap ferme, le focus revient au bouton
const menu = ref<HTMLDialogElement>()
const open = ref(false)
function show() {
  menu.value?.showModal()
  open.value = true
}
watch(
  () => route.fullPath,
  () => menu.value?.close(),
)
// Un lien vers la page en cours ne change pas la route ; un clic sur le voile vise le dialog lui-même
function onClick(event: MouseEvent) {
  const target = event.target as Element
  if (target === menu.value || target.closest('a')) menu.value?.close()
}
</script>

<template>
  <header>
    <RouterLink class="home" :to="to('accueil')"><SiteLogo /></RouterLink>
    <nav class="main" :aria-label="t('mainNav')">
      <RouterLink class="wide" :to="to('composants')"
        ><span class="trace">{{ t('composants') }}</span></RouterLink
      >
      <RouterLink class="wide" :to="to('design-system')"
        ><span class="trace">{{ t('design-system') }}</span></RouterLink
      >
      <RouterLink :to="otherPath" :lang="other" :hreflang="other" :aria-label="t('otherLang')"
        ><span class="trace">{{ other.toUpperCase() }}</span></RouterLink
      >
      <a :href="SITE.github" target="_blank" rel="noopener">
        <BaseIcon name="github" />
        <span class="sr-only">{{ t('github') }} {{ t('newTab') }}</span>
      </a>
    </nav>
    <BaseButton class="narrow" compact aria-haspopup="dialog" :aria-expanded="open" @click="show">{{
      t('composants')
    }}</BaseButton>

    <dialog ref="menu" :aria-label="t('docNav')" @close="open = false" @click="onClick">
      <div class="panel">
        <BaseButton compact class="close" @click="menu?.close()">{{ t('close') }}</BaseButton>
        <RouterLink class="all" :to="to('composants')">{{ t('composants') }}</RouterLink>
        <DocSidebar />
      </div>
    </dialog>
  </header>
</template>

<style scoped>
header {
  position: sticky;
  z-index: 10;
  top: 0;
  display: flex;
  align-items: center;
  gap: var(--space-4);
  height: var(--header-height);
  padding-inline: var(--gutter);
  border-bottom: var(--border-thin) solid var(--color-border);
  background: var(--color-bg);
}
.home {
  display: inline-flex;
  align-items: center;
  min-height: var(--target-min);
  margin-right: auto;
  color: inherit;
  text-decoration: none;
}
/* Une classe, pas « nav » : le style toucherait aussi la racine de DocSidebar, dans le menu */
.main {
  display: flex;
  gap: var(--space-1);
  font-size: var(--text-sm);
  font-weight: var(--weight-bold);
}
.main > a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--target-min);
  min-height: var(--target-min);
  padding-inline: var(--space-3);
  color: inherit;
  text-decoration: none;
}
.main > a:hover .icon {
  color: var(--color-action);
}
dialog {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
}
dialog::backdrop {
  background: color-mix(in srgb, var(--neutral-950) 70%, transparent);
}
.panel {
  width: min(20rem, 85vw);
  height: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--space-4);
  border-right: var(--border-thin) solid var(--color-border);
  background: var(--color-bg);
}
.close {
  margin-bottom: var(--space-4);
}
.all {
  display: flex;
  align-items: center;
  min-height: var(--target-min);
  padding-inline: var(--space-3);
  margin-bottom: var(--space-4);
  color: inherit;
  font-weight: var(--weight-bold);
}
@media (max-width: 1023px) {
  .main > .wide {
    display: none;
  }
}
@media (min-width: 1024px) {
  .narrow {
    display: none;
  }
}
@media (max-width: 400px) {
  header {
    gap: var(--space-1);
  }
  .main > a {
    padding-inline: 0;
  }
}
/* Très petit écran : le symbole seul ; le nom reste lu par les lecteurs d'écran */
@media (max-width: 379px) {
  .home :deep(.logo > span) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}
</style>
