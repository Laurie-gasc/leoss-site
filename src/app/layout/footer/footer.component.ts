import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NOMBRE_ARTICLES } from '../../pages/actualites/nombre.generes';
import { RouterLink } from '@angular/router';
import { MentionsLegalesModalComponent } from '../../shared/mentions-legales-modal/mentions-legales-modal.component';
import { AnalyticsService } from '../../analytics.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, MentionsLegalesModalComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  readonly afficherActualites = NOMBRE_ARTICLES > 0; // le lien apparaît dès le premier article publié
  currentYear = new Date().getFullYear();
  showMentionsLegales = false;

  constructor(private analytics: AnalyticsService) {}

  openMentionsLegales(event: Event): void {
    event.preventDefault();
    this.showMentionsLegales = true;
  }

  closeMentionsLegales(): void {
    this.showMentionsLegales = false;
  }

  openCookieSettings(event: Event): void {
    event.preventDefault();
    this.analytics.openBanner();
  }
}