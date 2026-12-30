import type { Component } from 'vue'
import { FAMILIES, type Fiche, type Lang, type Values } from './fiche'

/* Le catalogue : toutes les fiches trouvées à côté des composants, dans l'ordre du site. Ajouter un composant,
   c'est ajouter son fichier et sa fiche ; rien n'est à déclarer ici. */

export interface Entry extends Fiche {
  slug: string
  /** Fichier du composant, depuis src/ */
  file: string
}

const fiches = import.meta.glob<Fiche>(['../components/**/*.doc.ts', '../directives/*.doc.ts'], {
  eager: true,
  import: 'default',
})
const components = import.meta.glob<{ default: Component }>([
  '../components/**/*.vue',
  '!../components/site/**',
])

/** « LetterReveal » → « letter-reveal » */
export const slugOf = (name: string) => name.replace(/\B[A-Z]/g, '-$&').toLowerCase()

export const ENTRIES: Entry[] = Object.entries(fiches)
  .map(([path, fiche]) => ({
    ...fiche,
    slug: slugOf(fiche.name),
    file: path.replace('../', '').replace('.doc.ts', path.includes('/directives/') ? '.ts' : '.vue'),
  }))
  .sort(
    (a, b) => FAMILIES.indexOf(a.family) - FAMILIES.indexOf(b.family) || a.order - b.order,
  )

export const GROUPS = FAMILIES.map((family) => ({
  family,
  entries: ENTRIES.filter((e) => e.family === family),
}))

export const findEntry = (slug: unknown) => ENTRIES.find((e) => e.slug === slug)

/** Ce que montre l'aperçu : la démo de la fiche, ou le composant lui-même */
export function loadDemo(entry: Entry): Promise<{ default: Component }> {
  const load = entry.demo ?? components[`../${entry.file}`]
  if (!load) throw new Error(`Ni démo ni composant pour ${entry.name}`)
  return load()
}

export function initialValues(entry: Fiche, lang: Lang): Values {
  return Object.fromEntries(
    entry.controls.map((c) => [
      c.key,
      typeof c.initial === 'object' ? c.initial[lang] : c.initial,
    ]),
  )
}

/** Options passées au composant : sans le slot, ni le choix « aucune » d'une liste, ni un texte facultatif vidé */
export function propsOf(entry: Fiche, values: Values, lang: Lang): Record<string, unknown> {
  const required = new Set(entry.props.filter((p) => p.required).map((p) => p.name))
  return Object.fromEntries(
    Object.entries(entry.bind?.(values, lang) ?? values).filter(
      ([key, value]) => key !== 'slot' && value !== undefined && (value !== '' || required.has(key)),
    ),
  )
}
