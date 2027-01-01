<script setup lang="ts">
import { computed } from 'vue'
import { useCopy } from '../../composables/useCopy'
import { useSite } from '../../composables/useSite'
import { highlight } from '../../docs/highlight'
import BaseButton from '../ui/BaseButton.vue'

/* Bloc de code coloré et copiable ; un long fichier défile dans son cadre. */
const props = defineProps<{ code: string; label: string }>()
const { t } = useSite()
const { status, copy } = useCopy()
const tokens = computed(() => highlight(props.code))
</script>

<template>
  <figure>
    <figcaption>
      <span>{{ label }}</span>
      <BaseButton compact @click="copy(code)">
        {{ t(status === 'copied' ? 'copied' : 'copy') }}<span class="sr-only"> {{ label }}</span>
      </BaseButton>
    </figcaption>
    <p role="status" :class="status === 'failed' ? 'failed' : 'sr-only'">
      {{ status === 'failed' ? t('copyFailed') : status === 'copied' ? t('copied') : '' }}
    </p>
    <!-- Focusable : au clavier, il faut pouvoir faire défiler le code -->
    <!-- prettier-ignore -->
    <pre tabindex="0" :aria-label="label"><code><span v-for="(token, i) in tokens" :key="i" :class="token.kind">{{ token.text }}</span></code></pre>
  </figure>
</template>

<style scoped>
figure {
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--color-surface);
}
figcaption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-2) var(--space-3) var(--space-2) var(--space-5);
  border-bottom: var(--border-thin) solid var(--color-border);
  font-size: var(--text-sm);
  font-weight: var(--weight-bold);
}
figcaption > span {
  overflow-wrap: anywhere;
}
.failed {
  margin: 0;
  padding: var(--space-3) var(--space-5);
  color: var(--color-detail);
  font-size: var(--text-sm);
}
pre {
  max-height: 32rem;
  margin: 0;
  padding: var(--space-5);
  overflow: auto;
  font: var(--text-sm) / var(--leading-body) var(--font-mono);
  color: var(--code-text);
  tab-size: 2;
}
pre:focus-visible {
  outline-offset: calc(-1 * var(--focus-width));
}
code {
  font: inherit;
}
.keyword {
  color: var(--code-keyword);
}
.string {
  color: var(--code-string);
}
.tag {
  color: var(--code-tag);
}
.comment {
  color: var(--code-comment);
}
</style>
