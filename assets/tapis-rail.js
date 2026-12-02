/*
 * tapis-rail.js — Galerie immersive (élément <tapis-rug-rail>), chargé en defer par la section.
 *
 * - Souris : la pièce survolée ou focalisée est mise en lumière.
 * - Tactile : la pièce la plus proche du centre de l'écran est mise en lumière pendant le défilement.
 * - Clavier : flèches gauche/droite pour passer d'une pièce à l'autre, Entrée pour agrandir.
 * - Agrandissement : <dialog> natif (focus piégé, Échap), contenu issu d'un <template> rendu en Liquid.
 * - Mouvement : léger balancement à la mise en lumière et « effleurement » au premier affichage,
 *   jamais si le visiteur a demandé à réduire les animations ou si le réglage du thème est coupé.
 */
(() => {
  if (customElements.get('tapis-rug-rail')) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const motionAllowed = () =>
    !reducedMotion.matches && !document.documentElement.classList.contains('tapis-motion-off');

  class TapisRugRail extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector('.tapis-rail__track');
      this.items = Array.from(this.querySelectorAll('[data-rail-item]'));
      this.prev = this.querySelector('[data-rail-prev]');
      this.next = this.querySelector('[data-rail-next]');
      this.dialog = this.querySelector('[data-rail-dialog]');
      this.dialogContent = this.querySelector('[data-rail-dialog-content]');
      this.lit = -1;
      this.frame = 0;
      this.opener = null;
      if (!this.track || !this.items.length) return;

      this.onScroll = this.onScroll.bind(this);
      this.track.addEventListener('scroll', this.onScroll, { passive: true });

      this.track.addEventListener('pointerover', (event) => {
        if (event.pointerType !== 'mouse') return;
        const item = event.target.closest('[data-rail-item]');
        if (item) this.light(this.items.indexOf(item));
      });

      this.track.addEventListener('focusin', (event) => {
        const item = event.target.closest('[data-rail-item]');
        if (item) this.light(this.items.indexOf(item));
      });

      this.track.addEventListener('keydown', (event) => this.onKeydown(event));

      this.track.addEventListener('click', (event) => {
        const button = event.target.closest('[data-rail-open]');
        if (button) this.open(button);
      });

      this.prev?.addEventListener('click', () => this.page(-1));
      this.next?.addEventListener('click', () => this.page(1));

      if (this.dialog) {
        this.dialog.querySelector('[data-rail-close]')?.addEventListener('click', () => this.dialog.close());
        this.dialog.addEventListener('click', (event) => {
          if (event.target === this.dialog) this.dialog.close();
        });
        this.dialog.addEventListener('close', () => this.onDialogClose());
      }

      this.updateArrows();
      this.observeFirstView();
      if (!finePointer.matches) this.onScroll();
    }

    disconnectedCallback() {
      this.track?.removeEventListener('scroll', this.onScroll);
      this.observer?.disconnect();
      document.documentElement.classList.remove('tapis-scroll-lock');
    }

    /* ---------- Mise en lumière ---------- */
    light(index) {
      if (index === this.lit || index < 0) return;
      const previous = this.items[this.lit];
      previous?.classList.remove('is-lit');
      this.lit = index;
      const item = this.items[index];
      item.classList.add('is-lit');

      if (motionAllowed()) {
        item.classList.remove('is-swaying');
        // relance l'animation de balancement
        void item.offsetWidth;
        item.classList.add('is-swaying');
        clearTimeout(item._swayTimer);
        item._swayTimer = setTimeout(() => item.classList.remove('is-swaying'), 1900);
      }
    }

    onScroll() {
      if (this.frame) return;
      this.frame = requestAnimationFrame(() => {
        this.frame = 0;
        this.updateArrows();
        if (finePointer.matches) return;
        const box = this.track.getBoundingClientRect();
        const center = box.left + box.width / 2;
        let best = -1;
        let distance = Infinity;
        this.items.forEach((item, index) => {
          const rect = item.getBoundingClientRect();
          const d = Math.abs(rect.left + rect.width / 2 - center);
          if (d < distance) {
            distance = d;
            best = index;
          }
        });
        this.light(best);
      });
    }

    /* ---------- Navigation ---------- */
    page(direction) {
      const item = this.items[0];
      const step = item ? item.getBoundingClientRect().width + parseFloat(getComputedStyle(this.track).columnGap || 0) : 300;
      this.track.scrollBy({
        left: direction * step * (window.innerWidth >= 990 ? 2 : 1),
        behavior: motionAllowed() ? 'smooth' : 'auto',
      });
    }

    updateArrows() {
      if (!this.prev || !this.next) return;
      const max = this.track.scrollWidth - this.track.clientWidth - 2;
      this.prev.disabled = this.track.scrollLeft <= 2;
      this.next.disabled = this.track.scrollLeft >= max;
    }

    onKeydown(event) {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      const current = event.target.closest('[data-rail-item]');
      if (!current) return;
      const index = this.items.indexOf(current) + (event.key === 'ArrowRight' ? 1 : -1);
      const target = this.items[index];
      if (!target) return;
      event.preventDefault();
      const focusable = target.querySelector('[data-rail-open], a');
      focusable?.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: motionAllowed() ? 'smooth' : 'auto', block: 'nearest', inline: 'center' });
    }

    /* ---------- Premier affichage : effleurement de la tringle ---------- */
    observeFirstView() {
      if (!('IntersectionObserver' in window)) return;
      this.observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          this.observer.disconnect();
          if (!motionAllowed()) return;
          this.classList.add('is-brushed');
          setTimeout(() => this.classList.remove('is-brushed'), 1600 + this.items.length * 70);
        },
        { threshold: 0.35 }
      );
      this.observer.observe(this);
    }

    /* ---------- Vue agrandie ---------- */
    open(button) {
      const item = button.closest('[data-rail-item]');
      const template = item?.querySelector('template[data-rail-detail]');
      if (!template || !this.dialog || typeof this.dialog.showModal !== 'function') {
        const link = item?.querySelector('a[href]');
        if (link) window.location.href = link.href;
        return;
      }
      this.opener = button;
      this.dialogContent.replaceChildren(template.content.cloneNode(true));
      const title = this.dialogContent.querySelector('[data-rail-dialog-title]');
      if (title) {
        title.id = `RailDialogTitle-${this.dataset.sectionId}`;
        this.dialog.setAttribute('aria-labelledby', title.id);
      }
      document.documentElement.classList.add('tapis-scroll-lock');
      this.dialog.showModal();
      this.dialog.querySelector('[data-rail-close]')?.focus();
    }

    onDialogClose() {
      document.documentElement.classList.remove('tapis-scroll-lock');
      this.dialogContent.replaceChildren();
      this.opener?.focus({ preventScroll: true });
      this.opener = null;
    }
  }

  customElements.define('tapis-rug-rail', TapisRugRail);
})();
