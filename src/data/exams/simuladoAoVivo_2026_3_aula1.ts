import { Exam } from '../../types/study';

/**
 * Simulado ao Vivo — Exame de Suficiência CFC 2026.3 · Aula 1 (Contabilidade Geral).
 * 17 questões objetivas (A–D) extraídas integralmente do material de aula
 * (16.11 - Simulado ao Vivo CFC 2026.3 - Aula 1.pdf), com gabarito oficial (pág. 20)
 * e comentários técnicos completos.
 */
export const EXAM_SIMULADO_AO_VIVO_2026_3_AULA1: Exam = {
  id: 'simulado-ao-vivo-2026-3-aula-1',
  titulo: 'Simulado ao Vivo CFC 2026.3 — Aula 1 (Contabilidade Geral)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2026,
  tipo: 'simulado',
  duracaoMin: 60,
  notaCortePercentual: 50,
  descricao:
    'Bloco temático ao vivo de Contabilidade Geral voltado ao Edital nº 03/2026 (17 questões objetivas A–D com gabarito oficial): Equação Patrimonial, Estrutura e Classificação do Balanço Patrimonial (AC, ARLP, Investimentos, Imobilizado, Intangível e Passivo), Ajuste a Valor Presente (CPC 12), Custos de Transação em Empréstimos (CPC 08/48), Lançamentos Contábeis, Folha de Pagamento e Mensuração Inicial de Estoques (CPC 16).',
  pdfProvaUrl: '/assets/aistudio/16.11_-_Simulado_ao_Vivo_CFC_2026.3_-_Aula_1_babe54ae.pdf',
  questoes: [
    {
      id: 'sim-vivo-263-a1-q1',
      numero: 1,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Um analista deseja determinar o saldo das origens de recursos de uma entidade, que são atribuídos ao capital próprio. O analista deve determinar o saldo',
      alternativas: [
        { letra: 'A', texto: 'do ativo.' },
        { letra: 'B', texto: 'das receitas.' },
        { letra: 'C', texto: 'do passivo.' },
        { letra: 'D', texto: 'do patrimônio Líquido' },
      ],
      gabarito: 'D',
      explicacao:
        'Na representação patrimonial, o Ativo evidencia as aplicações de recursos; o Passivo Exigível representa as origens de capital de terceiros; e o Patrimônio Líquido evidencia as origens de recursos atribuídas ao capital próprio (recursos dos proprietários e resultados retidos). Gabarito D.',
    },
    {
      id: 'sim-vivo-263-a1-q2',
      numero: 2,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 31/12/2025, uma entidade apresentava os seguintes saldos: Direitos de curto prazo: R$ 50.000; Obrigações de curto prazo: R$ 70.000; Obrigações de longo prazo: R$ 120.000; Direitos de longo prazo: R$ 150.000; Bens duráveis: R$ 210.000.\n\nEm 31/12/2025, o patrimônio líquido da entidade era de',
      alternativas: [
        { letra: 'A', texto: 'R$ 10.000.' },
        { letra: 'B', texto: 'R$ 20.000.' },
        { letra: 'C', texto: 'R$ 200.000.' },
        { letra: 'D', texto: 'R$ 220.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela equação fundamental do patrimônio (PL = Ativo − Passivo):\n• Ativo (Bens + Direitos) = R$ 50.000 (direitos CP) + R$ 150.000 (direitos LP) + R$ 210.000 (bens duráveis) = R$ 410.000.\n• Passivo (Obrigações) = R$ 70.000 (obrigações CP) + R$ 120.000 (obrigações LP) = R$ 190.000.\n• Patrimônio Líquido = R$ 410.000 − R$ 190.000 = R$ 220.000. Gabarito D.',
    },
    {
      id: 'sim-vivo-263-a1-q3',
      numero: 3,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'A Cia. Beta presta serviços de auditoria e de consultoria, que constituem dois segmentos de negócios.\nEm 05/04/2026, o setor de auditoria solicitou um empréstimo de R$ 30.000,00 ao setor de consultoria. Foi acordado que, após 180 dias, o setor de auditoria deveria pagar R$ 32.000,00 ao setor de consultoria, por conta do empréstimo.\n\nEm 05/04/2026, a Cia. Beta reconheceu, em seus elementos patrimoniais,',
      alternativas: [
        { letra: 'A', texto: 'não houve movimentação nos elementos patrimoniais.' },
        { letra: 'B', texto: 'aumento e diminuição no ativo de R$ 30.000.' },
        { letra: 'C', texto: 'aumento no ativo e no passivo, de R$ 30.000.' },
        { letra: 'D', texto: 'aumento no ativo e no passivo, de R$ 32.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Os setores de auditoria e consultoria são apenas segmentos internos de uma MESMA entidade que reporta (Cia. Beta). Uma entidade não pode contrair dívida nem deter direito contra si mesma (CPC 00, item 4.28: obrigação exige outra parte). Assim, embora possa haver controle gerencial interno entre segmentos, nos elementos patrimoniais da Cia. Beta não houve qualquer movimentação. Gabarito A.',
    },
    {
      id: 'sim-vivo-263-a1-q4',
      numero: 4,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 15/04/2026, uma entidade adquiriu um veículo por R$ 80.000 para pagamento após 24 meses.\n\nCaso o veículo tivesse sido adquirido à vista, a entidade teria pagado R$ 78.000.\n\nAssinale a opção que indica a variação nos elementos patrimoniais, na equação básica da Contabilidade, no momento da compra.',
      alternativas: [
        { letra: 'A', texto: 'Aumento de R$ 78.000 no ativo e no passivo.' },
        { letra: 'B', texto: 'Aumento de R$ 80.000 no ativo e no passivo.' },
        { letra: 'C', texto: 'Aumento de R$ 80.000 no ativo e no patrimônio líquido.' },
        { letra: 'D', texto: 'Aumento de R$ 78.000 no ativo, de R$ 80.000 no passivo e diminuição de R$ 2.000 no patrimônio líquido.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo CPC 27 (item 23) e CPC 12 (AVP), o custo do imobilizado é o preço equivalente à vista (R$ 78.000). A diferença de R$ 2.000 corresponde a juros embutidos (Encargos Financeiros a Transcorrer — conta retificadora do Passivo, a ser apropriada ao resultado ao longo dos 24 meses).\nNo momento da compra:\n• D – Veículos (Ativo): R$ 78.000\n• D – Encargos Financeiros a Transcorrer (Retificadora do Passivo): R$ 2.000\n• C – Financiamentos/Fornecedores a Pagar (Passivo): R$ 80.000\nVariação líquida: Ativo +R$ 78.000 e Passivo +R$ 78.000 (80.000 − 2.000), sem efeito imediato no PL. Gabarito A.',
    },
    {
      id: 'sim-vivo-263-a1-q5',
      numero: 5,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 01/01/2025, uma sociedade empresária pagou, antecipadamente, o seguro de dois anos de seus veículos. O valor pago foi de R$ 36.000 e o seguro é apropriado mensalmente de modo linear.\n\nNo momento do pagamento, o Balanço Patrimonial da sociedade empresária variou do seguinte modo:',
      alternativas: [
        { letra: 'A', texto: 'O ativo circulante e o patrimônio líquido diminuíram em R$ 36.000.' },
        { letra: 'B', texto: 'O passivo circulante aumentou e o patrimônio líquido diminuiu em R$ 18.000.' },
        { letra: 'C', texto: 'O ativo circulante diminuiu e o realizável a longo prazo aumentou em R$ 18.000.' },
        { letra: 'D', texto: 'O ativo realizável a longo prazo e o passivo circulante aumentaram em R$ 36.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'O seguro de 24 meses (R$ 36.000) equivale a R$ 18.000 para os primeiros 12 meses (Ativo Circulante) e R$ 18.000 para os 12 meses seguintes (Ativo Realizável a Longo Prazo).\nCom o pagamento à vista de R$ 36.000, o Caixa (AC) cai R$ 36.000 enquanto Seguros a Apropriar (AC) sobe R$ 18.000 → efeito líquido no Ativo Circulante = −R$ 18.000; e Seguros a Apropriar LP (ARLP) sobe +R$ 18.000. Não há impacto no PL no momento do pagamento. Gabarito C.',
    },
    {
      id: 'sim-vivo-263-a1-q6',
      numero: 6,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 01/05/2025, um acionista da Cia X recebeu um empréstimo de R$ 15.000 da própria entidade, com pagamento previsto para 01/03/2026. No Balanço Patrimonial, em 31/12/2025, a conta foi classificada como Ativo Circulante.\n\nPode-se inferir que',
      alternativas: [
        { letra: 'A', texto: 'o acionista não é o sócio majoritário da Cia X.' },
        { letra: 'B', texto: 'o investimento do acionista na Cia X é recente.' },
        { letra: 'C', texto: 'o acionista também trabalha na Cia X, de modo regular.' },
        { letra: 'D', texto: 'o empréstimo representa negócio usual na exploração do objeto da Cia X.' },
      ],
      gabarito: 'D',
      explicacao:
        'De acordo com o art. 179, II, da Lei nº 6.404/1976, os direitos derivados de vendas, adiantamentos ou empréstimos a sociedades coligadas/controladas, diretores, acionistas ou participantes no lucro que NÃO constituírem negócios usuais na exploração do objeto da companhia devem ser classificados no Ativo Realizável a Longo Prazo, independentemente do prazo de vencimento. Logo, se o empréstimo com vencimento em 01/03/2026 foi classificado corretamente no Ativo Circulante, infere-se que ele representa negócio usual na exploração do objeto da Cia X (ex.: instituição financeira). Gabarito D.',
    },
    {
      id: 'sim-vivo-263-a1-q7',
      numero: 7,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 31/12/2025, uma entidade possuía, em caixa, R$ 2.000. Além disso, o saldo em sua conta corrente, no banco, era de R$ 3.000, enquanto as aplicações com vencimento em um ano eram de R$ 9.000.\n\nNo Balanço Patrimonial, em 31/12/2025, o saldo apresentado pela entidade em “Disponibilidades” era de',
      alternativas: [
        { letra: 'A', texto: 'R$ 2.000.' },
        { letra: 'B', texto: 'R$ 3.000.' },
        { letra: 'C', texto: 'R$ 5.000.' },
        { letra: 'D', texto: 'R$ 11.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Disponibilidades (Caixa e Equivalentes de Caixa — CPC 03, item 6 e 7) compreendem numerário em espécie, depósitos bancários disponíveis e aplicações financeiras de curtíssimo prazo (em geral, vencimento original de até 3 meses) com liquidez imediata e risco insignificante de mudança de valor.\nAssim, entram apenas Caixa (R$ 2.000) + Bancos conta corrente (R$ 3.000) = R$ 5.000. A aplicação com vencimento em 1 ano (R$ 9.000) classifica-se em Aplicações Financeiras no Ativo Circulante, fora de Disponibilidades. Gabarito C.',
    },
    {
      id: 'sim-vivo-263-a1-q8',
      numero: 8,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 01/12/2025, uma empresa que realizava consultorias tinha R$ 100.000 em caixa.\nEla desejava diversificar as suas fontes de receitas, de modo que realizou as seguintes transações:\n\n• Aplicação financeira de longo prazo: R$ 20.000;\n• Participação permanente em outras sociedades: R$ 30.000;\n• Compra de imóvel destinado a aluguel a terceiros: R$ 50.000.\n\nO saldo do grupo “Investimentos” no Ativo não Circulante do Balanço Patrimonial da empresa de consultoria foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 20.000.' },
        { letra: 'B', texto: 'R$ 30.000.' },
        { letra: 'C', texto: 'R$ 50.000.' },
        { letra: 'D', texto: 'R$ 80.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Nos termos do art. 179, III, da Lei nº 6.404/1976, o subgrupo “Investimentos” do Ativo Não Circulante compreende as participações permanentes em outras sociedades (R$ 30.000) e os direitos de qualquer natureza não classificáveis no AC e que não se destinem à manutenção da atividade da companhia, como Propriedades para Investimento — imóvel destinado a aluguel a terceiros (R$ 50.000).\n• Total de Investimentos = R$ 30.000 + R$ 50.000 = R$ 80.000.\n(A aplicação financeira de longo prazo de R$ 20.000 classifica-se no Ativo Realizável a Longo Prazo.) Gabarito D.',
    },
    {
      id: 'sim-vivo-263-a1-q9',
      numero: 9,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 10/01/2026, uma entidade adquiriu um imóvel para oferecer os seus serviços, por R$ 80.000, à vista. Os custos de abertura da nova instalação foram de R$ 8.000, enquanto os custos da transferência das atividades para o novo local foram de R$ 12.000.\n\nO custo do imóvel, no ativo imobilizado, no momento da aquisição, foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 76.000.' },
        { letra: 'B', texto: 'R$ 80.000.' },
        { letra: 'C', texto: 'R$ 88.000.' },
        { letra: 'D', texto: 'R$ 92.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o CPC 27 / NBC TG 27 (itens 19 e 20), NÃO são custos de um item do ativo imobilizado (devendo ser reconhecidos como despesas do período): os custos de abertura de nova instalação (R$ 8.000) e os custos de transferência/realocação das atividades para novo local (R$ 12.000). Portanto, o custo inicial do imóvel no imobilizado é apenas o preço de aquisição: R$ 80.000. Gabarito B.',
    },
    {
      id: 'sim-vivo-263-a1-q10',
      numero: 10,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em janeiro de 2026, uma entidade fabril assinou um contrato para a compra de uma máquina por R$ 50.000,00. O montante foi pago integralmente em fevereiro. A máquina foi recebida em março, quando foi instalada e disponibilizada para uso. No entanto, por decisão da entidade, a máquina começou a ser efetivamente utilizada em abril.\n\nNo Balanço Patrimonial da entidade, a máquina deve ser reconhecida a partir de',
      alternativas: [
        { letra: 'A', texto: 'janeiro.' },
        { letra: 'B', texto: 'fevereiro.' },
        { letra: 'C', texto: 'março.' },
        { letra: 'D', texto: 'abril.' },
      ],
      gabarito: 'C',
      explicacao:
        'Em janeiro houve apenas contrato a executar (sem reconhecimento patrimonial). Em fevereiro, o pagamento antecipado gera um direito em “Adiantamento a Fornecedores” (e ainda não a máquina). Somente em MARÇO, com o recebimento, instalação e transferência de controle do bem (pronto para uso), a máquina passa a ser reconhecida no Ativo Imobilizado — sendo também a partir de março que se inicia sua depreciação (CPC 27, item 55). Gabarito C.',
    },
    {
      id: 'sim-vivo-263-a1-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em 31/12/2025, uma entidade adquiriu, por R$ 120.000, uma licença para utilizar um software durante três anos que será apropriada mensalmente, de modo linear. Além disso, o software não estava vinculado diretamente a um hardware específico.\n\nAssinale a opção que indica a classificação do software no Balanço Patrimonial da entidade, em 31/12/2025.',
      alternativas: [
        { letra: 'A', texto: 'R$ 120.000 em ativo intangível.' },
        { letra: 'B', texto: 'R$ 120.000 em ativo circulante.' },
        { letra: 'C', texto: 'R$ 120.000 em ativo realizável a longo prazo.' },
        { letra: 'D', texto: 'R$ 40.000 em ativo circulante e R$ 80.000 em ativo realizável a longo prazo.' },
      ],
      gabarito: 'A',
      explicacao:
        'Segundo o CPC 04 (R1) / NBC TG 04 (item 4), um software que não é parte integrante de um hardware específico constitui um ATIVO INTANGÍVEL (ativo não monetário identificável sem substância física), classificado integralmente no subgrupo Intangível do Ativo Não Circulante pelo seu custo de aquisição (R$ 120.000), sendo amortizado ao longo dos 3 anos de vida útil — e não segregado entre AC e ARLP como despesa antecipada. Gabarito A.',
    },
    {
      id: 'sim-vivo-263-a1-q12',
      numero: 12,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 01/01/2025, uma entidade adquiriu, por R$ 50.000, um terreno ao lado de seu escritório para ser utilizado como estacionamento de seus empregados. O terreno foi classificado, no Balanço Patrimonial da entidade, como ativo imobilizado. A vida útil do terreno é considerada ilimitada e ele é depreciado, mensalmente, de acordo com o método da linha reta.\n\nQuando analisado de modo integral, esse procedimento pode ser considerado',
      alternativas: [
        { letra: 'A', texto: 'correto, uma vez que o terreno é destinado ao uso de empregados, e não de terceiros.' },
        { letra: 'B', texto: 'correto, uma vez que o consumo do ativo deve ser reconhecido como despesa, anualmente.' },
        { letra: 'C', texto: 'incorreto, uma vez que o terreno não deve ser depreciado.' },
        { letra: 'D', texto: 'incorreto, uma vez que o terreno deve ser classificado como propriedade para investimento.' },
      ],
      gabarito: 'C',
      explicacao:
        'A classificação no Ativo Imobilizado está correta, pois o terreno é mantido para uso próprio da entidade (estacionamento dos empregados — CPC 27, item 6). Contudo, o procedimento é INCORRETO em sua parte final porque, conforme o item 58 do CPC 27, terrenos têm vida útil ilimitada e, portanto, NÃO são depreciados (salvo exceções específicas como pedreiras e aterros sanitários). Gabarito C.',
    },
    {
      id: 'sim-vivo-263-a1-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'cambio-instrumentos-financeiros',
      enunciado:
        'Uma sociedade empresária captou um empréstimo de terceiros, no valor de R$ 200.000. O pagamento deve ser feito, integralmente, em 4 anos. Os custos de transação associados à captação foram de R$ 15.000, pagos à vista.\n\nNa data da captação, o passivo deve ser reconhecido do seguinte modo:',
      alternativas: [
        { letra: 'A', texto: 'R$ 185.000 em não circulante, apenas.' },
        { letra: 'B', texto: 'R$ 200.000 em não circulante, apenas.' },
        { letra: 'C', texto: 'R$ 215.000 em não circulante, apenas.' },
        { letra: 'D', texto: 'R$ 15.000 em circulante e R$ 185.000 em não circulante.' },
      ],
      gabarito: 'A',
      explicacao:
        'De acordo com o CPC 08 (R1) e CPC 48 (item 5.1.1), um passivo financeiro mensurado ao custo amortizado é reconhecido inicialmente pelo valor justo (valor captado = R$ 200.000) DEDUZIDO dos custos de transação diretamente atribuíveis à captação (R$ 15.000, registrados em conta retificadora do passivo “Custos de Transação a Apropriar”). Como o vencimento integral ocorrerá em 4 anos, o saldo líquido do Passivo Não Circulante na data da captação é R$ 200.000 − R$ 15.000 = R$ 185.000. Gabarito A.',
    },
    {
      id: 'sim-vivo-263-a1-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 10/06/2025, a empresa “CD” S.A. realizou, em 10/06/20X5, o pagamento em atraso de uma duplicata de sua responsabilidade no valor nominal de R$ 10.000,00. Em decorrência do atraso, a instituição bancária processou uma transferência eletrônica total no valor de R$ 10.500,00, sendo liquidadas as condições contratuais com a inclusão de R$ 500,00 relativos a juros de mora, uma despesa financeira.\n\nO contador, ao registrar a operação no livro diário, deve realizar o seguinte lançamento contábil:',
      alternativas: [
        {
          letra: 'A',
          texto: 'Débito: Duplicatas a pagar R$ 10.000,00; Débito: Despesas com juros R$ 500,00; Crédito: Bancos R$ 10.500,00',
        },
        {
          letra: 'B',
          texto: 'Débito: Duplicatas a pagar R$ 10.500,00; Crédito: Bancos R$ 10.500,00',
        },
        {
          letra: 'C',
          texto: 'Débito: Duplicatas a pagar R$ 11.000,00; Crédito: Despesas com juros R$ 500,00; Crédito: Bancos R$ 10.500,00',
        },
        {
          letra: 'D',
          texto: 'Débito: Bancos R$ 10.500,00; Crédito: Duplicatas a pagar R$ 10.000,00; Crédito: Despesas com juros R$ 500,00',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Trata-se de fato contábil misto diminutivo (3ª fórmula — 2 débitos e 1 crédito):\n• Baixa do passivo pela obrigação principal: Débito em Duplicatas a Pagar de R$ 10.000,00.\n• Reconhecimento do juro moratório (despesa tem natureza devedora): Débito em Despesas com Juros de R$ 500,00.\n• Saída de recursos da conta corrente (diminuição de ativo): Crédito em Bancos de R$ 10.500,00. Gabarito A.',
    },
    {
      id: 'sim-vivo-263-a1-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'O departamento de contabilidade da empresa “Qui” S.A. extraiu os seguintes saldos das suas contas patrimoniais em 31/12/20X5, antes da estruturação final do Balanço Patrimonial:\n\n• Caixa e equivalentes de caixa: R$ 15.000,00;\n• Duplicatas a receber (vencimento em até 60 dias): R$ 45.000,00;\n• Perdas estimadas com créditos de liquidação duvidosa: R$ 2.000,00;\n• Estoques de mercadorias para revenda: R$ 25.000,00;\n• Adiantamento a fornecedor de curto prazo: R$ 10.000,00;\n• Adiantamento de Clientes: R$ 14.000,00;\n• Veículos para uso nas entregas: R$ 50.000,00;\n• Fornecedores (vencimento em 90 dias): R$ 30.000,00.\n\nCom base estritamente nas normas de apresentação e classificação do Balanço Patrimonial, assinale a opção que apresenta o valor total líquido a ser evidenciado no subgrupo do Ativo Circulante.',
      alternativas: [
        { letra: 'A', texto: 'R$ 83.000,00.' },
        { letra: 'B', texto: 'R$ 93.000,00.' },
        { letra: 'C', texto: 'R$ 95.000,00.' },
        { letra: 'D', texto: 'R$ 97.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Composição líquida do Ativo Circulante:\n• (+) Caixa e equivalentes de caixa = R$ 15.000,00\n• (+) Duplicatas a receber (até 60 dias) = R$ 45.000,00\n• (−) PECLD (conta retificadora de Duplicatas a Receber) = (R$ 2.000,00)\n• (+) Estoques de mercadorias para revenda = R$ 25.000,00\n• (+) Adiantamento a fornecedor de curto prazo (direito no AC) = R$ 10.000,00\nTotal do Ativo Circulante líquido = 15.000 + 45.000 − 2.000 + 25.000 + 10.000 = R$ 93.000,00.\n(Ficam fora do AC: Adiantamento de Clientes R$ 14.000 [Passivo Circulante], Veículos R$ 50.000 [ANC Imobilizado] e Fornecedores R$ 30.000 [Passivo Circulante].) Gabarito B.',
    },
    {
      id: 'sim-vivo-263-a1-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'folha-pagamento',
      enunciado:
        'Uma empresa comercial apresentou os seguintes dados e valores referentes à folha de pagamento de seus empregados do mês de agosto de 2026:\n\n• Salários Brutos: R$ 100.000,00, a serem pagos em setembro;\n• Contribuição Previdenciária retida dos empregados (INSS): R$ 11.000,00;\n• Imposto de Renda Retido na Fonte (IRRF): R$ 4.000,00.\n\nConsiderando exclusivamente essas informações, assinale a opção que apresenta corretamente o reconhecimento da apropriação dos salários e retenções no mês de agosto de 2026.',
      alternativas: [
        {
          letra: 'A',
          texto: 'Débito – Despesa com Salários (R$ 85.000,00); Débito – Passivo Circulante – INSS a Recolher (R$ 11.000,00); Débito – Passivo Circulante – IRRF a Recolher (R$ 4.000,00), e Crédito – Passivo Circulante – Salários a Pagar (R$ 100.000,00).',
        },
        {
          letra: 'B',
          texto: 'Débito – Despesa com Salários (R$ 85.000,00); Débito – Despesa com INSS (R$ 11.000,00); Débito – Despesa com IRRF (R$ 4.000,00), e Crédito – Passivo não Circulante – Salários a Pagar (R$ 100.000,00).',
        },
        {
          letra: 'C',
          texto: 'Débito – Passivo Circulante – Salários a Pagar (R$ 100.000,00); Crédito – Despesa com Salários (R$ 85.000,00); Crédito – Passivo Circulante – INSS a Recolher (R$ 11.000,00), e Crédito – Passivo Circulante – IRRF a Recolher (R$ 4.000,00).',
        },
        {
          letra: 'D',
          texto: 'Débito – Despesa com Salários (R$ 100.000,00); Crédito – Passivo Circulante – Salários a Pagar (R$ 85.000,00); Crédito – Passivo Circulante – INSS a Recolher (R$ 11.000,00), e Crédito – Passivo Circulante – IRRF a Recolher (R$ 4.000,00).',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Na apropriação da folha de pagamento pelo Regime de Competência, a despesa da empresa corresponde integralmente ao Salário Bruto (R$ 100.000,00). O INSS e o IRRF retidos dos empregados NÃO são despesas adicionais da empresa — são parcelas descontadas do salário bruto e devidas ao Fisco/Previdência (Passivo Circulante), restando o valor líquido de R$ 85.000,00 em Salários a Pagar:\n• D – Despesa com Salários: R$ 100.000,00\n• C – Salários a Pagar (PC): R$ 85.000,00\n• C – INSS a Recolher (PC): R$ 11.000,00\n• C – IRRF a Recolher (PC): R$ 4.000,00. Gabarito D.',
    },
    {
      id: 'sim-vivo-263-a1-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Sociedade Empresária “A” adquiriu mercadorias para revenda à vista pelo valor bruto de R$ 100.000,00, indicado na nota fiscal do fornecedor. Nessa operação, considere as seguintes informações para a empresa compradora:\n\n• ICMS (imposto recuperável) incluído na nota fiscal: R$ 18.000,00.\n• Frete para transporte das mercadorias até a empresa, pago pela Sociedade Empresária “A”: R$ 4.000,00.\n\nConsiderando as regras da NBC TG 16 (R2) – ESTOQUES, o valor inicial a ser registrado na conta de Estoques é de',
      alternativas: [
        { letra: 'A', texto: 'R$ 86.000,00.' },
        { letra: 'B', texto: 'R$ 100.000,00.' },
        { letra: 'C', texto: 'R$ 82.000,00.' },
        { letra: 'D', texto: 'R$ 104.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC TG 16 (R2) / CPC 16 (item 11), os tributos recuperáveis (ICMS de R$ 18.000,00) são excluídos do custo do estoque (registrados como ICMS a Recuperar no AC), enquanto o frete sobre compras pago pelo adquirente (R$ 4.000,00) é somado ao custo de aquisição:\n• Estoque inicial = R$ 100.000,00 − R$ 18.000,00 + R$ 4.000,00 = R$ 86.000,00. Gabarito A.',
    },
  ],
};
