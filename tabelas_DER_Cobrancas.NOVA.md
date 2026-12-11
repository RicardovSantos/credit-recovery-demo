# Banco de Dados — Sistema de Recuperação de Crédito
### Todas as tabelas, colunas e relacionamentos

---

## TABELAS

---

### 1. empresas
- id_empresa — INT, PK, AUTOINCREMENT
- razao_social — varchar(100), NOT NULL
- nome_fantasia — varchar(100), NOT NULL
- cnpj — char(14), NOT NULL, UNIQUE, INDEX
- email — varchar(100), NOT NULL, UNIQUE
- telefone — varchar(20), NOT NULL
- endereco — varchar(100), NOT NULL
- cidade — varchar(20), NOT NULL
- estado — char(2), NOT NULL
- cep — varchar(9), NOT NULL
- data_cadastro — timestamp
- status — boolean, INDEX

---

### 2. contratos
- id_contrato — INT, PK, AUTOINCREMENT
- id_empresa — INT, FK → empresas.id_empresa
- numero_contrato — varchar(50), NOT NULL, UNIQUE
- tipo_cobranca — enum('amigavel', 'judicial', 'hibrido'), NOT NULL
- tipo_exclusividade — enum('exclusivo', 'nao_exclusivo'), NOT NULL
- data_inicio — date, NOT NULL
- data_fim — date
- status — enum('ativo', 'suspenso', 'encerrado'), NOT NULL
- descricao — text
- data_cadastro — timestamp

---

### 3. faixas_taxa_exito
- id_faixa — INT, PK, AUTOINCREMENT
- id_contrato — INT, FK → contratos.id_contrato
- nome_faixa — varchar(100), NOT NULL
- idade_min_dias — int, NOT NULL
- idade_max_dias — int (NULL = sem limite superior)
- percentual_taxa — decimal(5,2), NOT NULL
- descricao — varchar(200)

---

### 4. carteiras
- id_carteira — INT, PK, AUTOINCREMENT
- id_contrato — INT, FK → contratos.id_contrato
- id_empresa — INT, FK → empresas.id_empresa
- nome_carteira — varchar(100), NOT NULL
- data_repasse — date, NOT NULL
- total_dividas — int
- valor_total_carteira — decimal(15,2)
- status — enum('em_cobranca', 'encerrada', 'suspensa'), NOT NULL
- arquivo_origem — varchar(255)
- data_cadastro — timestamp

---

### 5. devedores
- id_devedor — INT, PK, AUTOINCREMENT
- id_usuario — INT, FK → usuarios.id_usuario
- nome — varchar(100), NOT NULL
- tipo_pessoa — enum('PF', 'PJ'), NOT NULL
- cpf — varchar(11), NULL, INDEX
- cnpj — varchar(14), NULL, INDEX
- data_nascimento — date, NOT NULL
- email — varchar(100), NOT NULL, UNIQUE
- telefone — varchar(20), NOT NULL
- endereco — varchar(100), NOT NULL
- cidade — varchar(20), NOT NULL
- estado — char(2), NOT NULL
- cep — varchar(9), NOT NULL
- data_cadastro — timestamp

---

### 6. status_divida
- id_status — INT, PK, AUTOINCREMENT
- nome_status — varchar(50), NOT NULL

---

### 7. kanban_colunas
- id_coluna — INT, PK, AUTOINCREMENT
- nome_coluna — varchar(50), NOT NULL
- descricao — varchar(200)
- ordem — int, NOT NULL
- cor_hex — varchar(7)
- icone — varchar(50)
- is_terminal — boolean, DEFAULT false
- ativo — boolean, DEFAULT true

---

### 8. tags
- id_tag — INT, PK, AUTOINCREMENT
- nome_tag — varchar(50), NOT NULL
- cor_hex — varchar(7), NOT NULL
- icone — varchar(50)
- ativo — boolean, DEFAULT true

---

