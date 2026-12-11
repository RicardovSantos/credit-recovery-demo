# Segurança

Este projeto é um **front-end de demonstração**: HTML, CSS e JavaScript puros, com dados 100% fictícios em `js/mock-data.js`. Não há backend, banco de dados, sessão nem autenticação real.

## Como reportar uma vulnerabilidade

Use o **Private vulnerability reporting** do GitHub (aba *Security* → *Report a vulnerability*).

## O que o projeto faz

- **Nenhum dado real:** marca, pessoas, empresas, e-mails (`.example`), documentos (CPF/CNPJ inválidos), IP (faixa de documentação `203.0.113.0/24`) e telefone são inventados.
- **CSP restritiva** em cada página: `script-src 'self'` (sem script inline), `connect-src 'self'`, `object-src 'none'`, `base-uri 'none'`, `form-action 'self'`. Foi verificada em navegador: nenhuma violação nas três páginas.
- **Busca do painel** escapa o texto digitado antes de exibi-lo (era injetado no HTML).
- **CI** com varredura de segredos (gitleaks), checagem de sintaxe dos scripts e Dependabot para as Actions.

## Limites conhecidos (honestos)

1. **O login é só visual.** Qualquer e-mail e senha levam ao painel. Isso é proposital na demonstração, mas significa que **este código não protege nada** e não deve ser usado como controle de acesso.
2. **Sem backend:** nenhuma regra de negócio, auditoria ou permissão é aplicada de verdade. A tela de "auditoria" e os perfis são mock.
3. **Fontes do Google Fonts** são carregadas de servidores externos (revela o IP do visitante ao Google). Para evitar, hospede as fontes localmente.
4. **`innerHTML` com dados do mock:** os textos renderizados vêm de `mock-data.js` (estático). Se você ligar a uma API real, escape ou use `textContent` para todo dado vindo do servidor.
5. **CSP por `<meta>`:** não cobre `frame-ancestors`; em produção, envie a CSP e os demais cabeçalhos pelo servidor.
6. **Compatibilidade:** testado só em Chromium.
