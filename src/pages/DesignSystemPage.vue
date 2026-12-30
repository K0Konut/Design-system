<script setup lang="ts">
import { onMounted, ref } from 'vue'
import TokenName from '../components/site/TokenName.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseTag from '../components/ui/BaseTag.vue'
import { useSite } from '../composables/useSite'
import { FONDS } from '../docs/samples'
import { contrast, tokensBy } from '../docs/tokens'
import { FOND_NAMES } from '../docs/ui'

/* Les tokens en vrai : noms et valeurs viennent de tokens.css, les contrastes sont mesurés sur la page. */
const { lang, t, tr } = useSite()

const COLORS = tokensBy(/^(violet|lime|pink|neutral)-\d+$|^topo-via$/)
const TEXTS = tokensBy(/^text-(h1|h2|h3|lead|body|ui|sm)$/)
const SPACES = tokensBy(/^space-\d$/)
const RADII = tokensBy(/^radius-/)
const DURATIONS = tokensBy(/^duration-(fast|base|reduced|press|letter)$/)

const panels = ref<HTMLElement[]>([])
const ratios = ref<{ text: string; action: string }[]>([])
onMounted(() => {
  const format = (n: number) =>
    `${n.toLocaleString(lang.value, { maximumFractionDigits: 1, minimumFractionDigits: 1 })}:1`
  ratios.value = panels.value.map((panel) => {
    const { backgroundColor, color } = getComputedStyle(panel)
    const action = getComputedStyle(panel.querySelector('.btn-primary')!).backgroundColor
    return {
      text: format(contrast(color, backgroundColor)),
      action: format(contrast(action, backgroundColor)),
    }
  })
})

const run = ref(0)
</script>

<template>
  <article class="ds">
    <h1 class="display">Design system</h1>
    <p class="lead">
      {{
        lang === 'fr'
          ? 'Les variables dont toutes les briques se servent. Clique sur un nom pour le copier.'
          : 'The variables every brick relies on. Click a name to copy it.'
      }}
    </p>

    <h2>{{ lang === 'fr' ? 'Couleurs' : 'Colours' }}</h2>
    <ul class="colors">
      <li v-for="c in COLORS" :key="c.name">
        <i :style="{ background: `var(--${c.name})` }" />
        <TokenName :name="c.name" />
        <span class="value">{{ c.value }}</span>
      </li>
    </ul>

    <h2>{{ lang === 'fr' ? 'Six fonds de section' : 'Six section backgrounds' }}</h2>
    <p>
      {{
        lang === 'fr'
          ? 'Un fond change toutes les couleurs de son contenu. Les briques ne connaissent que les rôles, jamais les teintes.'
          : 'A background changes every colour inside it. Bricks only know roles, never shades.'
      }}
    </p>
    <div class="fonds">
      <div v-for="(f, i) in FONDS" :key="f" ref="panels" :class="`fond-${f}`">
        <h3 class="display">{{ tr(FOND_NAMES[f]!) }}</h3>
        <p>
          {{ lang === 'fr' ? 'Du texte, et ' : 'Some text, and ' }}
          <span class="hl">{{
            lang === 'fr' ? 'quelques mots choisis.' : 'a few chosen words.'
          }}</span>
        </p>
        <div class="row">
          <BaseButton variant="primary" compact tabindex="-1" aria-hidden="true">Action</BaseButton>
          <BaseTag>tag</BaseTag>
        </div>
        <code>.fond-{{ f }}</code>
        <p class="ratio">
          {{ lang === 'fr' ? 'Texte' : 'Text' }} {{ ratios[i]?.text }}, action
          {{ ratios[i]?.action }}
        </p>
      </div>
    </div>

    <h2>{{ lang === 'fr' ? 'Typographie' : 'Typography' }}</h2>
    <ul class="types">
      <li v-for="type in TEXTS" :key="type.name">
        <span
          :class="{ display: /-h\d$/.test(type.name) }"
          :style="{ fontSize: `var(--${type.name})` }"
          >{{ lang === 'fr' ? 'Brique par brique' : 'Brick by brick' }}</span
        >
        <TokenName :name="type.name" />
      </li>
    </ul>

    <h2>{{ lang === 'fr' ? 'Espacements' : 'Spacing' }}</h2>
    <ul class="bars">
      <li v-for="space in SPACES" :key="space.name">
        <TokenName :name="space.name" />
        <span class="value">{{ space.value }}</span>
        <i :style="{ width: `var(--${space.name})` }" />
      </li>
    </ul>

    <h2>{{ lang === 'fr' ? 'Rayons' : 'Radii' }}</h2>
    <ul class="radii">
      <li v-for="radius in RADII" :key="radius.name">
        <i :style="{ borderRadius: `var(--${radius.name})` }" />
        <TokenName :name="radius.name" />
        <span class="value">{{ radius.value }}</span>
      </li>
    </ul>

    <h2>{{ lang === 'fr' ? 'Mouvement' : 'Motion' }}</h2>
    <p>
      {{
        lang === 'fr'
          ? 'Une seule courbe, vive au départ et longue à se poser :'
          : 'One curve, quick to start and slow to settle:'
      }}
      <TokenName name="ease-out" />
    </p>
    <BaseButton compact @click="run++">{{ t('replay') }}</BaseButton>
    <ul class="bars motion">
      <li v-for="d in DURATIONS" :key="d.name">
        <TokenName :name="d.name" />
        <span class="value">{{ d.value }}</span>
        <span class="track"
          ><i :key="run" :style="{ animationDuration: `var(--${d.name})` }"
        /></span>
      </li>
    </ul>
  </article>
