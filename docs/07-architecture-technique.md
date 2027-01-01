# 07 — Architecture technique · KokoDesign

> Statut : à valider · Date : 2026-12-30

S'appuie sur le PRD (§ 6 : site statique, sans backend, serveur personnel), l'architecture UX (§ 2 adresses, § 6 états, § 8 SEO) et les habitudes du Portfolio (Vue, Nginx, Docker).

## 1. Stack

| Besoin | Choix | Pourquoi |
|---|---|---|
| Interface | Vue 3, TypeScript strict, Vite, vue-router | Déjà en place, la même que le Portfolio |
| Pages statiques | Rendu serveur de Vue (`vue/server-renderer`) et un script de build | Fourni avec Vue ; vite-ssg, pressenti, n'est pas nécessaire |
| Langues | Les textes dans le code (`l(fr, en)`), une langue par préfixe d'adresse | Deux langues, peu de textes : vue-i18n n'apporterait rien |
| État partagé | Aucun (pas de Pinia) | Chaque page porte son état |
| Animations | CSS, et GSAP pour les deux briques liées au défilement | GSAP n'est chargé que par elles |
| Tests | Vitest ; Playwright à ajouter au dépôt (§ 7) | Fiches, briques, puis parcours complets |

## 2. Structure

```
src/components/<famille>/   les briques : X.vue et sa fiche X.doc.ts
src/components/site/        les composants du site, pas faits pour être copiés
src/composables, directives, styles
src/docs/                   catalogue, sources, code d'utilisation, textes
src/pages/, src/router/     pages, adresses, balises head
src/app.ts                  création de l'application, commune aux deux entrées
src/main.ts                 entrée du navigateur
src/entry-server.ts         entrée du pré-rendu
scripts/prerender.ts        écrit les pages, le sitemap et robots.txt
scripts/csp.ts, docker/     configuration Nginx, image
```

## 3. Pré-rendu

`npm run build` fait trois étapes : types, build du navigateur, puis pré-rendu.

- Chaque adresse devient `dist/<adresse>/index.html` : titre, description, contenu complet, code source du composant compris.
- Le navigateur reprend la page là où elle est (hydratation). Les fichiers source sont chargés **par le routeur**, avant d'afficher la page : le serveur et le navigateur partent du même contenu.
- Les démos (`/apercu/…`) restent vides dans le HTML : elles n'existent que dans le navigateur. Elles portent `noindex`.
- Une page `404` par langue, avec `noindex`.
- Les feuilles de style des composants d'une page sont liées dans son HTML : pas de page nue au chargement.

**Sans JavaScript** : tout se lit (texte, tableaux, code). L'aperçu est remplacé par une phrase, les boutons sont cachés.

## 4. SEO

- `<title>` et description par page (UX § 8), `canonical`, `hreflang` fr, en et `x-default`.
- Open Graph : image commune `og.png` (logo sur fond violet).
- `sitemap.xml` avec les deux langues, `robots.txt`.
- L'adresse du site est écrite une fois, dans `SITE.url` (`src/docs/ui.ts`).

### Installation par commande

`npx shadcn-vue@latest add https://design.costamask.dev/r/<composant>.json` copie la brique, ses dépendances et les styles dans le projet.

- Le build écrit un fichier `/r/<composant>.json` par brique, depuis le code source (`src/docs/registry.ts`) : rien à tenir à jour à la main.
- Ni Tailwind ni `components.json` à avoir. Les fichiers identiques sont ignorés ; un fichier modifié n'est remplacé qu'après accord.
- Limites : les polices (binaires) se copient à la main, et un projet TypeScript sans `vue-router` doit l'installer pour que la vérification des types passe. Avec un préfixe Tailwind dans `components.json`, l'outil renomme les classes des briques : copier à la main.

## 5. Hébergement

Serveur personnel, derrière Nginx Proxy Manager (HTTPS), comme le Portfolio. Adresse : `design.costamask.dev`.

Chaque merge sur `main` relance les vérifications puis publie l'image sur GHCR (`.github/workflows/deploiement.yml`). Le serveur vient la chercher lui-même (`docker/compose.yml`) : GitHub n'y a aucun accès.

- Image Docker en deux étapes : Node construit le site, Nginx ne sert que des fichiers.
- `/` redirige vers `/fr` ou `/en` selon la langue du navigateur.
- Cache : un an pour `/assets/` (noms avec empreinte), aucun pour le HTML.
- En-têtes de sécurité, dont une CSP sans script en ligne, sauf celui du `<head>`, autorisé par son empreinte. `frame-ancestors 'self'` : les démos s'affichent dans les pages du site, nulle part ailleurs.

Aucune donnée, aucun compte, aucun cookie, aucune requête vers un tiers.

## 6. Performance

- Une page ne charge que son code ; une démo ne charge que son composant.
- Boucles d'animation à l'arrêt hors de l'écran et onglet caché.

## 7. Reste à faire

| Sujet | État |
|---|---|
| Mentions légales | Fait : le pied de page renvoie à celles du Portfolio |
| Tests Playwright, intégration continue, publication de l'image | Fait |
| Serveur | Installer `docker/compose.yml`, la tâche cron et l'hôte dans Nginx Proxy Manager |
| Vrai téléphone, vrai Safari | À essayer |

## 8. Risques

| Risque | Parade |
|---|---|
| Le HTML et le navigateur ne rendent pas la même chose | Contrôle de chaque page : aucun avertissement d'hydratation |
| Une brique utilise le navigateur dès sa création et casse le pré-rendu | Le build échoue et nomme la page |
