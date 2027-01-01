<script setup lang="ts">
import { ref } from 'vue'
import DragToSnap from '../components/animations/DragToSnap.vue'
import SectionWave from '../components/fonds/SectionWave.vue'
import TopoBackground from '../components/fonds/TopoBackground.vue'
import PageSection from '../components/mise-en-page/PageSection.vue'
import LetterReveal from '../components/textes/LetterReveal.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import PosterCard from '../components/ui/PosterCard.vue'
import TextLink from '../components/ui/TextLink.vue'
import { useSite } from '../composables/useSite'
import { ENTRIES, findEntry } from '../docs/catalogue'
import { SITE } from '../docs/ui'

const { lang, t, tr, to } = useSite()
const usage = (slug: string) => tr(findEntry(slug)!.usage)

// Trois briques vivantes : une vague qu'on retire au sort, un texte qu'on rejoue, une brique à loger
const seed = ref(3)
const run = ref(0)
const target = ref<HTMLElement>()
const near = ref(false)
</script>

<template>
  <section class="hero fond-violet" aria-labelledby="hero-title">
    <TopoBackground />
    <div class="hero-content">
      <LetterReveal id="hero-title" as="h1" class="display" text="KokoDesign" />
      <p class="lead">
        <template v-if="lang === 'fr'"
          >Des briques prêtes à copier, <span class="hl">déjà testées en vrai.</span></template
        >
        <template v-else
          >Bricks ready to copy, <span class="hl">already tested for real.</span></template
        >
      </p>
      <div class="actions">
        <BaseButton variant="primary" :to="to('composants')">{{
          lang === 'fr' ? 'Parcourir les composants' : 'Browse components'
        }}</BaseButton>
        <BaseButton :to="to('design-system')">{{
          lang === 'fr' ? 'Voir le design system' : 'See the design system'
        }}</BaseButton>
      </div>
    </div>
    <!-- Transparente : les courbes de niveau descendent jusque dans la vague -->
    <SectionWave class="hero-wave" :seed="7" from="violet" to="nuit" transparent />
  </section>

  <PageSection
    :title="lang === 'fr' ? 'Essaie-les ici' : 'Try them here'"
    fond="nuit"
    class="tight"
  >
    <div class="posters">
      <PosterCard fond="rose" as="article" :lift="false" class="poster-demo">
        <div class="scene wave-scene">
          <div class="fond-vif" />
          <SectionWave :key="seed" :seed="seed" from="vif" to="rose" />
        </div>
        <h3 class="display">SectionWave</h3>
        <p>{{ usage('section-wave') }}</p>
        <div class="row">
          <BaseButton compact @click="seed++">{{
            lang === 'fr' ? 'Autre vague' : 'Another wave'
          }}</BaseButton>
          <TextLink variant="standalone" :to="to('composants', 'section-wave')">{{
            t('code')
          }}</TextLink>
        </div>
      </PosterCard>

      <PosterCard fond="lime" as="article" :lift="false" class="poster-demo">
        <div class="scene">
          <LetterReveal
            :key="run"
            as="p"
            class="display word"
            :text="lang === 'fr' ? 'Rejoue-moi' : 'Replay me'"
          />
        </div>
        <h3 class="display">LetterReveal</h3>
        <p>{{ usage('letter-reveal') }}</p>
        <div class="row">
          <BaseButton compact @click="run++">{{ t('replay') }}</BaseButton>
          <TextLink variant="standalone" :to="to('composants', 'letter-reveal')">{{
            t('code')
          }}</TextLink>
        </div>
      </PosterCard>

      <PosterCard fond="creme" as="article" :lift="false" class="poster-demo">
        <div class="scene drag-scene">
          <DragToSnap
            v-slot="{ placed }"
            :target="target"
            :label="lang === 'fr' ? 'Loger la brique' : 'Snap the brick in'"
            @near="near = $event"
          >
            <span :class="['brick', { placed }]" />
          </DragToSnap>
          <div ref="target" :class="['slot', { near }]" />
        </div>
        <h3 class="display">DragToSnap</h3>
        <p>{{ usage('drag-to-snap') }}</p>
        <div class="row">
          <TextLink variant="standalone" :to="to('composants', 'drag-to-snap')">{{
            t('code')
          }}</TextLink>
        </div>
      </PosterCard>
    </div>
  </PageSection>

  <PageSection
    fond="creme"
    :title="lang === 'fr' ? 'D’où viennent ces briques' : 'Where these bricks come from'"
  >
    <div class="origin">
      <p v-if="lang === 'fr'">
        Les {{ ENTRIES.length }} briques font tourner
        <TextLink :href="SITE.portfolio">costamask.dev</TextLink>, mon portfolio. Je les ai sorties
        de là pour m’en resservir, et pour que tu puisses les prendre aussi.
      </p>
      <p v-else>
        These {{ ENTRIES.length }} bricks run
        <TextLink :href="SITE.portfolio" :new-tab-label="t('newTab')">costamask.dev</TextLink>, my
        portfolio. I pulled them out to reuse them, and so you can take them too.
      </p>
      <p v-if="lang === 'fr'">
        Chacune vient avec ses couleurs en variables, son usage au clavier, son comportement en
        animations réduites, et ses limites écrites noir sur blanc.
      </p>
      <p v-else>
        Each one comes with its colours as variables, its keyboard behaviour, its reduced-motion
        version, and its limits in plain words.
      </p>
    </div>
  </PageSection>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  place-items: center;
  min-height: calc(100svh - var(--header-height) - var(--space-8));
  padding: var(--space-8) var(--gutter);
  overflow: hidden;
  text-align: center;
}
.hero-content {
  position: relative;
  display: grid;
  gap: var(--space-6);
  justify-items: center;
}
.hero-wave {
  position: absolute;
  inset: auto 0 0;
}
/* Dix lettres sur une ligne, du mobile au bureau */
h1 {
  font-size: min(var(--text-hero), 16vw);
}
.actions,
.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-3) var(--space-5);
}
.posters {
  display: grid;
  gap: var(--space-5);
}
@media (min-width: 900px) {
  .posters {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.poster-demo {
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  gap: var(--space-3);
  overflow: hidden;
}
.poster-demo h3 {
  font-size: var(--text-h3);
}
.poster-demo > p {
  margin: 0;
}
.row {
  align-self: end;
  justify-content: start;
}
.scene {
  display: grid;
  place-items: center;
  height: 14rem;
  overflow: hidden;
}
/* La vague touche les bords de l'affiche : on annule sa marge */
.wave-scene {
  grid-template-rows: 1fr auto;
  place-items: stretch;
  margin: calc(-1 * var(--space-7)) calc(-1 * var(--space-7)) 0;
  padding-bottom: var(--space-6);
}
.word {
  font-size: var(--text-h2);
}
.drag-scene {
  grid-template-columns: 1fr 1fr;
}
.brick,
.slot {
  display: block;
  width: 5.5rem;
  height: var(--space-8);
  border-radius: var(--radius-md);
}
.brick {
  background: var(--color-text);
  transition: background-color var(--duration-fast) var(--ease-out);
}
.brick.placed {
  background: var(--violet-500);
}
.slot {
  border: var(--border-strong) dashed var(--color-text);
}
.slot.near {
  border-style: solid;
}
.origin {
  display: grid;
  gap: var(--space-5);
  max-width: var(--measure);
  font-size: var(--text-lead);
  line-height: var(--leading-snug);
}
.origin p {
  margin: 0;
}
</style>
