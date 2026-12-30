/* Écrit chaque page en HTML dans dist/ (docs/07-architecture-technique.md § 3), après les deux builds de Vite :
   celui du navigateur (dist/) et celui du serveur (node_modules/.tmp/ssr/). */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

type Server = typeof import('../src/entry-server.ts')
const { DEMOS, NOT_FOUND, PAGES, render, SITE } = (await import(
  new URL('../node_modules/.tmp/ssr/entry-server.js', import.meta.url).href
)) as Server

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')
const assets: Record<string, string[]> = JSON.parse(
  await readFile(new URL('.vite/ssr-manifest.json', dist), 'utf8'),
)

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
/** Remplace un repère du gabarit ; son absence est une erreur, pas une page incomplète */
function swap(html: string, mark: string | RegExp, text: string) {
  if (typeof mark === 'string' ? !html.includes(mark) : !mark.test(html))
    throw new Error(`Repère absent de index.html : ${mark}`)
  return html.replace(mark, () => text)
}
async function write(path: string, content: string) {
  const file = new URL(path.replace(/^\//, ''), dist)
  await mkdir(dirname(file.pathname), { recursive: true })
  await writeFile(file, content)
}
const NOINDEX = '<meta name="robots" content="noindex" />'

async function page(path: string) {
  const { html, head, modules } = await render(path).catch((error: unknown) => {
    throw new Error(`Pré-rendu impossible : ${path}`, { cause: error })
  })
  const files = [...new Set(modules.flatMap((id) => assets[id] ?? []))]
  const tags = files
    .filter((file) => file.endsWith('.css') && !template.includes(file))
    .map((file) => `<link rel="stylesheet" crossorigin href="${file}">`)
  if (head.versions) {
    const og = {
      site_name: 'KokoDesign',
      type: 'website',
      title: head.title,
      description: head.description,
      url: SITE.url + path,
      image: `${SITE.url}/og.png`,
      locale: head.lang === 'fr' ? 'fr_FR' : 'en_US',
    }
    const other = head.versions.find((v) => v.lang === 'en')!
    tags.push(
      `<link rel="canonical" href="${SITE.url}${path}" />`,
      ...[...head.versions, { lang: 'x-default', path: other.path }].map(
        (v) => `<link rel="alternate" hreflang="${v.lang}" href="${SITE.url}${v.path}" />`,
      ),
      ...Object.entries(og).map(
        ([key, value]) => `<meta property="og:${key}" content="${escape(value)}" />`,
      ),
      '<meta name="twitter:card" content="summary_large_image" />',
    )
  } else tags.push(NOINDEX)

  let out = swap(template, '<html lang="fr">', `<html lang="${head.lang}">`)
  out = swap(out, /<title>.*?<\/title>/, `<title>${escape(head.title)}</title>`)
  out = swap(
    out,
    /<meta\s+name="description"[^>]*>/,
    `<meta name="description" content="${escape(head.description)}" />`,
  )
  out = swap(out, '</head>', `${tags.join('\n    ')}\n  </head>`)
  out = swap(out, /<noscript>[\s\S]*?<\/noscript>/, '')
  out = swap(out, '<div id="app"></div>', `<div id="app">${html}</div>`)
  await write(`${path}/index.html`, out)
}

for (const path of [...PAGES, ...NOT_FOUND]) await page(path)
const shell = swap(template, '</head>', `${NOINDEX}\n  </head>`)
for (const path of DEMOS) await write(`${path}/index.html`, shell)

await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((path) => `  <url><loc>${SITE.url}${path}</loc></url>`).join('\n')}
</urlset>
`,
)
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`)
await rm(new URL('.vite', dist), { recursive: true })
console.log(`${PAGES.length} pages pré-rendues, ${DEMOS.length} démos`)