### 9. dividas
- id_divida — INT, PK, AUTOINCREMENT
- id_empresa — INT, FK → empresas.id_empresa, INDEX
- id_devedor — INT, FK → devedores.id_devedor, INDEX
- id_status_divida — INT, FK → status_divida.id_status, INDEX
- id_kanban_coluna — INT, FK → kanban_colunas.id_coluna, INDEX
- id_responsavel — INT, FK → funcionarios.id_funcionario, INDEX
- id_carteira — INT, FK → carteiras.id_carteira, INDEX
- descricao — varchar(200), NOT NULL
- valor_original — decimal(12,2), NOT NULL
- juros — decimal(12,2)
- multa — decimal(12,2)
- valor_atualizado — decimal(12,2)
- data_vencimento — date, INDEX
- data_registro — timestamp
- data_prescricao — date, INDEX
- prioridade — enum('baixa', 'media', 'alta', 'urgente'), INDEX
- origem_divida — enum('proprio', 'cessao', 'repasse')
- num_tentativas_contato — int, DEFAULT 0
- data_ultimo_contato — timestamp
- data_proxima_acao — date, INDEX
- score_recuperabilidade — decimal(3,2)
- numero_protocolo — varchar(50), UNIQUE
- observacao_interna — text

---

### 10. divida_tags
- id_divida — INT, FK → dividas.id_divida
- id_tag — INT, FK → tags.id_tag
- PK composta: (id_divida, id_tag)

---

### 11. carteira_dividas
- id_carteira_divida — INT, PK, AUTOINCREMENT
- id_carteira — INT, FK → carteiras.id_carteira
- id_divida — INT, FK → dividas.id_divida
- data_inclusao — timestamp

---

### 12. status_negociacao
- id_status_negociacao — INT, PK, AUTOINCREMENT
- nome_status — varchar(50), NOT NULL

---

### 13. negociacoes
- id_negociacao — INT, PK, AUTOINCREMENT
- id_divida — INT, FK → dividas.id_divida, INDEX
- id_funcionario — INT, FK → funcionarios.id_funcionario, INDEX
- id_status_negociacao — INT, FK → status_negociacao.id_status_negociacao, INDEX
- id_contrato — INT, FK → contratos.id_contrato
- id_canal — INT, FK → canais_cobranca.id_canal
- data_negociacao — timestamp
- observacoes — varchar(250)

---

### 14. historico_negociacao
- id_historico — INT, PK, AUTOINCREMENT
- id_negociacao — INT, FK → negociacoes.id_negociacao, INDEX
- id_usuario — INT, FK → usuarios.id_usuario
- data_evento — timestamp
- descricao — varchar(200), NOT NULL

---

### 15. canais_cobranca
- id_canal — INT, PK, AUTOINCREMENT
- nome_canal — varchar(50), NOT NULL
- tipo_canal — enum('telefone', 'email', 'sms', 'whatsapp', 'carta', 'visita', 'protesto', 'judicial')
- custo_medio — decimal(8,2)
- ativo — boolean, DEFAULT true

---

### 16. eventos_cobranca
- id_evento — INT, PK, AUTOINCREMENT
- id_divida — INT, FK → dividas.id_divida, INDEX
- id_funcionario — INT, FK → funcionarios.id_funcionario, INDEX
- id_canal — INT, FK → canais_cobranca.id_canal
- tipo_evento — enum('ligacao', 'email', 'sms', 'whatsapp', 'carta', 'visita', 'protesto', 'judicial', 'interno')
- data_evento — timestamp, NOT NULL, INDEX
- duracao_seg — int
- resultado — enum('contato_realizado', 'sem_resposta', 'numero_invalido', 'caixa_postal', 'promessa_pagamento', 'recusa', 'acordo', 'pagamento', 'outras')
- observacoes — varchar(1000)
- data_retorno — date
- gravacao_url — varchar(255)

---

