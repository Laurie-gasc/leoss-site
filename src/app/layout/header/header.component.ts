import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NOMBRE_ARTICLES } from '../../pages/actualites/nombre.generes';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  readonly afficherActualites = NOMBRE_ARTICLES > 0; // le lien apparaît dès le premier article publié
  menuOuvert = false;

  toggleMenu(): void {
    this.menuOuvert = !this.menuOuvert;
  }

  fermerMenu(): void {
    this.menuOuvert = false;
  }
}