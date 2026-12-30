/** Ce que partagent les champs : leur nom, une aide, une erreur */
export interface FieldProps {
  label: string
  hint?: string
  error?: string
}

export interface FieldOption {
  value: string
  label: string
}

/** Attributs qu'un champ fusionne avec les siens, au lieu de les poser tels quels */
export interface FieldAttrs {
  id?: string
  'aria-describedby'?: string
}
