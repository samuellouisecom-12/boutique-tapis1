/*
 * tapis-header.js — Comportements légers du header (chargé en defer par sections/header.liquid).
 *
 * 1. Mesure la hauteur du header (--tapis-header-h) pour faire passer la première section dessous
 *    quand le header est transparent.
 * 2. Header transparent : devient opaque (.is-solid) dès que la page défile.
 * 3. Mega menu : ouverture au survol sur ordinateur (souris uniquement), avec un léger délai.
 *    Le clic et le clavier continuent de fonctionner comme dans Dawn.
 */
(() => {
  const root = document.documentElement;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------- 1. Hauteur du header ---------- */
  const measure = () => {
    const sectionHeader = document.querySelector('.section-header');
    if (!sectionHeader) return;
    root.style.setProperty('--tapis-header-h', `${sectionHeader.offsetHeight}px`);
  };

  /* ---------- 2. Transparent → opaque ---------- */
  let scrollFrame = 0;
  const updateSolid = () => {
    scrollFrame = 0;
    const wrapper = document.querySelector('[data-tapis-transparent]');
    if (!wrapper) return;
    wrapper.classList.toggle('is-solid', window.scrollY > 8);
  };
  const onScroll = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateSolid);
  };

  /* ---------- 3. Mega menu au survol ---------- */
  const OPEN_DELAY = 80;
  const CLOSE_DELAY = 220;

  const bindHoverMenus = () => {
    document.querySelectorAll('.tapis-header header-menu').forEach((menu) => {
      if (menu.dataset.tapisHover) return;
      menu.dataset.tapisHover = 'true';

      const details = menu.querySelector('details');
      const summary = details && details.querySelector('summary');
      if (!details || !summary) return;

      let timer = 0;
      let openedByHover = false;

      const open = () => {
        document.querySelectorAll('.tapis-header header-menu details[open]').forEach((other) => {
          if (other !== details) {
            other.removeAttribute('open');
            other.querySelector('summary')?.setAttribute('aria-expanded', 'false');
          }
        });
        if (!details.open) {
          details.open = true;
          summary.setAttribute('aria-expanded', 'true');
          openedByHover = true;
        }
      };

      const close = () => {
        if (details.contains(document.activeElement) && document.activeElement !== summary) return;
        details.removeAttribute('open');
        summary.setAttribute('aria-expanded', 'false');
        openedByHover = false;
      };

      menu.addEventListener('pointerenter', (event) => {
        if (event.pointerType !== 'mouse' || !finePointer.matches) return;
        clearTimeout(timer);
        timer = setTimeout(open, OPEN_DELAY);
      });

      menu.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'mouse' || !finePointer.matches) return;
        clearTimeout(timer);
        timer = setTimeout(close, CLOSE_DELAY);
      });

      // Un clic juste après une ouverture au survol ne doit pas refermer le menu.
      summary.addEventListener('click', (event) => {
        if (openedByHover && details.open) {
          event.preventDefault();
          openedByHover = false;
        }
      });

      details.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && details.open) {
          details.removeAttribute('open');
          summary.setAttribute('aria-expanded', 'false');
          summary.focus();
        }
      });
    });
  };

  /* ---------- Initialisation ---------- */
  const init = () => {
    measure();
    updateSolid();
    bindHoverMenus();

    const sectionHeader = document.querySelector('.section-header');
    if (sectionHeader && 'ResizeObserver' in window && !sectionHeader.dataset.tapisObserved) {
      sectionHeader.dataset.tapisObserved = 'true';
      new ResizeObserver(measure).observe(sectionHeader);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', measure, { passive: true });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Éditeur de thème : réinitialiser quand le header est rechargé.
  document.addEventListener('shopify:section:load', init);
})();
