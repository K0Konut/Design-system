<script setup lang="ts">
import WordRotate from '../../components/textes/WordRotate.vue'
import type { Lang } from '../fiche'

defineProps<{ words: string[]; hold?: number; rounds?: number; lang: Lang }>()
</script>

<template>
  <p>
    {{ lang === 'fr' ? 'Des briques' : 'Bricks that are' }}
    <WordRotate :words="words" :hold="hold" :rounds="rounds" />
  </p>
</template>

<style scoped>
p {
  margin: 0;
}
</style>
