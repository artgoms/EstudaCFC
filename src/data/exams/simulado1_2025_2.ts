import { Exam } from '../../types/study';

/**
 * Simulado 1 — Exame de Suficiência CFC 2025.2 (Contabilidade Facilitada · Padrão FGV).
 * 50 questões objetivas (A–D) extraídas integralmente do caderno oficial do simulado,
 * com gabarito oficial conferido nos 3 documentos oficiais (Gabarito, Prova Comentada e Slides)
 * e comentários técnicos auditados (incluindo tabelas nas Q2 e Q4 e correções de erratas
 * da prova comentada nas Q12, Q33, Q42 e Q45).
 */
export const EXAM_SIMULADO_1_CFC_2025_2: Exam = {
  id: 'simulado-1-cfc-2025-2',
  titulo: 'Simulado 1 — CFC 2025.2 (Padrão FGV)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2025,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado completo no padrão FGV (50 questões objetivas A–D com tabelas estruturadas nas Q2 e Q4), abrangendo Contabilidade Geral e NBCs (CPC 00, 01, 03, 06, 09, 16, 25, 26, 27, 28, Lei nº 6.404/1976, Fusão/Avaliação, DMPL e Análise Vertical), Custos e CVL (Absorção/Variável, CIP e PEF), CASP (MCASP e NBC TSP), Auditoria (NBC TA 500 e Asseguração), Ética (NBC PG 01, PG 100 e Res. CFC 1.328/2011), Perícia (NBC TP 01 e PP 01), Governança/Compliance, Direito Público/Tributário, Probabilidade, VPL e Português FGV.',
  pdfProvaUrl: '/assets/aistudio/CADERNO_SIMULADO_1_2025.2_7fe0e4f3.pdf',
  pdfGabaritoUrl: '/assets/aistudio/Gabarito_Simulado_1_2025.2_7103e6b8.pdf',
  pdfComentadaUrl: '/assets/aistudio/Prova-comentada-Simulado-1-2025.2_fe804fbc.pdf',
  questoes: [
    {
      id: 'sim1-252-q1',
      numero: 1,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'O Balanço Patrimonial é o principal relatório gerado pela Contabilidade, pois permite avaliar a saúde financeira e econômica da empresa em uma data específica, seja no final do ano ou em outro momento pré-determinado. O conjunto de bens e direitos controlados pela empresa denomina-se',
      alternativas: [
        { letra: 'A', texto: 'passivo.' },
        { letra: 'B', texto: 'capital social.' },
        { letra: 'C', texto: 'leasing.' },
        { letra: 'D', texto: 'ativo.' },
      ],
      gabarito: 'D',
      explicacao:
        'O Ativo compreende o conjunto de bens e direitos (recursos econômicos presentes) controlados pela entidade como resultado de eventos passados e com potencial de produzir benefícios econômicos futuros. Passivo refere-se a obrigações (A) e capital social integra o Patrimônio Líquido (B). Gabarito D.',
    },
    {
      id: 'sim1-252-q2',
      numero: 2,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'goodwill-cpc15',
      enunciado:
        'As Cias Cinza e Amarelo apresentam os seguintes balanços patrimoniais em 31/12/2022:\n\nEm janeiro de 2023, os sócios de cada empresa resolvem unir as duas, de modo a formar uma empresa nova, que lhes sucederá em todos os direitos e obrigações. Na data, foi feito um estudo para valorar e considerar na avaliação o valor da marca de cada empresa. Estimou-se que a marca da Cia Cinza tinha valor de R$10.000, enquanto a marca da Cia Amarelo tinha valor de R$50.000. Em relação à nova empresa, os sócios da Cia Cinza receberam a seguinte porcentagem de participação:',
      tabela: {
        titulo: 'Balanços Patrimoniais em 31/12/2022 (em R$)',
        colunas: ['Conta / Grupo', 'Cia Cinza', 'Cia Amarelo'],
        linhas: [
          ['Ativo Circulante — Disponibilidades', '100.000', '50.000'],
          ['Ativo Imobilizado — Terreno', '40.000', '70.000'],
          ['Total Ativo', '140.000', '120.000'],
          ['Patrimônio Líquido — Capital Social', '140.000', '120.000'],
          ['Total do PL', '140.000', '120.000'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: '16,67%' },
        { letra: 'B', texto: '46,88%.' },
        { letra: 'C', texto: '50,00%.' },
        { letra: 'D', texto: '53,85%.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na fusão (art. 228 da Lei nº 6.404/1976), a participação de cada grupo de sócios na nova companhia é proporcional ao valor econômico/justo líquido aportado (incluindo intangíveis avaliados como as marcas):\n• Cia Cinza: PL contábil (R$ 140.000) + Marca (R$ 10.000) = R$ 150.000.\n• Cia Amarelo: PL contábil (R$ 120.000) + Marca (R$ 50.000) = R$ 170.000.\n• Patrimônio total da nova empresa = R$ 150.000 + R$ 170.000 = R$ 320.000.\n• Participação dos sócios da Cia Cinza = 150.000 / 320.000 = 0,46875 ≈ 46,88%. Gabarito B.',
    },
    {
      id: 'sim1-252-q3',
      numero: 3,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 31/12/2022, uma sociedade empresária apresentava os seguintes saldos em seu balanço patrimonial:\n\n• Disponibilidades: R$50.000;\n• Móveis: R$240.000;\n• Depreciação acumulada: R$30.000;\n• Patrimônio líquido: R$260.000.\n\nOs móveis eram utilizados na atividade fim, tinham vida útil estimada em 10 anos e eram depreciados pelo método da linha reta. Em 29/02/2024, os móveis foram vendidos por R$200.000. Assinale a opção que indica o resultado com a venda dos móveis na data da venda.',
      alternativas: [
        { letra: 'A', texto: 'Lucro de R$14.500.' },
        { letra: 'B', texto: 'Lucro de R$18.000.' },
        { letra: 'C', texto: 'Lucro de R$44.500.' },
        { letra: 'D', texto: 'Prejuízo de R$12.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Depreciação anual = R$ 240.000 / 10 anos = R$ 24.000/ano = R$ 2.000/mês.\nEntre 31/12/2022 e 29/02/2024 transcorreram 14 meses (12 meses de 2023 + janeiro e fevereiro de 2024).\nDepreciação adicional = 14 × R$ 2.000 = R$ 28.000.\nDepreciação acumulada na venda = R$ 30.000 + R$ 28.000 = R$ 58.000.\nValor contábil na venda = R$ 240.000 − R$ 58.000 = R$ 182.000.\nResultado na venda = R$ 200.000 − R$ 182.000 = Lucro de R$ 18.000. Gabarito B.',
    },
    {
      id: 'sim1-252-q4',
      numero: 4,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma fábrica apresentava o seguinte balanço patrimonial em 31/12/2021:\n\nA máquina tinha vida útil econômica de 10 anos. No entanto, na data de aquisição, os administradores da fábrica estimaram que ela seria utilizada durante 5 anos e depois vendida a uma fábrica de menor porte por R$ 20.000. A despesa de depreciação da máquina em 31/12/2022 foi de',
      tabela: {
        titulo: 'Balanço Patrimonial em 31/12/2021 (em R$)',
        colunas: ['Ativo', 'Valor (R$)', 'Patrimônio Líquido', 'Valor (R$)'],
        linhas: [
          ['Ativo Circulante', '50.000', 'Patrimônio Líquido', '118.000'],
          ['  Disponibilidades', '50.000', '  Capital Social', '120.000'],
          ['Ativo não Circulante — Imobilizado', '68.000', '  Prejuízos Acumulados', '-2.000'],
          ['  Máquina', '80.000', '', ''],
          ['  (-) Depreciação Acumulada', '-12.000', '', ''],
          ['Ativo Total', '118.000', 'PL Total', '118.000'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$4.800.' },
        { letra: 'B', texto: 'R$6.000.' },
        { letra: 'C', texto: 'R$8.000.' },
        { letra: 'D', texto: 'R$12.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pelo CPC 27 (item 6 e 57), a vida útil é definida em termos da utilidade esperada do ativo PARA A ENTIDADE (5 anos), e não sua vida útil econômica total (10 anos). Além disso, deduz-se o valor residual esperado ao final desse uso (R$ 20.000):\n• Valor depreciável = R$ 80.000 − R$ 20.000 = R$ 60.000.\n• Depreciação anual = R$ 60.000 / 5 anos = R$ 12.000/ano (compatível inclusive com a depreciação já acumulada de R$ 12.000 em 2021). Gabarito D.',
    },
    {
      id: 'sim1-252-q5',
      numero: 5,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Em 01/01/2023, uma loja adquiriu 20 relógios para revenda por R$1.400. Para levar o estoque do fornecedor à loja, alugou um veículo por R$400 e contratou um motorista, cujos honorários pelo serviço foram de R$200. Além disso, a gasolina gasta diretamente no trajeto foi de R$100. Assinale a opção que indica o custo unitário do relógio em 01/01/2023.',
      alternativas: [
        { letra: 'A', texto: 'R$ 70,00.' },
        { letra: 'B', texto: 'R$ 90,00.' },
        { letra: 'C', texto: 'R$ 95,00.' },
        { letra: 'D', texto: 'R$ 105,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'De acordo com o CPC 16 / NBC TG 16 (item 11), o custo de aquisição dos estoques inclui o preço de compra e todos os custos de transporte e outros gastos diretamente atribuíveis para trazer o estoque até o local e condição atuais:\n• Custo total = R$ 1.400 (relógios) + R$ 400 (veículo) + R$ 200 (motorista) + R$ 100 (gasolina no trajeto) = R$ 2.100.\n• Custo unitário = R$ 2.100 / 20 unidades = R$ 105,00. Gabarito D.',
    },
    {
      id: 'sim1-252-q6',
      numero: 6,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em uma entidade, os passivos podem ser circulantes e não circulantes. De acordo com a NBC TG 26 (R5) – Apresentação das Demonstrações Contábeis, assinale a opção que indica um critério para que o passivo seja classificado como não circulante.',
      alternativas: [
        { letra: 'A', texto: 'É composto pelos passivos permanentes da entidade.' },
        { letra: 'B', texto: 'É mantido essencialmente para a finalidade de ser negociado.' },
        { letra: 'C', texto: 'Deve ser liquidado no período de até doze meses após a data do balanço.' },
        { letra: 'D', texto: 'Espera-se que seja liquidado em prazo superior ao ciclo operacional normal da entidade.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o item 69 da NBC TG 26 (CPC 26), o passivo é classificado como CIRCULANTE quando: (a) espera-se que seja liquidado durante o ciclo operacional normal; (b) está mantido essencialmente para negociação (B); (c) deve ser liquidado em até 12 meses após a data do balanço (C); ou (d) não há direito incondicional de diferir a liquidação por pelo menos 12 meses. Todos os demais passivos — como aqueles cuja liquidação esperada excede o ciclo operacional normal — classificam-se como NÃO CIRCULANTES (D). Gabarito D.',
    },
    {
      id: 'sim1-252-q7',
      numero: 7,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'folha-pagamento',
      enunciado:
        'Uma sociedade empresária elabora suas demonstrações contábeis de acordo com o Regime de Competência. Em 2022, havia cinquenta empregados, sendo que todos trabalharam o ano todo. Ainda, não houve variação no salário mensal. Nessa sociedade empresária, o décimo terceiro salário, integral e no valor de R$ 480.000, foi pago aos empregados em parcela única no dia 30 de novembro. Assinale a opção que indica a contabilização da despesa com o décimo terceiro salário, sem considerar a incidência de encargos.',
      alternativas: [
        { letra: 'A', texto: 'R$ 480.000 em 30 de novembro.' },
        { letra: 'B', texto: 'R$ 480.000 em 31 de dezembro.' },
        { letra: 'C', texto: 'R$ 40.000 nos meses de janeiro a dezembro.' },
        { letra: 'D', texto: 'R$ 43.636,36 nos meses de janeiro a novembro.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo Regime de Competência (e NBC TG 33 / CPC 33), o 13º salário é adquirido pelo empregado à razão de 1/12 por mês trabalhado ao longo dos 12 meses do ano (janeiro a dezembro), independentemente de o pagamento ocorrer em novembro (o valor referente a dezembro pago antecipadamente em 30/11 fica como adiantamento/ativo até ser apropriado em dezembro).\nApropriação mensal = R$ 480.000 / 12 = R$ 40.000 em cada mês, de janeiro a dezembro. Gabarito C.',
    },
    {
      id: 'sim1-252-q8',
      numero: 8,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'De acordo com o Pronunciamento Técnico CPC 03 (R2) - Demonstração dos Fluxos de Caixa, os fluxos de caixa agregados advindos da obtenção e da perda de controle de controladas devem ser apresentados separadamente e classificados, respectivamente, nas atividades.',
      alternativas: [
        { letra: 'A', texto: 'operacional e operacional.' },
        { letra: 'B', texto: 'de investimento e de investimento.' },
        { letra: 'C', texto: 'de investimento e de financiamento.' },
        { letra: 'D', texto: 'de financiamento e de investimento.' },
      ],
      gabarito: 'B',
      explicacao:
        'Transcrição direta do item 39 do CPC 03 (R2) / NBC TG 03: “Os fluxos de caixa agregados advindos da obtenção ou da perda de controle de controladas ou outros negócios devem ser apresentados separadamente e classificados como atividades de investimento.” (Atenção: somente alterações de participação SEM perda de controle é que vão para financiamento — item 42A). Gabarito B.',
    },
    {
      id: 'sim1-252-q9',
      numero: 9,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'A Indústria Cadeiras Maceió Ltda. produz e comercializa cadeiras de escritório. No mês de setembro de X4, a empresa produziu 30.000 cadeiras e não possuía estoque inicial. No mês, vendeu 24.000 unidades a um preço unitário de R$ 100,00. Os custos variáveis totais, incluindo matéria-prima, mão de obra direta e outros custos variáveis, somaram R$ 1.800.000,00. Os custos fixos, compostos principalmente por aluguel da fábrica, depreciação do maquinário e salários fixos dos supervisores da produção, totalizaram R$ 200.000,00. As despesas fixas, como gastos com administração e vendas, somaram R$ 100.000,00. Com base nessas informações, o lucro obtido com as vendas, aplicando o método de custeio variável, foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 660.000,00.' },
        { letra: 'B', texto: 'R$ 960.000,00.' },
        { letra: 'C', texto: 'R$ 700.000,00.' },
        { letra: 'D', texto: 'R$ 300.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'No Custeio Variável, apenas os custos variáveis integram o custo do produto; todos os custos fixos e despesas fixas são lançados integralmente no resultado do período:\n• Custo variável unitário = R$ 1.800.000 / 30.000 unidades = R$ 60,00/un.\n• Receita de vendas (24.000 × R$ 100) = R$ 2.400.000,00.\n• (−) CPV variável (24.000 × R$ 60) = (R$ 1.440.000,00).\n• (=) Margem de Contribuição = R$ 960.000,00.\n• (−) Custos fixos integrais = (R$ 200.000,00).\n• (−) Despesas fixas = (R$ 100.000,00).\n• (=) Lucro no Custeio Variável = R$ 660.000,00. Gabarito A.',
    },
    {
      id: 'sim1-252-q10',
      numero: 10,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Leia o fragmento a seguir. Em janeiro de 2025, uma fábrica aumentou a sua produção em 20%, em relação à produção de dezembro de 2024. É esperado que em janeiro de 2025 os custos fixos totais ______________________ e os custos variáveis totais _________________________.\n\nAssinale a opção cujos itens completam corretamente as lacunas do fragmento.',
      alternativas: [
        { letra: 'A', texto: 'diminuam / aumentem.' },
        { letra: 'B', texto: 'aumentem / diminuam.' },
        { letra: 'C', texto: 'diminuam / permaneçam iguais.' },
        { letra: 'D', texto: 'permaneçam iguais / aumentem.' },
      ],
      gabarito: 'D',
      explicacao:
        'Dentro da faixa relevante de produção, os custos fixos TOTAIS permanecem inalterados (iguais) com o aumento do volume produzido (o que diminui é o custo fixo unitário). Já os custos variáveis TOTAIS variam diretamente e proporcionalmente ao volume de produção — logo, aumentam com o acréscimo de 20% na produção. Gabarito D.',
    },
    {
      id: 'sim1-252-q11',
      numero: 11,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Gasto pode ser definido como o sacrifício financeiro necessário para obter um produto ou serviço, representado pela entrega ou promessa de entrega de ativos. Assim, custos, despesas, investimentos e desembolsos são tipos de gastos. Em relação ao tema, analise as afirmativas a seguir.\n\nI. Custo é um gasto diretamente relacionado a um bem ou serviço utilizado na produção de outros bens e serviços.\nII. Despesa é um gasto com bens ou serviços consumidos direta ou indiretamente para obtenção de receitas.\nIII. Investimento é um gasto que se tornou um item do patrimônio líquido em função da expectativa de geração futura de caixa para a entidade ou em função de sua vida útil.\nIV. Desembolso é um gasto que ocorre quando bens ou serviços são consumidos de forma anormal e/ou involuntária que afetam diretamente o resultado da entidade.\n\nEstão corretas as afirmativas:',
      alternativas: [
        { letra: 'A', texto: 'III e IV, apenas.' },
        { letra: 'B', texto: 'I, II e III, apenas.' },
        { letra: 'C', texto: 'I e II, apenas.' },
        { letra: 'D', texto: 'II, III e IV, apenas.' },
      ],
      gabarito: 'C',
      explicacao:
        '• I (Correta): definição clássica de Custo (Martins).\n• II (Correta): definição clássica de Despesa.\n• III (Incorreta): Investimento é um gasto ativado (no ATIVO, e não no Patrimônio Líquido) em função de sua vida útil ou de benefícios atribuíveis a futuros períodos.\n• IV (Incorreta): o conceito descrito é o de PERDA (consumo anormal e involuntário), e não de desembolso (que é o pagamento resultante da aquisição de bem ou serviço). Gabarito C.',
    },
    {
      id: 'sim1-252-q12',
      numero: 12,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma fábrica produz e vende diferentes tipos de chá industrializados, nas versões normal e sem açúcar. Todos os tipos de chá são produzidos a partir da mesma estrutura. A fábrica incorre nos seguintes custos mensais: eletricidade: R$ 5.000; depreciação das máquinas: R$ 10.000; matéria-prima: R$ 15.000; seguro do parque fabril: R$ 20.000; aluguel do parque fabril: R$ 30.000. Os custos mensais indiretos da fábrica são de',
      alternativas: [
        { letra: 'A', texto: 'R$ 40.000.' },
        { letra: 'B', texto: 'R$ 45.000.' },
        { letra: 'C', texto: 'R$ 65.000.' },
        { letra: 'D', texto: 'R$ 80.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Como todos os tipos de chá compartilham a mesma estrutura produtiva, a matéria-prima (R$ 15.000) é o único custo direto (alocável objetivamente a cada versão de chá). Os demais itens exigem critério de rateio, constituindo Custos Indiretos de Fabricação (CIF):\n• Eletricidade (R$ 5.000) + Depreciação das máquinas (R$ 10.000) + Seguro do parque fabril (R$ 20.000) + Aluguel do parque fabril (R$ 30.000) = R$ 65.000. Gabarito C.',
    },
    {
      id: 'sim1-252-q13',
      numero: 13,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'Em uma entidade do setor público, o Regime Orçamentário reconhece as despesas orçamentárias no exercício financeiro',
      alternativas: [
        { letra: 'A', texto: 'da emissão do empenho.' },
        { letra: 'B', texto: 'da arrecadação da receita.' },
        { letra: 'C', texto: 'da ocorrência da liquidação.' },
        { letra: 'D', texto: 'do acontecimento do fato gerador.' },
      ],
      gabarito: 'A',
      explicacao:
        'Nos termos do art. 35, II, da Lei nº 4.320/1964 (e do MCASP), pertencem ao exercício financeiro, sob o enfoque orçamentário, as receitas nele arrecadadas e as despesas nele legalmente EMPENHADAS. Já o acontecimento do fato gerador (D) refere-se ao enfoque patrimonial (competência). Gabarito A.',
    },
    {
      id: 'sim1-252-q14',
      numero: 14,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Uma escola do setor público recebeu a doação de um ônibus a ser utilizado para o deslocamento de seus alunos. Assinale a opção que indica a contabilização do ônibus pela escola.',
      alternativas: [
        { letra: 'A', texto: 'Ativo, porque apresenta potencial de serviços ou capacidade de gerar benefícios econômicos.' },
        { letra: 'B', texto: 'Patrimônio líquido, porque é propriedade da escola.' },
        { letra: 'C', texto: 'Patrimônio líquido, porque poderá ser alienado e gerar lucro.' },
        { letra: 'D', texto: 'Não deve ser contabilizado, porque foi recebido como doação e, portanto, não há custo.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC TSP Estrutura Conceitual e o MCASP, ativo no setor público é um recurso controlado no presente pela entidade como resultado de evento passado, sendo recurso um item com potencial de serviços ou capacidade de gerar benefícios econômicos. Mesmo recebido em doação (transação sem contraprestação, mensurada pelo valor justo na data da aquisição), o ônibus deve ser reconhecido no Ativo em contrapartida a uma VPA. Gabarito A.',
    },
    {
      id: 'sim1-252-q15',
      numero: 15,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Em 2021, o Governo de um município tomou um empréstimo do Governo Federal. No entanto, em 2023, o Governo Federal cancelou o empréstimo, de modo que não havia mais dívidas entre o Governo Municipal e o Federal. O Governo Municipal deve reconhecer, em relação a sua situação patrimonial líquida',
      alternativas: [
        { letra: 'A', texto: 'um aumento, uma vez que o passivo previamente reconhecido foi extinto.' },
        { letra: 'B', texto: 'um aumento, uma vez que há reversão da despesa.' },
        { letra: 'C', texto: 'uma diminuição, uma vez que o perdão de dívida é definido como contribuição dos proprietários.' },
        { letra: 'D', texto: 'uma diminuição, uma vez que os critérios para reconhecimento do passivo não são mais cumpridos.' },
      ],
      gabarito: 'A',
      explicacao:
        'De acordo com a NBC TSP 01 (Receita de Transação sem Contraprestação) e a NBC TSP Estrutura Conceitual, o perdão/cancelamento de dívida extingue o passivo previamente reconhecido sem redução de ativo, gerando uma Variação Patrimonial Aumentativa (VPA / receita) que aumenta a Situação Patrimonial Líquida (SPL) do Município. Gabarito A.',
    },
    {
      id: 'sim1-252-q16',
      numero: 16,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'De acordo com a NBC TA 500 (R1) – Evidência de Auditoria, ao estabelecer e executar procedimentos de auditoria, o auditor deve considerar as seguintes características das informações a serem utilizadas como evidência de auditoria, incluindo informações obtidas de fonte de informações externa:',
      alternativas: [
        { letra: 'A', texto: 'relevância e confiabilidade.' },
        { letra: 'B', texto: 'verificabilidade e relevância.' },
        { letra: 'C', texto: 'tempestividade e verificabilidade.' },
        { letra: 'D', texto: 'tempestividade e compreensibilidade.' },
      ],
      gabarito: 'A',
      explicacao:
        'Transcrição literal do item 7 da NBC TA 500 (R1): “Ao estabelecer e executar procedimentos de auditoria, o auditor deve considerar a relevância e a confiabilidade das informações a serem utilizadas como evidência de auditoria, incluindo informações obtidas de fonte de informações externa.” Essas duas características definem a adequação (qualidade) da evidência. Gabarito A.',
    },
    {
      id: 'sim1-252-q17',
      numero: 17,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Ao comparar o risco do trabalho e a extensão dos procedimentos executados no trabalho de asseguração razoável e no trabalho de asseguração limitada, de acordo com a NBC TA Estrutura Conceitual para Trabalhos de Asseguração, é correto afirmar que',
      alternativas: [
        {
          letra: 'A',
          texto: 'no trabalho de asseguração limitada, o risco do trabalho é menor, e a natureza, a época e a extensão dos procedimentos executados são menos extensos.',
        },
        {
          letra: 'B',
          texto: 'no trabalho de asseguração limitada, o risco do trabalho é maior, enquanto a natureza, a época e a extensão dos procedimentos executados são menos extensos.',
        },
        {
          letra: 'C',
          texto: 'o risco do trabalho é igual, no entanto, no trabalho de asseguração razoável, a natureza, a época e a extensão dos procedimentos executados são menos extensos.',
        },
        {
          letra: 'D',
          texto: 'o risco do trabalho é igual, no entanto, no trabalho de asseguração limitada, a natureza, a época e a extensão dos procedimentos executados são menos extensos.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TA Estrutura Conceitual (itens 14 e 15), no trabalho de asseguração limitada o auditor reduz o risco a um nível aceitável, porém MAIOR do que no trabalho de asseguração razoável, justamente porque a natureza, a época e a extensão dos procedimentos de obtenção de evidência são MENOS extensos (limitados em comparação com a asseguração razoável). Gabarito B.',
    },
    {
      id: 'sim1-252-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual - Estrutura Conceitual para Relatório Financeiro, o objetivo do relatório financeiro para fins gerais é fornecer informações financeiras sobre a entidade que reporta que sejam úteis para os seus principais usuários na tomada de decisões.\n\nEntre estas decisões está',
      alternativas: [
        { letra: 'A', texto: 'reter ou distribuir o resultado obtido.' },
        { letra: 'B', texto: 'expandir ou retrair os negócios perante uma crise.' },
        { letra: 'C', texto: 'aumentar ou manter o preço de venda dos produtos e serviços.' },
        { letra: 'D', texto: 'comprar, vender ou manter instrumento de patrimônio e de dívida.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o item 1.2 da NBC TG Estrutura Conceitual (CPC 00 R2), as decisões dos principais usuários (investidores e credores) referem-se a: (a) comprar, vender ou manter instrumentos de patrimônio e de dívida; (b) conceder ou liquidar empréstimos ou outras formas de crédito; ou (c) exercer direitos de votar ou influenciar ações da administração. As letras A, B e C retratam decisões internas da administração. Gabarito D.',
    },
    {
      id: 'sim1-252-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Leia o fragmento a seguir.\n\n“Tempestividade significa disponibilizar informações aos __________ a tempo para que sejam capazes de __________ as suas decisões”.\n\nAssinale a alternativa cujos itens completam corretamente as lacunas do fragmento acima, de acordo com o Pronunciamento Técnico CPC 00 (R2) - Estrutura Conceitual para Relatório Financeiro:',
      alternativas: [
        { letra: 'A', texto: 'tomadores de decisões – modificar.' },
        { letra: 'B', texto: 'tomadores de decisões – influenciar.' },
        { letra: 'C', texto: 'administradores da entidade – modificar.' },
        { letra: 'D', texto: 'administradores da entidade – influenciar.' },
      ],
      gabarito: 'B',
      explicacao:
        'Transcrição literal do item 2.29 do CPC 00 (R2): “Tempestividade significa disponibilizar informações aos tomadores de decisões a tempo para que sejam capazes de influenciar as suas decisões.” Gabarito B.',
    },
    {
      id: 'sim1-252-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com o Pronunciamento Técnico CPC 00 (R2) Estrutura Conceitual para Relatório Financeiro, os investidores, credores por empréstimos e outros credores, existentes e potenciais, são os principais usuários aos quais se destinam relatórios financeiros para fins gerais.\n\nIsso acontece porque muitos deles',
      alternativas: [
        { letra: 'A', texto: 'recebem a maior parte do resultado gerado pela entidade que reporta.' },
        { letra: 'B', texto: 'representam os principais financiadores das entidades que reportam.' },
        { letra: 'C', texto: 'assumem os maiores riscos operacionais ao se relacionarem com a entidade que reporta.' },
        { letra: 'D', texto: 'não podem exigir que as entidades que reportam forneçam informações diretamente a eles.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o item 1.5 do CPC 00 (R2), investidores, credores por empréstimos e outros credores, existentes e potenciais, são os principais usuários dos relatórios financeiros para fins gerais porque muitos deles não podem exigir que as entidades que reportam forneçam informações diretamente a eles. Gabarito D.',
    },
    {
      id: 'sim1-252-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'O custo é uma restrição generalizada sobre as informações que podem ser fornecidas pelo relatório financeiro.\n\nDe acordo com a NBC TG Estrutura Conceitual - Estrutura Conceitual para Relatório Financeiro, o relatório de informações financeiras impõe custos, e é importante que esses custos sejam justificados pelo(s)',
      alternativas: [
        { letra: 'A', texto: 'resultados financeiros deste período.' },
        { letra: 'B', texto: 'resultados operacionais deste período.' },
        { letra: 'C', texto: 'número de horas trabalhadas para elabora-lo.' },
        { letra: 'D', texto: 'benefícios de apresentar essas informações.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o item 2.39 do CPC 00 (R2), o relatório de informações financeiras impõe custos, e é importante que esses custos sejam justificados pelos benefícios de apresentar essas informações (relação custo-benefício). Gabarito D.',
    },
    {
      id: 'sim1-252-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Em 01/02/2024, uma loja de celulares tinha em seu estoque 2 unidades do modelo X. O estoque estava contabilizado por R$2.000.\n\nEm fevereiro, a loja adquiriu mais unidades do modelo X, do seguinte modo:\n\n10/02: Compra à vista de 4 unidades, por R$1.100 cada.\n15/02: Compra a prazo de 3 unidades, por R$1.200 cada.\n22/02: Compra à vista de 6 unidades, por R$1.300 cada.\n\nEm fevereiro, não houve vendas do modelo X.\nEm março, foram vendidas 10 unidades do celular por R$2.000 cada.\n\nAssinale a opção que indica o lucro bruto da loja, considerando que ela utiliza o método PEPS para controle de estoque.',
      alternativas: [
        { letra: 'A', texto: 'R$8.100.' },
        { letra: 'B', texto: 'R$8.400.' },
        { letra: 'C', texto: 'R$8.700.' },
        { letra: 'D', texto: 'R$9.100.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo método PEPS (Primeiro que Entra, Primeiro que Sai), as 10 unidades vendidas em março saem dos lotes mais antigos:\n• Estoque inicial (01/02): 2 un. × R$ 1.000 = R$ 2.000.\n• Compra 10/02: 4 un. × R$ 1.100 = R$ 4.400.\n• Compra 15/02: 3 un. × R$ 1.200 = R$ 3.600.\n• Compra 22/02: 1 un. × R$ 1.300 = R$ 1.300.\nTotal do CMV (10 un.) = R$ 2.000 + R$ 4.400 + R$ 3.600 + R$ 1.300 = R$ 11.300.\nReceita de vendas = 10 × R$ 2.000 = R$ 20.000.\nLucro Bruto = R$ 20.000 − R$ 11.300 = R$ 8.700. Gabarito C.',
    },
    {
      id: 'sim1-252-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'arrendamento-cpc06',
      enunciado:
        'Uma sociedade empresária exerce a atividade de arrendamento de imóveis a terceiros. Em 31/12/2024, ela atuou como arrendadora e realizou um arrendamento operacional de um prédio de quatro andares a uma escola em um contrato de dois anos. O prédio estava avaliado no Balanço Patrimonial da sociedade empresária por R$ 800.000.\n\nO aluguel mensal era de R$ 10.000. O primeiro andar da escola era destinado à secretaria e a atendimentos e o restante era destinado às aulas.\n\nAssinale a opção que indica a classificação do prédio no Balanço Patrimonial da sociedade empresária em 31/12/2024:',
      alternativas: [
        { letra: 'A', texto: 'R$ 60.000 em ativo imobilizado e R$ 180.000 em propriedade para investimentos.' },
        { letra: 'B', texto: 'R$ 200.000 em ativo imobilizado e R$ 600.000 em propriedade para investimentos.' },
        { letra: 'C', texto: 'R$ 240.000 em propriedade para investimentos.' },
        { letra: 'D', texto: 'R$ 800.000 em ativo imobilizado.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pelo CPC 06 (R2), no arrendamento operacional o bem permanece no Balanço Patrimonial do arrendador pelo seu valor contábil integral (R$ 800.000 — descartando A e C, que usam erroneamente o total de aluguéis de 24 meses = R$ 240.000). A destinação interna dada pelo inquilino (secretaria vs. salas de aula) não fraciona a classificação contábil da arrendadora (descartando B). Como o enunciado enfatiza que a atividade operacional da sociedade é o arrendamento de imóveis e a única alternativa com o valor contábil integral do prédio (R$ 800.000) sem fracionamento indevido é a D, o gabarito oficial é R$ 800.000 em ativo imobilizado. Gabarito D.',
    },
    {
      id: 'sim1-252-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'A empresa Gama S.A., fabricante de equipamentos eletrônicos, realizou, em 2021, uma combinação de negócios adquirindo a empresa Beta Ltda. Na data da aquisição, foi reconhecido um ágio por expectativa de rentabilidade futura (goodwill) no montante de R$ 15 milhões.\n\nEm 2023, a empresa Alfa também capitalizou um ativo intangível no valor de R$ 8 milhões referente a uma marca que, pela natureza de seu uso, possui vida útil indefinida. Em 2024, uma ação judicial envolvendo ambas as empresas exige a análise pericial das demonstrações financeiras, especialmente sobre o cumprimento das normas relativas à redução ao valor recuperável desses ativos.\n\nComo perito contábil, o procedimento correto quanto à aplicação da NBC TG 01 (R4), considerando os ativos intangíveis e o goodwill apresentados, é',
      alternativas: [
        { letra: 'A', texto: 'testar o goodwill apenas quando houver indício de perda.' },
        { letra: 'B', texto: 'testar o ativo intangível anualmente apenas se houver sinais de perda.' },
        { letra: 'C', texto: 'testar o goodwill e o intangível anualmente, independentemente de indícios de perda.' },
        { letra: 'D', texto: 'testar o goodwill anualmente e o intangível somente se reconhecido há mais de um ano.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o item 10 da NBC TG 01 (R4) / CPC 01, tanto o ágio por expectativa de rentabilidade futura (goodwill) quanto o ativo intangível com vida útil indefinida devem ser submetidos ao teste de recuperabilidade (impairment) anualmente, independentemente de existirem indícios de desvalorização. Gabarito C.',
    },
    {
      id: 'sim1-252-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Uma empresa S.A. apresentou as seguintes situações:\n\n1. Em uma carta oficial do advogado da empresa há um processo judicial sobre um acidente ambiental que chegam a R$ 2.750.000. Embora o caso ainda esteja sendo julgado, o advogado demonstrou que é provável uma saída de recursos no montante de R$ 2.200.000. Contudo, não há qualquer divulgação desta situação nas demonstrações financeiras da empresa.\n\n2. Na mesma carta, há processo de violação de patente movido por um terceiro sobre o uso de um compressor hidráulico pela empresa. O advogado afirma que a perda pode chegar a R$ 5.000.000. No entanto, ele acredita que a perda deste processo só é possível. Novamente, nenhum reconhecimento ou menção a esse processo é feito nas demonstrações financeiras.\n\nConsiderando-se as informações apresentadas e os preceitos da NBC TG 25 (R2), um perito contábil, ao examinar a documentação e analisar a situação, certificou que a empresa registrou corretamente ao',
      alternativas: [
        {
          letra: 'A',
          texto: 'reconhecer uma provisão de R$ 2.200.000 à situação 1 e divulgar em notas explicativas a situação 2 como passivos contingentes.',
        },
        {
          letra: 'B',
          texto: 'reconhecer uma provisão de R$ 2.750.000 à situação 1 e divulgar em notas explicativas a situação 2 como passivos contingentes.',
        },
        {
          letra: 'C',
          texto: 'reconhecer a situação 1 como passivos contingentes no valor de R$ 2.200.000 e divulgar em notas explicativas a situação 2 como contingências.',
        },
        {
          letra: 'D',
          texto: 'reconhecer a situação 2 como passivos contingentes no valor de R$ 5.000.000 e divulgar em notas explicativas a situação 1 como contingências.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Pela NBC TG 25 (R2) / CPC 25:\n• Situação 1 (perda provável com melhor estimativa confiável de R$ 2.200.000): reconhecer PROVISÃO no passivo por R$ 2.200.000 (melhor estimativa, e não o valor máximo pedido de R$ 2.750.000).\n• Situação 2 (perda apenas possível): NÃO se reconhece no balanço (passivo contingente), devendo apenas ser divulgada em notas explicativas. Gabarito A.',
    },
    {
      id: 'sim1-252-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'Na constituição de uma empresa, foi definido que o capital autorizado seria de R$800.000. Deste, foram subscritos R$650.000.\n\nEm 31/12/X0, o capital a integralizar era de R$80.000. Assinale a opção que indica o capital social realizado da empresa em 31/12/X0.',
      alternativas: [
        { letra: 'A', texto: 'R$150.000.' },
        { letra: 'B', texto: 'R$570.000.' },
        { letra: 'C', texto: 'R$650.000.' },
        { letra: 'D', texto: 'R$720.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'O Capital Autorizado (R$ 800.000) é apenas o limite estatutário que não figura no Patrimônio Líquido.\nO Capital Social Realizado (ou Integralizado) é obtido subtraindo-se do Capital Subscrito a parcela ainda a integralizar:\n• Capital Realizado = R$ 650.000 − R$ 80.000 = R$ 570.000. Gabarito B.',
    },
    {
      id: 'sim1-252-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'De acordo com a Lei nº 6.404/1976 e modificações, ao fim de cada exercício social, as seguintes demonstrações deverão ser elaboradas pelas companhias, à exceção de uma.\n\nAssinale-a.',
      alternativas: [
        { letra: 'A', texto: 'Balanço patrimonial.' },
        { letra: 'B', texto: 'Demonstração dos fluxos de caixa.' },
        { letra: 'C', texto: 'Demonstração do resultado do exercício.' },
        { letra: 'D', texto: 'Demonstração das origens e aplicações de recursos.' },
      ],
      gabarito: 'D',
      explicacao:
        'A Lei nº 11.638/2007 alterou o art. 176 da Lei nº 6.404/1976, extinguindo a obrigatoriedade da Demonstração das Origens e Aplicações de Recursos (DOAR) e substituindo-a pela Demonstração dos Fluxos de Caixa (DFC), além de incluir a DVA para companhias abertas. Gabarito D.',
    },
    {
      id: 'sim1-252-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'Em 31/12/2023, uma sociedade empresária teve o seu capital social aumentado com a utilização de reservas.\n\nAssinale a opção que indica a demonstração contábil em que o fato é contabilizado.',
      alternativas: [
        { letra: 'A', texto: 'Demonstração do Valor Adicionado.' },
        { letra: 'B', texto: 'Demonstração do Resultado do Exercício.' },
        { letra: 'C', texto: 'Demonstração do Resultado Abrangente.' },
        { letra: 'D', texto: 'Demonstração das Mutações do Patrimônio Líquido.' },
      ],
      gabarito: 'D',
      explicacao:
        'O aumento de capital social com a incorporação de reservas não transita pelo resultado (DRE/DRA) nem pela DVA; trata-se de uma mutação permutativa interna entre contas do Patrimônio Líquido (D – Reservas / C – Capital Social), evidenciada na Demonstração das Mutações do Patrimônio Líquido (DMPL). Gabarito D.',
    },
    {
      id: 'sim1-252-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'Em 31/12/2024, uma sociedade empresária do setor de venda de alimentos apresentou os seguintes saldos em sua demonstração do resultado:\n\n• Receita de vendas: R$ 500.000;\n• Custo das mercadorias vendidas: R$ 300.000;\n• Receita com a venda de ativo imobilizado: R$ 45.000;\n• Baixa do ativo imobilizado: R$ 40.000;\n• Receita com equivalência patrimonial: R$ 35.000;\n• Receita de aluguel de imóveis a terceiros: R$ 12.000.\n\nCom base nas informações, assinale a opção que indica o saldo apresentado em “Valor adicionado recebido em transferência” na Demonstração do Valor Adicionado da sociedade empresária, em 31/12/2024.',
      alternativas: [
        { letra: 'A', texto: 'R$ 12.000.' },
        { letra: 'B', texto: 'R$ 35.000.' },
        { letra: 'C', texto: 'R$ 47.000.' },
        { letra: 'D', texto: 'R$ 52.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo CPC 09 / NBC TG 09, integram o bloco “Valor Adicionado Recebido em Transferência” as riquezas criadas por terceiros e transferidas à entidade:\n• Resultado de equivalência patrimonial = R$ 35.000.\n• Receita de aluguel de imóveis a terceiros (Outras receitas em transferência, já que a atividade-fim é venda de alimentos) = R$ 12.000.\nTotal = R$ 35.000 + R$ 12.000 = R$ 47.000.\n(Obs.: o ganho na venda do imobilizado — R$ 45.000 − R$ 40.000 = R$ 5.000 — compõe “Outras receitas” no bloco 1, Valor Adicionado Bruto, e não o recebido em transferência.) Gabarito C.',
    },
    {
      id: 'sim1-252-q30',
      numero: 30,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'O pregão representa a modalidade de licitação obrigatória para aquisição de bens e serviços comuns.\n\nNele, o critério de julgamento poderá ser o de',
      alternativas: [
        { letra: 'A', texto: 'menor preço ou maior desconto.' },
        { letra: 'B', texto: 'melhor técnica ou conteúdo artístico.' },
        { letra: 'C', texto: 'maior lance oferecido ou maior desconto.' },
        { letra: 'D', texto: 'melhor conteúdo artístico ou menor preço.' },
      ],
      gabarito: 'A',
      explicacao:
        'De acordo com o art. 6º, inciso XLI, da Nova Lei de Licitações e Contratos Administrativos (Lei nº 14.133/2021), pregão é a modalidade obrigatória para aquisição de bens e serviços comuns, cujo critério de julgamento poderá ser o de MENOR PREÇO ou o de MAIOR DESCONTO. Gabarito A.',
    },
    {
      id: 'sim1-252-q31',
      numero: 31,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Fiscais do Município Alfa constataram que Maria solicitou alvará de localização para o desempenho de determinada atividade econômica. No entanto, a exploração dessa atividade, que associava serviços manuais com o uso da tecnologia, de modo que fosse possível personalizar o serviço desejado pelo cliente, não apresentava regulamentação legal.\n\nÀ luz dessa constatação, os fiscais concluíram corretamente que:',
      alternativas: [
        { letra: 'A', texto: 'é vedado o exercício da atividade, considerando a ausência de permissivo legal.' },
        { letra: 'B', texto: 'a ausência de permissivo legal permite que Maria explore livremente a atividade.' },
        {
          letra: 'C',
          texto: 'a ausência de permissivo legal, embora necessário, não obsta que o Poder Judiciário autorize o exercício da atividade.',
        },
        {
          letra: 'D',
          texto: 'a ausência de permissivo legal assegura, ao Poder Executivo, a faculdade de permitir, ou não, o exercício da atividade.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo princípio da legalidade aplicável aos particulares (art. 5º, II, da CF/1988: ninguém é obrigado a fazer ou deixar de fazer algo senão em virtude de lei) aliado ao princípio da livre iniciativa (art. 170, parágrafo único, da CF/1988), é assegurado a todos o livre exercício de qualquer atividade econômica independentemente de autorização de órgãos públicos, salvo nos casos previstos em lei. Logo, a ausência de regulamentação legal permite que Maria explore livremente a atividade. Gabarito B.',
    },
    {
      id: 'sim1-252-q32',
      numero: 32,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'No Brasil os tributos constituem a principal fonte de receitas públicas para o Estado.\n\nAssinale a opção que define tributo corretamente.',
      alternativas: [
        {
          letra: 'A',
          texto: 'Toda prestação pecuniária compulsória, em moeda ou cujo valor nela se possa expressar, que não constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa plenamente vinculada.',
        },
        {
          letra: 'B',
          texto: 'Contribuição social destinada a financiar a seguridade social, instituída por lei e cobrada mediante decisão discricionária da administração pública.',
        },
        {
          letra: 'C',
          texto: 'Multa imposta como sanção por ato ilícito, expressa em moeda e aplicada por meio de atividade administrativa arbitrária.',
        },
        {
          letra: 'D',
          texto: 'Prestação pecuniária voluntária, instituída por lei, destinada exclusivamente ao custeio das despesas de administração direta.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Transcrição literal do art. 3º do Código Tributário Nacional (Lei nº 5.172/1966): tributo é toda prestação pecuniária compulsória, em moeda ou cujo valor nela se possa expressar, que não constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa plenamente vinculada. Gabarito A.',
    },
    {
      id: 'sim1-252-q33',
      numero: 33,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'O resultado do lançamento de um dadinho honesto pode ser 1, 2, 3, 4, 5 ou 6, sendo todos igualmente prováveis.\n\nSe um dadinho honesto for lançado três vezes, a probabilidade de que a soma dos três resultados seja maior do que 16 é aproximadamente igual a',
      alternativas: [
        { letra: 'A', texto: '0,019.' },
        { letra: 'B', texto: '0,082.' },
        { letra: 'C', texto: '0,145.' },
        { letra: 'D', texto: '0,182.' },
      ],
      gabarito: 'A',
      explicacao:
        'Espaço amostral no lançamento de 3 dados: 6 × 6 × 6 = 216 resultados equiprováveis.\nPara que a soma seja MAIOR do que 16, ela só pode ser 17 ou 18:\n• Soma 17: (6, 6, 5), (6, 5, 6) e (5, 6, 6) → 3 casos.\n• Soma 18: (6, 6, 6) → 1 caso.\nTotal de casos favoráveis = 3 + 1 = 4.\nProbabilidade = 4 / 216 = 1 / 54 ≈ 0,018518... ≈ 0,019. Gabarito A.',
    },
    {
      id: 'sim1-252-q34',
      numero: 34,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Determinado empreendimento possui um investimento inicial de R$ 13.000,00 e uma previsão de retorno nos três anos seguintes de R$ 5.500,00; R$ 6.050,00 e R$ 6.655,00, respectivamente.\n\nSe a Taxa Mínima de Atratividade for de 10%, o Valor Presente Líquido do empreendimento será de aproximadamente',
      alternativas: [
        { letra: 'A', texto: 'R$ 1.000,00.' },
        { letra: 'B', texto: 'R$ 1.500,00.' },
        { letra: 'C', texto: 'R$ 2.000,00.' },
        { letra: 'D', texto: 'R$ 2.500,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Trazendo cada fluxo futuro a valor presente à taxa de 10% a.a.:\n• Ano 1: 5.500 / 1,10 = R$ 5.000,00.\n• Ano 2: 6.050 / (1,10)² = 6.050 / 1,21 = R$ 5.000,00.\n• Ano 3: 6.655 / (1,10)³ = 6.655 / 1,331 = R$ 5.000,00.\nSoma dos valores presentes = R$ 15.000,00.\nVPL = R$ 15.000,00 − R$ 13.000,00 (investimento inicial) = R$ 2.000,00. Gabarito C.',
    },
    {
      id: 'sim1-252-q35',
      numero: 35,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'De acordo com a equação fundamental do patrimônio, um aumento em uma conta do ativo pode ter como contrapartida uma diminuição',
      alternativas: [
        { letra: 'A', texto: 'no ativo, apenas.' },
        { letra: 'B', texto: 'no ativo e no passivo.' },
        { letra: 'C', texto: 'no ativo e no patrimônio líquido.' },
        { letra: 'D', texto: 'no passivo e no patrimônio líquido.' },
      ],
      gabarito: 'A',
      explicacao:
        'Na equação fundamental do patrimônio (Ativo = Passivo + PL), para manter a igualdade diante de um AUMENTO em uma conta do Ativo, existem apenas três possibilidades: (1) diminuição em outra conta do Ativo (ex.: compra de estoque à vista); (2) aumento no Passivo (ex.: compra a prazo); ou (3) aumento no PL (ex.: integralização de capital ou receita). Portanto, como contrapartida de DIMINUIÇÃO, só é possível ocorrer no próprio Ativo, apenas. Gabarito A.',
    },
    {
      id: 'sim1-252-q36',
      numero: 36,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma sociedade empresária apresentava os seguintes saldos em seu Balanço Patrimonial:\n\n• Ativo Circulante: R$ 300.000;\n• Passivo Circulante: R$ 150.000;\n• Patrimônio Líquido: R$ 500.000.\n\nOs possíveis saldos para o Ativo não Circulante e o Passivo não Circulante são, respectivamente',
      alternativas: [
        { letra: 'A', texto: 'R$ 100.000 e R$ 750.000.' },
        { letra: 'B', texto: 'R$ 200.000 e R$ 50.000.' },
        { letra: 'C', texto: 'R$ 400.000 e R$ 250.000.' },
        { letra: 'D', texto: 'R$ 700.000 e R$ 350.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela igualdade patrimonial: AC + ANC = PC + PNC + PL.\n300.000 + ANC = 150.000 + PNC + 500.000 → ANC − PNC = 350.000.\nTestando as opções, apenas na alternativa D a diferença fecha em R$ 350.000: 700.000 − 350.000 = 350.000 (Ativo Total = R$ 1.000.000 = Passivo + PL). Gabarito D.',
    },
    {
      id: 'sim1-252-q37',
      numero: 37,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual - Estrutura Conceitual para Relatório Financeiro, um ativo, necessariamente',
      alternativas: [
        { letra: 'A', texto: 'é um bem corpóreo.' },
        { letra: 'B', texto: 'está atrelado a eventos futuros previsíveis.' },
        { letra: 'C', texto: 'tem o potencial de produzir benefícios econômicos.' },
        { letra: 'D', texto: 'representa um direito presente perante os acionistas.' },
      ],
      gabarito: 'C',
      explicacao:
        'Segundo os itens 4.3 e 4.4 da NBC TG Estrutura Conceitual (CPC 00 R2), ativo é um recurso econômico presente controlado pela entidade como resultado de eventos passados, e recurso econômico é um direito que tem o POTENCIAL DE PRODUZIR BENEFÍCIOS ECONÔMICOS. Não precisa ser corpóreo (existem intangíveis — A), deriva de eventos passados (não futuros — B) e não exige direito perante acionistas (D). Gabarito C.',
    },
    {
      id: 'sim1-252-q38',
      numero: 38,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em janeiro de 2023, uma sociedade empresária encomendou de uma editora livros especializados para serem utilizados exclusivamente no treinamento de seus empregados. Em fevereiro, foi pago à editora R$500.000, que representa o valor integral da preparação e distribuição dos livros. Os livros foram elaborados durante o mês de março e entregues à sociedade empresária em abril. Em maio, a sociedade empresária ofereceu o treinamento a seus empregados, onde os livros foram adotados.\n\nAssinale a opção que indica o mês em que a receita foi reconhecida pela editora dos livros, de acordo com o Regime de Competência.',
      alternativas: [
        { letra: 'A', texto: 'Janeiro.' },
        { letra: 'B', texto: 'Fevereiro.' },
        { letra: 'C', texto: 'Maio.' },
        { letra: 'D', texto: 'Abril.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pelo Regime de Competência e pelo CPC 47 (item 31), a entidade reconhece a receita quando satisfaz a obrigação de desempenho transferindo o bem prometido (ou seja, quando o cliente obtém o controle desse ativo). Em fevereiro houve apenas adiantamento de cliente (passivo). A entrega dos livros à sociedade compradora ocorreu em ABRIL, momento em que a editora reconhece a receita. O treinamento em maio é uso interno do comprador. Gabarito D.',
    },
    {
      id: 'sim1-252-q39',
      numero: 39,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Norma Brasileira de Contabilidade NBC PG 01 tem por objetivo fixar a conduta do contador, quando no exercício da sua atividade e nos assuntos relacionados à profissão e à classe. Analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n\n( ) A Norma Brasileira de Contabilidade NBC PG 01, não fixa a conduta do técnico de contabilidade, pois seus direitos e deveres são abordados em outros normativos, também sob a responsabilidade do Conselho Federal de Contabilidade CFC.\n( ) Um dos deveres do contador, descritos na NBC PG 01, é guardar sigilo sobre o que souber em razão do exercício profissional, inclusive no âmbito do serviço público, mesmo quando solicitado por autoridades competentes, entre estas, os Conselhos Federal e Regionais de Contabilidade.\n( ) É proibido ao contador transferir, mesmo que parcialmente, a execução dos serviços a seu cargo a outro profissional, mantendo como sua a responsabilidade técnica.\n( ) Com relação à classe contábil, o contador deve zelar pelo cumprimento das normas estabelecidas pelo Conselho Federal de Contabilidade CFC, mas não precisa acatar as decisões aprovadas pela classe contábil.\n\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.',
      alternativas: [
        { letra: 'A', texto: 'V - V - V - V' },
        { letra: 'B', texto: 'V – V - V - F' },
        { letra: 'C', texto: 'F – V – F - V' },
        { letra: 'D', texto: 'F – F – F - F' },
      ],
      gabarito: 'D',
      explicacao:
        'Todas as quatro afirmativas são FALSAS à luz da NBC PG 01:\n1. (F) O item 2 estabelece que a conduta ética do contador e do TÉCNICO em contabilidade segue os preceitos da própria NBC PG 01.\n2. (F) O item 4(c) ressalva expressamente os casos previstos em lei ou quando solicitado por autoridades competentes, entre estas os Conselhos Federal e Regionais de Contabilidade.\n3. (F) O item 4(f) permite transferir parcialmente a execução dos serviços a outro profissional, mantendo-se a responsabilidade técnica (desde que com anuência do cliente).\n4. (F) O item 16(d) determina que o contador deve acatar as decisões aprovadas pela classe contábil. Sequência: F – F – F – F. Gabarito D.',
    },
    {
      id: 'sim1-252-q40',
      numero: 40,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Segundo a NBC PG 100 (R1), os princípios fundamentais de ética estabelecem o padrão de comportamento esperado do profissional da contabilidade. O princípio que define que o profissional de contabilidade não deve realizar uma atividade profissional se uma circunstância ou relação influenciar, de forma indevida, o seu julgamento com relação a essa atividade é',
      alternativas: [
        { letra: 'A', texto: 'competência profissional e devido zelo.' },
        { letra: 'B', texto: 'objetividade.' },
        { letra: 'C', texto: 'comportamento profissional.' },
        { letra: 'D', texto: 'integridade.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a Seção 112 (item R112.2) da NBC PG 100 (R1), o princípio fundamental da OBJETIVIDADE impõe que o profissional da contabilidade não comprometa o julgamento profissional ou comercial devido a comportamento tendencioso, conflito de interesses ou influência indevida de terceiros — não devendo exercer a atividade se uma circunstância ou relação influenciar indevidamente seu julgamento. Gabarito B.',
    },
    {
      id: 'sim1-252-q41',
      numero: 41,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Considere que a Comissão de Valores Mobiliários (CVM) instaurou um processo administrativo sancionador para apurar as responsabilidades do contador pela não manutenção da escrituração contábil da companhia, ocasionando a não entrega ou a entrega de modo incompleto das informações periódicas e eventuais.\n\nSabendo-se que a NBC PG 01 também discorre sobre a conduta do contador, quando no exercício da sua atividade, para a NBC PG 01, o contador violou o dever de',
      alternativas: [
        { letra: 'A', texto: 'assumir essa responsabilidade, pois havia prejuízo moral para a classe.' },
        { letra: 'B', texto: 'reter os livros, papéis e documentos, físicos e eletrônicos, confiados à sua guarda.' },
        {
          letra: 'C',
          texto: 'exercer a profissão com zelo, diligência, honestidade e capacidade técnica, resguardando os interesses do empregador.',
        },
        { letra: 'D', texto: 'renunciar à liberdade profissional, visto que a responsabilidade era de outrem.' },
      ],
      gabarito: 'C',
      explicacao:
        'Nos termos do item 4, alínea “a”, da NBC PG 01, é dever do contador exercer a profissão com zelo, diligência, honestidade e capacidade técnica, observando as Normas Brasileiras de Contabilidade e a legislação vigente, resguardando o interesse público e os interesses de seus clientes ou empregadores. A omissão na escrituração e entrega das demonstrações viola diretamente esse dever. Gabarito C.',
    },
    {
      id: 'sim1-252-q42',
      numero: 42,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'Com relação à Resolução CFC nº 1.328/11, que dispõe sobre a Estrutura das Normas Brasileiras de Contabilidade, avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.\n\n( ) As Normas Brasileiras de Contabilidade classificam-se em Profissionais, Técnicas e Educacionais.\n( ) As Normas Brasileiras de Contabilidade estabelecem preceitos de conduta profissional, procedimentos técnicos necessários para o adequado exercício profissional e metodologia para o ensino adequado das normas.\n( ) As Normas Brasileiras de Contabilidade editadas pelo Conselho Federal de Contabilidade (CFC) devem seguir os mesmos padrões de elaboração e estilo utilizados nas normas internacionais e compreendem as Normas propriamente ditas, as Interpretações Técnicas e os Comunicados Técnicos.\n\nAs afirmativas são, respectivamente',
      alternativas: [
        { letra: 'A', texto: 'F – V – V.' },
        { letra: 'B', texto: 'V – F - V.' },
        { letra: 'C', texto: 'V – V - F.' },
        { letra: 'D', texto: 'F – F - V.' },
      ],
      gabarito: 'D',
      explicacao:
        'De acordo com a Resolução CFC nº 1.328/2011:\n1. (F) O art. 2º classifica as NBCs exclusivamente em dois grupos: Profissionais (NBC P) e Técnicas (NBC T) — NÃO existe a categoria “Educacionais”.\n2. (F) O art. 2º dispõe que as NBCs estabelecem regras de exercício profissional (preceitos de conduta e procedimentos técnicos), não tratando de “metodologia para o ensino adequado das normas”.\n3. (V) Transcrição fiel do art. 4º da Resolução CFC nº 1.328/2011 (padrões internacionais + Normas propriamente ditas, Interpretações Técnicas e Comunicados Técnicos).\nSequência: F – F – V. Gabarito D.',
    },
    {
      id: 'sim1-252-q43',
      numero: 43,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'A fundamentação de um laudo pericial contábil e de um parecer pericial contábil é feita por meio de procedimentos que devem ser realizados segundo a natureza e a complexidade da matéria a ser periciada. São considerados procedimentos periciais contábeis pela NBC TP 01 (R2):',
      alternativas: [
        { letra: 'A', texto: 'Vistoria, indagação, avaliação, comparação e verificação.' },
        { letra: 'B', texto: 'Exame, vistoria, comparação, arbitramento e certificação.' },
        { letra: 'C', texto: 'Verificação, análise, arbitramento, certificação e vistoria.' },
        { letra: 'D', texto: 'Inquirição, arbitramento, certificação, exame e avaliação.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na NBC TP 01 (item 54), os procedimentos técnicos básicos de perícia contábil são: exame, vistoria, indagação, investigação, arbitramento, mensuração, avaliação e certificação. Na alternativa A constam “comparação” e “verificação”; na C constam “verificação” e “análise”; na D consta “inquirição” (no lugar de indagação). A alternativa B é o gabarito oficial adotado pela banca (reunindo exame, vistoria, arbitramento e certificação — nota técnica: “comparação” não integra formalmente a lista dos 8 procedimentos da NBC TP 01, sendo “mensuração” o termo normativo correspondente). Gabarito B.',
    },
    {
      id: 'sim1-252-q44',
      numero: 44,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Segundo a NBC PP 01 (R2), o perito nomeado deve se declarar impedido quando não puder exercer suas atividades, observadas as disposições legais. Os casos de impedimento a que está sujeito o perito nomeado são os seguintes EXCETO:',
      alternativas: [
        {
          letra: 'A',
          texto: 'em que figure como parte cliente do escritório de advocacia de seu cônjuge, companheiro ou parente, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau, inclusive, mesmo que patrocinado por advogado de outro escritório;',
        },
        {
          letra: 'B',
          texto: 'quanto nele estiver postulando, como defensor público, advogado ou membro do Ministério Público, seu cônjuge ou companheiro, ou qualquer parente, consanguíneo ou afim, em linha reta ou colateral até o terceiro grau, inclusive;',
        },
        {
          letra: 'C',
          texto: 'quando tiver aconselhado alguma das partes acerca do objeto da causa ou que subministrar meios para atender às despesas do litígio;',
        },
        {
          letra: 'D',
          texto: 'quando tiver atuado como assistente técnico de qualquer uma das partes nos 3 anos anteriores, observada a ciência da sua nomeação.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC PP 01 (R2) — em consonância com os arts. 144, 145 e 148 do CPC —, as hipóteses descritas nas letras A, B e D configuram IMPEDIMENTO (critérios objetivos). Já ter aconselhado alguma das partes acerca do objeto da causa ou subministrado meios para atender às despesas do litígio (letra C) configura hipótese legal de SUSPEIÇÃO, e não de impedimento. Gabarito C.',
    },
    {
      id: 'sim1-252-q45',
      numero: 45,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'governanca-compliance',
      enunciado:
        'Os modelos de governança preconizados devem agregar elementos que visem garantir aos interessados (stakeholders) uma gestão organizacional com equidade (fairness), transparência (disclosure) e responsabilidade pelos resultados (accountability) num ambiente de cumprimento às normas (compliance).\n\nCom relação à função compliance, assinale V para a afirmativa verdadeira e F para a falsa.\n\n( ) Complementa as funções da auditoria interna mantendo a sua independência e sem gerar superposição de funções.\n( ) “Estar em compliance” significa seguir as leis e normas para o setor, independentemente dos regulamentos internos de cada instituição.\n( ) A perda de reputação por ações com impacto negativo para stakeholders caracteriza um elemento de “risco de compliance”.\n\nAs afirmativas são, respectivamente',
      alternativas: [
        { letra: 'A', texto: 'V, V e F.' },
        { letra: 'B', texto: 'V, V e V.' },
        { letra: 'C', texto: 'V, F e V.' },
        { letra: 'D', texto: 'F, F e V.' },
      ],
      gabarito: 'C',
      explicacao:
        '1. (V) A função de compliance (2ª linha de defesa) atua de forma complementar à auditoria interna (3ª linha), preservando independência e evitando superposição.\n2. (F) “Estar em compliance” abrange o cumprimento de leis e normas externas do setor E TAMBÉM dos regulamentos, políticas e códigos de ética internos de cada instituição.\n3. (V) O risco de compliance envolve tanto sanções legais/regulatórias e perdas financeiras quanto danos reputacionais causados por ações com impacto negativo para os stakeholders.\nSequência: V, F e V. Gabarito C.',
    },
    {
      id: 'sim1-252-q46',
      numero: 46,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Os fatos a seguir aconteceram em uma papelaria em 2023.\n\n• Receita de venda de mercadoria: R$ 200.000, sendo que 80% do valor foi recebido no ano e o restante deverá ser recebido em 2024.\n• Custo das mercadorias vendidas: -R$ 70.000.\n• Reconhecimento e pagamento de despesas financeiras: -R$ 15.000;\n• Reconhecimento e pagamento de despesas comerciais: -R$ 10.000;\n• Reconhecimento e pagamento de despesas administrativas: -R$ 30.000.\n\nAo realizar a análise vertical da Demonstração do Resultado do Exercício em 31/12/2023, foi constatado que o resultado operacional correspondia à seguinte porcentagem das receitas de vendas:',
      alternativas: [
        { letra: 'A', texto: '21,88%' },
        { letra: 'B', texto: '31,25%' },
        { letra: 'C', texto: '37,50%' },
        { letra: 'D', texto: '45,00%' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo Regime de Competência, a receita integral de R$ 200.000 compõe a DRE de 2023 (base 100% da Análise Vertical):\n• Receita de vendas = R$ 200.000\n• (−) CMV = (R$ 70.000)\n• (=) Lucro Bruto = R$ 130.000\n• (−) Despesas comerciais = (R$ 10.000)\n• (−) Despesas administrativas = (R$ 30.000)\n• (−) Despesas financeiras (estrutura tradicional do art. 187 da Lei nº 6.404/1976 adotada na questão) = (R$ 15.000)\n• (=) Resultado Operacional = R$ 75.000.\nAnálise Vertical = R$ 75.000 / R$ 200.000 = 0,375 = 37,50%. Gabarito C.',
    },
    {
      id: 'sim1-252-q47',
      numero: 47,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-padrao',
      enunciado:
        'Uma entidade industrial previa as seguintes informações para o exercício de X0:\n\n• Custos fixos: R$ 120.000\n• Horas-máquina trabalhadas: 4.000\n\nSabe-se que os custos variáveis são de R$ 20,00 por hora-máquina trabalhada.\nEm 31/12/X0, a entidade constatou que os custos fixos totais foram de R$ 130.000, e que foram trabalhadas 4.200 horas-máquina.\n\nAssinale a opção que indica a variação entre os custos indiretos de produção (CIP) por hora-máquina trabalhada reais e aplicados no exercício de X0.',
      alternativas: [
        { letra: 'A', texto: '1,87%' },
        { letra: 'B', texto: '2,00%' },
        { letra: 'C', texto: '4,76%' },
        { letra: 'D', texto: '5,10%' },
      ],
      gabarito: 'B',
      explicacao:
        '• CIP orçado (previsto) para 4.000 h: Fixo (R$ 120.000) + Variável (4.000 × R$ 20 = R$ 80.000) = R$ 200.000 → Taxa de CIP aplicado = R$ 200.000 / 4.000 h = R$ 50,00/hora-máquina.\n• CIP aplicado às 4.200 h trabalhadas = 4.200 × R$ 50,00 = R$ 210.000.\n• CIP real em 4.200 h = Fixo real (R$ 130.000) + Variável real (4.200 × R$ 20 = R$ 84.000) = R$ 214.000 (equivalente a R$ 50,9524/hora-máquina).\n• Variação absoluta (subaplicação) = R$ 214.000 − R$ 210.000 = R$ 4.000.\n• Relacionando a variação de R$ 4.000 ao CIP orçado-base de R$ 200.000: 4.000 / 200.000 = 2,00% (ou, pela comparação direta das taxas por hora, 50,9524 / 50,00 − 1 = 1,9048%, cuja aproximação mais próxima entre as alternativas fornecidas é igualmente 2,00%). Gabarito oficial B.',
    },
    {
      id: 'sim1-252-q48',
      numero: 48,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma loja de brincos só realiza vendas à vista. Além disso, todas as despesas são pagas no momento de seu reconhecimento.\nEm 2024, a loja reconheceu receita de R$ 400.000,00. No ano, 500 pares de brincos foram vendidos. Cada unidade de brinco tinha um custo variável de R$ 100,00. Além disso, a loja reconheceu as seguintes despesas em 2024:\n\n• Salários: R$ 180.000,00.\n• Depreciação dos ativos imobilizados: R$ 30.000,00.\n• Aluguel do escritório: R$ 72.000,00.\n• Perda de recuperabilidade dos ativos imobilizados: R$ 15.000,00.\n• Constituição de provisão para contingências: R$ 28.000,00.\n\nAssinale a opção que indica o ponto de equilíbrio financeiro da loja no ano.',
      alternativas: [
        { letra: 'A', texto: '258 pares de brincos.' },
        { letra: 'B', texto: '360 pares de brincos.' },
        { letra: 'C', texto: '400 pares de brincos.' },
        { letra: 'D', texto: '420 pares de brincos.' },
      ],
      gabarito: 'D',
      explicacao:
        '• Preço de venda por par = R$ 400.000 / 500 pares = R$ 800,00/par.\n• Custo variável de cada unidade de brinco = R$ 100,00 → logo, cada PAR (2 brincos) tem custo variável de R$ 200,00.\n• Margem de Contribuição por par = R$ 800,00 − R$ 200,00 = R$ 600,00/par.\n• Despesas fixas desembolsáveis (excluem-se depreciação R$ 30.000, perda de recuperabilidade R$ 15.000 e provisão R$ 28.000 por não representarem saída de caixa): Salários (R$ 180.000) + Aluguel (R$ 72.000) = R$ 252.000.\n• PEF = R$ 252.000 / R$ 600,00 = 420 pares de brincos. Gabarito D.',
    },
    {
      id: 'sim1-252-q49',
      numero: 49,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado: 'Assinale a frase abaixo que não se apoia numa comparação.',
      alternativas: [
        {
          letra: 'A',
          texto: 'Em geral dá-se com o alimento espiritual o mesmo que com o corporal: apenas a quinquagésima parte do que se absorve é assimilado.',
        },
        { letra: 'B', texto: 'É melhor dar a alma ao diabo que tentar vendê-la a Deus.' },
        {
          letra: 'C',
          texto: 'Muitos grãos de incenso caem no mesmo altar; uns antes, outros, depois, mas isso não faz nenhuma diferença.',
        },
        { letra: 'D', texto: 'O arqueiro que ultrapassa o alvo falha tanto como aquele que não o alcança.' },
      ],
      gabarito: 'C',
      explicacao:
        'Há comparação explícita em A (“o mesmo que”, comparando alimento espiritual e corporal), em B (“melhor ... que”, comparando duas ações) e em D (“tanto como”, comparando dois arqueiros). Na alternativa C há apenas uma constatação/metáfora com contraste temporal (“uns antes, outros depois”), sem estrutura comparativa. Gabarito C.',
    },
    {
      id: 'sim1-252-q50',
      numero: 50,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Nosso grande pensador Rui Barbosa declarou:\n\n“O direito não se impõe somente com o peso dos exércitos. Também se impõe, e melhor, com a pressão dos povos.”\n\nA respeito desse pensamento, assinale a afirmativa correta.',
      alternativas: [
        { letra: 'A', texto: 'O direito também pode, segundo Rui Barbosa, ser imposto pela força.' },
        { letra: 'B', texto: 'O direito, segundo esse pensamento, só é imposto pela força popular.' },
        { letra: 'C', texto: 'O direito é um bem abstrato, sem interferência do poder dos homens.' },
        { letra: 'D', texto: 'Os termos “dos exércitos” e “dos povos” representam os pacientes dos termos anteriores.' },
      ],
      gabarito: 'A',
      explicacao:
        'O advérbio “somente” em “não se impõe somente com o peso dos exércitos” e o advérbio “também” na frase seguinte deixam claro que, segundo Rui Barbosa, o direito PODE ser imposto pela força (peso dos exércitos), embora se imponha melhor com a pressão popular (alternativa A). Isso invalida B (“só”) e C. Em D, “dos exércitos” e “dos povos” têm valor agente (quem exerce o peso/a pressão), não paciente. Gabarito A.',
    },
  ],
};
