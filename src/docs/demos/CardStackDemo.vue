<script setup lang="ts">
import CardStack from '../../components/animations/CardStack.vue'
import PosterCard from '../../components/ui/PosterCard.vue'
import type { Lang } from '../fiche'
import { STEPS } from '../samples'

defineProps<{ nextLabel?: string; lang: Lang }>()
const TINTS = ['lime', 'rose', 'creme'] as const
</script>

<template>
  <CardStack v-slot="{ item, index }" :items="STEPS[lang]" :next-label="nextLabel">
    <PosterCard :fond="TINTS[index % TINTS.length]" :lift="false">
      <p class="display">{{ item.title }}</p>
      <p>{{ item.text }}</p>
    </PosterCard>
  </CardStack>
</template>

<style scoped>
.display {
  min-height: 6rem;
  font-size: var(--text-h2);
}
p:last-child {
  margin: 0;
}
</style>
