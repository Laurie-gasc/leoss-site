import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionTagComponent } from '../../shared/section-tag/section-tag.component';
import { SeoService } from '../../seo/seo.service';

interface Avis {
  nom: string;
  note: number; // de 1 à 5
  commentaire: string;
}

@Component({
  selector: 'app-avis-clients',
  standalone: true,
  imports: [CommonModule, SectionTagComponent],
  templateUrl: './avis-clients.component.html',
  styleUrl: './avis-clients.component.scss',
})
export class AvisClientsComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.appliquer({
      chemin: '/avis-clients',
      titre: 'Avis clients : installation de panneaux solaires | LEOSS',
      description: 'Avis et témoignages clients sur les installations solaires LEOSS en Haute-Garonne, Tarn et Tarn-et-Garonne.'
    });
  }

  avis: Avis[] = [
    {
      nom: 'Pascale Freigneaux',
      note: 5,
      commentaire:
        "Nous sommes très contents de la prestation faite par LEOSS Solutions énergétiques. Le travail est sérieux et de qualité, les personnes sont disponibles, prennent le temps d'échanger et de faire toutes les vérifications nécessaires sur l'installation. Pour ne rien gâcher, ils sont sympas. Faites appel à cette entreprise en toute confiance !",
    },
    {
      nom: 'Tim',
      note: 5,
      commentaire:
        "Une équipe sérieuse, professionnelle et à l'écoute ! De très bons conseils, des explications claires et un accompagnement de qualité tout au long du projet. On ressent un véritable savoir-faire et une volonté de satisfaire le client. Je recommande vivement Léoss Solutions Énergétiques pour vos projets photovoltaïques !",
    },
        {
      nom: 'Yves ROLL',
      note: 5,
      commentaire:
        "Cela faisait longtemps que nous envisagions de faire mettre en place des panneaux photovoltaïques. Nous avions fait un devis chez EDF ainsi que d'autres sociétés, mais, finalement, nous avons choisi cette société qui se trouve à plus de 400 km de chez nous à Vinon sur Verdon dans le Var ! Leur le devis était très compétitif même avec un surcoût en raison du déplacement et le matériel de très bonne qualité. Une étude vraiment particulièrement sérieuse a été faite au préalable avec l’utilisation d’un drone. Ils se sont occupés de toutes les démarches administratives pour obtenir l'autorisation d'urbanisme nécessaire. L'installation a été faite au début de cette semaine et s'est donc terminée en 2 journées le mardi 27 octobre 2026. Tous les délais ont été scrupuleusement respectés. L'équipe sur place a été très prévenante à notre égard et mon épouse et moi-même avons été mis en confiance immédiatement par leur gentillesse et leur sourire. Dès les premières minutes de leur intervention, nous avons pu reconnaître leur professionnalisme et la minutie avec laquelle ils travaillaient. Les conseils qu'ils n'ont pas manqué de nous donner dès le début se sont montrés très judicieux. A la fin de la pose des panneaux photovoltaïques il nous a été remis un ensemble de photos prises par un drone démontrant la qualité de cette pose. C'est avec plaisir que je les mets dans cet avis. Immédiatement, toute la consommation électrique de la maison a été prise en charge par ces panneaux photovoltaïques. Devant une telle qualité de travail, nous ne pouvons qu'encourager toutes les personnes à faire appel à cette société non seulement les yeux fermés, mais également les yeux ouverts ! Nos souhaits ont été entièrement exaucés. Merci à toute cette équipe. ",
    },
  ];

  etoiles = [1, 2, 3, 4, 5];
  indexActif = 0;

  precedent(): void {
    this.indexActif =
      this.indexActif === 0 ? this.avis.length - 1 : this.indexActif - 1;
  }

  suivant(): void {
    this.indexActif =
      this.indexActif === this.avis.length - 1 ? 0 : this.indexActif + 1;
  }
}