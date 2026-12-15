import { Injectable, signal } from '@angular/core';

declare global {
  interface Window { dataLayer: any[]; gtag: (...args: any[]) => void; }
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly id = 'G-VY9KEBNR0R';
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
    const config: Record<string, any> = { cookie_expires: 34128000 }; // 13 mois
    if (!/(^|\.)leoss-solutions\.fr$/.test(location.hostname)) {
      // Aperçus Netlify et test en local : visibles dans DebugView, marqués comme trafic interne.
      config['debug_mode'] = true;
      config['traffic_type'] = 'internal';
    }
    window.gtag('config', this.id, config);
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

  // Mesure les clics sur tous les liens téléphone, e-mail et "demander un devis" du site,
  // y compris ceux des articles. Aucun lien n'a besoin d'être déclaré un par un.
  suivreClics(): void {
    document.addEventListener('click', (event) => {
      const lien = (event.target as Element | null)?.closest?.('a');
      const href = lien?.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) this.trackEvent('clic_telephone');
      else if (href.startsWith('mailto:')) this.trackEvent('clic_email');
      else if (href === '/contact' && /devis|étude/i.test(lien?.textContent ?? '')) this.trackEvent('clic_devis');
    }, { capture: true });
  }

  trackEvent(name: string, params: Record<string, any> = {}) {
    window.gtag?.('event', name, params);
  }
}