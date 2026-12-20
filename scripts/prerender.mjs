// Runs after the client and SSR builds. Renders every route to static HTML so
// crawlers and link previews get the real content, title, description,
// canonical and JSON-LD without running JS. Also writes 404.html (served with a
// real 404 status by Vercel and Netlify), sitemap.xml and robots.txt.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'

const dist = new URL('../dist/', import.meta.url)
const ssrDir = new URL('../dist-ssr/', import.meta.url)
const { render, pages, jsonLd, notFound, siteUrl, absUrl } = await import(
  new URL('entry-server.js', ssrDir).href
)

const template = readFileSync(new URL('index.html', dist), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(path, meta, { noindex = false, ld = null, renderPath = path } = {}) {
  const url = absUrl(path)
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(meta.description)}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(meta.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(meta.description)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${esc(meta.title)}"`)
    .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${esc(meta.description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replaceAll('https://www.sookhvastu.com', siteUrl)
    .replace('<div id="root"></div>', `<div id="root">${render(renderPath)}</div>`)
  if (noindex) {
    html = html
      .replace(/(<meta name="robots" content=")[^"]*"/, '$1noindex, follow"')
      .replace(/\s*<link rel="canonical"[^>]*>/, '')
  }
  if (ld) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\u003c')
    html = html.replace('</head>', `<script type="application/ld+json" id="ld-json">${json}</script></head>`)
  }
  return html
}

// /about → dist/about.html, served at /about by Vercel cleanUrls and Netlify
// pretty URLs, so each URL has exactly one canonical form.
for (const [path, meta] of Object.entries(pages)) {
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  writeFileSync(new URL(file, dist), page(path, meta, { noindex: meta.noindex, ld: jsonLd[path] }))
}
writeFileSync(
  new URL('404.html', dist),
  page('/404', notFound, { noindex: true, renderPath: '/__not-found__' }),
)

const today = new Date().toISOString().slice(0, 10)
const indexable = Object.entries(pages).filter(([, m]) => !m.noindex)
writeFileSync(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map(
      ([p]) =>
        `  <url><loc>${absUrl(p)}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : '0.8'}</priority></url>`,
    )
    .join('\n')}\n</urlset>\n`,
)
writeFileSync(
  new URL('robots.txt', dist),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
)

rmSync(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${Object.keys(pages).length} pages + 404.html, sitemap.xml, robots.txt for ${siteUrl}`)
