/* Montrer un composant avec ou sans animations, quel que soit le réglage du système (dans l'aperçu seulement) :
   dans chaque condition @media, « prefers-reduced-motion » devient toujours vraie ou toujours fausse, et
   matchMedia suit la même règle. */

const TRUE = '(min-width: 0px)'
const FALSE = '(max-width: -1px)'
const QUERY = /\(\s*prefers-reduced-motion:\s*(reduce|no-preference)\s*\)/g

export const forceQuery = (query: string, reduced: boolean) =>
  query.replace(QUERY, (_, value) => ((value === 'reduce') === reduced ? TRUE : FALSE))

/** À appeler avant de créer le composant : il lit la préférence à sa création */
export function forceMatchMedia(reduced: boolean) {
  const native = window.matchMedia.bind(window)
  window.matchMedia = (query) => native(forceQuery(query, reduced))
}

function forceRules(rules: CSSRuleList, reduced: boolean) {
  for (const rule of rules) {
    if (!(rule instanceof CSSMediaRule)) continue
    const media = forceQuery(rule.media.mediaText, reduced)
    if (media !== rule.media.mediaText) rule.media.mediaText = media
    forceRules(rule.cssRules, reduced)
  }
}

/** À appeler une fois les styles du composant chargés */
export function forceStyles(reduced: boolean) {
  for (const sheet of document.styleSheets) {
    try {
      forceRules(sheet.cssRules, reduced)
    } catch {
      // Feuille d'une autre origine (extension du navigateur) : illisible, rien à faire
    }
  }
}
