/**
 * utils.js
 * Helpers genéricos reutilizáveis em toda a aplicação Demo.
 * Exposto no objeto global window.DemoUtils
 */

(function () {
  'use strict';

  /**
   * $ — Atalho para querySelector
   * @param {string} selector
   * @param {Element|Document} [scope=document]
   * @returns {Element|null}
   */
  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  /**
   * $$ — Atalho para querySelectorAll, retorna Array.
   * @param {string} selector
   * @param {Element|Document} [scope=document]
   * @returns {Element[]}
   */
  function $$(selector, scope) {
    return Array.from((scope || document).querySelectorAll(selector));
  }

  /**
   * on — Atalho para addEventListener com suporte a múltiplos elementos.
   */
  function on(target, event, handler, options) {
    if (!target) return;
    if (target.length !== undefined && typeof target.forEach === 'function') {
      target.forEach((el) => el.addEventListener(event, handler, options));
    } else {
      target.addEventListener(event, handler, options);
    }
  }

  /**
   * debounce — Atrasa execução até o usuário parar de disparar o evento.
   */
  function debounce(fn, wait = 200) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  /**
   * throttle — Limita execução a 1x por intervalo.
   */
  function throttle(fn, wait = 100) {
    let last = 0;
    return function (...args) {
      const now = Date.now();
      if (now - last >= wait) {
        last = now;
        fn.apply(this, args);
      }
    };
  }

  /**
   * formatBRL — Formata número como moeda BRL (R$ 1.234,56).
   */
  function formatBRL(value) {
    if (value == null || isNaN(value)) return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  }

  /**
   * formatDate — Formata Date para "DD/MM/AAAA"
   */
  function formatDate(value) {
    const d = (value instanceof Date) ? value : new Date(value);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('pt-BR');
  }

  /**
   * formatDateTime — "DD/MM/AAAA HH:mm"
   */
  function formatDateTime(value) {
    const d = (value instanceof Date) ? value : new Date(value);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleString('pt-BR', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  }

  /**
   * timeAgo — "há X minutos/horas/dias"
   */
  function timeAgo(value) {
    const d = (value instanceof Date) ? value : new Date(value);
    if (isNaN(d.getTime())) return '';
    const seconds = Math.floor((Date.now() - d.getTime()) / 1000);
    if (seconds < 60) return 'agora';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `há ${minutes} min`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `há ${hours}h`;
    const days = Math.floor(hours / 24);
    if (days === 1) return 'ontem';
    if (days < 7) return `há ${days} dias`;
    return formatDate(d);
  }

  /**
   * initials — Devolve iniciais a partir de um nome completo.
   */
  function initials(name) {
    if (!name) return '';
    const parts = String(name).trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /**
   * uid — Gera ID semi-único.
   */
  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  /**
   * createEl — Cria elemento com atributos e filhos.
   */
  function createEl(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') el.className = v;
      else if (k === 'dataset') Object.entries(v).forEach(([dk, dv]) => (el.dataset[dk] = dv));
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (v !== false && v != null) el.setAttribute(k, v);
    });
    (Array.isArray(children) ? children : [children]).forEach((c) => {
      if (c == null) return;
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  }

  /**
   * trapFocus — Mantém o foco dentro de um container (modais).
   * Retorna função de cleanup.
   */
  function trapFocus(container) {
    if (!container) return () => {};
    const selectors = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    function handle(e) {
      if (e.key !== 'Tab') return;
      const focusable = Array.from(container.querySelectorAll(selectors));
      if (!focusable.length) return;
      const first = focusable[0];
      const last  = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    container.addEventListener('keydown', handle);
    return () => container.removeEventListener('keydown', handle);
  }

  // Expor no escopo global
  window.DemoUtils = {
    $,
    $$,
    on,
    debounce,
    throttle,
    formatBRL,
    formatDate,
    formatDateTime,
    timeAgo,
    initials,
    uid,
    createEl,
    trapFocus,
  };
})();
