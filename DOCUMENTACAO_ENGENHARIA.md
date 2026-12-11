# Demo Cobranças — Documento de Engenharia Frontend

> Documento técnico produzido pela arquitetura ARCH para o projeto da landing institucional + dashboard interno da empresa de Recuperação de Crédito **Demo Cobranças**.

---

## 1. Visão Geral

A **Demo Cobranças** é uma agência de recuperação de crédito B2B que opera no modelo de **Taxa de Êxito (Success Fee)** — recebe um percentual (entre 5% e 30%) sobre cada valor efetivamente recuperado das carteiras de inadimplentes que as empresas-credoras repassam.

Este projeto entrega dois produtos digitais integrados:

1. **Site institucional (landing page)** — captação de novos clientes-empresa (credores) e apresentação dos serviços, equipe e diferenciais.
2. **Dashboard interno (área do funcionário)** — ambiente operacional dos cobradores e gestores, com Kanban de cobranças, KPIs, CRUDs de devedores, dívidas, acordos, empresas-credoras e funcionários.

**Público-alvo:**
- *Landing:* Diretores financeiros, gerentes de crédito e CFOs de empresas com carteiras inadimplentes (25–55 anos, dispositivos desktop e mobile).
- *Dashboard:* Operadores de cobrança, analistas e gestores internos da Demo (uso intensivo, predominantemente desktop).

**Tom e identidade visual:** Profissional, confiável e fintech-moderno. Paleta dominante em roxo `#6117C4` com apoios em ciano `#21A8E4`. Visual limpo, tipografia sans-serif moderna, microinterações suaves e foco em legibilidade.

---

## 2. Stack Tecnológica

- **HTML5** semântico (header, nav, main, section, article, aside, footer)
- **CSS3** moderno (Custom Properties, Flexbox, Grid, Container Queries onde aplicável, Animations, Transitions)
- **JavaScript ES6+ Vanilla** (sem frameworks, sem bibliotecas externas)
- Fontes do Google Fonts via `<link>` com `font-display: swap`
- Ícones inline em SVG (sem dependência externa)

---

## 3. Objetivos do Projeto

- [x] Landing institucional com 7 seções estratégicas + FAB de assistente virtual
- [x] Conversão via formulário de contato que envia mensagem direta para WhatsApp
- [x] Tela de login profissional para acesso à área restrita
- [x] Dashboard com KPIs, últimas movimentações, Kanban de 6 colunas e CRUDs visuais
- [x] Sistema de design coeso, com tokens centralizados em CSS variables
- [x] HTML 100% semântico e acessível (WCAG 2.1 AA)
- [x] SEO on-page completo (meta, Open Graph, Twitter Card, schema)
- [x] Mobile-first com breakpoints bem definidos
- [x] Performance: assets leves, JS com `defer`, animações via GPU

---

## 4. Estrutura de Arquivos

```
/credit-recovery-demo
├── index.html                         → Landing page institucional
├── login.html                         → Tela de acesso à área restrita
├── dashboard.html                     → Painel interno do funcionário
├── DOCUMENTACAO_ENGENHARIA.md         → Este documento
├── tabelas_DER_Cobrancas.NOVA.md      → DER das 32 tabelas (referência)
│
├── /css
│   ├── reset.css                      → Reset moderno (modern-normalize style)
│   ├── variables.css                  → Design tokens (cores, tipografia, espaços, sombras)
│   ├── global.css                     → Tipografia, base, utilitários
│   ├── components.css                 → Botões, cards, badges, inputs, modais, FAB
│   ├── responsive.css                 → Media queries globais
│   ├── landing.css                    → Estilos específicos da landing
│   ├── login.css                      → Estilos da tela de login
│   └── dashboard.css                  → Estilos do dashboard (sidebar, kanban, tabelas)
│
└── /js
    ├── utils.js                       → Helpers (DOM, format, debounce)
    ├── animations.js                  → IntersectionObserver, scroll-driven anims
    ├── main.js                        → Boot da landing (nav, carrossel, form, FAB)
    ├── login.js                       → Submissão da tela de login (visual)
    ├── mock-data.js                   → Dados fictícios consistentes para o dashboard
    └── dashboard.js                   → Render do kanban, KPIs, tabelas, modais
```

---

## 5. Sistema de Design

