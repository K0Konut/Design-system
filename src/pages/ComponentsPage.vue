<script setup lang="ts">
import { computed, onBeforeMount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseInput from '../components/formulaires/BaseInput.vue'
import BaseRadio from '../components/formulaires/BaseRadio.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import { useSite } from '../composables/useSite'
import { ENTRIES } from '../docs/catalogue'
import { FAMILIES } from '../docs/fiche'
import { search } from '../docs/search'
import { FAMILY_NAMES } from '../docs/ui'

const { lang, t, tr, to } = useSite()
const route = useRoute()
const router = useRouter()

const query = ref('')
const family = ref('')
const groups = computed(() => search(query.value, family.value))
const filtered = computed(() => !!(query.value.trim() || family.value))
const count = computed(() => groups.value.reduce((sum, group) => sum + group.entries.length, 0))
const families = computed(() => [
  { value: '', label: t('allFamilies') },
  ...FAMILIES.map((id) => ({ value: id, label: tr(FAMILY_NAMES[id].name) })),
])

/* La recherche vit aussi dans l'adresse : elle se partage, et se retrouve en revenant d'une fiche. Elle n'est lue
   qu'une fois la page montée, car le HTML pré-rendu montre tout le catalogue. */
const saved = () => ({
  q: String(route.query.q ?? ''),
  family: FAMILIES.find((id) => id === route.query.family) ?? '',
})
function read() {
  ;({ q: query.value, family: family.value } = saved())
}
// Ce que le visiteur a saisi dans le HTML pré-rendu, avant que Vue ne reprenne les champs
const typed = { q: '', family: '' }
onBeforeMount(() => {
  const value = (selector: string) =>
    document.querySelector<HTMLInputElement>(`form[role='search'] ${selector}`)?.value ?? ''
  typed.q = value("[type='search']")
  typed.family = value(':checked')
})
onMounted(() => {
  read()
  query.value ||= typed.q
  family.value ||= typed.family
})
watch(() => route.query, read)
watch([query, family], ([q, f]) => {
  const { q: savedQ, family: savedFamily } = saved()
  if (q === savedQ && f === savedFamily) return
  router.replace({ query: { q: q || undefined, family: f || undefined }, hash: route.hash })
})

const field = ref<HTMLElement>()
function reset() {
  query.value = family.value = ''
  // Le bouton disparaît : le focus revient au champ
  field.value?.querySelector('input')?.focus()
}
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
    <form ref="field" role="search" class="search avec-js" @submit.prevent>
      <BaseInput
        v-model="query"
        type="search"
        :label="t('search')"
        :placeholder="t('searchExample')"
        autocomplete="off"
      />
      <BaseRadio v-model="family" inline :label="t('family')" :options="families" />
    </form>
    <div class="result avec-js">
      <p role="status">
        <template v-if="filtered && count"
          >{{ count }} {{ t(count > 1 ? 'bricks' : 'brick') }}</template
        >
        <template v-else-if="filtered">{{ t('noBrick') }}</template>
      </p>
      <BaseButton v-if="filtered" compact @click="reset">{{ t('showAll') }}</BaseButton>
    </div>
    <section v-for="group in groups" :id="FAMILY_NAMES[group.family].anchor" :key="group.family">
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
.search {
  display: grid;
  gap: var(--space-5);
  margin-top: var(--space-7);
}
.search :deep(input[type='search']) {
  max-width: 30rem;
}
/* Hauteur réservée : la liste ne saute pas quand le résultat s'affiche */
.result {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4);
  min-height: var(--target-min);
  margin-top: var(--space-4);
}
.result p {
  margin: 0;
  font-weight: var(--weight-bold);
}
section {
  display: grid;
  gap: var(--space-4) var(--space-7);
  margin-top: var(--space-8);
}
.result + section {
  margin-top: var(--space-5);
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
