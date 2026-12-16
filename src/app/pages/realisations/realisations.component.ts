import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeoService } from '../../seo/seo.service';

interface Realisation {
  image: string;
  title: string;
  alt: string; // décrit la photo, pour Google Images et les lecteurs d'écran
}

@Component({
  selector: 'app-realisations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './realisations.component.html',
  styleUrl: './realisations.component.scss'
})
export class RealisationsComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.appliquer({
      chemin: '/realisations',
      titre: 'Nos installations de panneaux solaires en photos | LEOSS',
      description: 'Découvrez les installations photovoltaïques réalisées par LEOSS en Haute-Garonne, Tarn et Tarn-et-Garonne.'
    });
  }

  realisations: Realisation[] = [
    { image: 'images/realisations/panneaux-solaires-maison-plain-pied.webp', title: 'Installation panneaux', alt: 'Panneaux solaires sur le toit d\'une maison de plain-pied' },
    { image: 'images/realisations/panneaux-solaires-maison-piscine.webp', title: 'Installation panneaux', alt: 'Panneaux photovoltaïques sur la toiture d\'une maison avec piscine' },
    { image: 'images/realisations/panneaux-solaires-toiture-tuiles.webp', title: 'Installation panneaux', alt: 'Trois vues d\'une toiture en tuiles équipée de panneaux solaires' },
    { image: 'images/realisations/panneaux-solaires-tuiles-canal.webp', title: 'Installation panneaux', alt: 'Panneaux solaires noirs posés sur une toiture en tuiles' },
    { image: 'images/realisations/panneaux-solaires-vue-rapprochee.webp', title: 'Installation panneaux', alt: 'Vue rapprochée de panneaux photovoltaïques sur un toit en tuiles' },
    { image: 'images/realisations/panneaux-solaires-villa-vues-aeriennes.webp', title: 'Installation panneaux', alt: 'Vues aériennes d\'une villa avec piscine équipée de panneaux solaires' },
   // { image: 'images/realisations/projet-06.jpg', title: 'Installation panneaux'}
  ];
}