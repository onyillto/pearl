// Runs after the normal build. Writes each page as finished HTML, plus robots.txt and sitemap.xml,
// so search engines and link previews can read the site without running it.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const server = path.resolve('node_modules/.pearl-server')
const { paths, render, site } = await import(pathToFileURL(path.join(server, 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replace(html, pattern, text) {
  if (!pattern.test(html)) throw new Error(`index.html no longer contains ${pattern}`)
  return html.replace(pattern, () => text)
}

function write(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, text)
}

function fill({ html, head }, appPath) {
  const extra = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:title" content="${escape(head.title)}" />`,
    `<meta property="og:description" content="${escape(head.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    head.url && `<link rel="canonical" href="${escape(head.url)}" />`,
    head.url && `<meta property="og:url" content="${escape(head.url)}" />`,
    head.url && `<meta property="og:image" content="${escape(head.image)}" />`,
    site.googleVerification && `<meta name="google-site-verification" content="${escape(site.googleVerification)}" />`,
    head.data?.length &&
      `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': head.data }).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean)

  let page = replace(template, /<title>.*?<\/title>/, `<title>${escape(head.title)}</title>\n    ${extra.join('\n    ')}`)
  page = replace(page, /<meta name="description"[^>]*>/, `<meta name="description" content="${escape(head.description)}" />`)
  page = replace(page, /<meta name="robots"[^>]*>/, `<meta name="robots" content="${head.robots}" />`)
  return replace(page, /<div id="app"><\/div>/, `<div id="app" data-path="${escape(appPath)}">${html}</div>`)
}

const listed = []
for (const route of paths()) {
  const page = await render(route)
  write(path.join(dist, route, 'index.html'), fill(page, route))
  if (page.head.url && page.head.robots !== 'noindex') listed.push(page.head.url)
}
write(path.join(dist, '404.html'), fill(await render('/page-not-found'), 'not-found'))

write(path.join(dist, 'robots.txt'), ['User-agent: *', 'Allow: /', site.url && `\nSitemap: ${site.url}/sitemap.xml`].filter(Boolean).join('\n') + '\n')
if (site.url) {
  const entries = listed.map((url) => `  <url><loc>${escape(url)}</loc></url>`).join('\n')
  write(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`)
}
fs.rmSync(server, { recursive: true })
console.log(`Wrote ${paths().length} pages as HTML.`)
if (!site.url) console.warn('No sitemap yet: add the live address as `url` in src/data/site.js, then build again.')
