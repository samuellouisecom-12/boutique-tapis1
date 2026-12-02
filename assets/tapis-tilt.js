/*
 * tapis-tilt.js — Inclinaison douce des éléments [data-tapis-tilt] au mouvement de la souris.
 *
 * Actif uniquement si :
 *   - l'appareil a une souris précise (hover: hover) et (pointer: fine) → jamais sur écran tactile ;
 *   - le visiteur n'a pas demandé à réduire les animations ;
 *   - les réglages du thème « animations » et « effets 3D » sont activés.
 *
 * Écrit les variables CSS --rx, --ry (degrés) et --tilt-x, --tilt-y (-1 à 1) sur l'élément.
 * L'amplitude maximale vient de la variable CSS --tapis-tilt-max (réglage du thème).
 * Une seule écoute déléguée pour toute la page ; calculs regroupés par requestAnimationFrame.
 */
(() => {
  if (window.tapisTilt) return;

  const root = document.documentElement;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const isEnabled = () =>
    finePointer.matches &&
    !reducedMotion.matches &&
    !root.classList.contains('tapis-motion-off') &&
    !root.classList.contains('tapis-3d-off');

  const readMax = (el) => {
    const local = parseFloat(getComputedStyle(el).getPropertyValue('--tilt-max'));
    if (!Number.isNaN(local)) return local;
    const global = parseFloat(getComputedStyle(root).getPropertyValue('--tapis-tilt-max'));
    return Number.isNaN(global) ? 0 : global;
  };

  let active = null;
  let frame = 0;
  let lastEvent = null;

  const reset = (el) => {
    el.classList.remove('is-tilting');
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
    el.style.removeProperty('--tilt-x');
    el.style.removeProperty('--tilt-y');
  };

  const update = () => {
    frame = 0;
    if (!active || !lastEvent) return;
    const box = active.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const x = Math.max(-1, Math.min(1, ((lastEvent.clientX - box.left) / box.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((lastEvent.clientY - box.top) / box.height) * 2 - 1));
    const max = active._tapisTiltMax;
    active.style.setProperty('--rx', `${(-y * max).toFixed(2)}deg`);
    active.style.setProperty('--ry', `${(x * max).toFixed(2)}deg`);
    active.style.setProperty('--tilt-x', x.toFixed(3));
    active.style.setProperty('--tilt-y', y.toFixed(3));
  };

  const onMove = (event) => {
    if (event.pointerType !== 'mouse' || !isEnabled()) return;
    const target = event.target instanceof Element ? event.target.closest('[data-tapis-tilt]') : null;

    if (target !== active) {
      if (active) reset(active);
      active = target;
      if (active) {
        active._tapisTiltMax = readMax(active);
        active.classList.add('is-tilting');
      }
    }

    if (!active) return;
    lastEvent = event;
    if (!frame) frame = requestAnimationFrame(update);
  };

  const release = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (active) reset(active);
    active = null;
  };

  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', release);
  window.addEventListener('blur', release);
  finePointer.addEventListener('change', release);
  reducedMotion.addEventListener('change', release);

  window.tapisTilt = { release };
})();
