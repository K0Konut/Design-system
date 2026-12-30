<script setup lang="ts">
import { ref } from 'vue'
import BaseTabs from '../../components/ui/BaseTabs.vue'
import { TABS } from '../samples'
import type { Lang } from '../fiche'

defineProps<{ label: string; lang: Lang }>()
const current = ref('plan')
</script>

<template>
  <BaseTabs v-model="current" :label="label" :tabs="TABS[lang]">
    <template v-for="tab in TABS[lang]" :key="tab.id" #[tab.id]>
      <p>{{ tab.text }}</p>
    </template>
  </BaseTabs>
</template>

<style scoped>
p {
  margin: 0;
  max-width: var(--measure);
}
</style>
