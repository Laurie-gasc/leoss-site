import { RenderMode, ServerRoute } from '@angular/ssr';
import { ARTICLES } from './pages/actualites/articles.generes';

// Toutes les pages sont transformées en HTML au moment du build :
// les moteurs de recherche et les IA lisent le texte sans exécuter de JavaScript.
export const serverRoutes: ServerRoute[] = [
  {
    path: 'actualites/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => ARTICLES.map((article) => ({ slug: article.slug }))
  },
  { path: '**', renderMode: RenderMode.Prerender }
];