### 5.1 Paleta de Cores

| Token                    | Valor                          | Uso                                                        |
|--------------------------|--------------------------------|------------------------------------------------------------|
| `--color-primary`        | `#6117C4`                      | CTAs, marca, headings de destaque, ícones principais       |
| `--color-primary-hover`  | `#4f12a3`                      | Hover de botões e links primários                          |
| `--color-secondary`      | `#21A8E4`                      | Apoios, bordas ativas, gradientes, acentos                 |
| `--color-text-1`         | `#1a1d23`                      | Texto principal, títulos                                   |
| `--color-text-2`         | `#5a5f6a`                      | Texto secundário, parágrafos, labels                       |
| `--color-detail-1`       | `#3c3f46`                      | Bordas escuras, separadores                                |
| `--color-detail-2`       | `#f5f3ff`                      | Backgrounds suaves, cards alternativos                     |
| `--color-detail-3`       | `rgba(97, 23, 196, 0.08)`      | Glow do roxo em backgrounds e hovers                       |
| `--color-bg`             | `#ffffff`                      | Background principal                                       |
| `--color-bg-alt`         | `#fafafa`                      | Background secundário (alternância de seções)              |
| `--color-border`         | `#e5e7eb`                      | Bordas neutras de inputs e cards                           |
| `--color-success`        | `#16a34a`                      | Status pago, acordos firmados                              |
| `--color-warning`        | `#f59e0b`                      | Promessas pendentes, prazos próximos                       |
| `--color-danger`         | `#dc2626`                      | Inadimplência crítica, alertas                             |
| `--color-info`           | `#21A8E4`                      | Informativos, em negociação                                |

### 5.2 Tipografia

| Token                | Família        | Tamanho base | Pesos       | Uso                       |
|----------------------|----------------|--------------|-------------|---------------------------|
| `--font-heading`     | Plus Jakarta Sans | 16px      | 600, 700, 800 | Títulos H1-H4           |
| `--font-body`        | Inter          | 16px         | 400, 500, 600 | Corpo, parágrafos       |
| `--font-mono`        | JetBrains Mono | 14px         | 400, 500    | Códigos, valores numéricos |

Escala (mobile → desktop): 12 / 14 / 16 / 18 / 20 / 24 / 32 / 40 / 48 / 64 px.

### 5.3 Espaçamentos

```css
--space-2xs: 4px;
--space-xs:  8px;
--space-sm:  12px;
--space-md:  16px;
--space-lg:  24px;
--space-xl:  32px;
--space-2xl: 48px;
--space-3xl: 80px;
--space-4xl: 120px;
```

### 5.4 Bordas, Raios e Sombras

```css
--radius-sm: 6px;
--radius-md: 12px;
--radius-lg: 20px;
--radius-pill: 999px;

--shadow-sm: 0 1px 2px rgba(15, 18, 23, 0.06);
--shadow-md: 0 8px 24px rgba(15, 18, 23, 0.08);
--shadow-lg: 0 24px 48px rgba(15, 18, 23, 0.12);
--shadow-glow: 0 0 0 6px rgba(97, 23, 196, 0.15);
```

### 5.5 Breakpoints (Mobile-First)

```css
--bp-mobile:  480px;   /* > 480px → small tablet  */
--bp-tablet:  768px;   /* > 768px → tablet        */
--bp-desktop: 1024px;  /* > 1024px → desktop      */
--bp-wide:    1440px;  /* > 1440px → large desk   */
```

---

## 6. Mapa de Seções e Layout

### 6.1 Landing (`index.html`)

