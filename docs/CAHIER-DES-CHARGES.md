# Cahier des charges — Boutique Shopify de tapis haut de gamme

> Source : cahier des charges fourni par le propriétaire de la boutique (2 décembre 2026).
> Ce fichier est la référence fonctionnelle et visuelle du projet. Ne pas modifier une exigence sans accord.

## 1. Contexte et objectif
- Boutique e-commerce française de tapis haut de gamme, évolutive vers l'Europe.
- Une vraie marque de décoration intérieure, pas une boutique de dropshipping : confiance, positionnement premium.
- Cœur de gamme : 200 à 400 €.
- Trafic visé : Google Ads, Google Shopping, référencement naturel.
- Thème construit à partir de Dawn (voir règles techniques, §19).

## 2. Direction artistique
Univers : galerie de design contemporain, showroom de décoration, magazine d'architecture intérieure.

Mots-clés : luxe discret, minimalisme chaleureux, élégance intemporelle, architecture contemporaine, matières naturelles, raffinement, immersion, authenticité, qualité.

Le site doit respirer : espaces généreux, grandes photos, compositions éditoriales, hiérarchie soignée.

**À éviter absolument** : look dropshipping, promotions agressives, comptes à rebours artificiels, fausses notifications d'achat, badges commerciaux excessifs, couleurs criardes, ombres prononcées, animations inutiles, visuels génériques.

## 3. Identité visuelle
### Palette (toutes modifiables dans l'éditeur)
| Rôle | Couleur |
|---|---|
| Fond principal — ivoire chaud (dominant) | `#F7F5F0` |
| Fond secondaire — beige naturel | `#EAE4DA` |
| Texte principal — noir charbon | `#252521` |
| Texte secondaire — gris taupe | `#77736B` |
| Accent — vert olive (avec parcimonie : certains boutons, états actifs, détails) | `#626B52` |
| Accent secondaire — brun terre | `#A58A70` |
| Bordures | `#DDD8CF` |
| Blanc | `#FFFFFF` |

### Typographies
- Titres : **Fraunces** (éditorial, élégant, légèrement artistique).
- Textes, navigation, boutons : **Manrope**.
- H1 : 56–76 px ordinateur / 34–44 px mobile.
- H2 : 36–48 px ordinateur / 26–34 px mobile.
- Texte courant : 15–17 px. Navigation : 13–15 px. Interlignage confortable.

### Formes et espacements
- Boutons légèrement arrondis ; arrondis 2–6 px pour les éléments classiques.
- Pastilles de sélection circulaires.
- Espacements généreux entre sections ; largeur max du contenu ≈ 1 440 px ; sections pleine largeur ponctuelles.
- Bordures fines et discrètes.

## 4. Pages à prévoir
Accueil · Tous les tapis · Collections · Nouveautés · Pages produits · Guide des tailles · Guide des matières · À propos · Contact · FAQ · Livraison et retours · Panier · Recherche · Mentions légales · CGV · Politique de confidentialité.
Les pages informatives doivent être facilement modifiables depuis Shopify.

## 5. Header et navigation
- Ordinateur : logo centré ou à gauche (réglage), navigation horizontale, icônes recherche / compte / panier avec **compteur rond**, menu déroulant élégant pour les collections.
- Navigation principale : Tous les tapis · Collections · Styles · Matières · Guide des tailles · Notre univers.
- **Mega menu** avec photos de collections, catégories et liens configurables.
- Header **transparent** sur la première section de l'accueil, **opaque** au défilement.
- Mobile : menu latéral fluide et ergonomique.
- Barre d'annonce facultative, entièrement configurable.

