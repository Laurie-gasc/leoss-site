/* Espaces insécables à la française, partagé par l'éditeur (/admin) et par scripts/generer-actualites.mjs.
   Évite qu'un "?", un ":" ou un "%" se retrouve seul en début de ligne. */
(function () {
  const INS = ' ';
  const UNITES = '%|€|°C|kWc|kWh|kVA|kW|km|m²|ans?|mois|jours?|heures?|panneaux';

  // avant : dernier caractère déjà affiché, quand le texte est coupé par du gras ou un lien.
  function texte(t, avant = '') {
    // Un mot collé au signe ("solaire?") : l'espace est ajouté. "https://", "14:30" et "?a=b" ne sont pas touchés.
    const colle = /([\p{L}\p{N})"”’%€²])([?!;:]+)(?=[\s)"”]|$)/gu;
    return (avant + t)
      .replace(/[  ]+([?!;:]+)(?=[\s)"”]|$)/g, `${INS}$1`)
      .replace(colle, `$1${INS}$2`)
      .replace(/«[ \u00a0\u202f]?/g, `«${INS}`)
      .replace(/[ \u00a0\u202f]?»/g, `${INS}»`)
      .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${INS}`)
      .replace(new RegExp(`(\\d) (?=(?:${UNITES})(?![\\p{L}\\p{N}]))`, 'gu'), `$1${INS}`)
      .slice(avant.length);
  }

  // Même chose dans du HTML : les balises, le code et les caractères codés (&quot;) restent intacts.
  function html(source) {
    const BLOC = /^<\/?(p|h[1-6]|li|ul|ol|td|th|tr|table|thead|tbody|blockquote|aside|div|br|hr)\b/i;
    let avant = '';
    let code = 0;
    return source
      .split(/(<[^>]+>)/)
      .map((morceau) => {
        if (morceau.startsWith('<')) {
          if (/^<(code|pre)\b/i.test(morceau)) code++;
          else if (/^<\/(code|pre)>/i.test(morceau)) code--;
          if (BLOC.test(morceau)) avant = '';
          return morceau;
        }
        if (!morceau || code) return morceau;
        const gardes = [];
        const protege = morceau.replace(/&(#\d+|#x[\da-f]+|\w+);/gi, (entite) => {
          if (entite === '&quot;') return '"';
          if (entite === '&#39;') return '’';
          gardes.push(entite);
          return '';
        });
        const resultat = texte(protege, avant);
        avant = resultat.slice(-1);
        return resultat
          .replace(/"/g, '&quot;')
          .replace(/’/g, '&#39;')
          .replace(//g, () => gardes.shift());
      })
      .join('');
  }

  globalThis.typographie = { texte, html };
})();
