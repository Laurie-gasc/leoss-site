import { Component, OnInit } from '@angular/core';
import { SectionTagComponent } from '../../shared/section-tag/section-tag.component';
import { SeoService } from '../../seo/seo.service';

@Component({
  selector: 'app-a-propos',
  standalone: true,
  imports: [SectionTagComponent],
  templateUrl: './a-propos.component.html',
  styleUrl: './a-propos.component.scss'
})
export class AProposComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.appliquer({
      chemin: '/a-propos',
      titre: 'Électricien et installateur solaire RGE QualiPV | LEOSS',
      description: 'Rémi Cattiau, électricien et installateur solaire certifié RGE QualiPV, basé à Saint-Marcel-Paulel. Découvrez l\'histoire de LEOSS.'
    });
  }
}