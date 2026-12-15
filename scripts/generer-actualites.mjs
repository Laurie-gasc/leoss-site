// Transforme les fichiers contenu/actualites/*.md en articles pour le site.
// Lancé automatiquement avant chaque build. Voir contenu/actualites/LISEZ-MOI.txt.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { marked } from 'marked';
import { parse } from 'yaml';
import '../public/admin/typographie.js';

const DOSSIER = 'contenu/actualites';
const SORTIE = 'src/app/pages/actualites/articles.generes.ts';
const SORTIE_NOMBRE = 'src/app/pages/actualites/nombre.generes.ts'; // séparé pour que le menu ne charge pas les articles
const OBLIGATOIRES = ['titre', 'description', 'date', 'image', 'alt'];
const erreurs = [];

// Les brouillons sont visibles sur les aperçus Netlify et en local (npm start), jamais sur le site en ligne.
const AVEC_BROUILLONS = process.argv.includes('--brouillons') || process.env.CONTEXT === 'deploy-preview';

// Bloc d'appel à l'action placé dans le texte.
// Les textes par défaut sont aussi dans public/admin/personnalisation.js : changer les deux.
const cta = (
  titre = 'Votre toiture est-elle adaptée au solaire ?',
  texte = 'LEOSS étudie votre projet gratuitement, en Haute-Garonne, dans le Tarn et le Tarn-et-Garonne.'
) => `<aside class="article-encart">
<p class="article-encart__titre">${titre}</p>
<p>${texte}</p>
<p class="article-encart__liens"><a class="article-encart__bouton" href="/contact">Demander un devis</a> <a href="tel:+33675130444">06 75 13 04 44</a></p>
</aside>
`;

// [CTA] ou [CTA: Titre | Texte] seul sur une ligne fixe la position du bloc.
// Sans aucun bloc, il est placé avant l'intertitre du milieu.
function ajouterCta(html) {
  const motif = /<p>\[CTA(?:: ?(.*?) \| (.*?))?\]<\/p>\n?/g;
  if (motif.test(html)) return html.replace(motif, (_, titre, texte) => cta(titre, texte));
  const intertitres = [...html.matchAll(/<h2>/g)].map((m) => m.index);
  if (intertitres.length < 2) return html;
  const i = intertitres[Math.floor(intertitres.length / 2)];
  return html.slice(0, i) + cta() + html.slice(i);
}

// Espaces insécables avant ? ! : ; et les unités, pour ne jamais les laisser seuls en début de ligne.
const { texte: insecables, html: insecablesHtml } = globalThis.typographie;
const echapper = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

marked.use({
  renderer: {
    // Le titre de la page est déjà le H1 : un "# Titre" dans le texte devient un H2.
    heading({ tokens, depth }) {
      const niveau = Math.max(2, depth);
      return `<h${niveau}>${this.parser.parseInline(tokens)}</h${niveau}>\n`;
    },
    image({ href, text }) {
      return `<img src="${echapper(href)}" alt="${echapper(text)}" loading="lazy">`;
    }
  }
});

// L'éditeur écrit du YAML strict. Un en-tête écrit à la main avec un titre du type
// "Batterie virtuelle : comment ça marche ?" n'en est pas : il est alors lu ligne par ligne.
function lireEntete(texte) {
  let infos;
  try {
    infos = parse(texte);
  } catch {
    infos = {};
    for (const ligne of texte.split('\n')) {
      const i = ligne.indexOf(':');
      if (i > 0) infos[ligne.slice(0, i).trim()] = ligne.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
    }
  }
  return Object.fromEntries(Object.entries(infos ?? {}).map(([cle, v]) => [cle, v == null ? '' : String(v).trim()]));
}

const articles = [];
for (const fichier of readdirSync(DOSSIER).sort()) {
  if (!fichier.endsWith('.md') || fichier.startsWith('_')) continue;

  const slug = fichier.slice(0, -3);
  const signaler = (message) => erreurs.push(`${fichier} : ${message}`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    signaler('le nom du fichier ne doit contenir que des minuscules sans accent, des chiffres et des tirets');
  }

  const texte = readFileSync(`${DOSSIER}/${fichier}`, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const morceaux = texte.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!morceaux) {
    signaler("il manque l'en-tête entre deux lignes ---");
    continue;
  }

  const infos = lireEntete(morceaux[1]);
  const brouillon = ['oui', 'true'].includes(infos.brouillon);
  if (brouillon && !AVEC_BROUILLONS) {
    console.log(`Brouillon ignoré : ${fichier}`);
    continue;
  }

  for (const champ of OBLIGATOIRES) if (!infos[champ]) signaler(`la ligne "${champ}:" est absente ou vide`);
  for (const champ of ['date', 'maj']) {
    const valeur = infos[champ];
    if (valeur && (!/^\d{4}-\d{2}-\d{2}$/.test(valeur) || Number.isNaN(Date.parse(valeur)))) {
      signaler(`"${champ}" doit être au format AAAA-MM-JJ`);
    }
  }
  if (infos.image && !existsSync(`public/${infos.image.replace(/^\//, '')}`)) {
    signaler(`l'image ${infos.image} est introuvable dans le dossier public`);
  }

  articles.push({
    slug,
    titre: insecables(infos.titre),
    titreSeo: infos.titre_seo || infos.titre,
    description: insecables(infos.description),
    date: infos.date,
    maj: infos.maj || infos.date,
    image: `/${(infos.image ?? '').replace(/^\//, '')}`,
    alt: insecables(infos.alt),
    brouillon,
    html: insecablesHtml(ajouterCta(marked.parse(morceaux[2])))
  });
}

if (erreurs.length) {
  console.error(`\nArticles à corriger :\n- ${erreurs.join('\n- ')}\n`);
  process.exit(1);
}

articles.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

writeFileSync(
  SORTIE,
  `// Fichier généré par scripts/generer-actualites.mjs : ne pas modifier à la main.
export interface Article {
  slug: string;
  titre: string;
  titreSeo: string;
  description: string;
  date: string;
  maj: string;
  image: string;
  alt: string;
  brouillon: boolean;
  html: string;
}

export const ARTICLES: Article[] = ${JSON.stringify(articles, null, 2)};
`
);
writeFileSync(
  SORTIE_NOMBRE,
  `// Fichier généré par scripts/generer-actualites.mjs : ne pas modifier à la main.
export const NOMBRE_ARTICLES: number = ${articles.length};
`
);
console.log(`Actualités : ${articles.length} article(s)${AVEC_BROUILLONS ? ', brouillons compris' : ' publié(s)'}.`);
