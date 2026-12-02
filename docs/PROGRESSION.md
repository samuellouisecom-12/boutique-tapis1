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
| 7 | Page d'accueil | ✅ à vérifier avec de vrais produits | étape 3 |
| 8 | Pages collections | ✅ à vérifier avec de vrais produits et filtres | étape 4 |
| 9 | Page produit | ✅ à vérifier avec de vrais produits | étape 5 |
| 10 | Interactions immersives | ✅ | étape 6 |
| 11 | Panier | ✅ à vérifier dans la boutique | étape 7 |
| 12 | Pages informatives | ✅ textes [À REMPLACER] à rédiger | étape 8 |
| 13 | Optimisation mobile | ✅ | étape 9 |
| 14 | SEO | ✅ | étape 9 |
| 15 | Performances | ✅ à mesurer sur la boutique (Lighthouse) | étape 9 |
| 16 | Tests fonctionnels | ✅ boutique réelle testée, panier compris | voir journal |
| 17 | Corrections finales | ✅ audit accessibilité, mouvement, code ; reste : contenus du propriétaire | voir journal |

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

### 2 décembre 2026 — Étape 7 (page d'accueil)
`templates/index.json` : 10 sections, toutes modifiables (blocs, presets, réglages en français, schéma de couleurs et espacement par section).
1. `tapis-hero` — image ordinateur + mobile (`<picture>`), **seul H1 de la page**, 2 boutons, 7 positions de texte, hauteur 60–100 %, voile réglable, image chargée en priorité (`fetchpriority="high"`), apparition douce du texte uniquement (l'image LCP n'est pas masquée).
2. `tapis-reassurance` — 4 engagements configurables, icônes fines (`snippets/tapis-icon.liquid`), rappel « aucune promesse non confirmée ».
3. `tapis-collections` — vraies collections (blocs), composition éditoriale (2 grandes + rangées de 3) ou grille, nombre de tapis, zoom discret, défilement au doigt sur mobile.
4. `tapis-rug-rail` — **galerie immersive** : tapis suspendus à une tringle, mise en lumière (halo chaud) + élévation + inclinaison souris + léger balancement, défilement horizontal aimanté, flèches (souris), clavier (←/→), agrandissement en `<dialog>` natif avec prix et lien vers la fiche. Mobile : la pièce au centre s'allume. Testé sur maquette (ordinateur 800 px, mobile 375 px) : OK, aucun débordement.
5. `tapis-featured-products` — collection choisie, 4 colonnes / 2 sur mobile, carte `snippets/tapis-product-card.liquid` (2e photo au survol, prix réel via `price` de Dawn, pastilles de coloris réelles, dimensions).
6. `tapis-rooms` — 5 pièces (Salon, Chambre, Salle à manger, Bureau, Entrée), photo + collection liée, mosaïque sur ordinateur, défilement au doigt sur mobile.
7. `tapis-brand-story` — composition asymétrique (photo + photo de détail facultative), textes du cahier des charges.
8. `tapis-size-guide` — 5 dispositions illustrées en SVG (`snippets/tapis-room-illustration.liquid`) ou image personnalisée, bouton vers le guide.
9. `tapis-reviews` — **désactivée** ; bloc d'application d'avis ou avis réels saisis à la main ; aucune donnée structurée de note.
10. `tapis-newsletter` — fond beige, `{% form 'customer' %}`, messages succès/erreur accessibles.
- Textes de l'interface : clés `tapis.*` dans `locales/fr.json` et `locales/en.default.json`.
- `theme check` : 0 erreur, 9 avertissements Dawn (aucun nouveau).

### 2 décembre 2026 — Étape 8 (pages collections)
- `templates/collection.json` : `tapis-collection-header` + grille Dawn `main-collection-product-grid` étendue (24 tapis par page, 3 colonnes / 2 sur mobile, filtres en colonne latérale).
- `tapis-collection-header` (remplace `main-collection-banner`) : fil d'Ariane Accueil › Collections › collection, **H1 unique** (titre de la collection), description éditoriale, nombre de tapis, photo de la collection (facultative, chargée en priorité).
- `snippets/tapis-breadcrumbs.liquid` : `nav` + `ol`, `aria-current="page"`, données structurées `BreadcrumbList` (JSON-LD).
- Grille : cartes `tapis-product-card` (2e photo, pastilles de coloris réelles, dimensions) à la place de `card-product` ; les identifiants de Dawn (`#product-grid`, `#ProductGridContainer`) sont conservés, donc filtres, tri et pagination en AJAX fonctionnent comme dans Dawn, avec des URL de filtres natives (`?filter.v.option.coloris=…`).
- `assets/tapis-collection.css` : filtres restylés (intitulés en petites capitales, cases de 44 px, coche olive, filtres actifs en pastilles), colonne de filtres **collante** sur ordinateur, bouton **« Filtrer et trier » fixe en bas d'écran** sur mobile (au-dessus de la zone de sécurité de l'iPhone).
- `templates/list-collections.json` → `tapis-list-collections` : H1, introduction, fil d'Ariane, grille des vraies collections (photo, nom, nombre de tapis), tri et colonnes réglables, pagination.
- Testé sur maquette (1440 px et 375 px) : colonne latérale + 3 colonnes, pastille fixe sur mobile.
- `theme check` : 0 erreur, 9 avertissements Dawn (aucun nouveau).

