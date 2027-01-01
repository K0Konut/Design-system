/* Le code source montré par le site, et ce qu'un composant demande avec lui. Tout est lu dans les fichiers
   eux-mêmes : la liste des dépendances ne peut pas se périmer. */

const raw = import.meta.glob<string>(
  [
    '../{components,composables,directives}/**/*.{vue,ts}',
    '../styles/{tokens,base}.css',
    '!../**/*.doc.ts',
    '!../components/site/**',
  ],
  { query: '?raw', import: 'default' },
)

/** Contenu d'un fichier, désigné depuis src/ */
export function source(file: string): Promise<string> {
  const load = raw[`../${file}`]
  if (!load) throw new Error(`Source introuvable : ${file}`)
  return load()
}

export interface Library {
  name: string
  /** Seuls ses types sont utilisés : le composant marche sans elle */
  typesOnly: boolean
}

/** Les imports d'un fichier : chemins depuis src/, et bibliothèques */
export function parseImports(file: string, code: string) {
  const files = new Set<string>()
  const libraries: Library[] = []
  for (const [, type, from, lazy] of code.matchAll(
    /^import (type )?[^'"]*?from ['"]([^'"]+)['"]|import\(['"]([^'"]+)['"]\)/gm,
  )) {
    const target = from ?? lazy ?? ''
    if (!target.startsWith('.')) {
      const name = target.split('/')[0]!
      if (name !== 'vue') libraries.push({ name, typesOnly: !!type })
      continue
    }
    const path = new URL(target, `file:///${file}`).pathname.slice(1)
    files.add(/\.(vue|ts)$/.test(path) ? path : `${path}.ts`)
  }
  // La directive est enregistrée dans l'application : le composant ne l'importe pas
  if (/<[^>]*\sv-reveal\b/.test(code)) files.add('directives/reveal.ts')
  return { files: [...files], libraries }
}

/** Tous les fichiers à copier avec `file` (lui exclu) et les bibliothèques à installer */
export async function dependencies(file: string) {
  const seen = new Set([file])
  const libraries = new Map<string, Library>()
  // Le Set grandit pendant le parcours : chaque fichier trouvé est lu à son tour
  for (const current of seen) {
    const found = parseImports(current, await source(current))
    for (const f of found.files) seen.add(f)
    for (const lib of found.libraries)
      if (!lib.typesOnly || !libraries.has(lib.name)) libraries.set(lib.name, lib)
  }
  seen.delete(file)
  return { files: [...seen], libraries: [...libraries.values()] }
}

/** Ce que montre la page d'un composant : son code, et ce qu'il demande avec lui */
export async function sourcesOf(file: string) {
  const [code, needs] = await Promise.all([source(file), dependencies(file)])
  return { code, needs }
}
export type Sources = Awaited<ReturnType<typeof sourcesOf>>
