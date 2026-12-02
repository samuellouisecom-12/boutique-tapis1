# CLAUDE.md — Thème Shopify « Boutique de tapis haut de gamme »

À lire en premier à chaque session (y compris après un compactage de contexte).
Références détaillées : `docs/CAHIER-DES-CHARGES.md`, `docs/DESIGN-SYSTEM.md`, `docs/PROGRESSION.md`.

## Projet
- Thème Shopify Online Store 2.0 basé sur **Dawn 16.2.0** officiel (commit `85af7a9` sur `main`).
- Dépôt GitHub privé : `samuellouisecom-12/boutique-tapis1`. Clone local : `~/Documents/boutique-tapis1`.
- Branche de travail : **`dev`**. `main` = Dawn d'origine tant que le propriétaire n'a rien décidé d'autre.
- Le propriétaire n'est pas développeur : tout doit être réglable dans l'éditeur, libellés **en français**.

## Règles impératives (ne jamais enfreindre)
1. **Aucun `git push`** sans accord explicite du propriétaire. **Aucune publication** de thème en production sans autorisation explicite.
2. Liquid + CSS natif + JavaScript vanilla uniquement. Pas de React/JSX/Tailwind/build/dépendance externe/app payante.
3. CSS et JS dans `assets/`, JS toujours en `defer` (ou `type="module"`), et **chargé uniquement par les sections qui en ont besoin**.
4. Chaque section : `{% schema %}` complet, blocks pour les éléments répétés, `presets`, réglages en français.
5. Vraies données Shopify uniquement : produits, collections, variantes, métachamps, recommandations. Rien en dur.
6. **Ne rien inventer** : pas de faux avis/notes/noms, pas de comptes à rebours, pas de fausses notifications, pas de caractéristiques techniques, d'origine, de fabrication, d'atelier, de fondateur ni d'engagement environnemental. Textes provisoires marqués **[À REMPLACER]**.
7. Aperçu 3D produit : **vraie photo/texture de la variante**, jamais de recoloration CSS.
8. Animations 200–500 ms, coupées par `prefers-reduced-motion` et par le réglage global ; inclinaison souris désactivée sur tactile (`(hover: hover) and (pointer: fine)` requis).
9. Accessibilité : focus visible, navigation clavier, `aria-*` corrects, contraste, cibles tactiles ≥ 44 px, un seul H1 par page.
10. Après chaque étape : `shopify theme check` (0 erreur, pas de nouvel avertissement), mise à jour de `docs/PROGRESSION.md`, commit local.

## Conventions de code
- Préfixe **`tapis-`** pour tous les fichiers, classes CSS, variables CSS (`--tapis-*`) et réglages (`tapis_*`) ajoutés, afin de les distinguer de Dawn.
- On **réutilise** les variables Dawn quand elles existent (`--buttons-radius`, `--media-radius`, `--page-width`, `--font-heading-family`, schémas de couleurs…) plutôt que de les dupliquer.
- Fichiers Dawn modifiés : modification minimale et commentée `{% comment %} tapis: … {% endcomment %}`.
- CSS : mobile d'abord, points de rupture Dawn (`750px`, `990px`), tailles fluides via `clamp()`.

## Outils
- Node, npm et Shopify CLI sont installés via **nvm** : dans un shell non interactif, préfixer avec
  `export PATH=$HOME/.nvm/versions/node/v26.14.0/bin:$PATH`.
- Vérification : `shopify theme check` (référence Dawn de base : 0 erreur, 9 avertissements d'origine Dawn).
- Prévisualisation : `shopify theme dev --store <boutique>.myshopify.com` (crée un thème de développement non publié).

## Décisions validées (2 décembre 2026)
- Polices via `font_picker` : Fraunces (`fraunces_n4`) et Manrope (`manrope_n4`), toutes deux dans la bibliothèque Shopify.
- Noms d'options de variantes configurables : coloris = « Coloris, Couleur » ; dimensions = « Taille, Dimensions ».
- Pastilles de coloris : swatches natifs Shopify (couleur/image sur la valeur d'option), repli réglable.
- Filtres de collection : filtres natifs via l'app gratuite **Shopify Search & Discovery** (à installer par le propriétaire).
- Métachamps produits : définitions documentées dans `docs/DESIGN-SYSTEM.md`, créées par le propriétaire ; accordéons masqués si vides.
- Pages légales = politiques Shopify (admin), simplement liées par le thème.
- Mega menu : piloté par des blocks du header (image + collection par entrée).
- Gris taupe : `#6F6B63` (au lieu de `#77736B`, pour le contraste AA). Sur fond beige, petits textes secondaires en charbon.
- Avis clients : section désactivée par défaut, conteneur pour bloc d'app ; aucune note dans les données structurées.
