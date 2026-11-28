import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { htmlFile, routes, siteOrigin } from '../src/routes.js'

const output = new URL('../dist/', import.meta.url)
const server = await createServer({
  root: fileURLToPath(new URL('../', import.meta.url)),
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null, ws: false, hmr: false },
})

try {
  const { renderPage } = await server.ssrLoadModule('/src/render.jsx')
  const placeholder = '<div id="root"></div>'

  for (const route of routes) {
    const target = new URL(htmlFile(route), output)
    const html = await readFile(target, 'utf8')
    if (!html.includes(placeholder)) throw new Error(`React root fehlt in ${target.pathname}`)
    await writeFile(target, html.replace(placeholder, () => `<div id="root">${renderPage(route)}</div>`))
  }
} finally {
  await server.close()
}

const urls = routes
  .filter((route) => !route.noindex)
  .map(({ path }) => `  <url><loc>${siteOrigin}${path}</loc></url>`)
  .join('\n')

await Promise.all([
  writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`),
  writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`),
])

console.log(`${routes.length} Seiten als HTML vorgerendert. Sitemap und robots.txt erstellt.`)
