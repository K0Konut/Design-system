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
