/* Sert dist/ comme docker/nginx.conf : mêmes adresses, 404 et CSP. `vite preview` renverrait l'accueil pour toute
   adresse sans « / » final. shortcut: seules ces règles sont imitées ; les autres en-têtes se testent sur l'image. */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../dist', import.meta.url))
const port = Number(process.env.PORT ?? 4173)
const conf = execFileSync(process.execPath, [fileURLToPath(new URL('csp.ts', import.meta.url))], {
  encoding: 'utf8',
})
const csp = /Content-Security-Policy "([^"]+)"/.exec(conf)![1]!
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'text/xml',
  '.txt': 'text/plain; charset=utf-8',
}
const isFile = (path: string) => existsSync(path) && statSync(path).isFile()

createServer((request, response) => {
  // URL résout les « .. » : le chemin reste sous dist/
  const { pathname } = new URL(request.url!, 'http://localhost')
  const headers = { 'Content-Security-Policy': csp }
  if (pathname === '/') {
    const lang = /^fr/i.test(request.headers['accept-language'] ?? '') ? 'fr' : 'en'
    return response.writeHead(302, { ...headers, Location: `/${lang}` }).end()
  }
  const found = [join(root, pathname), join(root, pathname, 'index.html')].find(isFile)
  const file = found ?? join(root, pathname.startsWith('/en/') ? 'en' : 'fr', '404/index.html')
  response
    .writeHead(found ? 200 : 404, { ...headers, 'Content-Type': TYPES[extname(file)] })
    .end(readFileSync(file))
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`))
