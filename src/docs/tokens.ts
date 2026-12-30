import css from '../styles/tokens.css?raw'

/* Les tokens, lus dans tokens.css : la page Design system ne peut pas s'en écarter. */

/** Valeurs déclarées dans le premier :root (hors surcharges de mouvement réduit) */
export const TOKENS = Object.fromEntries(
  [...(css.split('@media')[0] ?? '').matchAll(/--([\w-]+):\s*([^;]+);/g)].map(
    ([, name, value]) => [name!, value!.replace(/\s+/g, ' ')],
  ),
)
export const tokensBy = (pattern: RegExp) =>
  Object.keys(TOKENS)
    .filter((name) => pattern.test(name))
    .map((name) => ({ name, value: TOKENS[name]! }))

const luminance = (color: string) => {
  const [r = 0, g = 0, b = 0] = (color.match(/[\d.]+/g) ?? []).map((n) => {
    const c = Number(n) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
/** Contraste WCAG entre deux couleurs « rgb(r, g, b) » */
export function contrast(a: string, b: string) {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
