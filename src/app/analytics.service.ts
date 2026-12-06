import { Injectable, signal } from '@angular/core';

declare global {
  interface Window { dataLayer: any[]; gtag: (...args: any[]) => void; }
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly id = 'G-AB12CD34EF'; // ton vrai ID de mesure
  private loaded = false;
  readonly bannerVisible = signal(false);

  init() {
    (window as any)[`ga-disable-${this.id}`] = false;
    if (this.loaded) return;
    this.loaded = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${this.id}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', this.id, { cookie_expires: 34128000 }); // 13 mois
  }

  openBanner() {
    this.bannerVisible.set(true);
  }

  // Appelée quand le visiteur refuse : coupe le suivi et supprime les cookies Google
  disable() {
    (window as any)[`ga-disable-${this.id}`] = true;
    const domains = ['', `; domain=${location.hostname}`, `; domain=.${location.hostname}`];
    document.cookie.split(';').forEach((c) => {
      const name = c.split('=')[0].trim();
      if (name === '_ga' || name.startsWith('_ga_')) {
        domains.forEach((d) => {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/${d}`;
        });
      }
    });
  }

  trackEvent(name: string, params: Record<string, any> = {}) {
    window.gtag?.('event', name, params);
  }
}