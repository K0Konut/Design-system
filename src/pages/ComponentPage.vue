<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import CodeBlock from '../components/site/CodeBlock.vue'
import DemoControls from '../components/site/DemoControls.vue'
import DemoPreview from '../components/site/DemoPreview.vue'
import BaseTabs from '../components/ui/BaseTabs.vue'
import LoadError from '../components/site/LoadError.vue'
import DocText from '../components/site/DocText.vue'
import PropsTable from '../components/site/PropsTable.vue'
import SourceFile from '../components/site/SourceFile.vue'
import NextLink from '../components/ui/NextLink.vue'
import TextLink from '../components/ui/TextLink.vue'
import { reducedMotion } from '../composables/motion'
import { useSite } from '../composables/useSite'
import { ENTRIES, findEntry, initialValues } from '../docs/catalogue'
import { installCommand } from '../docs/registry'
import { usageCode } from '../docs/usage'

/* Page d'un composant : même ordre pour tous (docs/04-architecture-contenu-ux.md § 4). La page est recréée à
   chaque adresse (App.vue) : la fiche et la langue ne changent pas de son vivant. */
const { lang, t, tr, to } = useSite()
// Le routeur ne mène ici que pour un composant connu
const route = useRoute()
const entry = findEntry(route.params.slug)!
const { sources } = route.meta
const values = ref(initialValues(entry, lang.value))
const tab = ref<'preview' | 'code'>('preview')

// Réglage du système : lu au montage, le HTML pré-rendu ne le connaît pas
let system: MediaQueryList | undefined
const systemReduced = ref(false)
const reduced = ref(false)
const onSystem = () => (reduced.value = systemReduced.value = !!system?.matches)
onMounted(() => {
  system = reducedMotion()
  system.addEventListener('change', onSystem)
  onSystem()
})
onBeforeUnmount(() => system?.removeEventListener('change', onSystem))

const usage = computed(() => usageCode(entry, values.value, lang.value))
const code = sources?.code
const needs = sources?.needs

const index = ENTRIES.findIndex((e) => e.slug === entry.slug)
const previous = ENTRIES[index - 1]
const next = ENTRIES[index + 1]
const fr = lang.value === 'fr'
</script>

<template>
  <article>
    <h1 class="display">{{ entry.name }}</h1>
    <p class="lead">{{ tr(entry.usage) }}</p>

    <BaseTabs
      v-model="tab"
      :label="t('display')"
      :tabs="[
        { id: 'preview', label: t('preview') },
        { id: 'code', label: t('code') },
      ]"
    >
      <template #preview>
        <DemoPreview :entry="entry" :values="values" :reduced="reduced" />
        <h2 class="avec-js">{{ t('customise') }}</h2>
        <DemoControls
          v-model="values"
          v-model:reduced="reduced"
          class="avec-js"
          :controls="entry.controls"
          :system-reduced="systemReduced"
        />
      </template>
      <template #code>
        <div class="stack">
          <CodeBlock :code="installCommand(entry.slug)" :label="t('install')" />
          <CodeBlock :code="usage" :label="t('usage')" />
          <LoadError v-if="!sources" />
          <CodeBlock v-if="code" :code="code" :label="`${t('source')}, src/${entry.file}`" />
        </div>
      </template>
    </BaseTabs>

    <template v-if="entry.props.length">
      <h2>{{ t('props') }}</h2>
      <PropsTable :rows="entry.props" :label="t('props')" />
    </template>
    <template v-if="entry.slots">
      <h2>{{ t('slots') }}</h2>
      <PropsTable :rows="entry.slots" :label="t('slots')" />
    </template>
    <template v-if="entry.events">
      <h2>{{ t('events') }}</h2>
      <PropsTable :rows="entry.events" :label="t('events')" />
    </template>

    <h2>{{ t('dependencies') }}</h2>
    <LoadError v-if="!sources" />
    <div v-if="needs" class="needs">
      <p>
        {{
          fr
            ? 'Les fichiers de base, à copier une seule fois :'
            : 'The base files, to copy only once:'
        }}
        <TextLink :to="to('utiliser')">{{ t('utiliser') }}</TextLink>
      </p>
      <p v-for="lib in needs.libraries" :key="lib.name">
        <code>npm install {{ lib.name }}</code>
        {{
          lib.typesOnly
            ? fr
              ? '(facultatif : le composant marche sans, mais la vérification des types le demande)'
              : '(optional: the component works without it, but type checking needs it)'
            : ''
        }}
      </p>
      <p v-if="needs.files.length">
        {{
          fr
            ? 'La commande d’installation ajoute aussi ces fichiers. À la main, copie-les au même endroit dans ton projet :'
            : 'The install command adds these files too. By hand, copy them to the same place in your project:'
        }}
      </p>
      <p v-else>{{ fr ? 'Aucun autre fichier.' : 'No other file.' }}</p>
      <SourceFile v-for="file in needs.files" :key="file" :file="file" />
    </div>

    <h2>{{ t('limits') }}</h2>
    <dl class="limits">
      <template
        v-for="row in [
          { label: t('limit'), text: entry.limits },
          { label: t('reducedMotion'), text: entry.reduced },
          { label: t('keyboard'), text: entry.a11y },
        ]"
        :key="row.label"
      >
        <dt>{{ row.label }}</dt>
        <dd><DocText :text="tr(row.text)" /></dd>
      </template>
    </dl>

    <nav class="siblings" :aria-label="t('composants')">
      <TextLink
        v-if="previous"
        variant="standalone"
        icon="arrow-left"
        icon-start
        :to="to('composants', previous.slug)"
        ><span class="sr-only">{{ t('previous') }} : </span>{{ previous.name }}</TextLink
      >
      <NextLink
        v-if="next"
        class="next-link"
        :label="t('next')"
        :title="next.name"
        :to="to('composants', next.slug)"
      />
    </nav>
  </article>
</template>

<style scoped>
h1 {
  font-size: var(--text-h1);
  overflow-wrap: anywhere;
}
.lead {
  margin: var(--space-3) 0 var(--space-6);
}
h2 {
  margin: var(--space-7) 0 var(--space-4);
  font-size: var(--text-lead);
  line-height: var(--leading-snug);
}
.stack {
  display: grid;
  gap: var(--space-5);
}
.needs p {
  margin: 0 0 var(--space-3);
}
.needs code {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--color-action);
}
/* Les limites se voient : c'est la valeur « Résilient » de la marque (DA § 5) */
.limits {
  margin: 0;
  max-width: 70ch;
  padding: var(--space-5);
  border-left: 3px solid var(--color-detail);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  background: var(--color-surface);
  color: var(--color-text-muted);
}
dt {
  font-weight: var(--weight-bold);
  color: var(--color-text);
}
dd {
  margin: 0;
}
dd:not(:last-child) {
  margin-bottom: var(--space-4);
}
.siblings {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: var(--space-5);
  margin-top: var(--space-9);
}
.next-link {
  margin-left: auto;
}
</style>
