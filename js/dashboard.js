/** dashboard.js - Boot do painel Demo */
(function () {
  'use strict';
  var U = window.DemoUtils;
  var $ = U.$, $$ = U.$$, on = U.on;
  var formatBRL = U.formatBRL, formatDate = U.formatDate;
  var data = window.DemoMock;

  function showToast(message, type) {
    type = type || 'info';
    var c = $('#toastContainer'); if (!c) return;
    var t = document.createElement('div');
    t.className = 'toast toast--' + type;
    t.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:18px;height:18px"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg><span>' + message + '</span>';
    c.appendChild(t);
    setTimeout(function () {
      t.style.transition = 'all .3s ease';
      t.style.opacity = '0';
      t.style.transform = 'translateX(40px)';
      setTimeout(function () { t.remove(); }, 300);
    }, 3200);
  }

  function initSidebar() {
    var sb = $('#dashSidebar'), op = $('#sidebarOpen'), cl = $('#sidebarClose');
    if (!sb) return;
    on(op, 'click', function () { sb.classList.add('is-open'); });
    on(cl, 'click', function () { sb.classList.remove('is-open'); });
    on(sb, 'click', function (e) { if (e.target === sb) sb.classList.remove('is-open'); });
    on(document, 'keydown', function (e) { if (e.key === 'Escape') sb.classList.remove('is-open'); });
  }

  var VIEW_META = {
    overview: { title: 'Visao Geral', subtitle: 'Acompanhe a performance da sua operacao' },
    kanban: { title: 'Kanban de Cobrancas', subtitle: 'Clique num card para detalhes' },
    devedores: { title: 'Devedores', subtitle: 'Cadastro e enriquecimento da base' },
    dividas: { title: 'Dividas', subtitle: 'Gestao de dividas registradas' },
    acordos: { title: 'Acordos', subtitle: 'Negociacoes e parcelamentos' },
    promessas: { title: 'Promessas', subtitle: 'SLA e cumprimento' },
    carteiras: { title: 'Carteiras', subtitle: 'Carteiras das empresas-credoras' },
    empresas: { title: 'Empresas Credoras', subtitle: 'Clientes da Demo' },
    funcionarios: { title: 'Funcionarios', subtitle: 'Equipe e indicadores' },
    repasses: { title: 'Repasses & Exito', subtitle: 'Modelo Success Fee' },
    relatorios: { title: 'Relatorios', subtitle: 'Inteligencia operacional' },
    auditoria: { title: 'Auditoria & Logs', subtitle: 'Historico de acoes' },
    configuracoes: { title: 'Configuracoes', subtitle: 'Perfil e sistema' }
  };

  function activateView(v) {
    $$('.dash-nav__item').forEach(function (b) { b.classList.toggle('is-active', b.dataset.view === v); });
    $$('.dash-view').forEach(function (x) { x.classList.toggle('is-active', x.dataset.viewContent === v); });
    var m = VIEW_META[v];
    if (m) {
      var t = $('#viewTitle'); if (t) t.textContent = m.title;
      var s = $('#viewSubtitle'); if (s) s.textContent = m.subtitle;
    }
    var sb = $('#dashSidebar'); if (sb) sb.classList.remove('is-open');
    var dc = $('.dash-content'); if (dc) dc.scrollTo({ top: 0, behavior: 'smooth' });
    closeAllDropdowns();
  }

  function initViewNav() {
    $$('.dash-nav__item').forEach(function (b) { on(b, 'click', function () { activateView(b.dataset.view); }); });
    $$('[data-go-view]').forEach(function (b) { on(b, 'click', function () { activateView(b.dataset.goView); }); });
  }

  function ensureInitialView() {
    if ($('.dash-view.is-active')) return;
    var btn = $('.dash-nav__item.is-active') || $('.dash-nav__item[data-view="overview"]');
    activateView(btn ? btn.dataset.view : 'overview');
  }

  function closeAllDropdowns() {
    $$('.topbar-dropdown.is-open').forEach(function (d) { d.classList.remove('is-open'); });
    var sd = $('#searchDropdown'); if (sd) sd.classList.remove('is-open');
  }

  function initDropdowns() {
    $$('.topbar-dropdown').forEach(function (dd) {
      var tg = dd.querySelector('[data-dropdown-trigger]');
      if (!tg) return;
      on(tg, 'click', function (e) {
        e.stopPropagation();
        var was = dd.classList.contains('is-open');
        closeAllDropdowns();
        if (!was) dd.classList.add('is-open');
      });
    });
    on(document, 'click', function (e) {
      if (!e.target.closest('.topbar-dropdown') && !e.target.closest('#globalSearch')) closeAllDropdowns();
    });
    on(document, 'keydown', function (e) { if (e.key === 'Escape') closeAllDropdowns(); });
  }

  function renderNotifs() {
    var list = $('#notifList'), aL = $('#alertList');
    if (!list || !data.alertas) return;
    var ic = {
      info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
      aviso: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="m10.29 3.86-8.4 14.55A2 2 0 0 0 3.6 21.4h16.8a2 2 0 0 0 1.71-2.99L13.71 3.86a2 2 0 0 0-3.42 0Z"/></svg>',
      critico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
    };
    function render(arr, target) {
      target.innerHTML = arr.map(function (a) {
        return '<li><button type="button" class="notif-item ' + (a.lido ? '' : 'notif-item--unread') + '">' +
          '<span class="notif-item__icon notif-item__icon--' + a.prioridade + '">' + (ic[a.prioridade] || ic.info) + '</span>' +
          '<div class="notif-item__body"><strong class="notif-item__title">' + a.titulo + '</strong>' +
          '<span class="notif-item__msg">' + a.msg + '</span>' +
          '<span class="notif-item__time">' + a.tempo + '</span></div></button></li>';
      }).join('');
    }
    render(data.alertas, list);
    if (aL) render(data.alertas.filter(function (a) { return a.prioridade === 'critico'; }), aL);

    var u = data.alertas.filter(function (a) { return !a.lido; }).length;
    var cu = data.alertas.filter(function (a) { return !a.lido && a.prioridade === 'critico'; }).length;
    var nb = $('#notifBadge'); if (nb) nb.textContent = String(u);
    var ab = $('#alertBadge'); if (ab) ab.textContent = String(cu);
    var mr = $('#markAllRead');
    if (mr) on(mr, 'click', function () {
      data.alertas.forEach(function (a) { a.lido = true; });
      renderNotifs();
      showToast('Todas marcadas como lidas', 'success');
    });
  }

  function initSearch() {
    var inp = $('#globalSearchInput'), dd = $('#searchDropdown');
    if (!inp || !dd) return;
    var items = data.searchIndex();
    var lab = { devedor: 'Devedor', divida: 'Divida', acordo: 'Acordo', empresa: 'Empresa', funcionario: 'Funcionario' };
    function render(rs, q) {
      if (!rs.length) { dd.innerHTML = '<div class="search-empty">Nenhum resultado para "' + String(q).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }) + '"</div>'; return; }
      dd.innerHTML = rs.slice(0, 8).map(function (r) {
        return '<button type="button" class="search-result" data-tipo="' + r.tipo + '">' +
          '<span class="search-result__type search-result__type--' + r.tipo + '">' + lab[r.tipo] + '</span>' +
          '<div class="search-result__body"><strong>' + r.titulo + '</strong><small>' + r.sub + '</small></div></button>';
      }).join('');
    }
    on(inp, 'input', function () {
      var q = inp.value.trim().toLowerCase();
      if (!q) { dd.classList.remove('is-open'); return; }
      var rs = items.filter(function (it) { return it.titulo.toLowerCase().indexOf(q) !== -1 || it.sub.toLowerCase().indexOf(q) !== -1; });
      render(rs, q);
      dd.classList.add('is-open');
    });
    on(inp, 'focus', function () { if (inp.value.trim()) dd.classList.add('is-open'); });
    on(dd, 'click', function (e) {
      var b = e.target.closest('.search-result'); if (!b) return;
      var map = { devedor: 'devedores', divida: 'dividas', acordo: 'acordos', empresa: 'empresas', funcionario: 'funcionarios' };
      activateView(map[b.dataset.tipo] || 'overview');
      dd.classList.remove('is-open'); inp.value = '';
    });
  }

  function renderMov() {
    var list = $('#movimentacoesList');
    if (!list || !data.movimentacoes) return;
    var ic = {
      success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>',
      info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
      warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>',
      primary: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M11 17H7a5 5 0 0 1 0-10h4M13 7h4a5 5 0 0 1 0 10h-4M8 12h8"/></svg>',
      danger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="m12 1 3 6 6 1-4.5 4.5L18 19l-6-3-6 3 1.5-6.5L3 8l6-1z"/></svg>'
    };
    list.innerHTML = data.movimentacoes.map(function (m) {
      return '<li class="timeline__item"><span class="timeline__icon timeline__icon--' + m.icon + '">' + (ic[m.icon] || ic.info) + '</span>' +
        '<div class="timeline__body"><p class="timeline__title">' + m.titulo + '</p>' +
        '<span class="timeline__meta"><span>' + m.tempo + '</span><span>·</span><span>' + m.por + '</span></span></div></li>';
    }).join('');
  }

  var COL_COLOR = { 1: 'var(--kanban-novo)', 2: 'var(--kanban-contato)', 3: 'var(--kanban-negoc)', 4: 'var(--kanban-acordo)', 5: 'var(--kanban-pago)', 6: 'var(--kanban-juridico)' };

  function cardHtml(c, ac) {
    return '<article class="kanban-card" draggable="true" data-card-id="' + c.id + '" style="--accent:' + ac + '; border-left-color:' + ac + '">' +
      '<header class="kanban-card__head"><span class="kanban-card__protocol">#' + c.protocolo + '</span>' +
      '<span class="kanban-card__priority kanban-card__priority--' + c.prioridade + '">' + c.prioridade + '</span></header>' +
      '<h4 class="kanban-card__title">' + c.devedor + '</h4>' +
      '<p class="kanban-card__company">' + c.empresa + '</p>' +
      '<p class="kanban-card__amount">' + formatBRL(c.valor) + '</p>' +
      '<footer class="kanban-card__foot"><small>' + c.dias + 'd</small>' +
      '<span class="avatar avatar-sm kanban-card__avatar">' + c.responsavel + '</span></footer></article>';
  }

  function renderKanbanInto(t, mini) {
    if (!t || !data.kanbanColumns) return;
    t.innerHTML = data.kanbanColumns.map(function (col) {
      var all = data.kanbanCards.filter(function (c) { return c.coluna === col.id; });
      var cs = mini ? all.slice(0, 3) : all;
      return '<section class="kanban__column" data-column-id="' + col.id + '" aria-label="' + col.nome + '">' +
        '<header class="kanban__column-head"><div class="kanban__column-title">' +
        '<span class="kanban__column-color" style="--color:' + COL_COLOR[col.id] + '"></span>' + col.nome + '</div>' +
        '<span class="kanban__count">' + all.length + '</span></header>' +
        '<div class="kanban__list">' + cs.map(function (c) { return cardHtml(c, COL_COLOR[col.id]); }).join('') + '</div></section>';
    }).join('');
  }
  function renderKanban() { renderKanbanInto($('#kanban'), false); }
  function renderOverviewKanban() { renderKanbanInto($('#overviewKanban'), true); }

  function actBtns() {
    return '<button type="button" class="tooltip" data-tooltip="Visualizar" data-action="view"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/></svg></button>' +
      '<button type="button" class="tooltip" data-tooltip="Editar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/></svg></button>' +
      '<button type="button" class="delete tooltip" data-tooltip="Excluir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><polyline points="3,6 5,6 21,6"/></svg></button>';
  }

  function renderDevedores() {
    var tb = $('#devedoresTable'); if (!tb || !data.devedores) return;
    tb.innerHTML = data.devedores.map(function (d) {
      var ini = d.nome.split(' ').map(function (p) { return p[0]; }).slice(0, 2).join('').toUpperCase();
      var pct = Math.round(d.score * 100);
      var cor = d.score >= 0.7 ? 'var(--color-success)' : d.score >= 0.5 ? 'var(--color-warning)' : 'var(--color-danger)';
      return '<tr><td><div class="name-cell"><span class="avatar avatar-sm">' + ini + '</span><div><strong>' + d.nome + '</strong><small>' + (d.tipo === 'PF' ? 'PF' : 'PJ') + '</small></div></div></td>' +
        '<td><span class="amount-sm">' + d.doc + '</span></td>' +
        '<td><div><small>' + d.email + '</small></div><div><small>' + d.telefone + '</small></div></td>' +
        '<td>' + d.cidade + '/' + d.uf + '</td><td>' + d.dividas + '</td>' +
        '<td><span class="amount">' + formatBRL(d.valorAberto) + '</span></td>' +
        '<td><div class="score-bar"><div class="score-bar-track"><div class="score-bar-fill" style="width:' + pct + '%; background:' + cor + '"></div></div><span style="font-size:11px;color:' + cor + ';font-weight:600">' + pct + '%</span></div></td>' +
        '<td><div class="table-actions">' + actBtns() + '</div></td></tr>';
    }).join('');
  }

  function renderDividas() {
    var tb = $('#dividasTable'); if (!tb || !data.dividas) return;
    var st = { em_cobranca: 'badge-info', em_negociacao: 'badge-warning', acordo: 'badge-primary', paga: 'badge-success', juridico: 'badge-danger' };
    var stL = { em_cobranca: 'Em cobranca', em_negociacao: 'Negociando', acordo: 'Acordo', paga: 'Paga', juridico: 'Juridico' };
    var pr = { baixa: 'badge-neutral', media: 'badge-info', alta: 'badge-warning', urgente: 'badge-danger' };
    tb.innerHTML = data.dividas.map(function (d) {
      return '<tr data-protocolo="' + d.protocolo + '"><td><span class="amount-sm">#' + d.protocolo + '</span></td>' +
        '<td><strong>' + d.devedor + '</strong></td><td>' + d.empresa + '</td>' +
        '<td><span class="amount">' + formatBRL(d.valor) + '</span></td>' +
        '<td>' + formatDate(d.vencimento) + '</td><td>' + d.dias + 'd</td>' +
        '<td><span class="badge ' + pr[d.prioridade] + '">' + d.prioridade + '</span></td>' +
        '<td><span class="badge ' + st[d.status] + '">' + stL[d.status] + '</span></td>' +
        '<td><div class="table-actions">' + actBtns() + '</div></td></tr>';
    }).join('');
  }

  function renderAcordos() {
    var tb = $('#acordosTable'); if (!tb || !data.acordos) return;
    var tL = { a_vista: 'A vista', parcelado: 'Parcelado', dacao_bens: 'Dacao' };
    var st = { ativo: 'badge-info', pendente: 'badge-warning', cumprido: 'badge-success', quebrado: 'badge-danger' };
    tb.innerHTML = data.acordos.map(function (a) {
      return '<tr><td><span class="amount-sm">#' + a.numero + '</span></td>' +
        '<td><strong>' + a.devedor + '</strong></td>' +
        '<td>' + (tL[a.tipo] || a.tipo) + '</td>' +
        '<td><span class="amount">' + formatBRL(a.valorTotal) + '</span></td>' +
        '<td>' + a.desconto + '%</td><td>' + a.parcelas + '</td>' +
        '<td><span class="badge ' + st[a.status] + '">' + a.status + '</span></td>' +
        '<td><div class="table-actions">' + actBtns() + '</div></td></tr>';
    }).join('');
  }

  function renderEmpresas() {
    var tb = $('#empresasTable'); if (!tb || !data.empresas) return;
    var st = { ativo: 'badge-success', suspenso: 'badge-warning', inativo: 'badge-neutral' };
    tb.innerHTML = data.empresas.map(function (e) {
      var ini = e.fantasia.split(' ').map(function (p) { return p[0]; }).slice(0, 2).join('').toUpperCase();
      return '<tr><td><div class="name-cell"><span class="avatar avatar-sm">' + ini + '</span><div><strong>' + e.fantasia + '</strong><small>' + e.razao + '</small></div></div></td>' +
        '<td><span class="amount-sm">' + e.cnpj + '</span></td>' +
        '<td>' + e.cidade + '/' + e.uf + '</td>' +
        '<td>' + e.carteiras + '</td>' +
        '<td><span class="amount">' + formatBRL(e.valorAberto) + '</span></td>' +
        '<td><span class="badge ' + st[e.status] + '">' + e.status + '</span></td>' +
        '<td><div class="table-actions">' + actBtns() + '</div></td></tr>';
    }).join('');
  }

  function renderFuncionarios() {
    var tb = $('#funcionariosTable'); if (!tb || !data.funcionarios) return;
    tb.innerHTML = data.funcionarios.map(function (f) {
      var p = '';
      for (var i = 0; i < 5; i++) p += '<i' + (i < f.performance ? ' class="is-on"' : '') + '></i>';
      return '<tr><td><div class="name-cell"><span class="avatar avatar-sm">' + f.iniciais + '</span><div><strong>' + f.nome + '</strong></div></div></td>' +
        '<td>' + f.cargo + '</td><td><small>' + f.email + '</small></td>' +
        '<td>' + f.carteiras + '</td>' +
        '<td><span class="amount">' + formatBRL(f.recuperado) + '</span></td>' +
        '<td><div class="perf-bar">' + p + '</div></td>' +
        '<td><div class="table-actions">' + actBtns() + '</div></td></tr>';
    }).join('');
  }

  function renderPromessas() {
    var tb = $('#promessasTable'); if (!tb || !data.promessas) return;
    var st = { pendente: 'badge-warning', cumprida: 'badge-success', quebrada: 'badge-danger' };
    tb.innerHTML = data.promessas.map(function (p) {
      return '<tr><td><strong>' + p.devedor + '</strong></td>' +
        '<td><span class="amount-sm">#' + p.protocolo + '</span></td>' +
        '<td><span class="amount">' + formatBRL(p.valorPrometido) + '</span></td>' +
        '<td>' + formatDate(p.dataPromessa) + '</td>' +
        '<td>' + formatDate(p.dataLimite) + '</td>' +
        '<td><small>' + p.funcionario + '</small></td>' +
        '<td><span class="badge ' + st[p.status] + '">' + p.status + '</span></td>' +
        '<td><div class="table-actions">' + actBtns() + '</div></td></tr>';
    }).join('');
  }

  function renderCarteiras() {
    var g = $('#carteirasGrid'); if (!g || !data.carteiras) return;
    var stL = { em_cobranca: 'Em cobranca', encerrada: 'Encerrada', suspensa: 'Suspensa' };
    var stC = { em_cobranca: 'info', encerrada: 'success', suspensa: 'warning' };
    g.innerHTML = data.carteiras.map(function (c) {
      var pct = Math.round((c.recuperado / c.valorTotal) * 100);
      return '<article class="carteira-card"><header class="carteira-card__head">' +
        '<div><h3 class="carteira-card__name">' + c.nome + '</h3>' +
        '<p class="carteira-card__company">' + c.empresa + ' - ' + formatDate(c.dataRepasse) + '</p></div>' +
        '<span class="badge badge-' + stC[c.status] + '">' + stL[c.status] + '</span></header>' +
        '<div class="carteira-card__stats">' +
        '<div><small>Total dividas</small><strong>' + c.totalDividas + '</strong></div>' +
        '<div><small>Valor total</small><strong>' + formatBRL(c.valorTotal) + '</strong></div>' +
        '<div><small>Idade media</small><strong>' + c.idadeMedia + 'd</strong></div>' +
        '<div><small>Taxa Exito</small><strong>' + c.taxaExito + '%</strong></div></div>' +
        '<div class="carteira-card__progress"><div class="carteira-card__progress-bar">' +
        '<div class="carteira-card__progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="carteira-card__progress-meta"><span>' + formatBRL(c.recuperado) + ' recuperados</span><strong>' + pct + '%</strong></div></div>' +
        '<div class="table-actions" style="justify-content:flex-end">' + actBtns() + '</div></article>';
    }).join('');
  }

  function renderRepasses() {
    var tb = $('#repassesTable'); if (!tb || !data.repasses) return;
    var st = { calculado: 'badge-neutral', aprovado: 'badge-info', pago: 'badge-success', cancelado: 'badge-danger' };
    tb.innerHTML = data.repasses.map(function (r) {
      return '<tr><td><span class="amount-sm">#' + r.numero + '</span></td>' +
        '<td><strong>' + r.empresa + '</strong></td>' +
        '<td>' + r.periodo + '</td>' +
        '<td><span class="amount-sm">' + formatBRL(r.valorBruto) + '</span></td>' +
        '<td><span style="color:var(--color-primary);font-weight:600">' + formatBRL(r.valorTaxa) + '</span><br><small>' + r.taxaExito + '%</small></td>' +
        '<td><span class="amount">' + formatBRL(r.valorLiquido) + '</span></td>' +
        '<td><small>' + r.nf + '</small></td>' +
        '<td><span class="badge ' + st[r.status] + '">' + r.status + '</span></td>' +
        '<td><div class="table-actions">' + actBtns() + '</div></td></tr>';
    }).join('');
  }

  function renderAuditoria() {
    var tb = $('#auditoriaTable'); if (!tb || !data.auditoria) return;
    tb.innerHTML = data.auditoria.map(function (a) {
      return '<tr><td><small style="font-family:var(--font-mono)">' + a.data + '</small></td>' +
        '<td><strong>' + a.usuario + '</strong></td>' +
        '<td><span class="audit-acao audit-acao--' + a.acao + '">' + a.acao + '</span></td>' +
        '<td><span class="audit-tabela">' + a.tabela + '</span></td>' +
        '<td><small>#' + a.registro + '</small></td>' +
        '<td><small>' + a.detalhe + '</small></td>' +
        '<td><span class="audit-ip">' + a.ip + '</span></td></tr>';
    }).join('');
  }

  function renderCalendar() {
    var cal = $('#calendarMini'), ag = $('#agendaList');
    if (!cal || !ag || !data.atividades) return;
    var wd = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
    var today = 7;
    var ed = {}; data.atividades.forEach(function (a) { ed[a.dia] = true; });
    var html = wd.map(function (w) { return '<span class="calendar-mini__weekday">' + w + '</span>'; }).join('');
    for (var i = 0; i < 4; i++) html += '<span class="calendar-mini__day calendar-mini__day--inactive"></span>';
    for (var d = 1; d <= 31; d++) {
      var cls = ['calendar-mini__day'];
      if (d === today) cls.push('calendar-mini__day--today');
      if (ed[d]) cls.push('calendar-mini__day--has-event');
      html += '<button type="button" class="' + cls.join(' ') + '">' + d + '</button>';
    }
    cal.innerHTML = html;
    ag.innerHTML = data.atividades.map(function (a) {
      return '<li><div class="agenda__date"><strong>' + a.dia + '</strong><small>MAI</small></div>' +
        '<div class="agenda__body"><div class="agenda__title">' + a.titulo + '</div>' +
        '<span class="agenda__time">' + a.hora + '</span></div>' +
        '<span class="agenda__dot agenda__dot--' + a.cor + '"></span></li>';
    }).join('');
  }

  function openDrawer(d) {
    var dw = $('#debtDrawer'); if (!dw) return;
    dw.classList.add('is-open');
    dw.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (d) {
      var p = $('#drawerProtocol'); if (p) p.textContent = '#' + d.protocolo;
      var t = $('#drawerTitle'); if (t) t.textContent = d.devedor;
      var s = $('#drawerSub'); if (s) s.textContent = d.empresa + ' - Carteira ativa';
      var vo = $('#drawerValorOrig'); if (vo) vo.textContent = formatBRL(d.valor);
      var vj = $('#drawerJuros'); if (vj) vj.textContent = formatBRL(d.valor * 0.02);
      var va = $('#drawerValorAtual'); if (va) va.textContent = formatBRL(d.valor * 1.02);
      var dn = $('#drawerDevedorNome'); if (dn) dn.textContent = d.devedor;
      var ev = data.eventosDe(d.protocolo);
      var im = {
        whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
        ligacao: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>',
        email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><rect x="2" y="4" width="20" height="16" rx="2"/></svg>',
        sms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
      };
      var lab = { whatsapp: 'WhatsApp', ligacao: 'Ligacao', email: 'E-mail', sms: 'SMS' };
      var tl = $('#drawerTimeline');
      if (tl) tl.innerHTML = ev.map(function (e) {
        return '<li class="drawer-timeline__item">' +
          '<span class="drawer-timeline__icon drawer-timeline__icon--' + e.tipo + '">' + (im[e.tipo] || im.email) + '</span>' +
          '<div class="drawer-timeline__body">' +
          '<div class="drawer-timeline__head">' +
          '<span class="drawer-timeline__title">' + (lab[e.tipo] || e.tipo) + '</span>' +
          '<span class="drawer-timeline__time">' + e.data + '</span></div>' +
          '<p class="drawer-timeline__obs">' + e.obs + '</p>' +
          '<span class="drawer-timeline__author">' + e.funcionario + '</span></div></li>';
      }).join('');
    }
  }
  function closeDrawer() {
    var dw = $('#debtDrawer'); if (!dw) return;
    dw.classList.remove('is-open');
    dw.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function initDrawer() {
    var dw = $('#debtDrawer'); if (!dw) return;
    $$('[data-drawer-close]', dw).forEach(function (b) { on(b, 'click', closeDrawer); });
    $$('.drawer__tab', dw).forEach(function (tab) {
      on(tab, 'click', function () {
        $$('.drawer__tab').forEach(function (t) { t.classList.toggle('is-active', t === tab); });
        $$('.drawer-panel').forEach(function (p) { p.classList.toggle('is-active', p.dataset.drawerPanel === tab.dataset.drawerTab); });
      });
    });
    on(document, 'click', function (e) {
      var c = e.target.closest('.kanban-card');
      if (!c) return;
      var id = parseInt(c.dataset.cardId, 10);
      var kc = data.kanbanCards.filter(function (x) { return x.id === id; })[0];
      if (kc) openDrawer({ protocolo: kc.protocolo, devedor: kc.devedor, empresa: kc.empresa, valor: kc.valor });
    });
    on(document, 'click', function (e) {
      var b = e.target.closest('[data-action="view"]');
      if (!b) return;
      var tr = b.closest('tr[data-protocolo]'); if (!tr) return;
      var dv = data.dividas.filter(function (d) { return d.protocolo === tr.dataset.protocolo; })[0];
      if (dv) openDrawer(dv);
    });
    on(document, 'keydown', function (e) {
      if (e.key === 'Escape' && dw.classList.contains('is-open')) closeDrawer();
    });
  }

  function initModals() {
    var ovs = $$('.modal-overlay');
    function open(id) {
      var ov = $('[data-modal="' + id + '"]'); if (!ov) return;
      ov.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      var fi = ov.querySelector('input, select, textarea, button');
      setTimeout(function () { if (fi) fi.focus(); }, 100);
      closeAllDropdowns();
    }
    function close(ov) { ov.classList.remove('is-open'); document.body.style.overflow = ''; }
    $$('[data-modal-open]').forEach(function (b) { on(b, 'click', function () { open(b.dataset.modalOpen); }); });
    ovs.forEach(function (ov) {
      $$('[data-modal-close]', ov).forEach(function (b) { on(b, 'click', function () { close(ov); }); });
      on(ov, 'click', function (e) { if (e.target === ov) close(ov); });
      var sb = ov.querySelector('.modal-footer .btn-gradient');
      if (sb) on(sb, 'click', function () { showToast('Cadastro registrado!', 'success'); close(ov); });
    });
    on(document, 'keydown', function (e) {
      if (e.key !== 'Escape') return;
      var op = $('.modal-overlay.is-open'); if (op) close(op);
    });
  }

  function initConfigTabs() {
    var ts = $$('[data-conftab]'), ps = $$('[data-conftab-content]');
    if (!ts.length) return;
    ts.forEach(function (tab) {
      on(tab, 'click', function () {
        var tg = tab.dataset.conftab;
        ts.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
        ps.forEach(function (p) { p.classList.toggle('hidden', p.dataset.conftabContent !== tg); });
      });
    });
  }

  function initKanbanDrag() {
    var dr = null;
    document.addEventListener('dragstart', function (e) {
      var c = e.target.closest('.kanban-card'); if (!c) return;
      dr = c; setTimeout(function () { c.classList.add('is-dragging'); }, 0);
      e.dataTransfer.effectAllowed = 'move';
    });
    document.addEventListener('dragend', function (e) {
      var c = e.target.closest('.kanban-card');
      if (c) c.classList.remove('is-dragging');
      $$('.kanban__column.is-drop').forEach(function (x) { x.classList.remove('is-drop'); });
      dr = null;
    });
    document.addEventListener('dragover', function (e) {
      var col = e.target.closest('.kanban__column'); if (!col) return;
      e.preventDefault();
      $$('.kanban__column.is-drop').forEach(function (x) { x.classList.remove('is-drop'); });
      col.classList.add('is-drop');
    });
    document.addEventListener('drop', function (e) {
      var col = e.target.closest('.kanban__column'); if (!col || !dr) return;
      e.preventDefault();
      col.querySelector('.kanban__list').appendChild(dr);
      col.classList.remove('is-drop');
      $$('.kanban__column').forEach(function (c) {
        var n = c.querySelectorAll('.kanban-card').length;
        var b = c.querySelector('.kanban__count'); if (b) b.textContent = String(n);
      });
      showToast('Divida movida!', 'success');
    });
  }

  function boot() {
    initSidebar(); initViewNav(); ensureInitialView(); initDropdowns(); initSearch();
    renderNotifs(); renderMov(); renderKanban(); renderOverviewKanban();
    renderDevedores(); renderDividas(); renderAcordos(); renderEmpresas();
    renderFuncionarios(); renderPromessas(); renderCarteiras(); renderRepasses();
    renderAuditoria(); renderCalendar();
    initDrawer(); initModals(); initConfigTabs(); initKanbanDrag();
    setTimeout(function () { showToast('Bem-vindo de volta, Rafael!', 'success'); }, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
