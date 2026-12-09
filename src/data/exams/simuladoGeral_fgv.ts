import { Exam } from '../../types/study';

/**
 * Simulado Geral — CFC de A a Z (Contabilidade Facilitada · Estilo FGV).
 * 50 questões objetivas extraídas integralmente do Caderno Simulado FGV (Tipo 01 Branca),
 * preservando os enunciados corretos das Q21, Q22 e Q38 (corrigindo trocas do PDF comentado),
 * normalizando a formatação das Q15 e Q32 e auditando todos os cálculos e gabaritos.
 */
export const EXAM_SIMULADO_GERAL_FGV: Exam = {
  id: 'simulado-geral-cfc-fgv',
  titulo: 'Simulado Geral — CFC de A a Z (Estilo FGV)',
  banca: 'Contabilidade Facilitada · Estilo FGV',
  ano: 2024,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado geral de 50 questões no estilo FGV (alternativas A–E e A–D) com foco forte em Contabilidade Geral, Custos, Gerencial, CASP, Matemática Financeira, Estatística, Direito, NBC TG 00, Ética/EPC, Auditoria, Perícia e Português.',
  pdfProvaUrl: '/assets/aistudio/Caderno_Simulado_FGV_8fa8eff0.pdf',
  pdfGabaritoUrl: '/assets/aistudio/Quadro_Gabarito_-_1-50_806ebec6.pdf',
  pdfComentadaUrl:
    '/assets/aistudio/Simulado_Geral_-_1-50__Questoes_com_Comentarios__v2_24b3f64f.pdf',
  questoes: [
    {
      id: 'simg-q1',
      numero: 1,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma sociedade empresária apresentava os seguintes saldos em 31/12/X0:\n• Caixa e equivalente de caixa: R$ 50.000.\n• Empréstimo a diretor com recebimento em 60 dias: R$ 25.000.\n• Receita de vendas recebida antecipadamente com prazo de realização de 70 dias: R$ 55.000.\n• Estoques previstos para serem vendidos em 120 dias: R$ 40.000,00.\n• Clientes, com recebimento em 180 dias: R$ 60.000,00.\n• Aluguel pago antecipadamente, com apropriação linear e mensal por 24 meses: R$ 48.000.\n• Terreno destinado à valorização: R$ 100.000.\n• Perdas estimadas com teste de recuperabilidade do terreno: R$ 10.000.\n• Perdas estimadas com desvalorização de estoques: R$ 4.000.\n• Perdas estimadas com crédito de liquidação duvidosa: R$ 3.000.\n\nCom base nos saldos acima, assinale a opção que indica o ativo circulante da empresa em 31/12/X0.',
      alternativas: [
        { letra: 'A', texto: 'R$ 143.000.' },
        { letra: 'B', texto: 'R$ 167.000.' },
        { letra: 'C', texto: 'R$ 174.000.' },
        { letra: 'D', texto: 'R$ 192.000.' },
        { letra: 'E', texto: 'R$ 223.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Compõem o Ativo Circulante: Caixa e equivalentes (R$ 50.000) + Estoques líquidos (R$ 40.000 − R$ 4.000 = R$ 36.000) + Clientes líquidos (R$ 60.000 − R$ 3.000 = R$ 57.000) + Aluguel pago antecipadamente relativo aos próximos 12 meses (R$ 48.000 / 24 × 12 = R$ 24.000) = R$ 167.000 (B). Pegadinhas FGV excluídas do AC: Empréstimo a diretor vai para o Ativo Não Circulante — RLP independentemente do prazo (art. 179, II, Lei 6.404/76); Receita recebida antecipadamente é Passivo Circulante; Terreno destinado à valorização (e sua perda por impairment) é Propriedade para Investimento no ANC — Investimentos.',
    },
    {
      id: 'simg-q2',
      numero: 2,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Certa entidade adquiriu um equipamento para ser utilizado no serviço de diagnóstico por imagem em 01/06/2013 e o equipamento começou a ser utilizado no mês de julho daquele ano. O equipamento só realiza um número limitado de procedimentos, por isso foi definido que sua depreciação seria pelo método das unidades produzidas. O custo de aquisição do equipamento foi de $ 490.000,00. O valor residual foi estimado em $ 10.000,00. O equipamento foi concebido para produzir um número máximo de 30.000 unidades. A entidade pretende usar o equipamento por seis anos.\nNos primeiros anos, as quantidades de procedimentos realizados foram as seguintes:\n\nAo final do exercício de 2015, o valor da depreciação acumulada no equipamento era:',
      tabela: {
        titulo: 'Procedimentos realizados por exercício',
        colunas: ['Exercício', 'Quantidade de procedimentos'],
        linhas: [
          ['2013', '2.100 unidades'],
          ['2014', '4.500 unidades'],
          ['2015', '4.800 unidades'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: '182.400,00;' },
        { letra: 'B', texto: '186.200,00;' },
        { letra: 'C', texto: '200.000,00;' },
        { letra: 'D', texto: '204.166,67;' },
        { letra: 'E', texto: '216.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo método das unidades produzidas (NBC TG 27): Valor depreciável = Custo − Valor residual = R$ 490.000 − R$ 10.000 = R$ 480.000. Taxa de depreciação por unidade = R$ 480.000 / 30.000 unidades = R$ 16,00/unidade. Total de procedimentos realizados até 31/12/2015 = 2.100 + 4.500 + 4.800 = 11.400 unidades. Depreciação acumulada = 11.400 × R$ 16,00 = R$ 182.400,00 (alternativa A).',
    },
    {
      id: 'simg-q3',
      numero: 3,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'Uma sociedade empresária apresentava o seguinte balanço patrimonial em 01/01/X0:\nEm 31/12/X0, ela apurou prejuízo de R$ 35.000 em sua Demonstração do Resultado do Exercício.\nAssinale a opção que indica a composição do patrimônio líquido após a absorção do prejuízo, além do Capital Social, que era de R$ 200.000.',
      tabela: {
        titulo: 'Balanço Patrimonial em 01/01/X0 (em R$)',
        colunas: ['Ativo Circulante', 'Valor', 'Patrimônio Líquido', 'Valor'],
        linhas: [
          ['Disponibilidades', '240.000', 'Capital Social', '200.000'],
          ['', '', 'Lucros Acumulados', '20.000'],
          ['', '', 'Reserva legal', '12.000'],
          ['', '', 'Reserva estatutária', '8.000'],
          ['Ativo Total', '240.000', 'Patrimônio Líquido Total', '240.000'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'Reserva Legal: R$ 5.000.' },
        { letra: 'B', texto: 'Reserva Estatutária: R$ 5.000.' },
        {
          letra: 'C',
          texto: 'Prejuízos Acumulados: R$ 7.000; Reserva Legal: R$ 12.000.',
        },
        {
          letra: 'D',
          texto: 'Prejuízos Acumulados: R$ 3.000; Reserva Estatutária: R$ 8.000.',
        },
        {
          letra: 'E',
          texto:
            'Prejuízos Acumulados: R$ 15.000; Reserva Legal: R$ 12.000; Reserva Estatutária: R$ 8.000.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Nos termos do art. 189, parágrafo único, da Lei nº 6.404/76, o prejuízo do exercício (R$ 35.000) será obrigatoriamente absorvido na seguinte ordem: 1º) Lucros Acumulados (absorve R$ 20.000 → resta prejuízo de R$ 15.000); 2º) Demais Reservas de Lucros — Reserva Estatutária (absorve R$ 8.000 → resta prejuízo de R$ 7.000); 3º) Reserva Legal (absorve os R$ 7.000 restantes, reduzindo seu saldo de R$ 12.000 para R$ 5.000). Assim, além do Capital Social, permanece apenas Reserva Legal de R$ 5.000 (alternativa A).',
    },
    {
      id: 'simg-q4',
      numero: 4,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'A Cia. Coração vende apontadores. Em 30/06/2017, seu estoque era avaliado em R$ 100 e era formado por vinte apontadores.\nDurante o mês de julho de 2017, a empresa realizou as seguintes operações:\n• Venda de 10 unidades de apontadores pelo valor total de R$ 110.\n• Compra de 15 unidades de apontadores pelo valor total de R$ 120.\n• Compra de 20 unidades de apontadores pelo valor total de R$ 200.\n• Venda de 30 unidades de apontadores pelo valor total de R$ 420.\n\nAssinale a opção que indica o valor aproximado do custo das mercadorias vendidas de acordo com os métodos PEPS e Custo Médio Ponderado Móvel, respectivamente, em 31/07/2017.',
      alternativas: [
        { letra: 'A', texto: 'R$ 220 e R$ 297.' },
        { letra: 'B', texto: 'R$ 220 e R$ 305.' },
        { letra: 'C', texto: 'R$ 270 e R$ 297.' },
        { letra: 'D', texto: 'R$ 270 e R$ 305.' },
        { letra: 'E', texto: 'R$ 500 e R$ 530.' },
      ],
      gabarito: 'C',
      explicacao:
        'Estoque inicial: 20 un × R$ 5 = R$ 100.\n• PEPS: 1ª venda (10 un) = 10 × R$ 5 = R$ 50 (restam 10 un a R$ 5). Entram 15 un a R$ 8 (R$ 120) e 20 un a R$ 10 (R$ 200). 2ª venda (30 un) = 10×5 (50) + 15×8 (120) + 5×10 (50) = R$ 220. CMV total PEPS = R$ 50 + R$ 220 = R$ 270.\n• Custo Médio Ponderado Móvel: 1ª venda (10 un) = R$ 50 (saldo: 10 un = R$ 50). Após 1ª compra (+15 un / +120): 25 un = R$ 170. Após 2ª compra (+20 un / +200): 45 un = R$ 370 (custo médio = R$ 370/45 ≈ R$ 8,2222/un). 2ª venda (30 un) = 30 × 8,2222 = R$ 246,67. CMV total CMP = R$ 50 + R$ 246,67 = R$ 296,67 ≈ R$ 297. Gabarito: C.',
    },
    {
      id: 'simg-q5',
      numero: 5,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'A Cia. X vende roupas. A sociedade empresária não é contribuinte do IPI, mas é contribuinte dos impostos estaduais e municipais. Em 31/12/2017, ela apresentava os seguintes saldos:\n• vendas brutas de vendas: R$ 200.000;\n• comissão de vendas: R$ 20.000;\n• devolução de vendas: R$ 10.000;\n• custo das mercadorias vendidas: R$ 120.000;\n• devolução de compras: R$ 15.000;\n• ajuste a valor presente de contas a pagar: R$ 5.000;\n• ajuste a valor presente de clientes: R$ 12.000;\n• ICMS sobre vendas: R$ 40.000;\n• IPI nas compras: R$ 30.000;\n• despesas com salários: R$ 35.000;\n• perdas estimadas para créditos de liquidação duvidosa: R$ 10.000;\n• perdas com a redução do valor dos estoques: R$ 4.000.\n\nCom base nos dados acima, assinale a opção que indica o valor da Receita Líquida de Vendas da Cia. X, em 31/12/2017.',
      alternativas: [
        { letra: 'A', texto: 'R$ 18.000.' },
        { letra: 'B', texto: 'R$ 70.000.' },
        { letra: 'C', texto: 'R$ 118.000.' },
        { letra: 'D', texto: 'R$ 138.000.' },
        { letra: 'E', texto: 'R$ 150.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Na estrutura da DRE (Lei 6.404/76 e CPC 12), a Receita Líquida de Vendas parte das Vendas Brutas (R$ 200.000) deduzindo apenas: Devoluções de vendas (− R$ 10.000), Tributos sobre vendas — ICMS (− R$ 40.000) e Ajuste a Valor Presente de clientes (− R$ 12.000, pois vendas a prazo devem ser reconhecidas pelo valor presente). Resultado: 200.000 − 10.000 − 40.000 − 12.000 = R$ 138.000 (alternativa D). Comissões, salários e PECLD são despesas operacionais; CMV entra depois da RLV; IPI e devolução de compras afetam estoques.',
    },
    {
      id: 'simg-q6',
      numero: 6,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'No ano de X0, uma sociedade empresária reconheceu os seguintes fatos em sua Demonstração das Mutações do Patrimônio Líquido:\n• Reconhecimento do lucro do período: R$ 800.000.\n• Reconhecimento de dividendos declarados: R$ 400.000.\n• Reconhecimento de juros sobre o capital próprio: R$ 100.000.\n• Integralização de capital social com a utilização de reserva: R$ 200.000.\n• Incorrência de gastos na emissão de ações: R$ 50.000.\n\nCom base nesses fatos, no ano de X0, o patrimônio líquido da sociedade empresária apresentou o seguinte aumento:',
      alternativas: [
        { letra: 'A', texto: 'R$ 250.000.' },
        { letra: 'B', texto: 'R$ 300.000.' },
        { letra: 'C', texto: 'R$ 400.000.' },
        { letra: 'D', texto: 'R$ 450.000.' },
        { letra: 'E', texto: 'R$ 500.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Impacto no Patrimônio Líquido: Lucro líquido (+ R$ 800.000) − Dividendos declarados (R$ 400.000) − Juros sobre Capital Próprio (R$ 100.000, tratados contabilmente como dividendos conforme ICPC 08) − Gastos na emissão de ações (R$ 50.000, conta retificadora do PL conforme CPC 08). A integralização de capital com uso de reserva (R$ 200.000) é fato permutativo dentro do próprio PL (efeito líquido zero). Aumento líquido do PL = 800.000 − 400.000 − 100.000 − 50.000 = R$ 250.000 (alternativa A).',
    },
    {
      id: 'simg-q7',
      numero: 7,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'A Cia. Branca tem participação no Capital Social da Cia. Azul.\nEm dezembro de 2016, a Cia. Azul transferiu à Cia. Branca, R$ 20.000 relativos a juros de capital próprio da empresa.\nAssinale a opção que indica a correta classificação da transação na Demonstração dos Fluxos de Caixa da Cia. Branca, dado que a sociedade empresária não divulgou nota explicativa evidenciando o tratamento contábil.',
      alternativas: [
        { letra: 'A', texto: 'Caixa e equivalente de caixa.' },
        { letra: 'B', texto: 'Atividade operacional.' },
        { letra: 'C', texto: 'Atividade de investimento.' },
        { letra: 'D', texto: 'Atividade de financiamento.' },
        { letra: 'E', texto: 'Ajuste do lucro.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pela NBC TG 03 (CPC 03, item 34A), o tratamento encorajado (regra padrão na ausência de divulgação em nota explicativa de critério alternativo) para juros, dividendos e juros sobre capital próprio (JCP) recebidos é classificá-los como fluxos de caixa das Atividades Operacionais (mnemônico encorajado: "O FOI" → recebidos = Operacional; pagos = Financiamento/Operacional). Gabarito: B.',
    },
    {
      id: 'simg-q8',
      numero: 8,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Os fluxos de caixa da Cia. Iota, durante o exercício de X1, foram os seguintes, em milhares de reais:\nDe acordo com o CPC 03 (R2): Demonstração dos Fluxos de Caixa, o menor montante pelo qual o caixa líquido consumido nas atividades de investimento da Cia. Iota poderá ser apresentado é de:',
      tabela: {
        titulo: 'Fluxos de caixa da Cia. Iota em X1 (em R$ mil)',
        colunas: ['Descrição do Fluxo', 'Valor (R$ mil)'],
        linhas: [
          ['Dividendos pagos', '(1.300)'],
          ['Emissão de ações', '28.000'],
          ['Fornecedores de matérias-primas', '(50.700)'],
          ['Juros pagos', '(1.400)'],
          ['Benefícios a empregados', '(8.800)'],
          ['Aquisição de imobilizado', '(30.000)'],
          ['Amortização de empréstimos e financiamentos', '(9.400)'],
          ['Juros recebidos', '2.700'],
          ['Vendas de mercadorias e prestação de serviços', '70.200'],
          ['Dividendos recebidos', '900'],
          ['Imposto de renda e contribuição social', '(2.400)'],
          ['Alienação de participações societárias', '2.300'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$ 24.100.000' },
        { letra: 'B', texto: 'R$ 25.000.000' },
        { letra: 'C', texto: 'R$ 26.800.000' },
        { letra: 'D', texto: 'R$ 27.700.000' },
        { letra: 'E', texto: 'R$ 30.000.000' },
      ],
      gabarito: 'A',
      explicacao:
        'Fluxos obrigatórios das Atividades de Investimento (AI): Aquisição de imobilizado (−30.000) + Alienação de participações societárias (+2.300) = −27.700. Como o CPC 03 permite alternativamente classificar Juros recebidos (+2.700) e Dividendos recebidos (+900) em AI (já que representam retornos de investimentos), para obter o MENOR caixa líquido consumido em AI incluímos ambos: −30.000 + 2.300 + 2.700 + 900 = −24.100 (milhares) = consumo de R$ 24.100.000 (alternativa A).',
    },
    {
      id: 'simg-q9',
      numero: 9,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em 01/01/2023, uma sociedade empresária adquiriu um terreno para usar em sua atividade fim por R$ 120.000. Em 31/12/2023, ela constatou que o valor justo líquido de despesas de venda do terreno era de R$ 100.000. Já o valor em uso era estimado em R$ 90.000. Na data, deve-se reconhecer, na Demonstração do Resultado do Exercício da sociedade empresária, uma:',
      alternativas: [
        { letra: 'A', texto: 'despesa financeira de R$ 20.000.' },
        { letra: 'B', texto: 'despesa financeira de R$ 30.000.' },
        { letra: 'C', texto: 'perda por desvalorização do ativo de R$ 10.000.' },
        { letra: 'D', texto: 'perda por desvalorização do ativo de R$ 20.000.' },
        { letra: 'E', texto: 'perda por desvalorização do ativo de R$ 30.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela NBC TG 01 (CPC 01 — Impairment), o Valor Recuperável (VR) é o MAIOR entre o valor justo líquido de despesas de venda (R$ 100.000) e o valor em uso (R$ 90.000) → VR = R$ 100.000. Como o Valor Contábil (R$ 120.000) supera o Valor Recuperável (R$ 100.000), reconhece-se na DRE uma perda por desvalorização do ativo de R$ 120.000 − R$ 100.000 = R$ 20.000 (alternativa D).',
    },
    {
      id: 'simg-q10',
      numero: 10,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Uma empresa apresentou cinco processos trabalhistas, da mesma natureza, julgados contra ela por juízes diferentes, em que há chances de pagamentos das indenizações reclamadas. A probabilidade de ocorrência dos desembolsos futuros é dada pela tabela a seguir.\nConsiderando-se as informações apresentadas, será necessário o reconhecimento do(a):',
      tabela: {
        titulo: 'Processos trabalhistas e probabilidade de desembolso',
        colunas: ['Processos', 'Desembolso', 'Probabilidade de ocorrência'],
        linhas: [
          ['A', 'R$ 50.000', '75%'],
          ['B', 'R$ 70.000', '15%'],
          ['C', 'R$ 20.000', '80%'],
          ['D', 'R$ 100.000', '75%'],
          ['E', 'R$ 60.000', '20%'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'passivo contingente no valor de R$ 22.500;' },
        { letra: 'B', texto: 'provisão no valor de R$ 30.200;' },
        { letra: 'C', texto: 'passivo contingente no valor de R$ 60.000;' },
        { letra: 'D', texto: 'provisão no valor de R$ 128.500;' },
        { letra: 'E', texto: 'provisão no valor de R$ 151.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela NBC TG 25 (CPC 25), passivos contingentes não são reconhecidos no balanço (eliminando A e C), e apenas obrigações com saída PROVÁVEL (> 50%) geram provisão — aqui, os processos A (75%), C (80%) e D (75%). Aplicando a ponderação pelas probabilidades (valor esperado dos processos prováveis): (R$ 50.000 × 75%) + (R$ 20.000 × 80%) + (R$ 100.000 × 75%) = R$ 37.500 + R$ 16.000 + R$ 75.000 = R$ 128.500 (alternativa D).',
    },
    {
      id: 'simg-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'O balanço patrimonial representa o valor contábil de uma sociedade empresária em um momento específico, como se fosse um retrato da empresa. Ele é composto por dois lados: no esquerdo estão os ativos da empresa; no direito são identificados os passivos e o capital dos acionistas. A definição contábil que fundamenta e descreve o balanço patrimonial é a seguinte:\n\nAtivos = Passivos + Patrimônio líquido\n\nConsidere as informações apresentadas a seguir sobre a sociedade empresária XPTO no ano de 20XX.\nNo período apresentado, os valores do Ativo Não-Circulante, do Passivo Circulante e do Patrimônio Líquido são, respectivamente:',
      tabela: {
        titulo: 'Empresa XPTO — Saldos em 20XX',
        colunas: ['Conta', 'Valor'],
        linhas: [
          ['Caixa e equivalentes', '150'],
          ['Fornecedores', '150'],
          ['Empréstimos', '200'],
          ['Ações Ordinárias', '100'],
          ['Reservas de Capital', '250'],
          ['Contas a receber', '600'],
          ['Estoques', '250'],
          ['Bens, imóveis, fábricas e equipamentos', '1.500'],
          ['Dívidas de longo prazo', '500'],
          ['Ações preferenciais', '200'],
          ['Ativos intangíveis e outros', '300'],
          ['Despesas a pagar', '50'],
          ['Impostos diferidos', '300'],
          ['Reserva de lucros', '400'],
          ['Depreciação acumulada', '800'],
          ['Ações em tesouraria', '150'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: '1000, 400 e 950.' },
        { letra: 'B', texto: '2300, 700 e 950.' },
        { letra: 'C', texto: '1000, 400 e 800.' },
        { letra: 'D', texto: '700, 700 e 950.' },
        { letra: 'E', texto: '700, 700 e 800.' },
      ],
      gabarito: 'C',
      explicacao:
        '• Ativo Não Circulante: Bens, imóveis, fábricas e equipamentos (1.500) − Depreciação acumulada (800) + Ativos intangíveis e outros (300) = 1.000.\n• Passivo Circulante: Fornecedores (150) + Empréstimos (200) + Despesas a pagar (50) = 400. (Dívidas de longo prazo 500 e Impostos diferidos 300 são Passivo Não Circulante = 800).\n• Patrimônio Líquido: Ações Ordinárias (100) + Ações Preferenciais (200) + Reservas de Capital (250) + Reserva de Lucros (400) − Ações em Tesouraria (150) = 800.\nConferência contábil: Ativo Total (AC 1.000 + ANC 1.000 = 2.000) = Passivo (400 + 800) + PL (800) = 2.000. Gabarito: C (1000, 400 e 800).',
    },
    {
      id: 'simg-q12',
      numero: 12,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Uma empresa realizou as seguintes transações com a mercadoria A no mês de junho de 2023:\n• 06/06/2023: compra de 100 unidades ao valor total de R$ 6.000,00, para pagamento em 60 dias sem juros;\n• 14/06/2023: compra de 200 unidades ao valor total de R$ 10.800,00, à vista em dinheiro;\n• 16/06/2023: compra de 400 unidades ao valor total de R$ 19.600,00, para pagamento em 90 dias sem juros. Horas após ter contabilizado esta última compra, ainda no mesmo dia, a empresa vendeu à vista, em dinheiro, 50 unidades ao valor total de R$ 4.000,00;\n• 22/06/2023: compra de 100 unidades ao valor total de R$ 4.000,00, à vista em dinheiro; e,\n• 27/06/2023: venda de 500 unidades ao valor total de R$ 45.000,00, a prazo e sem juros, para pagamento em janeiro de 2024. A empresa reconheceu, no ato desta última venda, 10% do valor total da venda como Perdas Estimadas com Créditos de Liquidação Duvidosa (PECLD).\n\nInformações adicionais:\n• A empresa utiliza o custo médio ponderado como critério para valoração de seus estoques da mercadoria A;\n• Todas as unidades adquiridas da mercadoria A foram recebidas dos fornecedores, imediatamente, no ato das respectivas compras;\n• Todas as unidades vendidas da mercadoria A foram entregues aos clientes, imediatamente, no ato das respectivas vendas;\n• O exercício social da empresa inicia-se em 1º de janeiro e encerra-se em 31 de dezembro de cada ano.\n\nConsiderando, exclusivamente, as informações apresentadas, bem como a Norma Brasileira de Contabilidade NBC TG 16 (R2) – Estoques, assinale os lançamentos contábeis corretos que deveriam ser realizados no momento do reconhecimento inicial das operações ocorridas no dia 27 de junho de 2023. Para fins de simplificação, desconsidere, ainda, quaisquer incidências de tributos em todas as informações apresentadas na questão.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'D Contas a Receber de Clientes (ANC) 45.000 / C Receita de Vendas 45.000 | D CMV 25.200 / C Estoques (AC) 25.200 | D Perdas Estimadas com Contas a Receber 4.500 / C PECLD (PNC) 4.500',
        },
        {
          letra: 'B',
          texto:
            'D Contas a Receber de Clientes (ANC) 45.000 / C Receita de Vendas 45.000 | D CMV 25.375 / C Estoques (ANC) 25.375 | D Perdas Estimadas com Contas a Receber 4.500 / C PECLD (ANC) 4.500',
        },
        {
          letra: 'C',
          texto:
            'D Contas a Receber de Clientes (AC) 40.500 / C Receita de Vendas 40.500 | D CMV 25.200 / C Estoques (AC) 25.200 | D Perdas Estimadas com Contas a Receber 4.500 / C PECLD (AC) 4.500',
        },
        {
          letra: 'D',
          texto:
            'D Contas a Receber de Clientes (AC) 45.000 / C Receita de Vendas 45.000 | D CMV 25.200 / C Estoques (AC) 25.200 | D Perdas Estimadas com Contas a Receber 4.500 / C PECLD (AC) 4.500',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Ficha de estoque pelo Custo Médio Ponderado Móvel:\n• 06/06: 100 un = R$ 6.000 (R$ 60/un)\n• 14/06: +200 un (+10.800) → 300 un = R$ 16.800 (R$ 56/un)\n• 16/06 (compra): +400 un (+19.600) → 700 un = R$ 36.400 (R$ 52/un)\n• 16/06 (venda): −50 un × R$ 52 = −R$ 2.600 → 650 un = R$ 33.800 (R$ 52/un)\n• 22/06 (compra): +100 un (+4.000) → 750 un = R$ 37.800 → custo médio = R$ 37.800 / 750 = R$ 50,40/un.\n• 27/06 (venda de 500 un por R$ 45.000, vencimento em jan/2024 → menos de 12 meses, logo Ativo Circulante): Receita = R$ 45.000 (valor integral, sem descontar PECLD); CMV = 500 × R$ 50,40 = R$ 25.200; PECLD (10% × 45.000 = R$ 4.500) como despesa no Resultado e conta retificadora do Ativo Circulante. Gabarito: D.',
    },
    {
      id: 'simg-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'mep-cpc18',
      enunciado:
        'A Usina de Estruturas Metálicas S/A possui 70% do capital social da controlada Escoando Ferrovias S/A. Em 31/12/2021, o balanço patrimonial da Usina de Estruturas Metálicas S/A registrava saldo de R$ 1.300.000,00 do investimento na controlada Escoando Ferrovias S/A, o qual era avaliado pelo Método de Equivalência Patrimonial (MEP). Durante o ano de 2022, foram contabilizados os seguintes eventos no patrimônio líquido da controlada Escoando Ferrovias S/A:\n• Lucro líquido do exercício: R$ 1.000.000,00;\n• Ajustes de avaliação patrimonial: R$ 200.000,00 (saldo credor);\n• Distribuição de dividendos: R$ 400.000,00;\n• Constituição de reservas de lucros: R$ 600.000,00.\n\nCom base, exclusivamente, nas informações apresentadas, considerando o disposto na NBC TG 18 (R3) – Investimento em Coligada, em Controlada e em Empreendimento Controlado em Conjunto, o valor da receita de equivalência patrimonial contabilizado no resultado da controladora Usina de Estruturas Metálicas S/A, no exercício de 2022, foi:',
      alternativas: [
        { letra: 'A', texto: 'R$ 420.000,00' },
        { letra: 'B', texto: 'R$ 560.000,00.' },
        { letra: 'C', texto: 'R$ 700.000,00.' },
        { letra: 'D', texto: 'R$ 840.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo Método da Equivalência Patrimonial (NBC TG 18 / CPC 18), apenas a parcela do lucro líquido da controlada transita pelo RESULTADO da investidora como Receita de Equivalência Patrimonial: 70% × R$ 1.000.000,00 = R$ 700.000,00 (alternativa C). Os Ajustes de Avaliação Patrimonial (70% × 200.000 = R$ 140.000) vão diretamente para Outros Resultados Abrangentes (PL), os dividendos reduzem o saldo do investimento (sem afetar a DRE) e a constituição de reservas de lucros é permutação interna do PL da controlada.',
    },
    {
      id: 'simg-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Para melhorar o controle e a geração de informações mais tempestivas, a Aços Planos S/A iniciou um projeto de desenvolvimento de um software para controle das etapas do processo produtivo. A Companhia incorreu nos seguintes gastos no projeto:\n• 01/03/2019 a 31/08/2019: foram gastos R$ 10.000,00 em uma fase considerada de pesquisas, na qual várias indefinições quanto à funcionalidade do software foram avaliadas;\n• 01/09/2019 a 31/01/2020: foram gastos R$ 30.000,00, mas não foi possível segregar os valores entre as fases de pesquisas e de desenvolvimento;\n• 01/02/2020 a 30/06/2020: foram gastos R$ 110.000,00 na fase de desenvolvimento do software. Nessa fase, foi comprovada a efetividade do software, bem como a geração de benefícios econômicos futuros com a sua utilização. Ainda foram gastos R$ 15.000,00 com treinamento dos funcionários do departamento de produção para a utilização do software;\n• 01/07/2020: nesta data, foi avaliado que o software estava apto e disponível para o uso. A companhia realizou teste de recuperabilidade do ativo e avaliou que o valor em uso do software era de R$ 130.000,00.\n\nA vida útil do software foi estimada em 5 anos, com valor residual de 10%, amortizado pelo método linear. Em 31/12/2022, a companhia vendeu o software para um concorrente por R$ 65.000,00, tendo em vista ter adquirido outro software. Considerando, unicamente, as informações apresentadas e o disposto na NBC TG 04 (R4), o resultado com a venda do software, em 31/12/2022, foi de:',
      alternativas: [
        { letra: 'A', texto: 'Lucro de R$ 4.500,00.' },
        { letra: 'B', texto: 'Lucro de R$ 10.000,00.' },
        { letra: 'C', texto: 'Prejuízo de R$ 3.750,00.' },
        { letra: 'D', texto: 'Prejuízo de R$ 6.500,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pela NBC TG 04 (CPC 04): gastos de pesquisa (R$ 10.000), gastos em fase indistinguível (R$ 30.000 — tratados como pesquisa) e treinamento de pessoal (R$ 15.000) são despesas do período. Apenas os R$ 110.000 da fase de desenvolvimento comprovada são ativados no Intangível. Em 01/07/2020, como o valor em uso (R$ 130.000) excede o custo (R$ 110.000), não há perda por impairment. Valor amortizável = R$ 110.000 × 90% = R$ 99.000. De 01/07/2020 a 31/12/2022 decorreram 2,5 anos (metade da vida útil de 5 anos): Amortização acumulada = R$ 99.000 × 2,5 / 5 = R$ 49.500. Valor Contábil na venda = R$ 110.000 − R$ 49.500 = R$ 60.500. Resultado na venda = R$ 65.000 − R$ 60.500 = Lucro de R$ 4.500,00 (alternativa A).',
    },
    {
      id: 'simg-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma sociedade empresária que atua exclusivamente como papelaria apresentava os seguintes saldos no Ativo, em seu Balanço Patrimonial, em 31/12/2022:\n• Disponibilidades: R$ 20.000,00;\n• Veículo “Van” utilizada no transporte de funcionários: R$ 200.000,00;\n• Seguro do veículo “Van” pago antecipadamente, apropriado mensalmente de forma linear e vigente para os dois anos seguintes: R$ 12.000,00;\n• Estoques com previsão de venda em até 90 dias: R$ 40.000,00;\n• Imóvel alugado a terceiros: R$ 80.000,00;\n• Contas a receber em 05/01/2024: R$ 60.000,00;\n• Adiantamento a diretores para recebimento em 05/06/2023: R$ 16.000,00; e,\n• Móveis utilizados no negócio da empresa: R$ 20.000,00.\n\nConsiderando, unicamente, as informações disponibilizadas e o disposto na Lei nº 6.404/1976, assinale a alternativa que indica o total do Ativo Circulante em 31/12/2022:',
      alternativas: [
        { letra: 'A', texto: 'R$ 60.000,00' },
        { letra: 'B', texto: 'R$ 66.000,00' },
        { letra: 'C', texto: 'R$ 72.000,00' },
        { letra: 'D', texto: 'R$ 82.000,00' },
      ],
      gabarito: 'B',
      explicacao:
        'No Ativo Circulante em 31/12/2022 (realizável até o término do exercício seguinte, 31/12/2023): Disponibilidades (R$ 20.000) + Seguro pago antecipadamente referente a 2023 (12 meses de 24 = R$ 6.000) + Estoques (R$ 40.000) = R$ 66.000,00 (alternativa B). Ficam no Ativo Não Circulante: Contas a receber em 05/01/2024 (após 31/12/2023 → RLP); Adiantamento a diretores (negócio não usual com administradores, art. 179, II → RLP); Imóvel alugado a terceiros (PPI → Investimentos); Van e Móveis (Imobilizado).',
    },
    {
      id: 'simg-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma indústria, optante do lucro real, apresentou as seguintes receitas, despesas e custos ao final do exercício de 2022:\n• Receita de vendas (tributável): R$ 1.000.000,00;\n• Receita de dividendos recebidos (não tributável): R$ 240.000,00;\n• Custo dos produtos vendidos (dedutível): R$ 420.000,00;\n• Despesas com provisão para processos judiciais (não dedutíveis – temporárias): R$ 100.000,00;\n• Despesas com multas de infrações fiscais (não dedutíveis): R$ 80.000,00.\n\nA indústria apresenta histórico de lucratividade e um orçamento criterioso que também prevê a apuração de lucro tributável nos próximos cinco anos. Considerando o disposto na NBC TG 32 (R4) – Tributos sobre o Lucro e considerando, para esta questão, a alíquota fixa de tributos sobre o lucro de 34%, o balanço patrimonial, em 31/12/2022, apresentará os seguintes saldos:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'Ativo fiscal diferido: R$ 0,00; Tributos sobre o lucro a recolher (passivo circulante): R$ 217.600,00.',
        },
        {
          letra: 'B',
          texto:
            'Ativo fiscal diferido: R$ 0,00; Tributos sobre o lucro a recolher (passivo circulante): R$ 197.200,00.',
        },
        {
          letra: 'C',
          texto:
            'Ativo fiscal diferido (circulante): R$ 34.000,00; Tributos sobre o lucro a recolher (passivo circulante): R$ 197.200,00.',
        },
        {
          letra: 'D',
          texto:
            'Ativo fiscal diferido (realizável a longo prazo): R$ 34.000,00; Tributos sobre o lucro a recolher (passivo circulante): R$ 197.200,00.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Lucro Contábil antes do IR/CSLL = 1.000.000 + 240.000 − 420.000 − 100.000 − 80.000 = R$ 640.000.\nApuração do Lucro Real (LALUR): 640.000 − 240.000 (dividendos não tributáveis, diferença permanente) + 80.000 (multas indedutíveis, diferença permanente) + 100.000 (provisão judicial, diferença temporária dedutível) = R$ 580.000.\n• Tributo corrente a recolher (Passivo Circulante) = 34% × R$ 580.000 = R$ 197.200,00.\n• Ativo Fiscal Diferido = 34% × R$ 100.000 (diferença temporária dedutível, havendo previsão de lucros tributáveis futuros) = R$ 34.000,00, SEMPRE classificado no Ativo Não Circulante — Realizável a Longo Prazo (NBC TG 26, item 56). Gabarito: D.',
    },
    {
      id: 'simg-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'No dia 25/10/2022, determinada empresa recebeu a quantia de R$ 270.000,00 por uma operação de venda de mercadorias. Não havendo o total de mercadorias em estoque, entregou 1/3 na data do fechamento do negócio e agendou a entrega do restante para o dia 05/01/2023. O custo total das mercadorias vendidas é de R$ 210.000,00. Desconsiderando quaisquer tipos de impostos e unicamente as informações disponibilizadas, qual o correto lançamento contábil a ser feito no dia 25/10/2022?',
      alternativas: [
        {
          letra: 'A',
          texto:
            'D Caixa 90.000 | D CMV 70.000 | C Receita de Vendas 90.000 | C Estoques 70.000',
        },
        {
          letra: 'B',
          texto:
            'D Caixa 270.000 | D CMV 70.000 | C Adiantamento de clientes 180.000 | C Receita de Vendas 90.000 | C Estoques 70.000',
        },
        {
          letra: 'C',
          texto:
            'D Caixa 270.000 | D CMV 210.000 | C Receita de Vendas 270.000 | C Estoques 210.000',
        },
        {
          letra: 'D',
          texto:
            'D Caixa 270.000 | D CMV 70.000 | D Receita Futura a Apropriar 180.000 | C Receita de Vendas 90.000 | C Estoques 70.000',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo regime de competência e pela NBC TG 47 (CPC 47), a receita e o respectivo CMV somente são reconhecidos quando transferido o controle das mercadorias (entrega). Em 25/10/2022, entraram R$ 270.000 no Caixa (D Caixa 270.000), mas apenas 1/3 foi entregue: reconhece-se Receita de Vendas de 1/3 × 270.000 = R$ 90.000 (C) e os 2/3 restantes ficam como passivo em Adiantamento de Clientes = R$ 180.000 (C). Da mesma forma, baixa-se apenas 1/3 do estoque: D CMV R$ 70.000 / C Estoques R$ 70.000 (1/3 × 210.000). Gabarito: B.',
    },
    {
      id: 'simg-q18',
      numero: 18,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Os custos de operação do transporte por ônibus podem ser divididos em fixos e variáveis de acordo com a quantidade de transporte realizado (quilometragem rodada).\nRelacione a classificação de custos fixos e variáveis aos custos apresentados a seguir.\n\n1. Custos variáveis\n2. Custos fixos\n\n( ) Combustíveis\n( ) Lubrificantes\n( ) Peças/acessórios\n( ) Mão-de-obra\n( ) Depreciação\n\nAssinale a opção que indica a relação correta na ordem apresentada.',
      alternativas: [
        { letra: 'A', texto: '1 – 1 – 2 – 2 – 2' },
        { letra: 'B', texto: '1 – 2 – 2 – 1 – 2' },
        { letra: 'C', texto: '1 – 1 – 1 – 1 – 1' },
        { letra: 'D', texto: '1 – 1 – 1 – 2 – 2' },
        { letra: 'E', texto: '2 – 1 – 1 – 1 – 2' },
      ],
      gabarito: 'D',
      explicacao:
        'Em relação à quilometragem rodada no transporte por ônibus: Combustíveis (1), Lubrificantes (1) e Peças/acessórios de reposição/desgaste (1) variam diretamente conforme a quilometragem rodada (custos variáveis). Já a Mão-de-obra dos motoristas/cobradores (salário fixo mensal — 2) e a Depreciação linear dos veículos (2) independem da quilometragem no período (custos fixos). Sequência: 1 – 1 – 1 – 2 – 2 (alternativa D).',
    },
    {
      id: 'simg-q19',
      numero: 19,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma fábrica produz 2.000 pares de sapatos ao mês. Além disso, incorre nos seguintes gastos mensais:\n• Matéria prima: R$ 24.000\n• Aluguel da fábrica: R$ 30.000\n• Aluguel do escritório: R$ 15.000\n• Salários dos funcionários da fábrica: R$ 20.000\n• Salários dos funcionários do escritório: R$ 7.000\n• Depreciação das máquinas, calculada pelo método linear: R$ 5.000\n\nAssinale a opção que indica o custo fixo incorrido pela fábrica mensalmente.',
      alternativas: [
        { letra: 'A', texto: 'R$ 37.000.' },
        { letra: 'B', texto: 'R$ 50.000.' },
        { letra: 'C', texto: 'R$ 55.000.' },
        { letra: 'D', texto: 'R$ 72.000.' },
        { letra: 'E', texto: 'R$ 77.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Apenas os gastos fixos vinculados à produção fabril são custos fixos: Aluguel da fábrica (R$ 30.000) + Salários dos funcionários da fábrica (R$ 20.000) + Depreciação linear das máquinas (R$ 5.000) = R$ 55.000 (alternativa C). Matéria-prima é custo variável; aluguel e salários do escritório são despesas fixas administrativas.',
    },
    {
      id: 'simg-q20',
      numero: 20,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-padrao',
      enunciado:
        'Uma entidade industrial previa as seguintes informações para o exercício de X0:\n• Custos fixos: R$ 120.000\n• Horas-máquina trabalhadas: 4.000\nSabe-se que os custos variáveis são de R$ 20,00 por hora-máquina trabalhada.\nEm 31/12/X0, a entidade constatou que os custos fixos totais foram de R$ 130.000, e que foram trabalhadas 4.200 horas-máquina.\nAssinale a opção que indica a variação entre os custos indiretos de produção (CIP) por hora-máquina trabalhada reais e aplicados no exercício de X0.',
      alternativas: [
        { letra: 'A', texto: '1,87%.' },
        { letra: 'B', texto: '2,00%.' },
        { letra: 'C', texto: '4,76%.' },
        { letra: 'D', texto: '5,10%.' },
        { letra: 'E', texto: '7,00%.' },
      ],
      gabarito: 'A',
      notaGabarito:
        'Gabarito auditado matematicamente para A (1,87%): o Quadro de Gabarito impresso indicou D, mas o cálculo exato entre CIP real e CIP aplicado por hora-máquina resulta em 1,87% (sobre o CIP real) / 1,90% (sobre o aplicado).',
      explicacao:
        '1) Taxa de CIP Aplicado (previsto): Custos fixos (R$ 120.000) + Custos variáveis previstos (4.000 h × R$ 20 = R$ 80.000) = R$ 200.000 → Taxa aplicada = R$ 200.000 / 4.000 h = R$ 50,00/hora-máquina.\n2) CIP Real por hora-máquina: Custos fixos reais (R$ 130.000) + Custos variáveis reais (4.200 h × R$ 20 = R$ 84.000) = R$ 214.000 → CIP real unitário = R$ 214.000 / 4.200 h = R$ 50,9524/hora-máquina.\n3) Variação entre CIP real e CIP aplicado: R$ 50,9524 − R$ 50,00 = R$ 0,9524/h (ou R$ 4.000 totais sobre 4.200 h). Em termos percentuais sobre o CIP real: 0,9524 / 50,9524 = 4.000 / 214.000 = 1,869% ≈ 1,87% (alternativa A).',
    },
    {
      id: 'simg-q21',
      numero: 21,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'Uma entidade utiliza o custeio por absorção. A entidade incorre nos seguintes custos e despesas em seu processo operacional: custos diretos, custos indiretos e despesas de vendas.\nDe acordo com o método do custeio por absorção, são alocados aos produtos',
      alternativas: [
        { letra: 'A', texto: 'os custos diretos, apenas.' },
        { letra: 'B', texto: 'os custos indiretos, apenas.' },
        { letra: 'C', texto: 'os custos diretos e indiretos, apenas.' },
        { letra: 'D', texto: 'os custos diretos e as despesas de vendas, apenas.' },
        {
          letra: 'E',
          texto: 'os custos diretos, os custos indiretos e as despesas de vendas.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'No Custeio por Absorção (único método aceito pela legislação fiscal e pelo CPC 16 para fins societários), TODOS os custos de produção — sejam diretos ou indiretos, fixos ou variáveis — são alocados aos produtos. As despesas (administrativas, de vendas e financeiras) vão diretamente para o resultado do período, nunca para os estoques (alternativa C).',
    },
    {
      id: 'simg-q22',
      numero: 22,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-padrao',
      enunciado:
        'O método de custeio que diz respeito ao valor que uma entidade fixa como meta para o período seguinte, levando em consideração as deficiências sabidamente existentes em termos de qualidade de alguns fatores como materiais, mão-de-obra e equipamentos é o',
      alternativas: [
        { letra: 'A', texto: 'custeio pleno.' },
        { letra: 'B', texto: 'custo-padrão ideal.' },
        { letra: 'C', texto: 'custo-padrão corrente.' },
        { letra: 'D', texto: 'custeio por absorção.' },
        { letra: 'E', texto: 'custeio baseado em atividades.' },
      ],
      gabarito: 'C',
      explicacao:
        'O Custo-Padrão Corrente representa a meta realista fixada pela empresa para o período seguinte levando em consideração as deficiências sabidamente existentes em materiais, mão de obra e equipamentos (C). Já o Custo-Padrão Ideal pressupõe eficiência máxima em laboratório, sem perdas ou ineficiências.',
    },
    {
      id: 'simg-q23',
      numero: 23,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Uma sociedade empresária apresentava em 31/12/X0 o seguinte balanço patrimonial:\nEm relação aos indicadores de liquidez da sociedade empresária, é correto afirmar que',
      tabela: {
        titulo: 'Balanço Patrimonial em 31/12/X0 (em R$)',
        colunas: ['Ativo', 'Valor', 'Passivo e PL', 'Valor'],
        linhas: [
          ['AC — Disponibilidades', '7.000', 'PC — Contas a pagar', '24.000'],
          ['AC — Clientes', '40.000', 'PNC — Empréstimos', '18.000'],
          ['ANC — RLP: Contas a receber', '15.000', 'PL — Capital Social', '50.000'],
          ['ANC — Imobilizado: Terrenos', '30.000', '', ''],
          ['Ativo Total', '92.000', 'Passivo + PL', '92.000'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'a liquidez geral é maior do que a liquidez seca.' },
        { letra: 'B', texto: 'a liquidez corrente é maior do que a liquidez seca.' },
        { letra: 'C', texto: 'a liquidez seca é maior do que a liquidez corrente.' },
        { letra: 'D', texto: 'a liquidez corrente é maior do que a liquidez geral.' },
        {
          letra: 'E',
          texto: 'os indicadores de liquidez seca, corrente e geral são iguais.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Calculando os índices:\n• Ativo Circulante (AC) = 7.000 + 40.000 = 47.000; Passivo Circulante (PC) = 24.000.\n• Liquidez Corrente = AC / PC = 47.000 / 24.000 = 1,96.\n• Liquidez Seca = (AC − Estoques) / PC = (47.000 − 0) / 24.000 = 1,96 (igual à LC, pois não há estoques nem despesas antecipadas!).\n• Liquidez Geral = (AC + RLP) / (PC + PNC) = (47.000 + 15.000) / (24.000 + 18.000) = 62.000 / 42.000 = 1,48.\nLogo, a liquidez corrente (1,96) é maior do que a liquidez geral (1,48) — alternativa D.',
    },
    {
      id: 'simg-q24',
      numero: 24,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'No Plano de Contas Aplicado ao Setor Público (PCASP), as contas contábeis são classificadas segundo',
      alternativas: [
        {
          letra: 'A',
          texto: 'o seu prazo de realização, ou seja, circulante e não circulante.',
        },
        {
          letra: 'B',
          texto: 'a sua categorização econômica, ou seja, corrente e de capital.',
        },
        {
          letra: 'C',
          texto:
            'a sua categorização econômica, ou seja, orçamentária e extraorçamentária.',
        },
        {
          letra: 'D',
          texto:
            'a natureza das informações que evidenciam, ou seja, orçamentária, patrimonial e de controle.',
        },
        {
          letra: 'E',
          texto:
            'a característica contábil das informações que evidenciam, ou seja, financeira, permanente e intangível.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o MCASP (Parte IV — PCASP), as contas contábeis do PCASP são estruturadas em 8 classes agrupadas conforme a natureza das informações que evidenciam: Patrimonial (classes 1 a 4), Orçamentária (classes 5 e 6) e de Controle (classes 7 e 8) — alternativa D.',
    },
    {
      id: 'simg-q25',
      numero: 25,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'Nos termos da Lei nº 4.320/1964 os resultados gerais do exercício serão demonstrados em seus balanços. É correto afirmar que o balanço orçamentário',
      alternativas: [
        { letra: 'A', texto: 'indicará o resultado patrimonial do exercício.' },
        { letra: 'B', texto: 'demonstrará o ativo e o passivo financeiro.' },
        {
          letra: 'C',
          texto:
            'demonstrará os recebimentos e os pagamentos de natureza extraorçamentária.',
        },
        {
          letra: 'D',
          texto:
            'demonstrará a receita e a despesa prevista em confronto com a realizada.',
        },
        {
          letra: 'E',
          texto:
            'evidenciará as alterações no patrimônio, resultantes da execução orçamentária.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o art. 102 da Lei nº 4.320/1964, o Balanço Orçamentário demonstrará as receitas e despesas previstas em confronto com as realizadas (alternativa D).',
    },
    {
      id: 'simg-q26',
      numero: 26,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Em 01/01/X0, uma escola do setor público adquiriu aparelhos de ar-condicionado para as salas de aula por R$ 20.000. Na ocasião, foram incorridos os seguintes gastos:\n• Frete para entrega: R$ 400\n• Material para instalação: R$ 600\n• Honorários para instalação: R$ 3.000\nOs custos de remoção dos aparelhos ao final de sua vida útil foram estimados em R$ 2.000, a valor presente. Na data, o valor justo dos aparelhos de ar-condicionado era de R$ 28.000.\n\nAssinale a opção que indica o valor contabilizado relativo aos aparelhos de ar-condicionado em 01/01/X0.',
      alternativas: [
        { letra: 'A', texto: 'R$ 20.000' },
        { letra: 'B', texto: 'R$ 21.000' },
        { letra: 'C', texto: 'R$ 24.000' },
        { letra: 'D', texto: 'R$ 26.000' },
        { letra: 'E', texto: 'R$ 28.000' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela NBC TSP 07 (Ativo Imobilizado, análoga ao CPC 27), o custo inicial de um item adquirido em transação com contraprestação compreende: preço de aquisição (R$ 20.000) + gastos diretamente atribuíveis para colocar o ativo em condições de uso [frete (R$ 400) + material de instalação (R$ 600) + honorários de instalação (R$ 3.000)] + estimativa inicial dos custos de desmontagem e remoção a valor presente (R$ 2.000) = R$ 26.000 (alternativa D). O valor justo (R$ 28.000) só seria usado se adquirido em transação sem contraprestação (doação).',
    },
    {
      id: 'simg-q27',
      numero: 27,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Determinado empreendimento possui um investimento inicial de R$ 13.000,00 e uma previsão de retorno nos três anos seguintes de R$ 5.500,00; R$ 6.050,00 e R$ 6.655,00, respectivamente.\nSe a Taxa Mínima de Atratividade for de 10%, o Valor Presente Líquido do empreendimento será de aproximadamente:',
      alternativas: [
        { letra: 'A', texto: 'R$ 1.000,00;' },
        { letra: 'B', texto: 'R$ 1.500,00;' },
        { letra: 'C', texto: 'R$ 2.000,00;' },
        { letra: 'D', texto: 'R$ 2.500,00;' },
        { letra: 'E', texto: 'R$ 3.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Trazendo cada fluxo de caixa a valor presente à taxa TMA de 10% a.a.:\n• Ano 1: 5.500 / 1,10 = R$ 5.000,00\n• Ano 2: 6.050 / (1,10)² = 6.050 / 1,21 = R$ 5.000,00\n• Ano 3: 6.655 / (1,10)³ = 6.655 / 1,331 = R$ 5.000,00\nSoma dos valores presentes = R$ 15.000,00.\nVPL = R$ 15.000,00 − R$ 13.000,00 (investimento inicial) = R$ 2.000,00 (alternativa C).',
    },
    {
      id: 'simg-q28',
      numero: 28,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Considere o seguinte conjunto de n = 5 observações relativas a determinada variável:\n\n8, 3, 11, 1, 7.\n\nEm relação a esses dados, avalie as seguintes afirmativas:\nI. A média é igual a 7.\nII. A mediana é igual a 6.\nIII. A variância é igual a 16.\n\nEstá correto apenas o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I.' },
        { letra: 'B', texto: 'III.' },
        { letra: 'C', texto: 'I e II.' },
        { letra: 'D', texto: 'I e III.' },
        { letra: 'E', texto: 'II e III.' },
      ],
      gabarito: 'B',
      explicacao:
        'Ordenando o conjunto (rol): 1, 3, 7, 8, 11.\n• I (Falsa): Média = (1 + 3 + 7 + 8 + 11) / 5 = 30 / 5 = 6 (e não 7).\n• II (Falsa): Mediana (elemento central, 3º termo) = 7 (e não 6).\n• III (Verdadeira): Soma dos quadrados dos desvios em relação à média 6: (1−6)² + (3−6)² + (7−6)² + (8−6)² + (11−6)² = 25 + 9 + 1 + 4 + 25 = 64. Variância amostral = 64 / (n − 1) = 64 / 4 = 16. Logo, apenas III está correta (alternativa B).',
    },
    {
      id: 'simg-q29',
      numero: 29,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'O lançamento tributário é o procedimento por meio do qual se constitui o crédito tributário. Quando a legislação tributária de um ente federado atribui ao sujeito passivo o dever de antecipar o pagamento de certo tributo sem prévio exame do Fisco, a modalidade de lançamento considerada será',
      alternativas: [
        { letra: 'A', texto: 'de ofício.' },
        { letra: 'B', texto: 'direto.' },
        { letra: 'C', texto: 'por declaração.' },
        { letra: 'D', texto: 'por arbitramento.' },
        { letra: 'E', texto: 'por homologação.' },
      ],
      gabarito: 'E',
      explicacao:
        'Conforme o art. 150 do Código Tributário Nacional (CTN), o lançamento por homologação (ou autolançamento) ocorre quanto aos tributos cuja legislação atribua ao sujeito passivo o dever de antecipar o pagamento sem prévio exame da autoridade administrativa (ex.: ICMS, IPI, IR, PIS/COFINS) — alternativa E.',
    },
    {
      id: 'simg-q30',
      numero: 30,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Os princípios da Administração Pública, expressos na Constituição Federal, são responsáveis por orientar as atuações do Estado, buscando criar um balizamento para uma maneira adequada de se administrar entes públicos.\nAcerca desses princípios, assinale a afirmativa correta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'O fato de o governador colocar seu nome em um complexo poliesportivo, construído em sua gestão, representa uma violação ao princípio da publicidade.',
        },
        {
          letra: 'B',
          texto:
            'A realização de ato da administração pública não autorizado nem proibido por lei, conforme vontade pessoal, viola o princípio da legalidade.',
        },
        {
          letra: 'C',
          texto:
            'A imposição de uma multa desproporcional representa uma violação ao princípio da eficiência.',
        },
        {
          letra: 'D',
          texto:
            'A conduta antiética e desonesta de um agente público, ainda que legal, viola o princípio da segurança jurídica.',
        },
        {
          letra: 'E',
          texto:
            'A nomeação de novos servidores públicos, por meio de concurso público, mas com o edital prevendo prova oral, afronta o princípio da impessoalidade.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'No Direito Administrativo (art. 37 da CF/88), enquanto ao particular é lícito fazer tudo que a lei não proíbe, à Administração Pública somente é permitido agir quando a lei expressamente autoriza ou determina (legalidade estrita) — logo, agir sem autorização legal segundo vontade pessoal viola a legalidade (B). Erros das demais: (A) viola a impessoalidade; (C) viola proporcionalidade/razoabilidade; (D) viola a moralidade; (E) prova oral prevista em edital com critérios objetivos não viola a impessoalidade.',
    },
    {
      id: 'simg-q31',
      numero: 31,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-empresarial',
      enunciado:
        'Analise as seguintes afirmativas sobre o registro do empresário.\n\nI. O registro de empresário deve ser feito, antes do início de sua atividade, na Delegacia local do Departamento de Registro Empresarial e Integração.\nII. Ao empresário registrado é dispensável a inscrição de filial, sucursal ou agência situada em lugar sujeito à jurisdição de outro Registro Público de Empresas Mercantis.\nIII. Caso venha a admitir sócio(s), o empresário poderá solicitar ao Registro Público de Empresas Mercantis a transformação de seu registro de empresário para o de sociedade empresária, independentemente de dissolução da empresa.\n\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, II e III.' },
        { letra: 'B', texto: 'I, apenas.' },
        { letra: 'C', texto: 'III, apenas.' },
        { letra: 'D', texto: 'I e II, apenas.' },
        { letra: 'E', texto: 'II e III, apenas.' },
      ],
      gabarito: 'C',
      explicacao:
        'Segundo o Código Civil: I é incorreta — o registro é feito no Registro Público de Empresas Mercantis (Junta Comercial) da respectiva sede, e não em "Delegacia local do DREI" (art. 967); II é incorreta — se instituir filial/sucursal/agência em jurisdição de outro Registro, é OBRIGATÓRIO inscrevê-la também lá com prova da inscrição originária (art. 969); III é correta — reproduz o art. 968, § 3º, do Código Civil (transformação de empresário individual em sociedade empresária sem dissolução). Gabarito: C.',
    },
    {
      id: 'simg-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Em relação às bases de mensuração para reconhecimento dos elementos nas demonstrações contábeis, assinale a opção que indica apenas as que refletem valores de saída.',
      alternativas: [
        { letra: 'A', texto: 'Custo corrente e valor justo.' },
        { letra: 'B', texto: 'Valor justo e valor realizável.' },
        { letra: 'C', texto: 'Custo corrente e custo histórico.' },
        { letra: 'D', texto: 'Valor realizável e custo corrente.' },
        { letra: 'E', texto: 'Custo histórico e valor realizável.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TG Estrutura Conceitual (CPC 00, Capítulo 6): Custo Histórico e Custo Corrente são valores de ENTRADA (refletem preços de aquisição/assunção). Já Valor Justo, Valor em Uso/Cumprimento e Valor Realizável refletem valores de SAÍDA (preços recebidos pela venda de ativo ou pagos para liquidar passivo). Portanto, apenas a alternativa B apresenta exclusivamente valores de saída.',
    },
    {
      id: 'simg-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual - Estrutura Conceitual para Relatório Financeiro, os investidores, credores por empréstimos e outros credores, existentes e potenciais, representam os principais usuários aos quais se destinam os relatórios financeiros para fins gerais. De acordo com a norma, a administração da entidade que reporta não é considerada usuário primário, uma vez que',
      alternativas: [
        {
          letra: 'A',
          texto:
            'pode obter internamente as informações financeiras de que precisa.',
        },
        {
          letra: 'B',
          texto:
            'é a responsável direta pela elaboração destes relatórios financeiros.',
        },
        {
          letra: 'C',
          texto:
            'tem necessidades de informação diferentes e possivelmente conflitantes em relação aos demais usuários.',
        },
        {
          letra: 'D',
          texto:
            'sua necessidade é mais restrita e específica, enquanto os relatórios financeiros são mais abrangentes.',
        },
        {
          letra: 'E',
          texto:
            'trabalha com representações exatas, enquanto os relatórios financeiros baseiam-se em estimativas, julgamentos e modelos.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Segundo o item 1.9 da NBC TG Estrutura Conceitual (CPC 00), a administração da entidade que reporta também está interessada em informações financeiras sobre a entidade, mas não precisa se basear em relatórios financeiros para fins gerais porque consegue obter internamente as informações financeiras de que precisa (alternativa A).',
    },
    {
      id: 'simg-q34',
      numero: 34,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Relacione as características qualitativas de melhoria de informações financeiras úteis às suas respectivas explicações.\n\n1. Comparabilidade\n2. Capacidade de verificação\n3. Tempestividade\n4. Compreensibilidade\n\n( ) permite aos usuários identificar e compreender similaridades e diferenças entre itens.\n( ) implica em classificar, caracterizar e apresentar informações de modo claro e conciso.\n( ) significa disponibilizar informações aos tomadores de decisões a tempo para que sejam capazes de influenciar suas decisões.\n( ) ajuda a garantir aos usuários que as informações representem de forma fidedigna os fenômenos econômicos que pretendem representar.\n\nAssinale a opção que apresenta, segundo a ordem apresentada, a relação correta.',
      alternativas: [
        { letra: 'A', texto: '4 – 2 – 3 – 1.' },
        { letra: 'B', texto: '4 – 3 – 2 – 1.' },
        { letra: 'C', texto: '1 – 2 – 3 – 4.' },
        { letra: 'D', texto: '1 – 4 – 3 – 2.' },
        { letra: 'E', texto: '2 – 4 – 1 – 3.' },
      ],
      gabarito: 'D',
      explicacao:
        'Associação direta pela NBC TG Estrutura Conceitual (mnemônico CO CO TE VE): (1) Comparabilidade → identificar similaridades e diferenças; (4) Compreensibilidade → classificar, caracterizar e apresentar de modo claro e conciso; (3) Tempestividade → disponibilizar a tempo de influenciar decisões; (2) Capacidade de verificação (Verificabilidade) → ajudar a garantir representação fidedigna por observadores independentes. Ordem: 1 – 4 – 3 – 2 (alternativa D).',
    },
    {
      id: 'simg-q35',
      numero: 35,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'As receitas são aumentos nos ativos ou reduções nos passivos que resultam em aumentos no patrimônio líquido, com exceção',
      alternativas: [
        { letra: 'A', texto: 'dos ganhos.' },
        { letra: 'B', texto: 'das variações monetárias.' },
        { letra: 'C', texto: 'dos tributos sobre os lucros.' },
        { letra: 'D', texto: 'das que acontecem de modo não recorrente.' },
        {
          letra: 'E',
          texto: 'das contribuições de detentores de direitos sobre o patrimônio.',
        },
      ],
      gabarito: 'E',
      explicacao:
        'Nos termos literais do item 4.68 da NBC TG Estrutura Conceitual (CPC 00), receitas são aumentos nos ativos ou reduções nos passivos que resultam em aumentos no patrimônio líquido, EXCETO aqueles referentes a contribuições de detentores de direitos sobre o patrimônio (sócios/acionistas) — alternativa E.',
    },
    {
      id: 'simg-q36',
      numero: 36,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com o Pronunciamento Técnico CPC 00 (R2) - Estrutura Conceitual para Relatório Financeiro, entre as finalidades da Estrutura Conceitual está a de auxiliar o desenvolvimento das normas internacionais de contabilidade para que tenham base em conceitos consistentes.\nQuando um pronunciamento possui requisitos que divergem de aspectos da Estrutura Conceitual, deve-se',
      alternativas: [
        {
          letra: 'A',
          texto:
            'seguir os requisitos da Estrutura Conceitual, em detrimento ao Pronunciamento.',
        },
        {
          letra: 'B',
          texto:
            'escolher quais requisitos deseja seguir e explicar a escolha em notas explicativas.',
        },
        {
          letra: 'C',
          texto:
            'seguir os requisitos do Pronunciamento específico, em detrimento da Estrutura Conceitual.',
        },
        {
          letra: 'D',
          texto:
            'analisar as divergências com o auditor independente e definir o tratamento aplicável, de acordo com o objetivo da administração.',
        },
        {
          letra: 'E',
          texto:
            'apresentar, simultaneamente, uma demonstração contábil de acordo com os requisitos do Pronunciamento e outra de acordo com os requisitos da Estrutura Conceitual.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o item SP1.2 da NBC TG Estrutura Conceitual (CPC 00 R2), a Estrutura Conceitual não é um pronunciamento e nada nela se sobrepõe a qualquer pronunciamento específico. Em caso de conflito ou divergência, prevalecem sempre os requisitos do Pronunciamento específico (alternativa C).',
    },
    {
      id: 'simg-q37',
      numero: 37,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'O conceito de prudência está presente na Estrutura Conceitual. Nota-se que ativos e receitas não devem estar superavaliados, da mesma forma que passivos e despesas não devem estar subavaliados.\nNesse sentido, o conceito se aplica para a situação de maior incerteza para a mensuração de um(a):',
      alternativas: [
        { letra: 'A', texto: 'mercadoria para estoque;' },
        { letra: 'B', texto: 'empréstimo bancário pré-fixado;' },
        { letra: 'C', texto: 'aplicação financeira pré-fixada;' },
        { letra: 'D', texto: 'estimativa de provisão judicial;' },
        { letra: 'E', texto: 'ativo imobilizado.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela NBC TG Estrutura Conceitual (item 2.16), prudência é o exercício de cautela ao fazer julgamentos sob condições de incerteza. Entre as opções listadas, a estimativa de provisão judicial (passivo de prazo ou valor incertos conforme CPC 25) é justamente o elemento com maior grau de incerteza e julgamento na mensuração (alternativa D).',
    },
    {
      id: 'simg-q38',
      numero: 38,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Uma empresa atualizou seu sistema contábil. Após a finalização de implementação do novo sistema, o plano de contas não mais segregava as contas a receber de controladas e coligadas.\nNesse caso, a mudança ocorrida afeta a:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'tempestividade, devido ao atraso na divulgação da informação contábil, prejudicando a sua confiabilidade;',
        },
        {
          letra: 'B',
          texto:
            'materialidade, devido à informação ser incompleta e fora dos limites de materialidade e custo;',
        },
        {
          letra: 'C',
          texto:
            'consistência, pois a apresentação e a classificação de itens nas demonstrações contábeis devem ser mantidas de um período para outro;',
        },
        {
          letra: 'D',
          texto:
            'compensação de valores, pois a entidade deve compensar ativos e passivos ou receitas e despesas para divulgação ao usuário interno;',
        },
        {
          letra: 'E',
          texto:
            'uniformidade, pois permite aos usuários identificar e compreender similaridades e diferenças.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Deixar de segregar contas a receber de controladas e coligadas em relação aos períodos anteriores altera o critério de apresentação e classificação das demonstrações contábeis de um período para outro, violando diretamente a consistência (meio para alcançar a comparabilidade — CPC 00 item 2.26 e CPC 26 item 45). Gabarito: C.',
    },
    {
      id: 'simg-q39',
      numero: 39,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Uma entidade produz e vende roupas para festas. Em outubro de X0, ela recebeu R$ 10.000 de um cliente pela compra de uma roupa que deverá ser entregue em dezembro do mesmo ano. Os custos para a produção da roupa, que será iniciada em novembro, estão estimados em R$ 7.000.\n\nAssinale a opção que indica o impacto no balanço patrimonial da entidade em outubro de X0.',
      alternativas: [
        {
          letra: 'A',
          texto: 'Aumento no ativo: R$ 3.000; Aumento no passivo: R$ 3.000.',
        },
        {
          letra: 'B',
          texto: 'Aumento no ativo: R$ 10.000; Aumento no passivo: R$ 10.000.',
        },
        {
          letra: 'C',
          texto:
            'Aumento no ativo: R$ 3.000; Aumento no patrimônio líquido: R$ 3.000.',
        },
        {
          letra: 'D',
          texto:
            'Aumento no ativo: R$ 10.000; Aumento no patrimônio líquido: R$ 10.000.',
        },
        {
          letra: 'E',
          texto:
            'Aumento no ativo: R$ 10.000; Aumento no passivo: R$ 7.000; Aumento no patrimônio líquido: R$ 3.000.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Em outubro de X0, o recebimento antecipado pela roupa que só será entregue em dezembro configura um Adiantamento de Clientes (obrigação de entregar o produto): D Caixa/Bancos (+R$ 10.000 no Ativo) / C Adiantamento de Clientes (+R$ 10.000 no Passivo). Não há receita nem custo reconhecido em outubro pelo regime de competência (alternativa B).',
    },
    {
      id: 'simg-q40',
      numero: 40,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual - Estrutura Conceitual para Relatório Financeiro, em uma entidade, um ativo deve',
      alternativas: [
        { letra: 'A', texto: 'ter liquidez.' },
        { letra: 'B', texto: 'ser mensurado pelo custo.' },
        { letra: 'C', texto: 'relacionar-se com os proprietários da entidade.' },
        {
          letra: 'D',
          texto: 'apresentar o potencial de produzir benefícios econômicos.',
        },
        {
          letra: 'E',
          texto:
            'representar um recurso financeiro para a entidade que o apresenta.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Na definição atualizada da NBC TG Estrutura Conceitual (CPC 00 R2, itens 4.3 e 4.4), ativo é um recurso econômico presente controlado pela entidade como resultado de eventos passados, e recurso econômico é um direito que tem o POTENCIAL de produzir benefícios econômicos (alternativa D).',
    },
    {
      id: 'simg-q41',
      numero: 41,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'De acordo com a NBC PG 01 – Código de Ética Profissional do Contador, o contador pode',
      alternativas: [
        {
          letra: 'A',
          texto:
            'assinar documentos ou peças contábeis elaboradas por outro profissional alheio à sua orientação, supervisão ou revisão.',
        },
        {
          letra: 'B',
          texto:
            'transferir, parcialmente, a execução dos serviços a seu cargo a outro profissional, transferindo para este a responsabilidade técnica.',
        },
        {
          letra: 'C',
          texto:
            'publicar, em seu nome, trabalho científico ou técnico do qual não tenha participado, mas que são úteis à comunidade contábil.',
        },
        {
          letra: 'D',
          texto:
            'transferir o contrato de serviços a seu cargo a outro profissional, que achar mais capacitado, mesmo sem a anuência do cliente.',
        },
        {
          letra: 'E',
          texto:
            'indicar, em qualquer modalidade ou veículo de comunicação, títulos, especializações, serviços oferecidos, trabalhos realizados e, quando autorizada, a relação de clientes.',
        },
      ],
      gabarito: 'E',
      explicacao:
        'Conforme a NBC PG 01 (item 6), é permitido ao contador indicar em qualquer modalidade ou veículo de comunicação títulos, especializações, serviços oferecidos, trabalhos realizados e a relação de clientes (esta quando autorizada) — alternativa E. Todas as demais opções descrevem vedações expressas (em B, na transferência parcial, mantém-se a responsabilidade técnica; em D, exige-se anuência por escrito do cliente).',
    },
    {
      id: 'simg-q42',
      numero: 42,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Relacione as categorias em que se enquadram as ameaças ao cumprimento dos princípios fundamentais de ética para os profissionais da contabilidade com as suas respectivas explicações:\n\n1. Ameaça de interesse próprio\n2. Ameaça de autorrevisão\n3. Ameaça de defesa de interesse do cliente\n4. Ameaça de intimidação\n\n( ) a ameaça de que interesse financeiro ou outro interesse influenciará, de forma inadequada, o julgamento ou o comportamento do profissional da contabilidade.\n( ) a ameaça de que o profissional da contabilidade promoverá ou defenderá uma posição de cliente ou da organização empregadora a ponto em que sua objetividade fique comprometida.\n( ) a ameaça de que o profissional da contabilidade será dissuadido de agir de forma objetiva devido a pressões reais ou aparentes, incluindo tentativas de exercer influência indevida sobre o profissional da contabilidade.\n( ) a ameaça de que o profissional da contabilidade não avaliará adequadamente os resultados de julgamento feito anteriormente ou de atividade desenvolvida pelo profissional da contabilidade ou por outra pessoa da firma ou organização empregadora do profissional da contabilidade nos quais o profissional da contabilidade confiará para formar um julgamento como parte do desenvolvimento da atividade atual.\n\nAssinale a opção que indica a relação correta, na ordem apresentada.',
      alternativas: [
        { letra: 'A', texto: '1 – 3 – 4 – 2.' },
        { letra: 'B', texto: '1 – 2 – 3 – 4.' },
        { letra: 'C', texto: '1 – 4 – 3 – 2.' },
        { letra: 'D', texto: '2 – 1 – 4 – 3.' },
        { letra: 'E', texto: '2 – 3 – 1 – 4.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC PG 100 (item 120.6 A3), as definições correspondem exatamente a: (1) interesse próprio (interesse financeiro/outro influencia julgamento); (3) defesa de interesse do cliente (promover/defender posição do cliente comprometendo objetividade); (4) intimidação (pressões reais ou aparentes para dissuadir objetividade); (2) autorrevisão (revisar julgamento ou atividade executada anteriormente pelo próprio profissional ou firma). Ordem: 1 – 3 – 4 – 2 (alternativa A).',
    },
    {
      id: 'simg-q43',
      numero: 43,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'Analise as assertivas a seguir e a relação proposta entre elas.\n\nI. “Um contador pode estar inscrito no Cadastro Nacional de Auditores Independentes (CNAI) do Conselho Federal de Contabilidade e no Cadastro Nacional de Peritos Contábeis (CNPC) do Conselho Federal de Contabilidade e exercer as duas atividades.”\nPARA TANTO\nII. “Deve cumprir a pontuação exigida para cada categoria/habilitação ao cumprimento da educação continuada, a qual está obrigado.”\n\nDe acordo com o disposto na NBC PG 12 (R3) – Educação profissional continuada, assinale a alternativa correta.',
      alternativas: [
        {
          letra: 'A',
          texto: 'A primeira afirmativa está incorreta e segunda correta.',
        },
        {
          letra: 'B',
          texto: 'A primeira afirmativa está correta e a segunda incorreta.',
        },
        {
          letra: 'C',
          texto:
            'Ambas as afirmativas estão corretas e a segunda explica a primeira.',
        },
        {
          letra: 'D',
          texto:
            'Ambas as afirmativas estão incorretas e não possuem relação entre si.',
        },
        {
          letra: 'E',
          texto:
            'Ambas as afirmativas estão corretas, mas a segunda rechaça a primeira.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Pela NBC PG 12 (Educação Profissional Continuada), é perfeitamente possível que o contador esteja inscrito simultaneamente no CNAI e no CNPC e exerça ambas as atividades, devendo, para tanto, cumprir a pontuação mínima exigida no PEPC (40 pontos anuais, respeitando as pontuações específicas de cada categoria/habilitação). Ambas as assertivas são verdadeiras e a segunda justifica a primeira (alternativa C).',
    },
    {
      id: 'simg-q44',
      numero: 44,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'De acordo com a NBC PG 12 (R3), a Educação Profissional Continuada (EPC) é a atividade que visa manter, atualizar e expandir os conhecimentos e as competências técnicas e profissionais; as habilidades multidisciplinares; e, a elevação do comportamento social, moral e ético dos profissionais da contabilidade, como características indispensáveis à qualidade dos serviços prestados e ao pleno atendimento das normas que regem o exercício da profissão contábil. Dentre as afirmativas a seguir, assinale a que apresenta corretamente uma diretriz básica do Programa de Educação Profissional Continuada (PEPC).',
      alternativas: [
        {
          letra: 'A',
          texto: 'Desestímulo à ampliação do universo de entidades capacitadoras.',
        },
        {
          letra: 'B',
          texto:
            'Obrigatoriedade de filiação a entidades fiscalizadoras para obtenção de apoio ao Programa de Educação Profissional Continuada – PEPC.',
        },
        {
          letra: 'C',
          texto:
            'Determinação para que a capacitação possa ser executada, exclusivamente, pelo próprio Conselho Federal de Contabilidade ou pelos Conselhos Regionais de Contabilidade.',
        },
        {
          letra: 'D',
          texto:
            'Estabelecimento de uniformidade de critérios para a estrutura das atividades de qualificação profissional no âmbito Conselho Federal de Contabilidade e dos Conselhos Regionais de Contabilidade.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'De acordo com a NBC PG 12, entre as diretrizes básicas do PEPC estão: ampliar o universo de capacitadoras (o oposto de A), facultar apoio sem obrigar filiação (oposto de B), permitir execução por capacitadoras credenciadas diversas (oposto de C) e estabelecer uniformidade de critérios para a estrutura das atividades de qualificação profissional no âmbito do Sistema CFC/CRCs (alternativa D).',
    },
    {
      id: 'simg-q45',
      numero: 45,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'A NBC TA Estrutura Conceitual - Estrutura Conceitual para Trabalhos de Asseguração menciona as precondições para trabalho de asseguração que são relevantes para aceitação e continuidade. Em relação às características apresentadas no trabalho, analise as afirmativas a seguir.\n\nI. O auditor independente espera ser capaz de obter a evidência necessária para fundamentar sua conclusão.\nII. Os critérios que o auditor independente espera que sejam aplicados na elaboração da informação do objeto estarão disponíveis aos usuários previstos.\nIII. A conclusão do auditor independente, na forma apropriada tanto para o trabalho de asseguração razoável quanto para o trabalho de asseguração limitada, será incluída no relatório.\n\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, apenas.' },
        { letra: 'B', texto: 'I e II, apenas.' },
        { letra: 'C', texto: 'I e III, apenas.' },
        { letra: 'D', texto: 'II e III, apenas.' },
        { letra: 'E', texto: 'I, II e III.' },
      ],
      gabarito: 'E',
      explicacao:
        'Segundo o item 24 da NBC TA Estrutura Conceitual para Trabalhos de Asseguração, todas as três características compõem as precondições para aceitação e continuidade do trabalho de asseguração: capacidade de obter evidência suficiente e apropriada (I), critérios adequados e disponíveis aos usuários previstos (II) e conclusão na forma apropriada — asseguração razoável ou limitada — incluída em relatório escrito (III). Gabarito: E.',
    },
    {
      id: 'simg-q46',
      numero: 46,
      subjectId: 'auditoria-contabil',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'operacoes-financeiras-duplicatas-pecld',
      enunciado:
        'A sociedade Cachacinhas do Norte, localizada no interior do estado do Pará, no processo de análise e conciliação bancária, apurou que, na mesma data, o saldo contábil da conta Bancos levantado pela empresa era R$ 1.500,00. Já o saldo do extrato bancário, no Banco Mirrouby, era R$ 1.720,00.\n• Saldo contábil da conta Bancos: R$ 1.500,00\n• Saldo do extrato bancário: R$ 1.720,00\n• Débitos feitos pelo banco ainda não contabilizados: R$ 380,00\n• Créditos feitos pelo banco ainda não contabilizados: R$ 475,00\n• Cheques emitidos pela empresa, já contabilizados, mas ainda não descontados no banco: R$ 125,00\n\nConsiderando as informações adicionais fornecidas no quadro apresentado, o saldo ajustado é',
      alternativas: [
        { letra: 'A', texto: 'R$ 220,00.' },
        { letra: 'B', texto: 'R$ 1.595,00.' },
        { letra: 'C', texto: 'R$ 1.625,00.' },
        { letra: 'D', texto: 'R$ 1.880,00.' },
        { letra: 'E', texto: 'R$ 1.975,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conciliação bancária pelas duas pontas (prova real):\n• Partindo do Saldo Contábil: R$ 1.500,00 − R$ 380,00 (débitos do banco não contabilizados) + R$ 475,00 (créditos do banco não contabilizados) = R$ 1.595,00.\n• Partindo do Extrato Bancário: R$ 1.720,00 − R$ 125,00 (cheques emitidos ainda não compensados) = R$ 1.595,00.\nOs dois lados fecham exatamente em R$ 1.595,00 (alternativa B).',
    },
    {
      id: 'simg-q47',
      numero: 47,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado: 'A respeito do parecer técnico, é correto afirmar que:',
      alternativas: [
        { letra: 'A', texto: 'é realizado somente por solicitações do juiz;' },
        { letra: 'B', texto: 'o perito deve concluir sobre o problema litigioso;' },
        { letra: 'C', texto: 'o perito não atua nos litígios de cunho social;' },
        { letra: 'D', texto: 'a perícia não se configura como prova;' },
        {
          letra: 'E',
          texto: 'o resultado da perícia é apresentado via termo de estudo.',
        },
      ],
      gabarito: 'C',
      notaGabarito:
        'Gabarito mantido conforme o Quadro Oficial do simulado (C). Atenção para a prova CFC/FGV: pela NBC TP 01 e pelo CPC (art. 471, § 2º), o parecer técnico-contábil é peça do perito-assistente (enquanto o perito do juízo emite laudo pericial).',
      explicacao:
        'No gabarito do simulado, assinalou-se a alternativa C sob a ótica de que a perícia contábil restringe-se a litígios de natureza econômico-financeira e patrimonial (e não de cunho estritamente social). Observe os erros das demais: (A) o parecer técnico é elaborado pelo assistente técnico indicado pelas partes, não apenas por determinação judicial; (D) a perícia é meio típico de prova no CPC; (E) o resultado é apresentado em laudo pericial ou parecer técnico-contábil, não em "termo de estudo".',
    },
    {
      id: 'simg-q48',
      numero: 48,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado: 'A respeito do perito e da prova pericial, é correto afirmar que:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'a remuneração do perito será rateada entre as partes quando a produção da prova pericial houver sido requerida por ambas ou determinada de ofício pelo Juiz;',
        },
        {
          letra: 'B',
          texto:
            'aplicam-se ao perito os motivos de impedimento, mas não os de suspeição;',
        },
        {
          letra: 'C',
          texto:
            'o perito tem o dever de cumprir o ofício para o qual foi nomeado, somente podendo escusar-se do encargo alegando motivo legítimo no prazo legal;',
        },
        {
          letra: 'D',
          texto:
            'é opção discricionária do Juiz ser assistido por perito quando a prova do fato depender de conhecimento técnico ou científico;',
        },
        {
          letra: 'E',
          texto:
            'o perito somente responde civil e penalmente pela prestação de informações inverídicas quando agir dolosamente.',
        },
      ],
      gabarito: 'C',
      notaGabarito:
        'Gabarito oficial do simulado: C (CPC/2015, art. 157). Nota técnica: sob o CPC/2015 (art. 95), a alternativa A também reflete a redação atual da lei (a questão original era anterior à reforma do CPC).',
      explicacao:
        'Conforme o art. 157 do CPC/2015 e a NBC PP 01, o perito tem o dever de cumprir o ofício no prazo que lhe designar o juiz, podendo escusar-se do encargo alegando motivo legítimo no prazo legal (alternativa C). Demais erros: (B) aplicam-se tanto impedimento quanto suspeição; (D) o juiz SERÁ assistido por perito (não é mera faculdade, art. 156); (E) o perito responde também por culpa, não apenas por dolo (art. 158).',
    },
    {
      id: 'simg-q49',
      numero: 49,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Leia o fragmento textual a seguir.\n\nAs miragens dos regimes milagrosos.\n\nAs poções mágicas são tão antigas quanto as feiticeiras. Os vendedores atuais de ilusões, banhados de marketing, exploram as dietas de emagrecimento com abundância de medicamentos. “Espigas de milho mexicano, algas marinhas, chá de certa província chinesa, farinha indiana, especiarias naturais, casca de abacaxi” eis aí alguns produtos destinados a fazer perder quilos supérfluos. Os elogios publicitários são exagerados e mentirosos, é o que diz Jean Adrian, que é chefe da cadeira de Bioquímica industrial e agroalimentar na Confederação Nacional das Artes e Profissões.\n\nSobre a estruturação desse pequeno texto argumentativo, assinale a afirmativa correta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'O objetivo do autor do texto é criticar a posição dos cientistas diante das campanhas mentirosas sobre medicamentos.',
        },
        {
          letra: 'B',
          texto:
            'O público-alvo desse texto é o leitor preocupado com sua gordura exagerada e que confia na publicidade.',
        },
        {
          letra: 'C',
          texto:
            'O enunciador do texto se coloca ao lado dos consumidores iludidos pela publicidade enganosa.',
        },
        {
          letra: 'D',
          texto:
            'A argumentação fundamental do texto se apoia em exemplos, retirados dos próprios textos publicitários.',
        },
        {
          letra: 'E',
          texto:
            'Os processos linguísticos de argumentação empregados no texto incluem apenas a linguagem lógica, como convém ao texto publicitário.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'O texto busca alertar justamente o leitor preocupado com excesso de peso e suscetível a acreditar nas promessas da publicidade de dietas milagrosas (alternativa B). Erros das demais: (A) o cientista Jean Adrian é citado como argumento de autoridade, não criticado; (D) a lista de produtos ilustra o objeto criticado, mas a sustentação principal é o argumento de autoridade; (E) o texto usa linguagem fortemente figurada/metafórica ("miragens", "poções mágicas", "vendedores de ilusões").',
    },
    {
      id: 'simg-q50',
      numero: 50,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'As frases a seguir mostram a preocupação de enfatizar algum termo, assinale a opção que apresenta os termos da frase de forma neutra (não enfática).',
      alternativas: [
        { letra: 'A', texto: 'Os inimigos, eu os quero perto de mim.' },
        { letra: 'B', texto: 'Isso é que mais importa nesse momento.' },
        { letra: 'C', texto: 'Você me empresta ela, a bicicleta?' },
        { letra: 'D', texto: 'Meu amigo me emprestou seu dicionário.' },
        { letra: 'E', texto: 'São as chaves, que você está procurando?' },
      ],
      gabarito: 'D',
      explicacao:
        'Apenas a alternativa D apresenta a frase em ordem direta e neutra (Sujeito + Verbo + Complementos), sem recursos de realce ou ênfase. As demais empregam estratégias explícitas de focalização/ênfase: objeto direto pleonástico antecipado em A ("Os inimigos, eu os..."), partícula de realce "é que" em B, deslocamento/reduplicação pronominal em C ("ela, a bicicleta") e estrutura clivada em E ("São as chaves, que...").',
    },
  ],
};
