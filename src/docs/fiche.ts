import type { Component } from 'vue'
import type { Fond } from '../components/fonds/fonds'

/* Format d'une fiche de documentation (docs/05-design-system.md § Fiches). La fiche d'un composant vit à côté
   de lui (« LetterReveal.doc.ts ») ; le site en tire sa page, sa place dans la navigation et ses routes.
   Les fichiers à copier et les bibliothèques n'y figurent pas : ils sont lus dans le code (sources.ts). */

export type Lang = 'fr' | 'en'
export type Localized = Record<Lang, string>
export const l = (fr: string, en: string): Localized => ({ fr, en })

export const FAMILIES = ['fonds', 'textes', 'animations', 'composants', 'formulaires', 'mise-en-page'] as const
export type Family = (typeof FAMILIES)[number]

export type Values = Record<string, string | number | boolean>

/** Un réglage de « Personnaliser » ; la clé est une option du composant, ou « slot » (slot par défaut) */
export type Control = { key: string; label: Localized } & (
  | { type: 'text'; initial: string | Localized }
  | { type: 'number'; initial: number; min: number; max: number; step?: number }
  | { type: 'boolean'; initial: boolean }
  /** Une option vide (« ») veut dire « aucune » */
  | { type: 'select'; initial: string; options: readonly string[] }
)

export interface PropDoc {
  name: string
  type: string
  required?: boolean
  default?: string
  description: Localized
}
export interface NamedDoc {
  /** « default » pour le slot par défaut */
  name: string
  description: Localized
}

export interface Fiche {
  name: string
  family: Family
  /** Rang dans la famille */
  order: number
  /** Phrase d'usage : ce que fait le composant, en moins de 15 mots */
  usage: Localized
  /** Fond de l'aperçu à l'ouverture */
  fond: Fond
  props: PropDoc[]
  slots?: NamedDoc[]
  events?: NamedDoc[]
  controls: Control[]
  /** Clavier et lecteurs d'écran */
  a11y: Localized
  /** Comportement en animations réduites */
  reduced: Localized
  /** Quand ne pas l'utiliser */
  limits: Localized

  /** Démo, quand le composant ne se montre pas seul ; elle reçoit les options et `lang` */
  demo?: () => Promise<{ default: Component }>
  /** Style du cadre de la démo */
  frame?: string
  /** Aperçu à la hauteur d'un écran : le composant dépend du défilement ou de la hauteur de l'écran */
  screen?: boolean
  /** La démo touche les bords de l'aperçu (sections pleine largeur, fonds) */
  bleed?: boolean
  /** Mise en page propre au bureau (dès 1024 px) : l'aperçu garde cette largeur, un peu réduite */
  wide?: boolean
  /** Changer un réglage rejoue l'animation d'entrée */
  replay?: boolean
  /** Dessiné en WebGL : l'aperçu prévient si le navigateur ne le gère pas */
  webgl?: boolean
  /** Réglages → options du composant (par défaut : les mêmes clés) */
  bind?: (values: Values, lang: Lang) => Record<string, unknown>
  /** Gabarit placé dans le composant, dans le code d'appel (quand la démo remplit son slot) */
  inner?: (lang: Lang) => string
  /** Code d'appel écrit à la main, quand il ne se déduit pas des options */
  code?: (values: Values, lang: Lang) => { template: string; script?: string; style?: string }
}
