# Design system — Boutique de tapis

Source de vérité des valeurs : **réglages du thème** (Éditeur → Paramètres du thème).
Le code lit ces réglages via `snippets/tapis-variables.liquid`, qui les expose en variables CSS `--tapis-*`.

## Fichiers
| Fichier | Rôle | Chargé |
|---|---|---|
| `snippets/tapis-variables.liquid` | Réglages → variables CSS `--tapis-*` | Toutes les pages (`layout/theme.liquid`) |
| `assets/tapis-base.css` | Typographie, boutons, conteneurs, utilitaires, sélecteurs, mouvement | Toutes les pages, après `base.css` |
| `assets/tapis-3d.css` | Primitives de profondeur (`.tapis-stage`, `.tapis-rug`…) | Uniquement les sections 3D |
| `assets/tapis-tilt.js` | Inclinaison à la souris des `[data-tapis-tilt]` | Uniquement les sections 3D, en `defer` |

## Couleurs
| Réglage (groupe « Palette de la marque ») | Variable | Défaut | Usage |
|---|---|---|---|
| Fond principal — ivoire chaud | `--tapis-color-ivoire` | `#F7F5F0` | Fond dominant |
| Fond secondaire — beige naturel | `--tapis-color-beige` | `#EAE4DA` | Newsletter, fonds d'images, alternance |
| Texte principal — noir charbon | `--tapis-color-text` | `#252521` | Texte, boutons principaux |
| Texte secondaire — gris taupe | `--tapis-color-text-muted` | `#6F6B63` (cahier des charges : `#77736B`, foncé pour l'accessibilité) | Sur-titres, légendes, bordures de champs |
| Accent — vert olive | `--tapis-color-accent` | `#626B52` | Bouton d'achat, compteur panier, focus, états actifs (parcimonie) |
| Accent secondaire — brun terre | `--tapis-color-accent-2` | `#A58A70` | Décoratif uniquement |
| Bordures | `--tapis-color-border` | `#DDD8CF` | Séparateurs, pilules au repos |
| Blanc | `--tapis-color-white` | `#FFFFFF` | Champs, texte sur accent |

### Schémas de couleurs Dawn (préréglés)
| Schéma | Fond | Texte | Bouton | Usage |
|---|---|---|---|---|
| scheme-1 | Ivoire | Charbon | Charbon / ivoire | **Par défaut** |
| scheme-2 | Beige | Charbon | Charbon / beige | Sections d'alternance, newsletter |
| scheme-3 | Olive | Blanc | Ivoire / charbon | Bandeau d'accent ponctuel |
| scheme-4 | Charbon | Ivoire | Ivoire / charbon | Sections sombres, footer possible |
| scheme-5 | Blanc | Charbon | **Olive** / blanc | Zones où le bouton doit être olive |

### Contrastes mesurés (WCAG 2.2)
| Texte \ fond | Ivoire | Beige | Blanc |
|---|---|---|---|
| Charbon | 14,1 ✅ | 12,2 ✅ | 15,4 ✅ |
| Gris taupe `#6F6B63` (retenu) | 4,87 ✅ | **4,19 ⚠️** | 5,30 ✅ |
| Gris taupe `#77736B` (d'origine) | 4,33 ⚠️ | 3,73 ⚠️ | 4,72 ✅ |
| Olive | 5,15 ✅ | 4,44 ⚠️ | 5,61 ✅ |
| Brun terre | 2,98 ❌ | 2,57 ❌ | 3,25 ❌ |
| Blanc sur olive | 5,61 ✅ | | |

⚠️ = conforme uniquement pour le **grand texte** (≥ 24 px, ou ≥ 18,66 px en gras) ou les éléments d'interface (≥ 3:1).
Règles appliquées :
- Gris taupe : **`#6F6B63` retenu (décision du 2 décembre 2026)**. Conforme AA sur ivoire et blanc. Sur beige (4,19:1), réservé au grand texte ; les petits textes secondaires sur beige passent en charbon.
- Olive sur beige : jamais pour du petit texte.
- Brun terre : jamais pour du texte, uniquement des filets et ornements.
- Bordure `#DDD8CF` : décorative seulement. Les champs de formulaire utilisent le taupe (≥ 3:1).

## Typographie
| Élément | Police | Taille | Réglage |
|---|---|---|---|
| H1 / `.h0` / `.hxl` | Fraunces (`fraunces_n4`) | 38 → 68 px (fluide 375 → 1440 px) | `tapis_h1_mobile` / `tapis_h1_desktop` (34–44 / 56–76) |
| H2 | Fraunces | 30 → 42 px | `tapis_h2_mobile` / `tapis_h2_desktop` (26–34 / 36–48) |
| H3 | Fraunces | 20 → 26 px | fixe |
| H4 | Fraunces | 18 px | fixe |
| Texte courant | Manrope (`manrope_n4`) | 16 px | `tapis_body_size` (15–17) |
| Petit texte | Manrope | texte − 2 px | dérivé |
| Navigation, boutons | Manrope gras | 14 px | `tapis_nav_size` (13–15) |
| Sur-titre `.tapis-eyebrow` | Manrope gras, majuscules, +0,18 em | 12 px | fixe |

Interlignage texte : 1,7 (`tapis_line_height`). Titres : 1,12, espacement des lettres −0,001 em (`tapis_heading_letter_spacing`).
Le gras de Manrope (`--font-body-weight-bold`) est calculé par Dawn (poids + 300).

## Mise en page et espacements
| Variable | Mobile | Tablette (≥ 750) | Ordinateur (≥ 990) | Réglages |
|---|---|---|---|---|
| `--tapis-page-width` | 1440 px | | | `page_width` (Dawn, pas de 20) |
| `--tapis-gutter` (marges latérales) | 20 px | moyenne | 48 px | `tapis_gutter_mobile` / `_desktop` |
| `--tapis-section-space` | 64 px | moyenne | 112 px | `tapis_section_spacing_mobile` / `_desktop` |

Classes : `.tapis-container` (+ `--narrow`, `--full`), `.tapis-section` (+ `--tight`, `--flush-top`, `--flush-bottom`), `.tapis-section-header` (+ `--center`).

## Formes
- Boutons, champs, pilules, cartes, panneaux : **4 px** (réglages Dawn `buttons_radius`, `inputs_radius`, `variant_pills_radius`, `card_corner_radius`…).
- Médias : 2 px (`media_radius`). Éléments maison : `--tapis-radius` (réglage `tapis_radius`, 0–6 px, défaut 4).
- Pastilles de coloris : **cercles** (`.tapis-swatch`), cible tactile de 44 px (`.tapis-swatch-input`).
- Bordures : 1 px `--tapis-color-border`. Ombres : `--tapis-shadow-soft` / `--tapis-shadow-lift` (très diffuses). Ombres Dawn à 0.

## Composants de base (tapis-base.css)
- `.button` : Manrope gras, 14 px, hauteur 48 px. `.tapis-button--accent` = bouton olive (achat).
- `.tapis-link` : soulignement fin éditorial.
- `.tapis-eyebrow`, `.tapis-lead`, `.tapis-muted`, `.tapis-small`.
- `.tapis-media` (+ `--zoom`) : image recadrée, zoom discret au survol (souris uniquement, `tapis_image_zoom`, défaut 3 %).
- `.tapis-swatch` / `.tapis-swatch-input` : pastille circulaire, contour charbon si active, barre diagonale si indisponible.
- `.tapis-pill` : bouton de dimension, plein charbon si actif, barré si indisponible.
- `.tapis-count-bubble` : compteur rond olive.
- `.tapis-icon` : icônes au trait 1,25 px.
- `.tapis-field` : champ de formulaire (16 px minimum pour éviter le zoom iOS).

## Profondeur 3D (tapis-3d.css + tapis-tilt.js)
- `.tapis-stage` (perspective 1400 px) > `.tapis-rug[data-tapis-tilt]` > `.tapis-rug__surface` (vraie photo) + `.tapis-rug__sheen` ; `.tapis-rug__shadow` au sol.
- `--rug-ratio` : proportions réelles (ex. `160 / 230`), transition fluide au changement de dimension.
- `.tapis-rug--floor` : tapis vu en légère plongée (28°). `.is-lifted` : élévation de 24 px.
- Changement de coloris : fondu entre **deux vraies photos** (`img.is-leaving`). Jamais de filtre ni de recoloration.
- Inclinaison max : `tapis_tilt_strength` (0–12°, défaut 6°). Uniquement `(hover: hover) and (pointer: fine)`.

## Sections et composants de l'accueil
| Fichier | CSS | JS |
|---|---|---|
| `sections/tapis-hero.liquid` | `tapis-hero.css` | — |
| `sections/tapis-reassurance.liquid`, `tapis-collections`, `tapis-rooms`, `tapis-brand-story`, `tapis-size-guide`, `tapis-reviews`, `tapis-newsletter` | `tapis-sections.css` | — |
| `sections/tapis-rug-rail.liquid` | `tapis-rail.css` | `tapis-rail.js`, `tapis-tilt.js` |
| `sections/tapis-featured-products.liquid` + `snippets/tapis-product-card.liquid` | `tapis-product-card.css` | — |

## Fiche produit
| Fichier | CSS | JS |
|---|---|---|
| `sections/tapis-main-product.liquid` | `tapis-product.css`, `tapis-3d.css`, `component-price.css` | `tapis-product.js`, `tapis-tilt.js`, `product-form.js` (Dawn) |
| `tapis-product-showcase`, `tapis-product-care` | `tapis-product.css`, `tapis-sections.css` | — |
| `tapis-related-products` | `tapis-product-card.css` | `product-recommendations` (Dawn, global.js) |
| `tapis-recently-viewed` (+ `tapis-recent-card`, section technique) | `tapis-product-card.css` | `tapis-recently-viewed.js` |

- Aperçu : la largeur du tapis est calculée à l'échelle (cm → px) d'après la valeur de l'option Dimensions (« 160 × 230 cm », « 1,6 x 2,3 m », « Ø 200 cm » pour un tapis rond). Le plus grand format occupe 90 % de la scène.
- Image de l'aperçu : métachamp de variante `tapis.texture_variante`, sinon photo de la variante, sinon photo d'une variante du même coloris. Jamais de recoloration.

Snippets utilitaires : `tapis-option-position` (repère l'option Coloris/Dimensions d'après les réglages), `tapis-icon` (icônes au trait), `tapis-room-illustration` (plans vus de dessus).
Espacement par section : `tapis-section--compact` (24 px), `--tight` (55 %), `--normal` (réglage global).

## Mouvement
- Durées : `--tapis-duration` (réglage 200–500 ms, défaut 350), `--tapis-duration-fast` (≥ 200 ms), `--tapis-duration-slow` (≤ 500 ms).
- Courbes : `--tapis-ease`, `--tapis-ease-out`.
- Apparition au défilement : système Dawn existant (`scroll-trigger`, réglage « Afficher les sections au défilement »).
- Coupures : classe `html.tapis-motion-off` (réglage « Activer les animations ») ; `html.tapis-3d-off` (réglage « effets 3D ») ; `prefers-reduced-motion: reduce` (toujours respecté).

## Métachamps produits prévus (à créer dans Paramètres → Données personnalisées → Produits)
| Nom affiché | Espace de nom et clé | Type | Usage |
|---|---|---|---|
| Composition et matières | `tapis.composition` | Texte multiligne | Accordéon |
| Dimensions (détail) | `tapis.dimensions_detail` | Texte multiligne | Accordéon |
| Épaisseur | `tapis.epaisseur` | Dimension (cm/mm) | Accordéon + fiche |
| Entretien | `tapis.entretien` | Texte enrichi | Accordéon + guide |
| Origine et fabrication | `tapis.origine` | Texte multiligne | Accordéon (masqué si vide) |
| Style | `tapis.style` | Texte une ligne (liste) | Filtres |
| Forme | `tapis.forme` | Texte une ligne (liste) | Filtres |
| Texture de détail | `tapis.texture` | Fichier (image) | Section « détails et textures » |
| Accroche | `tapis.accroche` | Texte une ligne | Description courte de la fiche (sinon extrait automatique) |

Métachamps de variante : `tapis.texture_variante` (Fichier image) — photo de texture du coloris, utilisée en repli si la variante n'a pas de photo associée.
Aucun métachamp n'est obligatoire : un accordéon ou une section sans contenu est simplement masqué.
