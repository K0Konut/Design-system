# Journal des décisions

| Date | Décision | Raison |
|---|---|---|
| 2026-11-24 | Création de la branche `dev` | Workflow Git : `main` pour les releases, `dev` pour l'intégration |
| 2026-11-24 | Usage perso + vitrine publique, pas de lib open source au MVP | Lancer vite ; la lib reste possible plus tard sans tout refaire |
| 2026-11-24 | Vue uniquement | Stack habituelle, un seul framework à maintenir |
| 2026-11-24 | Catalogue mixte : briques UI + effets animés | Couvrir les besoins des projets et l'effet vitrine |
| 2026-11-24 | Nom du projet : KokoDesign | Choix de l'utilisateur |
| 2026-11-24 | Licence MIT | Le code doit pouvoir être copié librement |
| 2026-11-24 | Hébergement sur le serveur perso, sous le domaine perso | Infrastructure déjà disponible |
| 2026-11-24 | 10 composants de lancement (5 UI, 5 Effets) | Les briques UI servent aussi au site lui-même |
| 2026-11-24 | Adresse pressentie : design.costamask.dev | Sous-domaine du domaine perso |
| 2026-11-24 | KokoDesign extrait le design system du Portfolio (DA « Affiche de nuit » reprise telle quelle) | Design system déjà validé ; cohérence avec costamask.dev |
| 2026-11-24 | Composants copiés depuis le Portfolio, sans lien de synchronisation | Démarrer vite sans publier de paquet ; le Portfolio reste inchangé |
| 2026-11-24 | Lancement avec les 26 composants génériques du Portfolio (remplace la liste de 10) | Ils existent déjà ; les composants propres au site sont exclus |
| 2026-11-24 | Pas de thème clair / sombre ; démos sur les six fonds de section | La DA est sombre par nature, les fonds jouent ce rôle |
| 2026-11-24 | KokoDesign est une sous-marque du Portfolio | Même auteur et même DA ; seuls la promesse, le public et le ton changent |
| 2026-11-24 | Promesse : « Des briques prêtes à copier, déjà testées en vrai. » | Dit l'usage et la preuve (composants issus d'un site en production) |
| 2026-11-24 | Tutoiement dans la documentation | Usage courant dans la documentation pour développeurs |
| 2026-11-24 | Site bilingue français / anglais | Public dev francophone et international ; complète le MVP du PRD (i18n à prévoir en phases 4 et 7) |
| 2026-11-24 | DA « Affiche de nuit, en version atelier » : structure de documentation façon vue-bits (barre latérale, aperçu, Personnaliser, props) | Choix de l'utilisateur, qui écarte le mur d'affiches |
| 2026-11-24 | La couleur vit dans l'aperçu : cadre sombre, aperçu posé sur un des six fonds | Garder la doc lisible et laisser la DA s'exprimer dans les démos |
| 2026-11-24 | Logo B : symbole Kokonut + « Koko » en Bagel + « Design » en Fraunces italique ; favicon lime | Choix de l'utilisateur ; le favicon lime distingue l'onglet du Portfolio |
| 2026-11-24 | Le cadre obéit, la scène est libre : réactions au curseur permises dans les démos seulement | Certains effets en ont besoin ; le site garde les règles du Portfolio |
| 2026-11-24 | En-tête sombre au lieu de crème (écart avec le Portfolio) | Un bandeau clair couperait l'écran avec une barre latérale |
| 2026-11-24 | Thème du code en quatre couleurs de la palette (contrastes ≥ 6,5:1) | Pas de nouvelle teinte, lisibilité |
| 2026-11-24 | URLs `/fr/composants/<slug>` et `/en/components/<slug>`, sans la famille | Liens stables si un composant change de famille |
| 2026-11-24 | Onglet Code : Utilisation + fichier source complet, tous deux copiables | Le copier-coller doit suffire, même pour qui arrive par un moteur de recherche |
| 2026-11-24 | Page de mentions légales propre à KokoDesign | Site autonome, hébergeur à nommer |
| 2026-11-24 | Ordre fixe de la page composant, avec un bloc Dépendances | Rigueur ; chaque page doit se suffire à elle-même |
| 2026-11-24 | Phase 5 en trois lots (socle, fiches, composants du site), une PR chacun | Relire chaque étape ; le volume est trop grand pour une seule PR |
| 2026-11-24 | Dépendances aux versions du Portfolio ; vite-ssg, vue-i18n et Playwright attendent la phase 7 | Outillage connu ; le moteur du site se décide dans l'architecture technique |
| 2026-11-24 | Principe « copiable seul » : textes en props (français par défaut), vue-router facultatif | Un composant copié doit marcher sans le contenu ni les traductions d'un site |
| 2026-11-24 | Ajouts aux tokens : thème du code (`--code-*`) et `--sidebar-width` | Besoins de la DA, sans nouvelle teinte |
| 2026-12-30 | Une fiche typée à côté de chaque composant (`X.doc.ts`), au lieu d'un dossier par composant (écart avec l'UX § 5) | Garde les dossiers par famille ; deux fichiers à créer, rien d'autre |
| 2026-12-30 | Dépendances et code d'utilisation lus dans le code, pas écrits dans la fiche | Ils ne peuvent pas se périmer |
| 2026-12-30 | `loadScrollTrigger` dans son propre fichier (`scroll.ts`) | Principe « copiable seul » : pas de GSAP pour une brique qui n'en a pas besoin |
| 2026-12-30 | Aperçu dans une iframe, avec une largeur de bureau réduite pour les démos `wide` | Sinon les versions bureau ne se verraient pas : la colonne fait moins de 1024 px |
| 2026-12-30 | Coloration du code faite maison, sans Shiki | Quatre teintes suffisent ; pas de dépendance |
| 2026-12-30 | Famille « Formulaires » ajoutée : 7 briques, plus `BaseTabs` (écart avec le PRD § 5 : 5 familles, 26 composants) | Demande de compléter les composants de base ; Input, Switch et Tabs étaient déjà pressentis (PRD § 5 bis) |
| 2026-12-30 | `BaseModal`, `BaseTooltip`, `BaseAccordion` et `BaseToast` ajoutés (38 composants) | Compléter la base ; éléments natifs du navigateur, sans dépendance |
| 2026-12-30 | Dix effets ajoutés (48 composants), écrits maison dans l'esprit de react-bits et vue-bits | Plus d'effets à montrer ; aucun code repris, donc aucune licence à suivre |
| 2026-12-30 | Pré-rendu avec le rendu serveur de Vue et un script maison, au lieu de vite-ssg | Déjà fourni avec Vue : pas de dépendance de plus |
| 2026-12-30 | Hébergement sur le modèle du Portfolio (Nginx, image Docker, CSP) | Un seul fonctionnement à connaître sur le serveur |
| 2026-12-31 | Playwright et axe ajoutés en dépendances de développement ; parcours testés dans Chromium, Firefox et WebKit | Prévu par l’architecture (§ 7) ; WebKit a déjà montré un bandeau immobile dans `InfiniteMarquee` |
| 2027-01-01 | Vingt briques ajoutées (68 composants) | Demande d’un catalogue plus fourni ; écrites maison, sans dépendance |
| 2027-01-01 | Mentions légales : lien vers celles du Portfolio, à la place d’une page propre | Même éditeur et même serveur ; aucune donnée personnelle recopiée dans un dépôt public |
| 2027-01-01 | Installation par commande au format shadcn-vue, pas de paquet npm | Garde la promesse « prêtes à copier » ; prévu par le PRD comme évolution ; aucun paquet à publier |
| 2027-01-01 | Recherche et filtre par famille sur l’index, à la place de filtres par tag | 68 briques à parcourir ; les familles existent déjà, des tags seraient à tenir à jour |
