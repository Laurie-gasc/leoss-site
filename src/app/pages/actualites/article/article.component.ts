import { Component, ViewEncapsulation, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../../seo/seo.service';
import { ARTICLES, Article } from '../articles.generes';
import { dateEnFrancais } from '../date';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './article.component.html',
  styleUrl: './article.component.scss',
  encapsulation: ViewEncapsulation.None // nécessaire pour mettre en forme le texte des articles
})
export class ArticleComponent {
  private readonly seo = inject(SeoService);
  readonly dateEnFrancais = dateEnFrancais;
  article?: Article;

  constructor() {
    inject(ActivatedRoute).paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const slug = params.get('slug');
      this.article = ARTICLES.find((a) => a.slug === slug);
      this.mettreAJourSeo(slug);
    });
  }

  private mettreAJourSeo(slug: string | null): void {
    const a = this.article;
    if (!a) {
      this.seo.appliquer({
        chemin: `/actualites/${slug}`,
        titre: 'Article introuvable | LEOSS',
        description: 'Cet article n\'existe pas ou a été déplacé.',
        noindex: true
      });
      return;
    }
    this.seo.appliquer({
      chemin: `/actualites/${a.slug}`,
      titre: `${a.titreSeo} | LEOSS`,
      description: a.description,
      image: a.image,
      article: { titre: a.titre, date: a.date, miseAJour: a.maj }
    });
  }
}
