// Lancé automatiquement après "ng build".
// 1. /contact/index.html devient /contact.html : l'adresse reste /contact, sans redirection.
// 2. index.csr.html, une copie vide de l'accueil créée par Angular, est supprimée.
// 3. Le sitemap est créé à partir des pages réellement générées, sauf celles en noindex.
import { readFileSync, readdirSync, renameSync, rmSync, rmdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const DIST = 'dist/leoss-site/browser';

const pages = readdirSync(DIST, { recursive: true })
  .map((f) => join(DIST, f))
  .filter((f) => f.endsWith('index.html') && dirname(f) !== DIST && dirname(f) !== join(DIST, 'admin'))
  .sort((a, b) => b.length - a.length);

for (const page of pages) {
  const dossier = dirname(page);
  renameSync(page, `${dossier}.html`);
  if (readdirSync(dossier).length === 0) rmdirSync(dossier);
}

rmSync(join(DIST, 'index.csr.html'), { force: true });

const urls = [];
for (const f of readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join(DIST, f), 'utf8');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical) continue; // page en noindex
  const date = html.match(/<meta property="article:modified_time" content="([^"]+)"/)?.[1];
  urls.push(`  <url><loc>${canonical}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`);
}

if (!urls.length) throw new Error('Aucune page pré-rendue trouvée : sitemap non créé.');

writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.sort().join('\n')}
</urlset>
`
);
console.log(`Sitemap : ${urls.length} page(s).`);
