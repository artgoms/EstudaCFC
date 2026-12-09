import { StudyTopic, Subject } from '../types/study';

export const CFC_SUBJECTS: Subject[] = [
  {
    id: 'contabilidade-geral',
    nome: 'Contabilidade Geral e NBCs',
    codigo: 'CG',
    descricao:
      'Estrutura Conceitual, Demonstrações Contábeis, CPCs/NBC TG, Mensuração, Consolidação, DFC e DVA.',
    pesoEstimadoCfc: '22 a 26 questões',
  },
  {
    id: 'contabilidade-custos',
    nome: 'Contabilidade de Custos',
    codigo: 'CC',
    descricao:
      'Terminologia, absorção, custeio variável, ABC, departamentalização, ponto de equilíbrio e fator limitante.',
    pesoEstimadoCfc: '4 a 6 questões',
  },
  {
    id: 'contabilidade-gerencial',
    nome: 'Gerencial, Análise e Controladoria',
    codigo: 'GE',
    descricao:
      'Análise vertical e horizontal, liquidez, endividamento, ciclos, preço de transferência, EVA, orçamento e compliance.',
    pesoEstimadoCfc: '4 a 6 questões',
  },
  {
    id: 'setor-publico',
    nome: 'Contabilidade Pública (CASP)',
    codigo: 'SP',
    descricao:
      'NBC TSP Estrutura Conceitual, princípios orçamentários, receitas com e sem contraprestação, estágios da despesa e MCASP.',
    pesoEstimadoCfc: '3 a 4 questões',
  },
  {
    id: 'etica-legislacao',
    nome: 'Ética e Legislação Profissional',
    codigo: 'ET',
    descricao:
      'NBC PG 01, NBC PG 100, responsabilidade técnica, sanções, atenuantes/agravantes e Educação Profissional Continuada (EPC).',
    pesoEstimadoCfc: '3 a 4 questões',
  },
  {
    id: 'auditoria-contabil',
    nome: 'Auditoria Contábil',
    codigo: 'AU',
    descricao:
      'Objetivos da auditoria (NBC TA 200), evidências (NBC TA 500), continuidade (570), especialistas (620) e relatório (705/706).',
    pesoEstimadoCfc: '2 a 3 questões',
  },
  {
    id: 'pericia-contabil',
    nome: 'Perícia Contábil',
    codigo: 'PE',
    descricao:
      'NBC TP 01 e NBC PP 01: laudo vs. parecer, procedimentos periciais, estrutura mínima, honorários, CNPC e impedimento.',
    pesoEstimadoCfc: '2 questões',
  },
  {
    id: 'direito-matematica-portugues',
    nome: 'Direito, Mat. Financeira e Português',
    codigo: 'DM',
    descricao:
      'Direito Constitucional, Administrativo, Tributário e Trabalhista; juros compostos, SAC, payback, estatística e Português FGV.',
    pesoEstimadoCfc: '6 a 8 questões',
  },
];

