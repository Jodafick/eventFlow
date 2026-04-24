# EventFlow

> La plateforme événementielle tech & culture d'Afrique de l'Ouest — développée par **Groupe Prestige** en 2026.

Site vitrine / plateforme d’événements construite avec **Vue 3 + Vite**, **Vue Router** et **Tailwind CSS**.

EventFlow centralise la programmation annuelle de Groupe Prestige : festivals, conférences, hackathons, soirées, expositions et CTF — d'Abidjan à Dakar, de Accra au-delà.

## Sommaire

- [Démarrage](#démarrage)
- [Stack technique](#stack-technique)
- [Fonctionnalités](#fonctionnalités)
- [Multi-événements](#multi-événements)
- [Architecture](#architecture)
- [Pages (routes)](#pages-routes)
- [Personnalisation](#personnalisation)
- [Crédits](#crédits)

## Démarrage

Pré-requis : **Node.js 20.19+** (ou 22.12+).

```bash
npm install
npm run dev
```

Autres commandes :

```bash
npm run build
npm run preview
```

## Fonctionnalités

### Navigation & structure
- **SPA avec routage** via `vue-router` et URLs propres.
- **Scroll behavior** : retour en haut à chaque navigation, support des ancres (`#...`) en scroll fluide.
- **Barre de navigation** (`NavBar`) :
  - Liens vers les pages principales.
  - **Menu mobile** (ouverture/fermeture).
  - Bouton **Billetterie**.
  - **Toggle thème sombre/clair**.
- **Footer** (`FooterSection`) :
  - Liens de navigation + liens légaux.
  - **Mini newsletter** (validation email simple, feedback visuel).
  - Liens sociaux (placeholders).

### Thème & UX
- **Thème dark/light persisté** dans `localStorage` (`eventflow-theme`) et appliqué via l’attribut `data-theme` sur `html`.
- **Animations d’apparition au scroll** via `IntersectionObserver` (avec fallback si l’observer ne déclenche pas).
- **Compte à rebours** réutilisable (jours/heures/minutes/secondes) avec mise à jour chaque seconde.

## Design (référence pour Dashboard & Organisateur)

Cette application a une direction artistique “**premium / festival tech & culture**” : beaucoup d’espace, typographie forte, contrastes maîtrisés, et une couleur d’accent utilisée comme signal (CTA, badges, highlights).

### Principes UI
- **Layout** : sections “hero” généreuses, grilles en cartes, max-width large (souvent `max-w-[1400px]`) et paddings réguliers (`px-6 lg:px-10`).
- **Hiérarchie** : titres très gras (souvent `font-black`, tracking serré), sous-titres sobres (`text-txt-2`), méta-infos en small caps (`uppercase tracking-[0.3em]`).
- **Composants “cards”** : surfaces arrondies (`rounded-2xl`), bordures fines (`border-border`), hover subtil (lift / border accent).
- **CTA** : un CTA primaire (accent) + un CTA secondaire (bordure/surface). Les CTA sont courts, orientés action.
- **État & feedback** : transitions (`<Transition>`) pour confirmations (newsletter, contact, billetterie), toasts discrets.

### Tokens & thèmes
- Le thème est piloté par `data-theme` sur `html` via `useTheme()` et persisté dans `localStorage` (`eventflow-theme`).
- Les classes Tailwind utilisent des **couleurs sémantiques** (ex. `bg-surface`, `text-txt`, `border-border`, `text-accent`) plutôt que des couleurs “brutes”.  
  Objectif : pouvoir décliner un **Dashboard** sans casser l’identité.

### Patterns réutilisables (à reprendre dans le Dashboard)
- **Header de page** : label en accent (petit, uppercase) + gros titre + texte d’intro.
- **Stats grid** : 2–6 tuiles avec valeur très visible + libellé discret.
- **Filtres** : boutons pills (état actif en accent, inactif en surface).
- **Listes** : items en cartes avec border, ligne de méta-infos, tags, CTA.
- **Modals** : overlay sombre + “card” centrale (`rounded-2xl`) + étapes/progress.

### Recos concrètes pour “Organisateur”
- **Navigation** : sidebar desktop + topbar mobile, en reprenant le style des liens de `NavBar` (uppercase, tracking, états actifs).
- **Entités clés** : “Événements”, “Billets”, “Participants”, “Check-in”, “Staff”, “Sponsors”, “Contenu”, “Analytics”.
- **Écrans typiques** :
  - Liste événements (filtres + cards + KPI).
  - Détail événement (tabs : infos / billetterie / programme / participants).
  - Table participants (recherche + tags + actions).
  - Check-in (mode plein écran, CTA fort, feedback immédiat).
- **Cohérence visuelle** : conserver `bg-surface` / `bg-surface-2`, l’accent comme couleur d’action, et la même logique de cards + spacing.

### Pages (routes)
- **Accueil** (`/`)
  - Hero + CTA.
  - Bandeau “prochain événement” avec **compte à rebours**.
  - Présentation des formats (pillars) + liste d’événements.
  - Bloc “ADN”, témoignages, sponsors, CTA final.

- **Événements** (`/evenements`)
  - Mise en avant d’un événement “featured”.
  - **Filtrage par catégorie**.
  - Liste des événements + tags + stats.
  - **Newsletter** (simulation côté front avec feedback).

- **Détail événement** (`/evenements/:id`)
  - Hero avec image + infos pratiques + mini compte à rebours.
  - Tags / line-up / infos pratiques.
  - **Partage** : Twitter, LinkedIn, Email + **copie du lien**.
  - Aperçu du programme (par jour).
  - Événements similaires.

- **Billetterie (EventFlow Abidjan 2026)** (`/billetterie`)
  - Section “pass” **sans affichage de tarifs** (présentation des formules).
  - Bloc “Préinscription express” : formulaire + **lien `mailto:`** pré-rempli vers l’email de l’événement.
  - Sections “Inclus”, “Garanties”, témoignage, FAQ billetterie.

- **Speakers & Artistes** (`/speakers`)
  - Grille des speakers (bio + talk) + liens sociaux (placeholders).
  - CTA pour proposer un talk.

- **Programme** (`/programme`)
  - “Moments forts”.
  - Programme complet avec **switch par jour**.
  - “Télécharger le PDF” : déclenche `window.print()` (impression / sauvegarde PDF navigateur).
  - Bloc lieu + CTA.

- **Galerie** (`/galerie`)
  - **Filtrage** par catégorie.
  - Affichage masonry (colonnes).
  - **Lightbox** (preview plein écran) au clic.

- **Contact** (`/contact`)
  - Cartes infos (adresse / email / téléphone).
  - Formulaire de contact avec **simulation d’envoi** + feedback “message envoyé”.
  - **FAQ accordéon** (questions/réponses).

- **À propos** (`/a-propos`)
  - Présentation de la plateforme et de l’organisateur (Groupe Prestige).
  - Valeurs, équipe, stats, CTA vers contact.

- **Pages légales** (toutes rendues par la même page)
  - `/mentions-legales`, `/cgv`, `/confidentialite`, `/cookies`
  - Contenu sélectionné via `route.meta.key`.

- **404** (`/:pathMatch(.*)*`)
  - Page “introuvable” avec CTA retour accueil / événements.

### Billetterie / achats (simulation front)
- Sur la page **détail événement**, une section “Billetterie” permet :
  - Choix d’un pass (y compris événements gratuits).
  - **Panier** (ajout, retrait, suppression).
  - **Checkout en 3 étapes** (infos → paiement → confirmation).
  - Sélection d’une méthode de paiement (carte, Orange Money, MTN MoMo, Wave).
  - Génération d’un **numéro de commande** (simulation).

> Remarque : le flux de paiement est **simulé côté front** (pas d’intégration réelle Stripe/CinetPay dans ce repo).

## Multi-événements

EventFlow n'est pas un site mono-événement : c'est une **plateforme**. La page d'accueil expose la marque + les statistiques globales (50k+ participants/an, 8 villes, 200+ speakers) et liste l'ensemble des événements à venir avec leur propre identité visuelle.

**6 événements gérés :**

| Événement | Ville | Catégorie |
|-----------|-------|-----------|
| EventFlow Abidjan 2026 | Abidjan | Festival (3 jours) |
| Nuit Algorithmique Dakar | Dakar | Soirée |
| Startup Weekend Abidjan | Abidjan | Hackathon |
| Immersive Africa | Abidjan | Exposition |
| Gaming Summit Accra | Accra | Conférence |
| Cyber Defense West Africa | Abidjan | CTF |

Chaque événement possède sa **propre billetterie autonome** avec ses types de billets, prix, et flux d'achat. La page `/billetterie` est dédiée au flagship (EventFlow Abidjan 2026), tandis que les autres événements ont leur billetterie sur leur page de détail.

## Architecture

```
EventFlow/
├── public/                       # Assets statiques
├── src/
│   ├── App.vue                   # Layout root + router-view
│   ├── main.js                   # Bootstrap Vue + Router
│   ├── style.css                 # Tailwind + thème dark/light (CSS vars)
│   ├── components/
│   │   ├── NavBar.vue            # Navigation + theme toggle
│   │   └── FooterSection.vue     # Footer + newsletter + Groupe Prestige
│   ├── composables/
│   │   ├── useTheme.js           # Dark/light toggle + localStorage
│   │   ├── useCountdown.js       # Countdown live
│   │   └── useIntersectionObserver.js # Fade-in au scroll + fallback
│   ├── data/
│   │   └── event.js              # Source de vérité (events, speakers...)
│   ├── pages/                    # 11 pages (1 fichier = 1 route)
│   └── router/
│       └── index.js              # 13 routes + catch-all 404
├── index.html
├── package.json
└── vite.config.js
```

### Sources de vérité (`src/data/event.js`)

| Constante | Description |
|-----------|-------------|
| `EVENT` | Métadonnées du flagship event |
| `PLATFORM` | Positionnement plateforme (tagline, piliers) |
| `PLATFORM_STATS` | Stats agrégées (50k+, 8 villes...) |
| `STATS` | Stats du flagship |
| `SPEAKERS` | 8 speakers (bios complètes) |
| `SCHEDULE` | Programme 3 jours |
| `TICKETS` | Pass du flagship |
| `EVENTS_LIST` | 6 événements avec leurs **propres tickets** |
| `GALLERY_ITEMS` | 12 photos (Unsplash) |
| `SPONSORS` | 12 sponsors (platinum/gold/silver) |
| `FAQ` | 8 questions générales |
| `TESTIMONIALS` | 4 témoignages |
| `GROUPE_PRESTIGE` | Info éditeur (mission, équipe, stats) |

Modifier ce fichier = modifier l'ensemble du site.

## Pages (routes)

| Route | Page |
|-------|------|
| `/` | Accueil (hero, prochain événement, calendrier, témoignages, sponsors) |
| `/evenements` | Calendrier filtrable + featured |
| `/evenements/:id` | Détail + billetterie scopée à l'événement |
| `/billetterie` | Préinscription EventFlow Abidjan |
| `/programme` | Programme 3 jours flagship |
| `/speakers` | Line-up complet |
| `/galerie` | Photos avec lightbox |
| `/a-propos` | Groupe Prestige |
| `/contact` | Formulaire + FAQ |
| `/mentions-legales` | Éditeur, hébergement |
| `/cgv` | CGV (8 articles) |
| `/confidentialite` | RGPD + loi ivoirienne |
| `/cookies` | Politique cookies |
| `/*` | NotFoundPage (404) |

## Personnalisation

### Changer la couleur d'accent

Dans `src/style.css` :

```css
@theme {
  --color-accent: #FF006E;        /* couleur principale */
  --color-accent-dark: #D90059;   /* hover/dark */
  --color-accent-light: #FF3D8E;  /* gradients */
}
```

### Ajouter un événement

Ajouter une entrée dans `EVENTS_LIST` (`src/data/event.js`). L'événement apparaît automatiquement dans la liste, les filtres et a sa propre URL `/evenements/:id`.

### Changer le thème par défaut

Dans `src/composables/useTheme.js` :

```js
const isDark = ref(true)  // false pour light par défaut
```

## Crédits

- **Design** : inspiré de [We Love Ya Festival](https://www.weloveyafestival.com/) (énergie festival) et [Lusion](https://lusion.co/) (typographie + animations)
- **Photos** : [Unsplash](https://unsplash.com)
- **Polices** : [Inter](https://rsms.me/inter/)
- **Développement** : Groupe Prestige · 2026
- **Localisation** : Cocody, Abidjan, Côte d'Ivoire

---

© 2026 EventFlow par Groupe Prestige. Tous droits réservés.
