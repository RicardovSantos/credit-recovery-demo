/**
 * login.js — Tela de login (visual estático)
 * Visual: troca de abas, mostrar/esconder senha, redireciona para dashboard
 */

(function () {
  'use strict';

  const { $, $$, on } = window.DemoUtils;

  /* ===== Tabs Funcionário / Cliente ===== */
  function initTabs() {
    const tabs = $$('.login__tab');
    tabs.forEach((tab) => {
      on(tab, 'click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
      });
    });
  }

  /* ===== Mostrar / esconder senha ===== */
  function initTogglePass() {
    const toggle = $('#togglePass');
    const input = $('#loginPass');
    if (!toggle || !input) return;

    on(toggle, 'click', () => {
      const isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      toggle.setAttribute('aria-label', isPass ? 'Esconder senha' : 'Mostrar senha');
    });
  }

  /* ===== Submit do formulário ===== */
  function initSubmit() {
    const form = $('#loginForm');
    if (!form) return;

    on(form, 'submit', (e) => {
      e.preventDefault();
      const email = $('#loginEmail').value.trim();
      const pass = $('#loginPass').value.trim();

      if (!email || !pass) {
        // Não bloqueia o redirect — modo demo
        return;
      }

      const submitBtn = $('.login__submit', form);
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<svg style="width:18px;height:18px;animation:spin 1s linear infinite" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Entrando...';

      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 700);
    });
  }

  /* ===== Ano dinâmico ===== */
  function initYear() {
    const y = $('#currentYear');
    if (y) y.textContent = new Date().getFullYear();
  }

  function boot() {
    initTabs();
    initTogglePass();
    initSubmit();
    initYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
