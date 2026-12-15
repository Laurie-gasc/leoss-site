import { Routes } from '@angular/router';
import { AccueilComponent } from './pages/accueil/accueil.component';
import { AProposComponent } from './pages/a-propos/a-propos.component';
import { NosSolutionsComponent } from './pages/nos-solutions/nos-solutions.component';
import { RealisationsComponent } from './pages/realisations/realisations.component';
import { AvisClientsComponent } from './pages/avis-clients/avis-clients.component';
import { ContactComponent } from './pages/contact/contact.component';
import { PageIntrouvableComponent } from './pages/page-introuvable/page-introuvable.component';

// Le titre et la description de chaque page sont définis dans son composant, via SeoService.
export const routes: Routes = [
  { path: '', component: AccueilComponent },
  { path: 'a-propos', component: AProposComponent },
  { path: 'nos-solutions', component: NosSolutionsComponent },
  { path: 'realisations', component: RealisationsComponent },
  { path: 'avis-clients', component: AvisClientsComponent },
  { path: 'contact', component: ContactComponent },
  {
    path: 'actualites',
    loadComponent: () => import('./pages/actualites/actualites.component').then((m) => m.ActualitesComponent)
  },
  {
    path: 'actualites/:slug',
    loadComponent: () => import('./pages/actualites/article/article.component').then((m) => m.ArticleComponent)
  },
  { path: '404', component: PageIntrouvableComponent }, // devient 404.html, servi par Netlify
  { path: '**', component: PageIntrouvableComponent }
];
