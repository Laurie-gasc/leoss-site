import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideClientHydration(withEventReplay()), // réutilise le HTML déjà généré au build
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top', // remonte en haut à chaque navigation
        anchorScrolling: 'enabled'        
      })
    )
  ]
};