## 6. Page d'accueil (raconter une histoire)
1. **Hero immersif** — 85–95 % de la hauteur d'écran (ordinateur), photo d'intérieur architectural avec tapis. Titre exemple « Le caractère d'un intérieur commence au sol. », sous-titre « Découvrez des tapis qui transforment vos espaces et révèlent votre style. », bouton principal « Découvrir la collection », secondaire « Explorer notre univers ». Image mobile distincte. Texte, images, boutons et position modifiables. Animation d'apparition légère sans ralentir le chargement.
2. **Réassurance** — 3 ou 4 éléments configurables (Paiement sécurisé, Livraison suivie, Service client à votre écoute, Sélection soignée), icônes fines. Jamais de promesse non confirmée.
3. **Collections** — présentation éditoriale des vraies collections Shopify (exemples provisoires : contemporains, berbères, vintage, minimalistes, naturels, à motifs). Grande photo, titre, lien ; zoom très léger au survol.
4. **Galerie immersive interactive** — esprit « Picture Rail Gallery » (21st.dev) adapté aux tapis : rail visuel, profondeur, mise en lumière au survol, léger mouvement naturel, déplacement horizontal fluide, sélection, agrandissement au clic, nom + prix si pertinent, lien vers la vraie fiche produit, version tactile. Sophistiqué sans nuire à la navigation ; ne pas reproduire ce qui n'a pas de valeur commerciale.
5. **Produits phares** — collection sélectionnable ; carte : photo principale, photo secondaire au survol, nom, prix réel, coloris et tailles disponibles si configurés, lien. 4 colonnes ordinateur / 2 mobile. Aucun produit en dur.
6. **Inspiration intérieure** — grandes photos d'intérieurs, entrée par pièce (Salon, Chambre, Salle à manger, Bureau, Entrée) avec liens vers collections.
7. **Présentation de la marque** — composition asymétrique photo + texte. Titre « Bien plus qu'un tapis. », texte fourni, bouton « Découvrir notre univers ». Ne pas inventer d'histoire de fabrication, d'origine artisanale ou de certifications.
8. **Guide des tailles** — dimensions courantes et disposition dans une pièce ; illustrations configurables (canapé + petit tapis, canapé + tapis intermédiaire, salon + grand tapis, table à manger + tapis, lit + tapis) ; bouton vers le guide complet.
9. **Avis clients** — désactivée par défaut ; jamais de faux avis / noms / notes ; compatible future app d'avis.
10. **Newsletter** — fond beige naturel, titre « Un intérieur qui vous ressemble. », texte « Recevez nos inspirations, nos nouveautés et nos conseils décoration. », formulaire natif Shopify.

## 7. Pages collections
Titre, description éditoriale, photo facultative, nombre de produits, grille responsive, tri, **filtres Shopify natifs** (prix, dimensions, coloris, matière, style, forme, disponibilité selon les données). Panneau latéral ou horizontal sur ordinateur ; panneau accessible depuis un bouton fixe ou bien visible sur mobile. URL compatibles SEO et natives.

## 8. Page produit — PRIORITÉ ABSOLUE
### Ordinateur
- Gauche ≈ 60 % : grande galerie, aperçu interactif, photos de détails, photos en situation, zoom.
- Droite ≈ 40 % : nom, prix réel, description courte, coloris, dimensions, disponibilité, quantité, ajout au panier, infos livraison, infos retours, réassurance. Bloc pouvant rester visible pendant une partie du défilement.

### Aperçu interactif « 3D » (simulation CSS, pas un modèle 3D)
- Légère inclinaison à la souris, profondeur, ombre réaliste, transition fluide entre variantes, redimensionnement proportionnel selon la taille.
- Coloris : utiliser **la vraie photo ou texture de la variante**. **Interdit : recoloration approximative.**
- Affichage classique des photos en complément.

### Sélecteurs
- Coloris : pastilles circulaires (couleur ou texture), nom du coloris sélectionné, contour visible sur l'actif, état indisponible.
- Tailles : boutons élégants avec les dimensions réelles des variantes (ex. 120 × 170, 160 × 230, 200 × 290, 240 × 340 cm) + lien « Quel format choisir ? » vers le guide des tailles.

### Ajout au panier
Bouton large « Ajouter au panier », vrai formulaire produit ; états chargement / confirmation / erreur / rupture ; compteur panier mis à jour ; ouverture facultative du panier latéral.

### Informations détaillées (accordéons configurables, métachamps)
Description · Composition et matières · Dimensions · Épaisseur · Entretien · Origine et fabrication · Livraison et retours. **Ne pas inventer de caractéristiques.**

### Sous la section principale
Photos grand format, détails et textures, guide d'entretien, guide des dimensions, recommandations Shopify, produits récemment consultés (si possible sans dépendance externe).

## 9. Panier
Panier latéral premium : photo, nom, variante, dimensions, quantité modifiable, prix, suppression, sous-total, bouton de commande ; accès à la page panier. Frais et délais = vrais paramètres. Ne pas modifier le checkout.

## 10. Page À propos
Grande photo, philosophie, importance du tapis, approche de sélection, inspirations et valeurs, invitation aux collections. Textes provisoires clairement identifiés. **Ne pas inventer** d'atelier, de fondateur, de fabrication française ni d'engagement environnemental.

## 11. Page Contact
Champs : nom, e-mail, n° de commande (facultatif), sujet, message, bouton d'envoi. Formulaire natif. Section FAQ et coordonnées configurables.

## 12. Footer
4 colonnes : marque / collections / aide et informations / newsletter. Réseaux sociaux configurables, moyens de paiement réellement acceptés, mentions légales, CGV, confidentialité, livraison et retours, sélecteur langue + devise (Shopify Markets).