### 2 décembre 2026 — Étape 9 (page produit)
`templates/product.json` : fiche + Détails et textures + Guide d'entretien + Guide des dimensions + Recommandations + Vus récemment.
- `tapis-main-product` : 60 / 40 sur ordinateur, colonne d'informations collante ; galerie au doigt avec compteur sur mobile ; zoom plein écran (`<dialog>`).
- **Aperçu interactif** : tapis posé au sol (ou de face), inclinaison à la souris uniquement, reflet, ombre ; **vraie photo/texture de la variante** avec fondu ; **proportions et taille réelles** de la dimension choisie, à l'échelle des autres formats.
- Coloris en pastilles rondes (nom affiché, contour sur l'actif, barre diagonale si épuisé) ; dimensions en boutons ; « Quel format choisir ? » compare à l'échelle les formats du produit et renvoie au guide.
- Changement de variante sans rechargement : prix (et prix barré), disponibilité, bouton, identifiant du formulaire, URL `?variant=`, paiement fractionné.
- Ajout au panier : vrai formulaire `product` + `product-form.js` de Dawn → panier latéral et compteur rond ; états chargement / « Ajouté au panier » / erreur / épuisé. Barre d'achat fixe en bas sur mobile quand le bouton principal n'est plus visible.
- Blocs : accordéons (Description, Composition, Dimensions, Épaisseur, Entretien, Origine, Livraison et retours) alimentés par les métachamps et masqués s'ils sont vides ; réassurance ; texte ; applications.
- Données structurées produit de Shopify conservées + fil d'Ariane ; H1 unique.
- Recommandations Shopify natives ; « Vus récemment » mémorisé dans le navigateur (aucune application, aucun cookie).
- Testé sur maquette (1440 px et 375 px) : proportions, fondu entre coloris, prix, épuisé, URL, dialogues (focus rendu), barre fixe, aucun débordement.
- `theme check` : 0 erreur, 9 avertissements Dawn (aucun nouveau).

### 2 décembre 2026 — Étape 10 (interactions immersives)
Déjà en place : galerie suspendue (rail), aperçu produit 3D, inclinaison souris, zooms discrets, menus, apparitions au défilement (Dawn).
- Hero : profondeur au défilement en CSS seul (`animation-timeline: view()`), sans JavaScript ; ignorée par les navigateurs qui ne la gèrent pas, coupée si mouvement réduit ou animations désactivées.
- Cartes produits : la 2e photo apparaît aussi au clavier (`:focus-within`), rien n'exige la souris.
- Aperçu Shopify : le thème de développement (id 213959737682) est envoyé, mais `shopify theme dev` s'arrête avec « lost its lock » quelques secondes après le démarrage (voir actions propriétaire).

### 2 décembre 2026 — Étape 11 (panier)
Le fonctionnement reste celui de Dawn (photo, nom, options dont la dimension, quantité modifiable, suppression, prix, sous-total, frais et taxes réels, commande) ; checkout non modifié.
- `assets/tapis-cart.css` : panier latéral premium (titre Fraunces + nombre d'articles, vignettes 4:5, lignes aérées, cibles de 44 px, pied fixe, fond flouté) et page panier assortie.
- Bouton « Passer la commande » en vert olive ; lien « Voir le panier » (réglage) ; message de réassurance facultatif sous le bouton (Paramètres du thème → Panier).
- Page panier : un seul H1 (le message « panier vide » devient un H2).

### 2 décembre 2026 — Étape 12 (pages informatives)
Nouvelles sections réutilisables (`assets/tapis-pages.css`) : `tapis-page-header` (H1, intro, grande photo, fil d'Ariane), `tapis-page-content` (texte de la page Shopify), `tapis-text-columns`, `tapis-faq` (accordéons + données structurées FAQPage, questions « [À REMPLACER] » exclues), `tapis-contact` (formulaire natif : nom, e-mail, n° de commande facultatif, sujet, message ; coordonnées configurables), `tapis-cta` (invitation).
Modèles : `page.about` (photo, philosophie, importance du tapis, approche de sélection, inspirations et valeurs, invitation), `page.contact` (+ FAQ), `page.faq`, `page.size-guide` (dispositions illustrées, mesure en 3 étapes, texte, FAQ), `page.materials`, `page.shipping`, `page` (par défaut).
Tous les textes provisoires sont marqués [À REMPLACER] ; aucun atelier, fondateur, origine ni engagement inventé. Mentions légales, CGV et confidentialité : pages de règles natives de Shopify (Paramètres → Règles), liées dans le footer.
Testé sur maquette (contact + FAQ, 1440 et 375 px) : aucun débordement.

### 2 décembre 2026 — Étapes 13 à 15 (mobile, SEO, performances)
- Mobile : test automatique sur maquettes (fiche produit, collection, contact, galerie suspendue) à 375, 390, 430, 768, 1024, 1440 et 1920 px → aucun débordement horizontal. Cibles tactiles ≥ 44 px, barre d'achat et bouton « Filtrer » fixes en bas, galeries au doigt, rien n'exige le survol.
- Recherche : résultats en cartes tapis (pastilles, dimensions), mêmes filtres et grille que les collections.
- SEO : un seul H1 par modèle (hero, collection, liste, produit, pages, panier, recherche) ; fil d'Ariane + BreadcrumbList ; données structurées produit natives de Shopify (prix, dispo, variantes) ; FAQPage uniquement avec de vraies réponses ; aucune note ni avis inventé ; canonique, title, description et Open Graph de Dawn conservés ; textes alternatifs = ceux des médias Shopify ; aucun traceur ajouté.
- Performances : CSS et JS chargés uniquement par les sections qui les utilisent, JS en `defer` ; image LCP en `fetchpriority="high"` (hero, aperçu produit, photo de collection) ; autres images en lazy-load avec `srcset` ; polices en `font-display: swap` et préchargées (Dawn) ; aucune dépendance externe. Total des fichiers tapis-* ≈ 130 Ko non compressés, répartis par page. Mesure Lighthouse à faire sur la boutique.

### 2 décembre 2026 — Aperçu Shopify : erreur « lost its lock » résolue
Cause : le dossier `~/Documents` est synchronisé par iCloud Drive ; iCloud modifie la date du verrou `.shopify/dev/*.lock` environ 3 s après sa création, ce que Shopify CLI interprète comme une perte de verrou (test reproduit hors CLI).
Correctif : `.shopify` (dossier technique de la CLI, ignoré par Git) est devenu un lien vers `.shopify.nosync`, qu'iCloud ne synchronise pas. Le projet reste à sa place.
Recommandation : à terme, déplacer le dépôt hors d'iCloud (ex. `~/Developer/boutique-tapis1`), iCloud pouvant aussi perturber Git.

### 2 décembre 2026 — Étape 16 (tests sur la vraie boutique)
Aperçu `shopify theme dev` sur le thème de développement (jamais publié). Testé à 375, 390, 768, 1024, 1440 et 1920 px : accueil, collection, fiche produit, panier, recherche, liste des collections, contact → un seul H1 et aucun débordement horizontal.
- Collection : en-tête, fil d'Ariane, nombre de tapis, les 8 filtres de Search & Discovery affichés (Disponibilité, Prix, Catégorie, Couleur, Taille, Style, Matériau, Forme), tri, carte produit ; bouton « Filtrer » fixe sur mobile.
- Fiche produit (Tapis de test) : changement de taille → aperçu redimensionné à l'échelle (120 × 170 → 240 × 340 cm), URL `?variant=`, libellés, disponibilité mis à jour ; barre fixe mobile.
- Corrections : croix de fermeture visible à côté de la loupe (en-tête) ; icônes menu/croix superposées dans le menu mobile ; fil d'Ariane sans style sur la fiche produit (CSS désormais chargé par le snippet, `tapis-breadcrumbs.css`) ; « Page d'accueil » (collection frontpage) exclue du fil d'Ariane ; coloris sans visuel → boutons texte au lieu de pastilles vides ; barre d'achat fixe et bouton « Filtrer » masqués quand le menu, le panier ou la recherche sont ouverts.
- Panier (après ajout de stock) : ajout depuis la fiche (Gris / 160 × 230 cm) → panier latéral ouvert avec la bonne variante, pastille du panier à jour, bouton « Ajouté au panier » ; page panier : quantité modifiée (2 → total 498 €), suppression → panier vide et pastille retirée ; panier latéral vérifié à 390 px.
- Corrections : virgule parasite après la valeur d'option dans le panier latéral (héritée de Dawn) supprimée ; cartes produits : coloris sans visuel → « 4 coloris » (ou les noms si 3 ou moins) au lieu de pastilles grises vides.
- Le bandeau de cookies de Shopify réapparaît à chaque page en local (127.0.0.1) : comportement de l'aperçu, pas du thème.

### 2 décembre 2026 — Étape 17 (corrections finales)
- Console : aucune erreur JavaScript du thème. Seule erreur : le composant compte client de Shopify cherche le menu « customer-account-main-menu », absent de la boutique (voir actions propriétaire).
- Accessibilité (accueil, collection, produit, contact) : aucune image sans texte alternatif, aucun bouton ou lien sans nom, aucun champ sans étiquette, aucun saut de niveau de titre, un seul H1, langue `fr` ; focus clavier visible (contour 2 px) sur coloris, dimensions, accordéons et zoom ; contrastes conformes AA sur collection, produit et contact (sur l'accueil, textes posés sur photos : à revérifier avec les vraies photos).
- Liens légaux du footer agrandis à 24 px de haut (cible tactile minimale WCAG 2.5.8).
- Mouvement : règle globale « mouvement réduit » + classe équivalente si les animations sont désactivées dans les réglages ; inclinaison, parallaxe et rail suspendu réservés à la souris ; effets de survol limités aux appareils qui les gèrent.
- Code : aucun TODO, `console.log` ni code de débogage ; deux icônes inutilisées supprimées (`tapis-icon-arrow.svg`, `tapis-icon-chevron.svg`).
- README : présentation du projet en tête (les notes de Dawn restent en dessous).
- Non vérifiable en local : la page 404 (l'aperçu CLI répond 401) ; à contrôler via le lien de prévisualisation.

## Décisions prises
- ✅ 2 décembre 2026 — Gris taupe passé de `#77736B` à **`#6F6B63`** (4,87:1 sur ivoire, AA). Sur beige : grand texte uniquement.

## Décisions en attente
- Nom de la marque et logo : non fournis (le thème utilise le nom de la boutique Shopify).

## Actions à faire par le propriétaire (plus tard)
- Navigation : créer le menu « customer-account-main-menu » (Boutique en ligne → Navigation) ou le laisser tel quel — le compte client Shopify utilise alors ses liens par défaut.
- Avant mise en ligne : remplacer tous les [À REMPLACER], choisir les photos, mesurer Lighthouse sur le lien de prévisualisation, vérifier la page 404, puis seulement publier (sur votre décision).
- Coloris : pour des pastilles colorées, définir une nuance par valeur (catégorie de produit + métachamp couleur Shopify) ou associer une photo à chaque variante ; sinon le thème affiche des boutons texte (fiche) et « N coloris » (cartes).
- Aperçu à l'échelle : renseigner `tapis.texture_variante` (photo du tapis vu de dessus) sur chaque variante ; à défaut, la photo de la variante ou du produit est utilisée, et une photo de pièce rend l'aperçu peu lisible.
- Collections : renseigner pour chacune une description éditoriale et une photo (Produits → Collections).
- Créer les métachamps listés dans `docs/DESIGN-SYSTEM.md` (Paramètres → Données personnalisées), dont `tapis.texture_variante` sur les variantes (photo du tapis vu de dessus pour chaque coloris).
- Nommer les options des produits « Coloris » et « Dimensions » avec des valeurs du type « 160 × 230 cm » ; associer à chaque variante la photo de son coloris.
- Fiche produit (Personnaliser) : remplacer les textes [À REMPLACER] des blocs Réassurance et « Livraison et retours », renseigner les liens du guide des tailles et du guide d'entretien.
- Connecter GitHub à Shopify sur un **thème non publié** (jamais sur le thème en ligne).
- Menus (Boutique en ligne → Navigation) : `main-menu` avec Tous les tapis · Collections · Styles · Matières · Guide des tailles · Notre univers (sous-liens vers les collections pour le mega menu) ; un menu dédié « Collections » et « Aide et informations » pour le footer (par défaut : `main-menu` et `footer`).
- Pages (Boutique en ligne → Pages) : créer « À propos » (modèle `about`), « Contact » (`contact`), « FAQ » (`faq`), « Guide des tailles » (`size-guide`), « Guide des matières » (`materials`), « Livraison et retours » (`shipping`) ; rédiger les textes [À REMPLACER] ; renseigner les coordonnées du formulaire de contact.
- Règles (Paramètres → Règles) : mentions légales, CGV, confidentialité, expédition, remboursement.
- Paramètres du thème → Informations sur la marque : titre et texte de présentation du footer.
- Accueil (Personnaliser) : choisir les photos (hero ordinateur + mobile, pièces, marque), les collections des blocs « Collections » et « Inspiration par pièce », et les liens des boutons « Explorer notre univers », « Découvrir notre univers » et « Consulter le guide complet » (pages créées à l'étape 12).
