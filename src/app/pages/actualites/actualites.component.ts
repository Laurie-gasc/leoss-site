import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../seo/seo.service';
import { ARTICLES } from './articles.generes';
import { dateEnFrancais } from './date';

@Component({
  selector: 'app-actualites',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './actualites.component.html',
  styleUrl: './actualites.component.scss'
})
export class ActualitesComponent implements OnInit {
  readonly articles = ARTICLES;
  readonly dateEnFrancais = dateEnFrancais;

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.appliquer({
      chemin: '/actualites',
      titre: 'Actualités et conseils sur le solaire | LEOSS',
      description: 'Conseils, chantiers et actualités du photovoltaïque par LEOSS, installateur certifié RGE QualiPV près de Toulouse.',
      noindex: this.articles.every((a) => a.brouillon) // page cachée de Google tant qu'elle est vide
    });
  }
}
