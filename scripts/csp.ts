/* Écrit la configuration Nginx avec l'empreinte du script en ligne du <head> dans la CSP. */
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'

const read = (path: string) => readFile(new URL(path, import.meta.url), 'utf8')
const scripts = [...(await read('../dist/index.html')).matchAll(/<script>([\s\S]*?)<\/script>/g)]
if (!scripts.length) throw new Error('Aucun script en ligne dans dist/index.html')
const hashes = scripts.map(
  ([, code]) => `'sha256-${createHash('sha256').update(code!).digest('base64')}'`,
)
process.stdout.write(
  (await read('../docker/nginx.conf')).replace('__SCRIPT_HASHES__', hashes.join(' ')),
)
