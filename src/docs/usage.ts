import { ENTRIES, propsOf } from './catalogue'
import type { Fiche, Lang, Values } from './fiche'

/* Onglet Code, « Utilisation » : un fichier .vue complet qui donne ce que montre l'aperçu. */

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
export const attrValue = (value: unknown) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;')
/** Texte dans un gabarit : ni balise, ni « {{ » évalué par Vue */
export const escapeText = (value: unknown) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\{\{/g, '&#123;&#123;')

/** Valeur en littéral TypeScript, dans le style du projet (apostrophes, clés nues) */
export function literal(value: unknown, indent = ''): string {
  const inner = `${indent}  `
  if (typeof value === 'string')
    return `'${value
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\n/g, '\\n')
      // Une balise fermante, même dans une chaîne, terminerait le bloc script
      .replace(/<\/script/gi, '<\\/script')}'`
  if (Array.isArray(value))
    return `[\n${value.map((v) => `${inner}${literal(v, inner)},\n`).join('')}${indent}]`
  if (value && typeof value === 'object')
    return `{ ${Object.entries(value)
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => `${k}: ${literal(v, inner)}`)
      .join(', ')} }`
  return String(value)
}

/** Le gabarit et ses constantes, déduits des options qui changent la valeur par défaut */
function deduce(entry: Fiche, values: Values, lang: Lang) {
  const bound = propsOf(entry, values, lang)
  const script: string[] = []
  const attrs = entry.props.flatMap(({ name, default: fallback = 'false' }) => {
    const value = bound[name]
    if (name === 'modelValue') {
      script.push(`const value = ref(${literal(value)})`)
      return ['v-model="value"']
    }
    if (value === undefined || String(value) === fallback) return []
    if (value === true) return [kebab(name)]
    if (typeof value === 'string') return [`${kebab(name)}="${attrValue(value)}"`]
    if (typeof value !== 'object') return [`:${kebab(name)}="${value}"`]
    script.push(`const ${name} = ${literal(value)}`)
    return [`:${kebab(name)}="${name}"`]
  })
  const line = `<${entry.name}${attrs.map((a) => ` ${a}`).join('')}`
  // Une option par ligne quand l'appel devient long, comme le ferait Prettier
  const open =
    line.length > 80 ? `<${entry.name}\n${attrs.map((a) => `  ${a}\n`).join('')}` : line
  const end = open === line ? ' />' : '/>'
  const inner = values.slot ? escapeText(values.slot) : entry.inner?.(lang).replace(/^/gm, '  ')
  return {
    template: inner
      ? values.slot
        ? `${open}>${inner}</${entry.name}>`
        : `${open}>\n${inner}\n</${entry.name}>`
      : `${open}${end}`,
    script: `${'modelValue' in bound ? "import { ref } from 'vue'\n\n" : ''}${script.join('\n\n')}`,
  }
}

export function usageCode(entry: Fiche, values: Values, lang: Lang): string {
  const { template, script, style } = {
    style: '',
    ...(entry.code?.(values, lang) ?? deduce(entry, values, lang)),
  }
  const imports = ENTRIES.filter((e) => new RegExp(`<${e.name}\\b`).test(template)).map(
    (e) => `import ${e.name} from './${e.file}'`,
  )
  const head = [imports.join('\n'), script]
    .filter(Boolean)
    .join(script?.startsWith('import') ? '\n' : '\n\n')
  const body = template.replace(/^(?=.)/gm, '  ')
  return `${head ? `<script setup lang="ts">\n${head}\n</script>\n\n` : ''}<template>\n${body}\n</template>\n${style ? `\n<style scoped>\n${style}\n</style>\n` : ''}`
}
