/*
 * tapis-recently-viewed.js — Section « Vus récemment ».
 * Lit la liste mémorisée par tapis-product.js (localStorage « tapis:recently-viewed »), puis récupère
 * la carte de chaque produit grâce à l'API de rendu des sections de Shopify (section tapis-recent-card).
 * Chargement différé après l'affichage de la page. Aucune dépendance externe.
 */
if (!customElements.get('tapis-recently-viewed')) {
  customElements.define(
    'tapis-recently-viewed',
    class TapisRecentlyViewed extends HTMLElement {
      connectedCallback() {
        let handles = [];
        try {
          handles = JSON.parse(localStorage.getItem('tapis:recently-viewed') || '[]');
        } catch (error) {
          return;
        }
        const limit = parseInt(this.dataset.limit, 10) || 4;
        this.handles = handles.filter((h) => h && h !== this.dataset.current).slice(0, limit);
        if (!this.handles.length) return;

        // Chargement après l'affichage de la page, sans gêner le rendu principal.
        const start = () => this.load();
        if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 2500 });
        else setTimeout(start, 1200);
      }

      async load() {
        const root = (this.dataset.root || '/').replace(/\/$/, '');
        const results = await Promise.all(
          this.handles.map((handle) =>
            fetch(`${root}/products/${encodeURIComponent(handle)}?section_id=tapis-recent-card`)
              .then((response) => (response.ok ? response.text() : ''))
              .catch(() => '')
          )
        );

        const list = this.querySelector('[data-recent-list]');
        const parser = new DOMParser();
        results.forEach((html) => {
          if (!html) return;
          const card = parser.parseFromString(html, 'text/html').querySelector('.tapis-card');
          if (!card) return;
          const item = document.createElement('li');
          item.className = 'tapis-product-grid__item';
          item.append(document.importNode(card, true));
          list.append(item);
        });

        if (list.children.length) this.hidden = false;
      }
    }
  );
}
