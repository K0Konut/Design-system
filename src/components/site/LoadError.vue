<script setup lang="ts">
import { useSite } from '../../composables/useSite'
import BaseButton from '../ui/BaseButton.vue'

// Un fichier source qui ne se charge pas : hors ligne, ou site remis en ligne depuis l'ouverture de la page
const { t } = useSite()
const reload = () => location.reload()
</script>

<template>
  <div class="error" role="alert">
    <p>{{ t('loadFailed') }}</p>
    <BaseButton compact @click="reload">{{ t('reload') }}</BaseButton>
  </div>
</template>

<style scoped>
.error {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3) var(--space-5);
}
p {
  margin: 0;
}
</style>
