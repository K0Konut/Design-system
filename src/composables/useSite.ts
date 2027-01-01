import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { Localized } from '../docs/fiche'
import { UI, type UiKey } from '../docs/ui'
import { langOf, type PageName, pathTo } from '../router/pages'

/** Langue de la page en cours, textes et adresses du site dans cette langue */
export function useSite() {
  const route = useRoute()
  const lang = computed(() => langOf(route.path))
  return {
    lang,
    t: (key: UiKey) => UI[key][lang.value],
    tr: (text: Localized) => text[lang.value],
    to: (page: PageName, slug?: string) => pathTo(page, lang.value, slug),
  }
}
