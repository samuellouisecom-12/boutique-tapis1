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
| 6 | Header et footer | ⏳ | |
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

## Décisions en attente
- ⚠️ **Gris taupe `#77736B`** : contraste 4,33:1 sur ivoire, sous le seuil AA (4,5:1) pour le petit texte. Proposition : `#6F6B63` (4,87:1 sur ivoire ; reste insuffisant sur beige, 4,19:1) pour les petits textes, ou réserver le taupe aux textes ≥ 18,66 px en gras ou ≥ 24 px. Pas de changement sans accord.
- Nom de la marque et logo : non fournis (le thème utilise le nom de la boutique Shopify).

## Actions à faire par le propriétaire (plus tard)
- Lancer la prévisualisation : `shopify theme dev --store <boutique>.myshopify.com`.
- Installer l'app gratuite **Shopify Search & Discovery** (filtres), à l'étape « collections ».
- Créer les métachamps listés dans `docs/DESIGN-SYSTEM.md`, à l'étape « page produit ».
- Connecter GitHub à Shopify sur un **thème non publié** (jamais sur le thème en ligne).
