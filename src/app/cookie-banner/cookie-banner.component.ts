import { Component, afterNextRender } from '@angular/core';
import { AnalyticsService } from '../analytics.service';

@Component({
  selector: 'app-cookie-banner',
  standalone: true,
  templateUrl: './cookie-banner.component.html',
  styleUrl: './cookie-banner.component.scss', // garde le nom de ton fichier de style
})
export class CookieBannerComponent {
  private readonly key = 'analytics-consent';

  constructor(public analytics: AnalyticsService) {
    // Uniquement dans le navigateur : localStorage n'existe pas pendant le pré-rendu.
    afterNextRender(() => this.lireChoix());
  }

  private lireChoix() {
    const choice = localStorage.getItem(this.key);
    if (choice === 'accepted') {
      this.analytics.init();
    } else if (choice === null) {
      this.analytics.openBanner();
    }
  }

  accept() {
    localStorage.setItem(this.key, 'accepted');
    this.analytics.bannerVisible.set(false);
    this.analytics.init();
  }

  refuse() {
    localStorage.setItem(this.key, 'refused');
    this.analytics.bannerVisible.set(false);
    this.analytics.disable();
  }
}