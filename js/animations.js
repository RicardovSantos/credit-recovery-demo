/**
 * animations.js
 * Animações de entrada baseadas em IntersectionObserver.
 * Aplica classe `.is-visible` em elementos `.reveal` quando entram na viewport.
 */

(function () {
  'use strict';

  function initReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: tornar todos visíveis
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Pequeno stagger conforme a posição entre os irmãos
            const idx = Array.from(entry.target.parentElement?.children || []).indexOf(entry.target);
            const delay = Math.min(idx * 80, 400);
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();