### 17. promessas_pagamento
- id_promessa — INT, PK, AUTOINCREMENT
- id_divida — INT, FK → dividas.id_divida, INDEX
- id_evento — INT, FK → eventos_cobranca.id_evento
- id_funcionario — INT, FK → funcionarios.id_funcionario
- data_promessa — date, NOT NULL
- data_limite — date, NOT NULL, INDEX
- valor_prometido — decimal(12,2), NOT NULL
- status — enum('pendente', 'cumprida', 'quebrada', 'cancelada')
- data_verificacao — date
- observacoes — varchar(500)

---

### 18. status_acordo
- id_status_acordo — INT, PK, AUTOINCREMENT
- nome_status — varchar(50), NOT NULL

---

### 19. acordos
- id_acordo — INT, PK, AUTOINCREMENT
- id_divida — INT, FK → dividas.id_divida, INDEX
- id_status_acordo — INT, FK → status_acordo.id_status_acordo, INDEX
- tipo_acordo — enum('a_vista', 'parcelado', 'dacao_bens'), NOT NULL
- valor_total_acordo — decimal(12,2)
- desconto — decimal(12,2)
- percentual_desconto — decimal(5,2)
- data_acordo — date
- quantidade_parcelas — int

---

### 20. status_parcela
- id_status_parcela — INT, PK, AUTOINCREMENT
- nome_status — varchar(50), NOT NULL

---

### 21. parcelas
- id_parcela — INT, PK, AUTOINCREMENT
- id_acordo — INT, FK → acordos.id_acordo, INDEX
- id_status_parcela — INT, FK → status_parcela.id_status_parcela, INDEX
- numero_parcela — int, NOT NULL
- valor_parcela — decimal(12,2), NOT NULL
- data_vencimento — date, NOT NULL, INDEX

---

### 22. pagamentos
- id_pagamento — INT, PK, AUTOINCREMENT
- id_parcela — INT, FK → parcelas.id_parcela, INDEX
- valor_pago — decimal(10,2), NOT NULL
- data_pagamento — timestamp, NOT NULL, INDEX
- forma_pagamento — varchar(20), NOT NULL

---

### 23. comprovantes
- id_comprovante — INT, PK, AUTOINCREMENT
- id_pagamento — INT, FK → pagamentos.id_pagamento
- nome_arquivo — varchar(100), NOT NULL
- caminho_url_arquivo — varchar(255), NOT NULL
- tipo_arquivo — varchar(20), NOT NULL
- data_comprovante — timestamp

---

### 24. liquidacoes
- id_liquidacao — INT, PK, AUTOINCREMENT
- id_divida — INT, FK → dividas.id_divida, INDEX
- id_acordo — INT, FK → acordos.id_acordo (nullable)
- valor_liquidado — decimal(12,2), NOT NULL
- data_liquidacao — date, NOT NULL
- tipo_liquidacao — enum('integral', 'parcial', 'desconto', 'dacao_bens')
- forma_recebimento — enum('pix', 'boleto', 'ted', 'dinheiro', 'cartao')
- status — enum('pendente', 'confirmado', 'estornado'), NOT NULL
- comprovante_externo — varchar(255)
- observacoes — varchar(500)
- data_confirmacao — timestamp

---

### 25. repasses
- id_repasse — INT, PK, AUTOINCREMENT
- id_empresa — INT, FK → empresas.id_empresa
- id_contrato — INT, FK → contratos.id_contrato
- id_carteira — INT, FK → carteiras.id_carteira (nullable)
- periodo_referencia — varchar(7), NOT NULL
- data_repasse — date
- valor_bruto — decimal(15,2), NOT NULL
- percentual_taxa_medio — decimal(5,2), NOT NULL
- valor_taxa_exito — decimal(15,2), NOT NULL
- valor_liquido — decimal(15,2), NOT NULL
- status — enum('calculado', 'aprovado', 'pago', 'cancelado'), NOT NULL
- nota_fiscal — varchar(50)
- data_pagamento — date
- comprovante_transferencia — varchar(255)

---