</template>

<style scoped>
h1 {
  font-size: var(--text-h1);
}
.lead {
  margin-top: var(--space-3);
}
h2 {
  margin: var(--space-8) 0 var(--space-4);
  font-size: var(--text-lead);
  line-height: var(--leading-snug);
}
article > p:not(.lead) {
  max-width: var(--measure);
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.value {
  font: var(--text-sm) / var(--leading-snug) var(--font-mono);
  color: var(--color-text-subtle);
}
.colors {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
  gap: var(--space-5) var(--space-4);
}
.colors li {
  display: grid;
}
.colors i {
  height: var(--space-9);
  border: var(--border-thin) solid var(--color-border);
  border-radius: var(--radius-md);
}
.fonds {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
  gap: var(--space-4);
}
.fonds > div {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-5);
  border: var(--border-thin) solid var(--color-border);
  border-radius: var(--radius-md);
}
.fonds h3 {
  font-size: var(--text-h3);
}
.fonds p {
  margin: 0;
}
.fonds code {
  font: var(--text-sm) var(--font-mono);
}
.ratio {
  font-size: var(--text-sm);
}
.row {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}
/* Un exemple de bouton, pas un bouton */
.row .btn {
  pointer-events: none;
}
.types li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0 var(--space-5);
  padding-block: var(--space-2);
  border-bottom: var(--border-thin) solid var(--color-border);
}
.bars li {
  display: grid;
  grid-template-columns: 11rem 5rem minmax(0, 1fr);
  align-items: center;
}
.bars i {
  height: var(--space-4);
  background: var(--color-action);
}
.radii {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: var(--space-5);
}
.radii li {
  display: grid;
}
.radii i {
  height: var(--space-8);
  background: var(--color-block);
}
.motion {
  margin-top: var(--space-4);
}
.track {
  display: block;
  padding-right: var(--space-5);
}
.track i {
  display: block;
  width: var(--space-5);
  height: var(--space-5);
  border-radius: var(--radius-sm);
  position: relative;
  left: 100%;
  animation: travel var(--ease-out) backwards;
}
.track {
  container-type: inline-size;
}
@keyframes travel {
  from {
    transform: translateX(calc(-100cqw + var(--space-5)));
  }
}
@media (prefers-reduced-motion: reduce) {
  .track i {
    animation-name: appear;
  }
}
@keyframes appear {
  from {
    opacity: 0;
  }
}
@media (max-width: 640px) {
  .bars li {
    grid-template-columns: minmax(0, 1fr) auto;
    padding-bottom: var(--space-3);
  }
  .bars li > :last-child {
    grid-column: 1 / -1;
  }
}
</style>
