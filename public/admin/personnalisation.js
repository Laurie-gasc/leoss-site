/* global CMS, createClass, h */

// Bloc "Demander un devis". Dans le fichier, il s'écrit [CTA] ou [CTA: Titre | Texte].
const CTA_TITRE = 'Votre toiture est-elle adaptée au solaire ?';
const CTA_TEXTE = 'LEOSS étudie votre projet gratuitement, en Haute-Garonne, dans le Tarn et le Tarn-et-Garonne.';
const nettoyer = (t) => (t || '').replace(/[|\]\n]+/g, ' ').trim();
const echapper = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

CMS.registerEditorComponent({
  id: 'cta',
  label: 'Bloc devis',
  icon: 'ads_click',
  trigger: 'button',
  collapsed: true,
  fields: [
    { name: 'titre', label: 'Titre du bloc', widget: 'string', default: CTA_TITRE },
    { name: 'texte', label: 'Texte du bloc', widget: 'string', default: CTA_TEXTE }
  ],
  pattern: /^\[CTA(?:: ?(.*?) \| (.*?))?\]$/m,
  fromBlock: (m) => ({ titre: m[1] || CTA_TITRE, texte: m[2] || CTA_TEXTE }),
  toBlock: ({ titre, texte }) => {
    const t = nettoyer(titre) || CTA_TITRE;
    const x = nettoyer(texte) || CTA_TEXTE;
    return t === CTA_TITRE && x === CTA_TEXTE ? '[CTA]' : `[CTA: ${t} | ${x}]`;
  },
  toPreview: ({ titre, texte }) =>
    `<aside class="article-encart"><p class="article-encart__titre">${echapper(titre || CTA_TITRE)}</p><p>${echapper(texte || CTA_TEXTE)}</p><p class="article-encart__liens"><span class="article-encart__bouton">Demander un devis</span> <span class="article-encart__tel">06 75 13 04 44</span></p></aside>`
});

// Aperçu à droite de l'éditeur : même présentation que sur le site.
const Apercu = createClass({
  render() {
    const { entry, widgetFor, getAsset } = this.props;
    const lire = (champ) => entry.getIn(['data', champ]);
    const image = lire('image') && getAsset(lire('image'));
    const date = String(lire('date') || '').slice(0, 10).split('-').reverse().join('/');
    return h('article', { className: 'article' },
      h('h1', {}, lire('titre') || "Titre de l'article"),
      h('p', { className: 'article__date' }, date && `Publié le ${date}`),
      image && h('img', { className: 'article__image', src: image.url || String(image), alt: lire('alt') || '' }),
      h('div', { className: 'article__texte' }, widgetFor('body'))
    );
  }
});
CMS.registerPreviewTemplate('actualites', Apercu);
CMS.registerPreviewStyle('/admin/apercu.css');
