import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const SITE = 'https://leoss-solutions.fr';
const IMAGE_PAR_DEFAUT = '/images/Logo_leoss.png';

export interface Seo {
  titre: string;
  description: string;
  chemin: string; // ex. '/contact'
  image?: string; // ex. '/images/actualites/photo.webp'
  noindex?: boolean; // true = page cachée des moteurs et absente du sitemap
  article?: { titre: string; date: string; miseAJour?: string };
}

// Met à jour toutes les balises SEO d'une page en un seul appel.
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  appliquer(seo: Seo): void {
    const url = SITE + (seo.chemin === '/' ? '/' : seo.chemin);
    const image = SITE + (seo.image ?? IMAGE_PAR_DEFAUT);

    this.title.setTitle(seo.titre);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ property: 'og:title', content: seo.titre });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:type', content: seo.article ? 'article' : 'website' });

    if (seo.noindex) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
    } else {
      this.meta.removeTag('name="robots"');
    }

    this.canonical(seo.noindex ? null : url);
    this.donneesArticle(seo, url, image);
  }

  private canonical(url: string | null): void {
    let lien = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      lien?.remove();
      return;
    }
    if (!lien) {
      lien = this.document.createElement('link');
      lien.setAttribute('rel', 'canonical');
      this.document.head.appendChild(lien);
    }
    lien.setAttribute('href', url);
  }

  private donneesArticle(seo: Seo, url: string, image: string): void {
    this.document.getElementById('donnees-article')?.remove();
    this.meta.removeTag('property="article:modified_time"');
    if (!seo.article) return;

    const miseAJour = seo.article.miseAJour ?? seo.article.date;
    this.meta.updateTag({ property: 'article:modified_time', content: miseAJour });

    const script = this.document.createElement('script');
    script.id = 'donnees-article';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: seo.article.titre,
      description: seo.description,
      image,
      datePublished: seo.article.date,
      dateModified: miseAJour,
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'LEOSS - Solutions Énergétiques', url: SITE },
      publisher: { '@type': 'Organization', name: 'LEOSS - Solutions Énergétiques', url: SITE }
    }).replace(/</g, '\\u003c');
    this.document.head.appendChild(script);
  }
}
