import { Exam } from '../../types/study';

/**
 * Simulado 1 — Exame de Suficiência CFC 2025.1 (Contabilidade Facilitada · Padrão FGV).
 * 50 questões objetivas (A–D) extraídas integralmente do caderno oficial do simulado,
 * com gabarito conferido pelos slides de correção oficiais (CORRECAO_SIMULADO_2025.1)
 * e comentários técnicos auditados (incluindo correção de errata de digitação na Q15).
 */
export const EXAM_SIMULADO_1_CFC_2025_1: Exam = {
  id: 'simulado-1-cfc-2025-1',
  titulo: 'Simulado 1 — CFC 2025.1 (Padrão FGV)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2025,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado completo com 50 questões objetivas (A–D) no padrão FGV, cobrindo Contabilidade Geral e NBCs (CPC 00, CPC 01, CPC 06, CPC 09, CPC 12, CPC 16, CPC 25, CPC 26, CPC 27, CPC 36), Custos, CASP, Auditoria, Perícia, Ética, Análise de Balanços, Controladoria, Direito, Estatística, Matemática Financeira e Português.',
  pdfProvaUrl: '/assets/aistudio/CADERNO_SIMULADO_2025.1_f13432cf.pdf',
  pdfGabaritoUrl: '/assets/aistudio/CORRECAO_SIMULADO_2025.1_2c403ed4.pdf',
  pdfComentadaUrl: '/assets/aistudio/CORRECAO_SIMULADO_2025.1_2c403ed4.pdf',
  questoes: [
    {
      id: 'sim1-251-q1',
      numero: 1,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma empresa tem contas bancárias em três diferentes instituições. Em 31/12/X0, os saldos eram os seguintes:\n\n• Banco A: R$ 20.000\n• Banco B: R$ 18.000\n• Banco C: (R$ 10.000)\n\nAssinale a opção que indica a contabilização da conta no Banco C no balanço patrimonial da entidade.',
      alternativas: [
        { letra: 'A', texto: 'Passivo circulante.' },
        { letra: 'B', texto: 'Ativo circulante.' },
        { letra: 'C', texto: 'Retificadora do ativo circulante.' },
        { letra: 'D', texto: 'Ativo realizável a longo prazo.' },
      ],
      gabarito: 'A',
      explicacao:
        'O saldo negativo (credor) em conta bancária representa descoberto bancário (uso de limite/cheque especial), configurando obrigação de curto prazo perante a instituição financeira. Pelo princípio da não compensação de ativos e passivos (CPC 26 / NBC TG 26, item 32), não se abate esse saldo das demais contas bancárias positivas: ele deve ser classificado no Passivo Circulante (alternativa A).',
    },
    {
      id: 'sim1-251-q2',
      numero: 2,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'arrendamento-cpc06',
      enunciado:
        'Com a adoção do CPC 06 (R2), que trata de Arrendamentos, surgiram mudanças significativas na estrutura de apresentação das demonstrações contábeis para promover a convergência aos padrões internacionais. Em relação ao impacto no Balanço Patrimonial, é correto afirmar que:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'arrendamentos de curto prazo, definidos como aqueles com prazo igual ou inferior a 24 meses na data de início, estão isentos de reconhecimento.',
        },
        {
          letra: 'B',
          texto: 'o ativo de direito de uso deve ser mensurado inicialmente ao valor justo.',
        },
        {
          letra: 'C',
          texto:
            'para o arrendatário, arrendamentos operacionais e financeiros são tratados de forma idêntica, em um modelo contábil simétrico.',
        },
        {
          letra: 'D',
          texto: 'o passivo de arrendamento deve ser mensurado, inicialmente, pelo custo.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo CPC 06 (R2) / NBC TG 06 (R3), para o arrendatário foi abolida a distinção contábil entre arrendamento operacional e financeiro: ambos seguem modelo único de reconhecimento no Balanço Patrimonial (Ativo de Direito de Uso + Passivo de Arrendamento) (alternativa C). A (incorreta): curto prazo é prazo igual ou inferior a 12 meses (não 24). B (incorreta): o ativo de direito de uso é mensurado inicialmente ao custo. D (incorreta): o passivo de arrendamento é mensurado inicialmente pelo valor presente dos pagamentos de arrendamento não efetuados.',
    },
    {
      id: 'sim1-251-q3',
      numero: 3,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'operacoes-financeiras-duplicatas-pecld',
      enunciado:
        'Em 31/12/2022, uma sociedade empresária apresentava em seu balanço patrimonial um saldo de R$58.500 na conta “Clientes”. A composição da conta era a seguinte:\n\n• Contas a receber de clientes: R$60.000;\n• Perdas estimadas com crédito de liquidação duvidosa (PECLD): (R$1.500).\n\nEm janeiro de 2023, todos os clientes pagaram o que deviam. O recebimento trouxe um aumento no Resultado de:',
      alternativas: [
        { letra: 'A', texto: 'zero.' },
        { letra: 'B', texto: 'R$1.500.' },
        { letra: 'C', texto: 'R$58.500.' },
        { letra: 'D', texto: 'R$60.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'O recebimento integral dos R$ 60.000 é um fato permutativo (D – Caixa / C – Clientes: R$ 60.000), sem impacto direto na DRE. Contudo, como não houve inadimplência, a PECLD de R$ 1.500 deixa de existir e deve ser revertida contra o resultado: D – PECLD (Retif. AC) R$ 1.500 / C – Reversão de PECLD (Receita/DRE) R$ 1.500, gerando aumento de R$ 1.500 no Resultado (alternativa B).',
    },
    {
      id: 'sim1-251-q4',
      numero: 4,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Uma loja de eletrônicos apresentava os seguintes saldos em sua Demonstração do Resultado do Exercício em 31/12/2023:\n\n• Receita Bruta de Vendas: R$80.000;\n• Custo das Mercadorias Vendidas: R$30.000;\n• Despesas Operacionais: R$22.000.\n\nNo ano, não houve devoluções de vendas nem perdas por inadimplência.\n\nAssinale a opção que indica a Receita Líquida de Vendas da loja em 31/12/2023, desconsiderando os tributos incidentes:',
      alternativas: [
        { letra: 'A', texto: 'R$28.000.' },
        { letra: 'B', texto: 'R$50.000.' },
        { letra: 'C', texto: 'R$58.000.' },
        { letra: 'D', texto: 'R$80.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Na estrutura da DRE (Lei nº 6.404/1976, art. 187), a Receita Líquida de Vendas resulta da Receita Bruta menos devoluções, abatimentos, descontos incondicionais e tributos incidentes sobre vendas. Não havendo devoluções nem tributos (por determinação do enunciado), a Receita Líquida coincide com a Receita Bruta: R$ 80.000 (alternativa D). CMV (R$ 30.000) é deduzido apenas para apurar o Lucro Bruto (R$ 50.000), e Despesas Operacionais (R$ 22.000) para apurar o Resultado Operacional (R$ 28.000).',
    },
    {
      id: 'sim1-251-q5',
      numero: 5,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'As notas explicativas têm o propósito de divulgar as informações exigidas pelos pronunciamentos, interpretações e comunicados técnicos que não tenham sido apresentadas diretamente nas demonstrações contábeis.\n\nAdicionalmente, devem fornecer informações complementares que, embora não tenham sido apresentadas nas demonstrações contábeis, sejam:',
      alternativas: [
        { letra: 'A', texto: 'utilizadas para a tomada de decisões.' },
        { letra: 'B', texto: 'essenciais para a verificação.' },
        { letra: 'C', texto: 'relevantes para sua compreensão.' },
        { letra: 'D', texto: 'benéficas à administração.' },
      ],
      gabarito: 'C',
      explicacao:
        'Literalidade do item 112(c) do CPC 26 (R1) / NBC TG 26 (R5) — Apresentação das Demonstrações Contábeis: as notas explicativas devem fornecer informações adicionais que não tenham sido apresentadas nas demonstrações contábeis, mas que sejam relevantes para sua compreensão (alternativa C).',
    },
    {
      id: 'sim1-251-q6',
      numero: 6,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em 31/12/2023, uma companhia marítima apresentava os seguintes saldos em seu balanço patrimonial:\n\n• Ativo Total: R$500.000.\n• Patrimônio Líquido: R$500.000.\n\nEm janeiro de 2024, a companhia vendeu 30 pacotes de cruzeiro no trecho Rio de Janeiro-Buenos Aires, cada um por R$3.000. O valor foi recebido integralmente no próprio mês, e a viagem foi marcada para março.\n\nEm fevereiro, 8 passageiros pagaram uma multa individual e não reembolsável de R$600, referente ao cancelamento da reserva original.\n\nA viagem desses passageiros foi remarcada para junho. Em 31/03/2024, o passivo da companhia marítima era de:',
      alternativas: [
        { letra: 'A', texto: 'R$4.800.' },
        { letra: 'B', texto: 'zero.' },
        { letra: 'C', texto: 'R$18.000.' },
        { letra: 'D', texto: 'R$24.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Em 31/12/2023, Passivo = Ativo (500.000) − PL (500.000) = zero. Em jan/2024, a venda antecipada de 30 pacotes gerou Passivo Contratual (Adiantamento de Clientes) de 30 × R$ 3.000 = R$ 90.000. Em fev/2024, a multa de cancelamento (8 × R$ 600 = R$ 4.800) é não reembolsável e constitui receita imediata, não aumentando o passivo. Em mar/2024, os 22 passageiros que viajaram tiveram sua receita reconhecida (baixa de R$ 66.000 do passivo). Assim, em 31/03/2024 restam pendentes no Passivo apenas os 8 pacotes remarcados para junho: 8 × R$ 3.000 = R$ 24.000 (alternativa D).',
    },
    {
      id: 'sim1-251-q7',
      numero: 7,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 01/05/2023, um consultório médico adquiriu um televisor para a sua sala de espera por R$2.000 à vista. O frete para a entrega foi de R$100 e o televisor chegou no consultório em 01/06/2023.\n\nNa data, o consultório fez uma assinatura anual de serviço de streaming por R$600, para que os pacientes tivessem mais opções na sala de espera.\n\nA vida útil estimada do televisor é de 5 anos e o consultório utiliza o método da linha reta para depreciar os seus ativos imobilizados.\n\nAssinale a opção que indica o valor da depreciação acumulada do televisor em 31/12/2023.',
      alternativas: [
        { letra: 'A', texto: 'R$ 245.' },
        { letra: 'B', texto: 'R$ 280.' },
        { letra: 'C', texto: 'R$ 295.' },
        { letra: 'D', texto: 'R$ 315.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo CPC 27 (NBC TG 27), o custo do imobilizado inclui o preço de compra (R$ 2.000) e os custos diretamente atribuíveis para colocá-lo no local e condições de uso, como o frete (R$ 100), totalizando R$ 2.100. A assinatura anual de streaming (R$ 600) é despesa operacional (apropriada pro rata), não compõe o imobilizado. A depreciação inicia quando o ativo está disponível para uso (01/06/2023), somando 7 meses até 31/12/2023 (jun a dez). Taxa mensal = R$ 2.100 / 60 meses = R$ 35/mês → 7 × R$ 35 = R$ 245 (alternativa A).',
    },
    {
      id: 'sim1-251-q8',
      numero: 8,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'A Cia Vasconcelos é controladora da Cia Rabelo mediante participação societária equivalente a 70% do capital social da Cia Rabelo. No balanço patrimonial, a participação dos não controladores deve ser apresentada',
      alternativas: [
        { letra: 'A', texto: 'no passivo, no balanço patrimonial consolidado.' },
        { letra: 'B', texto: 'no patrimônio líquido, no balanço patrimonial consolidado.' },
        {
          letra: 'C',
          texto: 'no patrimônio líquido, no balanço patrimonial individual da Cia Vasconcelos.',
        },
        {
          letra: 'D',
          texto: 'no passivo, no balanço patrimonial individual da Cia Vasconcelos.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o CPC 36 (R3) / NBC TG 36 (R3), item 22, a controladora deve apresentar as participações de não controladores no Balanço Patrimonial consolidado, dentro do Patrimônio Líquido, separadamente do patrimônio líquido dos proprietários da controladora (alternativa B). No balanço individual da controladora não há participação de não controladores.',
    },
    {
      id: 'sim1-251-q9',
      numero: 9,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma empresa produz e vende camisetas esportivas. Em 01/01/X0, o valor do estoque inicial de camisetas era de R$ 20.000. No ano de X1, foram reconhecidos os seguintes custos na produção das camisetas:\n\n• Matéria-prima: R$ 150.000\n• Mão de obra direta: R$ 100.000\n• Mão de obra indireta: R$ 50.000\n• Aluguel da fábrica: R$ 45.000\n• Depreciação das máquinas: R$ 35.000\n• Energia elétrica: R$ 25.000\n\nEm 31/12/X1, o valor do estoque final de camisetas era de R$ 10.000. Assinale a alternativa que apresenta corretamente os custos de transformação.',
      alternativas: [
        { letra: 'A', texto: 'R$ 180.000' },
        { letra: 'B', texto: 'R$ 230.000' },
        { letra: 'C', texto: 'R$ 255.000' },
        { letra: 'D', texto: 'R$ 275.000' },
      ],
      gabarito: 'C',
      explicacao:
        'Custos de Transformação (ou de Conversão) representam o esforço fabril para transformar a matéria-prima em produto acabado: MOD + CIF (Custos Indiretos de Fabricação). Somando: MOD (R$ 100.000) + MOI (R$ 50.000) + Aluguel da fábrica (R$ 45.000) + Depreciação das máquinas (R$ 35.000) + Energia elétrica fabril (R$ 25.000) = R$ 255.000 (alternativa C). A matéria-prima não entra nos custos de transformação (entra nos custos primários: MP + MOD).',
    },
    {
      id: 'sim1-251-q10',
      numero: 10,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'No início do ano de X0, uma empresa adquiriu a prazo um equipamento para ser utilizado em sua linha de produção. No momento da aquisição, esse equipamento é classificado como:',
      alternativas: [
        { letra: 'A', texto: 'Um custo.' },
        { letra: 'B', texto: 'Um desembolso.' },
        { letra: 'C', texto: 'Um investimento.' },
        { letra: 'D', texto: 'Uma despesa.' },
      ],
      gabarito: 'C',
      explicacao:
        'Na terminologia de Contabilidade de Custos (Eliseu Martins), o gasto ativado em função de sua vida útil ou de benefícios atribuíveis a futuros períodos — como a aquisição de máquinas/equipamentos — é classificado inicialmente como Investimento (alternativa C). Ele só se tornará Custo gradualmente por meio da depreciação na produção, e só haverá Desembolso quando ocorrer o efetivo pagamento financeiro.',
    },
    {
      id: 'sim1-251-q11',
      numero: 11,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Um gestor analisou os gastos de duas clínicas médicas, Clínica X e Clínica Y, em 2023. Ele constatou que na Clínica X, os honorários médicos são tratados como custo fixo, enquanto na Clínica Y, são tratados como custo variável. Assinale a alternativa que apresenta um possível motivo para essa diferenciação:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'Na Clínica X, os médicos recebem um valor fixo mensal, enquanto na Clínica Y, recebem por consulta realizada.',
        },
        {
          letra: 'B',
          texto:
            'Na Clínica X, os médicos têm salários ajustados anualmente, enquanto na Clínica Y, os ajustes ocorrem mensalmente.',
        },
        {
          letra: 'C',
          texto:
            'Na Clínica X, os médicos recebem por especialidade, enquanto na Clínica Y, todos os médicos recebem o mesmo valor.',
        },
        {
          letra: 'D',
          texto:
            'Na Clínica X, os médicos têm um contrato anual, enquanto na Clínica Y, trabalham em regime de freelancer.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'A classificação em custo fixo ou variável depende da relação do gasto total com o volume de atividade/produção. Se os médicos recebem um valor fixo mensal (independe do número de consultas), trata-se de custo fixo; se recebem por consulta realizada (varia diretamente conforme o volume de atendimentos), trata-se de custo variável (alternativa A).',
    },
    {
      id: 'sim1-251-q12',
      numero: 12,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma indústria fabrica diferentes tipos de bebidas, que são distribuídas e vendidas em grandes redes supermercados.\n\nAs máquinas que são utilizadas na produção são comuns a todos os tipos de bebidas.\n\nTomando como base o caso em tela, a depreciação mensal das máquinas é considerada',
      alternativas: [
        { letra: 'A', texto: 'despesa indireta.' },
        { letra: 'B', texto: 'custo direto.' },
        { letra: 'C', texto: 'custo semivariável.' },
        { letra: 'D', texto: 'custo indireto.' },
      ],
      gabarito: 'D',
      explicacao:
        'Por referir-se a equipamentos da linha de produção, a depreciação das máquinas é um custo (não despesa). Como as máquinas são comuns a todos os tipos de bebidas, não é possível mensurar objetivamente quanto cada produto consome sem algum critério de rateio, caracterizando custo indireto (alternativa D).',
    },
    {
      id: 'sim1-251-q13',
      numero: 13,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Uma entidade pública possui expectativa de ganho em uma ação judicial, com probabilidade elevada de entrada de recursos.\n\nConforme a NBC TSP 03 – Provisões, Passivos Contingentes e Ativos Contingentes, a entidade deve:',
      alternativas: [
        { letra: 'A', texto: 'Reconhecer uma receita de transação com contraprestação.' },
        { letra: 'B', texto: 'Contabilizar um ativo circulante.' },
        { letra: 'C', texto: 'Evidenciar um ativo contingente.' },
        { letra: 'D', texto: 'Contabilizar um ativo não circulante.' },
      ],
      gabarito: 'C',
      explicacao:
        'Segundo a NBC TSP 03 (itens 39–43), a entidade NÃO deve reconhecer ativos contingentes no Balanço Patrimonial; quando a entrada de benefícios econômicos ou potencial de serviços for provável (probabilidade elevada, porém ainda não praticamente certa), o ativo contingente deve ser apenas evidenciado/divulgado em notas explicativas (alternativa C). O reconhecimento contábil só ocorre quando a realização do ganho for praticamente certa.',
    },
    {
      id: 'sim1-251-q14',
      numero: 14,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Uma entidade do setor público apresenta os seguintes valores no Quadro dos Ativos e Passivos Financeiros e Permanentes, no Balanço Patrimonial:\n\n• Ativo Financeiro: R$800.000\n• Ativo Permanente: R$700.000\n• Passivo Permanente: R$400.000\n• Passivo Financeiro: R$500.000\n\nAssinale a alternativa que apresenta o saldo patrimonial da entidade.',
      alternativas: [
        { letra: 'A', texto: 'R$400.000' },
        { letra: 'B', texto: 'R$500.000' },
        { letra: 'C', texto: 'R$600.000' },
        { letra: 'D', texto: 'R$700.000' },
      ],
      gabarito: 'C',
      explicacao:
        'No Quadro dos Ativos e Passivos Financeiros e Permanentes (Lei nº 4.320/1964, art. 105, e MCASP), o Saldo Patrimonial corresponde à diferença entre o Ativo Total (Financeiro + Permanente) e o Passivo Total (Financeiro + Permanente): Ativo = R$ 800.000 + R$ 700.000 = R$ 1.500.000; Passivo = R$ 500.000 + R$ 400.000 = R$ 900.000; Saldo Patrimonial = R$ 1.500.000 − R$ 900.000 = R$ 600.000 (alternativa C).',
    },
    {
      id: 'sim1-251-q15',
      numero: 15,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'A Demonstração das Variações Patrimoniais (DVP) tem como objetivo apresentar as mudanças ocorridas no patrimônio público e evidenciar o resultado patrimonial do exercício. Esse resultado é apurado a partir do confronto entre as variações patrimoniais quantitativas:',
      alternativas: [
        { letra: 'A', texto: 'Orçamentárias e extraorçamentárias.' },
        { letra: 'B', texto: 'Ativas e passivas.' },
        { letra: 'C', texto: 'Financeiras e econômicas.' },
        { letra: 'D', texto: 'Aumentativas e diminutivas.' },
      ],
      gabarito: 'D',
      notaGabarito:
        'Errata corrigida: o slide 19 do PDF de correção imprimiu “15) C” por equívoco de digitação; tecnicamente, pelo MCASP e Lei nº 4.320/1964, a DVP confronta Variações Patrimoniais Aumentativas (VPA) e Diminutivas (VPD) — alternativa D.',
      explicacao:
        'Conforme o MCASP (Demonstração das Variações Patrimoniais — DVP), o resultado patrimonial do período é apurado pelo confronto entre as Variações Patrimoniais Aumentativas (VPA) e as Variações Patrimoniais Diminutivas (VPD), ambas de natureza quantitativa (alternativa D). Observação: o slide resumo do material original trouxe erro tipográfico apontando a letra C, aqui devidamente auditado e corrigido para D.',
    },
    {
      id: 'sim1-251-q16',
      numero: 16,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Em um trabalho de auditoria, o responsável pela equipe, ao avaliar as competências individuais dos membros, designou a um dos integrantes o procedimento técnico de inspeção. Esse procedimento técnico deve ser utilizado para:',
      alternativas: [
        { letra: 'A', texto: 'Obter informações com terceiros.' },
        { letra: 'B', texto: 'Examinar o conteúdo de documentos.' },
        { letra: 'C', texto: 'Conferir a exatidão de cálculos.' },
        { letra: 'D', texto: 'Acompanhar a execução de processos.' },
      ],
      gabarito: 'B',
      explicacao:
        'De acordo com a NBC TA 500 (R1) — Evidência de Auditoria (item A14), a inspeção envolve o exame de registros ou documentos, internos ou externos, em papel, forma eletrônica ou outras mídias, ou o exame físico de um ativo (alternativa B). Demais opções: A = confirmação externa (circularização); C = recálculo; D = observação.',
    },
    {
      id: 'sim1-251-q17',
      numero: 17,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'De acordo com a NBC TA 530 – Amostragem em Auditoria, é essencial que o auditor siga diretrizes específicas ao utilizar amostras como base para suas conclusões. Com base na norma, assinale a alternativa que apresenta a afirmativa correta sobre o uso de amostragem em auditoria:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'O auditor deve selecionar itens para a amostragem de forma que as unidades consideradas mais representativas tenham mais chance de serem selecionadas.',
        },
        {
          letra: 'B',
          texto:
            'Quanto menor o risco de amostragem que o auditor está disposto a aceitar, maior deve ser o tamanho da amostra.',
        },
        {
          letra: 'C',
          texto:
            'A decisão quanto ao uso de abordagem de amostragem estatística ou não estatística é baseada no tamanho da amostra.',
        },
        {
          letra: 'D',
          texto:
            'Na definição da amostra, o auditor deve determinar o tamanho suficiente para eliminar o risco de amostragem.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TA 530 (item A10), o nível de risco de amostragem que o auditor está disposto a aceitar afeta o tamanho da amostra exigido: quanto menor o risco aceitável, maior precisa ser o tamanho da amostra (alternativa B). A (incorreta): todas as unidades de amostragem na população devem ter chance de seleção (item 8). C (incorreta): a escolha entre estatística e não estatística é questão de julgamento profissional do auditor, não depende do tamanho (item A9). D (incorreta): o tamanho da amostra visa reduzir o risco de amostragem a um nível aceitavelmente baixo, jamais eliminá-lo totalmente.',
    },
    {
      id: 'sim1-251-q18',
      numero: 18,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'O número de horas trabalhadas por um profissional ao longo de 6 dias consecutivos foi registrado em uma folha de ponto.\n\nEntretanto, uma dessas informações está ilegível:\n\nSabe-se que o número médio de horas trabalhadas no período é 6 h.\nA mediana desse conjunto de dados é',
      tabela: {
        titulo: 'Folha de ponto — Horas trabalhadas (6 dias consecutivos)',
        colunas: ['Dia 1', 'Dia 2', 'Dia 3', 'Dia 4', 'Dia 5', 'Dia 6'],
        linhas: [['5', '7', '■', '4', '6', '9']],
      },
      alternativas: [
        { letra: 'A', texto: '4,5 h.' },
        { letra: 'B', texto: '5,0 h.' },
        { letra: 'C', texto: '5,5 h.' },
        { letra: 'D', texto: '6,0 h.' },
      ],
      gabarito: 'C',
      explicacao:
        'Como a média aritmética dos 6 dias é 6 h, a soma total das horas é 6 × 6 = 36 h. Os cinco dias legíveis somam 5 + 7 + 4 + 6 + 9 = 31 h, logo o valor ilegível é 36 − 31 = 5 h. Ordenando o conjunto de 6 valores em rol crescente: 4, 5, 5, 6, 7, 9. A mediana de um conjunto par é a média dos dois termos centrais (3º e 4º): (5 + 6) / 2 = 5,5 h (alternativa C).',
    },
    {
      id: 'sim1-251-q19',
      numero: 19,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Determinado empreendimento possui um investimento inicial de R$ 13.000,00 e uma previsão de retorno nos três anos seguintes de R$ 5.500,00; R$ 6.050,00 e R$ 6.655,00, respectivamente.\n\nSe a Taxa Mínima de Atratividade for de 10%, o Valor Presente Líquido do empreendimento será de aproximadamente:',
      alternativas: [
        { letra: 'A', texto: 'R$ 1.000,00;' },
        { letra: 'B', texto: 'R$ 1.500,00;' },
        { letra: 'C', texto: 'R$ 2.000,00;' },
        { letra: 'D', texto: 'R$ 2.500,00;' },
      ],
      gabarito: 'C',
      explicacao:
        'Descontando cada fluxo de caixa à TMA de 10% a.a.: Ano 1: 5.500 / 1,10 = R$ 5.000,00; Ano 2: 6.050 / 1,10² (1,21) = R$ 5.000,00; Ano 3: 6.655 / 1,10³ (1,331) = R$ 5.000,00. Soma dos valores presentes das entradas = R$ 15.000,00. VPL = 15.000,00 − 13.000,00 = R$ 2.000,00 (alternativa C).',
    },
    {
      id: 'sim1-251-q20',
      numero: 20,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'O diretor de uma unidade hospitalar de natureza pública recebeu a solicitação de que fosse oferecida assistência religiosa a determinado paciente praticante de religião de matriz africana.\n\nApós analisar a legislação vigente, o diretor respondeu corretamente que',
      alternativas: [
        {
          letra: 'A',
          texto:
            'o caráter laico do Estado brasileiro impede a realização de cultos religiosos em repartições públicas.',
        },
        {
          letra: 'B',
          texto:
            'o recebimento da referida assistência consubstancia direito subjetivo do paciente praticante da religião e que almeje recebê-la.',
        },
        {
          letra: 'C',
          texto:
            'o deferimento da solicitação formulada está condicionado à existência de regulamento que discipline o exercício de igual direito em relação às demais religiões.',
        },
        {
          letra: 'D',
          texto:
            'o direito à assistência almejada somente é assegurado em instituições de internação coletiva de caráter compulsório, o que não é o caso da unidade hospitalar.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Nos termos do art. 5º, inciso VII, da Constituição Federal de 1988, é assegurada, nos termos da lei, a prestação de assistência religiosa nas entidades civis e militares de internação coletiva (o que abrange hospitais públicos e privados, independentemente de ser internação compulsória ou voluntária). Trata-se de direito fundamental/subjetivo assegurado a todos os credos, inclusive religiões de matriz africana, sem violar a laicidade do Estado (alternativa B).',
    },
    {
      id: 'sim1-251-q21',
      numero: 21,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-empresarial',
      enunciado:
        'Vera e Aquino se casaram em 2019 e adotaram a comunhão universal como regime de bens. No ano corrente, o casal decidiu constituir uma sociedade do tipo limitada para explorar o fornecimento de alimentos prontos na cidade de Feliz Natal/MT. Considerando-se as disposições legais sobre a sociedade entre cônjuges, é correto afirmar que Vera e Aquino',
      alternativas: [
        {
          letra: 'A',
          texto:
            'poderão livremente constituir a sociedade limitada qualquer que seja o regime de bens do casamento, independentemente de autorização judicial.',
        },
        {
          letra: 'B',
          texto:
            'estão proibidos de constituir a sociedade limitada, seja entre eles ou com terceiros, em razão de serem casados no regime de comunhão universal.',
        },
        {
          letra: 'C',
          texto:
            'estão proibidos de constituir a sociedade limitada com terceiros, mas podem constituí-la somente entre eles.',
        },
        {
          letra: 'D',
          texto:
            'poderão constituir a sociedade limitada desde que seja com terceiros, mas é vedada a constituição somente entre eles.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Dispõe expressamente o art. 977 do Código Civil: “Faculta-se aos cônjuges contratar sociedade, entre si ou com terceiros, desde que não tenham casado no regime da comunhão universal de bens, ou no da separação obrigatória.” Como Vera e Aquino adotaram a comunhão universal, estão proibidos de constituir sociedade limitada entre si ou com terceiros (alternativa B).',
    },
    {
      id: 'sim1-251-q22',
      numero: 22,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado: 'Não compete à União instituir impostos sobre',
      alternativas: [
        { letra: 'A', texto: 'renda e proventos de qualquer natureza.' },
        { letra: 'B', texto: 'propriedade de veículos automotores.' },
        { letra: 'C', texto: 'grandes fortunas, nos termos de lei complementar.' },
        { letra: 'D', texto: 'propriedade territorial rural.' },
      ],
      gabarito: 'B',
      explicacao:
        'Nos termos do art. 155, inciso III, da Constituição Federal, o Imposto sobre a Propriedade de Veículos Automotores (IPVA) é de competência dos Estados e do Distrito Federal — não da União (alternativa B). Já IR (inciso III), ITR (inciso VI) e IGF (inciso VII) constam no art. 153 da CF/88 como impostos federais.',
    },
    {
      id: 'sim1-251-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Em relação à conceituação dos elementos patrimoniais, assinale V para a afirmativa verdadeira e F para a falsa, de acordo com a Estrutura Conceitual:\n\n( ) Ativo é o recurso econômico presente controlado pela entidade como resultado de eventos passados.\n( ) Passivo é a obrigação presente da entidade de transferir um recurso econômico como resultado de eventos passados.\n( ) Patrimônio Líquido é a participação residual nas receitas da entidade após a dedução de todas as suas despesas.\n\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'V – V – F.' },
        { letra: 'B', texto: 'V – F – F.' },
        { letra: 'C', texto: 'F – V – F.' },
        { letra: 'D', texto: 'V – V – V.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo CPC 00 (R2) / NBC TG Estrutura Conceitual (Tabela 4.1): (V) Ativo é um recurso econômico presente controlado pela entidade como resultado de eventos passados; (V) Passivo é uma obrigação presente da entidade de transferir um recurso econômico como resultado de eventos passados; (F) Patrimônio Líquido é a participação residual nos ATIVOS da entidade após a dedução de todos os seus PASSIVOS (e não nas receitas menos despesas, o que corresponde ao resultado). Sequência: V – V – F (alternativa A).',
    },
    {
      id: 'sim1-251-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Em 2023, uma entidade realizou transações com instrumentos financeiros derivativos, que foram consideradas complexas.\n\nA entidade optou por não incluir essas transações em suas demonstrações contábeis, de modo a tornar mais fácil a compreensão das informações contidas em suas demonstrações.\n\nEm relação à aplicação direta das características qualitativas das informações financeiras úteis, é correto afirmar que as demonstrações contábeis',
      alternativas: [
        { letra: 'A', texto: 'estão de acordo com a relevância.' },
        { letra: 'B', texto: 'não estão de acordo com a tempestividade.' },
        { letra: 'C', texto: 'não estão de acordo com a representação fidedigna.' },
        { letra: 'D', texto: 'estão de acordo com a capacidade de verificação.' },
      ],
      gabarito: 'C',
      explicacao:
        'Segundo o CPC 00 (R2), item 2.35, excluir informações sobre fenômenos inerentemente complexos pode até tornar os relatórios mais fáceis de entender, mas os tornaria INCOMPLETOS e potencialmente distorcidos. Como a completude é um dos três pilares da representação fidedigna (completa, neutra e isenta de erros), as demonstrações contábeis violam diretamente a representação fidedigna (alternativa C).',
    },
    {
      id: 'sim1-251-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual – Estrutura Conceitual para Relatório Financeiro, os investidores, credores por empréstimos e outros credores, existentes e potenciais, representam os principais usuários aos quais se destinam os relatórios financeiros para fins gerais.\n\nDe acordo com a norma, a administração da entidade que reporta não é considerada usuário primário, uma vez que',
      alternativas: [
        { letra: 'A', texto: 'pode obter internamente as informações financeiras de que precisa.' },
        { letra: 'B', texto: 'é a responsável direta pela elaboração destes relatórios financeiros.' },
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
      explicacao:
        'Literalidade do item 1.9 do CPC 00 (R2) / NBC TG Estrutura Conceitual: a administração da entidade que reporta também está interessada em informações financeiras sobre a entidade, mas não precisa depender de relatórios financeiros para fins gerais, pois pode obter internamente as informações financeiras de que precisa (alternativa A).',
    },
    {
      id: 'sim1-251-q26',
      numero: 26,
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
      ],
      gabarito: 'B',
      explicacao:
        'No CPC 00 (R2), Capítulo 6 (Mensuração), Custo Histórico e Custo Corrente refletem valores de ENTRADA (preço para adquirir/criar o ativo ou assumir o passivo). Já o Valor Justo e o Valor Realizável (assim como valor em uso e valor de cumprimento) refletem valores de SAÍDA — o preço que seria recebido pela venda do ativo ou pago para transferir/liquidar o passivo (alternativa B).',
    },
    {
      id: 'sim1-251-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Uma sociedade empresária comprava estoques de matéria-prima com condição para pagamento a prazo.\n\nEm 01/12/2024, a empresa adquiriu R$ 23.000 em estoque para pagamento em 180 dias. O valor é considerado relevante para a empresa. Caso o pagamento fosse realizado à vista, o valor da compra seria de R$ 21.000.\n\nNo momento da compra, a empresa reconheceu as seguintes modificações em seus elementos patrimoniais:',
      alternativas: [
        { letra: 'A', texto: 'aumento de R$ 21.000 no ativo e de R$ 21.000 no patrimônio líquido.' },
        { letra: 'B', texto: 'aumento de R$ 21.000 no ativo e no passivo.' },
        { letra: 'C', texto: 'aumento de R$ 23.000 no ativo e no passivo.' },
        {
          letra: 'D',
          texto: 'aumento de R$ 23.000 no ativo, de R$ 21.000 no passivo e de R$ 2.000 no patrimônio líquido.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo CPC 16 (R1), item 18, e CPC 12 (Ajuste a Valor Presente), quando a compra a prazo contém elemento de financiamento relevante, o estoque é registrado pelo preço equivalente à vista (R$ 21.000). A diferença de R$ 2.000 é contabilizada como Encargos Financeiros a Transcorrer (conta retificadora do Passivo): D – Estoques (AC) 21.000; D – Encargos Financeiros a Transcorrer (Retif. PC) 2.000; C – Fornecedores (PC) 23.000. Efeito líquido no momento da compra: aumento de R$ 21.000 no Ativo e aumento líquido de R$ 21.000 no Passivo (alternativa B).',
    },
    {
      id: 'sim1-251-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Em 01/02/2024, uma loja de celulares tinha em seu estoque 2 unidades do modelo X. O estoque estava contabilizado por R$2.000.\n\nEm fevereiro, a loja adquiriu mais unidades do modelo X, do seguinte modo:\n10/02: Compra à vista de 4 unidades, por R$1.100 cada.\n15/02: Compra a prazo de 3 unidades, por R$1.200 cada.\n22/02: Compra à vista de 6 unidades, por R$1.300 cada.\nEm fevereiro, não houve vendas do modelo X.\nEm março, foram vendidas 10 unidades do celular por R$2.000 cada.\n\nAssinale a opção que indica o lucro bruto da loja, considerando que ela utiliza o método PEPS para controle de estoque.',
      alternativas: [
        { letra: 'A', texto: 'R$8.100.' },
        { letra: 'B', texto: 'R$8.400.' },
        { letra: 'C', texto: 'R$8.700.' },
        { letra: 'D', texto: 'R$9.100.' },
      ],
      gabarito: 'C',
      explicacao:
        'Receita de Vendas = 10 × R$ 2.000 = R$ 20.000. Pelo método PEPS (Primeiro que Entra, Primeiro que Sai), as 10 unidades vendidas saem dos lotes mais antigos: 2 un do estoque inicial (R$ 2.000) + 4 un de 10/02 (4 × R$ 1.100 = R$ 4.400) + 3 un de 15/02 (3 × R$ 1.200 = R$ 3.600) + 1 un de 22/02 (1 × R$ 1.300 = R$ 1.300) → CMV = R$ 11.300. Lucro Bruto = R$ 20.000 − R$ 11.300 = R$ 8.700 (alternativa C).',
    },
    {
      id: 'sim1-251-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'No balanço patrimonial, os ativos não circulantes são classificados como realizável a longo prazo, investimentos, imobilizado e intangível.\n\nAssinale a opção que indica uma diferença específica entre direitos classificados como ativo imobilizado e intangível.',
      alternativas: [
        {
          letra: 'A',
          texto: 'Os imobilizados têm vida útil definida enquanto os intangíveis, vida útil indefinida.',
        },
        {
          letra: 'B',
          texto: 'Os imobilizados são passíveis de depreciação enquanto os intangíveis, de exaustão.',
        },
        {
          letra: 'C',
          texto: 'Os imobilizados tem por objeto bens corpóreos enquanto os intangíveis, bens incorpóreos.',
        },
        {
          letra: 'D',
          texto: 'Os imobilizados são destinados à manutenção da entidade enquanto os intangíveis, não são.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a Lei nº 6.404/1976, art. 179, incisos IV e VI, ambos destinam-se à manutenção das atividades da companhia, mas o Imobilizado tem por objeto bens CORPÓREOS (tangíveis), enquanto o Intangível tem por objeto bens INCORPÓREOS (sem substância física) (alternativa C). A (incorreta): terrenos têm vida útil indefinida e há intangíveis com vida útil definida. B (incorreta): intangíveis de vida útil definida sofrem amortização, não exaustão.',
    },
    {
      id: 'sim1-251-q30',
      numero: 30,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma sociedade empresária, que trabalha com consultoria contábil, apresenta os seguintes ativos:\n\n• Disponibilidades: R$20.000;\n• Computadores usados na atividade fim: R$35.000;\n• Aluguel antecipado de sala comercial usada para a atividade fim: R$48.000;\n• Veículo mantido para venda: R$70.000;\n• Imóvel destinado a aluguel a terceiros: R$85.000.\n\nAssinale a opção que indica o ativo imobilizado da sociedade empresária.',
      alternativas: [
        { letra: 'A', texto: 'R$35.000.' },
        { letra: 'B', texto: 'R$83.000.' },
        { letra: 'C', texto: 'R$105.000.' },
        { letra: 'D', texto: 'R$190.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Classificando cada ativo: Disponibilidades (R$ 20.000) → Ativo Circulante; Computadores usados na atividade fim (R$ 35.000) → Ativo Imobilizado (CPC 27); Aluguel antecipado (R$ 48.000) → Despesa Antecipada (AC/ARLP); Veículo mantido para venda (R$ 70.000) → Ativo Não Circulante Mantido para Venda (CPC 31, apresentado no AC); Imóvel destinado a aluguel a terceiros (R$ 85.000) → Propriedade para Investimento (CPC 28, subgrupo Investimentos). Portanto, o Imobilizado totaliza R$ 35.000 (alternativa A).',
    },
    {
      id: 'sim1-251-q31',
      numero: 31,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em 01/01/X1, ao adquirir participação em uma sociedade empresária, uma entidade reconheceu ágio, que foi justificado por expectativa de rentabilidade futura (goodwill) de R$20.000. A entidade realiza o teste de recuperabilidade de seus ativos anualmente, de acordo com o Pronunciamento Técnico CPC 01 (R1) – Redução ao Valor Recuperável de Ativos.\n\nA entidade verificou que, em 31/12/X1 e em 31/12/X2, o valor recuperável do ágio era, respectivamente, de R$18.000 e de R$22.000.\n\nEm relação ao reconhecimento contábil do efeito do teste de recuperabilidade em 31/12/X2 na Demonstração do Resultado do Exercício da entidade, assinale a afirmativa correta.',
      alternativas: [
        { letra: 'A', texto: 'Receita de R$2.000.' },
        { letra: 'B', texto: 'Receita de R$4.000.' },
        { letra: 'C', texto: 'Reversão da despesa de R$2.000.' },
        { letra: 'D', texto: 'Não há reconhecimento.' },
      ],
      gabarito: 'D',
      explicacao:
        'Regra clássica de ouro do CPC 01 (R1) / NBC TG 01 (R4), item 124: a perda por desvalorização reconhecida para o ágio por expectativa de rentabilidade futura (goodwill) NÃO deve ser revertida em período subsequente! Em 31/12/X1 reconheceu-se perda de R$ 2.000 (reduzindo o saldo para R$ 18.000). Em 31/12/X2, embora o valor recuperável tenha subido para R$ 22.000, é proibida a reversão do impairment de goodwill — logo, não há qualquer reconhecimento na DRE (alternativa D).',
    },
    {
      id: 'sim1-251-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Uma empresa apresentou as seguintes informações quanto a diversos processos trabalhistas similares, mas com riscos e mensurações distintos.\n\nConsiderando-se apenas as informações apresentadas, a empresa é requerida a divulgar em notas explicativas uma breve descrição da natureza, as incertezas sobre o valor e um montante total de:',
      tabela: {
        titulo: 'Processos trabalhistas — Risco e Mensuração',
        colunas: ['Tipo de risco e mensuração', 'R$'],
        linhas: [
          ['Risco possível e confiabilidade da mensuração', '100.000,00'],
          ['Risco provável e incerteza na confiabilidade da mensuração', '300.000,00'],
          ['Risco remoto e incerteza na confiabilidade da mensuração', '50.000,00'],
          ['Risco provável e confiabilidade da mensuração', '28.000,00'],
          ['Risco possível e incerteza na confiabilidade da mensuração', '200.000,00'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$ 350.000,00;' },
        { letra: 'B', texto: 'R$ 378.000,00;' },
        { letra: 'C', texto: 'R$ 628.000,00;' },
        { letra: 'D', texto: 'R$ 650.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo CPC 25 (NBC TG 25), exigem divulgação em Notas Explicativas tanto as Provisões (risco provável + mensuração confiável = R$ 28.000, item 85) quanto todos os Passivos Contingentes (risco provável sem confiabilidade na mensuração = R$ 300.000; risco possível com ou sem confiabilidade = R$ 100.000 + R$ 200.000, item 86). Apenas obrigações de risco REMOTO (R$ 50.000) ficam dispensadas de reconhecimento e divulgação. Total divulgado em NE = 100.000 + 300.000 + 28.000 + 200.000 = R$ 628.000,00 (alternativa C).',
    },
    {
      id: 'sim1-251-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'De acordo com a Lei nº 6.404/1976 e modificações, ao fim de cada exercício social, as seguintes demonstrações deverão ser elaboradas pelas companhias, à exceção de uma. Assinale-a.',
      alternativas: [
        { letra: 'A', texto: 'Demonstração dos fluxos de caixa.' },
        { letra: 'B', texto: 'Demonstração do resultado do exercício.' },
        { letra: 'C', texto: 'Demonstração dos lucros ou prejuízos acumulados.' },
        { letra: 'D', texto: 'Demonstração das origens e aplicações de recursos.' },
      ],
      gabarito: 'D',
      explicacao:
        'Com a reforma introduzida pela Lei nº 11.638/2007 no art. 176 da Lei nº 6.404/1976, a Demonstração das Origens e Aplicações de Recursos (DOAR) deixou de ser obrigatória, sendo substituída pela Demonstração dos Fluxos de Caixa (DFC) (alternativa D).',
    },
    {
      id: 'sim1-251-q34',
      numero: 34,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 31/12/2023, os seguintes saldos eram apresentados no balanço patrimonial de uma instituição de ensino:\n\n• Salários a pagar: R$40.000;\n• Aluguel antecipado: R$60.000;\n• Empréstimos obtidos: R$80.000;\n• Móveis e computadores: R$200.000;\n• Disponibilidades: R$400.000.\n\nAssinale a opção que indica o saldo do patrimônio líquido da instituição em 31/12/2023.',
      alternativas: [
        { letra: 'A', texto: 'R$420.000.' },
        { letra: 'B', texto: 'R$520.000.' },
        { letra: 'C', texto: 'R$540.000.' },
        { letra: 'D', texto: 'R$660.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Separando bens/direitos (Ativo) e obrigações (Passivo): Ativo = Aluguel antecipado (R$ 60.000) + Móveis e computadores (R$ 200.000) + Disponibilidades (R$ 400.000) = R$ 660.000. Passivo = Salários a pagar (R$ 40.000) + Empréstimos obtidos (R$ 80.000) = R$ 120.000. Pela equação patrimonial: PL = Ativo − Passivo = R$ 660.000 − R$ 120.000 = R$ 540.000 (alternativa C).',
    },
    {
      id: 'sim1-251-q35',
      numero: 35,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em abril de 2023, uma sociedade empresária contratou uma clínica de vacinação para imunizar os seus funcionários contra a gripe por R$90.000.\n\nO pagamento foi feito em três parcelas de R$30.000, nos meses de abril, maio e junho. A campanha de vacinação foi realizada em maio e os funcionários ficaram imunizados por doze meses.\n\nAssinale a opção que indica a contabilização da despesa relacionada à vacinação pela sociedade empresária em 2023, de acordo com o regime de competência.',
      alternativas: [
        { letra: 'A', texto: 'R$ 30.000, de abril a junho.' },
        { letra: 'B', texto: 'R$ 90.000, em abril.' },
        { letra: 'C', texto: 'R$ 90.000, em maio.' },
        { letra: 'D', texto: 'R$ 11.250, de abril a dezembro.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo regime de competência, a despesa é reconhecida quando ocorre o fato gerador — ou seja, quando o serviço contratado (aplicação da campanha de vacinação) é efetivamente prestado pela clínica, o que ocorreu integralmente em maio/2023 (R$ 90.000 em maio, alternativa C). O parcelamento financeiro (abril/maio/junho) afeta apenas o fluxo de caixa, e a imunidade biológica de 12 meses não configura ativo controlável pela empresa.',
    },
    {
      id: 'sim1-251-q36',
      numero: 36,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Assinale a opção que indica um fato que gera diminuição de caixa e equivalente de caixa de uma empresa, pela atividade operacional.',
      alternativas: [
        { letra: 'A', texto: 'Compra à vista de terreno destinado a valorização.' },
        { letra: 'B', texto: 'Compra à vista de moto para ser utilizada em entregas.' },
        { letra: 'C', texto: 'Pagamento antecipado de aluguel de vagas de garagem para a diretoria.' },
        {
          letra: 'D',
          texto: 'Pagamento de empréstimo bancário que havia sido adquirido para a compra de estoques.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo CPC 03 (R2) / NBC TG 03 (R3), o pagamento antecipado de aluguel administrativo (vagas de garagem da diretoria) constitui saída de caixa das Atividades Operacionais (alternativa C). Demais opções: A (compra de PPI) e B (compra de Imobilizado) são Atividades de Investimento; D (amortização de principal de empréstimo bancário) é sempre Atividade de Financiamento, independentemente da destinação dada aos recursos captados.',
    },
    {
      id: 'sim1-251-q37',
      numero: 37,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'De acordo com a NBC TG 09 – Demonstração do Valor Adicionado, a Demonstração do Valor Adicionado deve proporcionar aos usuários das demonstrações contábeis as informações relativas à riqueza criada pela entidade em determinado período, na primeira parte, e, em seguida, a forma como tais riquezas foram distribuídas.\n\nAssinale a opção que indica, respectivamente, uma conta apresentada na Demonstração do Valor Adicionado, e em qual parte é a sua evidenciação.',
      alternativas: [
        { letra: 'A', texto: 'Despesas financeiras: primeira parte.' },
        { letra: 'B', texto: 'Perda e recuperação de valores ativos: primeira parte.' },
        { letra: 'C', texto: 'Depreciação, amortização e exaustão: segunda parte.' },
        { letra: 'D', texto: 'Materiais, energia, serviços de terceiros: segunda parte.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na estrutura da DVA (NBC TG 09 / CPC 09): a 1ª parte (Geração do Valor Adicionado) evidencia Receitas, Insumos adquiridos de terceiros (incluindo materiais, energia, serviços de terceiros e perda/recuperação de valores ativos), Retenções (depreciação, amortização e exaustão) e Valor Adicionado Recebido em Transferência. Logo, “Perda e recuperação de valores ativos: primeira parte” está correta (alternativa B). Despesas financeiras aparecem na 2ª parte (Remuneração de Capitais de Terceiros — Juros).',
    },
    {
      id: 'sim1-251-q38',
      numero: 38,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Em relação à análise vertical da demonstração do resultado do exercício, analise as afirmações a seguir:\n\nI. Evidenciar as receitas e as despesas que mais influenciaram na formação do resultado;\nII. Detectar a composição percentual dos tipos de aplicações e origens de recursos que compõe o patrimônio líquido da entidade;\nIII. Mostrar a evolução dos itens que compõem o resultado.\n\nComo resultado da análise vertical da demonstração do resultado do exercício, é possível o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, somente.' },
        { letra: 'B', texto: 'I e II, somente.' },
        { letra: 'C', texto: 'I e III, somente.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'A',
      explicacao:
        'A análise vertical (AV) da DRE expressa cada linha como percentual da Receita Operacional Líquida (base = 100%), permitindo evidenciar quais custos, receitas e despesas mais impactaram a formação do resultado (I correta). O item II refere-se à análise vertical do Balanço Patrimonial (aplicações = Ativo; origens = Passivo e PL), não da DRE. O item III refere-se à análise horizontal (evolução temporal de um período para outro). Portanto, apenas I (alternativa A).',
    },
    {
      id: 'sim1-251-q39',
      numero: 39,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Por meio da análise horizontal do balanço patrimonial de uma sociedade empresária, em 31/12/2023 e 31/12/2022, foi constatado que o ativo circulante havia diminuído, enquanto o ativo realizável a longo prazo havia aumentado.\n\nAssinale a opção que indica uma possível causa para as duas variações.',
      alternativas: [
        { letra: 'A', texto: 'compra de participação em outras sociedades, que são controladas.' },
        { letra: 'B', texto: 'pagamento de obrigações com terceiros, que já haviam sido reconhecidas.' },
        {
          letra: 'C',
          texto: 'integralização de capital social pelos sócios, por meio de imóveis destinados à valorização.',
        },
        {
          letra: 'D',
          texto: 'pagamento antecipado de despesas que deverão ser usufruídas e apropriadas linearmente em 3 anos.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'No pagamento antecipado de despesas com usufruto linear por 3 anos (36 meses), sai dinheiro do Caixa (reduzindo o Ativo Circulante em 3/3), registra-se 1/3 em Despesa Antecipada de Curto Prazo (Ativo Circulante) e 2/3 em Despesa Antecipada de Longo Prazo (Ativo Realizável a Longo Prazo — ARLP). Resultado líquido: redução do Ativo Circulante e aumento do ARLP (alternativa D). Demais opções: A aumenta Investimentos; B reduz AC e Passivo; C aumenta Investimentos (PPI) e PL.',
    },
    {
      id: 'sim1-251-q40',
      numero: 40,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Uma sociedade empresária apresentava os seguintes saldos em seu balanço patrimonial, em 31/12/2023:\n\n• Caixa: R$4.000;\n• Conta corrente no banco: R$8.000;\n• Aplicação financeira com resgate em 80 dias: R$10.000;\n• Contas a pagar em 60 dias: R$13.000;\n• Empréstimos com vencimento em 540 dias: R$29.000;\n• Patrimônio Líquido: R$80.000;\n• Terrenos para valorização: R$100.000.\n\nAssinale a opção que indica a liquidez imediata da sociedade empresária em 31/12/2023.',
      alternativas: [
        { letra: 'A', texto: '0,10' },
        { letra: 'B', texto: '0,31' },
        { letra: 'C', texto: '0,52' },
        { letra: 'D', texto: '0,92' },
      ],
      gabarito: 'D',
      explicacao:
        'Liquidez Imediata = Disponibilidades / Passivo Circulante. As disponibilidades imediatas são Caixa (R$ 4.000) + Conta corrente bancária (R$ 8.000) = R$ 12.000 (a aplicação com resgate em 80 dias não é disponível de imediato). Passivo Circulante = Contas a pagar em 60 dias = R$ 13.000 (empréstimo em 540 dias é Passivo Não Circulante). Logo: LI = 12.000 / 13.000 ≈ 0,92 (alternativa D).',
    },
    {
      id: 'sim1-251-q41',
      numero: 41,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Uma sociedade empresária realiza apenas vendas à vista. Além disso, o prazo médio de estocagem é de 10 dias, enquanto o prazo médio de pagamento aos fornecedores é de 30 dias.\n\nAssinale a opção que indica o ciclo operacional da sociedade empresária.',
      alternativas: [
        { letra: 'A', texto: 'Zero.' },
        { letra: 'B', texto: '10 dias.' },
        { letra: 'C', texto: '20 dias.' },
        { letra: 'D', texto: '30 dias.' },
      ],
      gabarito: 'B',
      explicacao:
        'Ciclo Operacional (CO) = Prazo Médio de Estocagem (PME) + Prazo Médio de Recebimento de Vendas (PMR). Como a empresa só realiza vendas à vista, PMR = 0 dias. Assim: CO = 10 + 0 = 10 dias (alternativa B). Atenção: o Prazo Médio de Pagamento a Fornecedores (30 dias) entra apenas no cálculo do Ciclo Financeiro / de Caixa (CF = CO − PMP = −20 dias), não no Ciclo Operacional.',
    },
    {
      id: 'sim1-251-q42',
      numero: 42,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Uma entidade oferece um encargo profissional a um contador.\n\nO profissional antes responsável pelo encargo desistiu do mesmo para preservar os interesses da classe. Foi verificado que as condições que ditaram o procedimento permanecem.\n\nDe acordo com a NBC PG 01 – Código de Ética Profissional do Contador, o contador que recebeu a proposta deve',
      alternativas: [
        { letra: 'A', texto: 'abster-se da aceitação.' },
        { letra: 'B', texto: 'denunciar a entidade aos órgãos reguladores.' },
        { letra: 'C', texto: 'aceitar, sem comunicar o profissional que antes ocupava o cargo.' },
        { letra: 'D', texto: 'aceitar, após informar por escrito ao profissional que antes ocupava o cargo.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC PG 01 (Código de Ética Profissional do Contador), item 13(b), o contador deve abster-se da aceitação de encargo profissional em substituição a colega que dele tenha desistido para preservar a dignidade ou os interesses da profissão ou da classe, desde que permaneçam as mesmas condições que ditaram o referido procedimento (alternativa A).',
    },
    {
      id: 'sim1-251-q43',
      numero: 43,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'De acordo com a NBC PG 01 – Código de Ética Profissional do Contador, o contador pode',
      alternativas: [
        {
          letra: 'A',
          texto:
            'assinar documentos ou peças contábeis elaborados por outro profissional alheio à sua orientação, supervisão ou revisão.',
        },
        {
          letra: 'B',
          texto:
            'transferir, parcialmente, a execução dos serviços a seu cargo a outro profissional, transferindo para este a responsabilidade técnica.',
        },
        {
          letra: 'C',
          texto:
            'transferir o contrato de serviços a seu cargo a outro profissional, que achar mais capacitado, mesmo sem a anuência do cliente.',
        },
        {
          letra: 'D',
          texto:
            'indicar, em qualquer modalidade ou veículo de comunicação, títulos, especializações, serviços oferecidos, trabalhos realizados e, quando autorizada, a relação de clientes.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Nos termos da NBC PG 01, item 6, o contador PODE indicar, em qualquer modalidade ou veículo de comunicação, títulos, especializações, serviços oferecidos, trabalhos realizados e a relação de clientes (esta quando autorizada por estes) (alternativa D). As opções A, B e C correspondem a vedações/erros expressos: na transferência parcial (item 6-a), mantém-se sempre a responsabilidade técnica do titular; na transferência do contrato (item 6-b), exige-se anuência do cliente, preferencialmente por escrito.',
    },
    {
      id: 'sim1-251-q44',
      numero: 44,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'De acordo com a NBC PG 01 – Código de Ética Profissional do Contador, a transgressão de preceito da norma constitui infração ética, sancionada, segundo a gravidade, com a aplicação de penalidades.\n\nNa aplicação das sanções éticas há atenuantes e agravantes. Em relação a eles, assinale a afirmativa correta.',
      alternativas: [
        { letra: 'A', texto: 'A aplicação de salvaguardas é um atenuante.' },
        { letra: 'B', texto: 'A existência de punição ética anterior transitada em julgado é um atenuante.' },
        { letra: 'C', texto: 'A ação desenvolvida em defesa de prerrogativa profissional é um agravante.' },
        { letra: 'D', texto: 'A ação ou omissão que macule publicamente a imagem do contador é um atenuante.' },
      ],
      gabarito: 'A',
      explicacao:
        'Segundo o item 21 da NBC PG 01, são consideradas ATENUANTES: ação desenvolvida em defesa de prerrogativa profissional; ausência de punição ética anterior; prestação de serviços relevantes à Contabilidade; e aplicação de salvaguardas (alternativa A). Já punição ética anterior transitada em julgado (B) e ação/omissão que macule publicamente a imagem do contador (D) são AGRAVANTES (item 22).',
    },
    {
      id: 'sim1-251-q45',
      numero: 45,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'As opções a seguir apresentam deveres do profissional de contabilidade, segundo o Código de Ética Profissional do Contador, à exceção de uma. Assinale-a.',
      alternativas: [
        {
          letra: 'A',
          texto: 'Emitir opinião sobre os casos que lhe são questionados, mesmo sem conhecer os detalhes sobre eles.',
        },
        {
          letra: 'B',
          texto: 'Manifestar, a qualquer tempo, a existência de impedimento para o exercício da profissão.',
        },
        {
          letra: 'C',
          texto:
            'Guardar sigilo sobre o que souber, exceto em casos previstos em lei ou quando solicitado por autoridades competentes, entre estas, os Conselhos Regionais de Contabilidade.',
        },
        {
          letra: 'D',
          texto:
            'Quando substituído em suas funções, informar ao substituto os fatos que devam chegar ao seu conhecimento, a fim de habilitá-lo para o bom desempenho de suas funções.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Nos termos da NBC PG 01, item 5(r), é VEDADO ao contador (e não dever!) emitir referência que identifique o cliente ou emitir opinião sem estar suficientemente informado e documentado sobre os fatos (alternativa A). As letras B, C e D reproduzem deveres expressos no item 4 da NBC PG 01.',
    },
    {
      id: 'sim1-251-q46',
      numero: 46,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Acerca dos procedimentos periciais, julgue as afirmativas a seguir, considerando as disposições da NBC TP 01 (R1) – PERÍCIA CONTÁBIL:\n\nI. Indagação é a busca de informações mediante entrevista com conhecedores do objeto ou de fato relacionado à perícia.\nII. Arbitramento é a determinação de valores e quantidades ou a solução de controvérsia por critério técnico-científico.\nIII. Vistoria é a análise de livros, registros de transações e documentos.\n\nEstá correto apenas o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'II.' },
        { letra: 'B', texto: 'I e III.' },
        { letra: 'C', texto: 'III.' },
        { letra: 'D', texto: 'I e II.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme a NBC TP 01 (R1), item 30: I (Verdadeira) — indagação é a busca de informações mediante entrevista com conhecedores do objeto ou fato relacionado à perícia; II (Verdadeira) — arbitramento é a determinação de valores, quantidades ou solução de controvérsia por critério técnico-científico; III (Falsa) — a análise de livros, registros de transações e documentos é o conceito de EXAME, enquanto VISTORIA é a diligência que objetiva a verificação e a constatação de situação, coisa ou fato, de forma circunstancial. Logo, apenas I e II (alternativa D).',
    },
    {
      id: 'sim1-251-q47',
      numero: 47,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Considerando as disposições do Código de Processo Civil aplicáveis à Perícia Contábil, assinale a afirmativa correta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'A prova pericial é resultado de trabalhos de alta complexidade e não deve ser, jamais, confundida ou relacionada a trabalhos de vistoria e avaliação.',
        },
        {
          letra: 'B',
          texto:
            'Se o ponto controverso de determinado fato a ser apurado for de extrema complexidade, o juiz deverá, de ofício ou a requerimento das partes, apenas inquirir especialistas.',
        },
        {
          letra: 'C',
          texto:
            'Quando a prova de determinado fato não depender de conhecimento especial de técnico, as provas produzidas forem suficientes para convicção do juiz ou a verificação dos fatos a serem apurados for impraticável, o juiz indeferirá a realização de perícia.',
        },
        {
          letra: 'D',
          texto:
            'Quando a prova do fato a ser apurado depender de conhecimento técnico e científico, mesmo que de menor complexidade, o juiz estará obrigado a determinar a elaboração de prova pericial, não podendo dispensar a assistência de perito ou determinar a adoção de trabalho técnico simplificado.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Redação do art. 464, § 1º, do CPC/2015: o juiz indeferirá a perícia quando (I) a prova do fato não depender de conhecimento especial de técnico; (II) for desnecessária em vista de outras provas produzidas; ou (III) a verificação for impraticável (alternativa C). Demais opções: A (incorreta — art. 464 caput: a prova pericial consiste em exame, vistoria ou avaliação); B e D (incorretas — a prova técnica simplificada aplica-se a pontos de MENOR complexidade, § 2º, e o juiz pode dispensá-la quando pareceres técnicos forem suficientes, art. 472).',
    },
    {
      id: 'sim1-251-q48',
      numero: 48,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'controladoria-transferencia-eva',
      enunciado:
        'O planejamento estratégico é um processo organizacional que envolve a definição de metas e ações para orientar uma organização em direção ao alcance de seus objetivos a longo prazo.\n\nAssinale a afirmativa correta acerca da relação entre a formulação estratégica e a estrutura organizacional.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'A estratégia organizacional é independente da estrutura organizacional, não havendo influência mútua.',
        },
        {
          letra: 'B',
          texto:
            'A estrutura organizacional é a única determinante na formulação estratégica, sem considerar a missão e visão.',
        },
        {
          letra: 'C',
          texto:
            'A formulação estratégica deve ajustar-se à estrutura organizacional e à cultura corporativa, ambas alinhadas aos objetivos estratégicos.',
        },
        {
          letra: 'D',
          texto:
            'A cultura corporativa é mais relevante do que a estrutura organizacional na formulação estratégica.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Em Planejamento Estratégico e Controladoria, estratégia, estrutura organizacional e cultura corporativa mantêm relação de interdependência e alinhamento mútuo em torno dos objetivos estratégicos de longo prazo da organização (alternativa C).',
    },
    {
      id: 'sim1-251-q49',
      numero: 49,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'As marcas mais visíveis da textualidade são a coesão, a coerência e a intertextualidade.\n\nEntre as frases a seguir, assinale aquela que não mostra coerência.',
      alternativas: [
        { letra: 'A', texto: 'O amor se parece com a sede: um pouco de comida o sustenta.' },
        { letra: 'B', texto: 'Charme é conseguir a resposta sem ter feito nenhuma pergunta clara.' },
        { letra: 'C', texto: 'Posso bem perdoar, mas esquecer é outra coisa.' },
        { letra: 'D', texto: 'Ninguém escreve em seu caderno de notas os favores recebidos de outrem.' },
      ],
      gabarito: 'A',
      explicacao:
        'Há quebra de coerência semântica na alternativa A: o texto compara o amor à SEDE, mas afirma em seguida que “um pouco de COMIDA o sustenta” (a sede é saciada com bebida/água, não com comida — seria coerente se comparasse à fome). As frases B, C e D são perfeitamente coerentes em seus sentidos metafóricos/aforísticos.',
    },
    {
      id: 'sim1-251-q50',
      numero: 50,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'As frases a seguir mostram uma estrutura comparativa. Assinale aquela em que a comparação está explicada.',
      alternativas: [
        { letra: 'A', texto: 'Uma revolução é como Saturno, devora os próprios filhos.' },
        { letra: 'B', texto: 'Uma revolução não é um banquete festivo, nem a criação de uma obra literária.' },
        { letra: 'C', texto: 'O princípio moral das revoluções é instruir, não destruir.' },
        {
          letra: 'D',
          texto: 'Revoluções são como grandes peças de teatro cujo personagem principal deve ser o povo.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Na alternativa A, o período estabelece a comparação (“Uma revolução é como Saturno”) e, logo após a vírgula, explicita o ponto comum que justifica a analogia (“devora os próprios filhos”, alusão ao mito de Saturno/Cronos). Na alternativa D, a oração adjetiva qualifica “peças de teatro” sem explicar o porquê da semelhança estrutural; B e C não explicam uma comparação explícita.',
    },
  ],
};
