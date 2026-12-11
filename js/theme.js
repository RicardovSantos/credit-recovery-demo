/**
 * theme.js — Tema global claro/escuro
 * Aplica preferencia salva e controla o toggle.
 */

(function () {
  'use strict';

  var STORAGE_KEY = 'demo-theme';

  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function getPreferredTheme() {
    var stored = getStoredTheme();
    if (stored === 'light' || stored === 'dark') return stored;
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }

  function updateToggle(btn, theme) {
    if (!btn) return;
    var isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Ativar tema claro' : 'Ativar tema escuro');
  }

  function initThemeToggle(selector) {
    var btn = document.querySelector(selector || '#themeToggle');
    if (!btn) return;

    updateToggle(btn, document.documentElement.getAttribute('data-theme') || getPreferredTheme());

    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      updateToggle(btn, next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        /* ignore */
      }
    });
  }

  function initTheme() {
    var theme = getPreferredTheme();
    applyTheme(theme);
    initThemeToggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
  } else {
    initTheme();
  }

  window.DemoTheme = {
    applyTheme: applyTheme,
    initThemeToggle: initThemeToggle
  };
})();
