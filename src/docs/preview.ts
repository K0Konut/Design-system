import type { Fond } from '../components/fonds/fonds'
import type { Values } from './fiche'

/** Messages entre la page d'un composant et son aperçu (iframe de la même origine) */
export type PreviewMessage =
  | { type: 'values'; values: Values; fond: Fond }
  | { type: 'replay' }
  | { type: 'ready' }
  | { type: 'height'; height: number }
