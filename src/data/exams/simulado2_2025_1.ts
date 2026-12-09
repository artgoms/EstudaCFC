import { Exam } from '../../types/study';

/**
 * Simulado 2 — Exame de Suficiência CFC 2025.1 (Contabilidade Facilitada · Padrão FGV).
 * 50 questões objetivas (A–D) extraídas integralmente do caderno oficial do simulado,
 * com gabarito conferido pelo Gabarito Oficial (Gabarito_Simulado_2) e comentários
 * técnicos auditados (incluindo correções de cálculos/erratas do PDF comentado nas Q5, Q7, Q14, Q15, Q20 e Q45).
 */
export const EXAM_SIMULADO_2_CFC_2025_1: Exam = {
  id: 'simulado-2-cfc-2025-1',
  titulo: 'Simulado 2 — CFC 2025.1 (Padrão FGV)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2025,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado completo com 50 questões objetivas (A–D) no padrão FGV, cobrindo Contabilidade Geral e NBCs, DFC, DVA, Consolidação, Custos/CVL, CASP (MCASP 11ª ed.), Auditoria, Perícia, Ética, Controladoria, Direito, Estatística, Matemática Financeira e Português, com gabarito oficial e comentários auditados.',
  pdfProvaUrl: '/assets/aistudio/CADERNO_SIMULADO_2_2025.1_34d2075a.pdf',
  pdfGabaritoUrl: '/assets/aistudio/Gabarito_Simulado_2_5b4c316c.pdf',
  pdfComentadaUrl: '/assets/aistudio/Prova-comentada-Simulado_2_2025.1_56cb0789.pdf',
  questoes: [
    {
      id: 'sim2-251-q1',
      numero: 1,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'De acordo com a equação fundamental do patrimônio, um aumento em uma conta do ativo pode ter como contrapartida uma diminuição',
      alternativas: [
        { letra: 'A', texto: 'no ativo, apenas.' },
        { letra: 'B', texto: 'no patrimônio líquido, apenas.' },
        { letra: 'C', texto: 'no ativo e no passivo.' },
        { letra: 'D', texto: 'no ativo e no patrimônio líquido.' },
      ],
      gabarito: 'A',
      explicacao:
        'Na equação fundamental do patrimônio (Ativo = Passivo + Patrimônio Líquido), para manter a igualdade, um aumento em uma conta do Ativo só pode ter como contrapartida: (i) uma DIMINUIÇÃO em outra conta do próprio Ativo (fato permutativo), ou (ii) um AUMENTO no Passivo ou no Patrimônio Líquido. Como a questão pergunta qual pode ser a DIMINUIÇÃO em contrapartida, a única possibilidade é no ativo, apenas (alternativa A).',
    },
    {
      id: 'sim2-251-q2',
      numero: 2,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 01/09/2024, uma sociedade empresária concedeu um empréstimo de R$ 10.000 a um empregado. O salário mensal do empregado é de R$ 40.000.\n\nFoi acordado que o valor do empréstimo seria integralmente descontado do salário de outubro, pago em novembro.\n\nNo momento da concessão do empréstimo, a sociedade empresária deve reconhecer, em contrapartida à diminuição do caixa:',
      alternativas: [
        { letra: 'A', texto: 'despesa, no resultado.' },
        { letra: 'B', texto: 'despesa a pagar, no passivo.' },
        { letra: 'C', texto: 'despesa antecipada, no ativo.' },
        { letra: 'D', texto: 'Empréstimos a funcionários, no ativo.' },
      ],
      gabarito: 'D',
      explicacao:
        'A concessão de empréstimo a empregado gera um direito de recebimento/compensação para a entidade, configurando fato contábil permutativo no Ativo: D – Empréstimos a Funcionários (Ativo Circulante) R$ 10.000 / C – Caixa (Ativo Circulante) R$ 10.000. Não é despesa (nem despesa antecipada), pois trata-se de crédito recuperável.',
    },
    {
      id: 'sim2-251-q3',
      numero: 3,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Assinale a opção que indica um investimento e uma despesa cujo reconhecimento é diretamente relacionada a ele.',
      alternativas: [
        { letra: 'A', texto: 'Compra de veículo e depreciação.' },
        { letra: 'B', texto: 'Arrendamento de edificação e exaustão.' },
        { letra: 'C', texto: 'Pesquisa de ativo intangível e amortização.' },
        { letra: 'D', texto: 'Contratação de empregado e salário mensal.' },
      ],
      gabarito: 'A',
      explicacao:
        'A compra de veículo constitui um investimento (ativação no Imobilizado), cujo consumo dos benefícios econômicos ao longo da vida útil é reconhecido sistematicamente como despesa de depreciação (alternativa A). Erros das demais: (B) exaustão aplica-se a recursos minerais/florestais, não a edificações; (C) gastos na fase de pesquisa não são ativados como intangível (vão direto a despesa, logo não se amortizam); (D) contratação de empregado não é investimento patrimonial.',
    },
    {
      id: 'sim2-251-q4',
      numero: 4,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Das contas a seguir, a que pode ser classificada como ativo circulante ou realizável a longo prazo, dependendo do prazo de realização é',
      alternativas: [
        { letra: 'A', texto: 'disponibilidades.' },
        { letra: 'B', texto: 'ativo contingente.' },
        { letra: 'C', texto: 'estoques.' },
        { letra: 'D', texto: 'receita antecipada.' },
      ],
      gabarito: 'C',
      explicacao:
        'Embora os estoques normalmente integrem o Ativo Circulante (por se realizarem no ciclo operacional normal), estoques cuja expectativa de realização exceda o ciclo operacional e o prazo de 12 meses podem ser classificados no Ativo Não Circulante – Realizável a Longo Prazo (alternativa C). Disponibilidades são sempre circulantes; ativo contingente não é reconhecido no balanço; receita antecipada (adiantamento de clientes) é conta de Passivo.',
    },
    {
      id: 'sim2-251-q5',
      numero: 5,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'Uma sociedade empresária paga os salários de seus empregados no dia 10 do mês seguinte ao trabalhado. Deste modo, os salários de dezembro são pagos em janeiro do ano seguinte.\n\nEm 2022, os salários mensais somavam R$ 200.000, enquanto em 01/01/2023 eles foram ajustados para R$ 220.000. Do valor, 90% era destinado a empregados da sociedade empresária, enquanto o restante a prestadores de serviços terceirizados.\n\nAssinale a opção que indica o valor referente à distribuição do valor adicionado para Pessoal, na Demonstração do Valor Adicionado da sociedade empresária em 31/12/2023:',
      alternativas: [
        { letra: 'A', texto: 'R$ 2.358.000.' },
        { letra: 'B', texto: 'R$ 2.376.000.' },
        { letra: 'C', texto: 'R$ 2.400.000.' },
        { letra: 'D', texto: 'R$ 2.620.000.' },
      ],
      gabarito: 'B',
      notaGabarito:
        'Gabarito oficial B confirmado. Nota de auditoria: o cálculo no PDF comentado somou indevidamente o pagamento de dez/2022; abaixo consta a apuração correta pelo regime de competência.',
      explicacao:
        'A DVA (NBC TG 09 / CPC 09) segue rigorosamente o REGIME DE COMPETÊNCIA — a data do pagamento em janeiro do ano seguinte é irrelevante para o valor incorrido no exercício de 2023. Além disso, somente a remuneração dos empregados próprios (90%) integra a distribuição para Pessoal (os 10% de prestadores terceirizados entram em Insumos Adquiridos de Terceiros). Cálculo de 2023 (12 meses): R$ 220.000 × 90% = R$ 198.000/mês; em 12 meses = 12 × R$ 198.000 = R$ 2.376.000 (alternativa B).',
    },
    {
      id: 'sim2-251-q6',
      numero: 6,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Em 31/12/2022, uma loja de jogos eletrônicos apresentava os seguintes saldos em seu balanço patrimonial:\n\n• Disponibilidades: R$200.000;\n• Estoque: R$400.000;\n• Patrimônio Líquido: R$600.000.\n\nNo ano de 2023 não houve compras de estoque.\nAlém disso, a loja vendeu todo o seu estoque por R$700.000 à vista. No ano, a loja reconheceu as seguintes despesas operacionais:\n\n• Salários: R$120.000;\n• Aluguel: R$60.000;\n• Com provisão para garantias: R$20.000.\n\nAssinale a opção que indica, respectivamente, (i) o lucro da loja antes do imposto de renda e contribuição social e (ii) o imposto de renda e contribuição social, em 31/12/2023, considerando que a alíquota do imposto de renda e contribuição social era de 34%:',
      alternativas: [
        { letra: 'A', texto: 'R$100.000 e R$34.000.' },
        { letra: 'B', texto: 'R$100.000 e R$40.800.' },
        { letra: 'C', texto: 'R$120.000 e R$34.000.' },
        { letra: 'D', texto: 'R$120.000 e R$40.800.' },
      ],
      gabarito: 'B',
      explicacao:
        '(i) Apuração do LAIR (contábil): Receita de Vendas (R$ 700.000) − CMV (R$ 400.000) = Lucro Bruto (R$ 300.000) − Despesas Operacionais (Salários R$ 120.000 + Aluguel R$ 60.000 + Provisão para garantias R$ 20.000 = R$ 200.000) = LAIR de R$ 100.000.\n(ii) Apuração do IRPJ/CSLL correntes (tributo devido): pela legislação fiscal (Lucro Real), provisões para garantias não são dedutíveis na constituição, devendo ser adicionadas ao lucro líquido na base de cálculo: Base Tributável = R$ 100.000 + R$ 20.000 = R$ 120.000. Aplicando 34%: 34% × R$ 120.000 = R$ 40.800 (alternativa B).',
    },
    {
      id: 'sim2-251-q7',
      numero: 7,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma loja apresentava os seguintes dados em seu ativo, em 01/12/2023.\n\n• Disponibilidades: R$10.000;\n• Estoques com previsão de venda em até 6 meses: R$40.000;\n• Clientes com previsão de recebimento em 18 meses: R$50.000;\n• Terrenos destinados à valorização: R$60.000;\n• Perdas estimadas com crédito de liquidação duvidosa: R$500.\n\nEm dezembro de 2023, a loja constatou que a inadimplência era estimada em 4% e que os estoques tinham perdas estimadas de 10%. Considerando apenas esses fatos, assinale a opção que indica o ativo circulante da loja, em 31/12/2023.',
      alternativas: [
        { letra: 'A', texto: 'R$40.000.' },
        { letra: 'B', texto: 'R$46.000.' },
        { letra: 'C', texto: 'R$50.000.' },
        { letra: 'D', texto: 'R$44.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Classificação dos bens e direitos em 31/12/2023:\n• Disponibilidades: R$ 10.000 → Ativo Circulante (AC).\n• Estoques (venda em até 6 meses): R$ 40.000 menos perda estimada de 10% (R$ 4.000) = R$ 36.000 → Ativo Circulante (AC).\n• Clientes (recebimento em 18 meses) e sua respectiva PECLD (4% × R$ 50.000 = R$ 2.000) → Ativo Não Circulante (Realizável a Longo Prazo).\n• Terrenos destinados à valorização (Propriedade para Investimento) → Ativo Não Circulante (Investimentos).\nLogo, Ativo Circulante = R$ 10.000 + R$ 36.000 = R$ 46.000 (alternativa B).',
    },
    {
      id: 'sim2-251-q8',
      numero: 8,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Uma sociedade empresária foi constituída em 01/01/2024, com o objetivo de trabalhar com venda de material escolar a partir de 01/02/2024. No mês de janeiro, aconteceram as seguintes transações:\n\n• Integralização de capital social pelos sócios: R$400.000\n• Pagamento antecipado do aluguel anual do depósito: R$36.000.\n• Compra à vista de estoque: R$80.000.\n• Pagamento antecipado do aluguel anual do local em que irão ocorrer as atividades administrativas: R$60.000.\n• Compra à vista de móveis e computadores para utilizar no negócio: R$45.000.\n• Compra à vista de veículo para ser utilizado no transporte de empregados: R$50.000.\n• Pagamento antecipado do seguro anual do veículo: R$12.000.\n• Recebimento de caixa referente à empréstimo bancário para pagamento em 9 meses, com incidência de juros a partir de fevereiro: R$100.000.\n\nAssinale a opção que indica o fluxo de caixa consumido pela atividade operacional, em janeiro de 2024.',
      alternativas: [
        { letra: 'A', texto: 'R$76.000.' },
        { letra: 'B', texto: 'R$138.000.' },
        { letra: 'C', texto: 'R$176.000.' },
        { letra: 'D', texto: 'R$188.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela NBC TG 03 (CPC 03 — DFC), classificam-se como Atividades Operacionais os pagamentos ligados às operações rotineiras e ao capital de giro:\n• Aluguel antecipado do depósito: R$ 36.000\n• Compra à vista de estoque: R$ 80.000\n• Aluguel antecipado da área administrativa: R$ 60.000\n• Seguro anual antecipado do veículo: R$ 12.000\nTotal consumido nas Atividades Operacionais = R$ 36.000 + R$ 80.000 + R$ 60.000 + R$ 12.000 = R$ 188.000 (alternativa D).\n(Integralização de capital e empréstimo bancário são Atividades de Financiamento; compra de móveis/computadores e veículo são Atividades de Investimento.)',
    },
    {
      id: 'sim2-251-q9',
      numero: 9,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Um contador está analisando os custos de três fábricas diferentes. Ele percebeu que para depreciar as suas máquinas, a Fábrica A utiliza o método da linha reta, a Fábrica B o método dos benefícios gerados e a Fábrica C o método das quotas decrescentes. O contador concluiu que a depreciação é considerada um custo fixo na(s) fábrica(s):',
      alternativas: [
        { letra: 'A', texto: 'A, apenas.' },
        { letra: 'B', texto: 'A e B, apenas.' },
        { letra: 'C', texto: 'A e C, apenas.' },
        { letra: 'D', texto: 'B e C, apenas.' },
      ],
      gabarito: 'C',
      explicacao:
        'Custo fixo é aquele que não varia diretamente em função do volume de produção do período. Tanto o método da linha reta (Fábrica A) quanto o método das quotas decrescentes / soma dos dígitos (Fábrica C) calculam a depreciação exclusivamente em função do tempo decorrido, independendo da quantidade produzida → ambos são custos fixos. Já o método dos benefícios gerados / unidades produzidas (Fábrica B) varia proporcionalmente ao volume produzido → é custo variável. Logo, A e C, apenas (alternativa C).',
    },
    {
      id: 'sim2-251-q10',
      numero: 10,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma fábrica produz 2.000 pares de sapatos ao mês. Além disso, incorre nos seguintes gastos mensais:\n\n• Matéria prima: R$24.000\n• Aluguel da fábrica: R$30.000\n• Aluguel do escritório: R$15.000\n• Salários dos funcionários da fábrica: R$20.000\n• Salários dos funcionários do escritório: R$7.000\n• Depreciação das máquinas, calculada pelo método linear: R$5.000\n\nAssinale a opção que indica o custo fixo incorrido pela fábrica mensalmente.',
      alternativas: [
        { letra: 'A', texto: 'R$37.000.' },
        { letra: 'B', texto: 'R$50.000.' },
        { letra: 'C', texto: 'R$55.000.' },
        { letra: 'D', texto: 'R$72.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Devemos somar apenas os CUSTOS (gastos da área fabril/produtiva) que sejam FIXOS:\n• Aluguel da fábrica: R$ 30.000 (custo fixo)\n• Salários dos funcionários da fábrica: R$ 20.000 (custo fixo mensal)\n• Depreciação linear das máquinas: R$ 5.000 (custo fixo)\nTotal de custos fixos = R$ 30.000 + R$ 20.000 + R$ 5.000 = R$ 55.000 (alternativa C).\n(Matéria-prima é custo variável; aluguel e salários do escritório são despesas administrativas fixas, não custos.)',
    },
    {
      id: 'sim2-251-q11',
      numero: 11,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-mc-fator-limitante',
      enunciado:
        'Uma fábrica produziu e vendeu, no primeiro trimestre de 2024, 6.000 mochilas. Do valor, 20% foram pagos a seus vendedores em abril de 2024, como comissão sobre as vendas. Além disso, o custo variável unitário da mochila foi de R$40 e a receita bruta reconhecida foi de R$540.000. O valor foi recebido à vista. Assinale a opção que indica a margem de contribuição unitária da mochila no período.',
      alternativas: [
        { letra: 'A', texto: 'R$32.' },
        { letra: 'B', texto: 'R$48.' },
        { letra: 'C', texto: 'R$50.' },
        { letra: 'D', texto: 'R$72.' },
      ],
      gabarito: 'A',
      explicacao:
        'Preço de venda unitário = R$ 540.000 ÷ 6.000 mochilas = R$ 90,00.\nDespesa variável unitária (comissão de 20% sobre a venda, reconhecida por competência no período da venda) = 20% × R$ 90,00 = R$ 18,00.\nCusto variável unitário = R$ 40,00.\nMargem de Contribuição Unitária (MCu) = PVu − CVu − DVu = R$ 90 − R$ 40 − R$ 18 = R$ 32,00 (alternativa A).',
    },
    {
      id: 'sim2-251-q12',
      numero: 12,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma fábrica produz e vende bicicletas. Cada bicicleta é vendida por R$1.000 e incorre em custos de R$400. Ainda, a fábrica reconhece mensalmente custos e despesas fixas de, respectivamente, R$90.000 e R$30.000. Em dezembro de X0, a fábrica produziu e vendeu 240 bicicletas.\n\nAssinale a opção que indica a margem de segurança da fábrica neste mês.',
      alternativas: [
        { letra: 'A', texto: '16,67%.' },
        { letra: 'B', texto: '20,00%.' },
        { letra: 'C', texto: '25,00%.' },
        { letra: 'D', texto: '37,50%.' },
      ],
      gabarito: 'A',
      explicacao:
        '1) Margem de Contribuição Unitária = R$ 1.000 − R$ 400 = R$ 600.\n2) Custos e Despesas Fixos Totais (CDF) = R$ 90.000 + R$ 30.000 = R$ 120.000.\n3) Ponto de Equilíbrio Contábil (PEC) = R$ 120.000 ÷ R$ 600 = 200 bicicletas.\n4) Margem de Segurança (em unidades) = 240 − 200 = 40 bicicletas.\n5) Margem de Segurança (%) = (40 ÷ 240) × 100 = 16,67% (alternativa A).',
    },
    {
      id: 'sim2-251-q13',
      numero: 13,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Uma entidade do setor público adquire bens para o almoxarifado. Assinale a opção que indica a mensuração dos bens no estoque do almoxarifado da entidade.',
      alternativas: [
        { letra: 'A', texto: 'Custo histórico.' },
        { letra: 'B', texto: 'Custo de reposição.' },
        { letra: 'C', texto: 'Preço médio ponderado das compras.' },
        { letra: 'D', texto: 'Custo histórico ou custo de reposição, dos dois o menor.' },
      ],
      gabarito: 'C',
      explicacao:
        'Nos termos do art. 106, inciso III, da Lei nº 4.320/1964 (e do MCASP), os bens de almoxarifado no setor público são avaliados pelo preço médio ponderado das compras (alternativa C).',
    },
    {
      id: 'sim2-251-q14',
      numero: 14,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'O Plano de Contas Aplicado ao Setor Público (PCASP) trata dos atributos da conta contábil, que são características próprias que as distinguem de outras contas do plano de contas. Os atributos conceituais incluem código, título, função e natureza do saldo das contas.\n\nAo analisar o último balancete mensal, o servidor de um ente público encontrou uma inconsistência quanto ao atributo na natureza do saldo em uma conta de:',
      alternativas: [
        { letra: 'A', texto: 'caixa e equivalentes de caixa com saldo devedor;' },
        { letra: 'B', texto: 'despesas de depreciação com saldo devedor;' },
        { letra: 'C', texto: 'empréstimos de longo prazo com saldo credor;' },
        { letra: 'D', texto: 'estoques de materiais com saldo credor;' },
      ],
      gabarito: 'D',
      notaGabarito:
        'Gabarito oficial D confirmado. Nota de auditoria: o PDF comentado exibiu um erro tipográfico "GABARITO: C" no rodapé, embora o próprio comentário confirme a alternativa D.',
      explicacao:
        'No PCASP, contas do Ativo (Classe 1) possuem natureza DEVEDORA. Assim, "estoques de materiais" (Ativo) apresentando saldo CREDOR indica inconsistência na natureza do saldo (alternativa D). As demais estão corretas: Caixa (Ativo) = devedor; Despesa/VPD de depreciação (Classe 3) = devedor; Empréstimos de longo prazo (Passivo, Classe 2) = credor.',
    },
    {
      id: 'sim2-251-q15',
      numero: 15,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'O Balanço Orçamentário de uma entidade do setor público apresentava, no quadro principal, os seguintes saldos em relação às suas despesas orçamentárias:\n\n• Despesas Pagas: R$32.000;\n• Despesas Empenhadas: R$70.000;\n• Dotação Inicial: R$90.000;\n• Dotação Atualizada: R$100.000;\n• Despesas Liquidadas: R$55.000.\n\nSegundo o Manual de Contabilidade Aplicado ao Setor Público (11ª edição), assinale a opção que indica o Saldo da Dotação.',
      alternativas: [
        { letra: 'A', texto: 'R$20.000.' },
        { letra: 'B', texto: 'R$30.000.' },
        { letra: 'C', texto: 'R$38.000.' },
        { letra: 'D', texto: 'R$45.000.' },
      ],
      gabarito: 'B',
      notaGabarito:
        'Gabarito oficial B confirmado. Nota de auditoria: o PDF comentado apresentou erro tipográfico "GABARITO: C" no rodapé, embora seu cálculo aponte R$ 30.000 (alternativa B).',
      explicacao:
        'Segundo o MCASP (11ª edição), no Quadro Principal do Balanço Orçamentário, o Saldo da Dotação corresponde à diferença entre a Dotação Atualizada e as Despesas Empenhadas: Saldo da Dotação = R$ 100.000 − R$ 70.000 = R$ 30.000 (alternativa B).',
    },
    {
      id: 'sim2-251-q16',
      numero: 16,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-opinioes-enfase',
      enunciado:
        'Sobre o parágrafo de ênfase e sua inclusão nos relatórios de auditoria financeira, avalie as afirmativas a seguir.\n\nI. O parágrafo de ênfase deve destacar e referir-se à informação que resulte na modificação da opinião do auditor.\nII. O parágrafo de ênfase deve ser utilizado se for necessário chamar a atenção do usuário para um assunto apresentado ou divulgado nas demonstrações contábeis que é de tal importância que é fundamental para a compreensão das demonstrações.\nIII. No parágrafo de ênfase o auditor deve comunicar um assunto, além daqueles apresentados ou divulgados nas demonstrações contábeis, que, no seu julgamento, é relevante para o entendimento dos usuários sobre a auditoria e as responsabilidades do auditor.\n\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, II e III.' },
        { letra: 'B', texto: 'II, apenas.' },
        { letra: 'C', texto: 'I e III, apenas.' },
        { letra: 'D', texto: 'II e III, apenas.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TA 706 (Parágrafos de Ênfase e Parágrafos de Outros Assuntos):\n• Item I (Falso): o parágrafo de ênfase NÃO modifica a opinião do auditor (inclusive deve deixar explícito que a opinião não está ressalvada em relação ao assunto enfatizado).\n• Item II (Verdadeiro): definição exata do parágrafo de ênfase.\n• Item III (Falso): descreve o Parágrafo de OUTROS ASSUNTOS (assunto não apresentado nem divulgado nas demonstrações, relevante para entender a auditoria e as responsabilidades do auditor).\nPortanto, apenas II está correto (alternativa B).',
    },
    {
      id: 'sim2-251-q17',
      numero: 17,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado: 'Em relação aos procedimentos de auditoria, assinale a opção correta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'O recálculo consiste na verificação eletrônica da exatidão matemática de documentos e do julgamento de estimativas.',
        },
        {
          letra: 'B',
          texto:
            'A confirmação externa consiste na avaliação das informações feitas por meio de estudo das relações plausíveis entre dados financeiros e não financeiros.',
        },
        {
          letra: 'C',
          texto:
            'A indagação consiste na busca de informações junto a pessoas com conhecimento, financeiro e não financeiro, dentro ou fora da entidade e pode ser escrita e oral.',
        },
        {
          letra: 'D',
          texto:
            'A reexecução consiste no exame do processo ou procedimento realizado por outros, como a contagem do estoque e a realização de controles.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Pela NBC TA 500 (Evidência de Auditoria):\n• (C) Correta: indagação é a busca de informações junto a pessoas com conhecimento, financeiro e não financeiro, dentro ou fora da entidade, podendo ser formal por escrito ou informal oral.\n• (A) Incorreta: o recálculo pode ser manual ou eletrônico e verifica exatidão matemática de documentos/registros (não "julgamento de estimativas").\n• (B) Incorreta: o enunciado descreve procedimentos analíticos, não confirmação externa (circularização).\n• (D) Incorreta: acompanhar processo realizado por outros é OBSERVAÇÃO; reexecução é a execução independente pelo próprio auditor.',
    },
    {
      id: 'sim2-251-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Em relação à conceituação dos elementos patrimoniais, assinale V para a afirmativa verdadeira e F para a falsa, de acordo com a Estrutura Conceitual:\n\n( ) Ativo é o recurso econômico presente controlado pela entidade como resultado de eventos passados.\n( ) Passivo é a obrigação presente da entidade de transferir um recurso econômico como resultado de eventos passados.\n( ) Patrimônio Líquido é a participação residual nas receitas da entidade após a dedução de todas as suas despesas.\n\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'V – V – F.' },
        { letra: 'B', texto: 'F – V – F.' },
        { letra: 'C', texto: 'V – F – F.' },
        { letra: 'D', texto: 'V – V – V.' },
      ],
      gabarito: 'A',
      explicacao:
        'Segundo a NBC TG Estrutura Conceitual (CPC 00 R2):\n1ª (V): Ativo é um recurso econômico presente controlado pela entidade como resultado de eventos passados.\n2ª (V): Passivo é uma obrigação presente da entidade de transferir um recurso econômico como resultado de eventos passados.\n3ª (F): Patrimônio Líquido é a participação residual nos ATIVOS da entidade após a dedução de todos os seus PASSIVOS (e não receitas menos despesas, que corresponde ao resultado). Sequência: V – V – F (alternativa A).',
    },
    {
      id: 'sim2-251-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Em 2023, uma entidade realizou transações com instrumentos financeiros derivativos, que foram consideradas complexas.\n\nA entidade optou por não incluir essas transações em suas demonstrações contábeis, de modo a tornar mais fácil a compreensão das informações contidas em suas demonstrações.\n\nEm relação à aplicação direta das características qualitativas das informações financeiras úteis, é correto afirmar que as demonstrações contábeis',
      alternativas: [
        { letra: 'A', texto: 'estão de acordo com a relevância.' },
        { letra: 'B', texto: 'estão de acordo com a prudência.' },
        { letra: 'C', texto: 'não estão de acordo com a tempestividade.' },
        { letra: 'D', texto: 'não estão de acordo com a representação fidedigna.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme a NBC TG Estrutura Conceitual (item 2.35), fenômenos complexos e relevantes NÃO podem ser excluídos dos relatórios financeiros sob pretexto de melhorar a compreensibilidade — excluí-los tornaria o relatório incompleto e potencialmente enganoso, violando diretamente o atributo da COMPLETUDE da Representação Fidedigna (alternativa D).',
    },
    {
      id: 'sim2-251-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual- Estrutura Conceitual para Relatório Financeiro, os investidores, credores por empréstimos e outros credores, existentes e potenciais, representam os principais usuários aos quais se destinam os relatórios financeiros para fins gerais.\n\nDe acordo com a norma, a administração da entidade que reporta não é considerada usuário primário, uma vez que',
      alternativas: [
        {
          letra: 'A',
          texto: 'pode obter internamente as informações financeiras de que precisa.',
        },
        {
          letra: 'B',
          texto: 'é a responsável direta pela elaboração destes relatórios financeiros.',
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
      ],
      gabarito: 'A',
      notaGabarito:
        'Gabarito oficial A confirmado. Nota de auditoria: o PDF comentado exibiu erro tipográfico "GABARITO: B" no rodapé, apesar de o texto fundamentar corretamente o item 1.9 da NBC TG EC (alternativa A).',
      explicacao:
        'De acordo com o item 1.9 da NBC TG Estrutura Conceitual (CPC 00 R2), a administração da entidade que reporta não precisa depender de relatórios financeiros para fins gerais porque consegue obter internamente as informações financeiras de que necessita (alternativa A).',
    },
    {
      id: 'sim2-251-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Segundo a NBC TG Estrutura Conceitual- Estrutura Conceitual para Relatório Financeiro, as receitas e as despesas são os elementos das demonstrações contábeis de uma entidade que se referem a(o)',
      alternativas: [
        { letra: 'A', texto: 'Posição financeira.' },
        { letra: 'B', texto: 'Posição econômica.' },
        { letra: 'C', texto: 'Desempenho financeiro.' },
        { letra: 'D', texto: 'Desempenho econômico.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo Capítulo 4 (Tabela 4.1) da NBC TG Estrutura Conceitual (CPC 00 R2):\n• Ativos, Passivos e Patrimônio Líquido referem-se à POSIÇÃO FINANCEIRA da entidade.\n• Receitas e Despesas referem-se ao DESEMPENHO FINANCEIRO da entidade (alternativa C).',
    },
    {
      id: 'sim2-251-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Em 30/01/2024, uma loja de roupas de festa tinha dez vestidos em estoque. O custo do vestido era de R$800. Já o preço de venda era de R$880, sendo que, para concretizar a venda, eram gastos R$100 em um tratamento especial do vestido. Ainda, o valor justo na data era de R$790.\n\nAssinale a opção que indica o valor do estoque em 31/01/2024, apresentado em seu balanço patrimonial.',
      alternativas: [
        { letra: 'A', texto: 'R$6.700.' },
        { letra: 'B', texto: 'R$7.800.' },
        { letra: 'C', texto: 'R$7.900.' },
        { letra: 'D', texto: 'R$8.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pela NBC TG 16 (CPC 16 — Estoques, item 9), os estoques devem ser mensurados pelo MENOR valor entre o Custo e o Valor Realizável Líquido (VRL). O valor justo (R$ 790) é distrator!\n• Custo unitário = R$ 800.\n• VRL unitário = Preço estimado de venda (R$ 880) − Gastos necessários para concretizar a venda (R$ 100) = R$ 780.\n• Menor entre R$ 800 e R$ 780 = R$ 780 por vestido.\nPara 10 vestidos: 10 × R$ 780 = R$ 7.800 (alternativa B).',
    },
    {
      id: 'sim2-251-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Dora é responsável pelo controle do estoque do escritório em que trabalha. No estoque do escritório constavam, em 1 de junho, 50 unidades de determinado insumo ao preço unitário de R$20,00.\n\nNo dia 12 de junho, Dora registrou que entraram no estoque mais 100 unidades do insumo, ao preço de R$25,00 por unidade. Em 25 de junho, foi registrada a saída de 60 unidades do insumo, não havendo mais entradas ou saídas do insumo do estoque no mês.\n\nNa situação descrita, em 30 de junho, o valor do saldo do estoque do insumo, com base no método PEPS (primeiro a entrar, primeiro a sair), era de:',
      alternativas: [
        { letra: 'A', texto: 'R$2.050,00;' },
        { letra: 'B', texto: 'R$2.200,00;' },
        { letra: 'C', texto: 'R$2.250,00;' },
        { letra: 'D', texto: 'R$2.300,00;' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo método PEPS (Primeiro a Entrar, Primeiro a Sair), a saída de 60 unidades em 25/06 consome:\n• Todas as 50 unidades mais antigas (de R$ 20,00);\n• Mais 10 unidades do lote de 12/06 (de R$ 25,00).\nRestam em estoque no dia 30/06: 100 − 10 = 90 unidades do lote mais recente a R$ 25,00.\nSaldo final = 90 × R$ 25,00 = R$ 2.250,00 (alternativa C).',
    },
    {
      id: 'sim2-251-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma indústria S/A construiu uma plataforma de petróleo na costa norte e apresentou os seguintes gastos.\n\nConsidere o valor presente de R$ 4 milhões para a estimativa de desmontagem e remoção da plataforma.\n\nA partir das informações apresentadas, o custo do ativo imobilizado da plataforma será de:',
      tabela: {
        titulo: 'Gastos na construção da plataforma de petróleo',
        colunas: ['Descrição', 'Valor'],
        linhas: [
          ['Preparação do local', 'R$ 10 milhões'],
          ['Frete para recebimento das peças da instalação', 'R$ 3 milhões'],
          ['Instalação e montagem da plataforma', 'R$ 40 milhões'],
          ['Transferência das atividades para novo local (incluindo treinamento)', 'R$ 2 milhões'],
          ['Testes para verificação do funcionamento da plataforma', 'R$ 1 milhão'],
          ['Estimativa de desmontagem e remoção da plataforma', 'R$ 8 milhões'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$ 55 milhões;' },
        { letra: 'B', texto: 'R$ 58 milhões;' },
        { letra: 'C', texto: 'R$ 64 milhões;' },
        { letra: 'D', texto: 'R$ 66 milhões;' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TG 27 (CPC 27, itens 16 e 17), compõem o custo inicial do imobilizado os custos diretamente atribuíveis para colocá-lo em condições de operação e a estimativa inicial de desmontagem e remoção trazida a VALOR PRESENTE:\n• Preparação do local: R$ 10 milhões\n• Frete das peças da instalação: R$ 3 milhões\n• Instalação e montagem: R$ 40 milhões\n• Testes de funcionamento: R$ 1 milhão\n• Estimativa de desmontagem e remoção (a valor presente): R$ 4 milhões (não R$ 8 milhões!)\nTotal = 10 + 3 + 40 + 1 + 4 = R$ 58 milhões (alternativa B).\nCustos de transferência de atividades e treinamento (R$ 2 milhões) são expressamente excluídos do custo do imobilizado (item 19 do CPC 27) e vão para o resultado.',
    },
    {
      id: 'sim2-251-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Com relação ao reconhecimento dos gastos de formação de um ativo intangível formado internamente, avalie se as afirmativas a seguir são verdadeiras (V) ou falsas (F).\n\n( ) Durante a fase de pesquisa, a entidade não está apta a demonstrar a existência de ativo intangível que gerará prováveis benefícios econômicos futuros ou potencial de serviços, de modo que estes gastos são reconhecidos como variação patrimonial diminutiva quando incorridos.\n( ) Durante a fase de desenvolvimento, a entidade já tem certeza sobre a conclusão do ativo, de modo que estes gastos são reconhecidos imediatamente como ativo intangível.\n( ) Caso a entidade não consiga diferenciar a fase de pesquisa da fase de desenvolvimento de projeto interno de criação de ativo intangível, o gasto com o projeto deve ser tratado como incorrido apenas na fase de pesquisa.\n\nAs afirmativas são, respectivamente',
      alternativas: [
        { letra: 'A', texto: 'F – V – V.' },
        { letra: 'B', texto: 'V – V – F.' },
        { letra: 'C', texto: 'V – F – V.' },
        { letra: 'D', texto: 'V – F – F.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC TG 04 (CPC 04) e a NBC TSP 08 (Ativo Intangível):\n1ª (V): Na fase de pesquisa, nenhum intangível deve ser reconhecido — os gastos são reconhecidos como despesa (ou VPD no setor público) quando incorridos.\n2ª (F): Na fase de desenvolvimento, o reconhecimento NÃO é imediato nem baseado em "certeza absoluta"; a entidade só ativa o intangível se demonstrar cumulativamente os 6 requisitos técnicos, financeiros e comerciais da norma (viabilidade técnica, intenção, capacidade de uso/venda, geração de benefícios futuros, disponibilidade de recursos e mensuração confiável).\n3ª (V): Na impossibilidade de distinguir pesquisa de desenvolvimento, todo o gasto deve ser tratado como fase de pesquisa (despesa/VPD).\nSequência: V – F – V (alternativa C).',
    },
    {
      id: 'sim2-251-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 01/05/2023, um consultório médico adquiriu um televisor para a sua sala de espera por R$2.000 à vista. O frete para a entrega foi de R$100 e o televisor chegou no consultório em 01/06/2023. Na data, o consultório fez uma assinatura anual de serviço de streaming por R$600, para que os pacientes tivessem mais opções na sala de espera.\n\nA vida útil estimada do televisor é de 5 anos e o consultório utiliza o método da linha reta para depreciar os seus ativos imobilizados.\n\nAssinale a opção que indica o valor da depreciação acumulada do televisor em 31/12/2023.',
      alternativas: [
        { letra: 'A', texto: 'R$245.' },
        { letra: 'B', texto: 'R$280.' },
        { letra: 'C', texto: 'R$295.' },
        { letra: 'D', texto: 'R$315.' },
      ],
      gabarito: 'A',
      explicacao:
        '1) Custo do imobilizado (NBC TG 27): preço de aquisição (R$ 2.000) + frete de entrega (R$ 100) = R$ 2.100. A assinatura anual de streaming (R$ 600) é despesa operacional antecipada, não integra o custo do televisor.\n2) Depreciação mensal (linha reta, 5 anos = 60 meses): R$ 2.100 ÷ 60 = R$ 35,00/mês.\n3) Início da depreciação (item 55 do CPC 27): quando o ativo está disponível para uso — ou seja, em 01/06/2023 (data de chegada ao consultório), e não na data da compra em maio! De 01/06/2023 a 31/12/2023 decorrem 7 meses (jun, jul, ago, set, out, nov, dez).\n4) Depreciação acumulada = 7 × R$ 35,00 = R$ 245,00 (alternativa A).',
    },
    {
      id: 'sim2-251-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Uma sociedade empresária tinha uma van que era utilizada para o deslocamento de seus funcionários. A van foi comprada em 01/01/X1 por R$200.000 e tinha vida útil avaliada em 10 anos. A sociedade empresária não estimava valor residual e depreciava os seus ativos imobilizados de acordo com o método da linha reta.\n\nEm 31/12/X4, a sociedade empresária estimou que o valor justo líquido de despesas de venda da van era de R$135.000. Já o valor em uso era de R$100.000.\n\nAssinale a opção que indica se há necessidade de reconhecimento de uma despesa relacionada à perda por recuperabilidade da van e, caso, positivo, por qual valor.',
      alternativas: [
        { letra: 'A', texto: 'Sim. R$15.000.' },
        { letra: 'B', texto: 'Sim. R$20.000.' },
        { letra: 'C', texto: 'Sim. R$35.000.' },
        { letra: 'D', texto: 'Não há.' },
      ],
      gabarito: 'D',
      explicacao:
        '1) Valor Contábil em 31/12/X4 (4 anos completos: X1, X2, X3 e X4):\n   Depreciação anual = R$ 200.000 ÷ 10 = R$ 20.000/ano.\n   Depreciação acumulada em 4 anos = 4 × R$ 20.000 = R$ 80.000.\n   Valor Contábil (VC) = R$ 200.000 − R$ 80.000 = R$ 120.000.\n2) Valor Recuperável (VR) pela NBC TG 01 (CPC 01): maior entre Valor Justo líquido de despesas de venda (R$ 135.000) e Valor em Uso (R$ 100.000) → VR = R$ 135.000.\n3) Comparação: como VR (R$ 135.000) > VC (R$ 120.000), o ativo é plenamente recuperável e NÃO há perda por desvalorização a reconhecer (alternativa D).',
    },
    {
      id: 'sim2-251-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Um cinema foi processado por um grupo de clientes por ter oferecido as suas sessões com o ar condicionado desligado.\n\nNão há reconhecimento do fato nas demonstrações contábeis do cinema, e nem divulgação em notas explicativas. Pode-se concluir, em relação ao processo, que os contadores julgam que a probabilidade de uma saída de recursos',
      alternativas: [
        {
          letra: 'A',
          texto: 'é remota e não é possível estimar confiavelmente a obrigação.',
        },
        {
          letra: 'B',
          texto: 'é possível e não é possível estimar confiavelmente a obrigação.',
        },
        {
          letra: 'C',
          texto: 'é provável e uma estimativa confiável da obrigação pode ser feita.',
        },
        {
          letra: 'D',
          texto: 'é possível e uma estimativa confiável da obrigação pode ser feita.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Pela tabela decisória da NBC TG 25 (CPC 25 — Provisões, Passivos Contingentes e Ativos Contingentes):\n• Provável + estimativa confiável → reconhece Provisão e divulga em NE.\n• Possível (ou provável sem estimativa confiável) → não reconhece, mas DIVULGA em Notas Explicativas como Passivo Contingente.\n• Remota → NÃO reconhece e NÃO divulga em Notas Explicativas (alternativa A).',
    },
    {
      id: 'sim2-251-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'As Cias A e B apresentavam os seguintes balanços patrimoniais em 31/12/2023:\n\nAssinale a opção que indica, respectivamente, o saldo, no balanço patrimonial consolidado, de Contas a receber, Investimentos, Contas a pagar e Capital Social.',
      tabela: {
        titulo: 'Balanços Patrimoniais Individuais em 31/12/2023 (em R$)',
        colunas: ['Conta', 'Cia A', 'Cia B'],
        linhas: [
          ['ATIVO', '', ''],
          ['Disponibilidades', '100.000', '80.000'],
          ['Contas a receber da Cia B', '20.000', '—'],
          ['Investimentos (Cia B)', '60.000', '—'],
          ['Total do Ativo', '180.000', '80.000'],
          ['PASSIVO E PATRIMÔNIO LÍQUIDO', '', ''],
          ['Contas a pagar para a Cia A', '—', '20.000'],
          ['Capital Social', '180.000', '60.000'],
          ['Passivo + Patrimônio Líquido', '180.000', '80.000'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'zero; zero; zero; R$180.000.' },
        { letra: 'B', texto: 'zero; R$60.000; zero; R$180.000.' },
        { letra: 'C', texto: 'zero; R$60.000; zero; R$240.000.' },
        { letra: 'D', texto: 'R$20.000; R$60.000; R$20.000; R$240.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Na consolidação (NBC TG 36 / CPC 36), somam-se linha a linha os saldos de controladora e controlada e eliminam-se os saldos intragrupo e o investimento contra o PL da controlada:\n1) Contas a receber da Cia B (R$ 20.000) elimina-se contra Contas a pagar para a Cia A (R$ 20.000) → ambos ficam ZERO.\n2) Investimentos na Cia B (R$ 60.000, participação de 100%) elimina-se contra o Capital Social da Cia B (R$ 60.000) → Investimentos fica ZERO.\n3) Capital Social consolidado permanece apenas com o da controladora Cia A = R$ 180.000.\nOrdem pedida: zero; zero; zero; R$ 180.000 (alternativa A).',
    },
    {
      id: 'sim2-251-q30',
      numero: 30,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'João foi acusado, pelo Ministério Público, da prática de crime contra o patrimônio, sendo-lhe aplicada pena restritiva de direitos, além da imposição do dever de reparar o dano que causara. Pouco após o trânsito em julgado da sentença penal condenatória, João faleceu sem deixar patrimônio para os seus dois filhos.\n\nÀ luz da sistemática constitucional, é correto afirmar que os dois filhos de João:',
      alternativas: [
        {
          letra: 'A',
          texto: 'devem cumprir a pena restritiva de direitos, além de ressarcir o dano;',
        },
        {
          letra: 'B',
          texto: 'devem apenas ressarcir o dano, sem cumprir a pena restritiva de direitos;',
        },
        {
          letra: 'C',
          texto: 'devem cumprir apenas a pena restritiva de direitos, sem ressarcir o dano;',
        },
        {
          letra: 'D',
          texto:
            'não devem nem cumprir a pena restritiva de direitos nem ressarcir o dano;',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Pelo art. 5º, inciso XLV, da Constituição Federal (princípio da intranscendência/personalidade da pena), nenhuma pena passará da pessoa do condenado — logo, os filhos jamais cumprem a pena restritiva de direitos. Quanto à obrigação de reparar o dano, ela pode ser estendida aos sucessores apenas ATÉ O LIMITE DO VALOR DO PATRIMÔNIO TRANSFERIDO. Como João faleceu sem deixar patrimônio, os filhos também não devem ressarcir o dano (alternativa D).',
    },
    {
      id: 'sim2-251-q31',
      numero: 31,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'A sociedade empresária e-commerce XYZ, após obter boa aceitação de seus produtos no município de Macaé, decidiu alugar um galpão localizado no bairro Alto dos Cajueiros, pensando em facilitar a distribuição e o armazenamento de suas mercadorias.\n\nCom o objetivo de evitar possíveis prejuízos decorrentes de furtos, a sociedade empresária publicou anúncios com o intuito de contratar seguranças noturnos, que serão responsáveis pela proteção do patrimônio.\n\nDiante dessa informação, os seguintes candidatos se apresentaram para concorrer à vaga:\n\nI. Joana, mulher de 21 anos, com filho de 1 ano de idade.\nII. Micael, rapaz de 17 anos, recém-formado no ensino médio.\nIII. Teobaldo, homem de 42 anos, portador de surdez unilateral.\nIV. Natan, garoto de 13 anos, na condição de aprendiz.\n\nConforme o disposto na CLT, somente podem assumir a vaga:',
      alternativas: [
        { letra: 'A', texto: 'I e II.' },
        { letra: 'B', texto: 'II e III.' },
        { letra: 'C', texto: 'I e III.' },
        { letra: 'D', texto: 'II e IV.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o art. 7º, XXXIII, da CF/88 e o art. 404 da CLT, é PROIBIDO o trabalho noturno, perigoso ou insalubre a menores de 18 anos (e qualquer trabalho a menores de 16 anos, salvo na condição de aprendiz a partir de 14 anos — logo Natan, de 13 anos, sequer pode ser aprendiz, e Micael, de 17 anos, não pode exercer trabalho noturno). Joana (21 anos) e Teobaldo (42 anos) são maiores de 18 anos e não possuem qualquer vedação legal na CLT para trabalho noturno. Portanto, somente I e III (alternativa C).',
    },
    {
      id: 'sim2-251-q32',
      numero: 32,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'A cobrança de adicional de imposto de renda da pessoa jurídica para o montante de lucro tributável que exceder determinado valor é consequência direta de uma regra de regência deste tributo. Essa regra denomina-se',
      alternativas: [
        { letra: 'A', texto: 'Extrafiscalidade.' },
        { letra: 'B', texto: 'Progressividade.' },
        { letra: 'C', texto: 'Princípio da Irretroatividade.' },
        { letra: 'D', texto: 'Non-olet.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo art. 153, § 2º, inciso I, da Constituição Federal, o Imposto sobre a Renda (IRPF e IRPJ) é informado pelos critérios da generalidade, da universalidade e da PROGRESSIVIDADE — segundo a qual a alíquota (ou adicional de 10% no IRPJ acima de R$ 20.000/mês) cresce à medida que aumenta a base de cálculo (alternativa B).',
    },
    {
      id: 'sim2-251-q33',
      numero: 33,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Considere um dado cúbico com as faces numeradas de 1 a 6, mas de modo tal que, a cada vez que é lançado, a probabilidade de sair um número par é 2/3. Após ser lançado em sequência 5 vezes e em todas elas ter saído um número par, esse dado é lançado em sequência mais 3 vezes. A probabilidade de, nesses 3 últimos lançamentos, terem saído 3 números ímpares é:',
      alternativas: [
        { letra: 'A', texto: '1/27;' },
        { letra: 'B', texto: '1/9;' },
        { letra: 'C', texto: '5/27;' },
        { letra: 'D', texto: '5/9;' },
      ],
      gabarito: 'A',
      explicacao:
        'Os lançamentos de um dado são eventos INDEPENDENTES — os 5 resultados anteriores não alteram a probabilidade dos próximos lançamentos (evitando a "falácia do apostador").\n• P(par) = 2/3 ⇒ P(ímpar) = 1 − 2/3 = 1/3.\n• Probabilidade de saírem 3 ímpares consecutivos nos 3 últimos lançamentos = (1/3) × (1/3) × (1/3) = (1/3)³ = 1/27 (alternativa A).',
    },
    {
      id: 'sim2-251-q34',
      numero: 34,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Arnaldo aplicou R$ 350.000,00, a uma taxa de juros simples de 2% ao mês, que, ao final de um determinado período, rendeu juros de R$ 56.000,00. O período em que ficou aplicado o capital de Arnaldo que rendeu esse juro é igual a',
      alternativas: [
        { letra: 'A', texto: '4 meses.' },
        { letra: 'B', texto: '6 meses.' },
        { letra: 'C', texto: '7 meses.' },
        { letra: 'D', texto: '8 meses.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela fórmula de juros simples (J = C × i × t):\n56.000 = 350.000 × 0,02 × t\n56.000 = 7.000 × t\nt = 56.000 ÷ 7.000 = 8 meses (alternativa D).',
    },
    {
      id: 'sim2-251-q35',
      numero: 35,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'eventos-subsequentes',
      enunciado:
        'Após o período contábil, e antes da aprovação a que se referem as demonstrações contábeis, a administração de uma entidade determina que pretende liquidá-la.\n\nNesse caso, a entidade deve elaborar as demonstrações contábeis do período finalizado',
      alternativas: [
        { letra: 'A', texto: 'sem utilizar o pressuposto de continuidade.' },
        {
          letra: 'B',
          texto: 'em duas versões, seguindo e não seguindo o pressuposto de continuidade.',
        },
        {
          letra: 'C',
          texto:
            'de acordo com o pressuposto de continuidade, com ajustes nas principais contas.',
        },
        {
          letra: 'D',
          texto:
            'de acordo com o pressuposto de continuidade e divulgação do fato em notas explicativas.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC TG 24 (CPC 24, item 14) e a NBC TG 26 (CPC 26, item 25), a entidade NÃO deve elaborar suas demonstrações contábeis com base no pressuposto da continuidade se a administração determinar, após o período contábil (e antes da autorização para emissão), que pretende liquidar a entidade ou cessar os negócios. As demonstrações devem ser elaboradas em outra base (sem utilizar o pressuposto de continuidade), divulgando-se o critério adotado (alternativa A).',
    },
    {
      id: 'sim2-251-q36',
      numero: 36,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'cambio-instrumentos-financeiros',
      enunciado: 'Assinale a alternativa que indica apenas ativos monetários.',
      alternativas: [
        { letra: 'A', texto: 'Contas a receber de clientes e aplicações financeiras.' },
        { letra: 'B', texto: 'Estoques e contas a receber de clientes.' },
        { letra: 'C', texto: 'Gastos para desenvolvimento e estoques.' },
        { letra: 'D', texto: 'Veículo utilizado na atividade fim e aplicações financeiras.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pela NBC TG 02 (CPC 02, item 8), itens monetários são dinheiro mantido em caixa e ativos/passivos a serem recebidos ou pagos em um número fixo ou determinável de unidades de moeda — como Contas a Receber de Clientes e Aplicações Financeiras (alternativa A). Estoques, gastos de desenvolvimento (intangível) e veículos (imobilizado) são itens NÃO monetários.',
    },
    {
      id: 'sim2-251-q37',
      numero: 37,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'operacoes-financeiras-duplicatas-pecld',
      enunciado:
        'Uma empresa comercial vendeu R$ 100.000,00 para diversos clientes, para serem recebidos em 12 meses. O componente financeiro embutido no valor dessas vendas é relevante, e essas operações de vendas a prazo prefixadas são trazidas ao seu valor presente na data das transações, em função de seus prazos, com base em taxa estimada do custo médio ponderado de capital da empresa de 10% ao ano. Assim, ao estimar as perdas com essas vendas, em função do não recebimento dos valores, a empresa estimou que 1% do total não seria recebido.\n\nConsiderando-se as informações apresentadas, o contador:',
      alternativas: [
        {
          letra: 'A',
          texto: 'creditou um valor de R$ 90.000,00 na conta de receita de vendas;',
        },
        {
          letra: 'B',
          texto: 'creditou um valor de R$ 100.000,00 na conta de receita de vendas;',
        },
        {
          letra: 'C',
          texto:
            'debitou um valor de R$ 900,00 na conta de despesas de perdas estimadas com crédito de liquidação duvidosa;',
        },
        {
          letra: 'D',
          texto:
            'debitou um valor de R$ 909,09 na conta de despesas de perdas estimadas com crédito de liquidação duvidosa;',
        },
      ],
      gabarito: 'D',
      explicacao:
        '1) Ajuste a Valor Presente (NBC TG 12 / CPC 12 e CPC 47):\n   VP = R$ 100.000 ÷ (1 + 0,10)¹ = R$ 100.000 ÷ 1,10 = R$ 90.909,09.\n   Logo, a Receita de Vendas creditada na data da venda é de R$ 90.909,09 (e R$ 9.090,91 ficam em AVP – Juros a Apropriar, o que elimina A e B).\n2) Cálculo da PECLD sobre o valor contábil inicial do recebível (VP):\n   PECLD = 1% × R$ 90.909,09 = R$ 909,09.\n   Lançamento: D – Despesa com PECLD R$ 909,09 / C – PECLD (redutora do Ativo) R$ 909,09 (alternativa D).',
    },
    {
      id: 'sim2-251-q38',
      numero: 38,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'goodwill-cpc15',
      enunciado:
        'A empresa Alfa irá fundir-se com a empresa Beta, ambas sociedades anônimas. Os termos da fusão serão de que Beta oferecerá duas de suas ações para cada ação de Alfa.\nNessa operação não haverá contrapartida em dinheiro. O ativo de Beta é de R$ 500 milhões e de Alfa é de R$ 250 milhões. Após a emissão das ações, o conselho de administração será composto de 30% de diretores de Alfa e o restante de Beta.\nO grupo passará a ser denominado Grupo Beta. Três meses após a aquisição, 20% de Alfa é vendida.\n\nSegundo as informações apresentadas e os preceitos do CPC 15 - Combinação de Negócios, a situação caracteriza:',
      alternativas: [
        { letra: 'A', texto: 'operação em conjunto;' },
        { letra: 'B', texto: 'incorporação reversa;' },
        { letra: 'C', texto: 'compra vantajosa;' },
        { letra: 'D', texto: 'Beta como adquirente.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo os itens B14 a B18 do CPC 15 (NBC TG 15 — Combinação de Negócios), na identificação do adquirente em combinações mediante troca de instrumentos patrimoniais, avalia-se quem obtém o controle: Beta emite as ações, detém porte econômico significativamente maior (ativo de R$ 500 milhões contra R$ 250 milhões de Alfa), indica a maioria absoluta do conselho de administração (70%) e dá nome ao grupo resultante. Todos os critérios apontam Beta como adquirente (alternativa D).',
    },
    {
      id: 'sim2-251-q39',
      numero: 39,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Após ser contratado por um cliente, um contador identificou uma circunstância adversa que poderia gerar riscos e ameaças ou influir na decisão dos usuários dos relatórios e serviços contábeis.\n\nDe acordo com a NBC PG 01 – Código de Ética Profissional do Contador, o contador deve',
      alternativas: [
        { letra: 'A', texto: 'manter em sigilo a circunstância adversa e renunciar ao trabalho.' },
        {
          letra: 'B',
          texto: 'comunicar ao cliente, em documento reservado, a circunstância adversa.',
        },
        {
          letra: 'C',
          texto: 'comunicar aos usuários, com ampla divulgação pública, a circunstância adversa.',
        },
        {
          letra: 'D',
          texto:
            'pagamento antecipado de despesas que deverão ser usufruídas e apropriadas linearmente em 3 anos.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC PG 01 (item 4, alínea "f"), é dever do contador comunicar ao cliente ou empregador, sempre em documento reservado, eventual circunstância adversa que possa gerar riscos e ameaças ou influir na decisão dos usuários dos relatórios e serviços contábeis (alternativa B).',
    },
    {
      id: 'sim2-251-q40',
      numero: 40,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'O Código de Ética Profissional do Contador prevê que, na aplicação das sanções éticas, pode ser considerada atenuante a',
      alternativas: [
        { letra: 'A', texto: 'ausência de punição ética anterior.' },
        { letra: 'B', texto: 'prestação de serviços irrelevantes à contabilidade.' },
        { letra: 'C', texto: 'aplicação de desarrimo.' },
        { letra: 'D', texto: 'ação desenvolvida contra prerrogativas profissionais.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo item 21 da NBC PG 01 (Código de Ética Profissional do Contador), são consideradas atenuantes na aplicação das sanções éticas: (a) ação desenvolvida EM DEFESA de prerrogativa profissional; (b) ausência de punição ética anterior (alternativa A); (c) prestação de serviços RELEVANTES à Contabilidade; e (d) aplicação de salvaguardas.',
    },
    {
      id: 'sim2-251-q41',
      numero: 41,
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
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC PG 100 (R1) — Cumprimento do Código, dos Princípios Fundamentais e da Estrutura Conceitual:\n• (1) Interesse próprio: interesse financeiro ou outro influencia inadequadamente julgamento/comportamento.\n• (3) Defesa de interesse do cliente: promover/defender posição de cliente ou empregador comprometendo a objetividade.\n• (4) Intimidação: dissuadido de agir objetivamente por pressões reais ou aparentes.\n• (2) Autorrevisão: não avaliar adequadamente resultados de julgamento/atividade anterior própria ou da firma.\nOrdem correta: 1 – 3 – 4 – 2 (alternativa A).',
    },
    {
      id: 'sim2-251-q42',
      numero: 42,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Considerando as disposições da Resolução CFC nº 1.328/2011, as Normas Brasileiras de Contabilidade (NBCs) são classificáveis em normas profissionais (NBC PG, NBC PA, NBC PI, NBC PP) e normas técnicas (NBC TG, NBC TSP, NBC TA, NBC TR, NBC TO, NBC TSC, NBC TI, NBC TP, NBC TASP).\n\nUm contador, no exercício da função de perito contábil, está sujeito às seguintes determinações:\n1. Etapas para realização da perícia: planejamento; termos e atas; execução; laudo pericial contábil e parecer pericial contábil.\n2. Conduta no exercício da perícia: impedimentos profissionais; responsabilidade; zelo profissional; plano de trabalho e honorários.\n3. Conduta em relação aos colegas de classe: consideração; respeito; apreço; solidariedade; não fazer referências desabonadoras ou prejudiciais sobre colegas.\n4. Educação Profissional Continuada (EPC).\n5. Exame de Qualificação Técnica para Perito Contábil.\n\nConsiderando as disposições contidas na Resolução CFC nº 1.328/2020 e no conteúdo das normas nela citadas, assinale a afirmativa correta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'As determinações descritas em 3 estão na NBC PP 01 (R1) – Perito contábil: norma técnica aplicável à execução dos trabalhos e obriga aos contadores indistintamente.',
        },
        {
          letra: 'B',
          texto:
            'As determinações descritas em 2 são tratadas na NBC PG 01 – Código de Ética Profissional do Contador: norma profissional aplicável aos contadores que atuam como peritos contábeis.',
        },
        {
          letra: 'C',
          texto:
            'As determinações descritas em 1 se referem à NBC TP 01 (R1) – Perícia contábil: norma técnica aplicável aos trabalhos de perícia.',
        },
        {
          letra: 'D',
          texto:
            'As determinações descritas em 5 são tratadas na NBC PP 02 – Exame de Qualificação Técnica para Perito Contábil: de norma profissional de cumprimento voluntário aos contadores que pretendem atuar como peritos contábeis.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Pela estrutura da Resolução CFC nº 1.328/2011:\n• (C) Correta: as etapas técnicas de execução da perícia (planejamento, termos/atas, execução, laudo e parecer) constam na NBC TP 01 (R1) — Norma TÉCNICA de Perícia Contábil.\n• (A) Incorreta: conduta com colegas de classe (item 3) está na NBC PG 01 (Código de Ética), e a NBC PP 01 é norma PROFISSIONAL, não técnica.\n• (B) Incorreta: impedimentos, zelo, plano de trabalho e honorários periciais (item 2) constam na NBC PP 01 (R1), não na NBC PG 01.\n• (D) Incorreta: o Exame de Qualificação Técnica para inscrição no CNPC (NBC PP 02) não é "voluntário" para quem deseja o registro no Cadastro Nacional de Peritos Contábeis.',
    },
    {
      id: 'sim2-251-q43',
      numero: 43,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'No que tange ao conceito de honorários da perícia contábil, é correto afirmar, com base na NBC PP 01 (R1) – PERITO CONTÁBIL, que',
      alternativas: [
        {
          letra: 'A',
          texto:
            'os honorários periciais fixados ou arbitrados e não quitados podem ser executados, judicialmente, pelo perito em conformidade com os dispositivos do Código de Processo Civil.',
        },
        {
          letra: 'B',
          texto:
            'ainda que a perícia seja considerada inconclusiva ou ineficiente, não há hipótese prevista em lei que determine a devolução parcial ou total dos valores recebidos.',
        },
        {
          letra: 'C',
          texto:
            'o perito nomeado pode requerer a liberação de até 30% dos honorários depositados, quando julgar necessário para o custeio antes do início dos trabalhos.',
        },
        {
          letra: 'D',
          texto:
            'na elaboração da proposta de honorários, o perito deve considerar, entre outros fatores: quem será o magistrado da causa; quem são as partes da causa; a complexidade da matéria e o prazo estabelecido para o recebimento dos honorários.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC PP 01 (R1) e o CPC:\n• (A) Correta: os honorários periciais fixados ou arbitrados judicialmente constituem título executivo judicial (art. 515, V, do CPC) e podem ser executados pelo perito caso não quitados.\n• (B) Incorreta: o art. 465, § 5º, do CPC autoriza o juiz a reduzir a remuneração se o trabalho for inconclusivo ou deficiente.\n• (C) Incorreta: o limite de levantamento antecipado previsto no art. 465, § 4º, do CPC é de até 50% (não 30%).\n• (D) Incorreta: quem é o magistrado ou quem são as partes não são critérios para precificação de honorários periciais.',
    },
    {
      id: 'sim2-251-q44',
      numero: 44,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'A NBC TP 01 (R1)/2020, que dá nova redação à NBC TP 01, estabelece que os procedimentos periciais contábeis objetivam fundamentar o laudo pericial.\n\nDentre esses procedimentos, aquele que busca constatar o que está oculto por quaisquer circunstâncias é o da',
      alternativas: [
        { letra: 'A', texto: 'avaliação' },
        { letra: 'B', texto: 'indagação' },
        { letra: 'C', texto: 'investigação' },
        { letra: 'D', texto: 'mensuração' },
      ],
      gabarito: 'C',
      explicacao:
        'Nos termos do item 42 da NBC TP 01 (R1), a INVESTIGAÇÃO é a pesquisa que busca trazer ao laudo pericial contábil ou parecer pericial contábil o que está OCULTO por quaisquer circunstâncias (alternativa C). (Avaliação = estabelecer valor de bens/direitos/obrigações; Indagação = busca de informações por entrevista; Mensuração = qualificação e quantificação física.)',
    },
    {
      id: 'sim2-251-q45',
      numero: 45,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'controladoria-transferencia-eva',
      enunciado:
        'Entre os requisitos necessários para o desempenho da função da Controladoria, podem-se elencar os que são apresentados a seguir, EXCETO:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'habilidade de avaliar todas as áreas e atividades da organização, garantindo que os objetivos da mesma estejam sendo cumpridos, e buscando essa concretização quando houver desvios das funções e atividades organizacionais.',
        },
        {
          letra: 'B',
          texto:
            'habilidade de bem expressar-se oralmente e por escrito e profundo conhecimento dos princípios contábeis e das implicações fiscais que afetam o resultado empresarial.',
        },
        {
          letra: 'C',
          texto:
            'habilidade para analisar dados contábeis e estatísticos que são a base direcionadora de sua ação e conhecimento de informática suficiente para propor modelos de aglutinação e simulação das diversas combinações de dados.',
        },
        {
          letra: 'D',
          texto:
            'bom conhecimento do ramo de atividade do qual a empresa faz parte, assim como dos problemas e das vantagens que afetam o setor.',
        },
      ],
      gabarito: 'A',
      notaGabarito:
        'Gabarito oficial A confirmado. Nota de auditoria: o comentário do PDF confundiu o comando "EXCETO"; abaixo consta a fundamentação técnica correta da doutrina de Controladoria.',
      explicacao:
        'As alternativas B, C e D reproduzem requisitos clássicos do perfil do Controller na doutrina de Controladoria (comunicação clara e domínio contábil/fiscal, análise de dados contábeis/estatísticos e sistemas de informação, e amplo conhecimento do setor de atuação). Já a alternativa A é a EXCEÇÃO porque a Controladoria é órgão de assessoria/suporte informacional e controle — ela identifica desvios e subsidia os gestores, mas NÃO possui autoridade executiva para "garantir" ou concretizar diretamente o cumprimento das metas operacionais de todas as áreas (papel exclusivo dos gestores de linha e da alta administração).',
    },
    {
      id: 'sim2-251-q46',
      numero: 46,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma sociedade empresária possui uma sala para atendimento médico em um prédio no Centro da cidade, que aluga a terceiros por diárias integrais. O preço cobrado pela diária é de R$ 2.000. O prédio comercial funciona durante 20 dias em cada mês. Os custos fixos totais da sala, para a sociedade empresária, são de R$ 9.000 ao mês, enquanto os custos variáveis unitários são de R$ 800 ao dia.\n\nEm seu ponto de equilíbrio contábil, as salas comerciais devem apresentar a seguinte taxa de ocupação mensal:',
      alternativas: [
        { letra: 'A', texto: '22,5%' },
        { letra: 'B', texto: '40,0%' },
        { letra: 'C', texto: '25,0%' },
        { letra: 'D', texto: '37,5%' },
      ],
      gabarito: 'B',
      explicacao:
        '1) Margem de Contribuição por diária = R$ 2.000 − R$ 800 = R$ 1.200.\n2) Ponto de Equilíbrio Contábil (PEC) = R$ 9.000 ÷ R$ 1.200 = 7,5 diárias.\n3) ATENÇÃO à pegadinha FGV: o enunciado informa que a sala é alugada por DIÁRIAS INTEGRAIS! Com 7 diárias há prejuízo (7 × 1.200 = R$ 8.400 < R$ 9.000); logo, são necessárias no mínimo 8 diárias integrais para atingir/superar o ponto de equilíbrio.\n4) Taxa de ocupação mensal = 8 diárias ÷ 20 dias de funcionamento = 0,40 = 40,0% (alternativa B).',
    },
    {
      id: 'sim2-251-q47',
      numero: 47,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-mc-fator-limitante',
      enunciado:
        'Uma fábrica produziu e vendeu, no primeiro trimestre de 2024, 6.000 mochilas. Do valor, 20% foram pagos a seus vendedores em abril de 2024, como comissão sobre as vendas. Além disso, o custo variável unitário da mochila foi de R$ 40 e a receita bruta reconhecida foi de R$ 540.000. O valor foi recebido à vista.\n\nAssinale a opção que indica a margem de contribuição unitária da mochila no período.',
      alternativas: [
        { letra: 'A', texto: 'R$ 48.' },
        { letra: 'B', texto: 'R$ 32.' },
        { letra: 'C', texto: 'R$ 50.' },
        { letra: 'D', texto: 'R$ 72.' },
      ],
      gabarito: 'B',
      explicacao:
        'Preço de venda unitário = R$ 540.000 ÷ 6.000 = R$ 90,00.\nComissão unitária (20% sobre a venda, pelo regime de competência) = 20% × R$ 90,00 = R$ 18,00.\nCusto variável unitário = R$ 40,00.\nMargem de Contribuição Unitária = R$ 90 − R$ 40 − R$ 18 = R$ 32,00 (alternativa B).',
    },
    {
      id: 'sim2-251-q48',
      numero: 48,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'custos-oportunidade-perdido',
      enunciado:
        'Uma pessoa tinha quatro propostas de emprego, que apresentavam benefícios e oportunidades semelhantes. A primeira oferecia salário de R$ 10.000,00, a segunda de R$ 7.000,00, a terceira de R$ 6.000 e a quarta de R$ 8.000,00.\n\nCom base em aspectos monetários, ela escolheu o emprego que oferecia salário de R$ 10.000,00. Seu custo de oportunidade por essa escolha foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 2.000,00.' },
        { letra: 'B', texto: 'R$ 7.000,00.' },
        { letra: 'C', texto: 'R$ 8.000,00.' },
        { letra: 'D', texto: 'R$ 21.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Custo de oportunidade representa o valor da MELHOR alternativa econômica preterida (sacrificada) ao fazer uma escolha. Ao escolher a proposta de R$ 10.000,00, dentre as três opções abandonadas (R$ 7.000, R$ 6.000 e R$ 8.000), a melhor alternativa de que abriu mão foi R$ 8.000,00 (alternativa C).',
    },
    {
      id: 'sim2-251-q49',
      numero: 49,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'O grande filósofo grego Platão disse:\n\n“A punição que os bons sofrem, quando se recusam a tomar parte do governo, é viver sob o governo dos maus.”\n\nCom essa frase, Platão valoriza:',
      alternativas: [
        { letra: 'A', texto: 'A solidariedade com os mais pobres.' },
        { letra: 'B', texto: 'A bondade mesmo em relação aos inimigos.' },
        { letra: 'C', texto: 'A vigilância constante dos atos governamentais.' },
        { letra: 'D', texto: 'A participação política na sociedade.' },
      ],
      gabarito: 'D',
      explicacao:
        'Ao alertar que a omissão dos bons ("recusar-se a tomar parte do governo") conduz ao domínio dos maus, a frase de Platão defende e valoriza a participação ativa dos cidadãos na vida política da sociedade (alternativa D).',
    },
    {
      id: 'sim2-251-q50',
      numero: 50,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Assinale a frase em que a locução sublinhada foi corretamente substituída por um só vocábulo.',
      alternativas: [
        {
          letra: 'A',
          texto: 'O manancial desaprova quase sempre o itinerário do rio. / pluvial.',
        },
        {
          letra: 'B',
          texto:
            'A felicidade ou a infelicidade dos homens depende tanto de seus humores quanto de sua sorte. / masculina.',
        },
        {
          letra: 'C',
          texto:
            'Basta um minuto para fazer um herói; mas é necessária uma vida inteira para fazer um homem de bem. / benevolente.',
        },
        {
          letra: 'D',
          texto:
            'Nas situações de crise lembra-te de que deves conservar tranquila a tua cabeça. / críticas.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Apenas a alternativa D apresenta substituição semanticamente correta: "situações de crise" = "situações críticas".\nErros das demais:\n• (A) "do rio" corresponde a FLUVIAL (pluvial refere-se à chuva).\n• (B) "dos homens" (no sentido de humanidade) corresponde a HUMANA, e não "masculina".\n• (C) "de bem" (honesto, íntegro, honrado) não equivale estritamente a "benevolente" (bondoso/indulgente).',
    },
  ],
};