| # | Seção            | Tag                       | Conteúdo                                                          | Comportamento JS                                  |
|---|------------------|---------------------------|-------------------------------------------------------------------|---------------------------------------------------|
| 1 | Header           | `<header>` `<nav>`        | Logo + 5 itens de menu (Início/Sobre/Serviços/Cliente/Funcionário) + CTA | Sticky/floating, transparente, contrai no scroll  |
| 2 | Hero             | `<section id="hero">`     | H1, subtítulo, 2 CTAs, badge de prova social, blob decorativo     | Animação de entrada, parallax leve no blob        |
| 3 | Sobre            | `<section id="sobre">`    | Missão / Visão / Valores em 3 cards                               | Fade-up no IntersectionObserver                   |
| 4 | Serviços         | `<section id="servicos">` | "O que fazemos" + 6 cards de serviços                             | Hover scale + shadow                              |
| 5 | Equipe           | `<section id="equipe">`   | Título + 3 cards (foto, nome, cargo, redes)                       | Reveal on scroll                                  |
| 6 | Depoimentos      | `<section id="depoimentos">` | Carrossel auto-rotativo com 6 depoimentos                       | setInterval + transição CSS, controle por dots    |
| 7 | Contato          | `<section id="contato">`  | Form com nome + mensagem que dispara WhatsApp via wa.me           | Validação JS + open `wa.me/?text=`                |
| 8 | Footer           | `<footer>`                | Logo, contatos, redes, navegação, copyright, frase                | —                                                 |
| FAB | Assistente VA   | `<aside>`                 | Bolha flutuante + chat dropdown                                   | Toggle open/close, mensagens mockadas             |

### 6.2 Login (`login.html`)

- Split screen 50/50: lado esquerdo com gradiente da marca + frase, lado direito com formulário (email + senha + "lembrar" + entrar + esqueci).
- Validação visual apenas; submit redireciona para `dashboard.html`.

### 6.3 Dashboard (`dashboard.html`)

- **Sidebar** (220px) com navegação: Visão Geral, Kanban, Devedores, Dívidas, Acordos, Empresas, Funcionários, Relatórios, Configurações, Sair.
- **Topbar** com busca global, ícone de notificações, ícone de alertas, avatar + nome do usuário logado.
- **Views internas** (uma exibida por vez via JS, sem navegação de URL):
  - **Visão Geral:** 4 KPI cards (Total Recuperado, Taxa de Êxito Média, Acordos Ativos, Promessas Pendentes), mini-gráfico de barras CSS, lista de últimas 8 movimentações, top 5 cobradores.
  - **Kanban:** 6 colunas (Novos / Em Contato / Negociando / Acordo Firmado / Pago / Jurídico) com 25+ cards distribuídos.
  - **Devedores / Dívidas / Acordos / Empresas / Funcionários:** Tabela com busca + filtros + botão "Novo" + ações (visualizar / editar / excluir).
  - **Relatórios:** Cards de relatórios com ícones (Repasses, Performance, Por Carteira, etc).
  - **Configurações:** Abas (Perfil, Empresa, Permissões, Sistema).

---

## 7. Componentes

### 7.1 Botão (`.btn`)
- Variantes: `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-danger`, `.btn-icon`
- Tamanhos: `.btn-sm`, `.btn-md` (default), `.btn-lg`
- Estados: hover, focus-visible, active, disabled
- Acessibilidade: contraste 4.5:1+, foco visível, suporte a teclado nativo

### 7.2 Card (`.card`)
- Estrutura: padding consistente, border-radius `--radius-lg`, shadow `--shadow-sm` → `--shadow-md` no hover
- Variantes: `.card-stat`, `.card-service`, `.card-team`, `.card-testimonial`, `.card-kanban`

### 7.3 Badge (`.badge`)
- Status coloridos: `.badge-success`, `.badge-warning`, `.badge-danger`, `.badge-info`, `.badge-neutral`
- Usado em: status de dívida, prioridade, status de acordo

### 7.4 Input / Form Field
- `.field` (wrapper), `.field-label`, `.field-input`, `.field-textarea`, `.field-error`
- Foco com outline customizado + glow roxo
- Valida visualmente com `:invalid:not(:placeholder-shown)`

### 7.5 Modal
- Overlay escuro semitransparente, dialog centralizado, fechamento via ESC, click fora ou botão X
- Trap de foco simples, `aria-modal="true"`, `role="dialog"`

### 7.6 Carrossel de Depoimentos
- Track horizontal com transform translateX
- Auto-play 5s + pausa no hover
- Dots de navegação
- Suporte a swipe touch

### 7.7 Kanban
- Columns flex em row, scroll horizontal no mobile
- Cards com drag visual (cursor: grab) — sem persistência conforme escolha do projeto
- Header da coluna com contador

### 7.8 KPI Card
- Ícone + label + valor grande + delta % (verde/vermelho)
- Mini sparkline em SVG opcional

