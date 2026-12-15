import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SectionTagComponent } from '../../shared/section-tag/section-tag.component';
import { SeoService } from '../../seo/seo.service';

interface Solution {
  image: string;
  title: string;
  description: string;
  points: string[];
  optionnel?: boolean;
}

@Component({
  selector: 'app-nos-solutions',
  standalone: true,
  imports: [CommonModule, RouterLink, SectionTagComponent],
  templateUrl: './nos-solutions.component.html',
  styleUrl: './nos-solutions.component.scss'
})
export class NosSolutionsComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.appliquer({
      chemin: '/nos-solutions',
      titre: 'Panneaux photovoltaïques en Haute-Garonne (31) | LEOSS',
      description: 'Panneaux photovoltaïques, batterie virtuelle, borne de recharge, eau chaude : découvrez les solutions solaires de LEOSS en Haute-Garonne, Tarn et Tarn-et-Garonne.'
    });
  }

  solutions: Solution[] = [
    {
      image: 'images/solutions/panneaux.webp',
      title: 'Panneaux photovoltaïques',
      description: 'La base de votre installation : des panneaux solaires adaptés à votre toiture pour produire votre propre électricité.',
      points: [
        'Installation adaptée à votre habitation, sur toiture ou en carport',
        'Matériel de qualité et certifié',
        'Éligible aux aides financières (Grand Toulouse)'
      ]
    },
    {
      image: 'images/solutions/batterie-virtuelle.webp',
      title: 'Batterie virtuelle',
      description: 'Stockez virtuellement votre surplus de production pour l\'utiliser quand vous en avez besoin, sans batterie physique à installer.',
      points: [
        'Optimisez l\'usage de votre production',
        'Pas d\'entretien ni d\'encombrement',
        'Solution flexible et évolutive'
      ]
    },
    {
      image: 'images/solutions/borne-recharge.webp',
      title: 'Borne de recharge véhicule électrique',
      description: 'En option, complétez votre installation avec une borne de recharge pour votre véhicule électrique.',
      points: [
        'Rechargez votre véhicule avec votre propre énergie',
        'Installation par un électricien qualifié',
        'Compatible avec tout les véhicules électriques'
      ],
      optionnel: true
    },
    {
      image: 'images/solutions/pompe-a-chaleur.webp',
      title: 'Pompe à chaleur & production d\'eau chaude',
      description: 'Raccordez votre installation solaire à votre système de production d\'eau chaude pour optimiser votre autoconsommation, quel que soit votre équipement.',
      points: [
        'Compatible pompe à chaleur',
        'Compatible ballon thermodynamique',
        'Compatible ballon d\'eau chaude électrique'
      ]
    }
  ];
}