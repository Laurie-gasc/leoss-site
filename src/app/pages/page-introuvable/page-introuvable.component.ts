import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../seo/seo.service';

@Component({
  selector: 'app-page-introuvable',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page-introuvable.component.html',
  styleUrl: './page-introuvable.component.scss'
})
export class PageIntrouvableComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.appliquer({
      chemin: '/404',
      titre: 'Page introuvable | LEOSS',
      description: 'Cette page n\'existe pas ou a été déplacée.',
      noindex: true
    });
  }
}
