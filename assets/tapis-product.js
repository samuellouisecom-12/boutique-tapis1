/*
 * tapis-product.js — Fiche produit (sections/tapis-main-product.liquid).
 *
 * - Choix des variantes : prix, prix barré, disponibilité, bouton, identifiant envoyé au panier,
 *   URL (?variant=…) et paiement fractionné mis à jour sans rechargement.
 * - Aperçu « 3D » : fondu entre les VRAIES photos des variantes (jamais de recoloration) et
 *   proportions réelles d'après la dimension choisie (ex. « 160 × 230 cm »), à l'échelle des autres tailles.
 * - Galerie : compteur sur mobile, zoom plein écran (<dialog>).
 * - « Quel format choisir ? » : comparaison à l'échelle des dimensions du produit.
 * - Barre d'achat fixe sur mobile ; confirmation après ajout au panier.
 * - Mémorise le produit pour la section « Vus récemment » (localStorage, aucune dépendance).
 *
 * L'ajout au panier lui-même reste géré par product-form.js de Dawn (panier latéral + compteur).
 */
if (!customElements.get('tapis-product')) {
  const SIZE_PATTERN = /(\d+(?:[.,]\d+)?)\s*(?:x|×|\*)\s*(\d+(?:[.,]\d+)?)/i;
  const ROUND_PATTERN = /(?:ø|⌀|rond|round|diam)\D*(\d+(?:[.,]\d+)?)/i;

  /** Lit « 160 × 230 cm », « 1,6 x 2,3 m », « Ø 200 cm » → { w, l, round } (unités relatives). */
  const parseSize = (value) => {
    if (!value) return null;
    const round = value.match(ROUND_PATTERN);
    if (round) {
      const d = parseFloat(round[1].replace(',', '.'));
      return d > 0 ? { w: d, l: d, round: true } : null;
    }
    const match = value.match(SIZE_PATTERN);
    if (!match) return null;
    const a = parseFloat(match[1].replace(',', '.'));
    const b = parseFloat(match[2].replace(',', '.'));
    if (!(a > 0 && b > 0)) return null;
    return { w: Math.min(a, b), l: Math.max(a, b), round: false };
  };

  const reducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('tapis-motion-off');

  class TapisProduct extends HTMLElement {
    connectedCallback() {
      this.sectionId = this.dataset.sectionId;
      this.colorIndex = parseInt(this.dataset.colorIndex, 10);
      this.sizeIndex = parseInt(this.dataset.sizeIndex, 10);

      try {
        this.variants = JSON.parse(this.querySelector('[data-tapis-variants]').textContent);
      } catch (error) {
        this.variants = [];
      }

      this.form = document.getElementById(this.dataset.formId);
      this.idInput = this.form?.querySelector('[name="id"]');
      this.submit = this.form?.querySelector('[type="submit"]');
      this.submitLabel = this.submit?.querySelector('[data-submit-label]');
      this.bar = this.querySelector('[data-sticky-bar]');
      this.barSubmit = this.querySelector('[data-bar-submit]');

      this.rug = this.querySelector('[data-preview-rug]');
      this.surface = this.querySelector('[data-preview-surface]');

      this.currentVariant = this.variants.find((v) => String(v.id) === this.idInput?.value) || this.variants[0];
      this.computeSizeScale();

      this.addEventListener('change', this.onOptionChange.bind(this));
      this.addEventListener('click', this.onClick.bind(this));

      this.applySize(this.currentVariant, false);
      this.updateOptionStates();
      this.setupGalleryCounter();
      this.setupStickyBar();
      this.setupCartFeedback();
      this.rememberProduct();
    }

    disconnectedCallback() {
      this.barObserver?.disconnect();
      this.counterObserver?.disconnect();
      this.stageObserver?.disconnect();
      this.unsubscribeCart?.();
    }

    /* ---------- Variantes ---------- */

    selectedOptions() {
      const options = [];
      this.querySelectorAll('[data-option-input]:checked').forEach((input) => {
        options[parseInt(input.dataset.optionInput, 10)] = input.value;
      });
      return options;
    }

    onOptionChange(event) {
      const input = event.target.closest('[data-option-input]');
      if (!input) return;

      const index = parseInt(input.dataset.optionInput, 10);
      const wanted = this.selectedOptions();
      let variant = this.findVariant(wanted);

      // Combinaison inexistante : on garde la valeur cliquée et on complète au mieux (disponible d'abord).
      if (!variant) {
        const candidates = this.variants.filter((v) => v.options[index] === input.value);
        variant = candidates.find((v) => v.available) || candidates[0];
        if (variant) this.checkOptions(variant);
      }

      if (variant) this.selectVariant(variant);
    }

    findVariant(options) {
      return this.variants.find((v) => v.options.every((value, i) => value === options[i]));
    }

    checkOptions(variant) {
      variant.options.forEach((value, i) => {
        this.querySelectorAll(`[data-option-input="${i}"]`).forEach((input) => {
          input.checked = input.value === value;
        });
      });
    }

    selectVariant(variant) {
      const previous = this.currentVariant;
      this.currentVariant = variant;

      this.updateSelectedLabels(variant);
      this.updateOptionStates();
      this.updatePrice(variant);
      this.updateAvailability(variant);
      this.updateButtons(variant);
      this.updateUrl(variant);
      this.updatePreview(variant, previous);
      this.scrollToVariantMedia(variant);
    }

    updateSelectedLabels(variant) {
      variant.options.forEach((value, i) => {
        const label = this.querySelector(`[data-selected-value="${i}"]`);
        if (label) label.textContent = value;
      });
    }

    /** Barre les valeurs épuisées compte tenu des autres options choisies. */
    updateOptionStates() {
      const selected = this.selectedOptions();
      this.querySelectorAll('[data-option-input]').forEach((input) => {
        const i = parseInt(input.dataset.optionInput, 10);
        const probe = selected.slice();
        probe[i] = input.value;
        const match = this.findVariant(probe);
        const available = Boolean(match && match.available);
        input.classList.toggle('disabled', !available);
        const label = input.nextElementSibling;
        const sold = label?.querySelector('.tapis-picker__sold');
        if (sold) sold.hidden = available;
      });
    }

    updatePrice(variant) {
      const price = this.querySelector('[data-price]');
      if (price) price.textContent = variant.price;
      const compare = this.querySelector('[data-compare]');
      const compareValue = this.querySelector('[data-compare-value]');
      if (compare && compareValue) {
        compare.hidden = !variant.compare;
        compareValue.textContent = variant.compare || '';
      }
      const barPrice = this.querySelector('[data-bar-price]');
      if (barPrice) barPrice.textContent = variant.price;
      const barVariant = this.querySelector('[data-bar-variant]');
      if (barVariant) barVariant.textContent = variant.options.join(' / ');
    }

    updateAvailability(variant) {
      const status = this.querySelector('[data-availability]');
      if (!status) return;
      const dot = document.createElement('span');
      dot.className = `tapis-product__dot${variant.available ? ' tapis-product__dot--in' : ''}`;
      dot.setAttribute('aria-hidden', 'true');
      status.replaceChildren(dot, document.createTextNode(variant.available ? this.dataset.stringInStock : this.dataset.stringSoldOut));
    }

    updateButtons(variant) {
      const label = variant.available ? this.dataset.stringAdd : this.dataset.stringSoldOut;

      if (this.idInput) {
        this.idInput.value = variant.id;
        this.idInput.disabled = !variant.available;
        this.idInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (this.submit) {
        this.submit.toggleAttribute('disabled', !variant.available);
        this.submit.removeAttribute('aria-disabled');
        this.submit.classList.remove('is-added');
      }
      if (this.submitLabel) this.submitLabel.textContent = label;
      if (this.barSubmit) {
        this.barSubmit.toggleAttribute('disabled', !variant.available);
        this.barSubmit.textContent = label;
      }

      // Paiement fractionné (Shop Pay) : suit la variante choisie.
      const installment = document.getElementById(this.dataset.installmentFormId)?.querySelector('[name="id"]');
      if (installment) {
        installment.value = variant.id;
        installment.dispatchEvent(new Event('change', { bubbles: true }));
      }

      // Masque une éventuelle erreur précédente.
      const error = this.querySelector('.product-form__error-message-wrapper');
      if (error) error.hidden = true;
    }

    updateUrl(variant) {
      if (!this.dataset.url) return;
      const url = new URL(window.location.href);
      url.searchParams.set('variant', variant.id);
      window.history.replaceState({}, '', url.toString());
    }

    /* ---------- Aperçu « 3D » ---------- */

    computeSizeScale() {
      this.sizeScale = 0;
      if (this.sizeIndex < 0) return;
      const sizes = this.variants.map((v) => parseSize(v.options[this.sizeIndex])).filter(Boolean);
      if (!sizes.length) return;
      this.maxWidth = Math.max(...sizes.map((s) => s.w));
      this.maxLength = Math.max(...sizes.map((s) => s.l));
      this.sizeScale = Math.max(this.maxWidth, this.maxLength);
      this.sizes = [...new Set(this.variants.map((v) => v.options[this.sizeIndex]))]
        .map((label) => ({ label, size: parseSize(label) }))
        .filter((entry) => entry.size);

      // La scène change de taille (rotation, redimensionnement) : on recalcule l'échelle.
      const stage = this.rug?.parentElement;
      if (stage && 'ResizeObserver' in window) {
        this.stageObserver = new ResizeObserver(() => this.applySize(this.currentVariant, false));
        this.stageObserver.observe(stage);
      }
    }

    /**
     * Toutes les dimensions sont dessinées à la même échelle (cm → px) : le plus grand format
     * remplit 90 % de la scène, un format plus petit paraît réellement plus petit.
     */
    applySize(variant, animate = true) {
      if (!this.rug || this.sizeIndex < 0 || !variant) return;
      const label = variant.options[this.sizeIndex];
      const size = parseSize(label);
      const sizeText = this.querySelector('[data-preview-size]');
      if (sizeText) sizeText.textContent = label || '';
      if (!size || !this.sizeScale) return;

      const stage = this.rug.parentElement;
      const styles = getComputedStyle(stage);
      const innerWidth = stage.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      const innerHeight = stage.clientHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom);
      if (innerWidth <= 0 || innerHeight <= 0) return;

      const scale = 0.9 * Math.min(innerWidth / this.maxWidth, innerHeight / this.maxLength);

      if (!animate) this.rug.style.transition = 'none';
      this.rug.style.setProperty('--rug-ratio', `${size.w} / ${size.l}`);
      this.rug.style.width = `${(size.w * scale).toFixed(1)}px`;
      this.rug.classList.toggle('tapis-rug--round', size.round);
      if (!animate) {
        this.rug.getBoundingClientRect();
        this.rug.style.removeProperty('transition');
      }
    }

    previewFor(variant) {
      if (variant.preview) return variant.preview;
      // Pas de photo propre à cette variante : on reprend celle d'une variante du même coloris.
      if (this.colorIndex >= 0) {
        const sibling = this.variants.find((v) => v.preview && v.options[this.colorIndex] === variant.options[this.colorIndex]);
        if (sibling) return sibling.preview;
      }
      return null;
    }

    updatePreview(variant, previous) {
      if (!this.rug) return;
      this.applySize(variant);

      const src = this.previewFor(variant);
      if (!src || !this.surface) return;
      if (previous && this.previewFor(previous) === src) return;

      const current = this.surface.querySelector('img:not(.is-leaving)');
      const next = new Image();
      next.alt = '';
      next.decoding = 'async';
      next.src = src;

      const swap = () => {
        this.surface.querySelectorAll('img.is-leaving').forEach((img) => img.remove());
        if (!current || reducedMotion()) {
          current?.remove();
          this.surface.append(next);
          return;
        }
        // La nouvelle photo apparaît sous l'ancienne, qui s'efface.
        this.surface.insertBefore(next, current);
        this.surface.append(current);
        current.classList.add('is-leaving');
        current.addEventListener('transitionend', () => current.remove(), { once: true });
        setTimeout(() => current.remove(), 800);
      };

      if (next.decode) next.decode().then(swap, swap);
      else next.addEventListener('load', swap, { once: true });
    }

    /* ---------- Galerie ---------- */

    scrollToVariantMedia(variant) {
      // L'aperçu est déjà mis à jour : inutile de faire défiler.
      if (this.rug || !variant.media) return;
      const slide = this.querySelector(`[data-media-id="${variant.media}"]`);
      const track = this.querySelector('[data-gallery-track]');
      if (!slide || !track) return;
      if (track.scrollWidth > track.clientWidth) {
        track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: reducedMotion() ? 'auto' : 'smooth' });
      }
    }

    setupGalleryCounter() {
      const track = this.querySelector('[data-gallery-track]');
      const counter = this.querySelector('[data-gallery-counter]');
      const slides = track ? [...track.querySelectorAll('[data-slide]')] : [];
      if (!track || !counter || slides.length < 2) return;

      const total = slides.length;
      counter.textContent = `1 / ${total}`;
      this.counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) counter.textContent = `${slides.indexOf(entry.target) + 1} / ${total}`;
          });
        },
        { root: track, threshold: 0.6 }
      );
      slides.forEach((slide) => this.counterObserver.observe(slide));
    }

    onClick(event) {
      const zoom = event.target.closest('[data-lightbox-open]');
      if (zoom) return this.openLightbox(zoom);
      if (event.target.closest('[data-lightbox-close]')) return this.closeDialog(this.querySelector('[data-lightbox]'));

      if (event.target.closest('[data-size-dialog-open]')) return this.openSizeDialog(event.target.closest('[data-size-dialog-open]'));
      if (event.target.closest('[data-size-dialog-close]')) return this.closeDialog(this.querySelector('[data-size-dialog]'));

      const pick = event.target.closest('[data-size-pick]');
      if (pick) {
        const input = [...this.querySelectorAll(`[data-option-input="${this.sizeIndex}"]`)].find((i) => i.value === pick.dataset.sizePick);
        if (input) {
          input.checked = true;
          input.dispatchEvent(new Event('change', { bubbles: true }));
          this.renderSizeCompare();
        }
        return;
      }

      // Clic sur le fond d'un <dialog> : fermeture.
      if (event.target.matches('dialog[open]')) this.closeDialog(event.target);
    }

    openDialog(dialog, opener) {
      if (!dialog || typeof dialog.showModal !== 'function') return false;
      this.lastOpener = opener;
      dialog.showModal();
      document.documentElement.classList.add('tapis-scroll-lock');
      dialog.addEventListener(
        'close',
        () => {
          document.documentElement.classList.remove('tapis-scroll-lock');
          this.lastOpener?.focus();
        },
        { once: true }
      );
      return true;
    }

    closeDialog(dialog) {
      if (dialog?.open) dialog.close();
    }

    openLightbox(opener) {
      const dialog = this.querySelector('[data-lightbox]');
      if (!this.openDialog(dialog, opener)) return;
      const item = dialog.querySelector(`[data-lightbox-item="${opener.dataset.lightboxOpen}"]`);
      if (item) {
        item.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
        item.scrollIntoView({ block: 'start' });
      }
      dialog.querySelector('[data-lightbox-close]')?.focus();
    }

    /* ---------- Quel format choisir ? ---------- */

    openSizeDialog(opener) {
      const dialog = this.querySelector('[data-size-dialog]');
      this.renderSizeCompare();
      if (this.openDialog(dialog, opener)) dialog.querySelector('[data-size-dialog-close]')?.focus();
    }

    renderSizeCompare() {
      const holder = this.querySelector('[data-size-compare]');
      if (!holder || !this.sizes?.length) return;
      const selected = this.currentVariant?.options[this.sizeIndex];
      const unit = this.dataset.sizeUnit || 'cm';
      const list = document.createElement('ul');
      list.className = 'tapis-size-compare__list list-unstyled';
      list.setAttribute('role', 'list');

      this.sizes
        .slice()
        .sort((a, b) => a.size.w * a.size.l - b.size.w * b.size.l)
        .forEach(({ label, size }) => {
          const item = document.createElement('li');
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'tapis-size-compare__item';
          button.dataset.sizePick = label;
          button.setAttribute('aria-pressed', String(label === selected));

          const shape = document.createElement('span');
          shape.className = `tapis-size-compare__shape${size.round ? ' is-round' : ''}`;
          shape.setAttribute('aria-hidden', 'true');
          shape.style.width = `${((size.w / this.sizeScale) * 100).toFixed(2)}%`;
          shape.style.aspectRatio = `${size.w} / ${size.l}`;

          const box = document.createElement('span');
          box.className = 'tapis-size-compare__box';
          box.append(shape);

          const text = document.createElement('span');
          text.className = 'tapis-size-compare__label';
          text.textContent = /\d\s*$/.test(label) ? `${label} ${unit}` : label;

          button.append(box, text);
          item.append(button);
          list.append(item);
        });

      holder.replaceChildren(list);
    }

    /* ---------- Barre fixe et retour d'ajout au panier ---------- */

    setupStickyBar() {
      const main = this.querySelector('[data-main-buy]');
      if (!this.bar || !main) return;
      this.barObserver = new IntersectionObserver(([entry]) => {
        const show = !entry.isIntersecting;
        this.bar.classList.toggle('is-visible', show);
        this.bar.inert = !show;
      });
      this.barObserver.observe(main);
    }

    setupCartFeedback() {
      if (typeof subscribe !== 'function' || typeof PUB_SUB_EVENTS === 'undefined') return;
      this.unsubscribeCart = subscribe(PUB_SUB_EVENTS.cartUpdate, (event) => {
        if (event.source !== 'product-form' || String(event.productVariantId) !== String(this.currentVariant?.id)) return;
        if (!this.submit || !this.submitLabel) return;
        this.submit.classList.add('is-added');
        this.submitLabel.textContent = this.dataset.stringAdded;
        clearTimeout(this.addedTimer);
        this.addedTimer = setTimeout(() => {
          this.submit.classList.remove('is-added');
          this.submitLabel.textContent = this.currentVariant.available ? this.dataset.stringAdd : this.dataset.stringSoldOut;
        }, 2400);
      });
    }

    /* ---------- Vus récemment ---------- */

    rememberProduct() {
      const handle = this.dataset.handle;
      if (!handle) return;
      try {
        const key = 'tapis:recently-viewed';
        const list = JSON.parse(localStorage.getItem(key) || '[]').filter((h) => h !== handle);
        list.unshift(handle);
        localStorage.setItem(key, JSON.stringify(list.slice(0, 12)));
      } catch (error) {
        /* stockage indisponible (navigation privée) : on ignore */
      }
    }
  }

  customElements.define('tapis-product', TapisProduct);
}