### 7.9 FAB Assistente Virtual
- Bolha 60×60 fixa bottom-right, gradiente da marca
- Click abre painel 360×500 com mensagens mockadas
- ARIA: `role="dialog"` + `aria-label="Assistente virtual"`

---

## 8. Semântica HTML — Mapa de Tags

| Elemento                | Tag Semântica          | Motivo                                           |
|-------------------------|------------------------|--------------------------------------------------|
| Topo do site            | `<header role="banner">` | Landmark de navegação principal                  |
| Menu de navegação       | `<nav aria-label="...">` | Múltiplos navs identificados por aria-label      |
| Conteúdo principal      | `<main id="main-content">` | Landmark único de conteúdo                       |
| Seções temáticas        | `<section aria-labelledby="...">` | Cada uma com heading associado            |
| Cards de serviço/equipe | `<article>`            | Conteúdo independente e potencialmente reusável  |
| Sidebar do dashboard    | `<aside role="complementary">` | Navegação lateral secundária              |
| Rodapé                  | `<footer role="contentinfo">` | Informações finais do site                  |
| Listas                  | `<ul>` / `<ol>`        | Sempre que houver enumeração                     |
| Diálogos                | `<dialog>` ou `<div role="dialog">` | Modais e drawers                       |
| Botões reais            | `<button type="button">` | Ações JS — nunca `<a>` ou `<div>`              |

---

## 9. SEO & Meta Tags

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Demo Cobranças — recuperação de crédito profissional com taxa de êxito. Aumente sua liquidez com nossa expertise em cobrança amigável e judicial." />
  <meta name="keywords" content="recuperação de crédito, cobrança, success fee, inadimplência, cobrança amigável, cobrança judicial" />
  <meta name="author" content="Demo Cobranças" />
  <meta name="robots" content="index, follow" />

  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Demo Cobranças — Recuperação de Crédito Inteligente" />
  <meta property="og:description" content="Transforme inadimplência em receita. Pague apenas pelo que recuperarmos." />
  <meta property="og:image" content="/assets/og-image.jpg" />
  <meta property="og:url" content="https://demo-cobrancas.example" />
  <meta property="og:locale" content="pt_BR" />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Demo Cobranças" />
  <meta name="twitter:description" content="Recuperação de crédito com taxa de êxito." />

  <title>Demo Cobranças — Recuperação de Crédito Inteligente</title>
  <link rel="canonical" href="https://demo-cobrancas.example/" />
