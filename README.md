# LeossSite

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.19.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Pré-rendu, SEO et actualités

- Chaque page est transformée en HTML au build (`npm run build`). Utiliser cette commande plutôt que `ng build`, qui ne crée ni le sitemap ni les adresses définitives.
- Le titre, la description et l'adresse canonique de chaque page se règlent dans son composant, avec `SeoService`.
- Une nouvelle page se déclare dans `src/app/app.routes.ts` : elle est pré-rendue et ajoutée au sitemap automatiquement.
- Les articles s'écrivent dans l'éditeur `/admin/` ([Sveltia CMS](https://sveltiacms.app), réglages dans `public/admin`). Chaque article devient une pull request avec son aperçu Netlify. Ils sont enregistrés dans `contenu/actualites`, où l'on peut aussi les ajouter à la main (voir `LISEZ-MOI.txt`).
- Accès à l'éditeur : un compte GitHub avec droit d'écriture sur ce dépôt. Le bouton "Se connecter avec GitHub" demande d'installer une fois le fournisseur OAuth GitHub dans Netlify.
- Google Analytics reçoit `generate_lead` (formulaire envoyé), `clic_telephone`, `clic_email` et `clic_devis`, uniquement si le visiteur a accepté les cookies.
- `netlify.toml` fixe la commande de build et le dossier publié, à la place des réglages de l'interface Netlify.
- Le code exécuté au démarrage ne doit pas utiliser `window` ou `localStorage` directement, car ils n'existent pas pendant le pré-rendu : passer par `afterNextRender`.
