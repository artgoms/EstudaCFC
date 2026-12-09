import { Exam } from '../../types/study';

/**
 * Simulado 2 — Exame de Suficiência CFC 2025.2 (Contabilidade Facilitada · Padrão FGV).
 * 50 questões objetivas (A–D) extraídas integralmente do caderno oficial do simulado,
 * com gabarito oficial verificado (Gabarito_Simulado_2_2025.2) e comentários técnicos auditados.
 */
export const EXAM_SIMULADO_2_CFC_2025_2: Exam = {
  id: 'simulado-2-cfc-2025-2',
  titulo: 'Simulado 2 — CFC 2025.2 (Padrão FGV)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2025,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado completo com 50 questões objetivas (A–D) no padrão FGV, cobrindo Contabilidade Geral e NBCs (CPC 00, CPC 01, CPC 03, CPC 09, CPC 16, CPC 18, CPC 25, CPC 27, CPC 28), Custos, CASP, Auditoria, Perícia, Ética, Compliance, Análise de Balanços, Direito Tributário/Administrativo, Matemática Financeira, Estatística e Português.',
  pdfProvaUrl: '/assets/aistudio/CADERNO_SIMULADO_2_2025.2_f339fe5b.pdf',
  pdfGabaritoUrl: '/assets/aistudio/Gabarito_Simulado_2_2025.2_795e9af5.pdf',
  pdfComentadaUrl: '/assets/aistudio/Prova-comentada-Simulado-2-2025.2_10e8ff0f.pdf',
  questoes: [
    {
      id: 'sim2-252-q1',
      numero: 1,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Um restaurante adquiriu, por R$50.000, grades que foram instaladas ao redor de seu terreno por razão de segurança. A aquisição das grades não aumentou diretamente os benefícios econômicos futuros específicos do terreno, no entanto, foi considerada necessária para que o fluxo do atendimento aos clientes continuasse. Assinale a opção que indica a classificação contábil das grades nas demonstrações contábeis do restaurante, de acordo com as diretrizes dos pronunciamentos contábeis.',
      alternativas: [
        { letra: 'A', texto: 'Ativo Imobilizado, no Balanço Patrimonial.' },
        { letra: 'B', texto: 'Investimentos, no Balanço Patrimonial.' },
        { letra: 'C', texto: 'Despesa Operacional, na Demonstração do Resultado do Exercício.' },
        { letra: 'D', texto: 'Outras Despesas Operacionais, na Demonstração do Resultado do Exercício.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o CPC 27 (NBC TG 27), item 11, itens do ativo imobilizado podem ser adquiridos por razões de segurança ou ambientais. Embora não aumentem diretamente os benefícios econômicos futuros de um ativo específico, podem ser necessários para que a entidade obtenha benefícios econômicos futuros de outros ativos — qualificando-se, portanto, para reconhecimento como Ativo Imobilizado no Balanço Patrimonial (alternativa A).',
    },
    {
      id: 'sim2-252-q2',
      numero: 2,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'ppi-cpc28',
      enunciado:
        'Uma sociedade empresária presta serviços de consultoria jurídica. Em 02/01/2024, ela adquiriu 3 terrenos vizinhos, mas de tamanhos diferentes, pelos seguintes custos e com os seguintes objetivos:\n\n• Terreno A: R$30.000; construção de estacionamento para que os funcionários estacionem seus carros.\n• Terreno B: R$40.000; valorização de capital a longo prazo.\n• Terreno C: R$50.000; construção da nova sede da empresa.\n\nAssinale a opção que indica os montantes adicionados a cada grupo do balanço patrimonial da sociedade empresária, com a compra dos terrenos.',
      alternativas: [
        { letra: 'A', texto: 'Investimentos: R$40.000; Imobilizado: R$80.000.' },
        { letra: 'B', texto: 'Investimentos: R$70.000; Imobilizado: R$50.000.' },
        { letra: 'C', texto: 'Realizável a Longo Prazo: R$40.000; Imobilizado: R$80.000.' },
        { letra: 'D', texto: 'Realizável a Longo Prazo: R$40.000; Investimentos: R$80.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Terreno A (R$ 30.000 — estacionamento para funcionários) e Terreno C (R$ 50.000 — construção da nova sede) são destinados ao uso nas operações/administração da entidade → Ativo Imobilizado (CPC 27): R$ 30.000 + R$ 50.000 = R$ 80.000. Já o Terreno B (R$ 40.000 — valorização de capital a longo prazo) classifica-se como Propriedade para Investimento (CPC 28), dentro do subgrupo Investimentos no Ativo Não Circulante: R$ 40.000 (alternativa A).',
    },
    {
      id: 'sim2-252-q3',
      numero: 3,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma sociedade empresária foi constituída em 02/01/2024. Na data, os sócios integralizaram R$200.000 em capital social, em dinheiro. Em 10/02/2024, a sociedade empresária adquiriu terrenos para o seu funcionamento por R$120.000, para pagamento em 12 parcelas iguais, sendo a primeira em fevereiro. Assinale a opção que indica a(s) variação(ões) no balanço patrimonial da sociedade empresária em fevereiro de 2024.',
      alternativas: [
        { letra: 'A', texto: 'Aumento no ativo: R$120.000.' },
        { letra: 'B', texto: 'Aumento no ativo: R$110.000; Aumento no Passivo: R$110.000.' },
        { letra: 'C', texto: 'Aumento no ativo: R$120.000; Aumento no Passivo: R$120.000.' },
        { letra: 'D', texto: 'Aumento no ativo: R$120.000; Aumento no Patrimônio Líquido: R$120.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Cada parcela equivale a R$ 120.000 / 12 = R$ 10.000. Como a primeira parcela foi paga no próprio mês de fevereiro de 2024, os lançamentos em fevereiro são: D – Terrenos (ANC) R$ 120.000; C – Caixa (AC) R$ 10.000; C – Contas a Pagar (Passivo) R$ 110.000. Efeito líquido no Balanço Patrimonial em fevereiro: Aumento no Ativo de R$ 110.000 (+120.000 − 10.000) e Aumento no Passivo de R$ 110.000 (alternativa B).',
    },
    {
      id: 'sim2-252-q4',
      numero: 4,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'A segunda parte da Demonstração do Valor Adicionado apresenta, de forma detalhada, como a riqueza obtida por uma entidade foi distribuída. Relacione o item de distribuição à sua respectiva classificação.\n\n1) Direitos autorais\n2) Juros sobre o capital próprio\n3) Contribuição sindical patronal\n4) Participação de empregados nos resultados\n\n( ) Pessoal.\n( ) Impostos, taxas e contribuições.\n( ) Remuneração de capitais de terceiros.\n( ) Remuneração de capitais próprios.\n\nAssinale a opção que indica a relação correta, segundo a ordem apresentada.',
      alternativas: [
        { letra: 'A', texto: '4 – 3 – 1 – 2.' },
        { letra: 'B', texto: '1 – 2 – 4 – 3.' },
        { letra: 'C', texto: '3 – 4 – 1 – 2.' },
        { letra: 'D', texto: '4 – 3 – 2 – 1.' },
      ],
      gabarito: 'A',
      explicacao:
        'Na 2ª parte da DVA (NBC TG 09 / CPC 09 — Distribuição do Valor Adicionado): Pessoal → (4) Participação de empregados nos resultados; Impostos, taxas e contribuições → (3) Contribuição sindical patronal (encargo compulsório/parafiscal destinado ao ente sindical); Remuneração de capitais de terceiros → (1) Direitos autorais (juros, aluguéis, royalties, franquias e direitos autorais); Remuneração de capitais próprios → (2) Juros sobre o capital próprio (JCP). Sequência: 4 – 3 – 1 – 2 (alternativa A).',
    },
    {
      id: 'sim2-252-q5',
      numero: 5,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'mep-cpc18',
      enunciado:
        'A Cia Azul tem 90% de participação na Cia Verde. Em 2022, a Cia Verde reconheceu as seguintes receitas e despesas:\n\n• Receita com a venda de estoque a terceiros: R$ 500.000;\n• Custo das mercadorias vendidas: R$ 200.000;\n• Despesas operacionais: R$ 100.000.\n\nTodas as receitas são tributáveis, as despesas são dedutíveis, e sobre a empresa incide alíquota de 34% referente a imposto de renda e contribuição social. Assinale a opção que indica a Receita com Equivalência Patrimonial contabilizada pela Cia Azul em 31/12/2022:',
      alternativas: [
        { letra: 'A', texto: 'R$ 118.800.' },
        { letra: 'B', texto: 'R$ 132.000.' },
        { letra: 'C', texto: 'R$ 180.000.' },
        { letra: 'D', texto: 'zero.' },
      ],
      gabarito: 'A',
      explicacao:
        'Apuração do Lucro Líquido da investida (Cia Verde): Receita (R$ 500.000) − CMV (R$ 200.000) − Despesas Operacionais (R$ 100.000) = LAIR de R$ 200.000. IR/CSLL (34%) = R$ 68.000. Lucro Líquido = R$ 200.000 − R$ 68.000 = R$ 132.000. Como a Cia Azul detém 90% de participação (controlada — CPC 18 / NBC TG 18), sua Receita de Equivalência Patrimonial é 90% × R$ 132.000 = R$ 118.800 (alternativa A).',
    },
    {
      id: 'sim2-252-q6',
      numero: 6,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Leia o fragmento a seguir.\n\nDe acordo com a estrutura da Lei 6.404/76 e alterações, na Demonstração do Resultado do Exercício, a apuração do lucro líquido é realizada após _________________________, mas antes ___________________________________.\n\nAssinale a opção que completa corretamente as lacunas do fragmento acima.',
      alternativas: [
        { letra: 'A', texto: 'a distribuição do resultado / da incorporação da reserva de lucros' },
        { letra: 'B', texto: 'o reconhecimento do imposto de renda / da distribuição do resultado' },
        { letra: 'C', texto: 'a distribuição do resultado / do reconhecimento do aumento de capital social' },
        {
          letra: 'D',
          texto: 'o reconhecimento do imposto de renda / do reconhecimento de perda por recuperabilidade dos ativos',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o art. 187 da Lei nº 6.404/1976, a DRE evidencia sequencialmente receitas, custos, despesas operacionais (inclusive perdas por impairment), resultado antes dos tributos, provisão para o Imposto de Renda e CSLL, participações estatutárias e, ao final, o Lucro ou Prejuízo Líquido do Exercício. Somente DEPOIS da apuração do lucro líquido ocorre a destinação/distribuição do resultado (reservas e dividendos, na DLPA/DMPL) (alternativa B).',
    },
    {
      id: 'sim2-252-q7',
      numero: 7,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em abril de 2023, uma sociedade empresária contratou uma clínica de vacinação para imunizar os seus funcionários contra a gripe por R$90.000. O pagamento foi feito em três parcelas de R$30.000, nos meses de abril, maio e junho. A campanha de vacinação foi realizada em maio e os funcionários ficaram imunizados por doze meses. Assinale a opção que indica a contabilização da despesa relacionada à vacinação pela sociedade empresária em 2023, de acordo com o regime de competência.',
      alternativas: [
        { letra: 'A', texto: 'R$30.000, de abril a junho.' },
        { letra: 'B', texto: 'R$90.000, em abril.' },
        { letra: 'C', texto: 'R$90.000, em maio.' },
        { letra: 'D', texto: 'R$11.250, de abril a dezembro.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo regime de competência (CPC 00 R2), a despesa deve ser reconhecida no período em que ocorre o fato gerador — a efetiva prestação do serviço contratado pela clínica. Como a campanha de vacinação foi executada integralmente em maio de 2023, reconhece-se a despesa total de R$ 90.000 em maio (alternativa C). O pagamento parcelado em abril, maio e junho altera apenas o fluxo de caixa, e a imunidade biológica dos funcionários não atende à definição de ativo controlável para diferimento em 12 meses.',
    },
    {
      id: 'sim2-252-q8',
      numero: 8,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 01/01/2023, uma sociedade empresária de consultoria adquiriu móveis para a cozinha de seu escritório por R$20.000, com o intuito de usá-los durante 3 anos e vendê-los a terceiros. A sociedade empresária gastou R$3.000 na instalação e na montagem dos móveis. Ainda, estimou que os custos de desmontagem e remoção dos móveis seriam de R$2.000, enquanto os custos de restauração do local seriam de R$1.000. Assinale a opção que indica o custo dos móveis reconhecido no balanço patrimonial da sociedade empresária, em 01/01/2023.',
      alternativas: [
        { letra: 'A', texto: 'R$20.000.' },
        { letra: 'B', texto: 'R$23.000.' },
        { letra: 'C', texto: 'R$25.000.' },
        { letra: 'D', texto: 'R$26.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Nos termos do CPC 27 (NBC TG 27), item 16, o custo de um item do ativo imobilizado compreende: (a) preço de aquisição (R$ 20.000); (b) custos diretamente atribuíveis para colocar o ativo no local e condições necessárias para operar, como instalação e montagem (R$ 3.000); e (c) estimativa inicial dos custos de desmontagem e remoção (R$ 2.000) e de restauração do local (R$ 1.000). Total reconhecido = 20.000 + 3.000 + 2.000 + 1.000 = R$ 26.000 (alternativa D).',
    },
    {
      id: 'sim2-252-q9',
      numero: 9,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma entidade produz e vende bolas de futebol. Em 01/01/X0, o valor do estoque inicial de bolas era de R$ 15.000. No ano de X1, foram reconhecidos os seguintes custos na produção das bolas:\n\n• Matéria prima: R$ 127.000\n• Mão de obra direta: R$ 120.000\n• Mão de obra indireta: R$ 80.000\n• Aluguel da fábrica: R$ 36.000\n• Depreciação da máquina: R$ 23.000\n• Energia: R$ 30.000\n\nAssinale a opção que indica os custos de transformação, considerando que em 31/12/X1, o valor do estoque de bolas era de R$ 5.000.',
      alternativas: [
        { letra: 'A', texto: 'R$ 173.000.' },
        { letra: 'B', texto: 'R$ 209.000.' },
        { letra: 'C', texto: 'R$ 253.000.' },
        { letra: 'D', texto: 'R$ 289.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Custos de Transformação (ou de Conversão) = Mão de Obra Direta (MOD) + Custos Indiretos de Fabricação (CIF). Somando os itens de transformação: MOD (R$ 120.000) + MOI (R$ 80.000) + Aluguel da fábrica (R$ 36.000) + Depreciação da máquina (R$ 23.000) + Energia (R$ 30.000) = R$ 289.000 (alternativa D). Matéria-prima (R$ 127.000) e saldos de estoques não entram nos custos de transformação.',
    },
    {
      id: 'sim2-252-q10',
      numero: 10,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Em uma entidade, os custos que são alocados ao objeto de custeio por meio de rateio são denominados:',
      alternativas: [
        { letra: 'A', texto: 'fixos.' },
        { letra: 'B', texto: 'diretos.' },
        { letra: 'C', texto: 'indiretos.' },
        { letra: 'D', texto: 'variáveis.' },
      ],
      gabarito: 'C',
      explicacao:
        'Na Contabilidade de Custos, os custos diretos são apropriados diretamente aos produtos sem necessidade de rateio (há medida objetiva de consumo), enquanto os custos indiretos não oferecem condição de medida objetiva e precisam ser alocados aos objetos de custeio mediante critérios de rateio ou direcionadores (alternativa C).',
    },
    {
      id: 'sim2-252-q11',
      numero: 11,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma sociedade empresária produz e vende cinco tipos diferentes de bolsas. A sociedade empresária possui uma fábrica, onde as bolsas são produzidas, e uma sala comercial, onde trabalham as equipes de venda, contabilidade e os diretores. Assinale a opção que indica uma correta classificação contábil na sociedade empresária.',
      alternativas: [
        { letra: 'A', texto: 'Salário do vigilante da fábrica: Custo fixo e direto.' },
        { letra: 'B', texto: 'Salário do supervisor da produção: Custo fixo e indireto.' },
        { letra: 'C', texto: 'Depreciação dos móveis do escritório: Custo fixo e indireto.' },
        { letra: 'D', texto: 'Depreciação das máquinas usadas para embalar as bolsas: Despesa fixa e direta.' },
      ],
      gabarito: 'B',
      explicacao:
        'O salário do supervisor da produção é gasto fabril (Custo), não varia diretamente com o volume de produção (Fixo) e atende conjuntamente aos cinco tipos de bolsas, exigindo rateio (Indireto) — alternativa B. Erros das demais: A (vigilante da fábrica é custo indireto, não direto); C (móveis do escritório configuram despesa administrativa, não custo); D (máquinas usadas para embalar bolsas na produção são custo, não despesa).',
    },
    {
      id: 'sim2-252-q12',
      numero: 12,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'Uma fábrica de joias incorre em custos no processo de fabricação e em despesas na venda dos produtos. A fábrica usa o método de absorção para fins de apresentação da demonstração do resultado para os usuários externos. De acordo com este método, são alocados aos produtos:',
      alternativas: [
        { letra: 'A', texto: 'todos os custos e as despesas incorridos.' },
        { letra: 'B', texto: 'todos os custos incorridos, mas não as despesas.' },
        { letra: 'C', texto: 'todos os custos variáveis, mas não os fixos e nem as despesas.' },
        { letra: 'D', texto: 'todos os custos diretos, mas não os indiretos e nem as despesas.' },
      ],
      gabarito: 'B',
      explicacao:
        'O Custeio por Absorção (único aceito pela legislação societária/fiscal e CPC 16 para avaliação de estoques externos) consiste na apropriação de TODOS os custos de produção (diretos e indiretos, fixos e variáveis) aos produtos fabricados, mantendo as despesas (administrativas, comerciais, financeiras) diretamente no resultado do período (alternativa B).',
    },
    {
      id: 'sim2-252-q13',
      numero: 13,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Um evento cuja ocorrência adequadamente registrada pelo sistema de contabilidade provoca impacto positivo no saldo patrimonial do ente é:',
      alternativas: [
        { letra: 'A', texto: 'aquisição de instalações prediais de uma entidade privada, com pagamento à vista;' },
        { letra: 'B', texto: 'devolução de equipamentos adquiridos em decorrência de não conformidade com o pedido;' },
        {
          letra: 'C',
          texto: 'redução do saldo de empréstimos (curto prazo), decorrente de pagamento de parcela na data do vencimento;',
        },
        { letra: 'D', texto: 'reversão de perdas por desvalorização de ativos reconhecidas no exercício anterior.' },
      ],
      gabarito: 'D',
      explicacao:
        'Na Contabilidade Aplicada ao Setor Público (MCASP / NBC TSP), um evento provoca impacto positivo no saldo patrimonial (Patrimônio Líquido) quando gera uma Variação Patrimonial Aumentativa (VPA). A reversão de perdas por desvalorização (impairment) reconhecidas em exercício anterior aumenta o valor contábil do ativo em contrapartida a uma VPA, elevando o saldo patrimonial (alternativa D). As alternativas A, B e C descrevem fatos permutativos (qualitativos), sem alteração no saldo patrimonial.',
    },
    {
      id: 'sim2-252-q14',
      numero: 14,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'O Balanço Financeiro de uma entidade do setor público apresentava os seguintes saldos:\n\n• Saldo para o Exercício seguinte: R$300.000.\n• Resultado Financeiro do Exercício: R$120.000.\n\nPode-se afirmar que o saldo do exercício anterior era de:',
      alternativas: [
        { letra: 'A', texto: 'R$120.000.' },
        { letra: 'B', texto: 'R$180.000.' },
        { letra: 'C', texto: 'R$210.000.' },
        { letra: 'D', texto: 'R$420.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'No Balanço Financeiro (MCASP / Lei nº 4.320/1964, art. 103), o Resultado Financeiro do Exercício corresponde à variação das disponibilidades: Resultado Financeiro = Saldo para o Exercício Seguinte − Saldo do Exercício Anterior. Substituindo: R$ 120.000 = R$ 300.000 − Saldo do Exercício Anterior → Saldo do Exercício Anterior = R$ 300.000 − R$ 120.000 = R$ 180.000 (alternativa B).',
    },
    {
      id: 'sim2-252-q15',
      numero: 15,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'Ao analisar o relatório contábil de propósito geral de uma entidade do setor público, um usuário constatou que as informações estavam livres de erros materiais, de modo que não foram observados erros ou omissões relevantes na descrição do fenômeno, e que o processo utilizado para produzir a informação relatada foi aplicado conforme descrito.\n\nCom base nesses atributos, é correto afirmar que as informações apresentadas no relatório observavam a seguinte característica qualitativa:',
      alternativas: [
        { letra: 'A', texto: 'representação fidedigna.' },
        { letra: 'B', texto: 'neutralidade.' },
        { letra: 'C', texto: 'relevância.' },
        { letra: 'D', texto: 'compreensibilidade.' },
      ],
      gabarito: 'A',
      explicacao:
        'De acordo com a NBC TSP Estrutura Conceitual (itens 3.10 a 3.16), a Representação Fidedigna é alcançada quando a representação do fenômeno é completa, neutra e livre de erro material — entendendo-se “livre de erro material” como ausência de erros ou omissões relevantes na descrição do fenômeno e aplicação do processo utilizado para produzir a informação conforme descrito (alternativa A).',
    },
    {
      id: 'sim2-252-q16',
      numero: 16,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Relacione os termos a seguir, constantes na NBC TA 200 (R1), com suas respectivas definições:\n\n1) Evidências de auditoria\n2) Risco de auditoria\n3) Distorção\n4) Ceticismo profissional\n\n( ) é a possibilidade de que o auditor expresse uma opinião de auditoria inadequada quando as demonstrações contábeis contiverem distorção relevante.\n( ) é a diferença entre o valor, a classificação, a apresentação ou a divulgação de uma demonstração contábil relatada e o valor, a classificação, a apresentação ou a divulgação que é exigida para que o item esteja de acordo com a estrutura de relatório financeiro aplicável.\n( ) é a postura que inclui uma mente questionadora e alerta para condições que possam indicar possível distorção devido a erro ou fraude e uma avaliação crítica das evidências de auditoria.\n( ) são as informações utilizadas pelo auditor para fundamentar suas conclusões em que se baseia a sua opinião. As evidências de auditoria incluem informações contidas nos registros contábeis subjacentes às demonstrações contábeis e outras informações.\n\nAssinale a opção que indica a correspondência correta, na ordem apresentada.',
      alternativas: [
        { letra: 'A', texto: '2 – 3 – 4 – 1.' },
        { letra: 'B', texto: '4 – 3 – 2 – 1.' },
        { letra: 'C', texto: '4 – 1 – 2 – 3.' },
        { letra: 'D', texto: '2 – 4 – 3 – 1.' },
      ],
      gabarito: 'A',
      explicacao:
        'Definições literais do item 13 da NBC TA 200 (R1): (2) Risco de auditoria = risco de expressar opinião inadequada diante de distorção relevante; (3) Distorção = diferença entre valor/classificação/apresentação/divulgação relatados e os exigidos pela estrutura aplicável; (4) Ceticismo profissional = mente questionadora e avaliação crítica das evidências; (1) Evidências de auditoria = informações que fundamentam a opinião do auditor. Sequência: 2 – 3 – 4 – 1 (alternativa A).',
    },
    {
      id: 'sim2-252-q17',
      numero: 17,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Em sua atuação nos trabalhos de auditoria, um auditor deve adotar procedimentos adequados quanto à elaboração, integridade e guarda dos papéis de trabalho, que constituem a documentação de auditoria. À luz das normas brasileiras de auditoria, esses documentos:',
      alternativas: [
        { letra: 'A', texto: 'devem ser custodiados pelo prazo máximo de cinco anos;' },
        { letra: 'B', texto: 'são elaborados exclusivamente pelo auditor responsável;' },
        { letra: 'C', texto: 'podem, a critério do auditor, ser postos à disposição da entidade;' },
        { letra: 'D', texto: 'são de propriedade compartilhada entre auditor e entidade auditada.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC TA 230 (R1) e a NBC PA 01, a documentação de auditoria (papéis de trabalho) é de propriedade EXCLUSIVA do auditor (D incorreta), que pode, a seu critério, colocar partes ou extratos à disposição da entidade auditada, desde que não comprometa a validade do trabalho ou sua independência (alternativa C). A (incorreta): o prazo de guarda é MÍNIMO de 5 anos (não máximo). B (incorreta): podem ser elaborados por membros da equipe de trabalho sob supervisão e revisão.',
    },
    {
      id: 'sim2-252-q18',
      numero: 18,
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
        'Nos termos do item 1.9 do CPC 00 (R2) / NBC TG Estrutura Conceitual, a administração não precisa depender de relatórios financeiros para fins gerais porque pode obter internamente as informações financeiras de que necessita (alternativa A).',
    },
    {
      id: 'sim2-252-q19',
      numero: 19,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'Uma entidade do setor público elabora anualmente informações sobre a sua situação patrimonial e o seu desempenho.\n\nEm 2023, ela elaborou as informações de maneira diferenciada, de modo que não foi possível aos usuários identificar semelhanças e diferenças entre as informações de 2023 e de 2022 e nem tomar decisões com base nelas.\n\nAssinale a opção que indica a característica qualitativa que não foi diretamente atendida no período:',
      alternativas: [
        { letra: 'A', texto: 'Materialidade.' },
        { letra: 'B', texto: 'Verificabilidade.' },
        { letra: 'C', texto: 'Comparabilidade.' },
        { letra: 'D', texto: 'Compreensibilidade.' },
      ],
      gabarito: 'C',
      explicacao:
        'Segundo a NBC TSP Estrutura Conceitual (item 3.21), a Comparabilidade é a característica qualitativa que possibilita aos usuários identificar semelhanças e diferenças entre dois conjuntos de fenômenos (como os resultados da mesma entidade entre 2022 e 2023, ou entre entidades distintas) (alternativa C).',
    },
    {
      id: 'sim2-252-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual – Estrutura Conceitual para Relatório Financeiro, os investidores, credores por empréstimos, e outros credores, existentes e potenciais, são os principais usuários aos quais se destinam relatórios financeiros para fins gerais.\n\nEm relação às informações fornecidas por estes relatórios aos usuários primários, é correto afirmar que os relatórios',
      alternativas: [
        { letra: 'A', texto: 'fornecem todas as informações de que esses usuários necessitam.' },
        {
          letra: 'B',
          texto: 'buscam fornecer todas as informações de que esses usuários necessitam, sendo que nem sempre é possível.',
        },
        {
          letra: 'C',
          texto:
            'não fornecem todas as informações de que esses usuários necessitam, no entanto, as normas contábeis estão sendo aprimoradas para que isso aconteça.',
        },
        {
          letra: 'D',
          texto:
            'não fornecem e nem podem fornecer todas as informações de que esses usuários necessitam, de modo que eles precisam considerar outras fontes.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Literalidade do item 1.6 do CPC 00 (R2) / NBC TG Estrutura Conceitual: os relatórios financeiros para fins gerais não fornecem nem podem fornecer todas as informações de que investidores, credores por empréstimos e outros credores, existentes e potenciais, necessitam — esses usuários precisam considerar informações pertinentes de outras fontes, como condições econômicas gerais, eventos políticos e perspectivas do setor (alternativa D).',
    },
    {
      id: 'sim2-252-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Segundo a NBC TG Estrutura Conceitual – Estrutura Conceitual para Relatório Financeiro, as receitas e as despesas são os elementos das demonstrações contábeis de uma entidade que se referem a(o)',
      alternativas: [
        { letra: 'A', texto: 'Posição financeira.' },
        { letra: 'B', texto: 'Posição econômica.' },
        { letra: 'C', texto: 'Desempenho financeiro.' },
        { letra: 'D', texto: 'Desempenho econômico.' },
      ],
      gabarito: 'C',
      explicacao:
        'De acordo com a Tabela 4.1 do CPC 00 (R2) / NBC TG Estrutura Conceitual: Ativo, Passivo e Patrimônio Líquido são os elementos relacionados à POSIÇÃO FINANCEIRA da entidade (Balanço Patrimonial), enquanto Receitas e Despesas são os elementos relacionados ao DESEMPENHO FINANCEIRO da entidade (DRE/DRA) (alternativa C).',
    },
    {
      id: 'sim2-252-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Uma loja vende bicicletas elétricas e manuais. As bicicletas são adquiridas de dois fornecedores independentes.\n\nEm 01/01/2025, não havia estoque de bicicleta. Na data, a loja adquiriu 10 bicicletas elétricas por R$ 30.000,00, sendo o transporte, no valor de R$ 500,00 de responsabilidade da loja. As bicicletas chegaram na loja em 20/01/2025. Simultaneamente, a loja efetuou uma reserva de compra de 12 bicicletas manuais no valor de R$ 9.600,00, sendo que o transporte de R$ 400,00 seria de responsabilidade do fornecedor.\n\nO pagamento é realizado quando o estoque é recebido na loja.\n\nNo balanço patrimonial da loja, em 31/01/2025, o estoque era de',
      alternativas: [
        { letra: 'A', texto: 'R$ 30.000,00.' },
        { letra: 'B', texto: 'R$ 30.500,00.' },
        { letra: 'C', texto: 'R$ 39.600,00.' },
        { letra: 'D', texto: 'R$ 40.500,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo CPC 16 (R1), item 11, o custo de aquisição dos estoques compreende o preço de compra mais custos de transporte/frete sob responsabilidade do comprador (FOB). As 10 bicicletas elétricas chegaram em 20/01/2025, passando ao controle da loja pelo valor de R$ 30.000,00 + R$ 500,00 = R$ 30.500,00 (alternativa B). Quanto às 12 bicicletas manuais, houve apenas uma “reserva de compra”, sem entrega/transferência de controle até 31/01/2025 — não compõem o estoque.',
    },
    {
      id: 'sim2-252-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Em 01/01/2023, uma loja adquiriu 100 unidades de mochilas para revenda, por R$8.500.\n\nNo primeiro semestre de 2023, 30 mochilas foram vendidas, por R$110, cada.\n\nEm 01/07/2023, o preço de venda da mochila era R$90, sendo que, para concretizar a venda, eram estimados gastos necessários de 10% do preço.\n\nAssinale a opção que indica o valor do estoque apresentado no balanço patrimonial da loja em 31/12/2023, considerando que não houve vendas no segundo semestre.',
      alternativas: [
        { letra: 'A', texto: 'R$5.355.' },
        { letra: 'B', texto: 'R$5.670.' },
        { letra: 'C', texto: 'R$5.950.' },
        { letra: 'D', texto: 'R$6.930.' },
      ],
      gabarito: 'B',
      explicacao:
        'Custo unitário de aquisição = R$ 8.500 / 100 = R$ 85,00. Restaram em estoque 100 − 30 = 70 mochilas (custo total = 70 × R$ 85 = R$ 5.950). Pelo CPC 16 (R1), item 9, os estoques devem ser mensurados pelo valor de CUSTO ou pelo VALOR REALIZÁVEL LÍQUIDO (VRL), dos dois o menor. VRL unitário = Preço de venda (R$ 90) − Gastos necessários para concretizar a venda (10% × 90 = R$ 9) = R$ 81,00. Como VRL (R$ 81) < Custo (R$ 85), o estoque é ajustado para: 70 × R$ 81 = R$ 5.670 (alternativa B).',
    },
    {
      id: 'sim2-252-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Em 01/01/2024, o estoque de uma loja de brinquedos, formado por 10 bonecas, era de R$500.\n\nNo referido mês, foram observados os seguintes fatos em relação às bonecas:\n\n• 05/01: compra de 20 unidades, por R$62 cada.\n• 12/01: venda de 12 unidades, por R$90 cada.\n• 17/01: compra de 15 unidades, por R$69 cada.\n• 25/01: venda de 18 unidades, por R$100 cada.\n\nAssinale a opção que indica o valor do estoque final de bonecas em 31/01/2024, considerando que a loja utiliza o método do Custo Médio Ponderado Móvel.',
      alternativas: [
        { letra: 'A', texto: 'R$376,30.' },
        { letra: 'B', texto: 'R$758,33.' },
        { letra: 'C', texto: 'R$925,00.' },
        { letra: 'D', texto: 'R$945,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Ficha de estoque pelo Custo Médio Ponderado Móvel (CMPM):\n• 01/01: 10 un = R$ 500,00 (R$ 50,00/un)\n• 05/01 (compra): +20 un × R$ 62 = +R$ 1.240,00 → Saldo: 30 un = R$ 1.740,00 (CM = R$ 58,00/un)\n• 12/01 (venda): −12 un × R$ 58 = −R$ 696,00 → Saldo: 18 un = R$ 1.044,00 (CM = R$ 58,00/un)\n• 17/01 (compra): +15 un × R$ 69 = +R$ 1.035,00 → Saldo: 33 un = R$ 2.079,00 (CM = R$ 63,00/un)\n• 25/01 (venda): −18 un × R$ 63 = −R$ 1.134,00 → Estoque final: 15 un × R$ 63,00 = R$ 945,00 (alternativa D).',
    },
    {
      id: 'sim2-252-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 01/11/2024, uma sociedade empresária localizada em Cuiabá adquiriu, de um fornecedor em Salvador, uma máquina para utilizar em seu negócio por R$ 50.000. Se a máquina tivesse sido adquirida em Cuiabá, teria custado R$ 54.000.\n\nA sociedade empresária pagou R$ 3.000 pelo frete e R$ 2.000 pelo seguro do transporte. Além disso, a vida útil foi estimada em dez anos.\n\nAssinale a opção que indica a despesa anual de depreciação da máquina, considerando que a sociedade empresária deprecia os seus ativos imobilizados de acordo com o método da linha reta:',
      alternativas: [
        { letra: 'A', texto: 'R$ 5.000.' },
        { letra: 'B', texto: 'R$ 5.300.' },
        { letra: 'C', texto: 'R$ 5.400.' },
        { letra: 'D', texto: 'R$ 5.500.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pelo CPC 27 (NBC TG 27), o ativo imobilizado é mensurado inicialmente pelo seu custo efetivo de aquisição, acrescido dos gastos diretamente atribuíveis para colocá-lo no local de uso: Preço pago (R$ 50.000) + Frete (R$ 3.000) + Seguro do transporte (R$ 2.000) = R$ 55.000 (o preço hipotético em Cuiabá é irrelevante para o registro inicial). Com vida útil de 10 anos e método linear (sem valor residual informado): Depreciação anual = R$ 55.000 / 10 = R$ 5.500 (alternativa D).',
    },
    {
      id: 'sim2-252-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em 01/01/2023, uma sociedade empresária adquiriu um terreno para usar em sua atividade fim por R$120.000.\n\nEm 31/12/2023, ela constatou que o valor justo líquido de despesas de venda do terreno era de R$100.000. Já o valor em uso era estimado em R$90.000.\n\nNa data, deve-se reconhecer, na Demonstração do Resultado do Exercício da sociedade empresária, uma',
      alternativas: [
        { letra: 'A', texto: 'despesa financeira de R$20.000.' },
        { letra: 'B', texto: 'despesa financeira de R$30.000.' },
        { letra: 'C', texto: 'perda por desvalorização do ativo de R$20.000.' },
        { letra: 'D', texto: 'perda por desvalorização do ativo de R$30.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo CPC 01 (R1) / NBC TG 01 (R4), o Valor Recuperável (VR) de um ativo é o MAIOR entre seu valor justo líquido de despesas de venda (R$ 100.000) e seu valor em uso (R$ 90.000) → VR = R$ 100.000. Como o valor contábil (R$ 120.000) excede o VR (R$ 100.000), reconhece-se na DRE uma perda por desvalorização (impairment) de R$ 120.000 − R$ 100.000 = R$ 20.000 (alternativa C).',
    },
    {
      id: 'sim2-252-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Uma empresa industrial trabalha com a produção de produtos de beleza. Em dezembro de 2024, a empresa foi acionada na justiça por seus empregados por conta de atraso no pagamento de benefícios. Eles pediam R$ 50.000 na justiça.\n\nOs advogados da fábrica julgaram que a perda era provável e estimavam que a causa seria julgada e finalizada em 2025. O valor deve ser reconhecido como',
      alternativas: [
        { letra: 'A', texto: 'um custo em 2024.' },
        { letra: 'B', texto: 'uma despesa em 2024.' },
        { letra: 'C', texto: 'uma despesa em 2025.' },
        { letra: 'D', texto: 'não deve haver reconhecimento.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo CPC 25 (NBC TG 25), item 14, presentes os três requisitos cumulativos — obrigação presente resultante de evento passado (atraso ocorrido até dez/2024), saída provável de recursos e estimativa confiável (R$ 50.000) —, deve-se constituir a Provisão no Passivo em 2024 em contrapartida a uma DESPESA em 2024 (alternativa B), não aguardando o trânsito em julgado em 2025. Contingência judicial por atraso de pagamento não compõe o custo de produção dos estoques.',
    },
    {
      id: 'sim2-252-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'No primeiro trimestre de 2025, uma sociedade empresária do setor industrial apresentou um expressivo aumento de caixa.\n\nA Demonstração dos Fluxos de Caixa da sociedade empresária indicava que o aumento foi ocasionado pela atividade de investimento.\n\nUma possível causa para o aumento é um(a)',
      alternativas: [
        { letra: 'A', texto: 'emissão e venda de ações.' },
        { letra: 'B', texto: 'aumento de capital social em dinheiro.' },
        { letra: 'C', texto: 'recebimentos de caixa decorrentes de royalties.' },
        { letra: 'D', texto: 'recebimento de caixa pela amortização de empréstimo concedido a terceiros.' },
      ],
      gabarito: 'D',
      explicacao:
        'Nos termos do CPC 03 (R2) / NBC TG 03 (R3), item 16(f), os recebimentos de caixa pela amortização (liquidação) de adiantamentos e empréstimos concedidos a terceiros integram as Atividades de Investimento (alternativa D). Demais opções: A e B são entradas de Atividades de Financiamento; C (royalties) compõe as Atividades Operacionais (item 14-b).',
    },
    {
      id: 'sim2-252-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em 30/06/2024, um curso de informática recebeu R$20.000, referentes à mensalidade de julho de seus alunos.\n\nO recebimento gerou um aumento no caixa que teve como contrapartida',
      alternativas: [
        { letra: 'A', texto: 'um aumento no passivo.' },
        { letra: 'B', texto: 'um aumento na receita.' },
        { letra: 'C', texto: 'uma diminuição no ativo.' },
        { letra: 'D', texto: 'nada, pois não houve contrapartida neste momento.' },
      ],
      gabarito: 'A',
      explicacao:
        'Como as aulas referentes à mensalidade recebida em 30/06/2024 somente serão prestadas em julho/2024, o curso ainda possui obrigação de desempenho pendente perante os alunos (CPC 47 / regime de competência). Lançamento em 30/06: D – Caixa (+Ativo Circulante) R$ 20.000 / C – Adiantamento de Clientes ou Receita Diferida (+Passivo Circulante) R$ 20.000 (alternativa A).',
    },
    {
      id: 'sim2-252-q30',
      numero: 30,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'As espécies tributárias representam os diferentes instrumentos fiscais que o Estado utiliza para arrecadar recursos e financiar suas atividades.\n\nA espécie tributária cuja obrigação tem por fato gerador uma situação independente de qualquer atividade estatal específica relativa ao contribuinte é o(a)',
      alternativas: [
        { letra: 'A', texto: 'imposto.' },
        { letra: 'B', texto: 'taxa.' },
        { letra: 'C', texto: 'contribuição de melhoria.' },
        { letra: 'D', texto: 'empréstimo compulsório.' },
      ],
      gabarito: 'A',
      explicacao:
        'Literalidade do art. 16 do Código Tributário Nacional (CTN): “Imposto é o tributo cuja obrigação tem por fato gerador uma situação independente de qualquer atividade estatal específica, relativa ao contribuinte” — trata-se de tributo não vinculado (alternativa A). Já taxas (poder de polícia ou serviço público específico e divisível) e contribuição de melhoria (valorização decorrente de obra pública) são tributos vinculados.',
    },
    {
      id: 'sim2-252-q31',
      numero: 31,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'A Sociedade Empresária GrowEver aderiu ao Simples Nacional em 2016 e, no mês de agosto de 2022, acabou extrapolando em 15% (quinze por cento) o limite de receita bruta para as Empresas de Pequeno Porte, apenas vendendo para o mercado nacional.\n\nAssinale a opção que indica o que a Sociedade Empresária deverá comunicar à Secretaria da Receita Federal.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'Sua exclusão do Simples Nacional em setembro de 2022 por ter extrapolado o limite de receita bruta em mais de 10%.',
        },
        {
          letra: 'B',
          texto:
            'Sua exclusão do Simples Nacional em janeiro de 2023 por ter extrapolado o limite de receita bruta em menos de 20%.',
        },
        { letra: 'C', texto: 'A extrapolação dos limites e se submeter a novas alíquotas.' },
        { letra: 'D', texto: 'Só ter receitas do mercado nacional, o que impedirá sua exclusão do Simples Nacional.' },
      ],
      gabarito: 'B',
      explicacao:
        'Nos termos da Lei Complementar nº 123/2006 (art. 3º, § 9º-A, art. 30, § 1º, IV, e art. 31, IV): quando a EPP já em atividade (não no ano de início) extrapola o limite anual de receita bruta (R$ 4,8 milhões) em ATÉ 20% (caso da GrowEver: 15%), a exclusão obrigatória produz efeitos a partir de 1º de janeiro do ano-calendário subsequente (janeiro de 2023) (alternativa B). (Apenas quando o excesso ultrapassa 20% é que a exclusão produz efeitos no mês subsequente ao da ocorrência do excesso).',
    },
    {
      id: 'sim2-252-q32',
      numero: 32,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado: 'Assinale a opção que apresenta, corretamente, princípios do serviço público.',
      alternativas: [
        { letra: 'A', texto: 'Seletividade, eficiência e segurança.' },
        { letra: 'B', texto: 'Continuidade, igualdade e modicidade.' },
        { letra: 'C', texto: 'Imutabilidade, generalidade e cortesia.' },
        { letra: 'D', texto: 'Continuidade, imutabilidade e seletividade.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a Lei nº 8.987/1995 (art. 6º, § 1º) e a doutrina do Direito Administrativo, são princípios do serviço público adequado: continuidade, regularidade, eficiência, segurança, atualidade, generalidade/igualdade dos usuários, cortesia e modicidade das tarifas (alternativa B). Seletividade (princípio tributário de IPI/ICMS) e imutabilidade (na verdade, vigora a mutabilidade do regime jurídico) não são princípios do serviço público.',
    },
    {
      id: 'sim2-252-q33',
      numero: 33,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'A média das idades de um grupo de 11 pessoas é igual a 38,4. Se a esse grupo se junta uma pessoa que tem 54 anos de idade, a média das idades desse novo grupo é então igual a',
      alternativas: [
        { letra: 'A', texto: '38,7.' },
        { letra: 'B', texto: '39,1.' },
        { letra: 'C', texto: '39,5.' },
        { letra: 'D', texto: '39,7.' },
      ],
      gabarito: 'D',
      explicacao:
        'Soma das idades das 11 pessoas = 11 × 38,4 = 422,4 anos. Adicionando a 12ª pessoa de 54 anos: Nova soma = 422,4 + 54 = 476,4 anos. Nova média = 476,4 / 12 = 39,7 anos (alternativa D).',
    },
    {
      id: 'sim2-252-q34',
      numero: 34,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Uma pessoa comprou uma geladeira no valor de R$ 5000,00 que será paga em 10 prestações mensais seguidas, sendo a primeira 30 dias após a compra. A pessoa optou pelo financiamento oferecido pela loja, em que as prestações são calculadas pelo SAC (Sistema de Amortizações Constantes) segundo uma taxa de juros de 5% ao mês.\n\nNessas condições, o valor a ser pago pela segunda prestação é',
      alternativas: [
        { letra: 'A', texto: 'R$ 750' },
        { letra: 'B', texto: 'R$ 725' },
        { letra: 'C', texto: 'R$ 700' },
        { letra: 'D', texto: 'R$ 670' },
      ],
      gabarito: 'B',
      explicacao:
        'No SAC, a amortização mensal é constante: A = R$ 5.000 / 10 = R$ 500,00. Na 1ª prestação: J₁ = 5% × 5.000 = R$ 250 → P₁ = R$ 750; Saldo devedor após a 1ª parcela = 5.000 − 500 = R$ 4.500,00. Na 2ª prestação: J₂ = 5% × 4.500 = R$ 225,00 → P₂ = A + J₂ = 500 + 225 = R$ 725,00 (alternativa B).',
    },
    {
      id: 'sim2-252-q35',
      numero: 35,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com a premissa da continuidade operacional, presente na Estrutura Conceitual para Relatório Financeiro, presume-se que a entidade não tem a intenção e nem a necessidade de',
      alternativas: [
        { letra: 'A', texto: 'mudar a área ou o local de atuação.' },
        { letra: 'B', texto: 'entrar em liquidação ou deixar de negociar.' },
        { letra: 'C', texto: 'deixar de publicar seus relatórios contábeis ou econômicos.' },
        { letra: 'D', texto: 'continuar operando por tempo indeterminado ou desconhecido.' },
      ],
      gabarito: 'B',
      explicacao:
        'Literalidade do item 3.9 do CPC 00 (R2) / NBC TG Estrutura Conceitual: as demonstrações contábeis são normalmente elaboradas com base na premissa de que a entidade que reporta está em continuidade operacional e continuará em operação no futuro previsível; assim, presume-se que a entidade não tem a intenção nem a necessidade de entrar em liquidação ou deixar de negociar (alternativa B).',
    },
    {
      id: 'sim2-252-q36',
      numero: 36,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 01/09/2024, uma sociedade empresária concedeu um empréstimo de R$ 10.000 a um empregado. O salário mensal do empregado é de R$ 40.000. Foi acordado que o valor do empréstimo seria integralmente descontado do salário de outubro, pago em novembro.\n\nNo momento da concessão do empréstimo, a sociedade empresária deve reconhecer, em contrapartida à diminuição do caixa',
      alternativas: [
        { letra: 'A', texto: 'despesa a pagar, no passivo.' },
        { letra: 'B', texto: 'despesa antecipada, no ativo.' },
        { letra: 'C', texto: 'empréstimos a funcionários, no ativo.' },
        { letra: 'D', texto: 'empréstimos a funcionários, no passivo.' },
      ],
      gabarito: 'C',
      explicacao:
        'A concessão de empréstimo a empregado gera um direito de crédito (recuperável mediante desconto em folha futura), configurando fato contábil permutativo no Ativo Circulante: D – Empréstimos a Funcionários (AC) R$ 10.000 / C – Caixa (AC) R$ 10.000 (alternativa C).',
    },
    {
      id: 'sim2-252-q37',
      numero: 37,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em 10/11/2024, uma loja vendeu uma joia por R$ 10.000 a um cliente, para recebimento em 30 dias. O cliente não pagou o montante na data acordada e teve que pagar R$ 11.000 em 20/12/2024.\n\nNa apuração do resultado mensal da loja, referente a dezembro, em 31/12/2024, deve-se reconhecer a receita',
      alternativas: [
        { letra: 'A', texto: 'financeira de R$ 1.000.' },
        { letra: 'B', texto: 'de vendas de R$ 1.000.' },
        { letra: 'C', texto: 'financeira de R$ 11.000.' },
        { letra: 'D', texto: 'de vendas de R$ 10.000 e a de juros de R$ 1.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo regime de competência, a Receita de Vendas de R$ 10.000 já foi reconhecida em NOVEMBRO/2024 (data da venda/entrega da joia em 10/11). Em DEZEMBRO/2024, o recebimento dos R$ 10.000 quita a conta Clientes (fato permutativo) e o acréscimo de R$ 1.000 cobrado pelo atraso (juros/encargos moratórios) é reconhecido no resultado de dezembro como Receita Financeira de R$ 1.000 (alternativa A).',
    },
    {
      id: 'sim2-252-q38',
      numero: 38,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Em 01/03/2025, uma livraria não tinha livros de contabilidade em seu estoque. Na data, ela adquiriu 40 exemplares do livro “Contabilidade” por R$ 3.200. Um funcionário foi buscar o livro no fornecedor por transporte de aplicativo, tendo pago R$ 80 pela corrida.\n\nQuando chegou na livraria, os livros foram expostos na vitrine por um vitrinista contratado especificamente para essa função, cujos honorários foram de R$ 200.\n\nEm março, 30 exemplares do livro foram vendidos pelo preço de R$ 120 cada.\n\nAssinale a opção que indica o lucro bruto da livraria com a venda dos livros.',
      alternativas: [
        { letra: 'A', texto: 'R$ 1.140.' },
        { letra: 'B', texto: 'R$ 940.' },
        { letra: 'C', texto: 'R$ 990.' },
        { letra: 'D', texto: 'R$ 1.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo CPC 16 (R1), itens 11 e 16, o transporte pago pelo comprador para buscar os livros no fornecedor (R$ 80) integra o custo do estoque: R$ 3.200 + R$ 80 = R$ 3.280 → custo unitário = R$ 3.280 / 40 = R$ 82/livro. Já os honorários do vitrinista (R$ 200) são despesas de vendas/comercialização (não compõem o custo do estoque nem entram no Lucro Bruto). Receita de Vendas = 30 × R$ 120 = R$ 3.600; CMV = 30 × R$ 82 = R$ 2.460; Lucro Bruto = R$ 3.600 − R$ 2.460 = R$ 1.140 (alternativa A).',
    },
    {
      id: 'sim2-252-q39',
      numero: 39,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Uma entidade oferece um encargo profissional a um contador.\n\nO profissional antes responsável pelo encargo desistiu do mesmo para preservar os interesses da classe. Foi verificado que as condições que ditaram o procedimento permanecem.\n\nDe acordo com a NBC PG 01 – Código de Ética Profissional do Contador, o contador que recebeu a proposta deve',
      alternativas: [
        { letra: 'A', texto: 'abster-se da aceitação.' },
        { letra: 'B', texto: 'denunciar a entidade aos órgãos reguladores.' },
        { letra: 'C', texto: 'aceitar, após informar por escrito ao profissional que antes ocupava o cargo.' },
        { letra: 'D', texto: 'aceitar, após pedir a permissão ao profissional que antes ocupava o cargo.' },
      ],
      gabarito: 'A',
      explicacao:
        'Nos termos da NBC PG 01, item 13(b), o contador deve abster-se da aceitação de encargo profissional em substituição a colega que dele tenha desistido para preservar a dignidade ou os interesses da profissão ou da classe, desde que permaneçam as mesmas condições que ditaram o referido procedimento (alternativa A).',
    },
    {
      id: 'sim2-252-q40',
      numero: 40,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'Avalie se o CÓDIGO DE ÉTICA PROFISSIONAL DO CONTADOR, em seu item 20, prevê as seguintes penalidades:\n\nI. Advertência reservada;\nII. Advertência pública;\nIII. Censura reservada;\nIV. Censura pública.\n\nEstão corretos os itens',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'I, III e IV.' },
        { letra: 'C', texto: 'I, II e III.' },
        { letra: 'D', texto: 'II, III e IV.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o item 20 da NBC PG 01 (Código de Ética Profissional do Contador), as penalidades éticas aplicáveis são exatamente três: (a) Advertência reservada (I); (b) Censura reservada (III); e (c) Censura pública (IV). Não existe a penalidade de “advertência pública” (II incorreta). Portanto, estão corretos os itens I, III e IV (alternativa B).',
    },
    {
      id: 'sim2-252-q41',
      numero: 41,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'De acordo com a NBC PG 01 – Código de Ética Profissional do Contador, a transgressão de preceito da norma constitui infração ética, sancionada, segundo a gravidade, com a aplicação de penalidades.\n\nNa aplicação das sanções éticas há atenuantes e agravantes. Em relação a eles, assinale a afirmativa correta.',
      alternativas: [
        { letra: 'A', texto: 'A aplicação de salvaguardas é um atenuante.' },
        { letra: 'B', texto: 'A prestação de serviços relevantes à Contabilidade é um agravante.' },
        { letra: 'C', texto: 'A existência de punição ética anterior transitada em julgado é um atenuante.' },
        { letra: 'D', texto: 'A ação desenvolvida em defesa de prerrogativa profissional é um agravante.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o item 21 da NBC PG 01, a aplicação de salvaguardas é circunstância ATENUANTE (alternativa A). Prestação de serviços relevantes à Contabilidade (B) e ação desenvolvida em defesa de prerrogativa profissional (D) também são atenuantes (não agravantes); já a existência de punição ética anterior transitada em julgado (C) é agravante (item 22).',
    },
    {
      id: 'sim2-252-q42',
      numero: 42,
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
        'Pelo item 5(r) da NBC PG 01, é VEDADO ao contador emitir opinião ou referência sem estar suficientemente informado e documentado sobre os fatos — não constitui dever (alternativa A). As demais alternativas reproduzem deveres expressos no item 4 da norma.',
    },
    {
      id: 'sim2-252-q43',
      numero: 43,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'De acordo com a NBC PP 01 (R2) – Perícia Contábil, são fatores a serem considerados no planejamento da perícia e formação da proposta de honorários os seguintes fatores:\n\nI. Os recursos tecnológicos, a extensão e profundidade dos exames e testes periciais;\nII. As peculiaridades regionais, os requisitos específicos de formação técnica;\nIII. A competência e o renome profissional;\nIV. A proporcionalidade e razoabilidade que cada caso requer.\n\nEstão corretas as alternativas:',
      alternativas: [
        { letra: 'A', texto: 'I e II somente.' },
        { letra: 'B', texto: 'III e IV somente.' },
        { letra: 'C', texto: 'II e III somente.' },
        { letra: 'D', texto: 'I, II, III e IV.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme a NBC PP 01 (R2) — Perito Contábil (seção de Honorários), na elaboração da proposta de honorários e no planejamento da perícia, o perito deve considerar a relevância, o vulto, o risco, a complexidade, a quantidade de horas, o pessoal técnico, o prazo estabelecido, a forma de reajuste, os recursos tecnológicos, a extensão e profundidade dos exames, as peculiaridades regionais, os requisitos específicos de formação técnica, a competência e o renome profissional, bem como a proporcionalidade e razoabilidade de cada caso — todos os itens I, II, III e IV estão corretos (alternativa D).',
    },
    {
      id: 'sim2-252-q44',
      numero: 44,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Com base na NBC TP 01 (R2), qual característica se apresenta como uma exceção à definição de prova técnica simplificada?',
      alternativas: [
        { letra: 'A', texto: 'A exigência de especial conhecimento do perito.' },
        { letra: 'B', texto: 'A necessidade de o perito contábil especificar o escopo de sua responsabilidade.' },
        { letra: 'C', texto: 'A priorização da oralidade e celeridade para pontos de menor complexidade.' },
        { letra: 'D', texto: 'O esclarecimento de um ponto controvertido em um caso.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pela NBC TP 01 (R2) e pelo art. 464, §§ 2º e 3º, do CPC/2015, a prova técnica simplificada consiste apenas na inquirição de especialista pelo juiz sobre ponto controvertido de menor complexidade que exija especial conhecimento científico ou técnico, priorizando a oralidade e a celeridade processual (alternativas A, C e D). A necessidade de o perito contábil especificar formalmente o escopo de sua responsabilidade não compõe a definição de prova técnica simplificada (exceção = alternativa B).',
    },
    {
      id: 'sim2-252-q45',
      numero: 45,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'governanca-compliance',
      enunciado:
        'Em relação à estrutura de compliance de uma empresa, avalie se as seguintes afirmativas estão corretas.\n\nI. Visa à redução de riscos.\nII. Sua adoção melhora a transparência do negócio.\nIII. Preserva os controles éticos e de sustentabilidade corporativa.\n\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I e II, somente.' },
        { letra: 'B', texto: 'I e III, somente.' },
        { letra: 'C', texto: 'II e III, somente.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'D',
      explicacao:
        'Um programa de compliance (conformidade) bem estruturado atua na prevenção e redução de riscos legais, regulatórios e reputacionais (I), fortalece a transparência e a governança perante stakeholders (II) e preserva os controles éticos, de integridade e de sustentabilidade corporativa (III). Todas as três afirmativas estão corretas (alternativa D).',
    },
    {
      id: 'sim2-252-q46',
      numero: 46,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Marina recebeu uma proposta de emprego da Cia W. Ela desejava verificar a variação dos valores provisionados relacionados a causas na justiça de antigos empregados.\n\nMarina pode verificar o fato mediante a análise:',
      alternativas: [
        { letra: 'A', texto: 'vertical e horizontal do Balanço Patrimonial.' },
        { letra: 'B', texto: 'vertical e horizontal da Demonstração dos Fluxos de Caixa.' },
        { letra: 'C', texto: 'vertical e horizontal da Demonstração do Resultado do Exercício.' },
        { letra: 'D', texto: 'horizontal do Balanço Patrimonial e da Demonstração do Resultado do Exercício.' },
      ],
      gabarito: 'D',
      explicacao:
        'Para verificar a VARIAÇÃO (evolução temporal de um exercício para outro) das provisões trabalhistas, utiliza-se a Análise HORIZONTAL — observando tanto o saldo acumulado da conta Provisões Trabalhistas no Passivo (Balanço Patrimonial) quanto a evolução das despesas/reversões de provisões trabalhistas no resultado (DRE) (alternativa D).',
    },
    {
      id: 'sim2-252-q47',
      numero: 47,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Com relação às análises horizontal e vertical, assinale (V) para a afirmativa verdadeira e (F) para a falsa.\n\n( ) A análise horizontal é utilizada para avaliar a relação entre contas, enquanto a vertical avalia a evolução das contas.\n( ) A análise horizontal precisa de demonstrações contábeis de pelo menos dois exercícios para ser realizada, enquanto a vertical apenas de um.\n( ) A análise horizontal pode ser realizada em todas as demonstrações contábeis, enquanto a vertical apenas no balanço patrimonial e na demonstração do resultado.\n\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'V – V – F.' },
        { letra: 'B', texto: 'F – V – V.' },
        { letra: 'C', texto: 'F – F – V.' },
        { letra: 'D', texto: 'F – V – F.' },
      ],
      gabarito: 'D',
      explicacao:
        '(F) Os conceitos foram invertidos: a análise VERTICAL avalia a estrutura/relação percentual entre contas no mesmo período, enquanto a análise HORIZONTAL avalia a evolução temporal das contas. (V) A análise horizontal exige pelo menos dois períodos para comparação, ao passo que a vertical pode ser feita em um único exercício. (F) Tanto a análise horizontal quanto a vertical podem ser aplicadas a diversas demonstrações contábeis (como DVA, DFC, DMPL, além de BP e DRE). Sequência: F – V – F (alternativa D).',
    },
    {
      id: 'sim2-252-q48',
      numero: 48,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Uma empresa apresentava os seguintes prazos médios:\n\nSobre os ciclos da empresa, assinale a afirmativa correta.',
      tabela: {
        titulo: 'Prazos médios da empresa',
        colunas: ['Indicador', 'Dias'],
        linhas: [
          ['Prazo médio de estocagem', '10'],
          ['Prazo médio de recebimento de clientes', '30'],
          ['Prazo médio de pagamento a fornecedores', '50'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'O ciclo financeiro é de 10 dias.' },
        { letra: 'B', texto: 'O ciclo financeiro é de 20 dias.' },
        { letra: 'C', texto: 'O ciclo financeiro é de 70 dias.' },
        { letra: 'D', texto: 'O ciclo operacional é de 10 dias.' },
      ],
      gabarito: 'A',
      explicacao:
        'Ciclo Operacional (CO) = PME + PMR = 10 + 30 = 40 dias (o que já elimina a D). Ciclo Financeiro / de Caixa (CF) = CO − PMP = 40 − 50 = −10 dias — ou seja, a empresa recebe dos clientes 10 dias ANTES de precisar pagar os fornecedores (folga financeira de 10 dias). Como a banca expressou o ciclo financeiro em valor absoluto/módulo, a única alternativa correta é 10 dias (alternativa A).',
    },
    {
      id: 'sim2-252-q49',
      numero: 49,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado: 'Assinale a frase que mostra uma visão positiva do ser humano.',
      alternativas: [
        { letra: 'A', texto: 'Conhecer a fundo, e tal como é, um ser humano, e amá-lo, é impossível.' },
        { letra: 'B', texto: 'Os homens em geral ganham muito por não serem perfeitamente conhecidos.' },
        { letra: 'C', texto: 'Muitos são os prodígios; entretanto, nada é mais prodigioso do que o homem.' },
        { letra: 'D', texto: 'Mas homens são homens e o melhor deles esquece-se às vezes de que é humano.' },
      ],
      gabarito: 'C',
      explicacao:
        'A alternativa C (célebre passagem de Sófocles, em Antígona) enaltece a grandeza humana ao afirmar que “nada é mais prodigioso do que o homem” — visão claramente positiva. As alternativas A, B e D expressam ceticismo ou crítica quanto aos defeitos e falhas do ser humano.',
    },
    {
      id: 'sim2-252-q50',
      numero: 50,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Observe o fragmento a seguir.\n\n“Se somente se permitisse o matrimônio aos que são moralmente capazes de contraí-lo, quase toda a humanidade seria família ilegítima.”\n\nDeduz-se do fragmento acima que',
      alternativas: [
        { letra: 'A', texto: 'para que um homem se case, é exigido que ele seja moralmente incapaz.' },
        { letra: 'B', texto: 'a maioria dos homens que se casam não são moralmente capazes de fazê-lo.' },
        { letra: 'C', texto: 'só se casam os homens moralmente capazes.' },
        { letra: 'D', texto: 'quase toda a humanidade não respeita o casamento.' },
      ],
      gabarito: 'B',
      explicacao:
        'Se a restrição do casamento apenas aos moralmente capazes tornaria “quase toda a humanidade” ilegítima, infere-se logicamente que a grande maioria das pessoas que hoje contraem matrimônio NÃO possui essa capacidade moral (alternativa B).',
    },
  ],
};
