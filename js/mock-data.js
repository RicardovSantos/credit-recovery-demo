/**
 * mock-data.js - Dados ficticios Demo
 */
(function () {
  'use strict';

  var kanbanColumns = [
    { id: 1, nome: 'Novos', cor: '#6366f1' },
    { id: 2, nome: 'Em Contato', cor: '#21A8E4' },
    { id: 3, nome: 'Negociando', cor: '#f59e0b' },
    { id: 4, nome: 'Acordo Firmado', cor: '#6117C4' },
    { id: 5, nome: 'Pago', cor: '#16a34a' },
    { id: 6, nome: 'Juridico', cor: '#dc2626' }
  ];

  var kanbanCards = [
    { id: 1, coluna: 1, protocolo: 'PROT-9821', devedor: 'Tech Distribuidora LTDA', empresa: 'Vertex Bank', valor: 12480, prioridade: 'alta', dias: 45, responsavel: 'JS' },
    { id: 2, coluna: 1, protocolo: 'PROT-9822', devedor: 'Joao Silva', empresa: 'NEXUS Logistica', valor: 3580, prioridade: 'media', dias: 22, responsavel: 'RC' },
    { id: 3, coluna: 1, protocolo: 'PROT-9823', devedor: 'Maria Pereira', empresa: 'Tech Distribuidora', valor: 850, prioridade: 'baixa', dias: 12, responsavel: 'CM' },
    { id: 4, coluna: 1, protocolo: 'PROT-9824', devedor: 'Industrias Maron', empresa: 'BlueDist', valor: 28400, prioridade: 'urgente', dias: 88, responsavel: 'JS' },
    { id: 5, coluna: 1, protocolo: 'PROT-9825', devedor: 'Pedro Santos', empresa: 'Vertex Bank', valor: 4290, prioridade: 'media', dias: 30, responsavel: 'PR' },
    { id: 6, coluna: 2, protocolo: 'PROT-9810', devedor: 'Renato Silva', empresa: 'Vertex Bank', valor: 6720, prioridade: 'alta', dias: 60, responsavel: 'JS' },
    { id: 7, coluna: 2, protocolo: 'PROT-9811', devedor: 'Ana Costa', empresa: 'Tech Distribuidora', valor: 1850, prioridade: 'media', dias: 35, responsavel: 'RC' },
    { id: 8, coluna: 2, protocolo: 'PROT-9812', devedor: 'Claudio Reis', empresa: 'NEXUS Logistica', valor: 9460, prioridade: 'alta', dias: 78, responsavel: 'CM' },
    { id: 9, coluna: 2, protocolo: 'PROT-9813', devedor: 'Bia Martins', empresa: 'BlueDist', valor: 2300, prioridade: 'baixa', dias: 18, responsavel: 'LM' },
    { id: 10, coluna: 2, protocolo: 'PROT-9814', devedor: 'Sergio Lopes', empresa: 'Atrium Pay', valor: 14820, prioridade: 'alta', dias: 92, responsavel: 'JS' },
    { id: 11, coluna: 3, protocolo: 'PROT-9801', devedor: 'Empresa Beta', empresa: 'Vertex Bank', valor: 18490, prioridade: 'alta', dias: 95, responsavel: 'JS' },
    { id: 12, coluna: 3, protocolo: 'PROT-9802', devedor: 'Lucia Moraes', empresa: 'NEXUS Logistica', valor: 4120, prioridade: 'media', dias: 50, responsavel: 'RC' },
    { id: 13, coluna: 3, protocolo: 'PROT-9803', devedor: 'Roberto Tavares', empresa: 'Tech Distribuidora', valor: 7800, prioridade: 'alta', dias: 70, responsavel: 'CM' },
    { id: 14, coluna: 3, protocolo: 'PROT-9804', devedor: 'Marcia Souza', empresa: 'BlueDist', valor: 3290, prioridade: 'media', dias: 41, responsavel: 'PR' },
    { id: 15, coluna: 4, protocolo: 'PROT-9750', devedor: 'Roberto Alves', empresa: 'Vertex Bank', valor: 9200, prioridade: 'media', dias: 110, responsavel: 'JS' },
    { id: 16, coluna: 4, protocolo: 'PROT-9751', devedor: 'Tech Mestre LTDA', empresa: 'Tech Distribuidora', valor: 22400, prioridade: 'alta', dias: 130, responsavel: 'CM' },
    { id: 17, coluna: 4, protocolo: 'PROT-9752', devedor: 'Daniela Cruz', empresa: 'NEXUS Logistica', valor: 5180, prioridade: 'baixa', dias: 60, responsavel: 'RC' },
    { id: 18, coluna: 4, protocolo: 'PROT-9753', devedor: 'Carlos Mendes', empresa: 'BlueDist', valor: 11600, prioridade: 'media', dias: 88, responsavel: 'LM' },
    { id: 19, coluna: 5, protocolo: 'PROT-9701', devedor: 'Joao Silva', empresa: 'NEXUS Logistica', valor: 3580, prioridade: 'baixa', dias: 30, responsavel: 'RC' },
    { id: 20, coluna: 5, protocolo: 'PROT-9702', devedor: 'Tech Distribuidora LTDA', empresa: 'Vertex Bank', valor: 12480, prioridade: 'media', dias: 60, responsavel: 'JS' },
    { id: 21, coluna: 5, protocolo: 'PROT-9703', devedor: 'Patricia Lima', empresa: 'Atrium Pay', valor: 6750, prioridade: 'baixa', dias: 50, responsavel: 'PR' },
    { id: 22, coluna: 6, protocolo: 'PROT-9650', devedor: 'Empresa Inox', empresa: 'Vertex Bank', valor: 84500, prioridade: 'urgente', dias: 280, responsavel: 'JS' },
    { id: 23, coluna: 6, protocolo: 'PROT-9651', devedor: 'Comercial Forte', empresa: 'BlueDist', valor: 56200, prioridade: 'urgente', dias: 240, responsavel: 'CM' },
    { id: 24, coluna: 6, protocolo: 'PROT-9652', devedor: 'Jose Almeida', empresa: 'NEXUS Logistica', valor: 23400, prioridade: 'alta', dias: 200, responsavel: 'RC' }
  ];

  var devedores = [
    { id: 1, nome: 'Joao Silva', tipo: 'PF', doc: '123.456.789-00', email: 'joao.silva@email.example', telefone: '(11) 99876-5432', cidade: 'Sao Paulo', uf: 'SP', dividas: 2, valorAberto: 5800, score: 0.72 },
    { id: 2, nome: 'Tech Distribuidora LTDA', tipo: 'PJ', doc: '12.345.678/0001-90', email: 'financeiro@techdist.example', telefone: '(11) 3456-7890', cidade: 'Sao Paulo', uf: 'SP', dividas: 5, valorAberto: 84200, score: 0.55 },
    { id: 3, nome: 'Maria Pereira', tipo: 'PF', doc: '987.654.321-00', email: 'maria.p@email.example', telefone: '(21) 98765-4321', cidade: 'Rio de Janeiro', uf: 'RJ', dividas: 1, valorAberto: 850, score: 0.84 },
    { id: 4, nome: 'Industrias Maron S/A', tipo: 'PJ', doc: '23.456.789/0001-12', email: 'contato@maron.example', telefone: '(31) 3344-5566', cidade: 'Belo Horizonte', uf: 'MG', dividas: 3, valorAberto: 156000, score: 0.41 },
    { id: 5, nome: 'Pedro Santos', tipo: 'PF', doc: '456.789.123-00', email: 'pedro.s@email.example', telefone: '(11) 99988-7766', cidade: 'Guarulhos', uf: 'SP', dividas: 1, valorAberto: 4290, score: 0.68 },
    { id: 6, nome: 'Comercial Forte Ltda', tipo: 'PJ', doc: '34.567.890/0001-23', email: 'forte@email.example', telefone: '(47) 3322-1100', cidade: 'Joinville', uf: 'SC', dividas: 4, valorAberto: 56200, score: 0.32 },
    { id: 7, nome: 'Ana Costa', tipo: 'PF', doc: '789.123.456-00', email: 'ana.costa@email.example', telefone: '(11) 98877-6655', cidade: 'Osasco', uf: 'SP', dividas: 1, valorAberto: 1850, score: 0.78 },
    { id: 8, nome: 'Jose Almeida', tipo: 'PF', doc: '321.654.987-00', email: 'jose.almeida@email.example', telefone: '(85) 99887-7665', cidade: 'Fortaleza', uf: 'CE', dividas: 2, valorAberto: 23400, score: 0.28 }
  ];

  var dividas = [
    { id: 1, protocolo: 'PROT-9821', devedor: 'Tech Distribuidora LTDA', empresa: 'Vertex Bank', valor: 12480, vencimento: '2026-03-22', dias: 45, prioridade: 'alta', status: 'em_cobranca' },
    { id: 2, protocolo: 'PROT-9822', devedor: 'Joao Silva', empresa: 'NEXUS Logistica', valor: 3580, vencimento: '2026-04-14', dias: 22, prioridade: 'media', status: 'em_cobranca' },
    { id: 3, protocolo: 'PROT-9823', devedor: 'Maria Pereira', empresa: 'Tech Distribuidora', valor: 850, vencimento: '2026-04-24', dias: 12, prioridade: 'baixa', status: 'em_cobranca' },
    { id: 4, protocolo: 'PROT-9650', devedor: 'Empresa Inox', empresa: 'Vertex Bank', valor: 84500, vencimento: '2025-07-31', dias: 280, prioridade: 'urgente', status: 'juridico' },
    { id: 5, protocolo: 'PROT-9810', devedor: 'Renato Silva', empresa: 'Vertex Bank', valor: 6720, vencimento: '2026-03-07', dias: 60, prioridade: 'alta', status: 'em_negociacao' },
    { id: 6, protocolo: 'PROT-9750', devedor: 'Roberto Alves', empresa: 'Vertex Bank', valor: 9200, vencimento: '2026-01-16', dias: 110, prioridade: 'media', status: 'acordo' },
    { id: 7, protocolo: 'PROT-9701', devedor: 'Joao Silva', empresa: 'NEXUS Logistica', valor: 3580, vencimento: '2026-04-06', dias: 30, prioridade: 'baixa', status: 'paga' },
    { id: 8, protocolo: 'PROT-9651', devedor: 'Comercial Forte', empresa: 'BlueDist', valor: 56200, vencimento: '2025-09-09', dias: 240, prioridade: 'urgente', status: 'juridico' },
    { id: 9, protocolo: 'PROT-9824', devedor: 'Industrias Maron', empresa: 'BlueDist', valor: 28400, vencimento: '2026-02-08', dias: 88, prioridade: 'urgente', status: 'em_cobranca' }
  ];

  var acordos = [
    { id: 1, numero: 'ACR-1247', devedor: 'Roberto Alves', tipo: 'parcelado', valorTotal: 9200, desconto: 15, parcelas: '4 / 12', status: 'ativo' },
    { id: 2, numero: 'ACR-1248', devedor: 'Tech Mestre LTDA', tipo: 'parcelado', valorTotal: 22400, desconto: 10, parcelas: '2 / 6', status: 'ativo' },
    { id: 3, numero: 'ACR-1249', devedor: 'Daniela Cruz', tipo: 'a_vista', valorTotal: 5180, desconto: 25, parcelas: '1 / 1', status: 'pendente' },
    { id: 4, numero: 'ACR-1250', devedor: 'Carlos Mendes', tipo: 'parcelado', valorTotal: 11600, desconto: 12, parcelas: '3 / 8', status: 'ativo' },
    { id: 5, numero: 'ACR-1240', devedor: 'Joao Silva', tipo: 'a_vista', valorTotal: 3580, desconto: 30, parcelas: '1 / 1', status: 'cumprido' },
    { id: 6, numero: 'ACR-1241', devedor: 'Tech Distribuidora LTDA', tipo: 'parcelado', valorTotal: 12480, desconto: 8, parcelas: '6 / 6', status: 'cumprido' },
    { id: 7, numero: 'ACR-1245', devedor: 'Patricia Lima', tipo: 'parcelado', valorTotal: 6750, desconto: 18, parcelas: '5 / 5', status: 'cumprido' },
    { id: 8, numero: 'ACR-1252', devedor: 'Sergio Lopes', tipo: 'dacao_bens', valorTotal: 14820, desconto: 0, parcelas: '-', status: 'pendente' }
  ];

  var empresas = [
    { id: 1, razao: 'Vertex Bank S.A.', fantasia: 'VertexBank', cnpj: '11.111.111/0001-11', cidade: 'Sao Paulo', uf: 'SP', carteiras: 4, valorAberto: 4280000, status: 'ativo' },
    { id: 2, razao: 'NEXUS Logistica Ltda', fantasia: 'NEXUS', cnpj: '22.222.222/0001-22', cidade: 'Campinas', uf: 'SP', carteiras: 2, valorAberto: 1840000, status: 'ativo' },
    { id: 3, razao: 'Tech Distribuidora Ltda', fantasia: 'Tech Distribuidora', cnpj: '33.333.333/0001-33', cidade: 'Curitiba', uf: 'PR', carteiras: 3, valorAberto: 2120000, status: 'ativo' },
    { id: 4, razao: 'BlueDist Comercio S.A.', fantasia: 'BlueDist', cnpj: '44.444.444/0001-44', cidade: 'Joinville', uf: 'SC', carteiras: 2, valorAberto: 980000, status: 'ativo' },
    { id: 5, razao: 'Atrium Pay Tecnologia Ltda', fantasia: 'Atrium Pay', cnpj: '55.555.555/0001-55', cidade: 'Sao Paulo', uf: 'SP', carteiras: 1, valorAberto: 380000, status: 'ativo' },
    { id: 6, razao: 'Maron e Co. Industrias S.A.', fantasia: 'Maron Co.', cnpj: '66.666.666/0001-66', cidade: 'Belo Horizonte', uf: 'MG', carteiras: 1, valorAberto: 540000, status: 'suspenso' }
  ];

  var funcionarios = [
    { id: 1, nome: 'Juliana Souza', cargo: 'Diretora de Operacoes', email: 'juliana@demo-cobrancas.example', carteiras: 6, recuperado: 384500, performance: 5, iniciais: 'JS' },
    { id: 2, nome: 'Rafael Costa', cargo: 'Cobrador Senior', email: 'rafael@demo-cobrancas.example', carteiras: 4, recuperado: 312840, performance: 5, iniciais: 'RC' },
    { id: 3, nome: 'Carla Mendes', cargo: 'CEO e Fundadora', email: 'carla@demo-cobrancas.example', carteiras: 5, recuperado: 268130, performance: 4, iniciais: 'CM' },
    { id: 4, nome: 'Pedro Ramos', cargo: 'Cobrador Senior', email: 'pedro@demo-cobrancas.example', carteiras: 3, recuperado: 219800, performance: 4, iniciais: 'PR' },
    { id: 5, nome: 'Larissa Marques', cargo: 'Negociadora', email: 'larissa@demo-cobrancas.example', carteiras: 3, recuperado: 187420, performance: 4, iniciais: 'LM' },
    { id: 6, nome: 'Bruno Tavares', cargo: 'Cobrador', email: 'bruno@demo-cobrancas.example', carteiras: 2, recuperado: 124600, performance: 3, iniciais: 'BT' },
    { id: 7, nome: 'Fernanda Lima', cargo: 'Cobrador', email: 'fernanda@demo-cobrancas.example', carteiras: 2, recuperado: 98300, performance: 3, iniciais: 'FL' },
    { id: 8, nome: 'Igor Pereira', cargo: 'Supervisor Juridico', email: 'igor@demo-cobrancas.example', carteiras: 4, recuperado: 156800, performance: 4, iniciais: 'IP' }
  ];

  var movimentacoes = [
    { tipo: 'pagamento', icon: 'success', titulo: '<strong>R$ 12.480,00</strong> recebido - Tech Distribuidora - Acordo #ACR-1241', tempo: 'ha 12 min', por: 'Sistema' },
    { tipo: 'acordo', icon: 'primary', titulo: '<strong>Novo acordo</strong> firmado com Roberto Alves - R$ 9.200 em 12x', tempo: 'ha 32 min', por: 'Juliana Souza' },
    { tipo: 'contato', icon: 'info', titulo: 'Tentativa de contato - Empresa Beta - WhatsApp respondido', tempo: 'ha 1h', por: 'Rafael Costa' },
    { tipo: 'promessa', icon: 'warning', titulo: 'Promessa registrada - Joao Silva pagara dia 12/05', tempo: 'ha 2h', por: 'Pedro Ramos' },
    { tipo: 'pagamento', icon: 'success', titulo: '<strong>R$ 3.580,00</strong> recebido - Joao Silva - a vista (PIX)', tempo: 'ha 3h', por: 'Sistema' },
    { tipo: 'juridico', icon: 'danger', titulo: 'Caso enviado para o juridico - Empresa Inox (R$ 84.500)', tempo: 'ha 4h', por: 'Carla Mendes' },
    { tipo: 'cadastro', icon: 'primary', titulo: 'Nova carteira recebida - BlueDist - 124 dividas - R$ 980.450', tempo: 'ha 6h', por: 'Carla Mendes' },
    { tipo: 'acordo', icon: 'primary', titulo: 'Acordo cumprido - Patricia Lima (5/5 parcelas pagas)', tempo: 'ontem', por: 'Sistema' }
  ];

  var carteiras = [
    { id: 1, nome: 'Vertex Bank - Cartoes 2024', empresa: 'Vertex Bank', dataRepasse: '2024-11-15', totalDividas: 1280, valorTotal: 4280000, recuperado: 1842000, idadeMedia: 92, taxaExito: 18, status: 'em_cobranca' },
    { id: 2, nome: 'NEXUS - Boletos B2B', empresa: 'NEXUS Logistica', dataRepasse: '2025-01-08', totalDividas: 542, valorTotal: 1840000, recuperado: 612000, idadeMedia: 68, taxaExito: 15, status: 'em_cobranca' },
    { id: 3, nome: 'Tech Distribuidora - Atacado', empresa: 'Tech Distribuidora', dataRepasse: '2024-08-21', totalDividas: 384, valorTotal: 2120000, recuperado: 980000, idadeMedia: 145, taxaExito: 22, status: 'em_cobranca' },
    { id: 4, nome: 'BlueDist - Crediario 2025', empresa: 'BlueDist', dataRepasse: '2025-03-04', totalDividas: 612, valorTotal: 980000, recuperado: 158000, idadeMedia: 41, taxaExito: 12, status: 'em_cobranca' },
    { id: 5, nome: 'Atrium Pay - PIX', empresa: 'Atrium Pay', dataRepasse: '2025-02-18', totalDividas: 218, valorTotal: 380000, recuperado: 142000, idadeMedia: 56, taxaExito: 14, status: 'em_cobranca' },
    { id: 6, nome: 'Vertex Bank - Inadimplentes 90+', empresa: 'Vertex Bank', dataRepasse: '2024-05-30', totalDividas: 84, valorTotal: 1420000, recuperado: 320000, idadeMedia: 240, taxaExito: 28, status: 'encerrada' }
  ];

  var repasses = [
    { id: 1, numero: 'REP-2025-05-001', empresa: 'Vertex Bank', periodo: '2025-04', valorBruto: 412800, taxaExito: 18, valorTaxa: 74304, valorLiquido: 338496, status: 'pago', nf: 'NF-12482' },
    { id: 2, numero: 'REP-2025-05-002', empresa: 'NEXUS Logistica', periodo: '2025-04', valorBruto: 184200, taxaExito: 15, valorTaxa: 27630, valorLiquido: 156570, status: 'pago', nf: 'NF-12483' },
    { id: 3, numero: 'REP-2025-05-003', empresa: 'Tech Distribuidora', periodo: '2025-04', valorBruto: 248600, taxaExito: 22, valorTaxa: 54692, valorLiquido: 193908, status: 'pago', nf: 'NF-12484' },
    { id: 4, numero: 'REP-2025-05-004', empresa: 'BlueDist', periodo: '2025-04', valorBruto: 56400, taxaExito: 12, valorTaxa: 6768, valorLiquido: 49632, status: 'aprovado', nf: '-' },
    { id: 5, numero: 'REP-2025-05-005', empresa: 'Atrium Pay', periodo: '2025-04', valorBruto: 38200, taxaExito: 14, valorTaxa: 5348, valorLiquido: 32852, status: 'calculado', nf: '-' },
    { id: 6, numero: 'REP-2025-04-009', empresa: 'Vertex Bank', periodo: '2025-03', valorBruto: 384200, taxaExito: 18, valorTaxa: 69156, valorLiquido: 315044, status: 'pago', nf: 'NF-12321' },
    { id: 7, numero: 'REP-2025-04-010', empresa: 'NEXUS Logistica', periodo: '2025-03', valorBruto: 162000, taxaExito: 15, valorTaxa: 24300, valorLiquido: 137700, status: 'pago', nf: 'NF-12322' }
  ];

  var promessas = [
    { id: 1, devedor: 'Joao Silva', protocolo: 'PROT-9822', valorPrometido: 3580, dataPromessa: '2025-05-02', dataLimite: '2025-05-12', status: 'pendente', funcionario: 'Rafael Costa' },
    { id: 2, devedor: 'Empresa Beta', protocolo: 'PROT-9801', valorPrometido: 18490, dataPromessa: '2025-05-04', dataLimite: '2025-05-15', status: 'pendente', funcionario: 'Juliana Souza' },
    { id: 3, devedor: 'Lucia Moraes', protocolo: 'PROT-9802', valorPrometido: 4120, dataPromessa: '2025-05-03', dataLimite: '2025-05-10', status: 'pendente', funcionario: 'Rafael Costa' },
    { id: 4, devedor: 'Roberto Tavares', protocolo: 'PROT-9803', valorPrometido: 7800, dataPromessa: '2025-04-28', dataLimite: '2025-05-08', status: 'cumprida', funcionario: 'Carla Mendes' },
    { id: 5, devedor: 'Claudio Reis', protocolo: 'PROT-9812', valorPrometido: 9460, dataPromessa: '2025-04-25', dataLimite: '2025-05-05', status: 'quebrada', funcionario: 'Carla Mendes' },
    { id: 6, devedor: 'Sergio Lopes', protocolo: 'PROT-9814', valorPrometido: 14820, dataPromessa: '2025-05-06', dataLimite: '2025-05-20', status: 'pendente', funcionario: 'Juliana Souza' },
    { id: 7, devedor: 'Daniela Cruz', protocolo: 'PROT-9752', valorPrometido: 5180, dataPromessa: '2025-04-30', dataLimite: '2025-05-09', status: 'cumprida', funcionario: 'Rafael Costa' },
    { id: 8, devedor: 'Marcia Souza', protocolo: 'PROT-9804', valorPrometido: 3290, dataPromessa: '2025-04-29', dataLimite: '2025-05-07', status: 'quebrada', funcionario: 'Pedro Ramos' }
  ];

  function eventosDe(protocolo) {
    var map = {
      'PROT-9821': [
        { tipo: 'whatsapp', data: '2025-05-07 14:32', funcionario: 'Rafael Costa', obs: 'Devedor confirmou intencao de pagar. Solicitou desconto de 10% para a vista.' },
        { tipo: 'ligacao', data: '2025-05-06 11:15', funcionario: 'Rafael Costa', obs: 'Nao atendeu. Caixa postal cheia.' },
        { tipo: 'email', data: '2025-05-05 09:00', funcionario: 'Sistema', obs: 'E-mail de cobranca enviado com 2a via do boleto.' },
        { tipo: 'sms', data: '2025-05-04 18:00', funcionario: 'Sistema', obs: 'SMS automatico disparado.' }
      ],
      'PROT-9801': [
        { tipo: 'whatsapp', data: '2025-05-04 16:42', funcionario: 'Juliana Souza', obs: 'Cliente prometeu pagar ate 15/05. Negociacao em andamento para parcelamento.' },
        { tipo: 'ligacao', data: '2025-05-03 10:20', funcionario: 'Juliana Souza', obs: 'Conversamos com o financeiro. Aguardam aprovacao interna.' },
        { tipo: 'email', data: '2025-05-01 08:30', funcionario: 'Sistema', obs: 'Proposta de parcelamento enviada por e-mail.' }
      ]
    };
    return map[protocolo] || [
      { tipo: 'email', data: '2025-05-05 09:00', funcionario: 'Sistema', obs: 'E-mail de cobranca automatico.' },
      { tipo: 'sms', data: '2025-05-04 18:00', funcionario: 'Sistema', obs: 'SMS automatico disparado.' }
    ];
  }

  var alertas = [
    { id: 1, prioridade: 'critico', titulo: 'Promessa quebrada', msg: 'Claudio Reis nao cumpriu promessa de R$ 9.460 - vencida ha 2 dias', tempo: 'ha 12 min', lido: false },
    { id: 2, prioridade: 'info', titulo: 'Pagamento recebido', msg: 'R$ 12.480,00 - Tech Distribuidora - Acordo #ACR-1241', tempo: 'ha 32 min', lido: false },
    { id: 3, prioridade: 'aviso', titulo: 'SLA proximo do limite', msg: '3 dividas sem contato ha mais de 7 dias - atribuidas a Rafael Costa', tempo: 'ha 1h', lido: false },
    { id: 4, prioridade: 'aviso', titulo: 'Promessas vencendo', msg: '12 promessas vencem nos proximos 3 dias', tempo: 'ha 2h', lido: false },
    { id: 5, prioridade: 'info', titulo: 'Repasse aprovado', msg: 'Repasse REP-2025-05-004 (BlueDist) aprovado - R$ 49.632', tempo: 'ha 4h', lido: false },
    { id: 6, prioridade: 'info', titulo: 'Backup concluido', msg: 'Backup diario concluido com sucesso', tempo: 'ontem', lido: true },
    { id: 7, prioridade: 'critico', titulo: 'Promessa quebrada', msg: 'Marcia Souza nao cumpriu promessa de R$ 3.290', tempo: 'ontem', lido: true },
    { id: 8, prioridade: 'info', titulo: 'Pagamento recebido', msg: 'R$ 3.580,00 - Joao Silva - a vista (PIX)', tempo: 'ontem', lido: true }
  ];

  var auditoria = [
    { id: 1, usuario: 'Juliana Souza', acao: 'INSERT', tabela: 'acordos', registro: 1247, ip: '203.0.113.10', data: '2025-05-07 14:42', detalhe: 'Criou acordo ACR-1247 com Roberto Alves (R$ 9.200, 12x)' },
    { id: 2, usuario: 'Rafael Costa', acao: 'UPDATE', tabela: 'dividas', registro: 9821, ip: '187.45.32.15', data: '2025-05-07 14:32', detalhe: 'Moveu divida #PROT-9821 para coluna Em Contato' },
    { id: 3, usuario: 'Sistema', acao: 'INSERT', tabela: 'pagamentos', registro: 4521, ip: '127.0.0.1', data: '2025-05-07 14:20', detalhe: 'Pagamento de R$ 12.480 confirmado via PIX' },
    { id: 4, usuario: 'Carla Mendes', acao: 'UPDATE', tabela: 'devedores', registro: 442, ip: '187.45.32.20', data: '2025-05-07 13:48', detalhe: 'Atualizou telefone e e-mail de Empresa Inox' },
    { id: 5, usuario: 'Pedro Ramos', acao: 'INSERT', tabela: 'eventos_cobranca', registro: 8842, ip: '187.45.32.18', data: '2025-05-07 13:30', detalhe: 'Registrou ligacao com Marcia Souza (sem resposta)' },
    { id: 6, usuario: 'Juliana Souza', acao: 'INSERT', tabela: 'promessas_pagamento', registro: 882, ip: '203.0.113.10', data: '2025-05-07 12:15', detalhe: 'Registrou promessa de Empresa Beta (R$ 18.490 ate 15/05)' },
    { id: 7, usuario: 'Carla Mendes', acao: 'UPDATE', tabela: 'repasses', registro: 4, ip: '187.45.32.20', data: '2025-05-07 11:00', detalhe: 'Aprovou repasse REP-2025-05-004 (BlueDist)' },
    { id: 8, usuario: 'Rafael Costa', acao: 'INSERT', tabela: 'eventos_cobranca', registro: 8841, ip: '187.45.32.15', data: '2025-05-07 10:42', detalhe: 'Enviou WhatsApp para Tech Distribuidora' },
    { id: 9, usuario: 'Igor Pereira', acao: 'UPDATE', tabela: 'dividas', registro: 9650, ip: '187.45.32.30', data: '2025-05-07 09:20', detalhe: 'Moveu divida #PROT-9650 para Juridico (Empresa Inox)' },
    { id: 10, usuario: 'Sistema', acao: 'INSERT', tabela: 'auditoria', registro: 1, ip: '127.0.0.1', data: '2025-05-07 00:00', detalhe: 'Backup automatico executado' }
  ];

  var atividades = [
    { dia: 8, hora: '09:00', titulo: 'Ligar Tech Distribuidora - confirmar pagamento', cor: 'primary' },
    { dia: 8, hora: '11:30', titulo: 'Follow-up com Empresa Beta', cor: 'info' },
    { dia: 9, hora: '14:00', titulo: 'Reuniao juridica - Empresa Inox', cor: 'danger' },
    { dia: 10, hora: '10:00', titulo: 'SLA - Lucia Moraes (promessa vence)', cor: 'warning' },
    { dia: 12, hora: '08:00', titulo: 'Vencimento promessa - Joao Silva', cor: 'warning' },
    { dia: 15, hora: '15:00', titulo: 'Acompanhamento Empresa Beta', cor: 'primary' }
  ];

  function searchIndex() {
    var items = [];
    devedores.forEach(function (d) { items.push({ tipo: 'devedor', titulo: d.nome, sub: d.doc + ' - ' + d.cidade + '/' + d.uf }); });
    dividas.forEach(function (d) { items.push({ tipo: 'divida', titulo: '#' + d.protocolo, sub: d.devedor + ' - R$ ' + d.valor.toLocaleString('pt-BR') }); });
    acordos.forEach(function (a) { items.push({ tipo: 'acordo', titulo: '#' + a.numero, sub: a.devedor + ' - ' + a.tipo }); });
    empresas.forEach(function (e) { items.push({ tipo: 'empresa', titulo: e.fantasia, sub: e.cnpj }); });
    funcionarios.forEach(function (f) { items.push({ tipo: 'funcionario', titulo: f.nome, sub: f.cargo }); });
    return items;
  }

  window.DemoMock = {
    kanbanColumns: kanbanColumns, kanbanCards: kanbanCards,
    devedores: devedores, dividas: dividas, acordos: acordos,
    empresas: empresas, funcionarios: funcionarios, movimentacoes: movimentacoes,
    carteiras: carteiras, repasses: repasses, promessas: promessas,
    alertas: alertas, auditoria: auditoria, atividades: atividades,
    eventosDe: eventosDe, searchIndex: searchIndex
  };
})();