export const CFC_STUDY_TOPICS: StudyTopic[] = [
  {
    id: 'top-estrutura-conceitual',
    subjectId: 'contabilidade-geral',
    ordem: 1,
    titulo: 'Estrutura Conceitual, Elementos, Mensuração e Capital',
    normaReferencia: 'NBC TG Estrutura Conceitual (CPC 00 R2)',
    tempoLeituraMin: 15,
    resumo:
      'Fundamentos do relatório financeiro para fins gerais: usuários primários, restrição de custo, entidade que reporta, características qualitativas (RE RE e CO CO TE VE), prudência e essência sobre a forma (2020), elementos patrimoniais e de resultado, reconhecimento, desreconhecimento, bases de mensuração e manutenção de capital.',
    mapasMentais: [
      {
        id: 'mm-12-cpc00',
        titulo: 'Mapa Mental 12 — NBC TG 00: Estrutura Conceitual Básica (Partes I, II e III)',
        norma: 'NBC TG Estrutura Conceitual (CPC 00 R2)',
        url: '/assets/aistudio/12-MapaMental-CPC00_d7bcb675.pdf',
        origem: 'CFC de A a Z (15 páginas)',
      },
    ],
    secoes: [
      {
        id: 'ec-objetivo-usuarios',
        subtitulo: 'Objetivo, Usuários Primários, Entidade que Reporta e Restrição de Custo',
        paragrafos: [
          'O objetivo do relatório financeiro para fins gerais é fornecer informações financeiras úteis sobre a entidade que reporta a investidores, credores por empréstimos e outros credores, existentes e potenciais, na tomada de decisões sobre o fornecimento de recursos à entidade, dando suporte e apoio na interpretação das informações contidas.',
          'Esses relatórios não se destinam a exibir o valor de mercado da entidade nem atendem a todas as necessidades individuais de cada usuário. A administração não depende dos relatórios para fins gerais porque tem acesso direto às informações internas. O custo de gerar a informação é uma restrição presente na entidade durante todo o processo de elaboração e divulgação do relatório contábil-financeiro.',
          'A Entidade que Reporta é a entidade obrigada a, ou que decide, elaborar demonstrações contábeis: pode ser uma única entidade, parte de uma entidade ou compreender mais de uma entidade, e NÃO é necessariamente uma entidade legal. As demonstrações são preparadas para um período específico sob a premissa subjacente da continuidade (a entidade está em atividade, sem intenção ou necessidade de entrar em liquidação) e fornecem informações comparativas de, pelo menos, um período anterior.',
        ],
        pontosChave: [
          'Usuários primários: investidores, credores por empréstimos e outros credores (existentes e potenciais).',
          'Entidade que Reporta: pode ser uma única entidade, parte de uma entidade ou mais de uma entidade — NÃO é necessariamente uma entidade legal.',
          'Restrição de Custo: o custo de gerar a informação restringe a elaboração e a divulgação do relatório financeiro.',
          'Demonstrações consolidadas apresentam controladora e controladas como uma única entidade que reporta.',
          'Resolução CFC 1.328/11: as NBC TG convergem com as normas internacionais emitidas pelo IASB (IFRS) e também podem incluir normas editadas por necessidades locais sem equivalente internacional.',
        ],
      },
      {
        id: 'ec-qualidades',
        subtitulo: 'Características Qualitativas (RE RE / CO CO TE VE), Prudência e Essência sobre a Forma',
        paragrafos: [
          'As Características Qualitativas Fundamentais (mnemônico RE RE) são: (1) RElevância — capaz de fazer diferença nas decisões por possuir valor preditivo (prever) e/ou confirmatório (feedback), tendo a Materialidade como aspecto específico (uma informação é material quando sua omissão ou divulgação distorcida puder influenciar decisões); e (2) REpresentação Fidedigna — exige que a informação seja Completa (contém tudo o que é necessário para compreender o fenômeno), Neutra (sem viés na seleção ou apresentação, não distorcida) e Livre de erros (não significa exatidão absoluta, mas escolha e aplicação corretas dos métodos).',
          'As quatro Características Qualitativas de Melhoria (mnemônico CO CO TE VE) são: COmparabilidade (permite comparar entidades similares e períodos distintos da mesma entidade, apoiada pela Consistência — uso dos mesmos métodos para os mesmos itens), COmpreensibilidade (classificar, caracterizar e apresentar com clareza e concisão), TEmpestividade (disponibilizar a informação em tempo hábil de influenciar decisões — ex.: baixar estoque destruído por enchente antes de laudo definitivo) e VErificabilidade (diferentes observadores chegam a um consenso, embora não necessariamente a um completo acordo).',
          'Mudanças incorporadas à NBC TG 00 (a partir de 2020): (a) Prudência — exercício de cautela ao fazer julgamentos sob condições de incerteza; significa que ativos e receitas não estão superavaliados e passivos e despesas não estão subavaliados, mas da mesma forma NÃO permite subavaliação de ativos/receitas nem superavaliação de passivos/despesas; e (b) Essência sobre a forma (tratada na Representação Fidedigna) — quando a essência do fenômeno econômico e sua forma legal não forem as mesmas, informar apenas a forma legal não representaria fidedignamente o fenômeno econômico.',
          'O uso de estimativas razoáveis é parte essencial da elaboração das demonstrações contábeis e não compromete sua utilidade, desde que as estimativas sejam descritas e explicadas de forma clara e precisa.',
        ],
        pontosChave: [
          'Fundamentais (RE RE): RElevância (valor preditivo/confirmatório + Materialidade) e REpresentação Fidedigna (Completa + Neutra + Livre de erros).',
          'Melhoria (CO CO TE VE): COmparabilidade (Consistência = mesmos métodos p/ mesmos itens), COmpreensibilidade, TEmpestividade e VErificabilidade (consenso, não acordo completo).',
          'Prudência (CPC 00 R2): cautela sob incerteza — veda tanto superavaliar ativos/receitas e subavaliar passivos/despesas quanto o inverso (subavaliar ativos/receitas ou superavaliar passivos/despesas).',
          'Essência sobre a forma (CPC 00 R2): integra a Representação Fidedigna — prevalece a substância econômica sobre a forma jurídica.',
        ],
      },
      {
        id: 'ec-elementos-desreconhecimento',
        subtitulo: 'Elementos, Reconhecimento, Desreconhecimento, Bases de Mensuração e Capital',
        paragrafos: [
          'Os elementos das demonstrações dividem-se entre Posição Financeira (Ativo, Passivo e Patrimônio Líquido) e Desempenho Financeiro (Receitas e Despesas). Ativo é um recurso econômico presente controlado pela entidade como resultado de eventos passados, sendo recurso econômico um direito com potencial de produzir benefícios econômicos — tanto direitos que correspondem a obrigação de outra parte (Clientes, Despesas Antecipadas, Duplicatas a Receber) quanto direitos reais (Estoques, Imobilizados, Intangíveis). Esse potencial NÃO precisa ser certo nem provável (basta existir em alguma circunstância), e Controle é a capacidade presente de direcionar o uso do recurso e obter seus benefícios econômicos.',
          'Passivo é uma obrigação presente da entidade de transferir um recurso econômico como resultado de eventos passados. Obrigação é um dever ou responsabilidade que a entidade não tem capacidade prática de evitar, sempre devida a outra parte (pessoa, entidade, grupo ou sociedade em geral), NÃO sendo necessário conhecer a identidade da parte credora. Há resultado de evento passado somente se (a) a entidade já obteve benefícios econômicos ou tomou uma ação e (b) como consequência terá ou poderá ter que transferir recurso econômico que de outro modo não teria. Patrimônio Líquido é a participação residual nos ativos após deduzir todos os passivos (reivindicações que não atendem à definição de passivo, como ações emitidas).',
          'Receitas são aumentos nos ativos ou reduções nos passivos que resultam em aumento no PL, exceto contribuições de sócios. Despesas são reduções nos ativos ou aumentos nos passivos que reduzem o PL, exceto distribuições a sócios (como dividendos). Intenções futuras de compra ou contratos ainda não executados por nenhuma das partes não geram ativo nem passivo imediato.',
          'Reconhecimento é o processo de captação, para inclusão no BP ou DRE/DRA, de item que atenda à definição de elemento, refletido em palavras e valor monetário, observando três critérios: informação útil (relevante), informação fidedigna e se o custo justifica. Desreconhecimento é a retirada de parte ou totalidade de ativo (quando perde o controle) ou passivo (quando não possui mais obrigação presente). Na Manutenção de Capital Financeiro, o lucro só existe se o montante financeiro dos ativos líquidos no final do período exceder o do início, excluindo contribuições e distribuições aos sócios.',
        ],
        formulaOuExemplo: {
          titulo: 'Bases de Mensuração: Custo Histórico vs. Valor Atual (NBC TG 00)',
          conteudo:
            '1) CUSTO HISTÓRICO (derivado do preço da transação/evento de origem — valor pago/recebido):\n' +
            '   • Ativo   = Custos de Aquisição ou Criação (+) Custos de Transação\n' +
            '   • Passivo = Custo de Assumir ou Incorrer (−) Custos de Transação\n\n' +
            '2) VALOR ATUAL (informações atualizadas na data de mensuração):\n' +
            '   • Valor Justo: preço de venda de ativo ou transferência de passivo em transação ordenada\n' +
            '     (não forçada / sem favorecimento) entre participantes do mercado na data de mensuração.\n' +
            '   • Valor em Uso (ativos): VP dos fluxos de caixa/benefícios esperados do uso + alienação final.\n' +
            '   • Valor de Cumprimento (passivos): VP do caixa/recursos que a entidade espera transferir para cumprir a obrigação.\n' +
            '   • Custo Corrente (data do balanço): Ativo = contraprestação equivalente (+) custos de transação;\n' +
            '     Passivo = contraprestação equivalente (−) custos de transação.',
        },
        pontosChave: [
          'Ativo: potencial de produzir benefícios econômicos NÃO precisa ser certo ou provável — basta ser potencial.',
          'Passivo: obrigação sempre devida a outra parte, mas NÃO é necessário conhecer a identidade da parte credora.',
          'Custos de Transação (Custo Histórico e Custo Corrente): SOMAM (+) no Ativo e SUBTRAEM (−) no Passivo.',
          'Reconhecimento exige atender à definição de elemento + informação útil + representação fidedigna + custo-benefício.',
        ],
      },
    ],
  },
  {
    id: 'top-bp-dre-dmpl',
    subjectId: 'contabilidade-geral',
    ordem: 2,
    titulo: 'Balanço Patrimonial, DRE, DRA, DLPA, DMPL e Natureza das Contas',
    normaReferencia: 'Lei nº 6.404/76 · NBC TG 26 (R5)',
    tempoLeituraMin: 15,
    resumo:
      'Estrutura das demonstrações obrigatórias, ordem de liquidez, classificação circulante vs. não circulante, componentes do Patrimônio Líquido, reservas de capital e de lucros, DLPA, DMPL, comparativo da DRE (Lei 6.404/76 vs. CPC 26) e mecanismos das partidas dobradas.',
    mapasMentais: [
      {
        id: 'mm-1-lancamentos',
        titulo: 'Mapa Mental 1 — Lançamentos Contábeis (Partes I e II)',
        norma: 'Lei nº 6.404/76 · Partidas Dobradas',
        url: '/assets/aistudio/1_-_Mapa_Mental_-_Lancamentos_Contabeis_f1dab23b.pdf',
        origem: 'CFC de A a Z (10 páginas)',
      },
      {
        id: 'mm-2-demo-obrigatorias',
        titulo: 'Mapa Mental 2 — Demonstrações Contábeis Obrigatórias (BP — Parte 01)',
        norma: 'Lei nº 6.404/76 · NBC TG 26 (CPC 26)',
        url: '/assets/aistudio/2_-_Mapa_Mental_-_Balanco_Patrimonial_-_Parte_01_09baf355.pdf',
        origem: 'CFC de A a Z (3 páginas)',
      },
      {
        id: 'mm-3-estrutura-bp',
        titulo: 'Mapa Mental 3 — Estrutura Completa do Balanço Patrimonial (Parte 02)',
        norma: 'Lei nº 6.404/76 · NBC TG 26 (CPC 26)',
        url: '/assets/aistudio/3_-_Mapa_Mental_-_Balanco_Patrimonial_-_Parte_02_2f31ed0d.pdf',
        origem: 'CFC de A a Z (5 páginas)',
      },
      {
        id: 'mm-7-dre',
        titulo: 'Mapa Mental 7 — DRE (Demonstração do Resultado do Exercício)',
        norma: 'Lei nº 6.404/76 · NBC TG 26 (CPC 26)',
        url: '/assets/aistudio/7-MapaMental-DRE_3b23e02d.pdf',
        origem: 'CFC de A a Z (5 páginas)',
      },
      {
        id: 'mm-8-dlpa',
        titulo: 'Mapa Mental 8 — DLPA (Demonstração dos Lucros ou Prejuízos Acumulados)',
        norma: 'Lei nº 6.404/76',
        url: '/assets/aistudio/8-MapaMental-DLPA_bb958113.pdf',
        origem: 'CFC de A a Z (4 páginas)',
      },
      {
        id: 'mm-9-dmpl',
        titulo: 'Mapa Mental 9 — DMPL (Demonstração das Mutações do Patrimônio Líquido)',
        norma: 'Lei nº 6.404/76 · NBC TG 26 (CPC 26)',
        url: '/assets/aistudio/9-MapaMental-DMPL_c6281932.pdf',
        origem: 'CFC de A a Z (3 páginas)',
      },
    ],
    secoes: [
      {
        id: 'bp-estrutura-classificacao',
        subtitulo: 'Demonstrações Obrigatórias, Classificação no Balanço e Lançamentos Contábeis',
        paragrafos: [
          'Demonstrações Contábeis Obrigatórias (Lei nº 6.404/76 × CPC 26): Balanço Patrimonial (BP) e DRE são obrigatórios por ambos; a DFC também é obrigatória por ambos, com a exceção de que a companhia fechada só fica obrigada quando tiver Patrimônio Líquido igual ou superior a R$ 2 milhões; a DLPA é obrigatória pela Lei nº 6.404/76 (podendo estar contida na DMPL); a DMPL e a DRA são obrigatórias pelo CPC 26 (não exigidas pela Lei nº 6.404/76); a DVA integra o conjunto previsto no CPC 26 e, pela Lei nº 6.404/76, é obrigatória apenas para companhias abertas (não obrigatória para fechadas); as Notas Explicativas integram o conjunto completo do CPC 26 e complementam as demonstrações. Atenção: a DOAR (Demonstração de Origens e Aplicações de Recursos) NÃO é mais obrigatória — foi substituída pela DFC.',
          'Conforme a Lei nº 6.404/76, no Balanço Patrimonial as contas do Ativo são dispostas em ordem decrescente de grau de liquidez. O Ativo Circulante reúne Disponibilidades (Caixa e Equivalentes), Direitos Realizáveis no Exercício Subsequente (Clientes, Duplicatas a Receber, ICMS a Recuperar) e Despesas Antecipadas (Prêmio de Seguros a Apropriar/a Vencer). No Ativo Não Circulante figuram: (1) Realizável a Longo Prazo — direitos acima de 12 meses e, mesmo que de curto prazo, vendas, adiantamentos ou empréstimos a coligadas, controladas, diretores ou acionistas que NÃO constituírem negócios usuais; (2) Investimentos — participações permanentes (MEP), outros investimentos permanentes e Propriedades para Investimento; (3) Imobilizado — bens corpóreos mantidos para produção/fornecimento, fins administrativos ou aluguel como meio por mais de um período (e Ativo Biológico avaliado a valor justo menos despesa de venda); e (4) Intangível — bens incorpóreos destinados à manutenção da companhia, inclusive fundo de comércio adquirido (goodwill), marcas e patentes. No Passivo separam-se Circulante (Duplicatas a Pagar, Impostos a Pagar, Salários a Pagar, Provisão para Contingências) e Não Circulante (Receita Diferida, Empréstimos a Pagar).',
          'Contas retificadoras acompanham o grupo da conta principal: se Clientes tem vencimento em 380 dias (Ativo Não Circulante), a respectiva PECLD também reduz o Ativo Não Circulante; já a perda estimada por desvalorização de estoques circulantes reduz o Ativo Circulante. No mecanismo das partidas dobradas: Ativo aumenta a Débito e diminui a Crédito; Passivo e PL aumentam a Crédito e diminuem a Débito; Despesas são Debitadas e Receitas são Creditadas. Contas de natureza DEVEDORA incluem Ativos, Despesas e retificadoras do Passivo/PL (como Ações em Tesouraria e Capital a Integralizar).',
          'Lançamentos essenciais recorrentes no CFC: (a) Adiantamento a Fornecedor é DIREITO (Ativo: D – Adiantamento a Fornecedor / C – Caixa; na entrega: D – Mercadorias / C – Adiantamento a Fornecedor), enquanto Adiantamento de Clientes é OBRIGAÇÃO (Passivo: D – Caixa / C – Adiantamento de Clientes; na entrega: D – Adiantamento de Clientes / C – Receita de Vendas e baixa do estoque D – CMV / C – Mercadorias); (b) Desconto Comercial (Incondicional) abate o preço no ato da negociação/nota, enquanto Desconto Financeiro (Condicional) ocorre no pagamento ou recebimento antecipado e gera Receita Financeira (Desconto Obtido) ou Despesa Financeira (Desconto Concedido); (c) Despesa Antecipada (ex.: seguro anual de R$ 12.000) ativa-se no AC e apropria-se mensalmente (1/12 por mês: D – Despesa Seguro / C – Despesa Antecipada); (d) Aluguel por competência gera D – Aluguéis Passivos / C – Aluguel a Pagar; (e) Provisão para IR (alíquota de 15% + adicional de 10% sobre o que exceder R$ 20.000/mês): D – Despesa com Provisão para IR / C – Provisão para IR (Passivo); (f) ICMS em compras (ex.: 15% sobre R$ 10.000): D – Mercadorias 8.500, D – ICMS a Recuperar (AC) 1.500 / C – Caixa 10.000, compensando-se depois ICMS a Recolher com ICMS a Recuperar e recolhendo-se apenas o saldo.',
          'Formação e integralização do Capital Social (Lei nº 6.404/76, arts. 7º e 8º): o capital pode ser formado em dinheiro ou em qualquer espécie de bens suscetíveis de avaliação em dinheiro (art. 7º), sendo a avaliação dos bens realizada por 3 peritos ou por empresa especializada, nomeados em assembleia-geral dos subscritores (art. 8º). Caso um sócio integralize um bem com dívida assumida pela empresa (ex.: veículo avaliado em R$ 30.000 com financiamento de R$ 5.000 transferido à entidade), aplica-se o princípio da entidade: debita-se Veículos (Ativo) por R$ 30.000, credita-se Capital Social a Integralizar (PL) pelo líquido de R$ 25.000 e credita-se Financiamentos a Pagar (Passivo) por R$ 5.000.',
        ],
        formulaOuExemplo: {
          titulo: 'Lançamentos-Chave do Dia a Dia e Apuração de ICMS',
          conteudo:
            'MECANISMO D/C:  Ativo (+D / −C) | Passivo (+C / −D) | PL (+C / −D) | Receita (+C) | Despesa (+D)\n\n' +
            '• Desconto Financeiro Obtido (dívida R$ 20k, desconto R$ 5k):\n' +
            '  D – Fornecedores 20.000  /  C – Caixa 15.000  /  C – Desconto Obtido (Receita) 5.000\n' +
            '• Desconto Financeiro Concedido (cliente R$ 50k, desconto 10%):\n' +
            '  D – Caixa 45.000  /  D – Despesas Financeiras 5.000  /  C – Clientes 50.000\n' +
            '• Compra de Mercadorias com ICMS 15% (R$ 10.000) e Compensação (ICMS a Recolher R$ 10.000):\n' +
            '  Compra:      D – Mercadorias 8.500  /  D – ICMS a Recuperar 1.500  /  C – Caixa 10.000\n' +
            '  Compensação: D – ICMS a Recolher 1.500  /  C – ICMS a Recuperar 1.500\n' +
            '  Pagamento:   D – ICMS a Recolher 8.500  /  C – Caixa 8.500\n' +
            '• Integralização com Bem Financiado (Veículo R$ 30.000 − Dívida assumida R$ 5.000):\n' +
            '  D – Veículos (ANC) 30.000  /  C – Capital a Integralizar (PL) 25.000  /  C – Financiamentos a Pagar (P) 5.000',
        },
        pontosChave: [
          'Lei 6.404/76 vs. CPC 26: DOAR não é mais obrigatória; Cia Fechada só precisa de DFC se PL ≥ R$ 2 milhões; DMPL e DRA são exigidas pelo CPC 26; DVA é obrigatória na Lei apenas para Cia Aberta.',
          'RLP (ANC): inclui vendas, adiantamentos ou empréstimos a coligadas, controladas, diretores ou acionistas quando NÃO forem negócios usuais, independentemente do prazo.',
          'Desconto Comercial (incondicional) abate na nota; Desconto Financeiro (condicional) ocorre na liquidação antecipada e vai para Receita/Despesa Financeira.',
          'Arts. 7º e 8º da Lei 6.404/76: integralização em bens exige avaliação por 3 peritos ou empresa especializada nomeados em assembleia-geral.',
          'IRPJ no lançamento de provisão: 15% + adicional de 10% sobre a parcela do lucro real que exceder R$ 20.000/mês.',
        ],
      },
      {
        id: 'pl-reservas-dmpl',
        subtitulo: 'Patrimônio Líquido (C R A R A P), Reservas, DLPA e DMPL',
        paragrafos: [
          'Pela Lei nº 6.404/76, o Patrimônio Líquido é memorizado pelo mnemônico C R A R A P: (C) Capital Social (Subscrito = compromisso jurídico; a Integralizar = parcela ainda não entregue; Realizado = efetivamente integralizado), (R) Reservas de Capital, (A) Ações em Tesouraria (ações compradas pela própria companhia e retiradas de circulação — conta retificadora devedora), (R) Reservas de Lucros, (A) Ajustes de Avaliação Patrimonial e (P) Prejuízos Acumulados (conta temporária). Dividendos Obrigatórios a Pagar e Debêntures pertencem ao Passivo.',
          'Atenção máxima às Reservas de Capital e ao Ajuste de Avaliação Patrimonial: integram as Reservas de Capital o Ágio na Emissão de Ações, a Alienação de Partes Beneficiárias e a Alienação de Bônus de Subscrição. NÃO são mais contabilizados como Reserva de Capital: (1) Doações e Subvenções/Subscrição para Investimento e (2) Prêmios na Emissão de Debêntures. Já o Ajuste de Avaliação Patrimonial (AAP) registra as contrapartidas de aumentos ou diminuições de valor atribuídos a elementos do ativo e do passivo em decorrência de sua avaliação a valor justo, enquanto não computadas no resultado do exercício em obediência ao regime de competência. Importante: a Reserva de Reavaliação NÃO existe mais na legislação brasileira.',
          'A DLPA (Demonstração dos Lucros ou Prejuízos Acumulados) evidencia a destinação do resultado e os Dividendos por ação. Nas S.A., a conta Lucros Acumulados NÃO pode mais encerrar o exercício com saldo positivo — atua como conta transitória até a destinação integral do lucro (ex.: D – Lucros Acumulados / C – Dividendos a Pagar) —, enquanto Prejuízos Acumulados PODE subsistir no final do período. Caso haja prejuízo, a ordem obrigatória de absorção é: (1) Lucros acumulados → (2) Reservas de lucros → (3) Reserva legal → (4) Reservas de capital.',
          'As 8 Reservas de Lucros evidenciadas nas transferências da DLPA são: (a) Reserva Legal (obrigatória por lei), (b) Reserva Estatutária, (c) Reservas para Contingências, (d) Reserva de Retenção de Lucros, (e) Reserva de Lucros a Realizar, (f) Reserva de Incentivos Fiscais, (g) Reserva Especial de Dividendo Obrigatório não Distribuído e (h) Reserva Específica de Prêmio na Emissão de Debêntures.',
          'A DMPL (Demonstração das Mutações do Patrimônio Líquido) evidencia a variação de TODAS as contas do Patrimônio Líquido e engloba a DLPA. Seu passo a passo de elaboração consiste em: (1) iniciar pelos saldos iniciais de cada conta do PL; (2) incluir os aumentos de capital (com reservas e com integralização de capital); (3) incluir o lucro do exercício (em Lucros Acumulados), incluir Outros Resultados Abrangentes (ex.: ajustes de instrumentos financeiros e ajustes de conversão do período) e excluir os dividendos (transferidos ao Passivo Circulante, reduzindo o PL); e (4) verificar se saldo inicial mais movimentações (entradas e saídas) bate exatamente com o saldo final do PL.',
          'Na estrutura em colunas da DMPL constam: Capital Social Integralizado, Reservas de Capital / Opções Outorgadas / Ações em Tesouraria, Reservas de Lucros, Lucros ou Prejuízos Acumulados, Outros Resultados Abrangentes, PL dos Sócios da Controladora, Patrimônio dos Não Controladores e PL Consolidado. Nas linhas destacam-se: Saldo Inicial, Aumento de capital, Dividendos (Transação de capital com os sócios), Lucro Líquido do Período, Outros Resultados Abrangentes (formando o Resultado Abrangente Total), Constituição e Realização de Reservas e Saldos Finais.',
        ],
        formulaOuExemplo: {
          titulo: 'Mnemônico C R A R A P, Estrutura da DLPA, Absorção de Prejuízo e Capital Realizado',
          conteudo:
            'PATRIMÔNIO LÍQUIDO — MNEMÔNICO "C R A R A P":\n' +
            '  C = Capital Social (Subscrito − a Integralizar = Realizado)\n' +
            '  R = Reservas de Capital (Ágio na emissão de ações, Alienação de partes beneficiárias e bônus de subscrição)\n' +
            '      ⚠ NÃO são mais Reserva de Capital: Doações/Subvenções p/ Investimento e Prêmios na Emissão de Debêntures!\n' +
            '  A = Ações em Tesouraria (retificadora do PL)\n' +
            '  R = Reservas de Lucros (Legal, Estatutária, Contingências, Retenção, Lucros a Realizar, Incentivos Fiscais, Especial Div. Obrig.)\n' +
            '  A = Ajuste de Avaliação Patrimonial (⚠ Reserva de Reavaliação NÃO existe mais!)\n' +
            '  P = Prejuízos Acumulados\n\n' +
            'ESTRUTURA DA DLPA (evidencia Dividendos por ação):\n' +
            '  1. Saldo do início do exercício (só se for prejuízo acumulado)\n' +
            '  2. (+/−) Ajustes de exercícios anteriores\n' +
            '  3. (+) Reversão de reservas de lucros do período\n' +
            '  4. (+) Lucro líquido do exercício\n' +
            '  5. (−) Transferência para reservas de lucros\n' +
            '  6. (−) Dividendos propostos   |   7. (−) Lucros incorporados ao capital   |   8. (−) Dividendos intermediários\n' +
            '  9. (=) Saldo no fim do período\n\n' +
            'ORDEM DE ABSORÇÃO DO PREJUÍZO: 1º Lucros Acumulados → 2º Reservas de Lucros → 3º Reserva Legal → 4º Reservas de Capital',
        },
        pontosChave: [
          'PL (C R A R A P): Capital Social, Reservas de Capital, Ações em Tesouraria, Reservas de Lucros, Ajuste de Avaliação Patrimonial e Prejuízos Acumulados.',
          'Pegadinha clássica: Doações/Subvenções para Investimento e Prêmios na Emissão de Debêntures NÃO são mais Reserva de Capital; Reserva de Reavaliação NÃO existe mais.',
          'DLPA: Lucros Acumulados é conta transitória (não pode ficar saldo positivo ao fim do exercício); Prejuízos Acumulados pode subsistir.',
          'Absorção obrigatória do prejuízo: Lucros Acumulados → Reservas de Lucros → Reserva Legal → Reservas de Capital.',
          'DMPL evidencia a mutação de TODAS as contas do PL (e engloba a DLPA), separando Transações de capital com sócios e Resultado Abrangente Total.',
        ],
      },
      {
        id: 'dre-dra-segmentos',
        subtitulo: 'DRE (Lei 6.404/76 vs. CPC 26), Resultado Abrangente (DRA) e Segmentos (CPC 22)',
        paragrafos: [
          'Na DRE, Receita Líquida menos Custo das Mercadorias Vendidas (CMV) resulta no Lucro Bruto. A NBC TG 26 exige rubricas mínimas na DRE como receitas, custos de financiamento, parcela do resultado de investidas pelo MEP e ganhos/perdas no desreconhecimento de ativos financeiros ao custo amortizado — mas a distribuição do resultado (dividendos/reservas) não integra a DRE, e sim a DMPL.',
          'Três diferenças fundamentais entre a estrutura da DRE pela Lei nº 6.404/76 e pelo CPC 26 (NBC TG 26): (1) Receita Bruta × Receita Líquida — a Lei 6.404/76 inicia pela Receita Bruta e evidencia as Deduções das Vendas até chegar à Receita Líquida, enquanto o CPC 26 já inicia diretamente pela Receita Líquida; (2) Separação do Resultado Financeiro — o CPC 26 cria o subtotal "Resultado antes Receitas e Despesas Financeiras" para evidenciar melhor o resultado das operações, separando-o das receitas e despesas financeiras; e (3) Operações Descontinuadas — o CPC 26 destaca separadamente o Resultado Líquido das Operações Descontinuadas (divisões, produtos ou atividades abandonadas que não existirão no futuro) após o Resultado das Operações Continuadas.',
          'Na estrutura da Lei nº 6.404/76, após a Provisão para IR deduzem-se as Participações na ordem legal (mnemônico DEAPF): Debêntures, Empregados, Administradores, Partes Beneficiárias e Fundos de Pensão, apurando-se em seguida o Lucro ou Prejuízo Líquido do Exercício e o Lucro ou Prejuízo por Ação.',
          'Resultado Abrangente é a mutação que ocorre no Patrimônio Líquido durante um período resultante de transações e eventos que não sejam derivados de transações com os sócios na qualidade de proprietários (Resultado Líquido + Outros Resultados Abrangentes).',
          'Segundo o CPC 22 (Informações por Segmento), dois ou mais segmentos operacionais podem ser agregados se tiverem características econômicas semelhantes (natureza de produtos/processos, categoria de clientes, canais de distribuição e ambiente regulatório), não se exigindo resultados absolutos iguais.',
        ],
        formulaOuExemplo: {
          titulo: 'Comparativo da DRE: Lei nº 6.404/76 × CPC 26 (NBC TG 26)',
          conteudo:
            'LEI Nº 6.404/76                                | CPC 26 (NBC TG 26)\n' +
            '-----------------------------------------------|-----------------------------------------------\n' +
            'Receita Bruta                                  | Receitas (já inicia pela Receita Líquida)\n' +
            '(−) Deduções das Vendas                        | (−) CMV\n' +
            '(=) Receita Líquida                            | (=) Lucro Bruto\n' +
            '(−) CMV                                        | (−) Despesas (Vendas, G&A, Outras Operacionais,\n' +
            '(=) Lucro Bruto                                |     Resultado de Equivalência Patrimonial)\n' +
            '(−) Despesas (Vendas, G&A, Outras Operacionais,| (=) Resultado antes Receitas e Desp. Financeiras\n' +
            '    Financeiras deduzidas as receitas)         | (+/−) Despesas e Receitas Financeiras\n' +
            '(=) Lucro ou Prejuízo Operacional              | (=) Resultado antes Tributos sobre o Lucro\n' +
            '(+/−) Outras Receitas e Outras Despesas        | (−) Despesas Tributos sobre o Lucro\n' +
            '(=) Resultado antes IR                         | (=) Resultado das Operações Continuadas\n' +
            '(−) Provisão IR                                | (+/−) Resultado Líq. Operações Descontinuadas\n' +
            '(−) Participações (DEAPF: Debêntures, Empreg., | (=) Resultado Líquido do Período\n' +
            '    Adm., Partes Beneficiárias, Fundos Pensão) |\n' +
            '(=) Lucro/Prejuízo Líquido · Lucro por Ação    |',
        },
        pontosChave: [
          '3 diferenças Lei 6.404/76 vs. CPC 26: (1) Receita Bruta vs. Líquida; (2) Subtotal antes do Resultado Financeiro; (3) Operações Descontinuadas separadas.',
          'Ordem das Participações na Lei 6.404/76 (DEAPF): Debêntures → Empregados → Administradores → Partes Beneficiárias → Fundos de Pensão.',
          'DRA = Resultado Líquido + ORA (mutação no Patrimônio Líquido fora transações com sócios).',
          'Lançamento de pagamento com juros: D – Duplicatas a Pagar, D – Despesas com Juros, C – Bancos.',
        ],
      },
    ],
  },
  {
    id: 'top-estoques-receitas-folha',
    subjectId: 'contabilidade-geral',
    ordem: 3,
    titulo: 'Estoques, Operações Financeiras, Receitas e Folha de Pagamento',
    normaReferencia: 'NBC TG 16 (R2) · NBC TG 47 · Operações Financeiras · Regime de Competência',
    tempoLeituraMin: 13,
    resumo:
      'Custo de aquisição de estoques (PEPS, UEPS proibido, Custo Médio, VRL), reconhecimento de receitas na entrega/tradição (CPC 47), operações financeiras (Duplicatas Descontadas no Passivo, Encargos Financeiros, JCP, PECLD e Cheques) e apropriação da folha de pagamento com retenções e salário-família/maternidade.',
    mapasMentais: [
      {
        id: 'mm-5-estoques',
        titulo: 'Mapa Mental 5 — Operações com Mercadorias: Estoques',
        norma: 'NBC TG 16 (CPC 16)',
        url: '/assets/aistudio/5-MapaMental-Estoques_8427dad6.pdf',
        origem: 'CFC de A a Z (5 páginas)',
      },
      {
        id: 'mm-6-operacoes-financeiras',
        titulo: 'Mapa Mental 6 — Operações Financeiras',
        norma: 'Operações Financeiras · Competência · Folha · PECLD',
        url: '/assets/aistudio/6-_Mapa_Mental_-_Operacoes_Financeiras_57d92449.pdf',
        origem: 'CFC de A a Z (4 páginas)',
      },
    ],
    secoes: [
      {
        id: 'estoques-custo-vrl',
        subtitulo: 'Custo Inicial dos Estoques, Perdas, Armazenagem, Fretes e Regra do Menor entre Custo e VRL',
        paragrafos: [
          'Conforme a NBC TG 16 (CPC 16), os estoques devem ser mensurados pelo valor de CUSTO ou pelo VALOR REALIZÁVEL LÍQUIDO (VRL), dos dois o MENOR, e reconhecidos pelo VALOR À VISTA. O VRL equivale ao preço de venda estimado deduzido dos custos estimados para conclusão e dos gastos estimados necessários para concretizar a venda. Se o custo unitário é R$ 20 e o VRL é R$ 15, o estoque deve ser ajustado para R$ 15 por unidade.',
          'O custo do estoque abrange todos os custos de aquisição e de transformação, além de outros custos incorridos para trazer os estoques à sua condição e localização atuais. INCLUI NO CUSTO: preço de compra, impostos de importação, tributos NÃO recuperáveis (cumulativos), frete sobre compras, seguro, manuseio e outros custos diretamente atribuíveis. NÃO INCLUI NO CUSTO: tributos recuperáveis (não cumulativos, como ICMS, PIS e COFINS recuperáveis, registrados como tributos a recuperar no Ativo Circulante), descontos comerciais/abatimentos e frete por conta do vendedor.',
          'Classificações que derrubam candidatos na prova: (1) Perdas NORMAIS integram o Custo da Produção, enquanto Perdas ANORMAIS/EXCEPCIONAIS vão diretamente para Despesa na DRE; (2) Armazenagem de MATÉRIA-PRIMA (necessária ao processo produtivo) integra o Custo, enquanto armazenagem de MERCADORIA/PRODUTO ACABADO é Despesa; (3) Frete sobre COMPRAS integra o Custo do estoque, enquanto Frete sobre VENDAS é Despesa Operacional (e NÃO afeta o Lucro Bruto!).',
          'Nos critérios de controle de estoque (em cenário de preços crescentes): o PEPS gera CMV menor (pois baixa primeiro as unidades mais antigas e baratas, deixando o estoque final pelos custos mais recentes); o UEPS geraria CMV maior, mas NÃO É ACEITO pela legislação fiscal brasileira nem pelo CPC 16; e o Custo Médio Ponderado Móvel produz CMV intermediário, recalculado a cada nova compra sem se alterar nas vendas.',
        ],
        formulaOuExemplo: {
          titulo: 'CMV, Composição do Custo e Comparativo PEPS × Custo Médio × UEPS',
          conteudo:
            'CMV = Estoque Inicial + Compras Líquidas − Estoque Final\n' +
            'Custo do Estoque = Preço à Vista − Descontos Comerciais − Tributos Recuperáveis + Tributos Não Recuperáveis + Frete/Seguro/Manuseio (comprador)\n\n' +
            'CUSTO vs. DESPESA NA NBC TG 16:\n' +
            '  • Perdas:      Normais = Custo da Produção    |  Anormais/Excepcionais = Despesa na DRE\n' +
            '  • Armazenagem: Matéria-prima = Custo          |  Mercadoria / Prod. Acabado = Despesa\n' +
            '  • Fretes:      Sobre Compras = Custo (Estoque)|  Sobre Vendas = Despesa Operacional (NÃO afeta Lucro Bruto)\n\n' +
            'CONTROLE DE ESTOQUES (preços crescentes):\n' +
            '  • PEPS (FIFO) → CMV menor (aceito)\n' +
            '  • Custo Médio Ponderado Móvel → CMV intermediário (aceito; (Saldo R$ + Compra R$) ÷ (Qtd Ant. + Qtd Comp.))\n' +
            '  • UEPS (LIFO) → CMV maior (PROIBIDO pelo CPC 16 e pela legislação fiscal)',
        },
        pontosChave: [
          'Mensuração: MENOR entre Custo e VRL; reconhecimento sempre pelo valor à vista.',
          'Perdas normais = Custo; anormais = Despesa. Armazenagem de matéria-prima = Custo; de produto acabado = Despesa.',
          'Frete sobre compras integra o Estoque; Frete sobre vendas é Despesa Operacional e NÃO altera o Lucro Bruto.',
          'UEPS não é aceito pelo CPC 16 nem pelo Fisco; em preços crescentes, PEPS gera CMV menor e Custo Médio gera CMV intermediário.',
        ],
      },
      {
        id: 'competencia-cpc47',
        subtitulo: 'Regime de Competência e Reconhecimento de Receitas (CPC 47)',
        paragrafos: [
          'Pelo Regime de Competência, receitas e despesas são reconhecidas no período em que ocorrem os fatos geradores, independentemente do recebimento ou pagamento em caixa. Na venda de mercadorias, a receita é reconhecida no momento da ENTREGA DA MERCADORIA (transferência da titularidade / tradição), independentemente da data do recebimento financeiro.',
          'Na NBC TG 47 (CPC 47), a receita é reconhecida quando (ou à medida que) a entidade satisfaz a obrigação de desempenho transferindo o controle do bem ou serviço ao cliente. Passagens aéreas vendidas em fevereiro para voo realizado em junho só geram receita em junho; pacotes semestrais de aulas sem aula em abril (6 meses efetivos de serviço) reconhecem 1/6 da receita por mês de aula efetiva.',
          'Da mesma forma, materiais adquiridos em agosto, consumidos em setembro e pagos em novembro são reconhecidos como despesa em setembro; serviços de divulgação executados metade em junho e metade em julho geram despesa em junho e julho, e gastos com médicos custeados 80% pela empresa e 20% pelos empregados geram despesa apenas pela parcela da empresa (80%).',
        ],
        pontosChave: [
          'Receita de venda de mercadorias é reconhecida na entrega (transferência de titularidade / tradição), independentemente do recebimento.',
          'CMV é reconhecido no momento da transferência de controle da mercadoria ao cliente, em contrapartida à baixa dos estoques.',
          'Adiantamento recebido antes da prestação do serviço é Passivo (Receita Diferida / Adiantamento de Clientes), não receita.',
        ],
      },
      {
        id: 'operacoes-financeiras-duplicatas-pecld',
        subtitulo: 'Operações Financeiras: Duplicatas Descontadas, Encargos, JCP, Cheques e PECLD',
        paragrafos: [
          'Duplicatas Descontadas: atenção à pegadinha clássica de prova! Antigamente era classificada como conta retificadora do Ativo, mas ATUALMENTE é uma conta do PASSIVO EXIGÍVEL (pois representa uma obrigação financeira junto ao banco caso o cliente não pague). Os encargos financeiros correspondentes atuam como conta retificadora de Duplicatas Descontadas no Passivo.',
          'Encargos Financeiros a Transcorrer: não engloba apenas juros, mas QUAISQUER despesas incorridas e diretamente relacionadas à captação de recursos (taxas, comissões, custos de transação). Esses encargos são apropriados ao longo do prazo pelo regime de competência, tendo como contrapartida DESPESA na DRE — EXCETO nos casos de ATIVOS QUALIFICÁVEIS (CPC 20), em que os custos de empréstimos são capitalizados no ativo.',
          'Juros sobre Capital Próprio (JCP) e PECLD: contabilmente, os Juros sobre Capital Próprio (JCP) têm o MESMO TRATAMENTO DOS DIVIDENDOS (destinação do lucro/PL, e não despesa operacional na contabilidade societária). Já a antiga "Provisão para Devedores Duvidosos (PDD)" passou a ser tecnicamente denominada Perdas Estimadas com Créditos de Liquidação Duvidosa (PECLD), classificada como conta RETIFICADORA do Ativo (reduz Clientes / Duplicatas a Receber).',
          'Tratamento de Cheques: quando a empresa RECEBE um cheque, ele entra na tesouraria e é debitado na conta CAIXA; quando a empresa PAGA com cheque, o valor é creditado na conta BANCOS CONTA MOVIMENTO.',
        ],
        formulaOuExemplo: {
          titulo: 'Resumo Prático — Operações Financeiras (Mapa Mental 6)',
          conteudo:
            '• Duplicatas Descontadas     → Conta do PASSIVO EXIGÍVEL (antes era retificadora do Ativo)\n' +
            '                               Encargos Financeiros a Transcorrer = retificadora de Duplicatas Descontadas\n' +
            '• Encargos Financeiros       → Juros + custos diretos de captação; apropriação por competência:\n' +
            '                               Contrapartida = DESPESA (exceto em ATIVOS QUALIFICÁVEIS)\n' +
            '• JCP                        → Mesmo tratamento contábil dos DIVIDENDOS\n' +
            '• PECLD (antiga PDD)         → Conta RETIFICADORA de Clientes / Duplicatas a Receber (Ativo)\n' +
            '• Cheques                    → Recebimento em cheque = CAIXA (tesouraria)\n' +
            '                               Pagamento em cheque   = BANCOS CONTA MOVIMENTO',
        },
        pontosChave: [
          'Duplicatas Descontadas hoje é PASSIVO EXIGÍVEL (não mais retificadora do Ativo).',
          'Encargos financeiros a transcorrer incluem juros e demais despesas diretas da captação; vão para despesa por competência, exceto em ativos qualificáveis.',
          'JCP possui o mesmo tratamento contábil dos dividendos; PECLD (antiga PDD) é conta retificadora de Clientes/Duplicatas a Receber.',
          'Cheque recebido → Caixa; Cheque pago → Bancos conta movimento.',
        ],
      },
      {
        id: 'folha-pagamento',
        subtitulo: 'Contabilização da Folha de Pagamento, Retenções e Salário-Família/Maternidade',
        paragrafos: [
          'Na apropriação mensal da folha de pagamento, salários e encargos que representam ônus do empregador (como salário bruto, FGTS e INSS patronal) são DESPESA da empresa, debitando-se Despesa com Salários pelo valor BRUTO na competência do mês trabalhado.',
          'Já o INSS DESCONTADO DOS FUNCIONÁRIOS (parte do empregado) e o IRRF retido NÃO são despesas da empresa: representam ônus do empregado que a empresa apenas desconta e repassa ao Estado, reduzindo o líquido de Salários a Pagar e originando obrigações no Passivo Circulante (INSS a Recolher e IRRF a Recolher).',
          'Salário-família e Salário-maternidade: são pagos pela empresa ao empregado, porém RESTITUÍDOS pelo Estado mediante compensação com o INSS devido. Por isso, NÃO geram despesa para a empresa — o lançamento é feito diretamente entre contas do Passivo Circulante: D – INSS a Recolher (PC) / C – Salários a Pagar (PC).',
        ],
        formulaOuExemplo: {
          titulo: 'Lançamentos Padrão da Folha e do Salário-Família / Salário-Maternidade',
          conteudo:
            '1) Apropriação da Folha (Salário Bruto R$ 100.000):\n' +
            '   D – Despesa com Salários (Resultado) ............. R$ 100.000,00\n' +
            '   C – Salários a Pagar (Passivo Circulante) ......... R$  85.000,00\n' +
            '   C – INSS a Recolher (Passivo Circulante) .......... R$  11.000,00  (ônus do empregado — NÃO é despesa!)\n' +
            '   C – IRRF a Recolher (Passivo Circulante) .......... R$   4.000,00\n\n' +
            '2) Salário-Família e Salário-Maternidade (pagos pela empresa e restituídos pelo Estado):\n' +
            '   D – INSS a Recolher (Passivo Circulante)\n' +
            '   C – Salários a Pagar (Passivo Circulante)',
        },
        pontosChave: [
          'INSS descontado dos funcionários NÃO é despesa da empresa (apenas retenção e repasse).',
          'Salário-família e salário-maternidade são restituídos pelo Estado: D – INSS a Recolher (PC) / C – Salários a Pagar (PC).',
        ],
      },
    ],
  },
  {
    id: 'top-imobilizado-intangivel-impairment',
    subjectId: 'contabilidade-geral',
    ordem: 4,
    titulo: 'Imobilizado, PPI, Intangível, Impairment, Valor Justo e ANCMV',
    normaReferencia: 'NBC TG 27 · NBC TG 28 · NBC TG 04 · NBC TG 01 · NBC TG 46 · NBC TG 31',
    tempoLeituraMin: 15,
    resumo:
      'Formação do custo inicial de imobilizados, revisões prospectivas de vida útil e valor residual, Propriedade para Investimento (CPC 28), ativos intangíveis de vida útil indefinida, teste de impairment, mensuração ao valor justo (CPC 46) e ativos mantidos para venda (CPC 31).',
    mapasMentais: [
      {
        id: 'mm-4-imobilizado',
        titulo: 'Mapa Mental 4 — Ativo Imobilizado',
        norma: 'NBC TG 27 (CPC 27)',
        url: '/assets/aistudio/4-MapaMental-Imobilizado_e976b163.pdf',
        origem: 'CFC de A a Z (5 páginas)',
      },
      {
        id: 'mm-21-ppi',
        titulo: 'Mapa Mental 21 — Propriedade para Investimento (PPI)',
        norma: 'NBC TG 28 (CPC 28)',
        url: '/assets/aistudio/21-MapaMental-PropriedadeparaInvestimento_521ff7d0.pdf',
        origem: 'CFC de A a Z (4 páginas)',
      },
      {
        id: 'mm-22-valor-justo',
        titulo: 'Mapa Mental 22 — Mensuração do Valor Justo',
        norma: 'NBC TG 46 (CPC 46)',
        url: '/assets/aistudio/22-MapaMental-ValorJUsto_85a78e15.pdf',
        origem: 'CFC de A a Z (4 páginas)',
      },
      {
        id: 'mm-19-ancmv',
        titulo: 'Mapa Mental 19 — ANC Mantido para Venda (ANCMV)',
        norma: 'NBC TG 31 (CPC 31)',
        url: '/assets/aistudio/19-MapaMental-ANCMV_d065617c.pdf',
        origem: 'CFC de A a Z (2 páginas)',
      },
      {
        id: 'mm-13-impairment',
        titulo: 'Mapa Mental 13 — Teste de Recuperabilidade (Impairment)',
        norma: 'NBC TG 01 (CPC 01)',
        url: '/assets/aistudio/13-MapaMental-TestedeRecuperabilidade_1f31e1d8.pdf',
        origem: 'CFC de A a Z (5 páginas)',
      },
      {
        id: 'mm-14-intangivel',
        titulo: 'Mapa Mental 14 — Ativo Intangível',
        norma: 'NBC TG 04 (CPC 04)',
        url: '/assets/aistudio/14_-_Mapa_Mental_-_Intangivel_0fe897ca.pdf',
        origem: 'CFC de A a Z (5 páginas)',
      },
    ],
    secoes: [
      {
        id: 'imobilizado-custo-depreciacao',
        subtitulo: 'Imobilizado (CPC 27): Custo Inicial, Depreciação, Métodos e Mudança de Estimativa',
        paragrafos: [
          'Ativo Imobilizado (NBC TG 27 / CPC 27) é o item tangível mantido para produção ou fornecimento de mercadorias/serviços, fins administrativos ou aluguel a outros (como meio), utilizado por mais de um período. É contabilizado inicialmente pelo CUSTO (valor à vista), e o reconhecimento de custos no valor contábil CESSA quando o item está no local e nas condições operacionais pretendidas pela administração.',
          'INCLUI NO CUSTO do Imobilizado: preço de aquisição + Imposto de Importação + tributos não recuperáveis; preparação do local; instalação e montagem; frete e manuseio (por conta do comprador); testes de funcionamento; honorários profissionais; custo estimado de desmontagem e remoção do item; e outros custos diretamente atribuíveis. NÃO INCLUI NO CUSTO (são despesa): descontos comerciais/abatimentos (inclusive desconto via Pix acordado na compra), abertura de nova instalação, frete por conta do vendedor, propagandas e atividades promocionais, treinamento de funcionários, transferência posterior para novo local, custos administrativos gerais e remoção/desmontagem de outras máquinas.',
          'Mensuração subsequente: Valor de Aquisição (−) Depreciação, Amortização ou Exaustão Acumulada (−) Perda por Recuperabilidade (=) Valor Contábil Líquido. Atenção à diferença entre Encargo de Depreciação — conta de DESPESA do período na DRE (zera todo ano) — e Depreciação Acumulada — conta RETIFICADORA do Ativo no Balanço (acumula todos os períodos). A depreciação inicia-se quando o ativo está PRONTO PARA USO (disponível), e NÃO apenas quando começa a operar. São três os principais métodos de depreciação: (1) Linha Reta (quotas constantes), (2) Soma dos Dígitos (também chamado Método de Cole ou Quotas Decrescentes) e (3) Unidades Produzidas.',
          'Revisão de Valor Residual e Vida Útil: devem ser revisados PELO MENOS AO FINAL DE CADA ANO, sendo eventuais alterações tratadas como MUDANÇA DE ESTIMATIVA CONTÁBIL (NBC TG 23) com efeito PROSPECTIVO. Regra de ouro cobrada em prova: se o Valor de Mercado for maior que o Valor Contábil, a depreciação continua NORMALMENTE; porém, se o Valor Residual for maior ou igual ao Valor Contábil, a depreciação é ZERO (cessa a depreciação). Lembrete de Ativo Qualificável (NBC TG 20): é o ativo que necessariamente demanda um período de tempo substancial para ficar pronto para seu uso ou venda pretendido.',
        ],
        formulaOuExemplo: {
          titulo: 'Valor Contábil Líquido, Revisão Prospectiva e Regras de Parada da Depreciação',
          conteudo:
            'Valor Contábil Líquido = Valor de Aquisição − Depreciação/Amortização/Exaustão Acumulada − Perda por Recuperabilidade\n' +
            'Depreciação Anual Inicial = (Custo − Valor Residual Inicial) ÷ Vida Útil Inicial\n' +
            'Nova Depreciação (revisão prospectiva) = (Valor Contábil na Revisão − Novo Valor Residual) ÷ Vida Útil Restante\n\n' +
            'ATENÇÃO ÀS PEGADINHAS DE DEPRECIAÇÃO (CPC 27):\n' +
            '  • Início: quando o ativo está PRONTO PARA USO (mesmo que ainda não tenha entrado em operação).\n' +
            '  • Encargo de Depreciação = Despesa do período (zera todo ano) | Depreciação Acumulada = Retificadora do Ativo.\n' +
            '  • Valor de Mercado > Valor Contábil  ⇒  DEPRECIAÇÃO NORMAL (continua depreciando!).\n' +
            '  • Valor Residual  ≥ Valor Contábil  ⇒  DEPRECIAÇÃO = ZERO (cessa enquanto VR ≥ VC!).',
        },
        pontosChave: [
          'Capitalização cessa assim que o ativo está no local e nas condições operacionais pretendidas (transferência posterior, treinamento, propaganda e desmontagem de outras máquinas são despesas).',
          '3 métodos de depreciação: Linha Reta, Soma dos Dígitos (Método de Cole / Quotas Decrescentes) e Unidades Produzidas.',
          'Valor Residual e Vida Útil são revisados pelo menos ao final de cada ano (mudança de estimativa → efeito prospectivo).',
          'Valor de Mercado > Valor Contábil: deprecia normalmente. Valor Residual ≥ Valor Contábil: depreciação = 0.',
          'Ativo Qualificável: demanda necessariamente período de tempo substancial para ficar pronto para uso ou venda pretendido.',
        ],
      },
      {
        id: 'ppi-cpc28',
        subtitulo: 'Propriedade para Investimento — PPI (NBC TG 28 / CPC 28)',
        paragrafos: [
          'Propriedade para Investimento (PPI) é a propriedade — terreno ou edifício, ou parte de edifício, ou ambos — mantida pelo proprietário ou pelo arrendatário para AUFERIR ALUGUEL ou para VALORIZAÇÃO DO CAPITAL, ou para ambos.',
          'NÃO é Propriedade para Investimento: (1) imóvel destinado ao uso na produção ou fornecimento de bens ou serviços ou para finalidades administrativas (classificado no Imobilizado — NBC TG 27); e (2) imóvel mantido para venda no curso ordinário do negócio (classificado em Estoques — NBC TG 16).',
          'Reconhecimento inicial: a PPI é reconhecida como ativo somente quando (a) for provável que os benefícios econômicos futuros associados fluirão para a entidade e (b) seu custo puder ser mensurado confiavelmente. A mensuração inicial é feita pelo CUSTO, INCLUINDO os custos de transação — sempre pelo valor à vista.',
          'Mensuração subsequente: a entidade escolhe entre o Método do Valor Justo ou o Método do Custo como política contábil, e essa escolha é VÁLIDA PARA TODAS as propriedades para investimento da entidade. No Método do Valor Justo a PPI NÃO deprecia; no Método do Custo a PPI deprecia normalmente.',
        ],
        pontosChave: [
          'Macete CPC 28: sempre será PPI quando a questão citar "auferir renda (aluguel)" ou "valorização de capital".',
          'Uso próprio/administrativo = Imobilizado; venda no curso normal = Estoque (NÃO são PPI).',
          'Reconhecimento inicial: custo + custos de transação (sempre valor à vista).',
          'Mensuração subsequente uniforme para todas as PPIs: Valor Justo (NÃO deprecia) ou Custo (deprecia).',
        ],
      },
      {
        id: 'intangivel-impairment',
        subtitulo: 'Ativo Intangível (CPC 04) e Teste de Recuperabilidade / Impairment (CPC 01)',
        paragrafos: [
          'Ativo Intangível (NBC TG 04 / CPC 04) é um ativo NÃO MONETÁRIO, IDENTIFICÁVEL e SEM SUBSTÂNCIA FÍSICA. Deve satisfazer três características obrigatórias: (1) ser IDENTIFICÁVEL — isto é, separável (pode ser vendido, licenciado, alugado ou trocado) ou decorrente de direito contratual/legal; (2) ser CONTROLÁVEL; e (3) gerar BENEFÍCIOS ECONÔMICOS FUTUROS (receita de venda, redução de custos ou outros). Caso não atenda a esses requisitos, o gasto é reconhecido como DESPESA — exceto em combinação de negócios, quando passa a compor o Goodwill (lembrete: Mais-Valia = Valor Justo − Valor Patrimonial; Goodwill = Valor Pago − Valor Justo).',
          'Reconhecimento e mensuração do Intangível: inicialmente é mensurado ao CUSTO, cessando a capitalização quando o ativo estiver nas condições operacionais pretendidas pela administração. Após o reconhecimento: Custo de Aquisição (−) Amortização Acumulada (−) Perda por Recuperabilidade. Intangíveis de vida útil DEFINIDA sofrem amortização; os de vida útil INDEFINIDA (como marcas) NÃO são amortizados, mas passam anualmente pelo teste de recuperabilidade. Gastos pré-operacionais, treinamento de pessoal e publicidade são sempre despesas.',
          'Ativo Intangível Gerado Internamente: na FASE DE PESQUISA, todo gasto é reconhecido como DESPESA quando incorrido. Na FASE DE DESENVOLVIMENTO, o gasto só pode ser ativado se a entidade demonstrar TODOS os 6 requisitos cumulativos: (a) viabilidade técnica para concluir e disponibilizar para uso; (b) intenção de concluir e usá-lo ou vendê-lo; (c) capacidade para usar ou vender; (d) geração de benefícios econômicos futuros; (e) disponibilidade de recursos técnicos, financeiros e outros adequados; e (f) capacidade de mensurar com segurança os gastos atribuídos.',
          'Teste de Recuperabilidade / Impairment (NBC TG 01 / CPC 01): tem por objetivo assegurar que o Valor Contábil (VC) não exceda o Valor Recuperável (VC ≤ VR). Passos: (1) apurar o VC na data da comparação; (2) determinar o VR = MAIOR valor entre o Valor Justo líquido de despesas de venda e o Valor em Uso; (3) comparar VC com VR. Se VC > VR, reconhece-se perda (D – Despesa com perda por recuperabilidade / C – Ajuste ou Perda estimada ao valor recuperável, conta retificadora do Imobilizado/Intangível); se VC < VR, NÃO faz nada. Quanto ao tratamento: em ativos normais a perda vai para Despesa na DRE; em ativos reavaliados, reverte-se primeiro a Reserva de Reavaliação e apenas o excedente vai para Despesa.',
          'Periodicidade, alcance e indicadores do Impairment: a entidade avalia ao fim de cada período de reporte se há indícios de perda (se não houver, dispensa-se o teste, ressalvados os casos anuais obrigatórios como intangível de vida útil indefinida). Aplica-se a Imobilizado e Intangível e NÃO SE APLICA a 9 itens: (1) Estoques; (2) Ativos de receitas de contratos; (3) Ativos fiscais diferidos; (4) Benefícios a empregados; (5) Instrumentos financeiros; (6) Propriedade para Investimento mensurada ao Valor Justo; (7) Ativos Biológicos; (8) Contratos de seguros; e (9) ANC mantidos para venda. Indicadores EXTERNOS de desvalorização: queda anormal do valor de mercado, mudanças tecnológicas, aumento das taxas de juros e VC do PL maior que o Valor de Mercado. Indicadores INTERNOS: obsolescência ou dano físico, mudanças na estrutura da sociedade e desempenho pior que o esperado.',
        ],
        formulaOuExemplo: {
          titulo: 'Regra de Ouro do Impairment (CPC 01) e Lançamento da Perda',
          conteudo:
            'Valor Recuperável (VR) = MAIOR entre (Valor Justo − Despesas de Venda) e (Valor em Uso)\n' +
            '• Se VC > VR  ⇒  PERDA = VC − VR\n' +
            '    D – Despesa com perda por recuperabilidade (DRE)\n' +
            '    C – Ajuste / Perda estimada ao valor recuperável (Retificadora de Imobilizado/Intangível)\n' +
            '• Se VC ≤ VR  ⇒  NÃO FAZ NADA (mantém-se o Valor Contábil)\n\n' +
            'Intangível (CPC 04): Valor Contábil = Custo de Aquisição − Amortização Acumulada − Perda por Recuperabilidade\n' +
            'Mais-Valia = Valor Justo − Valor Patrimonial   |   Goodwill = Valor Pago − Valor Justo',
        },
        pontosChave: [
          'CPC 04: 3 pilares do Intangível = Identificável (separável ou direito contratual/legal) + Controlável + Benefícios econômicos futuros.',
          'Intangível gerado internamente: Pesquisa = despesa; Desenvolvimento = ativa somente se cumprir TODOS os 6 requisitos.',
          'CPC 01 NÃO se aplica a 9 itens: Estoque, Receitas de contratos, Ativos fiscais diferidos, Benefícios a empregados, Instrumentos financeiros, PPI ao Valor Justo, Ativos Biológicos, Contratos de seguros e ANCMV.',
          'Indicadores Externos (queda anormal, tecnologia, juros, VC PL > VM) vs. Internos (obsolescência/dano físico, reestruturação, desempenho pior que o esperado).',
        ],
      },
      {
        id: 'valor-justo-cpc31',
        subtitulo: 'Valor Justo (CPC 46), ANCMV e Operações Descontinuadas (CPC 31)',
        paragrafos: [
          'A NBC TG 46 (CPC 46) tem por objetivo definir valor justo, estabelecer estrutura para sua mensuração e exigir divulgações sobre essa mensuração. Valor Justo é o preço que seria recebido pela venda de um ativo ou pago pela transferência de um passivo em uma TRANSAÇÃO NÃO FORÇADA entre participantes do mercado na DATA DA MENSURAÇÃO — trata-se de uma mensuração baseada no mercado (preço de saída). Os participantes do mercado são independentes, conhecedores, capazes e interessados em realizar a transação.',
          'Distinções importantes: o Valor Realizável Líquido (VRL) é específico da entidade/transação e não se confunde com o Valor Justo; já o Valor Recuperável (CPC 01) resulta da comparação entre Valor em Uso e Valor Justo líquido de despesas de venda. Atenção: custos de transação (como comissão de corretor de imóveis) NÃO são deduzidos do Valor Justo (ex.: imóvel avaliado a valor justo de mercado por R$ 1.120 tem valor justo de R$ 1.120, e não R$ 1.070).',
          'Mercado Principal vs. Mercado Mais Vantajoso: o Mercado Principal é o de maior volume e nível de atividade para o ativo ou passivo (nele o valor justo considera Preço − custo de transporte, sem deduzir custos de transação). Na ausência de mercado principal, usa-se o Mercado Mais Vantajoso, que maximiza o valor recebido pela venda do ativo ou minimiza o valor pago pela transferência do passivo — para identificar qual é o mercado mais vantajoso comparam-se Preço − custo de transação − custo de transporte, mas na mensuração do valor justo final o custo de transação não é deduzido.',
          'Técnicas de avaliação e dados (inputs): as informações dividem-se em Dados Observáveis (externos) e Dados Não Observáveis (premissas da própria empresa / internos). São três as técnicas de avaliação: (1) Abordagem de Mercado (preços das transações de mercado), (2) Abordagem de Custo (custo de substituição ou reposição atual) e (3) Abordagem de Receita (valor presente e modelos de precificação de opções).',
          'Pela NBC TG 31 (CPC 31), o Ativo Não Circulante Mantido para Venda (ANCMV) deve ser classificado SEPARADAMENTE NO ATIVO CIRCULANTE, pois sua venda ocorrerá em até 12 meses. Para essa classificação, exigem-se dois requisitos cumulativos: (1) o ativo deve estar disponível para venda imediata nas condições atuais e (2) a venda deve ser altamente provável.',
          'Enquanto classificados como mantidos para venda, esses ativos NÃO devem ser depreciados e são mensurados pelo MENOR valor entre o Valor Contábil e o Valor Justo menos as Despesas de Venda. Já a Operação Descontinuada é um componente da entidade baixado ou classificado como mantido para venda, cujos resultados são apresentados SEPARADAMENTE na DRE.',
        ],
        pontosChave: [
          'CPC 46: preço de saída em transação não forçada na data da mensuração; custos de transação (corretagem) não reduzem o Valor Justo.',
          'Mercado Principal = maior volume e nível de atividade (Preço − transporte). Mercado Mais Vantajoso = maximiza venda de ativo / minimiza transferência de passivo.',
          'Inputs do Valor Justo: Dados Observáveis (externos) vs. Dados Não Observáveis (internos / premissas da empresa).',
          '3 técnicas de avaliação (CPC 46): Abordagem de Mercado, Abordagem de Custo (reposição atual) e Abordagem de Receita (valor presente / opções).',
          'ANCMV (CPC 31): separado no Ativo Circulante (até 12 meses), disponível para venda imediata + altamente provável; mensurado pelo MENOR entre VC e (VJ − despesas de venda), SEM depreciação.',
          'Operações Descontinuadas: componente baixado ou mantido para venda, com resultado destacado separadamente na DRE.',
        ],
      },
    ],
  },
  {
    id: 'top-provisoes-eventos-cambio-if',
    subjectId: 'contabilidade-geral',
    ordem: 5,
    titulo: 'Provisões, Eventos Subsequentes, Câmbio, Instrumentos Financeiros e Arrendamentos',
    normaReferencia: 'NBC TG 25 · NBC TG 24 · NBC TG 02 · NBC TG 48 · NBC TG 06',
    tempoLeituraMin: 16,
    resumo:
      'Critérios de reconhecimento e divulgação de provisões e contingências (CPC 25), eventos subsequentes com e sem ajuste (CPC 24), taxa de câmbio e conversão de transações/operações em moeda estrangeira (CPC 02), mensuração de ativos financeiros (CPC 48) e contabilização de arrendamentos (CPC 06).',
    mapasMentais: [
      {
        id: 'mm-16-cpc25',
        titulo: 'Mapa Mental 16 — Provisões, Passivos e Ativos Contingentes',
        norma: 'NBC TG 25 (CPC 25)',
        url: '/assets/aistudio/16-MapaMental-CPC25_2daf55aa.pdf',
        origem: 'CFC de A a Z (4 páginas)',
      },
      {
        id: 'mm-17-taxa-cambio',
        titulo: 'Mapa Mental 17 — Taxa de Câmbio (Moeda Estrangeira)',
        norma: 'NBC TG 02 (CPC 02)',
        url: '/assets/aistudio/17_-_Mapa_Mental_-_Taxa_de_Cambio_4a269e14.pdf',
        origem: 'CFC de A a Z (4 páginas)',
      },
      {
        id: 'mm-15-arrendamento',
        titulo: 'Mapa Mental 15 — Arrendamento Mercantil',
        norma: 'NBC TG 06 (CPC 06)',
        url: '/assets/aistudio/15-MapaMental-Arrendamento_d339dfd8.pdf',
        origem: 'CFC de A a Z (10 páginas)',
      },
    ],
    secoes: [
      {
        id: 'provisoes-contingencias',
        subtitulo: 'Provisões, Passivos Contingentes e Ativos Contingentes (CPC 25)',
        paragrafos: [
          'Pela NBC TG 25 (CPC 25), Provisão é um PASSIVO DE PRAZO OU VALOR INCERTOS. Ela é reconhecida no balanço quando presentes três requisitos cumulativos: (1) obrigação presente decorrente de evento passado, (2) saída PROVÁVEL de recursos e (3) estimativa CONFIÁVEL do valor. Se a saída for provável mas NÃO houver estimativa confiável, não se reconhece provisão — divulga-se como passivo contingente em nota explicativa (NE).',
          'Saída de Recursos (Passivos): (1) PROVÁVEL → caracteriza Provisão e É CONTABILIZADO no Passivo (além de divulgado em NE); (2) POSSÍVEL → caracteriza Passivo Contingente, NÃO é contabilizado, mas É DIVULGADO em Notas Explicativas; (3) REMOTA → caracteriza Passivo Contingente, NÃO é contabilizado e NÃO é divulgado em Notas Explicativas.',
          'Ativo Contingente é um ativo possível que resulta de eventos passados e cuja existência será confirmada apenas pela ocorrência ou não de um ou mais eventos futuros incertos que NÃO estão totalmente sob controle da entidade. Regra de reconhecimento: (1) PRATICAMENTE CERTO → É CONTABILIZADO no Ativo (⚠ atenção: deixa de ser contingente — NÃO é ativo contingente!); (2) PROVÁVEL → NÃO é contabilizado, mas É DIVULGADO em Notas Explicativas; (3) REMOTO (ou possível) → NÃO é contabilizado e NÃO é divulgado em Notas Explicativas.',
        ],
        formulaOuExemplo: {
          titulo: 'Quadro Resumo — NBC TG 25 (R2) · Passivos vs. Ativos Contingentes',
          conteudo:
            'SAÍDA DE RECURSOS (PASSIVOS):\n' +
            '• Provável (+ estimativa confiável) → Provisão           → CONTABILIZA no Passivo + Divulga em NE\n' +
            '• Possível (ou provável s/ estimat.) → Passivo Conting.  → NÃO contabiliza · DIVULGA em NE\n' +
            '• Remota                             → Passivo Conting.  → NÃO contabiliza · NÃO divulga em NE\n\n' +
            'ENTRADA DE RECURSOS (ATIVOS CONTINGENTES):\n' +
            '• Praticamente certo → É CONTABILIZADO no Ativo (⚠ NÃO é contingente!)\n' +
            '• Provável           → NÃO é contabilizado · DIVULGADO em NE\n' +
            '• Possível / Remoto  → NÃO é contabilizado · NÃO é divulgado em NE',
        },
        pontosChave: [
          'Provisão = passivo de prazo ou valor incertos; saída PROVÁVEL com estimativa confiável contabiliza no Passivo.',
          'Passivo Contingente: Possível → só divulga em NE; Remota → não contabiliza nem divulga.',
          'Ativo Contingente NUNCA é contabilizado: quando a entrada é PRATICAMENTE CERTA, contabiliza-se como Ativo (e não é mais contingente); se PROVÁVEL, apenas divulga em NE; se REMOTO, nada faz.',
        ],
      },
      {
        id: 'eventos-subsequentes',
        subtitulo: 'Eventos Subsequentes ao Período Contábil (CPC 24)',
        paragrafos: [
          'Eventos subsequentes ocorrem entre a data do balanço (ex.: 31/12) e a data de AUTORIZAÇÃO para emissão das demonstrações contábeis (pelo Conselho de Administração ou órgão equivalente — e não a data em que o departamento contábil finaliza o rascunho).',
          'Eventos que originam AJUSTE: evidenciam condições que JÁ EXISTIAM na data do balanço (ex.: decisão judicial ou administrativa que confirma em março o valor definitivo de uma autuação fiscal já provisionada em dezembro — ajusta-se a provisão e o resultado).',
          'Eventos que NÃO originam ajuste: indicam condições surgidas APÓS a data do balanço (ex.: incêndio em plataforma de petróleo ocorrido após 31/12). Se forem materiais, devem ser apenas DIVULGADOS em notas explicativas.',
        ],
        pontosChave: [
          'Janela do evento subsequente vai até a data de autorização para emissão (Conselho/Diretoria).',
          'Decisão sobre processo já existente na data-base = ajusta; sinistro/incêndio após 31/12 = só nota explicativa.',
        ],
      },
      {
        id: 'cambio-instrumentos-financeiros',
        subtitulo: 'Taxa de Câmbio / Moeda Estrangeira (CPC 02) e Instrumentos Financeiros (CPC 48)',
        paragrafos: [
          'A NBC TG 02 (CPC 02) trata das duas formas pelas quais uma entidade realiza atividades em moeda estrangeira: (1) Transações em moeda estrangeira (ex.: importação, exportação e empréstimos em moeda estrangeira) e (2) Operações no exterior (ex.: filial, agência ou controlada no exterior).',
          'Os 6 conceitos essenciais da NBC TG 02: Taxa de câmbio é a relação de troca entre duas moedas; Moeda funcional é a moeda do ambiente econômico principal no qual a entidade opera; Moeda estrangeira é qualquer moeda diferente da moeda funcional; Moeda de apresentação é a moeda na qual as demonstrações contábeis são apresentadas; Taxa de câmbio à vista é a taxa da data em que ocorre a transação; e Taxa de fechamento é a taxa de câmbio à vista vigente ao término do exercício social.',
          'Reconhecimento inicial e mensuração subsequente (NBC TG 02): no RECONHECIMENTO INICIAL, toda transação em moeda estrangeira deve ser reconhecida pela MOEDA FUNCIONAL, aplicando-se a TAXA DE CÂMBIO À VISTA na DATA DA TRANSAÇÃO. Na MENSURAÇÃO SUBSEQUENTE (data do balanço): (1) Itens MONETÁRIOS (dinheiro ou direito/obrigação de receber ou pagar quantia fixa/determinável em dinheiro, como caixa, contas a receber, fornecedores e aplicações de renda fixa) são convertidos pela TAXA DE FECHAMENTO; (2) Itens NÃO MONETÁRIOS mensurados ao CUSTO HISTÓRICO (como Estoques, Imobilizado, Intangível e Adiantamentos para bens) permanecem convertidos pela TAXA DA DATA DA TRANSAÇÃO; e (3) Itens NÃO MONETÁRIOS mensurados ao VALOR JUSTO são convertidos pela TAXA DA DATA EM QUE O VALOR JUSTO FOI MENSURADO.',
          'Na NBC TG 48 (CPC 48), um ativo financeiro cujos fluxos contratuais sejam exclusivamente principal e juros (SPPI) é mensurado por: (1) Custo Amortizado, se mantido apenas para receber fluxos contratuais; (2) Valor Justo por Meio de Outros Resultados Abrangentes (VJORA), se o modelo de negócios visar tanto receber fluxos contratuais quanto vender o ativo; e (3) Valor Justo por Meio do Resultado (VJR), nos demais casos.',
        ],
        formulaOuExemplo: {
          titulo: 'Regras de Conversão e Conceitos — NBC TG 02 (CPC 02 · Mapa Mental 17)',
          conteudo:
            'RECONHECIMENTO INICIAL:\n' +
            '• Moeda funcional × Taxa de câmbio À VISTA na DATA DA TRANSAÇÃO\n\n' +
            'MENSURAÇÃO SUBSEQUENTE (BALANÇO):\n' +
            '• Itens MONETÁRIOS (dinheiro / a receber ou pagar em dinheiro) → TAXA DE FECHAMENTO\n' +
            '• Itens NÃO MONETÁRIOS ao CUSTO HISTÓRICO (estoque, imobilizado) → TAXA DA DATA DA TRANSAÇÃO\n' +
            '• Itens NÃO MONETÁRIOS ao VALOR JUSTO → TAXA DA DATA EM QUE O VALOR JUSTO FOI MENSURADO\n\n' +
            'CONCEITOS: Moeda Funcional (ambiente econômico principal) ≠ Moeda de Apresentação (das DCs) ≠ Moeda Estrangeira (≠ funcional)',
        },
        pontosChave: [
          'Reconhecimento inicial (CPC 02): moeda funcional pela taxa de câmbio à vista na data da transação.',
          'Subsequente: Monetários = Taxa de Fechamento; Não monetários ao custo histórico = Taxa da data da transação; Não monetários ao Valor Justo = Taxa da data de mensuração do Valor Justo.',
          'Moeda funcional = ambiente econômico principal; Moeda estrangeira = qualquer moeda diferente da funcional; Moeda de apresentação = moeda em que as DCs são apresentadas.',
          'CPC 48: modelo de negócio "receber fluxos + vender" + teste SPPI = mensuração a VJORA.',
        ],
      },
      {
        id: 'arrendamento-cpc06',
        subtitulo: 'Arrendamento Mercantil — Arrendatário e Arrendador (NBC TG 06 / CPC 06)',
        paragrafos: [
          'A NBC TG 06 (CPC 06) estabelece princípios para reconhecimento, mensuração, apresentação e divulgação de arrendamentos (inclusive operações que transfiram benefícios, riscos e controle de bens). Arrendamento é o contrato, ou parte do contrato, que transfere o DIREITO DE USAR UM ATIVO por um PERÍODO DE TEMPO em troca de CONTRAPRESTAÇÃO (pagamento). Para o prazo do arrendamento, considera-se o prazo que tiver a melhor estimativa.',
          'Mudança crucial no ARRENDATÁRIO: antes havia distinção entre arrendamento Financeiro (Ativos) e Operacional (Despesa), o que prejudicava a comparabilidade. Hoje, para o arrendatário NÃO existe essa distinção — todos os arrendamentos são contabilizados como ATIVO (direito de uso) e PASSIVO. Existem apenas duas ISENÇÕES FACULTATIVAS (em que o arrendatário pode optar por lançar direto como Despesa): (1) Curto prazo — até 12 meses e SEM opção de compra (escolha feita por classe de ativo); e (2) Pequeno valor — avaliado pelo valor do ativo NOVO (escolha feita para cada contrato). Assim, um veículo por 6 meses COM opção de compra ou um veículo novo DEVEM ir para o Ativo; já um veículo por 6 meses SEM opção de compra ou um computador simples de pequeno valor PODEM ir para Despesa.',
          'Reconhecimento inicial e mensuração subsequente no arrendatário: reconhece-se o Ativo (direito de uso) a VALOR PRESENTE (atenção: NÃO utiliza o valor justo!) e o Passivo pelo valor presente dos pagamentos, somando-se ao ativo os custos diretos iniciais e os custos a valor presente de desmontagem, remoção e restauração do local. Subsequentemente, o arrendamento gera duas despesas na DRE: Depreciação e Despesas Financeiras (juros sobre o passivo). Quanto ao prazo da depreciação: se o arrendatário VAI ADQUIRIR o ativo (transferência de propriedade ou opção de compra), deprecia pela VIDA ÚTIL; se NÃO vai adquirir, deprecia pelo MENOR entre a vida útil e o prazo do contrato.',
          'Contabilização no ARRENDADOR: diferentemente do arrendatário, no arrendador AINDA EXISTE a distinção entre Arrendamento Financeiro (transfere todos os riscos e controles do ativo subjacente) e Arrendamento Operacional (não transfere riscos e controles).',
        ],
        formulaOuExemplo: {
          titulo: 'Exemplo Prático Resolvido (CPC 06 — Arrendatário)',
          conteudo:
            'Contrato em 01/12/2016: 36 parcelas de R$ 16.067,50 + parcela adicional de R$ 50.000 na 24ª parcela;\n' +
            'taxa implícita 1,2% a.m.; Valor Presente (VP) = R$ 500.000; Valor Justo = R$ 550.000 (DESCONSIDERAR!);\n' +
            'vida útil = 7 anos (84 meses); valor residual = R$ 164.000; com aquisição do caminhão.\n\n' +
            'Despesas em 31/12/2016 (1 mês):\n' +
            '• Despesa Financeira = R$ 500.000 × 1,2%                 = R$  6.000,00\n' +
            '• Depreciação (vida útil, pois há aquisição) = (500.000 − 164.000) ÷ 84 = R$  4.000,00\n' +
            '• Total de Despesas na DRE em dez/2016                    = R$ 10.000,00',
        },
        pontosChave: [
          'Arrendatário: NÃO há mais distinção financeiro/operacional (tudo vira Ativo de Direito de Uso + Passivo).',
          'Isenções facultativas: Curto prazo (≤ 12 meses SEM opção de compra · por classe) e Pequeno valor (ativo NOVO · por contrato).',
          'Reconhecimento inicial a VALOR PRESENTE (jamais usar Valor Justo!) + custos diretos + desmontagem/remoção/restauração a VP.',
          'Depreciação: vai adquirir o bem ⇒ vida útil; NÃO vai adquirir ⇒ MENOR entre vida útil e prazo do contrato.',
          'Arrendador: MANTÉM a distinção entre arrendamento Financeiro (transfere riscos/controles) e Operacional.',
        ],
      },
    ],
  },
  {
    id: 'top-mep-consolidacao-goodwill',
    subjectId: 'contabilidade-geral',
    ordem: 6,
    titulo: 'Equivalência Patrimonial, Goodwill, Consolidação e Resultado por Ação',
    normaReferencia: 'NBC TG 18 · NBC TG 15 · NBC TG 36 · NBC TG 41',
    tempoLeituraMin: 12,
    resumo:
      'Apuração do MEP nas demonstrações individuais, cálculo do ágio por expectativa de rentabilidade futura (goodwill), eliminação de lucros não realizados, participação de não controladores e cálculo do LPA.',
    secoes: [
      {
        id: 'mep-cpc18',
        subtitulo: 'Método da Equivalência Patrimonial (NBC TG 18)',
        paragrafos: [
          'O Método da Equivalência Patrimonial (MEP) aplica-se aos investimentos em coligadas (influência significativa, presumida com ≥ 20% do capital votante), controladas e empreendimentos controlados em conjunto nas demonstrações individuais.',
          'Quando a investida apura lucro, a investidora reconhece sua parcela proporcional debitando Investimentos (Ativo Não Circulante) e creditando Receita de Equivalência Patrimonial (Resultado). Dividendos distribuídos pela investida reduzem a conta de Investimentos (D – Caixa ou Dividendos a Receber / C – Investimentos), sem gerar nova receita.',
        ],
        formulaOuExemplo: {
          titulo: 'Registro do Lucro pelo MEP (65% sobre lucro de R$ 200.000)',
          conteudo:
            'Parcela da Controladora = 65% × R$ 200.000 = R$ 130.000\n' +
            'D – Investimentos na Sociedade B (ANC) ............ R$ 130.000\n' +
            'C – Receita de Equivalência Patrimonial (DRE) ..... R$ 130.000',
        },
      },
      {
        id: 'goodwill-cpc15',
        subtitulo: 'Combinação de Negócios e Goodwill (NBC TG 15)',
        paragrafos: [
          'Na combinação de negócios (aquisição de controle), os ativos identificáveis adquiridos e os passivos assumidos são mensurados pelo seu VALOR JUSTO na data da aquisição, incluindo ativos intangíveis identificáveis não registrados anteriormente pela adquirida (como marcas).',
          'Força de trabalho reunida (empregados bem treinados) NÃO é um ativo intangível separável — seu valor permanece englobado no goodwill.',
          'O Goodwill (ágio por expectativa de rentabilidade futura) corresponde ao excesso do valor pago (contraprestação transferida) sobre o valor justo líquido dos ativos identificáveis e passivos assumidos da adquirida.',
        ],
        formulaOuExemplo: {
          titulo: 'Fórmula do Goodwill (Aquisição de 100%)',
          conteudo:
            'PL a Valor Justo = PL Contábil + Mais-Valia de Ativos (ex.: Terrenos) + Intangíveis Identificáveis (ex.: Marca)\n' +
            'Goodwill = Preço Pago − PL a Valor Justo',
        },
      },
      {
        id: 'consolidacao-lpa',
        subtitulo: 'Consolidação (CPC 36) e Resultado por Ação (CPC 41)',
        paragrafos: [
          'Na consolidação (NBC TG 36), controladora e controladas são apresentadas como uma única entidade econômica. Por isso, eliminam-se integralmente saldos, receitas, despesas e LUCROS NÃO REALIZADOS em operações intragrupo (venda de estoques ou terrenos entre empresas do grupo). Se 40% das mercadorias vendidas com lucro de R$ 150.000 permanecem em estoque na controlada, elimina-se R$ 60.000 de lucro não realizado; se um terreno de R$ 250.000 é vendido à controlada por R$ 280.000, permanece por R$ 280.000 no balanço individual da compradora e por R$ 250.000 no consolidado.',
          'A Participação dos Não Controladores (PNC) refere-se apenas às CONTROLADAS (não entra coligada nem investimento sem influência significativa) e é apresentada destacadamente no PATRIMÔNIO LÍQUIDO do balanço consolidado.',
          'No Resultado Básico por Ação (NBC TG 41 / CPC 41), divide-se o Lucro Líquido atribuível aos acionistas ordinários pela média ponderada pelo tempo das ações ordinárias em circulação no período (ações em tesouraria são subtraídas durante o período em que ficaram recompradas). Sem instrumentos potenciais diluidores (debêntures conversíveis, opções), o LPA Diluído é igual ao LPA Básico.',
        ],
        pontosChave: [
          'PNC = ∑ (% de terceiros × PL de cada CONTROLADA), apresentada no Patrimônio Líquido Consolidado.',
          'Lucro Não Realizado nos Estoques = Lucro da Venda Intragrupo × % que permaneceu em estoque.',
        ],
      },
    ],
  },
  {
    id: 'top-dfc-dva',
    subjectId: 'contabilidade-geral',
    ordem: 7,
    titulo: 'Fluxos de Caixa (DFC) e Valor Adicionado (DVA)',
    normaReferencia: 'NBC TG 03 (R3) · NBC TG 09 (R1)',
    tempoLeituraMin: 13,
    resumo:
      'Classificação dos fluxos operacionais (AO), de investimento (AI) e financiamento (AF) na DFC, 3 passos do método indireto, regra encorajada/alternativa para juros e dividendos (O FOI FOOI) e estrutura completa da DVA (Partes I e II).',
    mapasMentais: [
      {
        id: 'mm-11-dfc',
        titulo: 'Mapa Mental 11 — DFC (Demonstração do Fluxo de Caixa)',
        norma: 'NBC TG 03 (CPC 03)',
        url: '/assets/aistudio/11-MapaMental-DFC_e1dcd210.pdf',
        origem: 'CFC de A a Z (4 páginas)',
      },
      {
        id: 'mm-10-dva',
        titulo: 'Mapa Mental 10 — DVA (Demonstração do Valor Adicionado — Partes I e II)',
        norma: 'NBC TG 09 (CPC 09)',
        url: '/assets/aistudio/10-MapaMental-DVA_a7b3c63f.pdf',
        origem: 'CFC de A a Z (4 páginas)',
      },
    ],
    secoes: [
      {
        id: 'dfc-metodos',
        subtitulo: 'DFC: Atividades (AO/AI/AF), Método Indireto e Juros/Dividendos (CPC 03)',
        paragrafos: [
          'A DFC segrega movimentações de caixa em: Atividades Operacionais (AO — principais geradoras de receita), Atividades de Investimentos (AI — aquisição e venda de ativos de longo prazo: imobilizado, intangível e investimentos) e Atividades de Financiamento (AF — empréstimos obtidos, debêntures, emissão de capital e dividendos). Todos os desembolsos diretamente atribuíveis à aquisição e instalação de imobilizado (preço + frete + instalação) pagos à vista classificam-se integralmente como saída de caixa das Atividades de Investimento.',
          'No Método Indireto seguem-se 3 passos: (1) partir do Lucro Líquido do Exercício (L.L.ex); (2) ajustar as receitas e despesas sem efeito caixa — SOMA (+) despesas sem efeito caixa (depreciação, amortização, exaustão, perdas por impairment, perda com equivalência patrimonial e despesas de financiamento não pagas) e DIMINUI (−) receitas sem efeito caixa (receitas de equivalência patrimonial e receita financeira não recebida); e (3) ajustar as variações das contas patrimoniais.',
          'Quanto à classificação de Juros, Dividendos e JCP (mnemônico "O FOI FOOI" — CPC Encoraja × Alternativa): pagamento de Juros é encorajado em Operacional (O) e tem Financiamento (F) como alternativa; recebimento de Juros é encorajado em Operacional (O) e tem Investimento (I) como alternativa; pagamento de Dividendos/JCP é encorajado em Financiamento (F) e tem Operacional (O) como alternativa; recebimento de Dividendos/JCP é encorajado em Operacional (O) e tem Investimento (I) como alternativa.',
          'Pontos de atenção clássicos de prova na DFC: (a) Empréstimos — obtido (ex.: contratação de empréstimo bancário) é Financiamento, enquanto concedido (ex.: empréstimo feito a controlada) é Investimento; (b) Participações Societárias — de outras companhias é Investimento, enquanto ações emitidas e ações em tesouraria são Financiamento; (c) Imposto de Renda (IR) — classifica-se no Fluxo Operacional, exceto se puder ser identificado especificamente em outro fluxo; (d) Arrendamento Mercantil — pagamento de arrendamento de curto prazo (reconhecido como despesa) vai no Fluxo Operacional (já o pagamento do principal do passivo de arrendamento é Financiamento).',
        ],
        formulaOuExemplo: {
          titulo: 'DFC — 3 Passos do Método Indireto e Mnemônico "O FOI FOOI"',
          conteudo:
            'MÉTODO INDIRETO (3 PASSOS):\n' +
            '  1º Partir do Lucro Líquido do Exercício (L.L.ex)\n' +
            '  2º Ajustar itens sem efeito caixa:\n' +
            '     (+) SOMA Despesas: Depreciação, Amortização, Exaustão, Perda c/ MEP, Desp. financ. não pagas\n' +
            '     (−) DIMINUI Receitas: Receita de Equivalência Patrimonial, Receita financeira não recebida\n' +
            '  3º Ajustar as variações das Contas Patrimoniais\n\n' +
            'JUROS, DIVIDENDOS E JCP — "O FOI FOOI" (CPC Encoraja / Alternativa):\n' +
            '  • Juros Pagos              → Encorajado: O (Operacional)    | Alternativa: F (Financiamento)\n' +
            '  • Juros Recebidos          → Encorajado: O (Operacional)    | Alternativa: I (Investimento)\n' +
            '  • Dividendos / JCP Pagos   → Encorajado: F (Financiamento)  | Alternativa: O (Operacional)\n' +
            '  • Dividendos / JCP Receb.  → Encorajado: O (Operacional)    | Alternativa: I (Investimento)',
        },
        pontosChave: [
          'Empréstimo OBTIDO (bancário) = Financiamento; Empréstimo CONCEDIDO (ex.: a controlada) = Investimento.',
          'Participações em outras companhias = Investimento; Ações emitidas e Ações em tesouraria = Financiamento.',
          'IR = Fluxo Operacional (salvo identificação específica em outro fluxo); Arrendamento de curto prazo (despesa) = Fluxo Operacional.',
          'Compra de veículo à vista (−50k) e venda no mesmo ano à vista (+42k) = consumo líquido de R$ 8.000 em Investimentos.',
        ],
      },
      {
        id: 'dva-estrutura',
        subtitulo: 'DVA: Formação (Parte I) e Distribuição do Valor Adicionado (Parte II — NBC TG 09)',
        paragrafos: [
          'Na Parte I (Formação da Riqueza), parte-se da Receita de Vendas (ex.: Receita Bruta, ganho na venda de imobilizado deduzido o custo e constituição/reversão de PECLD), deduzem-se os Insumos adquiridos de terceiros (ex.: CMV, Serviços de 3º, energia) para obter o Valor Adicionado Bruto (V.A.B.); deduzem-se as Retenções (Depreciação, Exaustão e Amortização — e perdas por impairment) para apurar o Valor Adicionado Líquido (V.A.L.); e soma-se o Valor Adicionado Recebido em Transferência (Resultado de Equivalência Patrimonial, Receitas Financeiras e aluguéis recebidos quando fora da atividade-fim) para chegar ao Valor Adicionado Total a Distribuir.',
          'A constituição ou reversão de PECLD (perdas estimadas com créditos de liquidação duvidosa) entra no grupo 1 (Receitas / Riqueza criada pela própria entidade). Venda de imobilizado e prestação de serviços também ficam na Riqueza Criada pela Própria Entidade.',
          'Na Parte II (Distribuição do Valor Adicionado), o total distribuído deve igualar exatamente o Valor Adicionado Total a Distribuir e divide-se em 4 grupos obrigatórios: (1) Pessoal — Remuneração Direta, FGTS e Benefícios; (2) Impostos, taxas e contribuições — Federais, Estaduais e Municipais; (3) Remuneração de Capitais de Terceiros — Juros e Aluguéis; e (4) Remuneração de Capitais Próprios — Juros sobre Capital Próprio (JCP), Dividendos e Lucros retidos / Prejuízo do exercício (cujo somatório corresponde exatamente ao Resultado Líquido do Exercício apurado na DRE).',
        ],
        formulaOuExemplo: {
          titulo: 'DVA Completa: Parte I (Formação) e Parte II (Distribuição — 4 Grupos)',
          conteudo:
            'PARTE I — FORMAÇÃO DA RIQUEZA:\n' +
            '    Receita de Vendas (ex.: Receita Bruta, ganho de imobilizado deduzido o custo, PECLD)\n' +
            '(−) Insumos adquiridos de terceiros (ex.: CMV, Serviços de 3º)\n' +
            '(=) V.A.B. (Valor Adicionado Bruto)\n' +
            '(−) Retenções (Depreciação, Exaustão e Amortização)\n' +
            '(=) V.A.L. (Valor Adicionado Líquido)\n' +
            '(+) Valor Adicionado Recebido em Transferência (+/− MEP e Receitas Financeiras)\n' +
            '(=) VALOR ADICIONADO TOTAL A DISTRIBUIR\n\n' +
            'PARTE II — DISTRIBUIÇÃO DO VALOR ADICIONADO (4 GRUPOS):\n' +
            '  1. Pessoal: Remuneração Direta · FGTS · Benefícios\n' +
            '  2. Impostos, taxas e contribuições: Federais · Estaduais · Municipais\n' +
            '  3. Remuneração de Capitais de Terceiros: Juros · Aluguéis\n' +
            '  4. Remuneração de Capitais Próprios: JCP · Dividendos · Lucros retidos / Prejuízo (= L.L. DRE)',
        },
        pontosChave: [
          'Parte I: Receitas (−) Insumos = V.A.B. (−) Retenções (Deprec./Exaustão/Amort.) = V.A.L. (+) Transferência (MEP + Rec. Financeiras) = Total a Distribuir.',
          'Parte II (4 grupos): Pessoal (Rem. Direta, FGTS, Benefícios) · Impostos (Fed/Est/Mun) · Capitais de 3º (Juros, Aluguéis) · Capitais Próprios (JCP, Dividendos, Lucros Retidos/Prejuízo).',
          'Remuneração de Capitais Próprios (grupo 4) = exatamente o Resultado Líquido do Exercício da DRE.',
        ],
      },
    ],
  },
  {
    id: 'top-custos-classificacao-custeios',
    subjectId: 'contabilidade-custos',
    ordem: 8,
    titulo: 'Terminologia, Departamentalização, Absorção, Variável, ABC, RKW e Custo-Padrão',
    normaReferencia: 'Contabilidade de Custos (Martins / CPC 16)',
    tempoLeituraMin: 14,
    resumo:
      'Diferença entre gasto, investimento, custo, despesa, desembolso e perda; classificações (diretos/indiretos, fixos/variáveis), formas de produção, CPP/CPA/CPV/Primário/Transformação, custeios (Absorção, Variável, ABC e Pleno/RKW), tipos de custo-padrão e produção conjunta.',
    mapasMentais: [
      {
        id: 'mm-24-custos-conceitos',
        titulo: 'Mapa Mental 24 — Contabilidade de Custos: Conceitos',
        norma: 'Contabilidade de Custos',
        url: '/assets/aistudio/24-MapaMental-Custos02_2a12068e.pdf',
        origem: 'CFC de A a Z (6 páginas)',
      },
    ],
    secoes: [
      {
        id: 'custos-terminologia',
        subtitulo: 'Terminologia, Classificações, Formas de Produção e Tipos de Custo',
        paragrafos: [
          'Gasto é a compra de um produto ou serviço que gera sacrifício financeiro (entrega ou promessa de entrega de ativos). Investimento é o gasto ativado em função de sua vida útil ou benefícios futuros (compra de máquinas ou de matéria-prima estocada). Custo é o gasto relativo ao bem ou serviço utilizado na PRODUÇÃO de outros bens ou serviços (consumo de matéria-prima na fábrica, depreciação de máquinas industriais, mão de obra fabril).',
          'Despesa é o bem ou serviço consumido direta ou indiretamente para obtenção de receitas (salários do jurídico e marketing, comissão de vendedores). Desembolso é o pagamento resultante da aquisição. Perda é o bem ou serviço consumido de forma anormal ou involuntária.',
          'Classificações de Custo: quanto à apropriação, Custos Diretos podem ser diretamente apropriados aos produtos, enquanto Custos Indiretos não podem ser diretamente apropriados e dependem de alocação estimada (rateio). Quanto ao volume, Custos Fixos não sofrem variação em função da quantidade produzida (ex.: aluguel da fábrica, seguro do imóvel fabril, salários de supervisores), enquanto Custos Variáveis variam conforme o volume de produção (ex.: matéria-prima, embalagens).',
          'Formas de Produção: na Produção por Ordem, a empresa produz atendendo a encomendas dos clientes ou produz para venda posterior; na Produção Contínua, a empresa fabrica produtos iguais de forma contínua (ex.: Coca-Cola).',
        ],
        formulaOuExemplo: {
          titulo: 'Tipos de Custo na Apuração Fabril',
          conteudo:
            'CPP (Custo de Produção do Período) = soma dos custos incorridos no período dentro da fábrica\n' +
            'CPA (Custo da Produção Acabada)   = soma dos custos contidos na produção acabada do período\n' +
            'CPV (Custo dos Produtos Vendidos) = soma dos custos dos bens/serviços vendidos no período\n' +
            'Custo Primário                    = Matéria-Prima (MP) + Mão de Obra Direta (MOD)\n' +
            'Custo de Transformação            = Mão de Obra Direta (MOD) + Custos Indiretos de Fabricação (CIF)',
        },
        pontosChave: [
          'Compra de matéria-prima = Investimento (Estoque); Consumo na produção = Custo.',
          'Aquisição de máquina = Investimento; Depreciação da máquina na fábrica = Custo.',
          'Custo Primário = MP + MOD; Custo de Transformação = MOD + CIF.',
          'Departamento (Martins): unidade MÍNIMA administrativa para a Contabilidade de Custos onde se desenvolvem atividades HOMOGÊNEAS.',
        ],
      },
      {
        id: 'custos-rateio-abc-variavel',
        subtitulo: 'Métodos de Custeio: Absorção, Variável, ABC e Pleno (RKW)',
        paragrafos: [
          'No Custeio por Absorção (obrigatório para fins societários e fiscais), todos os custos de produção (diretos e indiretos, fixos e variáveis) são apropriados aos produtos; os Custos Indiretos de Produção (CIP) são alocados por critérios de rateio proporcionais (como MOD, Material Direto ou Horas-Máquina).',
          'No Custeio Variável ou Direto (gerencial), apenas os custos variáveis são apropriados aos produtos; os custos fixos vão diretamente como despesa na DRE do período.',
          'No Custeio Baseado em Atividades (ABC), os custos indiretos são atribuídos primeiro às atividades e depois aos produtos com base em direcionadores de custos (nº de pedidos, tempo de corte, horas de acabamento), visando reduzir distorções causadas pelos rateios tradicionais de custos indiretos, que contêm grau de arbitrariedade.',
          'No Custeio Pleno ou RKW, a alocação consiste no rateio de TODOS os custos E TODAS as despesas aos produtos.',
        ],
        formulaOuExemplo: {
          titulo: 'DRE no Custeio Variável e Rateio Proporcional',
          conteudo:
            'Custeio Variável:\n' +
            '  Receita de Vendas − Custos Variáveis dos Produtos Vendidos − Despesas Variáveis\n' +
            '  = Margem de Contribuição Total − Custos Fixos Totais − Despesas Fixas Totais = Lucro\n\n' +
            'Rateio de CIP:\n' +
            '  CIP alocado ao Produto = CIP Total × (Base do Produto ÷ Base Total)',
        },
      },
      {
        id: 'custos-padrao',
        subtitulo: 'Custo-Padrão (Tipos e Variações) e Produção Conjunta',
        paragrafos: [
          'O Custo-Padrão divide-se em três tipos: (1) Ideal — pressupõe máxima eficiência e 100% da capacidade produtiva; (2) Corrente (ou Padrão) — meta difícil de atingir, mas não impossível; e (3) Estimado — baseado na média de períodos passados.',
          'Na análise de variações do Custo-Padrão, compara-se o desempenho previsto (padrão) com o realizado (custo real) para identificar variações de quantidade (eficiência) e de preço/custo unitário. Quando a Quantidade Real excede a Quantidade Padrão, a variação é DESFAVORÁVEL; quando o Custo Unitário Real fica abaixo do Padrão, a variação é FAVORÁVEL.',
          'Na Produção Conjunta, distinguem-se três resultados: Coprodutos são os produtos principais do processo; Subprodutos possuem mercado de venda relativamente estável; e Sucatas têm venda esporádica e realizada por valor não previsível.',
        ],
        pontosChave: [
          'Custo-Padrão: Ideal (100% capacidade) · Corrente (meta difícil, não impossível) · Estimado (média passada).',
          'Variações: Real > Padrão = Desfavorável; Real < Padrão = Favorável.',
          'Produção Conjunta: Coproduto (principal) · Subproduto (mercado relativamente estável) · Sucata (venda esporádica e valor não previsível).',
        ],
      },
    ],
  },
  {
    id: 'top-custos-decisao-cvl',
    subjectId: 'contabilidade-custos',
    ordem: 9,
    titulo: 'Margem de Contribuição, Ponto de Equilíbrio, Fator Limitante e Custos Relevantes',
    normaReferencia: 'Análise Custo-Volume-Lucro (CVL)',
    tempoLeituraMin: 11,
    resumo:
      'Cálculo da margem de contribuição unitária e por fator limitante, pontos de equilíbrio contábil, econômico e financeiro, margem de segurança, custo de oportunidade e custo perdido.',
    mapasMentais: [
      {
        id: 'mm-23-custos-formulas',
        titulo: 'Mapa Mental 23 — Contabilidade de Custos: Fórmulas (CVL)',
        norma: 'Análise Custo-Volume-Lucro',
        url: '/assets/aistudio/23-MapaMental-Custos01_a13cf24c.pdf',
        origem: 'CFC de A a Z (4 páginas)',
      },
    ],
    secoes: [
      {
        id: 'cvl-mc-fator-limitante',
        subtitulo: 'Margem de Contribuição e Fator Limitante de Produção',
        paragrafos: [
          'A Margem de Contribuição Unitária (MCu) corresponde ao preço de venda menos os custos variáveis e as despesas variáveis unitárias (como comissões sobre vendas): MCu = PV − CV − DV. Quando NÃO há restrição de capacidade, o produto que tiver maior Margem de Contribuição é o melhor.',
          'Quando há algum Fator de Restrição (ex.: escassez de matéria-prima, horas-máquina ou peças disponíveis), para maximizar o lucro NÃO se escolhe o produto de maior MCu isolada, mas sim o produto mais rentável que apresentar MAIOR Margem de Contribuição por unidade do Fator de Restrição (MCu ÷ consumo do recurso escasso).',
        ],
        formulaOuExemplo: {
          titulo: 'Decisão com Fator Limitante',
          conteudo:
            'MCu = Preço de Venda − Custo Variável Unit. − Despesa Variável Unit.\n' +
            'MC por Fator Limitante = MCu ÷ Quantidade consumida do fator escasso\n' +
            'Sem restrição: priorizar maior MC; com restrição: priorizar maior MC por fator de restrição\n' +
            'e alocar o saldo restante do recurso ao segundo colocado.',
        },
      },
      {
        id: 'cvl-pe-ms',
        subtitulo: 'Pontos de Equilíbrio (PEC, PEE, PEF) e Margem de Segurança',
        paragrafos: [
          'O Ponto de Equilíbrio Contábil (PEC) indica o ponto em que o lucro da empresa é zero (receita total igual a custos e despesas totais). O Ponto de Equilíbrio Econômico (PEE) considera o Custo de Oportunidade no cálculo. O Ponto de Equilíbrio Financeiro (PEF) não leva em conta depreciação, amortização ou exaustão — itens que diminuem o lucro mas não representam saída de caixa.',
          'Atenção à competência: despesas pagas antecipadamente referentes ao semestre seguinte NÃO entram nos gastos fixos do semestre atual.',
          'A Margem de Segurança (MS) indica a quantidade em que a empresa está operando acima do Ponto de Equilíbrio, ou seja, o quanto as vendas podem cair antes de a empresa entrar em prejuízo (em unidades, valor ou percentual sobre as vendas reais).',
        ],
        formulaOuExemplo: {
          titulo: 'Fórmulas de Equilíbrio e Margem de Segurança',
          conteudo:
            'PEC = (Custos Fixos + Despesas Fixas) ÷ MCu\n' +
            'PEE = (Custos Fixos + Despesas Fixas + Custo de Oportunidade) ÷ MCu\n' +
            'PEF = (Custos Fixos + Despesas Fixas − Depreciação/Amortização/Exaustão) ÷ MCu\n\n' +
            'Margem de Segurança (unid.) = Vendas Reais − Vendas no PE\n' +
            'Margem de Segurança (%)     = (Vendas Reais − Vendas no PE) ÷ Vendas Reais',
        },
      },
      {
        id: 'custos-oportunidade-perdido',
        subtitulo: 'Custo de Oportunidade e Custo Perdido (Sunk Cost)',
        paragrafos: [
          'Custo de Oportunidade corresponde aos benefícios que deixam de ser obtidos quando se escolhe uma alternativa em detrimento da melhor opção seguinte abandonada.',
          'Custo Perdido (Sunk Cost) é um gasto já incorrido no passado e irrecuperável (não reembolsável), que não pode ser alterado por decisões futuras — por exemplo, passeios e hospedagem não reembolsáveis já pagos antes de o viajante desistir de comprar a passagem.',
        ],
        pontosChave: [
          'Custo de Oportunidade = valor da melhor alternativa sacrificada.',
          'Custo Perdido = gasto passado e irrecuperável, irrelevante para decisões futuras.',
        ],
      },
    ],
  },
  {
    id: 'top-analise-controladoria',
    subjectId: 'contabilidade-gerencial',
    ordem: 10,
    titulo: 'Análise das Demonstrações, Ciclos, Preço de Transferência, EVA e Compliance',
    normaReferencia: 'Análise Financeira · Controladoria · Governança',
    tempoLeituraMin: 12,
    resumo:
      'Análises vertical e horizontal, liquidez corrente, seca e geral, endividamento, ciclo financeiro, modelos de preço de transferência, EVA, orçamento empresarial, planejamento estratégico e compliance.',
    secoes: [
      {
        id: 'analise-vh-indices',
        subtitulo: 'Análise Vertical/Horizontal, Liquidez, Endividamento e Ciclos',
        paragrafos: [
          'A Análise Vertical (AV) mede a participação percentual de cada conta em relação ao total do grupo (Ativo Total no BP; Receita Líquida na DRE). Na DRE, a análise vertical gera diretamente os indicadores de lucratividade (Margem Bruta, Operacional, Líquida) e evidencia a relação entre CMV e Receita de Vendas. A Análise Horizontal (AH) acompanha a evolução temporal das contas entre períodos.',
          'Liquidez Corrente = AC ÷ PC; Liquidez Seca = (AC − Estoques − Despesas Antecipadas) ÷ PC; Liquidez Geral = (AC + RLP) ÷ (PC + PNC). Endividamento Geral = Passivo Exigível (PC + PNC) ÷ Ativo Total.',
          'O Ciclo Operacional soma o Prazo Médio de Estocagem (PME) ao Prazo Médio de Recebimento (PMR). O Ciclo Financeiro (ou de Caixa) subtrai o Prazo Médio de Pagamento a Fornecedores (PMP): quando PME + PMR < PMP, o ciclo financeiro é negativo (favorável), pois a empresa recebe antes de pagar fornecedores.',
        ],
        formulaOuExemplo: {
          titulo: 'Principais Indicadores Financeiros FGV',
          conteudo:
            'Liquidez Corrente = AC ÷ PC\n' +
            'Liquidez Seca     = (AC − Estoques) ÷ PC\n' +
            'Liquidez Geral    = (AC + RLP) ÷ (PC + PNC)\n' +
            'Endividamento Geral = (PC + PNC) ÷ Ativo Total\n' +
            'Ciclo Financeiro  = PME + PMR − PMP  (se negativo ⇒ favorável)',
        },
      },
      {
        id: 'controladoria-transferencia-eva',
        subtitulo: 'Funções do Controller, Preço de Transferência, EVA e Planejamento Estratégico',
        paragrafos: [
          'As 5 funções centrais do Controller (Controladoria) na gestão empresarial compreendem: (1) Planejamento e Controle (orçamento, metas e acompanhamento de desvios); (2) Elaboração e Análise de Relatórios Gerenciais para suporte decisório; (3) Gerenciamento de Riscos (identificação e mitigação de riscos financeiros e operacionais); (4) Controle de Custos (monitoramento de margens e eficiência produtiva); e (5) Compliance e Conformidade (aderência legal, fiscal e normativa). Importante: a Controladoria exerce papel de assessoria, controle e suporte informacional — ela aponta desvios, mas não substitui a autoridade executiva dos gestores de linha.',
          'No Preço de Transferência entre divisões: (1) Baseado em Custo Total Realizado (Full Cost) usa custos fixos + variáveis divididos pela produção (absorção); (2) Baseado em Mercado utiliza o preço vigente de mercado; (3) Baseado em Negociação decorre de livre acordo entre gestores (não se confunde com preço de mercado); (4) Baseado em Custo de Oportunidade reflete o benefício da melhor alternativa econômica.',
          'O EVA (Valor Econômico Agregado) avança em relação ao ROI tradicional justamente por incorporar o CUSTO DE OPORTUNIDADE do capital investido (WACC).',
          'Na elaboração do orçamento de vendas, a projeção da receita bruta depende do volume estimado de unidades vendidas multiplicado pelo preço unitário projetado (aluguel de lojas pertence ao orçamento de despesas). No Planejamento Estratégico, o plano é conduzido pela alta administração com suporte da Controladoria, deve ser flexível/ajustável ao longo do tempo e considera a interdependência sistêmica das decisões.',
        ],
        pontosChave: [
          '5 Funções do Controller: Planejamento e Controle, Relatórios Gerenciais, Gerenciamento de Riscos, Controle de Custos e Compliance/Conformidade.',
          'Controladoria é órgão de assessoria/controle: identifica desvios e apoia decisões, sem exercer mando executivo direto sobre as demais áreas.',
          'EVA incorpora o custo de oportunidade do capital na avaliação de desempenho.',
          'Orçamento de receita bruta de vendas = Quantidade projetada × Preço projetado.',
          'Plano Estratégico pode e deve ser revisado/ajustado quando mudam as condições do ambiente.',
        ],
      },
      {
        id: 'governanca-compliance',
        subtitulo: 'Governança Corporativa e Estrutura de Compliance',
        paragrafos: [
          'A governança corporativa abrange um sistema amplo de direção, monitoramento e incentivo envolvendo sócios, conselho, diretoria e partes interessadas — não se resumindo apenas a mitigar conflitos entre acionistas e gestores.',
          'Compliance é o conjunto de regras, políticas e controles que assegura aderência a normas internas e leis/regulamentos externos, visando redução de riscos, melhoria da transparência e preservação de controles éticos e sustentabilidade corporativa.',
          'O risco de compliance inclui sanções legais/regulatórias, perdas financeiras e danos reputacionais; assédios, discriminação e condutas trabalhistas ilícitas prejudicam diretamente a reputação, o clima organizacional e os resultados da empresa.',
        ],
        pontosChave: [
          'Compliance reduz riscos, amplia a transparência e protege controles éticos e sustentabilidade.',
          'Aderência abrange tanto normas internas quanto leis e regulamentos externos.',
        ],
      },
    ],
  },
  {
    id: 'top-casp-mcasp',
    subjectId: 'setor-publico',
    ordem: 11,
    titulo: 'Contabilidade Aplicada ao Setor Público (CASP e MCASP)',
    normaReferencia: 'NBC TSP EC · NBC TSP 01/02/03 · Lei 4.320/64 · MCASP',
    tempoLeituraMin: 12,
    resumo:
      'Características qualitativas e usuários primários dos RCPGs, princípios orçamentários, receitas com e sem contraprestação, estágios da despesa, despesas correntes vs. capital, DEA, impairment e provisões no setor público.',
    secoes: [
      {
        id: 'casp-estrutura-rcpg',
        subtitulo: 'NBC TSP Estrutura Conceitual: Usuários dos RCPGs e Características Qualitativas',
        paragrafos: [
          'Os Relatórios Contábeis de Propósito Geral das Entidades do Setor Público (RCPGs) destinam-se aos usuários dos serviços e provedores de recursos que NÃO detêm a prerrogativa de exigir informações específicas sob medida. Os membros do Poder Legislativo também são usuários primários (atuam como representantes dos cidadãos), e usuários/provedores podem incluir não cidadãos, como agências bilaterais ou multilaterais.',
          'Na NBC TSP EC, as informações são RELEVANTES quando capazes de influenciar significativamente o cumprimento dos objetivos da elaboração e divulgação contábil (prestação de contas, responsabilização e tomada de decisão). Já a REPRESENTAÇÃO FIDEDIGNA exige que o fenômeno seja retratado de forma completa, neutra e livre de erro material.',
        ],
        pontosChave: [
          'RCPGs atendem usuários que NÃO podem exigir relatórios específicos (pegadinha clássica FGV!).',
          'Relevância = influencia objetivos de prestação de contas e decisão; Representação Fidedigna = completa, neutra e livre de erro material.',
        ],
      },
      {
        id: 'casp-principios-orcamento',
        subtitulo: 'Princípios Orçamentários e Classificação da Despesa',
        paragrafos: [
          'Unidade (ou Totalidade): cada ente federativo deve possuir um único orçamento consolidado (não pode separar a LOA da administração direta da das autarquias). Universalidade: a LOA deve conter TODAS as receitas e despesas de todos os Poderes, órgãos, fundos e fundações. Anualidade (ou Periodicidade): a LOA vigora para um exercício financeiro (1 ano, não 2 anos). Exclusividade: a LOA não conterá dispositivo estranho à previsão de receita e fixação de despesa.',
          'A execução da despesa orçamentária percorre os estágios: (1) Empenho — cria para o Estado obrigação de pagamento pendente ou não de implemento de condição; (2) Liquidação — verifica o direito adquirido pelo credor com base em títulos e documentos comprobatórios; (3) Pagamento — só pode ser efetuado após regular liquidação.',
          'Despesas Correntes incluem Despesas de Custeio e Transferências Correntes. Investimentos e Inversões Financeiras são Despesas de Capital. Despesas de exercícios encerrados não processadas em época própria, quando havia crédito orçamentário suficiente, são classificadas como Despesas de Exercícios Anteriores (DEA).',
        ],
        pontosChave: [
          'Unidade = orçamento único; Universalidade = todas as receitas/despesas; Anualidade = 1 exercício.',
          'Ordem obrigatória: Empenho → Liquidação → Pagamento (vedado pagar sem liquidação prévia).',
          'Custeio = Despesa Corrente; Investimentos e Inversões Financeiras = Despesa de Capital.',
        ],
      },
      {
        id: 'casp-patrimonial',
        subtitulo: 'Receitas com/sem Contraprestação, Impairment e Provisões Públicas',
        paragrafos: [
          'Pela NBC TSP 01 (Receita sem Contraprestação), o recebimento de imóveis por doação é reconhecido no Ativo pelo valor justo em contrapartida a uma Variação Patrimonial Aumentativa (VPA). Já na NBC TSP 02 (Receita com Contraprestação), quando o ente cede espaço recebendo valor aproximadamente equivalente ao de mercado (ex.: escola cobra R$ 4.500 quando costuma cobrar R$ 5.000), reconhece-se receita COM contraprestação pelo valor cobrado (R$ 4.500).',
          'Quando um sinistro (como incêndio) compromete permanentemente um imóvel público reduzindo seus benefícios econômicos ou potencial de serviços além da depreciação normal, aplica-se a Redução ao Valor Recuperável (Impairment).',
          'Nas provisões do setor público (NBC TSP 03), se a saída for provável, provisiona-se pela melhor estimativa atual de desembolso (ex.: R$ 90.000 estimados pelos advogados, não o pedido de R$ 100.000 nem o histórico antigo de R$ 80.000). Se a saída for REMOTA, não se reconhece provisão e a divulgação em notas explicativas é DISPENSADA.',
        ],
        pontosChave: [
          'Doação recebida pelo ente público: D – Imobilizado / C – VPA (Variação Patrimonial Aumentativa).',
          'Incêndio com perda permanente no imóvel público = Redução ao Valor Recuperável.',
          'Passivo contingente remoto no setor público = divulgação em notas explicativas dispensada.',
        ],
      },
    ],
  },
  {
    id: 'top-etica-epc',
    subjectId: 'etica-legislacao',
    ordem: 12,
    titulo: 'Ética Profissional, Responsabilidade Técnica e Educação Continuada (EPC)',
    normaReferencia: 'NBC PG 01 · NBC PG 100 (R1) · NBC PG 12 (R5) · Res. CFC 1.612/21',
    tempoLeituraMin: 10,
    resumo:
      'Abrangência do Código de Ética, deveres e vedações do contador, transferência de contratos, atenuantes e agravantes nas sanções éticas, responsabilidade técnica indelegável e regras da EPC.',
    secoes: [
      {
        id: 'etica-deveres-vedacoes',
        subtitulo: 'NBC PG 01: Abrangência, Deveres, Direitos e Transferência de Serviços',
        paragrafos: [
          'A NBC PG 01 (Código de Ética Profissional do Contador) aplica-se também ao TÉCNICO EM CONTABILIDADE no exercício de suas prerrogativas profissionais. A Contabilidade exerce função social essencial: produzir informações úteis, fidedignas e transparentes para os diversos usuários, preservando o interesse público (jamais reduzir transparência a pedido de gestores).',
          'São deveres do contador: exercer a profissão com zelo, diligência, honestidade e capacidade técnica; recusar indicação quando não capacitado para a especialização requerida; e guardar sigilo profissional (inclusive no serviço público), ressalvados os casos previstos em lei ou solicitação de autoridades competentes e dos Conselhos Federal e Regionais de Contabilidade.',
          'O contador PODE: publicar trabalho científico/técnico assinado sob sua responsabilidade; indicar títulos, especializações, serviços e relação de clientes (quando autorizada por estes); e transferir o CONTRATO de serviços a outro profissional com anuência do CLIENTE, sempre por escrito. Também pode transferir PARCIALMENTE a execução dos serviços mantendo responsabilidade técnica — mas é VEDADO transferir INTEGRALMENTE a execução mantendo a responsabilidade técnica (que é pessoal e indelegável).',
        ],
        pontosChave: [
          'Aplica-se a Contadores e Técnicos em Contabilidade.',
          'Transferência de contrato exige anuência do CLIENTE, sempre por escrito.',
          'Transferência mantendo responsabilidade técnica só pode ser PARCIAL — nunca integral!',
          'Responsabilidade técnica (Res. CFC 1.612/21): pessoal e indelegável, exige supervisão efetiva e cooperação com o CRC.',
        ],
      },
      {
        id: 'etica-sancoes-epc',
        subtitulo: 'Sanções Éticas (Atenuantes e Agravantes) e Regras da EPC (NBC PG 12)',
        paragrafos: [
          'Na aplicação de sanções éticas, constituem ATENUANTES: ação desenvolvida em defesa de prerrogativa profissional, ausência de punição ética anterior, prestação de serviços relevantes à Contabilidade e aplicação de salvaguardas.',
          'Constituem AGRAVANTES: ação ou omissão que macule publicamente a imagem do contador, punição ética anterior transitada em julgado e gravidade da infração.',
          'Pela NBC PG 12 (R5) — Educação Profissional Continuada (EPC), o cumprimento anual é OBRIGATÓRIO para auditores independentes, responsáveis técnicos de empresas de grande porte/reguladas e também para PERITOS CONTÁBEIS inscritos no CNPC. Exige-se o mínimo de 40 pontos por ano-calendário, sendo no mínimo 12 pontos em aquisição de conhecimento, com prestação de contas no sistema Web EPC até 31 de janeiro do exercício subsequente.',
        ],
        formulaOuExemplo: {
          titulo: 'Checklist NBC PG 12 (R5) — Educação Profissional Continuada',
          conteudo:
            '• Obrigatório também para Peritos inscritos no CNPC (não é facultativo).\n' +
            '• Mínimo anual: 40 pontos totais.\n' +
            '• Mínimo em aquisição de conhecimento: 12 pontos.\n' +
            '• Prazo limite no sistema Web EPC: até 31 de janeiro do ano seguinte.',
        },
      },
    ],
  },
  {
    id: 'top-auditoria-pericia',
    subjectId: 'auditoria-contabil',
    ordem: 13,
    titulo: 'Auditoria Independente (NBC TA) e Perícia Contábil (NBC TP / PP 01)',
    normaReferencia: 'NBC TA 200, 500, 570, 620, 705, 706 · NBC TP 01 · NBC PP 01',
    tempoLeituraMin: 12,
    resumo:
      'Objetivos da auditoria, evidências e confirmação externa, responsabilidade sobre especialistas, tipos de opinião modificada, parágrafo de ênfase, e regras técnicas e profissionais de perícia contábil.',
    secoes: [
      {
        id: 'auditoria-objetivo-evidencia',
        subtitulo: 'Objetivos (NBC TA 200), Evidência (500) e Especialistas (620)',
        paragrafos: [
          'Pela NBC TA 200, o objetivo da auditoria é aumentar o grau de confiança nas demonstrações contábeis por parte dos usuários, obtendo segurança razoável de que elas estão livres de distorção relevante e expressando opinião sobre sua conformidade com a estrutura de relatório financeiro aplicável. As demonstrações são elaboradas pela administração (não pelo auditor), e a auditoria não assegura a viabilidade futura da entidade.',
          'Na NBC TA 500, a Confirmação Externa (circularização) é o procedimento mais adequado para obter evidência diretamente de terceiros independentes — por exemplo, confirmar junto a fornecedores uma relação contratual recorrente sem contrato arquivado no cliente.',
          'Na NBC TA 620, o auditor é o ÚNICO responsável pela opinião de auditoria expressa, e essa responsabilidade NÃO é reduzida nem dividida quando ele utiliza o trabalho de um especialista contratado.',
        ],
        pontosChave: [
          'NBC TA 200: segurança razoável (nunca absoluta) e aumento do grau de confiança.',
          'NBC TA 500: Confirmação Externa valida saldos e contratos diretamente com terceiros.',
          'NBC TA 620: responsabilidade exclusiva do auditor, não reduzida pelo especialista.',
        ],
      },
      {
        id: 'auditoria-opinioes-enfase',
        subtitulo: 'Modificações na Opinião (NBC TA 705), Continuidade (570) e Ênfase (706)',
        paragrafos: [
          'Antes de emitir opinião modificada, o auditor deve comunicar aos responsáveis pela governança as circunstâncias e o texto proposto, permitindo que forneçam informações e explicações adicionais sobre os assuntos.',
          'Matriz de Opinião Modificada (NBC TA 705): com evidência suficiente de distorções relevantes NÃO generalizadas ⇒ Opinião com Ressalva; distorções relevantes E generalizadas ⇒ Opinião Adversa. Sem evidência suficiente, se efeitos possíveis forem relevantes NÃO generalizados ⇒ Opinião com Ressalva; se relevantes E generalizados ⇒ Abstenção de Opinião.',
          'Quando há assunto apropriadamente divulgado nas notas explicativas que é de importância fundamental para o entendimento dos usuários (como adesão a refinanciamento fiscal ou incerteza relevante de continuidade operacional adequadamente divulgada), o auditor mantém opinião não modificada e inclui um Parágrafo de Ênfase (ou seção específica de Incerteza Relevante relacionada à Continuidade Operacional).',
        ],
        formulaOuExemplo: {
          titulo: 'Matriz de Decisão — NBC TA 705',
          conteudo:
            'Natureza do Assunto                  | Relevante, NÃO Generalizado | Relevante E Generalizado\n' +
            '-------------------------------------|-----------------------------|-------------------------\n' +
            'Distorção constatada (com evidência) | Opinião com Ressalva        | Opinião Adversa\n' +
            'Impossibilidade de obter evidência   | Opinião com Ressalva        | Abstenção de Opinião',
        },
      },
      {
        id: 'pericia-nbctp-nbcpp',
        subtitulo: 'Perícia Contábil: NBC TP 01 e NBC PP 01',
        paragrafos: [
          'O Laudo Pericial Contábil é elaborado pelo perito nomeado (ou contratado em perícia extrajudicial), e o Parecer Técnico-Contábil pelo assistente técnico indicado pela parte — ambos exclusivos de contador (ou pessoa jurídica habilitada, se a lei permitir) regularmente registrado, comprovando habilitação via Certidão de Regularidade Profissional ou CNPC (obtido mediante aprovação no Exame de Qualificação Técnica — EQT).',
          'É VEDADO ao assistente técnico validar, ratificar ou subscrever laudo elaborado por leigo ou profissional de outra área (ex.: engenheiro); ele deve emitir seu próprio parecer técnico contábil. Quando o laudo é assinado em conjunto por peritos, há RESPONSABILIDADE SOLIDÁRIA entre os signatários. O planejamento pericial deve ser revisado sempre que surgirem fatos novos, e as respostas aos quesitos devem ser objetivas, completas e não lacônicas.',
          'Estrutura mínima do Laudo (NBC TP 01): identificação do processo/partes, síntese do objeto, resumo dos autos, relato das diligências, FUNDAMENTAÇÃO (método científico adotado e análise técnica/científica), transcrição dos quesitos e respostas, conclusão e assinatura com CRC.',
          'Procedimentos periciais: Indagação (entrevista com conhecedores), Arbitramento (determinação de valores/solução por critério técnico-científico), Vistoria (diligência para verificação de situação/coisa/fato de forma circunstancial — a análise de livros e documentos chama-se EXAME!).',
          'Na NBC PP 01: em casos de impedimento ou suspeição, o perito DEVE declarar-se impedido/suspeito (não pode continuar por acordo). Os honorários consideram custos, tempo, relevância e risco; o perito nomeado pode requerer liberação de até 50% (não 30%) dos honorários depositados; e honorários fixados/arbitrados não quitados podem ser executados judicialmente conforme o CPC.',
        ],
        pontosChave: [
          'Exame = análise de livros e documentos; Vistoria = diligência in loco de fato/coisa.',
          'Laudo assinado em conjunto = responsabilidade solidária; assistente técnico não valida laudo de outra área.',
          'Perícia extrajudicial é exercida fora do Judiciário (sem tutela do Executivo ou Legislativo).',
          'Penalidade penal (reclusão/detenção/multa) ≠ penalidade civil (indenização, inabilitação e multa do CPC).',
        ],
      },
    ],
  },
  {
    id: 'top-direito-mat-port',
    subjectId: 'direito-matematica-portugues',
    ordem: 14,
    titulo: 'Noções de Direito, Matemática Financeira, Estatística e Português FGV',
    normaReferencia: 'CF/88 · Código Civil (Direito Empresarial) · CTN · CLT · Mat. Financeira · Português',
    tempoLeituraMin: 16,
    resumo:
      'Direito Constitucional, Administrativo, Tributário (receitas públicas, 5 espécies tributárias, princípios, CTN art. 108, suspensão MORRER E LIMPAR, exclusão e extinção), Empresarial, Previdenciário e Trabalhista; juros compostos, SAC, payback simples, taxas reais e equivalentes; medidas estatísticas e probabilidade; e tópicos recorrentes de Língua Portuguesa da FGV.',
    mapasMentais: [
      {
        id: 'mm-26-direito-tributario',
        titulo: 'Mapa Mental 26 — Direito Tributário (Espécies, Princípios e Crédito Tributário)',
        norma: 'CF/88 · Código Tributário Nacional (CTN)',
        url: '/assets/aistudio/26_-_Mapa_Mental_-_Direito_Tributario_f91d5696.pdf',
        origem: 'CFC de A a Z (6 páginas)',
      },
      {
        id: 'mm-direito-empresarial',
        titulo: 'Mapa Mental — Direito Empresarial (Empresário, Capacidade e Cônjuges)',
        norma: 'Código Civil (Direito de Empresa)',
        url: '/assets/aistudio/Direito_Empresarial_mapa_mental_2023_2a353877.pdf',
        origem: 'Escola Contábil / CFC de A a Z (4 páginas)',
      },
    ],
    secoes: [
      {
        id: 'direito-publico-tributario',
        subtitulo: 'Direito Constitucional, Administrativo, Previdenciário e Trabalhista',
        paragrafos: [
          'Direito Constitucional e Administrativo: ninguém é obrigado a associar-se ou permanecer associado (art. 5º, XX, CF/88). Os cinco princípios expressos da Administração Pública (art. 37, CF/88) formam o mnemônico LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (incluída pela EC 19/1998 na reforma gerencial). Autarquias são pessoas jurídicas de direito PÚBLICO da Administração INDIRETA, criadas diretamente por lei específica. Ressalvadas as exceções legais, contratos administrativos exigem licitação prévia. Nos atos administrativos, a infração funcional praticada pelo servidor é o MOTIVO do ato punitivo.',
          'Seguridade e Trabalho: a Assistência Social é prestada a quem dela necessitar, INDEPENDENTE de contribuição (diferente da Previdência, que é contributiva). No aviso prévio proporcional (Lei 12.506/11), somam-se 30 dias + 3 dias por ano completo trabalhado (ex.: 3 anos completos = 39 dias).',
          'Imunidade e Teoria Geral do Direito: a imunidade de livros (art. 150, VI, d, CF/88) alcança apenas IMPOSTOS (não isenta de taxas ou contribuições). No Direito Civil/Teoria Geral: Direito Positivo (normas vigentes editadas pelo Estado), Direito Objetivo (norma abstrata de conduta) e Direito Subjetivo (faculdade/posição jurídica do titular).',
        ],
        pontosChave: [
          'LIMPE (art. 37 CF): Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência (EC 19/98).',
          'Autarquia = Direito Público · Administração Indireta · Criada por lei específica.',
          'Imunidade de livros abrange apenas IMPOSTOS → a livraria ainda recolhe TAXAS.',
          'Aviso Prévio = 30 dias + (3 dias × anos completos de serviço).',
        ],
      },
      {
        id: 'direito-tributario-ctn',
        subtitulo: 'Direito Tributário: Receitas, 5 Espécies, Princípios, Integração e Crédito Tributário',
        paragrafos: [
          'Receitas Públicas: dividem-se em ORIGINÁRIAS — obtidas mediante exploração do patrimônio estatal (ex.: aluguel de imóvel em que o Estado é o locador e o particular é o locatário) — e DERIVADAS — obtidas em função da soberania estatal, abrangendo tributos, penalidades, indenizações e restituições (ex.: pagamento de tributos).',
          'As 5 Espécies Tributárias (teoria pentapartida): (1) IMPOSTOS — tributos não vinculados a atuação estatal específica, destinados a financiar atividades gerais do Estado; (2) TAXAS — tributos retributivos vinculados à atuação estatal: prestação de serviço público ESPECÍFICO E DIVISÍVEL ou exercício do PODER DE POLÍCIA; (3) CONTRIBUIÇÃO DE MELHORIA — fato gerador é a valorização imobiliária decorrente de OBRA PÚBLICA (competência comum: União, Estados, DF e Municípios); (4) EMPRÉSTIMO COMPULSÓRIO — instituído por LEI COMPLEMENTAR FEDERAL (competência exclusiva da UNIÃO) para atender despesas extraordinárias de guerra externa, calamidade pública ou investimento público de caráter urgente e de relevante interesse nacional; e (5) CONTRIBUIÇÕES ESPECIAIS — divididas em Contribuições Sociais, CIDE (Intervenção no Domínio Econômico), Contribuições Corporativas e COSIP (Custeio do Serviço de Iluminação Pública).',
          'Princípios Tributários e Integração da Legislação (CTN art. 108): destacam-se a Legalidade (tributo só pode ser instituído por lei), Isonomia (tratar iguais igualmente e desiguais na medida de sua desigualdade), Irretroatividade (vedado cobrar tributos sobre fatos geradores ocorridos antes da vigência da lei) e Anterioridade do Exercício (vedado cobrar tributos no mesmo exercício financeiro em que haja sido publicada a lei que os instituiu ou aumentou). Na ausência de disposição expressa, a legislação tributária utiliza sucessivamente: (1) Analogia (NÃO pode resultar na exigência de tributo não previsto em lei), (2) Princípios gerais de direito tributário, (3) Princípios gerais de direito público e (4) Equidade (NÃO pode resultar na dispensa do pagamento de tributo devido).',
          'Obrigação Tributária e Crédito Tributário: a Obrigação Principal consiste em pagar tributo ou penalidade pecuniária (multa em dinheiro); a Obrigação Acessória consiste em prestações positivas ou negativas sem caráter pecuniário (fazer ou deixar de fazer, como emitir nota fiscal e escriturar livros fiscais). Quanto ao Crédito Tributário, lembre-se das três categorias fundamentais do CTN: SUSPENSÃO (macete "MORRER E LIMPAR": Moratória — prazo a mais; Depósito do montante integral; Recurso administrativo; Reclamação; Liminar em mandado de segurança; Liminar em outras ações judiciais; Parcelamento), EXCLUSÃO (apenas duas: ISENÇÃO → dispensa tributos; ANISTIA → dispensa penalidade pecuniária/multa) e EXTINÇÃO (11 hipóteses do art. 156 do CTN).',
        ],
        formulaOuExemplo: {
          titulo: 'Quadro Mnemonizado — Crédito Tributário (Mapa Mental 26 · CTN)',
          conteudo:
            '1) SUSPENSÃO DA EXIGIBILIDADE — Macete "MORRER E LIMPAR":\n' +
            '   • MO  = Moratória (prazo a mais)       • DEP = Depósito do montante integral\n' +
            '   • R   = Recurso administrativo         • R   = Reclamação\n' +
            '   • LIM = Liminar em Mandado de Segurança e Liminar em outras ações judiciais\n' +
            '   • PAR = Parcelamento\n\n' +
            '2) EXCLUSÃO DO CRÉDITO TRIBUTÁRIO (CTN art. 175):\n' +
            '   • ISENÇÃO → Tributos    |    ANISTIA → Penalidade pecuniária (multas)\n\n' +
            '3) EXTINÇÃO DO CRÉDITO TRIBUTÁRIO (11 hipóteses — CTN art. 156):\n' +
            '   I pagamento · II compensação · III transação · IV remissão · V prescrição e decadência ·\n' +
            '   VI conversão de depósito em renda · VII pagamento antecipado e homologação do lançamento ·\n' +
            '   VIII consignação em pagamento · IX decisão administrativa irreformável ·\n' +
            '   X decisão judicial passada em julgado · XI dação em pagamento em bens imóveis na forma da lei.',
        },
        pontosChave: [
          'Receita Originária = exploração do patrimônio estatal (ex.: aluguel); Receita Derivada = soberania estatal (tributos, penalidades, indenizações e restituições).',
          'Empréstimo Compulsório = competência exclusiva da UNIÃO via Lei Complementar (guerra externa, calamidade pública ou investimento urgente de relevante interesse nacional).',
          'Integração (CTN art. 108): Analogia NÃO pode criar tributo sem lei; Equidade NÃO pode dispensar pagamento de tributo.',
          'Suspensão = MORRER E LIMPAR; Exclusão = Isenção (tributo) e Anistia (penalidade pecuniária); Extinção = 11 hipóteses do art. 156 do CTN (inclui dação em pagamento em bens imóveis).',
        ],
      },
      {
        id: 'direito-empresarial',
        subtitulo: 'Direito Empresarial: Empresário, Exceções, Capacidade e Cônjuges',
        paragrafos: [
          'Conceito de Empresário: considera-se empresário quem exerce PROFISSIONALMENTE atividade econômica ORGANIZADA para a produção ou a circulação de bens ou de serviços. É obrigatória a inscrição do empresário no Registro Público de Empresas Mercantis da respectiva sede ANTES do início de sua atividade.',
          'Exceções ao regime empresarial (5 casos que NÃO se enquadram como empresário/sociedade empresária): (1) Sociedade Simples / Autônomo; (2) Profissional intelectual, científico, literário ou artístico; (3) Sociedade Rural / Empresário Rural; (4) Sociedade de advogados; e (5) Cooperativas.',
          'Capacidade civil, impedimento e incapaz: podem exercer atividade de empresário os que estiverem em pleno gozo da capacidade civil (maiores de 18 anos ou menor emancipado) e não forem legalmente impedidos (ex.: regimes de dedicação exclusiva). A pessoa legalmente impedida que exercer atividade própria de empresário RESPONDERÁ pelas obrigações contraídas. Já o INCAPAZ poderá, por meio de representante ou devidamente assistido, CONTINUAR a empresa antes exercida por ele enquanto capaz, por seus pais ou pelo autor de herança.',
          'Sociedade entre cônjuges e empresário casado: faculta-se aos cônjuges contratar sociedade, ENTRE SI ou COM TERCEIROS, desde que NÃO tenham casado no regime da COMUNHÃO UNIVERSAL DE BENS ou no da SEPARAÇÃO TOTAL (obrigatória) DE BENS — logo, na comunhão parcial de bens é PERMITIDO, enquanto na comunhão universal e na separação total é VEDADO (mesmo com terceiros). Além disso, o empresário casado pode, SEM NECESSIDADE DE OUTORGA CONJUGAL, qualquer que seja o regime de bens, alienar os imóveis que integrem o patrimônio da empresa ou gravá-los de ônus real.',
        ],
        pontosChave: [
          '5 exceções ao regime empresarial: Sociedade Simples/Autônomo, Profissional intelectual/científico/literário/artístico, Sociedade/Empresário Rural, Sociedade de advogados e Cooperativas.',
          'Registro no Registro Público de Empresas Mercantis é obrigatório ANTES do início da atividade.',
          'Pessoa legalmente impedida que atuar como empresária responde pelas obrigações contraídas; incapaz pode CONTINUAR empresa preexistente (representado ou assistido).',
          'Sociedade entre cônjuges (entre si ou com terceiros): PERMITIDA na comunhão parcial; VEDADA na comunhão universal e na separação total.',
          'Empresário casado aliena ou grava de ônus real imóveis do patrimônio da empresa SEM outorga conjugal, em qualquer regime de bens.',
        ],
      },
      {
        id: 'matfin-estatistica',
        subtitulo: 'Matemática Financeira (Compostos, SAC, Payback) e Estatística',
        paragrafos: [
          'Juros Compostos: M = C × (1 + i)^n e J = M − C. Taxas proporcionais pertencem aos juros SIMPLES e taxas equivalentes aos juros COMPOSTOS. Se a inflação for negativa (deflação), a taxa real é MAIOR que a taxa nominal. Para prazo menor que 1 período de capitalização (0 < n < 1), o montante em juros simples supera o de juros compostos.',
          'No Sistema de Amortização Constante (SAC), a amortização mensal é fixa (A = Empréstimo ÷ n), os juros incidem sobre o saldo devedor imediatamente anterior (J_k = Saldo_{k-1} × i) e a parcela é P_k = A + J_k. No Payback Simples, somam-se os fluxos de caixa líquidos anuais (Receitas − Despesas) até recuperar o investimento inicial.',
          'Estatística e Probabilidade: a Moda é a única medida de tendência central aplicável a variáveis qualitativas; o Desvio-Padrão é a raiz quadrada da Variância (não o contrário); a Média sofre forte influência de outliers (diferente da Mediana); códigos numéricos (ex.: CEP, telefone) podem representar variáveis qualitativas. Em sorteios sem reposição, multiplicam-se as probabilidades condicionais passo a passo.',
        ],
        formulaOuExemplo: {
          titulo: 'Fórmulas-Chave de Matemática Financeira e Estatística',
          conteudo:
            'Juros Compostos: M = C · (1 + i)^n   |   Juros = M − C\n' +
            'SAC: Amortização (A) = PV ÷ n   |   Juros_k = Saldo_{k−1} · i   |   Parcela_k = A + Juros_k\n' +
            'Equação de Fisher: (1 + r) = (1 + i_nom) ÷ (1 + inflação)\n' +
            'Probabilidade sem reposição: P(A ∩ B ∩ C) = P(A) × P(B|A) × P(C|A∩B)',
        },
      },
      {
        id: 'portugues-fgv',
        subtitulo: 'Língua Portuguesa Aplicada no Estilo FGV',
        paragrafos: [
          'A FGV prioriza semântica, inferência pragmática e sintaxe funcional: deslocar advérbios restritivos como "somente" altera o foco e o sentido da frase ("Somente por meio do amor..." ≠ "...somente o homem...").',
          'Ordem direta canônica: Sujeito + Verbo + Complementos + Adjuntos (sem intercalações nem adjuntos antecipados). Atenção aos erros gramaticais clássicos: "intervir" conjuga-se como "vir" (interveio, nunca "interviu"); não há crase antes de substantivo masculino ("a crédito"); e o verbo "haver" no sentido de existir é impessoal (fica sempre no singular: "Havia muitos carros"). "Para mim" antes de vírgula seguido de infinitivo sujeito ("Para mim, trabalhar é...") está correto.',
          'Na classificação de adjetivos, distingue-se estado transitório (ex.: "Estamos sempre preocupados") de característica/qualidade inerente ("perigoso", "elástico", "valiosa").',
        ],
        pontosChave: [
          'Intervir segue "vir": a polícia INTERVEIO (jamais "interviu").',
          'Haver = existir é impessoal: "Havia muitos carros" (jamais "haviam").',
          'Antes de palavra masculina não há crase: "compras a crédito".',
        ],
      },
    ],
  },
  {
    id: 'top-novidades-edital-2026-3',
    subjectId: 'contabilidade-geral',
    ordem: 15,
    titulo: 'Novidades do Edital 03/2026: Sustentabilidade (NBC TDS/TAS), Reforma Tributária (LC 214) e Apuração de Haveres (ITP 01)',
    normaReferencia: 'NBC TDS 01 e 02 · NBC TAS 5000 · LC nº 214/2025 · ITP 01 · MCASP 11ª ed.',
    tempoLeituraMin: 11,
    resumo:
      'Reúne os normativos recentes expressamente incluídos no Anexo II do Edital CFC nº 03/2026: divulgação financeira de sustentabilidade e clima, asseguração de relatórios ESG, instituição do IBS/CBS/Imposto Seletivo, apuração de haveres na perícia e atualizações do MCASP 11ª edição.',
    secoes: [
      {
        id: 'edital26-sustentabilidade-clima',
        subtitulo: 'Sustentabilidade e Clima (NBC TDS 01 e 02) e Asseguração (NBC TAS 5000)',
        paragrafos: [
          'O Anexo II do Edital nº 03/2026 (item 10.C) exige expressamente as Normas Brasileiras de Contabilidade Técnicas para Divulgação de Informações sobre Sustentabilidade aprovadas pelo CFC em convergência às normas globais do ISSB (International Sustainability Standards Board).',
          'A NBC TDS 01 (equivalente à IFRS S1) estabelece os Requisitos Gerais para Divulgação de Informações Financeiras Relacionadas à Sustentabilidade que sejam úteis aos principais usuários de relatórios financeiros na tomada de decisões sobre fornecimento de recursos. A norma organiza as divulgações em quatro pilares centrais: Governança, Estratégia, Gestão de Riscos e Métricas e Metas.',
          'A NBC TDS 02 (equivalente à IFRS S2) trata especificamente das Divulgações Relacionadas ao Clima, exigindo informações sobre riscos climáticos — divididos em riscos físicos (eventos climáticos agudos ou crônicos) e riscos de transição (políticos, legais, tecnológicos e de mercado rumo a uma economia de baixo carbono) —, oportunidades climáticas e resiliência da estratégia da entidade a cenários climáticos.',
          'Na disciplina de Auditoria Contábil (item 11.K do Edital), consta a NBC TAS 5000 (convergida à norma internacional ISSA 5000), que disciplina os trabalhos de asseguração (tanto de asseguração limitada quanto de asseguração razoável) sobre relatórios de sustentabilidade, relato integrado e informações correlatas. Enquanto as NBC TDS regem a preparação e divulgação pela entidade, a NBC TAS 5000 rege a verificação independente pelo auditor/assegurador.',
        ],
        pontosChave: [
          'NBC TDS 01 (IFRS S1): requisitos gerais de sustentabilidade estruturados em 4 pilares — Governança, Estratégia, Gestão de Riscos e Métricas e Metas.',
          'NBC TDS 02 (IFRS S2): divulgações relacionadas ao clima (riscos físicos agudos/crônicos e riscos de transição para baixo carbono).',
          'NBC TAS 5000 (ISSA 5000): asseguração de relatórios de sustentabilidade e relato integrado (nível limitado ou razoável).',
        ],
      },
      {
        id: 'edital26-reforma-tributaria',
        subtitulo: 'Reforma Tributária sobre o Consumo — EC nº 132/2023 e LC nº 214/2025',
        paragrafos: [
          'Mantida como prioridade estratégica: o item 6.D (pág. 28) do Anexo II do Edital nº 03/2026 exige EXPLICITAMENTE a "Reforma Tributária — Lei Complementar nº 214 institui o Imposto sobre Bens e Serviços (IBS), a Contribuição Social sobre Bens e Serviços (CBS) e o Imposto Seletivo (IS) e ainda cria o Comitê Gestor do IBS e altera a legislação tributária". Apesar de recente, a norma já se encontra vigente dentro da janela do item 6.11 do edital (90 dias antes da prova de 13/12/2026).',
          'A EC nº 132/2023 incluiu o § 3º no art. 145 da Constituição Federal, consagrando expressamente 5 novos princípios orientadores do Sistema Tributário Nacional: Simplicidade, Transparência, Justiça Tributária, Cooperação e Defesa do Meio Ambiente (tema recorrente em questões de prova estilo FGV).',
          'A CBS (Contribuição Social sobre Bens e Serviços) tem competência FEDERAL e substitui as contribuições para o PIS e a Cofins. O IBS (Imposto sobre Bens e Serviços) tem competência COMPARTILHADA entre Estados, Distrito Federal e Municípios, substituindo o ICMS e o ISS, com administração coordenada pelo Comitê Gestor do IBS.',
          'O Imposto Seletivo (IS) é de competência FEDERAL e possui finalidade extrafiscal, incidindo sobre a produção, comercialização ou importação de bens e serviços prejudiciais à saúde ou ao meio ambiente (como cigarros, bebidas alcoólicas e açucaradas, veículos e bens minerais).',
          'A LC nº 214/2025 também disciplina a não cumulatividade plena do IBS e da CBS, regimes diferenciados e específicos, cesta básica nacional e mecanismos de devolução personalizada de tributos (cashback) para famílias de baixa renda, além das regras do período de transição.',
        ],
        pontosChave: [
          'Cobrança expressa no Edital nº 03/2026 (Anexo II, item 6.D, pág. 28): LC nº 214/2025 (IBS, CBS, IS e Comitê Gestor do IBS).',
          '5 princípios do Sistema Tributário Nacional (art. 145, § 3º, CF/88 — EC 132/2023): Simplicidade, Transparência, Justiça Tributária, Cooperação e Defesa do Meio Ambiente.',
          'IVA Dual: CBS (Federal — substitui PIS/COFINS) + IBS (Estados, DF e Municípios — substitui ICMS/ISS).',
          'Imposto Seletivo (IS): competência federal e caráter extrafiscal (bens/serviços prejudiciais à saúde ou ao meio ambiente).',
        ],
        formulaOuExemplo: {
          titulo: 'Mapa da Substituição Tributária — EC nº 132/2023 e LC nº 214/2025',
          conteudo:
            'Art. 145, § 3º CF/88 (EC 132/2023): Simplicidade · Transparência · Justiça Tributária · Cooperação · Defesa do Meio Ambiente\n' +
            'CBS (Federal)                    → substitui PIS e COFINS\n' +
            'IBS (Estados, DF e Municípios)   → substitui ICMS e ISS (gerido pelo Comitê Gestor do IBS)\n' +
            'IS  (Imposto Seletivo — Federal) → bens e serviços prejudiciais à saúde ou ao meio ambiente',
        },
      },
      {
        id: 'edital26-pericia-haveres-mcasp11',
        subtitulo: 'Perícia (ITP 01 — Apuração de Haveres e Lides) e MCASP 11ª Edição (2025)',
        paragrafos: [
          'Em Perícia Contábil (itens 12.D e 12.E do Edital nº 03/2026), destacam-se as espécies de lides periciais (contratos bancários/financeiros, dissolução parcial de sociedades, desapropriação, inventário/tutela/curatela, ações trabalhistas, relações condominiais, lides tributárias e societárias) e a ITP 01 — Apuração de Haveres.',
          'Na dissolução parcial de sociedades (retirada, exclusão ou falecimento de sócio), o perito observa prioritariamente o critério estipulado no contrato social. Na omissão do contrato social, aplica-se o critério legal supletivo do Balanço de Determinação (BD), no qual ativos (tangíveis e intangíveis) e passivos são mensurados a preço de saída (valor de mercado/liquidação na data-base da resolução), com transparência, rastreabilidade e notas explicativas detalhadas sobre cada ajuste entre o balanço contábil histórico e o BD.',
          'Em Contabilidade Aplicada ao Setor Público (item 3.R do Edital nº 03/2026), o referencial oficial exigido é o MCASP — 11ª edição (válida a partir do exercício de 2025), em conjunto com a Lei nº 4.320/1964, a LRF (LC nº 101/2000), as NBC TSP e as Portarias STN/SOF nº 23/2023, STN/SRPC nº 22/2023 e STN/MF nº 1.568/2023. Entre as principais atualizações do MCASP 11ª edição estão a inclusão de capítulos dedicados às NBC TSP 29 (Benefícios Sociais) e NBC TSP 30, 31 e 33 (Instrumentos Financeiros), além de atualizações sobre patrimônio cultural e procedimentos orçamentários.',
        ],
        pontosChave: [
          'ITP 01: na omissão do contrato social, a apuração de haveres usa o Balanço de Determinação a preço de saída na data da resolução.',
          'Lides periciais do Edital 03/2026: bancárias, dissolução parcial, desapropriação, inventário/tutela/curatela, trabalhistas, condominiais e tributárias/societárias.',
          'MCASP 11ª edição (vigente a partir de 2025): incorpora NBC TSP 29 (Benefícios Sociais) e NBC TSP 30, 31 e 33 (Instrumentos Financeiros).',
          'Regra do item 6.11 do Edital: valem normas e leis vigentes até 90 dias antes da prova (13/12/2026).',
        ],
      },
    ],
  },
];