### 26. repasse_itens
- id_repasse_item — INT, PK, AUTOINCREMENT
- id_repasse — INT, FK → repasses.id_repasse
- id_liquidacao — INT, FK → liquidacoes.id_liquidacao
- id_divida — INT, FK → dividas.id_divida
- valor_recuperado — decimal(12,2), NOT NULL
- percentual_taxa — decimal(5,2), NOT NULL
- valor_taxa_exito — decimal(12,2), NOT NULL
- valor_repassado — decimal(12,2), NOT NULL

---

### 27. funcionarios
- id_funcionario — INT, PK, AUTOINCREMENT
- id_usuario — INT, FK → usuarios.id_usuario, UNIQUE
- nome — varchar(100), NOT NULL
- telefone — varchar(20), NOT NULL
- email — varchar(150), NOT NULL
- tipo_pessoa — enum('PF', 'PJ'), NOT NULL
- cpf — varchar(11)
- cnpj — varchar(14)
- cidade — varchar(20), NOT NULL
- estado — char(2), NOT NULL
- cep — varchar(9), NOT NULL
- cargo — varchar(50), NOT NULL
- data_admissao — date

---

### 28. usuarios
- id_usuario — INT, PK, AUTOINCREMENT
- id_usuario_permissao — INT, FK → usuario_permissoes.id_usuario_permissao
- login — varchar(100), NOT NULL, UNIQUE, INDEX
- senha_hash — varchar(255), NOT NULL
- ultimo_login — timestamp
- ativo — boolean, DEFAULT true
- tentativas_login — int, DEFAULT 0
- bloqueado_ate — timestamp
- token_reset — varchar(255)

---

### 29. permissoes
- id_permissao — INT, PK, AUTOINCREMENT
- nome_permissao — varchar(50), NOT NULL
- descricao — varchar(200), NOT NULL

---

### 30. usuario_permissoes
- id_usuario_permissao — INT, PK, AUTOINCREMENT
- id_usuario — INT, FK → usuarios.id_usuario, INDEX
- id_permissao — INT, FK → permissoes.id_permissao, INDEX

---

### 31. alertas
- id_alerta — INT, PK, AUTOINCREMENT
- id_usuario — INT, FK → usuarios.id_usuario (nullable = alerta global)
- id_divida — INT, FK → dividas.id_divida (nullable)
- tipo_alerta — enum('vencimento', 'promessa_quebrada', 'sla', 'novo_pagamento', 'repasse', 'sistema')
- titulo — varchar(100), NOT NULL
- mensagem — varchar(500), NOT NULL
- prioridade — enum('info', 'aviso', 'critico')
- lido — boolean, DEFAULT false
- data_criacao — timestamp, INDEX
- data_leitura — timestamp

---

### 32. auditoria
- id_auditoria — INT, PK, AUTOINCREMENT
- id_usuario — INT, FK → usuarios.id_usuario
- tabela — varchar(100), NOT NULL
- id_registro — int, NOT NULL
- acao — enum('INSERT', 'UPDATE', 'DELETE'), NOT NULL
- dados_anteriores — JSON
- dados_novos — JSON
- ip_origem — varchar(45)
- data_acao — timestamp, NOT NULL, INDEX

---

## RELACIONAMENTOS

### empresas
- empresas → contratos: uma empresa pode ter vários contratos (1:N)
- empresas → carteiras: uma empresa pode ter várias carteiras (1:N)
- empresas → dividas: uma empresa é credora de várias dívidas (1:N)
- empresas → repasses: uma empresa recebe vários repasses (1:N)

### contratos
- contratos → faixas_taxa_exito: um contrato tem várias faixas de taxa (1:N)
- contratos → carteiras: um contrato pode ter várias carteiras (1:N)
- contratos → negociacoes: um contrato ampara várias negociações (1:N)
- contratos → repasses: um contrato gera vários repasses (1:N)

### carteiras
- carteiras → carteira_dividas: uma carteira agrupa várias dívidas (1:N)
- carteiras → dividas: uma carteira é a origem de várias dívidas (1:N)
- carteiras → repasses: uma carteira pode estar vinculada a repasses (1:N)