## 13. Animations et interactions
Apparitions au défilement, transitions douces, zoom discret, profondeur, cartes fluides, menus élégants, galerie immersive, aperçu produit. Durées 200–500 ms. **prefers-reduced-motion respecté**, **pas de suivi de souris sur tactile**, aucune animation bloquante, pas d'écran de chargement décoratif.

## 14. Responsive / mobile
Mobile aussi important que l'ordinateur : navigation tactile, images adaptées, textes lisibles, boutons assez grands, carrousels au doigt, sélecteurs ergonomiques, **bouton d'ajout au panier fixe en bas** si pertinent, **aucun débordement horizontal**, rien qui exige le survol.
Largeurs à tester : 375, 390, 430, 768, 1024, 1440, 1920 px.

## 15. Conversion
Compréhension immédiate, prix visible, sélection des dimensions facile, livraison claire, photos de qualité, transparence, parcours simple, confiance, rapidité. Un visiteur Google Shopping doit pouvoir commander depuis la fiche produit sans passer par l'accueil. Les animations ne passent jamais avant l'efficacité commerciale.

## 16. SEO et Google Shopping
Conserver le SEO natif et les données structurées de Dawn. Un seul H1 par page, H2/H3 cohérents, alt configurables, canoniques, données structurées produit cohérentes (prix, dispo, variantes), métadonnées, fil d'Ariane, maillage interne produits/collections/guides, images optimisées, compatibilité Merchant Center. Pas de faux avis dans les données structurées. Compatibilité future Google Ads / GA4 ; pas de traceur sans gestion du consentement.

## 17. Performances (objectifs, non garantis)
LCP ≤ 2,5 s · CLS ≤ 0,1 · INP ≤ 200 ms · Lighthouse mobile ≥ 90 si raisonnablement atteignable.
Optimiser images, polices, JS, CSS, lazy-load, animations, ressources critiques. Ne pas charger les scripts de toutes les sections sur toutes les pages.

## 18. Personnalisation (propriétaire non développeur)
Tout modifiable dans l'éditeur visuel, réglages nommés en français : couleurs, typos, photos, textes, boutons, liens, collections, produits mis en avant, espacements, animations, arrière-plans, ordre et activation des sections. Vraies données Shopify (produits, collections, variantes, métachamps).

## 19. Contraintes techniques impératives
Base officielle Dawn · Liquid · CSS natif · JavaScript vanilla · aucun React/JSX/Tailwind CDN · aucune dépendance externe inutile · aucune app payante sans accord · sections avec schema, blocks et presets · Online Store 2.0 · accessibilité · compatibilité éditeur · fonctionnalités commerciales natives préservées. Les composants 21st.dev = inspiration uniquement. Vérifier les licences.

Règles du premier prompt (toujours valables) :
- Assets séparés dans `assets/`, JS en `defer`.
- Palette, typos, arrondis, espacements = réglages globaux + variables CSS. Polices via `font_picker` (Fraunces et Manrope sont dans la bibliothèque Shopify).
- Templates : `index.json`, `product.json`, `page.about.json` (+ autres pages).
- Newsletter `{% form 'customer' %}`, contact `{% form 'contact' %}`, recherche Shopify.
- Effets 3D en CSS (perspective, transforms, preserve-3d), légers.

## 20. Environnement
Dépôt GitHub privé `samuellouisecom-12/boutique-tapis1`, clone local `~/Documents/boutique-tapis1`. Node 26.14.0 (nvm), npm 11.21.3, Shopify CLI 5.1.0, Git 2.50.1.

## 21. Méthode
Ordre : environnement → Dawn → projet local → design system → réglages globaux → header/footer → accueil → collections → produit → interactions immersives → panier → pages informatives → mobile → SEO → performances → tests → corrections.
Après chaque étape : `shopify theme check`, corrections, vérification, explication, comment visualiser, commit local si pertinent.
Prévisualisation : `shopify theme dev`. **Aucun git push sans accord. Jamais de publication en production sans autorisation explicite.** Attention aux branches GitHub synchronisées avec un thème publié.

## 22. Documentation
`CLAUDE.md`, `docs/CAHIER-DES-CHARGES.md`, `docs/DESIGN-SYSTEM.md`, `docs/PROGRESSION.md`, tenus à jour. Ne pas changer les décisions importantes sans consultation.

## 23. Résultat attendu
Une vraie marque européenne de décoration : élégante, premium, immersive, rapide, professionnelle, responsive, rassurante, facile à administrer, optimisée pour la vente. Un design exceptionnel et maîtrisé plutôt qu'une accumulation de fonctionnalités.