</head>
```

---

## 10. Acessibilidade — Checklist

- [x] `lang="pt-BR"` no `<html>`
- [x] Skip link "Pular para o conteúdo principal"
- [x] `alt` em todas as imagens (vazio quando decorativas)
- [x] `aria-label` em ícones-botão sem texto visível
- [x] `aria-current="page"` em itens de menu ativos
- [x] `role` e `aria-*` corretos em modais, dialogs, alerts
- [x] Contraste mínimo 4.5:1 para texto normal, 3:1 para texto grande
- [x] Navegação 100% por teclado (Tab / Enter / Esc / setas no carrossel)
- [x] Foco visível em todos os elementos interativos (`:focus-visible`)
- [x] Headings em ordem hierárquica (sem pular níveis)
- [x] Form labels associadas a inputs (`for`/`id` ou wrapping)
- [x] Mensagens de erro com `aria-live="polite"`
- [x] Respeita `prefers-reduced-motion`

---

## 11. Animações e Interações

| Interação                | Tipo                | Tecnologia                     | Detalhe                                       |
|--------------------------|---------------------|--------------------------------|-----------------------------------------------|
| Scroll suave             | CSS                 | `scroll-behavior: smooth`      | Aplicado no `<html>`                          |
| Header contrai no scroll | JS + CSS            | scroll listener + classe       | Diminui altura e adiciona blur ao passar 60px |
| Entrada de seções        | CSS + IntersectionObserver | `@keyframes` + class toggle | Fade + translateY 24px                        |
| Hover em cards           | CSS Transition      | `transition: transform/shadow` | Scale 1.02 + shadow-md                        |
| Carrossel de depoimentos | JS + CSS            | transform translateX           | Auto 5s, controles manual via dots            |
| Toggle menu mobile       | JS                  | classList                      | Slide-down + fade no overlay                  |
| FAB assistente           | JS                  | classList                      | Pop-in com scale e fade                       |
| Kanban hover             | CSS                 | transition                     | Lift 2px + shadow                             |
| Modais                   | CSS + JS            | opacity + transform            | Fade overlay + scale-up dialog                |

---

## 12. Performance — Boas Práticas Adotadas

- [x] Fontes via `<link rel="preconnect">` + `font-display: swap`
- [x] CSS dividido por escopo, carregado em camadas (cascata)
- [x] JavaScript com `defer` em todos os scripts
- [x] SVGs inline para ícones (sem requisição extra)
- [x] Imagens decorativas em CSS (gradientes/blobs) ao invés de PNG/JPG
- [x] `loading="lazy"` em imagens fora da viewport
- [x] Animações via `transform` e `opacity` (GPU)
- [x] Sem dependências externas (zero npm, zero CDN de framework)
- [x] HTML minificável e estrutura plana (sem aninhamentos profundos)

---

## 13. Cronograma de Desenvolvimento (Real)

| Fase   | Tarefa                                              | Estimativa |
|--------|-----------------------------------------------------|------------|
| 1      | Documento de engenharia                              | —          |
| 2      | Reset + variáveis + CSS base + componentes           | 1h         |
| 3      | Landing HTML semântico completo                      | 1.5h       |
| 4      | Estilo da landing (mobile-first + animações)         | 2h         |
| 5      | JavaScript da landing (nav, carrossel, FAB, form)    | 1h         |
| 6      | Tela de login                                        | 30min      |
| 7      | Dashboard HTML + dados mock                          | 2h         |
| 8      | Estilos do dashboard (sidebar, kanban, tabelas)      | 2h         |
| 9      | JavaScript do dashboard                              | 1h         |
| 10     | Verificação final, A11y, SEO, ajustes                | 1h         |
| **Total**  |                                                  | **~12h**   |

---

## 14. Código Base — HTML Inicial

Snippet de partida (versão simplificada, completa em `index.html`):

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Demo Cobranças..." />
  <title>Demo Cobranças — Recuperação de Crédito Inteligente</title>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />

  <link rel="stylesheet" href="css/reset.css" />
  <link rel="stylesheet" href="css/variables.css" />
  <link rel="stylesheet" href="css/global.css" />
  <link rel="stylesheet" href="css/components.css" />
  <link rel="stylesheet" href="css/landing.css" />
  <link rel="stylesheet" href="css/responsive.css" />
</head>
<body>
  <a href="#main-content" class="skip-link">Pular para o conteúdo principal</a>

  <header role="banner" class="site-header">
    <nav aria-label="Navegação principal" class="site-nav">...</nav>
  </header>

  <main id="main-content" role="main">
    <section id="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">...</h1>
    </section>
    <!-- demais seções -->
  </main>

  <footer role="contentinfo" class="site-footer">...</footer>

  <aside class="virtual-assistant" aria-label="Assistente virtual">...</aside>

  <script src="js/utils.js" defer></script>
  <script src="js/animations.js" defer></script>
  <script src="js/main.js" defer></script>
</body>
</html>
```

---

## 15. Notas Finais e Observações

- **WhatsApp:** O número usado no `wa.me` é placeholder `5511999999999`. Trocar pelo real antes de publicar (procurar `// WHATSAPP_NUMBER` nos arquivos JS).
- **Login:** Por escolha do projeto, o login é apenas visual — qualquer credencial entra e redireciona para `dashboard.html`. Em produção, integrar com a tabela `usuarios` do DER.
- **Dashboard:** Os dados são mockados em `js/mock-data.js`, modelados de acordo com as tabelas do DER (`devedores`, `dividas`, `kanban_colunas`, `acordos`, `empresas`, `funcionarios`). Em produção, substituir por chamadas a uma API REST/GraphQL.
- **Imagens da equipe e depoimentos:** Usadas placeholders abstratas em SVG/iniciais coloridas. Substituir por fotos reais.
- **Schema.org:** Adicionado JSON-LD do tipo `Organization` no `index.html` para SEO local.
- **Modo escuro:** Não implementado nesta entrega — pode ser adicionado com facilidade trocando os tokens em um `[data-theme="dark"]` no `<html>`.
- **Navegação Kanban:** Cards mostram cursor `grab` mas não persistem mudanças (visual estático conforme escolha de escopo).
