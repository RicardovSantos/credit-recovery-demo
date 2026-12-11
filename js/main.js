/**
 * main.js — Boot da landing page Demo
 * Responsável por: header sticky, mobile nav, scroll-spy,
 * carrossel de depoimentos, formulário WhatsApp, assistente virtual.
 */

(function () {
  'use strict';

  const { $, $$, on, throttle, formatDateTime } = window.DemoUtils;

  // CONSTANTES — TROQUE PELO NÚMERO REAL ANTES DE PUBLICAR
  const WHATSAPP_NUMBER = '5500000000000'; // formato 55DDDNNNNNNNNN

  /* ===================================================
     1. HEADER — sticky, blur ao rolar, scroll-spy
     =================================================== */
  function initHeader() {
    const header = $('#siteHeader');
    if (!header) return;

    const onScroll = throttle(() => {
      header.classList.toggle('is-scrolled', window.scrollY > 60);
    }, 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ===================================================
     2. MOBILE NAV — toggle drawer
     =================================================== */
  function initMobileNav() {
    const toggle = $('#navToggle');
    const nav = $('#siteNav');
    if (!toggle || !nav) return;

    const close = () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
      document.body.style.overflow = '';
    };

    on(toggle, 'click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Fecha ao clicar em link
    $$('.site-nav__link', nav).forEach((link) => {
      on(link, 'click', close);
    });

    // Fecha ao clicar fora (overlay)
    on(nav, 'click', (e) => {
      if (e.target === nav) close();
    });

    // Fecha com ESC
    on(document, 'keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) close();
    });
  }

  /* ===================================================
     3. SCROLL SPY — destaca link do menu da seção visível
     =================================================== */
  function initScrollSpy() {
    const sections = $$('main section[id]');
    const links = $$('.site-nav__link');
    if (!sections.length || !links.length) return;

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((link) => {
              const href = link.getAttribute('href');
              link.classList.toggle('is-active', href === `#${id}`);
              if (href === `#${id}`) link.setAttribute('aria-current', 'page');
              else link.removeAttribute('aria-current');
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
  }

  /* ===================================================
     4. CARROSSEL DE DEPOIMENTOS
     =================================================== */
  function initCarousel() {
    const carousel = $('[data-carousel]');
    if (!carousel) return;

    const track = $('[data-carousel-track]', carousel);
    const slides = $$('.carousel__slide', track);
    const prev = $('[data-carousel-prev]', carousel);
    const next = $('[data-carousel-next]', carousel);
    const dotsWrap = $('[data-carousel-dots]', carousel);
    if (!track || !slides.length) return;

    let current = 0;
    let autoTimer = null;
    const AUTO_INTERVAL = 5000;

    function getSlidesPerView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }

    function maxIndex() {
      return Math.max(0, slides.length - getSlidesPerView());
    }

    function update() {
      const slidesPerView = getSlidesPerView();
      const slideWidth = 100 / slidesPerView;
      track.style.transform = `translateX(-${current * slideWidth}%)`;

      $$('.carousel__dot', dotsWrap).forEach((dot, i) => {
        dot.classList.toggle('is-active', i === current);
        dot.setAttribute('aria-selected', String(i === current));
      });
    }

    function go(idx) {
      const max = maxIndex();
      if (idx < 0) current = max;
      else if (idx > max) current = 0;
      else current = idx;
      update();
    }

    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      const total = maxIndex() + 1;
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('li');
        dot.className = 'carousel__dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Ir para depoimento ${i + 1}`);
        dot.setAttribute('tabindex', '0');
        dot.addEventListener('click', () => go(i));
        dot.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            go(i);
          }
        });
        dotsWrap.appendChild(dot);
      }
    }

    function startAuto() {
      stopAuto();
      autoTimer = setInterval(() => go(current + 1), AUTO_INTERVAL);
    }
    function stopAuto() {
      if (autoTimer) clearInterval(autoTimer);
    }

    // Eventos
    on(prev, 'click', () => { go(current - 1); startAuto(); });
    on(next, 'click', () => { go(current + 1); startAuto(); });

    on(carousel, 'mouseenter', stopAuto);
    on(carousel, 'mouseleave', startAuto);

    // Swipe touch
    let touchStartX = 0;
    on(track, 'touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    on(track, 'touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 50) {
        go(current + (dx < 0 ? 1 : -1));
        startAuto();
      }
    }, { passive: true });

    // Keyboard
    on(carousel, 'keydown', (e) => {
      if (e.key === 'ArrowLeft') { go(current - 1); startAuto(); }
      if (e.key === 'ArrowRight') { go(current + 1); startAuto(); }
    });

    // Resize
    window.addEventListener('resize', throttle(() => {
      buildDots();
      go(Math.min(current, maxIndex()));
    }, 200));

    buildDots();
    update();
    startAuto();
  }

  /* ===================================================
     5. FORMULÁRIO DE CONTATO → WHATSAPP
     =================================================== */
  function initContactForm() {
    const form = $('#contatoForm');
    if (!form) return;

    on(form, 'submit', (e) => {
      e.preventDefault();
      const nome = $('#contatoNome').value.trim();
      const msg = $('#contatoMsg').value.trim();
      const nomeErr = $('#contatoNomeErr');
      const msgErr  = $('#contatoMsgErr');

      let ok = true;
      nomeErr.textContent = '';
      msgErr.textContent  = '';

      if (nome.length < 3) {
        nomeErr.textContent = 'Informe seu nome completo.';
        ok = false;
      }
      if (msg.length < 10) {
        msgErr.textContent = 'Conte um pouco mais sobre seu desafio (mín. 10 caracteres).';
        ok = false;
      }
      if (!ok) return;

      const text = encodeURIComponent(
        `Olá Demo! Sou ${nome}.\n\n${msg}`
      );
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
      window.open(url, '_blank', 'noopener');
    });

    // Limpa erro ao digitar
    on($('#contatoNome'), 'input', () => $('#contatoNomeErr').textContent = '');
    on($('#contatoMsg'),  'input', () => $('#contatoMsgErr').textContent  = '');
  }

  /* ===================================================
     6. ASSISTENTE VIRTUAL
     =================================================== */
  function initVirtualAssistant() {
    const fab = $('#vaFab');
    const panel = $('#vaPanel');
    const closeBtn = $('#vaClose');
    const messages = $('#vaMessages');
    const form = $('#vaForm');
    const input = $('#vaInput');
    const chips = $$('.va-chip');

    if (!fab || !panel) return;

    function open() {
      panel.classList.add('is-open');
      fab.setAttribute('aria-expanded', 'true');
      setTimeout(() => input?.focus(), 200);
    }
    function close() {
      panel.classList.remove('is-open');
      fab.setAttribute('aria-expanded', 'false');
      fab.focus();
    }
    function toggle() {
      if (panel.classList.contains('is-open')) close();
      else open();
    }

    on(fab, 'click', toggle);
    on(closeBtn, 'click', close);
    on(document, 'keydown', (e) => {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) close();
    });

    function appendMessage(text, type = 'user') {
      const wrap = document.createElement('div');
      wrap.className = `va-msg va-msg--${type}`;

      const av = document.createElement('span');
      av.className = 'avatar avatar-sm';
      av.textContent = type === 'user' ? 'V' : 'S';
      if (type === 'bot') av.style.background = 'var(--gradient-brand)';

      const p = document.createElement('p');
      p.textContent = text;

      wrap.appendChild(av);
      wrap.appendChild(p);
      messages.appendChild(wrap);
      messages.scrollTop = messages.scrollHeight;
    }

    const cannedReplies = {
      'Quero recuperar minha carteira':
        'Que ótimo! Para começar, gostaria de saber: qual o tamanho aproximado da sua carteira inadimplente? Você pode falar com um especialista pelo WhatsApp também: clique no botão "Enviar via WhatsApp" no formulário de contato.',
      'Como funciona a Taxa de Êxito?':
        'A Taxa de Êxito (Success Fee) significa que você só paga quando recuperarmos efetivamente o valor. O percentual varia entre 5% e 30%, dependendo da idade da dívida e do tipo de carteira. Sem custos fixos, sem taxas de adesão.',
      'Falar com um humano':
        'Claro! Vou te direcionar para nosso WhatsApp. Você pode rolar até a seção "Contato" e enviar uma mensagem direta, ou ligar para (11) 9999-9999.',
    };

    function botReply(userMsg) {
      let reply = cannedReplies[userMsg];
      if (!reply) {
        reply = `Recebi sua mensagem: "${userMsg}". Um especialista vai te responder em breve! Para um contato mais rápido, use o formulário da seção Contato.`;
      }
      setTimeout(() => appendMessage(reply, 'bot'), 700);
    }

    chips.forEach((chip) => {
      on(chip, 'click', () => {
        const msg = chip.dataset.msg;
        appendMessage(msg, 'user');
        botReply(msg);
      });
    });

    on(form, 'submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      appendMessage(text, 'user');
      botReply(text);
      input.value = '';
    });
  }

  /* ===================================================
     7. ANO DINÂMICO NO FOOTER
     =================================================== */
  function initFooterYear() {
    const yearEl = $('#currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* ===================================================
     BOOT
     =================================================== */
  function boot() {
    initHeader();
    initMobileNav();
    initScrollSpy();
    initCarousel();
    initContactForm();
    initVirtualAssistant();
    initFooterYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
