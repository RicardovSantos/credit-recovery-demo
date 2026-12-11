<p align="center"><img src="docs/images/banner.svg" alt="credit-recovery-demo" width="100%"></p>

# Demo Cobranças — Sistema de Recuperação de Crédito

> Site institucional + Painel interno para empresa de **Recuperação de Crédito B2B** que opera no modelo **Taxa de Êxito (Success Fee)**. Construído com **HTML5 semântico + CSS3 moderno + JavaScript ES5/ES6+ Vanilla** — zero dependências externas, zero build step.


> **Projeto de demonstração, 100% fictício.** A marca "Demo Cobranças", as pessoas, empresas, CPFs/CNPJs (inválidos), e-mails (`.example`) e o telefone do WhatsApp (`5500000000000`) são inventados. Não há backend nem autenticação real: o login só leva ao painel. Detalhes em [SECURITY.md](SECURITY.md).

![Visão geral](docs/images/fluxo-demo.svg)

---

## 📑 Sumário

1. [Contexto do Negócio](#-contexto-do-negócio)
2. [Stack Tecnológica](#-stack-tecnológica)
3. [Como Rodar](#-como-rodar)
4. [Estrutura de Arquivos](#-estrutura-de-arquivos)
5. [Páginas e Fluxos](#-páginas-e-fluxos)
6. [Sistema de Design](#-sistema-de-design)
7. [Arquitetura JS](#-arquitetura-js)
8. [Banco de Dados (DER)](#-banco-de-dados-der)
9. [Onde Editar o Quê](#-onde-editar-o-quê)
10. [Convenções de Código](#-convenções-de-código)
11. [Roadmap / Próximos Passos](#-roadmap--próximos-passos)
12. [Observações Importantes](#-observações-importantes)

---

## 🎯 Contexto do Negócio

A **Demo Cobranças** é uma agência fictícia de recuperação de crédito que atua entre empresas-credoras (que possuem carteiras inadimplentes) e os devedores. O modelo de monetização é a **Taxa de Êxito** — só recebe se efetivamente recuperar o dinheiro.

**Fluxo operacional principal:**

```
Empresa Credora               Demo Cobranças                 Devedor
       │                              │                            │
       │  ① Repassa carteira ───────► │                            │
       │     (CSV de devedores)       │                            │
       │                              │ ② Enriquece dados          │
       │                              │    (telefones, e-mails)    │
       │                              │                            │
       │                              │ ③ Cobrança multicanal ────►│
       │                              │   (WhatsApp/email/SMS)     │
       │                              │                            │
       │                              │ ④ Negocia ─────────────────│
       │                              │                            │
       │                              │◄── ⑤ Pagamento (PIX) ──────│
       │                              │                            │
       │ ⑥ Repasse líquido ◄──────────│                            │
       │   (- Taxa Êxito 5-30%)       │                            │
```

---

## 🛠 Stack Tecnológica

| Camada | Tecnologia | Notas |
|---|---|---|
| Estrutura | HTML5 semântico | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` |
| Estilo | CSS3 (Custom Properties + Grid + Flexbox) | Mobile-first, sem framework |
| Interação | JavaScript Vanilla (ES5/ES6+) | Sem React/Vue/jQuery |
| Fontes | Google Fonts (Inter, Plus Jakarta Sans, JetBrains Mono) | Via `<link>` com `font-display: swap` |
| Ícones | SVG inline | Sem bibliotecas externas |
| Backend | ❌ Não há | Mock data 100% client-side em `js/mock-data.js` |

**Por que sem framework?** Requisito do cliente. Performance máxima, zero build, abrir o `.html` no navegador funciona.

---

## 🚀 Como Rodar

**Modo simples (recomendado para testar):**

```bash
# Basta clicar duplo em index.html no Explorer/Finder
# OU arrastar o arquivo para o navegador
```

**Modo desenvolvimento (com live-reload):**

```bash
# Se tiver Node instalado:
npx serve .
# OU
npx http-server -p 8080

# Se tiver Python:
python -m http.server 8080
```

Abra `http://localhost:8080` no navegador.

**Login do dashboard:** Modo demonstração — qualquer e-mail/senha entra e redireciona para `dashboard.html`.

---

## 📂 Estrutura de Arquivos

```
credit-recovery-demo/
│
├── index.html                         # Landing page institucional
├── login.html                         # Tela de login (área restrita)
├── dashboard.html                     # Painel do funcionário (área restrita)
│
├── README.md                          # Este arquivo (documentação principal)
├── DOCUMENTACAO_ENGENHARIA.md         # Documento de engenharia detalhado
├── tabelas_DER_Cobrancas.NOVA.md      # DER com 32 tabelas modeladas
│
├── css/
│   ├── reset.css                      # Reset moderno (modern-normalize style)
│   ├── variables.css                  # Design tokens (cores, tipografia, espaços)
│   ├── global.css                     # Tipografia base, container, utilitários
│   ├── components.css                 # Botões, cards, badges, inputs, modais, tabelas
│   ├── responsive.css                 # Media queries globais (mobile-first)
│   ├── landing.css                    # Estilos específicos da landing
│   ├── login.css                      # Estilos da tela de login
│   └── dashboard.css                  # Estilos do dashboard (sidebar, kanban, drawer)
│
└── js/
    ├── utils.js                       # Helpers: $, $$, on, formatBRL, formatDate, etc.
    ├── animations.js                  # IntersectionObserver para reveal-on-scroll
    ├── main.js                        # Boot da landing (nav, carrossel, FAB, form)
    ├── login.js                       # Submit do form de login
    ├── mock-data.js                   # Dados fictícios (modelados pelo DER)
    └── dashboard.js                   # Boot do dashboard (views, drawer, kanban, search)
```

---

## 📄 Páginas e Fluxos

### 1. `index.html` — Landing institucional

Página única com 7 seções principais + FAB de assistente virtual:

| # | Seção | Componente Chave |
|---|---|---|
| 1 | Header flutuante | Nav transparente arredondado, fica opaco ao rolar |
| 2 | Hero | Frase principal + 2 CTAs + cards animados |
| 3 | Sobre | Missão / Visão / Valores em 3 cards |
| 4 | Serviços | 6 cards (Onboarding, Cobrança Amigável, Judicial, Score, Liquidação, Dashboards) |
| 5 | Equipe | 3 pessoas com foto/cargo/redes |
| 6 | Depoimentos | Carrossel auto-rotativo de 6 depoimentos |
| 7 | Contato | Form (nome + mensagem) que dispara WhatsApp via `wa.me` |
| 8 | Footer | Logo, contatos, redes sociais, navegação, frase |
| FAB | Assistente Virtual | Bolha flutuante com chat mockado |

**Trocar número do WhatsApp:** abrir `js/main.js`, procurar `WHATSAPP_NUMBER`.

### 2. `login.html` — Acesso à área restrita

Split screen 50/50 com branding à esquerda e formulário à direita. Tabs Funcionário/Cliente. **Modo demo:** qualquer credencial entra.

### 3. `dashboard.html` — Painel do funcionário

13 itens no sidebar distribuídos em 4 grupos:

```
GERAL
  • Visão Geral          → KPIs + Mini-Kanban + Calendário + Movimentações + Top Cobradores
  • Kanban de Cobranças  → 6 colunas (Novos/Em Contato/Negociando/Acordo/Pago/Jurídico)

OPERAÇÃO
  • Devedores            → CRUD com score de recuperabilidade
  • Dívidas              → CRUD com prioridade e status
  • Acordos              → CRUD com tipo (à vista/parcelado/dação)
  • Promessas            → Pendente/Cumprida/Quebrada com SLA
  • Carteiras            → Cards com idade média, taxa êxito, % recuperado
  • Empresas Credoras    → Gestão dos clientes B2B
  • Funcionários         → Equipe com performance

FINANCEIRO
  • Repasses & Êxito     → Bruto / Taxa Êxito / Líquido (Success Fee)

ANÁLISE
  • Relatórios           → Cards com tipos de relatório
  • Auditoria & Logs     → Histórico de INSERT/UPDATE/DELETE
  • Configurações        → Perfil, Empresa, Permissões, Sistema (em abas)
```

**Componentes interativos do dashboard:**

- **Topbar com dropdowns funcionais:** Search global (autocomplete) · Quick actions (+) · Notificações · Alertas críticos · Menu do perfil
- **Drawer lateral:** Clique em qualquer card do kanban ou em "Visualizar" de uma dívida → abre painel à direita com 4 abas (Resumo/Histórico/Promessas/Anotações) + ações rápidas (Ligar/WhatsApp/E-mail/Criar acordo)
- **Modais de cadastro:** Devedor, Dívida, Acordo, Empresa, Funcionário (visual estático — botão "Salvar" mostra toast)
- **Drag-and-drop visual** nos cards do kanban (sem persistência)
- **Toasts** de feedback nas ações
- **ESC** fecha qualquer modal/drawer/dropdown

---

## 🎨 Sistema de Design

### Paleta (em `css/variables.css`)

| Token | Valor | Uso |
|---|---|---|
| `--color-primary` | `#6117C4` | Marca, CTAs, links |
| `--color-primary-hover` | `#4f12a3` | Hover de primário |
| `--color-secondary` | `#21A8E4` | Apoios, gradientes |
| `--color-text-1` | `#1a1d23` | Texto principal |
| `--color-text-2` | `#5a5f6a` | Texto secundário |
| `--color-detail-2` | `#f5f3ff` | Backgrounds suaves |
| `--color-detail-3` | `rgba(97,23,196,0.08)` | Glow/hover |
| `--color-success` | `#16a34a` | Pago, cumprido |
| `--color-warning` | `#f59e0b` | Negociando, pendente |
| `--color-danger` | `#dc2626` | Jurídico, quebrada |
| `--color-info` | `#21A8E4` | Em contato |

### Tipografia

- **Heading:** Plus Jakarta Sans (600/700/800)
- **Body:** Inter (400/500/600)
- **Mono:** JetBrains Mono (para protocolos, IPs, valores numéricos)

### Espaçamento

Escala 4px-baseada: `--space-2xs` (4), `xs` (8), `sm` (12), `md` (16), `lg` (24), `xl` (32), `2xl` (48), `3xl` (80), `4xl` (120).

### Breakpoints (mobile-first)

```css
--bp-mobile:  480px
--bp-tablet:  768px
--bp-desktop: 1024px
--bp-wide:    1440px
```

---

## ⚙️ Arquitetura JS

Sem módulos ES6 (porque os arquivos são abertos via `file://` no protocolo, sem servidor). Tudo via **IIFE** + **namespace global**:

```javascript
window.DemoUtils  // helpers DOM/format
window.DemoMock   // dados fictícios (dashboard)
```

**Ordem de carregamento (importante!):**

1. `utils.js` — sempre primeiro (define `DemoUtils`)
2. `mock-data.js` — apenas no dashboard (define `DemoMock`)
3. `animations.js` / `login.js` / `main.js` / `dashboard.js` — booters de página

Todos os scripts usam `defer` no HTML.

### Padrões usados

- **IIFE encapsulada:** `(function(){ 'use strict'; ... })()` — evita poluir global
- **Event delegation:** clicks em listas usam `closest()` no document
- **No build step:** ES5 puro no `dashboard.js` por compatibilidade máxima
- **Sem promises/async:** Tudo síncrono (não há rede)
- **DOM-first:** HTML é a fonte de verdade do estado visual; JS toggle classes

---

## 🗄 Banco de Dados (DER)

O arquivo `tabelas_DER_Cobrancas.NOVA.md` contém o **DER completo com 32 tabelas** modeladas para a operação real. O mock-data.js segue exatamente essa estrutura.

**Tabelas-chave:**

```
empresas       contratos        carteiras       devedores
dividas        acordos          parcelas        pagamentos
liquidacoes    repasses         repasse_itens   funcionarios
usuarios       permissoes       kanban_colunas  tags
status_*       eventos_cobranca promessas       auditoria
alertas
```

**Para integrar um backend real:**

1. Substituir `js/mock-data.js` por chamadas `fetch()` para API REST
2. Substituir o "save" dos modais por POST/PUT/DELETE
3. O HTML semântico e os render functions já estão prontos para isso

---

## 🔧 Onde Editar o Quê

| Quero mudar... | Vou em... |
|---|---|
| Cores da marca | `css/variables.css` (linhas 1-30) |
| Tipografia | `css/variables.css` (seção TIPOGRAFIA) |
| Número WhatsApp | `js/main.js` → constante `WHATSAPP_NUMBER` |
| Texto do hero | `index.html` → seção `<section id="hero">` |
| Membros da equipe | `index.html` → seção `<section id="equipe">` |
| Depoimentos | `index.html` → seção `<section id="depoimentos">` |
| Nome da empresa no logo | Procurar `Demo` em todos os HTML |
| Adicionar nova view no dashboard | 1) Adicionar `<button data-view="X">` no sidebar `dashboard.html`<br>2) Adicionar `<section data-view-content="X">` no main<br>3) Adicionar entrada em `VIEW_META` em `dashboard.js`<br>4) Criar função `renderX()` e chamar no `boot()` |
| Adicionar coluna no kanban | `js/mock-data.js` → array `kanbanColumns` + criar `--kanban-X` em `variables.css` |
| Trocar dados mockados | `js/mock-data.js` (qualquer um dos arrays) |
| Adicionar novo dropdown na topbar | `dashboard.html` (estrutura `.topbar-dropdown`) — JS já cuida do toggle |

---

## 📐 Convenções de Código

### CSS

- **BEM-light:** `.bloco`, `.bloco__elemento`, `.bloco--modificador`
- **Variáveis CSS sempre que possível** — sem hardcode de cores/espaços
- **Mobile-first:** estilo base é mobile, `@media (min-width:...)` adiciona desktop
- **Sem `!important`** salvo casos críticos (foco visível)
- **Sem `inline styles`** no HTML (exceto valores dinâmicos via JS como `style="width:X%"`)

### HTML

- **Tags semânticas obrigatórias:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **Botão real:** `<button type="button">` para ações JS — nunca `<a>` ou `<div>`
- **Acessibilidade:** `aria-label` em ícones-botão, `role` quando necessário, `<h1>` único por página
- **`alt` em todas as imagens** (vazio quando decorativas)

### JavaScript

- **`'use strict'` no topo de cada IIFE**
- **Funções pequenas:** uma responsabilidade por função
- **Nomes em inglês para código** (init, render, handle), **strings em português** (UI)
- **DOM helpers:** sempre via `DemoUtils.$` e `DemoUtils.$$`
- **Sem arrow functions** em arquivos com `var` (compatibilidade ES5)

---

## 🚧 Roadmap / Próximos Passos

Funcionalidades **não** implementadas (consciente, podem ser adicionadas):

### Curto prazo (UI/UX)
- [ ] Persistência em `localStorage` para os CRUDs (atualmente visual estático)
- [ ] Validação real de formulários (CPF/CNPJ, e-mail, telefone)
- [ ] Toggle dark/light theme (variáveis CSS já preparadas)
- [ ] Filtros funcionais nas tabelas (atualmente só visuais)
- [ ] Paginação nas tabelas grandes

### Médio prazo (funcional)
- [ ] Login com validação e roles (Admin/Gestor/Cobrador)
- [ ] Drag-and-drop persistente no kanban
- [ ] Gráficos com biblioteca (Chart.js seria leve)
- [ ] Exportação de relatórios em CSV/PDF
- [ ] Upload de comprovantes nos modais

### Longo prazo (backend)
- [ ] API REST conectando ao DER (Node.js + PostgreSQL)
- [ ] Autenticação JWT + refresh tokens
- [ ] Integração WhatsApp Business API
- [ ] Webhooks de pagamento (PIX/Boleto)
- [ ] Dashboard em tempo real via WebSocket

---

## ⚠️ Observações Importantes

### Para o desenvolvedor que vai continuar

1. **Não importe módulos ES6** (`import/export`) — abrir via `file://` quebra. Use `window.DemoX` namespace.
2. **`mock-data.js` deve ser carregado ANTES de `dashboard.js`** — confira o `<script>` no final de `dashboard.html`.
3. **CSS é dividido em camadas** (cascata): `reset → variables → global → components → page → responsive`. Respeite essa ordem nos `<link>`.
4. **O drawer lateral só abre se o card tem `data-card-id`** ou se a linha de tabela tem `data-protocolo`. JS faz `closest()` para detectar.
5. **Login é placeholder** — em produção, integrar com tabela `usuarios` do DER.
6. **WhatsApp number é placeholder** — `5500000000000` deve ser trocado pelo real em `js/main.js`.

### Para agentes de IA / Claude Code

- **Stack pura:** sem package.json, sem node_modules, sem build. Pode editar e refrescar o navegador.
- **Idioma do conteúdo:** Português brasileiro (pt-BR).
- **Idioma do código:** Variáveis e funções em inglês (init, render, $); strings de UI em português.
- **Acessibilidade é prioridade:** WCAG 2.1 AA é o alvo. Ao adicionar componentes, sempre incluir `aria-*` apropriados.
- **Mock data espelha o DER real** (`tabelas_DER_Cobrancas.NOVA.md`). Use os mesmos campos/enums ao expandir.
- **Sem dependências externas** salvo Google Fonts. Não adicione bibliotecas sem alinhar com o cliente.

---

## 📞 Contato

Para dúvidas técnicas sobre o projeto, consultar `DOCUMENTACAO_ENGENHARIA.md`.

**Arquitetura:** ARCH (Engenheiro de Software Sênior — Frontend)
**Cliente:** Demo Cobranças (fictício)
**Versão:** 1.0 — Maio 2025
