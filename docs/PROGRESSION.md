# Progression du projet

Légende : ✅ terminé · 🔄 en cours · ⏳ à faire · ⚠️ décision en attente

## Référence
- Dawn 16.2.0 de base : `shopify theme check` → **0 erreur, 9 avertissements** (tous d'origine Dawn : `OrphanedSnippet`, `VariableName`, `UnusedAssign`, `LiquidComplexity`, `UndefinedObject`). Objectif : ne jamais en ajouter.

## Étapes
| # | Étape | État | Commit |
|---|---|---|---|
| 1 | Vérification de l'environnement | ✅ Node 26.14.0, npm 11.21.3, Shopify CLI 5.1.0 (nvm), Git 2.50.1 | — |
| 2 | Récupération de Dawn | ✅ Dawn 16.2.0 sur `main` | `85af7a9` |
| 3 | Configuration du projet local | ✅ branche `dev`, `CLAUDE.md`, `docs/` | étape 1 |
| 4 | Design system | ✅ `docs/DESIGN-SYSTEM.md`, `tapis-base.css`, `tapis-3d.css`, `tapis-tilt.js` | étape 1 |
| 5 | Réglages globaux | ✅ palette, typos, espacements, formes, mouvement, options de variantes | étape 1 |
| 6 | Header et footer | ✅ à vérifier en prévisualisation | étape 2 |
| 7 | Page d'accueil | ⏳ | |
| 8 | Pages collections | ⏳ | |
| 9 | Page produit | ⏳ | |
| 10 | Interactions immersives | ⏳ | |
| 11 | Panier | ⏳ | |
| 12 | Pages informatives | ⏳ | |
| 13 | Optimisation mobile | ⏳ | |
| 14 | SEO | ⏳ | |
| 15 | Performances | ⏳ | |
| 16 | Tests fonctionnels | ⏳ | |
| 17 | Corrections finales | ⏳ | |

## Journal
### 2 décembre 2026 — Étapes 1 à 5
- Dawn 16.2.0 importé (sans `.github`), branche `dev`.
- `config/settings_schema.json` : nouveau groupe « Palette de la marque » (8 couleurs), tailles de texte (H1/H2 ordinateur et mobile, texte, navigation, interlignage, espacement des titres), espacements (sections, marges), arrondi maison, effets (animations, 3D, inclinaison, durée, zoom), groupe « Variantes de produit » (noms d'options, unité). `page_width` : pas de 20 px, défaut 1440.
- `config/settings_data.json` : polices Fraunces/Manrope, 5 schémas de couleurs de la marque, arrondis 4 px (médias 2 px), ombres à 0, panier en tiroir.
- `layout/theme.liquid` : classes `tapis-motion-off` / `tapis-3d-off`, texte en charbon plein, chargement de `tapis-variables` + `tapis-base.css`.
- `theme check` : 0 erreur, 9 avertissements Dawn (aucun nouveau).

### 2 décembre 2026 — Étape 6 (header et footer)
Principe : **extension** des sections Dawn (pas de réécriture) pour garder intacts le compteur panier, la recherche prédictive, le compte client et Shopify Markets.
- Header (`sections/header.liquid`) : mega menu par défaut ; header **transparent** sur la 1re section de l'accueil (texte clair/foncé, logo alternatif facultatif), opaque au défilement, au survol, au focus et à l'ouverture d'un menu ; logo plus en `<h1>` (le H1 de l'accueil sera celui du hero) ; icônes fines `tapis-icon-*.svg` ; compteur panier rond olive.
- Mega menu (`snippets/header-mega-menu.liquid` + `tapis-mega-card.liquid`) : colonne de photos via blocs « Photo du mega menu » (rubrique, photo, collection, titre, légende, lien) ou, à défaut, photos des collections liées ; ouverture au survol à la souris (`assets/tapis-header.js`), clic/clavier/Échap conservés.
- Menu mobile : tiroir latéral Dawn restylé (Fraunces, 88 vw max 420 px).
- Barre d'annonce : charbon, majuscules espacées, message neutre (« Découvrez nos nouvelles collections »).
- Footer : bloc « Newsletter (colonne) » (`{% form 'customer' %}`), 4 colonnes marque / collections / aide / newsletter sur fond beige ; moyens de paiement réels (`shop.enabled_payment_types`), politiques Shopify, sélecteurs pays/devise et langue ; mention « Optimisé par Shopify » désactivable (masquée par défaut).
- `theme check` : 0 erreur, 9 avertissements Dawn (aucun nouveau).

## Décisions prises
- ✅ 2 décembre 2026 — Gris taupe passé de `#77736B` à **`#6F6B63`** (4,87:1 sur ivoire, AA). Sur beige : grand texte uniquement.

## Décisions en attente
- Nom de la marque et logo : non fournis (le thème utilise le nom de la boutique Shopify).

## Actions à faire par le propriétaire (plus tard)
- Lancer la prévisualisation : `shopify theme dev --store <boutique>.myshopify.com`.
- Installer l'app gratuite **Shopify Search & Discovery** (filtres), à l'étape « collections ».
- Créer les métachamps listés dans `docs/DESIGN-SYSTEM.md`, à l'étape « page produit ».
- Connecter GitHub à Shopify sur un **thème non publié** (jamais sur le thème en ligne).
- Menus (Boutique en ligne → Navigation) : `main-menu` avec Tous les tapis · Collections · Styles · Matières · Guide des tailles · Notre univers (sous-liens vers les collections pour le mega menu) ; un menu dédié « Collections » et « Aide et informations » pour le footer (par défaut : `main-menu` et `footer`).
- Paramètres du thème → Informations sur la marque : titre et texte de présentation du footer.
