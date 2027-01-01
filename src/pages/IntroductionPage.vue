<script setup lang="ts">
import TextLink from '../components/ui/TextLink.vue'
import { useSite } from '../composables/useSite'
import { ENTRIES, GROUPS } from '../docs/catalogue'
import { FAMILY_NAMES, SITE } from '../docs/ui'

const { lang, t, tr, to } = useSite()
</script>

<template>
  <article class="prose">
    <h1 class="display">Introduction</h1>
    <template v-if="lang === 'fr'">
      <p class="lead">Des briques Vue à copier dans ton projet, pas un paquet à installer.</p>
      <h2>D’où elles viennent</h2>
      <p>
        J’ai construit ces {{ ENTRIES.length }} briques pour
        <TextLink :href="SITE.portfolio">costamask.dev</TextLink>, où elles tournent en production.
        KokoDesign les montre une par une, avec leur code et leurs limites.
      </p>
    </template>
    <template v-else>
      <p class="lead">Vue bricks to copy into your project, not a package to install.</p>
      <h2>Where they come from</h2>
      <p>
        I built these {{ ENTRIES.length }} bricks for
        <TextLink :href="SITE.portfolio" :new-tab-label="t('newTab')">costamask.dev</TextLink>,
        where they run in production. KokoDesign shows them one by one, with their code and their
        limits.
      </p>
    </template>

    <h2>{{ lang === 'fr' ? 'Ce que tu y trouves' : 'What’s inside' }}</h2>
    <ul>
      <li v-for="group in GROUPS" :key="group.family">
        <TextLink :to="`${to('composants')}#${FAMILY_NAMES[group.family].anchor}`">{{
          tr(FAMILY_NAMES[group.family].name)
        }}</TextLink>
        ({{ group.entries.length }}).
        {{ tr(FAMILY_NAMES[group.family].text) }}
      </li>
    </ul>

    <template v-if="lang === 'fr'">
      <h2>Ce que ce n’est pas</h2>
      <p>
        Il n’y a ni paquet npm, ni support, ni version pour React. Une fois copié, le code est à toi
        : change-le.
      </p>
      <h2>Licence</h2>
      <p>
        Le code est sous <TextLink :href="SITE.licence">licence MIT</TextLink>. Les polices gardent
        la leur, l’OFL.
      </p>
    </template>
    <template v-else>
      <h2>What it is not</h2>
      <p>
        There is no npm package, no support and no React version. Once copied, the code is yours:
        change it.
      </p>
      <h2>License</h2>
      <p>
        The code is under the
        <TextLink :href="SITE.licence" :new-tab-label="t('newTab')">MIT license</TextLink>. The
        fonts keep their own, the OFL.
      </p>
    </template>
  </article>
</template>