### devedores
- devedores → dividas: um devedor pode ter várias dívidas (1:N)
- devedores → usuarios: um devedor pode ter um usuário de acesso (N:1)

### dividas
- dividas → negociacoes: uma dívida pode ter várias negociações (1:N)
- dividas → acordos: uma dívida pode ter vários acordos ao longo do tempo (1:N)
- dividas → eventos_cobranca: uma dívida tem vários eventos registrados (1:N)
- dividas → promessas_pagamento: uma dívida pode ter várias promessas (1:N)
- dividas → liquidacoes: uma dívida pode ter uma ou mais liquidações (1:N)
- dividas → repasse_itens: uma dívida aparece como item nos repasses (1:N)
- dividas → divida_tags: uma dívida pode ter várias tags (1:N)
- dividas → carteira_dividas: uma dívida pode pertencer a uma carteira (1:N)
- dividas → alertas: uma dívida pode gerar vários alertas (1:N)
- dividas → kanban_colunas: uma dívida está em uma coluna do kanban (N:1)
- dividas → status_divida: uma dívida tem um status (N:1)
- dividas → funcionarios: uma dívida tem um cobrador responsável (N:1)

### negociacoes
- negociacoes → historico_negociacao: uma negociação tem vários registros de histórico (1:N)
- negociacoes → eventos_cobranca: uma negociação origina eventos (1:N)

### acordos
- acordos → parcelas: um acordo gera várias parcelas (1:N)
- acordos → liquidacoes: um acordo pode ter liquidações associadas (1:N)

### parcelas
- parcelas → pagamentos: uma parcela pode ter um ou mais pagamentos (1:N)

### pagamentos
- pagamentos → comprovantes: um pagamento pode ter vários comprovantes (1:N)

### liquidacoes
- liquidacoes → repasse_itens: uma liquidação gera um item de repasse (1:1)

### repasses
- repasses → repasse_itens: um repasse é composto por vários itens (1:N)

### funcionarios
- funcionarios → negociacoes: um funcionário conduz várias negociações (1:N)
- funcionarios → eventos_cobranca: um funcionário registra vários eventos (1:N)
- funcionarios → promessas_pagamento: um funcionário registra várias promessas (1:N)
- funcionarios → dividas: um funcionário é responsável por várias dívidas (1:N)
- funcionarios → usuarios: um funcionário tem exatamente um usuário (1:1)

### usuarios
- usuarios → funcionarios: um usuário pode ser um funcionário (1:1)
- usuarios → devedores: um usuário pode ser um devedor (1:1)
- usuarios → usuario_permissoes: um usuário tem várias permissões (1:N)
- usuarios → historico_negociacao: um usuário registra entradas no histórico (1:N)
- usuarios → alertas: um usuário recebe vários alertas (1:N)
- usuarios → auditoria: um usuário gera registros de auditoria (1:N)

### permissoes
- permissoes → usuario_permissoes: uma permissão é atribuída a vários usuários (1:N)

### tags
- tags → divida_tags: uma tag pode ser aplicada a várias dívidas (1:N)

### kanban_colunas
- kanban_colunas → dividas: uma coluna contém várias dívidas (1:N)

### canais_cobranca
- canais_cobranca → eventos_cobranca: um canal é usado em vários eventos (1:N)
- canais_cobranca → negociacoes: um canal pode originar uma negociação (1:N)

### status_divida / status_negociacao / status_acordo / status_parcela
- cada tabela de status se relaciona N:1 com sua respectiva tabela principal

---

## RESUMO

- Total de tabelas: 32
- Tabelas originais mantidas: 10
- Tabelas originais modificadas: 5 (dividas, negociacoes, acordos, usuarios, comprovantes)
- Tabelas novas: 17
- Tabelas de domínio (status/lookup): 5
- Tabelas de junção: 3 (divida_tags, carteira_dividas, usuario_permissoes)
