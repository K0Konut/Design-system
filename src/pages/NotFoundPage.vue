<script setup lang="ts">
import PageIntro from '../components/mise-en-page/PageIntro.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import { useSite } from '../composables/useSite'

const { lang, to } = useSite()
</script>

<template>
  <PageIntro
    :title="lang === 'fr' ? 'Cette page n’existe pas.' : 'This page does not exist.'"
    center
    full
  >
    {{
      lang === 'fr'
        ? 'L’adresse a changé, ou le composant n’a jamais existé.'
        : 'The address changed, or the component never existed.'
    }}
    <template #actions>
      <BaseButton variant="primary" :to="to('composants')">{{
        lang === 'fr' ? 'Parcourir les composants' : 'Browse components'
      }}</BaseButton>
    </template>
  </PageIntro>
</template>
