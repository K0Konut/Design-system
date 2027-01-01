import type { Entry } from './catalogue'
import { dependencies, source } from './sources'
import { SITE } from './ui'

/* Installation par commande (docs/07-architecture-technique.md § 4) : un fichier /r/<slug>.json par brique, au
   format de shadcn-vue. L'outil ignore les fichiers identiques et demande avant d'en écraser un. */

export const installCommand = (slug: string) =>
  `npx shadcn-vue@latest add ${SITE.url}/r/${slug}.json`

export async function registryItem(entry: Entry) {
  const needs = await dependencies(entry.file)
  const files = ['styles/tokens.css', 'styles/base.css', entry.file, ...needs.files]
  return {
    $schema: 'https://shadcn-vue.com/schema/registry-item.json',
    name: entry.slug,
    // « item » et « file » : ni Tailwind ni components.json à avoir dans le projet
    type: 'registry:item',
    title: entry.name,
    description: entry.usage.en,
    dependencies: needs.libraries.filter((lib) => !lib.typesOnly).map((lib) => lib.name),
    files: await Promise.all(
      files.map(async (file) => ({
        path: `src/${file}`,
        target: `~/src/${file}`,
        type: 'registry:file',
        content: await source(file),
      })),
    ),
    docs: `Première brique ? ${SITE.url}/fr/utiliser\nFirst brick? ${SITE.url}/en/usage`,
  }
}
