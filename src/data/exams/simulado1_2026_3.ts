import { Exam } from '../../types/study';

/**
 * Simulado 1 — Exame de Suficiência CFC 2026.3 (Contabilidade Facilitada · Padrão FGV).
 * 50 questões objetivas (A–D) extraídas integralmente do caderno oficial do simulado,
 * com gabarito oficial verificado (Simulado_Comentado_Exame_CFC_2026.3 e Slides Rabiscados)
 * e comentários técnicos auditados (incluindo correção de erratas da prova comentada nas Q7 e Q27).
 */
export const EXAM_SIMULADO_1_CFC_2026_3: Exam = {
  id: 'simulado-1-cfc-2026-3',
  titulo: 'Simulado 1 — CFC 2026.3 (Padrão FGV)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2026,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado completo inédito direcionado ao Edital nº 03/2026 (50 questões objetivas A–D no padrão FGV), abrangendo Língua Portuguesa, Matemática Financeira e Probabilidade, Direito Público (Lei nº 14.133/2021) e Tributário (CTN), Ética (NBC PG 01), Contabilidade Geral e NBCs (CPC 00, CPC 01, CPC 03, CPC 04, CPC 09, CPC 15, CPC 16, CPC 23, CPC 24, CPC 25, CPC 27, CPC 28, CPC 31), Custos e CVL, CASP (NBC TSP 03, 07, 09 e Empenho), Auditoria (NBC TA 200, 500, 705), Governança/Compliance e Perícia Contábil (NBC TP 01 R2 e NBC PP 01 R2).',
  pdfProvaUrl: '/assets/aistudio/Caderno_de_Prova___Simulado_1_-_2026.3_bb9b2abb.pdf',
  pdfComentadaUrl: '/assets/aistudio/Simulado_Comentado_Exame_CFC_2026.3_b7279030.pdf',
  questoes: [
    {
      id: 'sim1-263-q1',
      numero: 1,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Observe a tese argumentativa a seguir.\n\n“A legalização das drogas suporia a eliminação da estrutura de marginalidade, do mercado negro, de máfias e da delinquência, que atualmente se ampliaram ao redor do mundo.”\n\nUm contra-argumento válido para essa tese é:',
      alternativas: [
        { letra: 'A', texto: 'nesse caso, o número de viciados poderia ser tratado em hospitais públicos;' },
        { letra: 'B', texto: 'haveria, assim, maior lucratividade por parte dos traficantes;' },
        { letra: 'C', texto: 'desse modo, as drogas poderiam ser encaradas com todo o seu poder maléfico;' },
        { letra: 'D', texto: 'a legalização das drogas aumentaria o número de consumidores;' },
      ],
      gabarito: 'D',
      explicacao:
        'A tese defende um efeito positivo da legalização (eliminação do mercado negro e da delinquência). Um contra-argumento válido precisa apontar uma consequência negativa ou objeção lógica à medida: o aumento do número de consumidores decorrente da facilitação do acesso (alternativa D). As opções A e C reforçam ou dialogam favoravelmente com a tese, e B contradiz a lógica do mercado legalizado.',
    },
    {
      id: 'sim1-263-q2',
      numero: 2,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Observe o pequeno texto a seguir:\n\n“Navegação aérea é o conjunto de técnicas e procedimentos que permitem conduzir uma aeronave de um ponto a outro com segurança e precisão.”\n\nSobre esse fragmento textual, assinale a afirmação correta.',
      alternativas: [
        { letra: 'A', texto: 'Trata-se de uma definição do termo “navegação aérea”.' },
        { letra: 'B', texto: 'Mostra uma explicação sobre a atividade do controlador de voo.' },
        { letra: 'C', texto: 'Apresenta um esclarecimento sobre a finalidade da navegação aérea.' },
        { letra: 'D', texto: 'Indica uma qualidade da navegação aérea que destaca o seu lado científico.' },
      ],
      gabarito: 'A',
      explicacao:
        'A estrutura “X é o conjunto de...” constitui o molde clássico de definição conceitual (termo definido + verbo de ligação “é” + gênero próximo + diferença específica). Logo, o fragmento apresenta uma definição do termo “navegação aérea” (alternativa A).',
    },
    {
      id: 'sim1-263-q3',
      numero: 3,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Uma empresa investiu R$ 5.000,00 na substituição de tecnologia de um equipamento por outro que garante o mesmo serviço, mas com uma economia de R$ 1.000,00 por cada período. O Valor Presente Líquido (VPL), em reais, no terceiro período, considerando uma taxa de juros de 1,0 % a cada período, é aproximadamente,',
      alternativas: [
        { letra: 'A', texto: '-3.000,00.' },
        { letra: 'B', texto: '-2.059,00.' },
        { letra: 'C', texto: '-2.000,00.' },
        { letra: 'D', texto: '-1.988,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Calcula-se o VPL trazendo as três economias de R$ 1.000,00 a valor presente à taxa i = 1% (0,01) por período:\n• Período 1: 1.000 / 1,01 = R$ 990,10\n• Período 2: 1.000 / (1,01)² = 1.000 / 1,0201 = R$ 980,30\n• Período 3: 1.000 / (1,01)³ = 1.000 / 1,030301 = R$ 970,59\nSoma dos fluxos descontados = R$ 2.940,99.\nVPL = 2.940,99 − 5.000,00 = −R$ 2.059,01 ≈ −2.059,00 (alternativa B).',
    },
    {
      id: 'sim1-263-q4',
      numero: 4,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Em uma caixa, há 4 bolas numeradas 1, 2, 3 e 4. Sorteiam-se bolas em sequência e sem reposição, até que a soma dos números das bolas sorteadas seja maior do que 3. A probabilidade de que seja necessário sortear 3 bolas é igual a',
      alternativas: [
        { letra: 'A', texto: '1/12.' },
        { letra: 'B', texto: '1/6.' },
        { letra: 'C', texto: '1/4.' },
        { letra: 'D', texto: '1/3.' },
      ],
      gabarito: 'B',
      explicacao:
        'Para ser necessário sortear exatamente 3 bolas, a soma das duas primeiras bolas retiradas não pode ultrapassar 3 (ou seja, precisa ser ≤ 3). Com bolas {1, 2, 3, 4} sem reposição, os únicos pares ordenados iniciais cuja soma é ≤ 3 são (1, 2) e (2, 1), ambos com soma 3 (a terceira bola inevitavelmente tornará a soma > 3).\nTotal de pares ordenados possíveis nas duas primeiras retiradas = 4 × 3 = 12.\nProbabilidade = 2 / 12 = 1/6 (alternativa B).',
    },
    {
      id: 'sim1-263-q5',
      numero: 5,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Assinale a opção que contém os princípios consagrados na Lei nº 14.133/2021, no que concerne às licitações e contratações públicas.',
      alternativas: [
        { letra: 'A', texto: 'Economicidade, ponderação de interesses e pessoalidade.' },
        { letra: 'B', texto: 'Razoabilidade, improbidade administrativa e vinculação ao edital.' },
        { letra: 'C', texto: 'Proporcionalidade, moralidade e julgamento subjetivo das propostas.' },
        { letra: 'D', texto: 'Competitividade, planejamento e desenvolvimento nacional sustentável.' },
      ],
      gabarito: 'D',
      explicacao:
        'O art. 5º da Lei nº 14.133/2021 (Nova Lei de Licitações e Contratos Administrativos) consagra expressamente, entre outros, os princípios da competitividade, do planejamento e do desenvolvimento nacional sustentável (alternativa D). As demais alternativas inserem antônimos ou termos indevidos: “pessoalidade” (o correto é impessoalidade), “improbidade administrativa” (o correto é probidade) e “julgamento subjetivo” (o correto é julgamento objetivo).',
    },
    {
      id: 'sim1-263-q6',
      numero: 6,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'Leia o fragmento a seguir.\n\nSegundo o Art. 3º do Código Tributário Nacional, _____ é toda prestação pecuniária _____, em moeda ou cujo valor nela se possa exprimir, que _____ sanção de ato ilícito, instituída em _____ e cobrada mediante atividade administrativa plenamente vinculada.\n\nAssinale a opção que completa corretamente as lacunas do fragmento lido.',
      alternativas: [
        { letra: 'A', texto: 'tributo – facultativa – não constitua – lei.' },
        { letra: 'B', texto: 'tributo – compulsória – constitua – lei.' },
        { letra: 'C', texto: 'tributo – compulsória – não constitua – lei.' },
        { letra: 'D', texto: 'tributo – compulsória – não constitua – norma infraconstitucional.' },
      ],
      gabarito: 'C',
      explicacao:
        'Literalidade do art. 3º do CTN (Lei nº 5.172/1966): “Tributo é toda prestação pecuniária compulsória, em moeda ou cujo valor nela se possa exprimir, que não constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa plenamente vinculada” (alternativa C).',
    },
    {
      id: 'sim1-263-q7',
      numero: 7,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Ao elaborar o termo de referência (TR) de uma licitação, a equipe responsável registrou como preços orçados valores expressivamente superiores àqueles efetivamente praticados no mercado. Com base no orçamento apresentado no TR, a licitação foi realizada e seu resultado homologado em favor da empresa Beta Ltda. Considerando unicamente os fatos narrados e as disposições da Lei nº 14.133/21, é correto afirmar que o procedimento realizado resultou em danos ao erário por',
      alternativas: [
        { letra: 'A', texto: 'superfaturamento.' },
        { letra: 'B', texto: 'sobrepreço.' },
        { letra: 'C', texto: 'economicidade.' },
        { letra: 'D', texto: 'erro grosseiro.' },
      ],
      gabarito: 'B',
      explicacao:
        'Nos termos do art. 6º, inciso LV, da Lei nº 14.133/2021, configura-se SOBREPREÇO o preço orçado para licitação ou contratado em valor expressivamente superior aos preços referenciais de mercado. Já o superfaturamento (art. 6º, LVI) pressupõe dano efetivo na execução contratual (medição de quantidades superiores, deficiência na execução, faturamento acima do executado etc.). Como o enunciado restringe os fatos ao orçamento no TR e à homologação do certame (sem execução/medição/pagamento), caracteriza-se sobrepreço (alternativa B — gabarito oficial confirmado também nos slides de correção).',
    },
    {
      id: 'sim1-263-q8',
      numero: 8,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Uma entidade oferece um encargo profissional a um contador. O profissional antes responsável pelo encargo desistiu do mesmo para preservar os interesses da classe. Foi verificado que as condições que ditaram o procedimento permanecem.\n\nDe acordo com a NBC PG 01 – Código de Ética Profissional do Contador, o contador que recebeu a proposta deve',
      alternativas: [
        { letra: 'A', texto: 'abster-se da aceitação.' },
        { letra: 'B', texto: 'denunciar a entidade aos órgãos reguladores.' },
        { letra: 'C', texto: 'aceitar, sem comunicar o profissional que antes ocupava o cargo.' },
        { letra: 'D', texto: 'aceitar, após informar por escrito ao profissional que antes ocupava o cargo.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC PG 01 (item 14), o contador deve abster-se de aceitar encargo profissional em substituição a colega que dele tenha desistido para preservar a dignidade ou os interesses da profissão ou da classe, desde que permaneçam as mesmas condições que ditaram o referido procedimento (alternativa A).',
    },
    {
      id: 'sim1-263-q9',
      numero: 9,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'No exercício de suas atividades profissionais, o profissional da contabilidade deve observar deveres éticos e legais. Considerando o Código de Ética do Contador e as Normas Brasileiras de Contabilidade, avalie se tais deveres incluem\n\nI. zelar pela sua competência exclusiva na orientação técnica dos serviços a seu cargo, abstendo-se de emitir qualquer opinião em trabalho de outro contador, sem que tenha sido contratado para tal.\nII. ser solidário com os movimentos de defesa da dignidade profissional, seja defendendo remuneração condigna, seja zelando por condições de trabalho compatíveis com o exercício ético-profissional da Contabilidade e seu aprimoramento técnico.\nIII. atender à fiscalização do exercício profissional e disponibilizar papéis de trabalho, relatórios e outros documentos solicitados.\nIV. ser inconfidente sobre o que souber em razão do exercício profissional, inclusive no âmbito do serviço público, ressalvados os casos previstos em lei ou quando solicitado por autoridades competentes, entre estas os Conselhos Federal e Regionais de Contabilidade.\n\nSão, de fato, deveres dos profissionais da contabilidade',
      alternativas: [
        { letra: 'A', texto: 'I, II e IV, apenas.' },
        { letra: 'B', texto: 'II, III e IV, apenas.' },
        { letra: 'C', texto: 'I, II, III e IV.' },
        { letra: 'D', texto: 'I, II e III, apenas.' },
      ],
      gabarito: 'D',
      explicacao:
        'De acordo com a NBC PG 01 (item 4 — Deveres do Contador), os itens I, II e III reproduzem fielmente deveres éticos do contador. O item IV é falso porque trocou “guardar sigilo” por “ser inconfidente” (inconfidente significa justamente quem quebra segredo/revela confidências). Portanto, apenas I, II e III são deveres (alternativa D).',
    },
    {
      id: 'sim1-263-q10',
      numero: 10,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'Uma entidade afirma que os seus relatórios financeiros para fins gerais seguem o objetivo divulgado na Estrutura Conceitual para Relatório Financeiro. Isso significa que os relatórios buscam',
      alternativas: [
        {
          letra: 'A',
          texto: 'maximizar o resultado financeiro obtido pela entidade que reporta, em cumprimento às normas contábeis.',
        },
        {
          letra: 'B',
          texto: 'publicar seus dados financeiros com precisão suficiente para que estes não recebam ressalva de auditores independentes.',
        },
        {
          letra: 'C',
          texto: 'representar fonte de informação financeira ao maior número de usuários possível, em relação aos investimentos realizados na entidade que reporta.',
        },
        {
          letra: 'D',
          texto: 'fornecer informações financeiras sobre a entidade que reporta que sejam úteis a seus usuários primários na tomada de decisões referente à oferta de recursos à entidade.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o item 1.2 do CPC 00 (R2) / NBC TG Estrutura Conceitual, o objetivo do relatório financeiro para fins gerais é fornecer informações financeiras sobre a entidade que reporta que sejam úteis a investidores, credores por empréstimos e outros credores, existentes e potenciais (usuários primários), na tomada de decisões referente à oferta de recursos à entidade (alternativa D).',
    },
    {
      id: 'sim1-263-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Um passivo representa uma obrigação da entidade de transferir um recurso econômico. Essa obrigação é resultado de eventos',
      alternativas: [
        { letra: 'A', texto: 'passados.' },
        { letra: 'B', texto: 'presentes.' },
        { letra: 'C', texto: 'futuros.' },
        { letra: 'D', texto: 'passados e presentes.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o item 4.26 do CPC 00 (R2), passivo é uma obrigação presente da entidade de transferir um recurso econômico como resultado de eventos PASSADOS (alternativa A).',
    },
    {
      id: 'sim1-263-q12',
      numero: 12,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'A Cia X tem como único fornecedor a Cia Y. A Cia X e a Cia Y elaboram as suas demonstrações contábeis com base na premissa de continuidade operacional. De acordo com a NBC TG Estrutura Conceitual - Estrutura Conceitual para Relatório Financeiro, com base na continuidade operacional, é possível presumir que as entidades não têm a intenção e nem a necessidade de',
      alternativas: [
        { letra: 'A', texto: 'entrar em liquidação.' },
        { letra: 'B', texto: 'aumentar os seus preços.' },
        { letra: 'C', texto: 'otimizar o número de filiais.' },
        { letra: 'D', texto: 'modificar as suas políticas contábeis.' },
      ],
      gabarito: 'A',
      explicacao:
        'Segundo o item 3.9 do CPC 00 (R2), as demonstrações contábeis são normalmente elaboradas com base na premissa de que a entidade está em continuidade operacional e continuará em operação no futuro previsível; presume-se que ela não tem a intenção nem a necessidade de entrar em liquidação ou deixar de negociar (alternativa A).',
    },
    {
      id: 'sim1-263-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Uma empresa alimentícia realiza as suas entregas interestaduais por meio de um caminhão de carga. Em 10/12/2024, a empresa foi notificada porque o caminhão transportava mais do que o limite local permitido. O prazo para pagamento da multa era de 30 dias e não havia possibilidade de recorrer. Ao realizar a sua Demonstração do Resultado anual, referente a 2024, a empresa decidiu esperar até a finalização do prazo para pagamento da multa para reconhecer a despesa. Ao analisar o fato, um perito constatou que não foi atendida a característica qualitativa da',
      alternativas: [
        { letra: 'A', texto: 'neutralidade.' },
        { letra: 'B', texto: 'tempestividade.' },
        { letra: 'C', texto: 'materialidade.' },
        { letra: 'D', texto: 'compreensibilidade.' },
      ],
      gabarito: 'B',
      explicacao:
        'A multa tornou-se certa e irrecorrível em 10/12/2024, devendo ser reconhecida na DRE de 2024. Postergar o reconhecimento para o vencimento (em 2025) retarda a disponibilização da informação aos tomadores de decisão, violando a característica qualitativa de melhoria da tempestividade (CPC 00 R2, item 2.33 — alternativa B).',
    },
    {
      id: 'sim1-263-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'ppi-cpc28',
      enunciado:
        'Em 01/01/2025, uma sociedade empresária adquiriu um terreno por R$ 400.000,00. Os impostos incidentes para a transferência da propriedade foram de R$ 8.000,00. No momento da compra, a sociedade empresária não havia definido como usaria o terreno, classificando seu uso como indeterminado. Assinale a opção que indica, na data da compra, a apresentação do terreno no Balanço Patrimonial da sociedade empresária.',
      alternativas: [
        { letra: 'A', texto: 'Ativo imobilizado: R$ 400.000,00.' },
        { letra: 'B', texto: 'Ativo imobilizado: R$ 408.000,00.' },
        { letra: 'C', texto: 'Propriedade para investimento: R$ 408.000,00.' },
        { letra: 'D', texto: 'Ativo não circulante mantido para venda: R$ 408.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o CPC 28 (item 8, alínea “b”), terreno mantido para uso futuro atualmente indeterminado presume-se mantido para valorização de capital, sendo classificado como Propriedade para Investimento (PPI). Pelo item 20 e 21 do CPC 28, a PPI é inicialmente mensurada pelo custo, incluindo os custos de transação diretamente atribuíveis (como impostos de transferência — ITBI): R$ 400.000,00 + R$ 8.000,00 = R$ 408.000,00 (alternativa C).',
    },
    {
      id: 'sim1-263-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'valor-justo-cpc31',
      enunciado:
        'Uma sociedade empresária classificou um ativo não circulante como mantido para venda. Em relação à classificação, analise os seguintes fatos:\n\nI. O ativo foi colocado à venda por preço considerado razoável em relação ao seu valor justo corrente.\nII. Era esperado que a venda se qualificasse como concluída em até um ano a partir da data da classificação.\nIII. O nível hierárquico de gestão apropriado estava comprometido com o plano de venda do ativo, e havia iniciado um programa firme para localizar um comprador e concluir o plano.\n\nPara que a venda seja considerada altamente provável, espera-se que sejam atendidos os seguintes critérios:',
      alternativas: [
        { letra: 'A', texto: 'I e II, somente.' },
        { letra: 'B', texto: 'I e III, somente.' },
        { letra: 'C', texto: 'II e III, somente.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o item 8 do CPC 31 (Ativo Não Circulante Mantido para Venda e Operação Descontinuada), para que a venda seja considerada altamente provável, todos os três requisitos devem ser atendidos simultaneamente: gestão comprometida com programa firme para localizar comprador (III), oferta a preço razoável em relação ao valor justo corrente (I) e expectativa de conclusão da venda em até um ano da data de classificação (II). Logo, I, II e III (alternativa D).',
    },
    {
      id: 'sim1-263-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Uma loja de informática vende computadores a empresas. Ela avalia o seu estoque de acordo com o método PEPS. Em 31/10/2025, não havia computadores em estoque. Em novembro, ela realizou as seguintes compras:\n\n• 08/11: Compra de 4 computadores por R$ 3.000 cada.\n• 12/11: Compra de 8 computadores por R$ 3.200 cada.\n• 18/11: Compra de 9 computadores por R$ 3.300 cada.\n• 25/11: Compra de 7 computadores por R$ 3.400 cada.\n\nEm 28 de novembro, a loja vendeu 25 computadores.\n\nAssinale a opção que indica o custo das mercadorias vendidas da loja em novembro.',
      alternativas: [
        { letra: 'A', texto: 'R$ 75.000.' },
        { letra: 'B', texto: 'R$ 80.900.' },
        { letra: 'C', texto: 'R$ 81.340.' },
        { letra: 'D', texto: 'R$ 82.100.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo método PEPS (Primeiro que Entra, Primeiro que Sai), baixam-se os 25 computadores vendidos começando pelos lotes mais antigos:\n• 08/11: 4 × R$ 3.000 = R$ 12.000\n• 12/11: 8 × R$ 3.200 = R$ 25.600 (acumulado: 12 un.)\n• 18/11: 9 × R$ 3.300 = R$ 29.700 (acumulado: 21 un.)\n• 25/11: 4 × R$ 3.400 = R$ 13.600 (acumulado: 25 un., restando 3 un. em estoque)\nCMV = 12.000 + 25.600 + 29.700 + 13.600 = R$ 80.900 (alternativa B).',
    },
    {
      id: 'sim1-263-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Um escritório de perícia contábil prestou serviços a terceiros em 2024, por R$ 300.000. O valor foi recebido, integralmente, em 2025. Ao elaborar a Demonstração dos Fluxos de Caixa anual pelo método direto, em 31/12/2025, o valor',
      alternativas: [
        { letra: 'A', texto: 'foi reconhecido como Atividade Operacional.' },
        { letra: 'B', texto: 'foi reconhecido como Atividade de Investimento.' },
        { letra: 'C', texto: 'foi reconhecido como Atividade de Financiamento.' },
        { letra: 'D', texto: 'não foi reconhecido e nem apresentado.' },
      ],
      gabarito: 'A',
      explicacao:
        'A DFC obedece ao regime de caixa (entradas e saídas efetivas de caixa e equivalentes no período). Como o recebimento de R$ 300.000 referente à atividade-fim (prestação de serviços) ocorreu em 2025, integra o fluxo de caixa das Atividades Operacionais na DFC de 2025 (CPC 03 R2, item 14 — alternativa A).',
    },
    {
      id: 'sim1-263-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Em 01/12/2025, uma sociedade empresária tinha R$ 80.000 em estoque. No mês de dezembro, todo o estoque foi vendido, à vista, por R$ 200.000. Além disso, a sociedade empresária reconheceu despesas administrativas de R$ 40.000 e comerciais de R$ 20.000.\n\nNa Demonstração do Resultado mensal da sociedade empresária, relativa ao mês de dezembro, o lucro bruto foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 60.000.' },
        { letra: 'B', texto: 'R$ 100.000.' },
        { letra: 'C', texto: 'R$ 120.000.' },
        { letra: 'D', texto: 'R$ 200.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Na DRE, o Lucro Bruto corresponde à Receita Líquida de Vendas menos o Custo das Mercadorias Vendidas (CMV), antes da dedução das despesas operacionais (administrativas e comerciais):\nLucro Bruto = R$ 200.000 − R$ 80.000 = R$ 120.000 (alternativa C). As despesas de R$ 60.000 seriam subtraídas posteriormente para chegar ao resultado operacional (R$ 60.000).',
    },
    {
      id: 'sim1-263-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Assinale a opção que indica uma conta de natureza credora, que é incluída no ativo, no Balanço Patrimonial de uma entidade',
      alternativas: [
        { letra: 'A', texto: 'ações em tesouraria.' },
        { letra: 'B', texto: 'despesa de depreciação.' },
        { letra: 'C', texto: 'provisão para contingências.' },
        { letra: 'D', texto: 'ajuste a valor presente de um recebível.' },
      ],
      gabarito: 'D',
      explicacao:
        'Uma conta de natureza credora apresentada no Ativo é uma conta retificadora do Ativo. O Ajuste a Valor Presente (AVP) de um recebível (Clientes) possui natureza credora e reduz o saldo de Contas a Receber no Ativo (alternativa D). Já ações em tesouraria tem natureza devedora (retificadora do PL); despesa de depreciação é conta de resultado (devedora); e provisão para contingências fica no Passivo (credora).',
    },
    {
      id: 'sim1-263-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'eventos-subsequentes',
      enunciado:
        'A emissão das demonstrações contábeis anuais de uma sociedade empresária, referentes a 31/12/2025, foi autorizada pelo Conselho de Administração em 20/01/2026. Essas demonstrações foram divulgadas ao público, por meio de publicação, em 30/01/2026. Em janeiro de 2026, ocorreram eventos que originaram três litígios importantes à sociedade empresária:\n\nI. ocorrência em 10/01\nII. ocorrência em 23/01\nIII. ocorrência em 31/01\n\nDeve-se divulgar como evento subsequente:',
      alternativas: [
        { letra: 'A', texto: 'I, apenas.' },
        { letra: 'B', texto: 'I e II, apenas.' },
        { letra: 'C', texto: 'I e III, apenas.' },
        { letra: 'D', texto: 'II e III, apenas.' },
      ],
      gabarito: 'A',
      explicacao:
        'De acordo com o CPC 24 (item 3), evento subsequente ao período contábil é aquele ocorrido entre o final do período contábil a que se referem as demonstrações (31/12/2025) e a data na qual é AUTORIZADA a emissão dessas demonstrações (20/01/2026) — e não a data de publicação ao público. Assim, somente o litígio ocorrido em 10/01 (item I) enquadra-se como evento subsequente (alternativa A).',
    },
    {
      id: 'sim1-263-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em 01/01/2023, uma entidade adquiriu câmeras de monitoramento para as suas instalações por R$ 10.000. A vida útil das câmeras foi estimada em 5 anos, e não foi considerado valor residual. Além disso, as câmeras eram depreciadas de acordo com o método da linha reta. As câmeras começaram a ser usadas imediatamente. No entanto, em 31/12/2025, a entidade considerou que os custos de manutenção eram maiores do que os benefícios gerados, e decidiu parar de usar as câmeras. Deste modo, foi estimado que, em 31/12/2025, não havia valor em uso, enquanto o seu valor justo líquido de despesas de venda era de R$ 3.500. Após realizado o teste de recuperabilidade das câmeras, a entidade deve',
      alternativas: [
        { letra: 'A', texto: 'manter o ativo pelo seu valor contábil.' },
        { letra: 'B', texto: 'baixar todo o ativo, com contrapartida em passivo.' },
        { letra: 'C', texto: 'baixar todo o ativo, com contrapartida no resultado.' },
        { letra: 'D', texto: 'reconhecer a perda de recuperabilidade, com contrapartida no resultado.' },
      ],
      gabarito: 'D',
      explicacao:
        '1) Depreciação anual = R$ 10.000 / 5 anos = R$ 2.000/ano.\n2) De 01/01/2023 a 31/12/2025 (3 anos completos), a depreciação acumulada = 3 × R$ 2.000 = R$ 6.000.\n3) Valor contábil em 31/12/2025 = R$ 10.000 − R$ 6.000 = R$ 4.000.\n4) Valor recuperável (CPC 01) = maior entre valor em uso (R$ 0) e valor justo líquido de despesas de venda (R$ 3.500) = R$ 3.500.\n5) Como o valor contábil (R$ 4.000) supera o valor recuperável (R$ 3.500), deve-se reconhecer perda por desvalorização (impairment) de R$ 500 com contrapartida no resultado do exercício (alternativa D).',
    },
    {
      id: 'sim1-263-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 10/01/2026, uma entidade adquiriu um imóvel para oferecer os seus serviços, por R$ 80.000, à vista. Os custos de abertura da nova instalação foram de R$ 8.000, enquanto os custos da transferência das atividades para o novo local foram de R$ 12.000. O custo do imóvel, no ativo imobilizado, no momento da aquisição, foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 76.000.' },
        { letra: 'B', texto: 'R$ 80.000.' },
        { letra: 'C', texto: 'R$ 92.000.' },
        { letra: 'D', texto: 'R$ 100.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo CPC 27 (itens 19 e 20), custos de abertura de nova instalação (R$ 8.000) e custos de transferência ou reorganização de operações (R$ 12.000) NÃO compõem o custo de um item do ativo imobilizado, devendo ser reconhecidos diretamente como despesas no resultado. Assim, o imóvel é registrado inicialmente apenas pelo preço de aquisição: R$ 80.000 (alternativa B).',
    },
    {
      id: 'sim1-263-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em novembro de 2025, uma entidade do setor farmacêutico encomendou uma pesquisa para um instituto de pesquisa universitário, visando aprimorar o seu produto. O valor pago foi de R$ 10.000. Em dezembro, a entidade constatou que a pesquisa não traria resultados positivos.\n\nAssinale a opção que indica o tratamento contábil dos gastos realizados.',
      alternativas: [
        { letra: 'A', texto: 'ativo em novembro.' },
        { letra: 'B', texto: 'despesa em novembro.' },
        { letra: 'C', texto: 'despesa em dezembro.' },
        { letra: 'D', texto: 'ativo em novembro e despesa em dezembro.' },
      ],
      gabarito: 'B',
      explicacao:
        'Segundo o CPC 04 (R1) — Ativo Intangível (item 54), nenhum ativo intangível resultante da fase de pesquisa deve ser reconhecido; os gastos com pesquisa devem ser reconhecidos como DESPESA quando incorridos — ou seja, já em novembro de 2025 (alternativa B).',
    },
    {
      id: 'sim1-263-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Uma empresa varejista adquiriu mercadoria à vista para revenda no curto prazo. Os dados relacionados a essa compra são:\n\n• Valor unitário: R$ 200,00;\n• Quantidade adquirida: 1.000 unidades;\n• Imposto de importação: R$ 10,00/unidade (por fora do preço de aquisição);\n• Seguro: R$ 6.000,00;\n• Transporte da mercadoria: R$ 4.000,00;\n• Imposto de circulação de mercadorias (ICMS): R$ 20,00/unidade (embutido no preço de aquisição);\n• Desconto comercial: R$ 15,00/unidade.\n\nConsiderando o ICMS como um tributo não recuperável pela empresa adquirente, e com base exclusivamente nos dados apresentados, o custo total do estoque adquirido é de',
      alternativas: [
        { letra: 'A', texto: 'R$ 205.000,00.' },
        { letra: 'B', texto: 'R$ 210.000,00.' },
        { letra: 'C', texto: 'R$ 220.000,00.' },
        { letra: 'D', texto: 'R$ 235.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo CPC 16 (item 11), o custo de aquisição compreende o preço de compra, impostos de importação e tributos não recuperáveis, transporte, seguro e manuseio, deduzidos os descontos comerciais:\n• Preço bruto (já inclui o ICMS não recuperável, logo não se soma nem se deduz o ICMS): 1.000 × R$ 200 = R$ 200.000,00\n• (+) Imposto de importação (por fora): 1.000 × R$ 10 = R$ 10.000,00\n• (+) Seguro: R$ 6.000,00\n• (+) Transporte: R$ 4.000,00\n• (−) Desconto comercial: 1.000 × R$ 15 = −R$ 15.000,00\nTotal do estoque = 200.000 + 10.000 + 6.000 + 4.000 − 15.000 = R$ 205.000,00 (alternativa A).',
    },
    {
      id: 'sim1-263-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'A Cia Alfa organiza pacotes de viagem empresariais. Os pacotes são vendidos por intermediação da Cia. Beta; no entanto, a Cia. Alfa é integralmente responsável por qualquer ocorrência negativa relacionada às viagens.\n\nEm dezembro de 2025, uma entidade entrou na Justiça contra a Cia. Beta por conta de problemas em um pacote vendido, pedindo R$ 50.000,00. Os advogados da Cia. Beta estimaram que a perda da causa era provável, assim como o valor pedido.\n\nNo mês, a Cia. Beta deve reconhecer ou evidenciar',
      alternativas: [
        { letra: 'A', texto: 'passivo contingente de R$ 25.000,00.' },
        { letra: 'B', texto: 'passivo contingente de R$ 50.000,00.' },
        { letra: 'C', texto: 'provisão para contingência de R$ 25.000,00.' },
        { letra: 'D', texto: 'provisão para contingência de R$ 50.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Segundo o CPC 25 (item 29), quando a entidade é conjunta e solidariamente responsável por uma obrigação, a parte que se espera que seja liquidada por outras partes é tratada como PASSIVO CONTINGENTE. Como a Cia. Alfa é integralmente responsável por qualquer ocorrência negativa relacionada às viagens, a totalidade do valor (R$ 50.000,00) é evidenciada pela Cia. Beta como passivo contingente em notas explicativas, sem reconhecimento de provisão no passivo (alternativa B).',
    },
    {
      id: 'sim1-263-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Em 2024, uma empresa de varejo estimava inadimplência de 2% sobre o saldo de Clientes. Em 2025, buscando aumentar as vendas, a empresa reduziu as suas exigências para concessão de crédito aos clientes. Assim, uma análise criteriosa indicava que a inadimplência seria muito próxima de 5% nesse ano.\n\nNo entanto, uma vez que os administradores da empresa são avaliados de acordo com o resultado operacional, eles escolheram continuar utilizando a estimativa anterior, de 2%.\n\nAo avaliar se a informação contábil pode ser considerada representação fidedigna, é correto concluir que',
      alternativas: [
        { letra: 'A', texto: 'pode ser, uma vez que é comparável.' },
        { letra: 'B', texto: 'pode ser, uma vez que é tempestiva.' },
        { letra: 'C', texto: 'não pode ser, uma vez que não é neutra.' },
        { letra: 'D', texto: 'não pode ser, uma vez que não é verificável.' },
      ],
      gabarito: 'C',
      explicacao:
        'Para ser representação fidedigna (CPC 00 R2, item 2.13), a informação deve ser completa, NEUTRA e isenta de erros. Uma descrição neutra é livre de viés na seleção ou apresentação das informações financeiras. Ao manter artificialmente a PECLD em 2% (quando a evidência técnica aponta 5%) para inflar o resultado operacional que determina sua avaliação, a administração introduz viés intencional, comprometendo a neutralidade (alternativa C).',
    },
    {
      id: 'sim1-263-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'folha-pagamento',
      enunciado:
        'Em uma auditoria interna realizada no âmbito do Plano Anual de Auditorias Internas – PAAINT, o auditor verifica um contrato de gestão entre a Secretaria Municipal de Saúde e uma entidade privada sem fins lucrativos responsável pela administração de um hospital municipal. No exame das folhas de pagamento e dos relatórios contábeis, apura-se que, em determinado mês, a entidade pagou R$ 80.000,00 em remuneração total a seus empregados e obteve receita de R$ 200.000,00 com o contrato.\n\nA legislação aplicável prevê as seguintes alíquotas: INSS patronal 20%, FGTS 8%, PIS 1%, COFINS 3% e CSLL 1%.\n\nO valor total que deveria ter sido recolhido no mês, somando os tributos e encargos, é',
      alternativas: [
        { letra: 'A', texto: 'R$ 27.200,00.' },
        { letra: 'B', texto: 'R$ 28.300,00.' },
        { letra: 'C', texto: 'R$ 28.400,00.' },
        { letra: 'D', texto: 'R$ 28.500,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a memória de cálculo aplicada na questão (validada nos slides de correção do simulado):\n• Encargos sobre a folha de pagamento (R$ 80.000,00):\n  – INSS patronal (20% × 80.000) = R$ 16.000,00\n  – FGTS (8% × 80.000) = R$ 6.400,00\n  – Subtotal folha = R$ 22.400,00\n• Tributos incidentes sobre o resultado/base líquida do contrato (R$ 200.000,00 − R$ 80.000,00 = R$ 120.000,00):\n  – PIS (1% × 120.000) = R$ 1.200,00\n  – COFINS (3% × 120.000) = R$ 3.600,00\n  – CSLL (1% × 120.000) = R$ 1.200,00\n  – Subtotal tributos (5% × 120.000) = R$ 6.000,00\n• Total a recolher = R$ 22.400,00 + R$ 6.000,00 = R$ 28.400,00 (alternativa C).',
    },
    {
      id: 'sim1-263-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em dezembro de 2025, uma loja reconheceu receita de vendas de R$ 900.000. Do valor, 30% foram recebidos à vista. O restante dos clientes comprou com cartão de crédito. O recebimento será feito em três parcelas de igual valor, em janeiro, fevereiro e março de 2026. De acordo com o Regime de Competência, a loja reconheceu a seguinte receita relacionada às vendas',
      alternativas: [
        { letra: 'A', texto: 'zero em março.' },
        { letra: 'B', texto: 'R$ 210.000 em fevereiro.' },
        { letra: 'C', texto: 'R$ 270.000 em dezembro.' },
        { letra: 'D', texto: 'R$ 630.000 em janeiro.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo Regime de Competência, a receita integral de R$ 900.000 pertence ao mês em que ocorreu o fato gerador (dezembro de 2025), independentemente do prazo de recebimento. Os recebimentos em janeiro, fevereiro e março de 2026 representam apenas liquidação de Contas a Receber (fato permutativo), não gerando nova receita. Logo, a receita reconhecida em março de 2026 é zero (alternativa A).',
    },
    {
      id: 'sim1-263-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'No processo de elaboração das Demonstrações Contábeis de 2025, uma entidade verificou a ocorrência dos seguintes eventos:\n\nI. retificações de erros\nII. mudanças de políticas contábeis\nIII. mudanças de estimativas contábeis\n\nOs seguintes eventos terão efeitos que serão apresentados na Demonstração das Mutações do Patrimônio Líquido, quando não atribuídos a fatos subsequentes:',
      alternativas: [
        { letra: 'A', texto: 'I, somente.' },
        { letra: 'B', texto: 'I e II, somente.' },
        { letra: 'C', texto: 'I e III, somente.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o CPC 23 (Políticas Contábeis, Mudança de Estimativa e Retificação de Erro) e o CPC 26 (item 106), a retificação de erro de período anterior (I) e a mudança de política contábil (II) possuem aplicação retrospectiva, ajustando os saldos de abertura do Patrimônio Líquido (Lucros/Prejuízos Acumulados) na DMPL. Já a mudança de estimativa contábil (III) tem aplicação prospectiva, afetando apenas o resultado do período corrente e/ou futuros. Portanto, I e II, somente (alternativa B).',
    },
    {
      id: 'sim1-263-q30',
      numero: 30,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Uma entidade apresentava, em 31/12/2025, as seguintes contas em seu ativo circulante:\n\n• Aplicação financeira de R$ 10.000 com vencimento em dois meses e cláusula de resgate antecipado, mediante um deságio de 10%.\n• Aplicação financeira de R$ 15.000 com prazo de resgate de 180 dias e um risco insignificante de mudança de valor.\n• Contas a receber de clientes de R$ 20.000, com expectativa de recebimento em 30 dias.\n\nAssinale a opção que indica o saldo dos “equivalentes de caixa” da entidade em seu Balanço Patrimonial, em 31/12/2025',
      alternativas: [
        { letra: 'A', texto: 'zero.' },
        { letra: 'B', texto: 'R$ 10.000.' },
        { letra: 'C', texto: 'R$ 20.000.' },
        { letra: 'D', texto: 'R$ 25.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo CPC 03 (R2) (itens 6 e 7), equivalentes de caixa são aplicações financeiras de curto prazo (normalmente vencimento de até 3 meses / 90 dias a contar da contratação), de alta liquidez, prontamente conversíveis em montante conhecido de caixa e sujeitas a risco INSIGNIFICANTE de mudança de valor:\n• Aplicação de R$ 10.000: possui deságio de 10% no resgate antecipado → risco significativo de perda de valor (NÃO é equivalente de caixa).\n• Aplicação de R$ 15.000: prazo de resgate de 180 dias (> 90 dias) → NÃO é equivalente de caixa.\n• Contas a receber de clientes (R$ 20.000): é recebível comercial, não aplicação financeira.\nLogo, o saldo de equivalentes de caixa é zero (alternativa A).',
    },
    {
      id: 'sim1-263-q31',
      numero: 31,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'Uma entidade possui aplicações financeiras no exterior. Em 2025, a entidade reconheceu R$ 20.000 referente à receita de juros e R$ 4.000 referente à variação cambial, com a aplicação.\n\nNa Demonstração do Valor Adicionado anual da entidade, em 31/12/2025, deve-se reconhecer como “Valor Adicionado recebido em Transferência”,',
      alternativas: [
        { letra: 'A', texto: 'zero.' },
        { letra: 'B', texto: 'R$ 4.000.' },
        { letra: 'C', texto: 'R$ 16.000.' },
        { letra: 'D', texto: 'R$ 24.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o CPC 09 (DVA), o grupo “Valor Adicionado Recebido em Transferência” inclui o resultado de equivalência patrimonial, as receitas financeiras (incluindo juros e variações cambiais ativas sobre aplicações financeiras) e outras transferências. Assim: R$ 20.000 + R$ 4.000 = R$ 24.000 (alternativa D).',
    },
    {
      id: 'sim1-263-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'goodwill-cpc15',
      enunciado:
        'Uma empresa comprou, à vista, 100% do capital social de uma outra pelo valor de R$ 100.000,00. O acervo líquido da controlada a valor contábil era representado por ativos de R$ 105.000,00 e passivos de R$ 25.000,00, enquanto o acervo líquido a valor justo era representado por ativos de R$ 100.000,00 e passivos de R$ 25.000,00. A empresa contratou uma perita contábil que, com base na NBC TG 15 – COMBINAÇÃO DE NEGÓCIOS, certificou que essa compra constitui um negócio com a seguinte contabilização:',
      alternativas: [
        { letra: 'A', texto: 'ganho em compra vantajosa de R$ 5.000,00.' },
        { letra: 'B', texto: 'menos-valia de R$ 5.000,00.' },
        { letra: 'C', texto: 'deságio de R$ 25.000,00.' },
        { letra: 'D', texto: 'ágio de R$ 20.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Decompondo o preço pago (R$ 100.000,00) conforme a NBC TG 15 (CPC 15):\n• Patrimônio Líquido contábil = 105.000 − 25.000 = R$ 80.000,00\n• Patrimônio Líquido a valor justo = 100.000 − 25.000 = R$ 75.000,00\n• Mais-valia / Menos-valia = PL a valor justo − PL contábil = 75.000 − 80.000 = −R$ 5.000,00 (menos-valia de R$ 5.000,00)\n• Ágio por expectativa de rentabilidade futura (goodwill) = Valor pago − PL a valor justo = 100.000 − 75.000 = R$ 25.000,00 (por isso a alternativa D está errada ao afirmar ágio de R$ 20.000).\nLogo, correta a alternativa B (menos-valia de R$ 5.000,00).',
    },
    {
      id: 'sim1-263-q33',
      numero: 33,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'Uma entidade de pequeno porte oferecia serviços de consultoria e de auditoria. Por ter um número limitado de empregados, a entidade possuía um cliente para cada tipo de serviço. Em 2025, os seus custos foram os seguintes:\n\n• Aluguel do escritório: R$ 100.000\n• Equipe de auditoria: R$ 240.000\n• Equipe de consultoria: R$ 280.000\n• Empregados administrativos e de suporte: R$ 300.000.\n\nNo ano, os custos que demandavam rateio apresentavam o seguinte total:',
      alternativas: [
        { letra: 'A', texto: 'R$ 100.000.' },
        { letra: 'B', texto: 'R$ 300.000.' },
        { letra: 'C', texto: 'R$ 400.000.' },
        { letra: 'D', texto: 'R$ 520.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Os custos que demandam rateio são os custos INDIRETOS (comuns aos dois serviços). Como há um único cliente para cada serviço, a equipe de auditoria (R$ 240.000) e a equipe de consultoria (R$ 280.000) são custos diretos.\nOs custos comuns (indiretos) são:\n• Aluguel do escritório: R$ 100.000\n• Empregados administrativos e de suporte: R$ 300.000\nTotal que demanda rateio = R$ 100.000 + R$ 300.000 = R$ 400.000 (alternativa C).',
    },
    {
      id: 'sim1-263-q34',
      numero: 34,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Em dezembro de 2025, uma sociedade empresária decidiu começar a fabricar um novo produto a partir de 2026. Com este objetivo, adquiriu, em dezembro, uma máquina, por R$ 50.000 e matéria prima, por R$ 10.000. Além disso, pagou, antecipadamente, R$ 20.000, por um treinamento que será oferecido a seus empregados.\n\nDe acordo com a terminologia de custos, em dezembro, classifica-se como Investimentos o seguinte montante:',
      alternativas: [
        { letra: 'A', texto: 'R$ 50.000.' },
        { letra: 'B', texto: 'R$ 60.000.' },
        { letra: 'C', texto: 'R$ 70.000.' },
        { letra: 'D', texto: 'R$ 80.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na terminologia clássica de custos (Eliseu Martins), Investimento é o gasto ativado em função de sua vida útil ou de benefícios atribuíveis a futuros períodos — caso tanto da máquina adquirida (Ativo Imobilizado: R$ 50.000) quanto da matéria-prima estocada antes da produção de 2026 (Estoques: R$ 10.000). Já o gasto com treinamento (R$ 20.000) não gera ativo produtivo/intangível (trata-se de despesa antecipada, sem caráter de investimento fabril). Assim, Investimentos = 50.000 + 10.000 = R$ 60.000 (alternativa B).',
    },
    {
      id: 'sim1-263-q35',
      numero: 35,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma fábrica produz e vende diferentes tipos de chá industrializados, nas versões normal e sem açúcar. Todos os tipos de chá são produzidos a partir da mesma estrutura.\n\nA fábrica incorre nos seguintes custos mensais: eletricidade: R$ 5.000; depreciação das máquinas: R$ 10.000; matéria-prima: R$ 15.000; seguro do parque fabril: R$ 20.000; aluguel do parque fabril: R$ 30.000.\n\nOs custos mensais indiretos da fábrica são de',
      alternativas: [
        { letra: 'A', texto: 'R$ 40.000.' },
        { letra: 'B', texto: 'R$ 45.000.' },
        { letra: 'C', texto: 'R$ 60.000.' },
        { letra: 'D', texto: 'R$ 65.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Como todos os tipos de chá compartilham a mesma estrutura fabril, apenas a matéria-prima (R$ 15.000) é identificável diretamente a cada produto (custo direto). Todos os demais itens são custos indiretos de fabricação (CIF):\n• Eletricidade (sem medição individualizada): R$ 5.000\n• Depreciação das máquinas: R$ 10.000\n• Seguro do parque fabril: R$ 20.000\n• Aluguel do parque fabril: R$ 30.000\nTotal de custos indiretos = 5.000 + 10.000 + 20.000 + 30.000 = R$ 65.000 (alternativa D).',
    },
    {
      id: 'sim1-263-q36',
      numero: 36,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'A Indústria Nordeste Móveis Ltda., especializada na fabricação de mesas para escritórios, utiliza o método de custeio variável para fins gerenciais. Durante determinado mês, a empresa produziu 20.000 mesas, não possuía estoques iniciais e comercializou 16.000 unidades, ao preço de R$ 120,00 cada. Os gastos do período foram os seguintes:\n\n• Custos variáveis totais de produção: R$ 1.200.000,00.\n• Custos fixos de produção: R$ 240.000,00.\n• Despesas fixas administrativas e comerciais: R$ 120.000,00.\n\nConsiderando exclusivamente as informações apresentadas e desconsiderando os efeitos tributários, o resultado operacional apurado pelo método de custeio variável foi de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 480.000,00.' },
        { letra: 'B', texto: 'R$ 600.000,00.' },
        { letra: 'C', texto: 'R$ 720.000,00.' },
        { letra: 'D', texto: 'R$ 960.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'No custeio variável, apenas os custos variáveis integram o custo do produto (e ficam no estoque das 4.000 unidades não vendidas); todos os custos fixos vão integralmente para o resultado:\n• Custo variável unitário = R$ 1.200.000 / 20.000 un. = R$ 60,00/un.\n• Receita de vendas = 16.000 × R$ 120,00 = R$ 1.920.000,00\n• (−) CPV variável = 16.000 × R$ 60,00 = −R$ 960.000,00\n• (=) Margem de Contribuição Total = R$ 960.000,00\n• (−) Custos fixos de produção = −R$ 240.000,00\n• (−) Despesas fixas = −R$ 120.000,00\n• (=) Resultado Operacional = 960.000 − 240.000 − 120.000 = R$ 600.000,00 (alternativa B).',
    },
    {
      id: 'sim1-263-q37',
      numero: 37,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-mc-fator-limitante',
      enunciado:
        'A empresa Alfa Confecções fabrica e comercializa mochilas escolares. No mês de agosto de 2026, foram produzidas 1.000 unidades e vendidas 800 unidades, ao preço de R$ 180,00 cada. No início do período, não havia estoques de produtos acabados ou em elaboração. Os gastos registrados durante o mês foram:\n\n• Matéria-prima consumida: R$ 45.000,00\n• Mão de obra variável: R$ 30.000,00\n• Custos indiretos variáveis: R$ 15.000,00\n• Custos indiretos fixos: R$ 24.000,00\n• Despesas administrativas fixas: R$ 20.000,00\n• Despesas variáveis com vendas: R$ 8.000,00\n\nCom base no método de custeio variável, o custo unitário de produção e a margem de contribuição total do período são, respectivamente:',
      alternativas: [
        { letra: 'A', texto: 'R$ 90,00 e R$ 64.000,00.' },
        { letra: 'B', texto: 'R$ 114,00 e R$ 44.800,00.' },
        { letra: 'C', texto: 'R$ 90,00 e R$ 72.000,00.' },
        { letra: 'D', texto: 'R$ 134,00 e R$ 64.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        '1) Custo variável unitário de produção:\nCV produção = 45.000 + 30.000 + 15.000 = R$ 90.000,00.\nCVu = R$ 90.000,00 / 1.000 un. produzidas = R$ 90,00/un.\n2) Margem de Contribuição Total (sobre as 800 un. vendidas):\n• Receita = 800 × R$ 180,00 = R$ 144.000,00\n• (−) CPV variável = 800 × R$ 90,00 = −R$ 72.000,00\n• (−) Despesas variáveis com vendas = −R$ 8.000,00\n• (=) Margem de Contribuição Total = 144.000 − 72.000 − 8.000 = R$ 64.000,00.\nLogo, R$ 90,00 e R$ 64.000,00 (alternativa A).',
    },
    {
      id: 'sim1-263-q38',
      numero: 38,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-mc-fator-limitante',
      enunciado:
        'Uma indústria de equipamentos esportivos produziu e vendeu 4.000 unidades de determinado produto durante o segundo trimestre de 2026. Nesse período, a empresa reconheceu receita total de vendas de R$ 600.000,00. O custo variável de produção foi de R$ 70,00 por unidade, e os vendedores receberam comissões equivalentes a 8% do valor das vendas. A indústria também incorreu em custos fixos de fabricação de R$ 100.000,00 e despesas administrativas fixas de R$ 40.000,00. Com base nessas informações, a margem de contribuição unitária do produto foi de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 58,00.' },
        { letra: 'B', texto: 'R$ 60,00.' },
        { letra: 'C', texto: 'R$ 68,00.' },
        { letra: 'D', texto: 'R$ 80,00.' },
      ],
      gabarito: 'C',
      explicacao:
        '• Preço de venda unitário (PVu) = R$ 600.000,00 / 4.000 un. = R$ 150,00\n• Custo variável unitário (CVu) = R$ 70,00\n• Despesa variável unitária (comissão de 8%) = 8% × R$ 150,00 = R$ 12,00\n• Margem de Contribuição Unitária (MCu) = PVu − CVu − DVu = 150,00 − 70,00 − 12,00 = R$ 68,00 (alternativa C).',
    },
    {
      id: 'sim1-263-q39',
      numero: 39,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma empresa comercializa cafeteiras elétricas ao preço unitário de R$ 250,00. O custo variável de aquisição e comercialização de cada cafeteira é de R$ 150,00. Atualmente, o ponto de equilíbrio contábil da empresa corresponde à venda de 600 unidades mensais. Buscando melhorar sua rentabilidade, a administração decidiu elevar o preço de venda para R$ 275,00 por unidade, sem alterar os custos variáveis e os gastos fixos. Considerando as informações apresentadas, o novo ponto de equilíbrio contábil da empresa, em unidades, será de:',
      alternativas: [
        { letra: 'A', texto: '400 unidades.' },
        { letra: 'B', texto: '450 unidades.' },
        { letra: 'C', texto: '500 unidades.' },
        { letra: 'D', texto: '480 unidades.' },
      ],
      gabarito: 'D',
      explicacao:
        '1) Descobrindo os gastos fixos (CDF) na situação atual:\nMCu atual = R$ 250,00 − R$ 150,00 = R$ 100,00.\nComo PEC = CDF / MCu → 600 = CDF / 100 → CDF = R$ 60.000,00.\n2) Calculando o novo PEC com PVu = R$ 275,00:\nNova MCu = R$ 275,00 − R$ 150,00 = R$ 125,00.\nNovo PEC = R$ 60.000,00 / R$ 125,00 = 480 unidades (alternativa D).',
    },
    {
      id: 'sim1-263-q40',
      numero: 40,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma empresa especializada em cursos profissionalizantes oferece treinamentos presenciais e utiliza a relação custo-volume-lucro para avaliar sua sustentabilidade operacional. Mensalmente, a empresa apresenta os seguintes gastos fixos:\n\n• Aluguel das instalações: R$ 9.000,00.\n• Salários e encargos da equipe administrativa: R$ 6.000,00.\n\nOs instrutores recebem R$ 100,00 por hora de treinamento efetivamente ministrada, valor que representa o único gasto variável dos serviços. A empresa cobra R$ 250,00 por hora de treinamento e não possui outras despesas ou custos além dos mencionados. Considerando que cada hora ministrada é integralmente faturada, o número mínimo de horas de treinamento que a empresa precisa prestar mensalmente para atingir seu ponto de equilíbrio contábil é de:',
      alternativas: [
        { letra: 'A', texto: '60 horas.' },
        { letra: 'B', texto: '75 horas.' },
        { letra: 'C', texto: '100 horas.' },
        { letra: 'D', texto: '120 horas.' },
      ],
      gabarito: 'C',
      explicacao:
        '• Custos e Despesas Fixos (CDF) = R$ 9.000,00 + R$ 6.000,00 = R$ 15.000,00\n• Margem de Contribuição por hora (MCu) = R$ 250,00 − R$ 100,00 = R$ 150,00/hora\n• Ponto de Equilíbrio Contábil (PEC) = R$ 15.000,00 / R$ 150,00 = 100 horas (alternativa C).',
    },
    {
      id: 'sim1-263-q41',
      numero: 41,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Uma autarquia federal adquiriu equipamentos de informática destinados às suas atividades administrativas. A operação apresentou os seguintes valores:\n\n• Preço de aquisição dos equipamentos: R$ 96.000,00;\n• Frete e seguro necessários ao transporte: R$ 4.500,00;\n• Instalação e configuração inicial: R$ 7.500,00;\n• Treinamento dos servidores para utilização dos equipamentos: R$ 6.000,00.\n\nConsiderando as disposições aplicáveis à mensuração inicial do ativo imobilizado, o valor que deverá ser reconhecido contabilmente é de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 96.000,00.' },
        { letra: 'B', texto: 'R$ 100.500,00.' },
        { letra: 'C', texto: 'R$ 108.000,00.' },
        { letra: 'D', texto: 'R$ 114.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC TSP 07 (Ativo Imobilizado) e o MCASP, o custo inicial do imobilizado inclui o preço de aquisição e todos os custos diretamente atribuíveis para colocar o ativo no local e em condições de funcionamento (frete, seguro de transporte, instalação e configuração). Gastos com treinamento de pessoal (R$ 6.000,00) são reconhecidos como VPD no resultado.\nValor do imobilizado = 96.000 + 4.500 + 7.500 = R$ 108.000,00 (alternativa C).',
    },
    {
      id: 'sim1-263-q42',
      numero: 42,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Um município responde a uma ação judicial proposta por uma empresa contratada para a prestação de serviços de manutenção predial. A empresa solicita indenização de R$ 480.000,00. Ao analisar o processo, a assessoria jurídica municipal concluiu que a perda é provável e que existe uma obrigação presente decorrente de acontecimentos passados. Embora o valor solicitado seja de R$ 480.000,00, a melhor estimativa do desembolso necessário para liquidar a obrigação é de R$ 310.000,00.\n\nConsiderando as normas de contabilidade aplicadas ao setor público, o município deverá:',
      alternativas: [
        { letra: 'A', texto: 'Reconhecer provisão de R$ 480.000,00, correspondente ao valor integral solicitado judicialmente.' },
        { letra: 'B', texto: 'Reconhecer provisão de R$ 310.000,00, correspondente à melhor estimativa da obrigação.' },
        { letra: 'C', texto: 'Não reconhecer qualquer passivo, pois a decisão judicial ainda não transitou em julgado.' },
        { letra: 'D', texto: 'Reconhecer apenas um passivo contingente de R$ 310.000,00, sem registro no Balanço Patrimonial.' },
      ],
      gabarito: 'B',
      explicacao:
        'Nos termos da NBC TSP 03 (Provisões, Passivos Contingentes e Ativos Contingentes), presentes os três requisitos (obrigação presente de evento passado, saída provável de recursos e estimativa confiável), deve-se reconhecer provisão no Passivo pela MELHOR ESTIMATIVA do desembolso exigido para liquidar a obrigação na data das demonstrações — ou seja, R$ 310.000,00 (alternativa B), não sendo necessário aguardar o trânsito em julgado.',
    },
    {
      id: 'sim1-263-q43',
      numero: 43,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Um hospital público possui um equipamento de diagnóstico por imagem registrado contabilmente por R$ 750.000,00, já considerado o efeito da depreciação acumulada. Após um acidente, o equipamento sofreu danos físicos relevantes. Uma avaliação técnica concluiu que seu valor recuperável passou a ser de R$ 520.000,00. Considerando que o equipamento permanece reconhecido no ativo e que não existem outros ajustes a considerar, a entidade deverá:',
      alternativas: [
        { letra: 'A', texto: 'Reconhecer uma VPA de R$ 230.000,00.' },
        { letra: 'B', texto: 'Reconhecer uma perda por redução ao valor recuperável de R$ 230.000,00.' },
        { letra: 'C', texto: 'Reconhecer uma despesa orçamentária de capital de R$ 750.000,00.' },
        { letra: 'D', texto: 'Registrar depreciação adicional de R$ 520.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'De acordo com a NBC TSP 09 (Redução ao Valor Recuperável de Ativo Não Gerador de Caixa) e o MCASP, quando o valor contábil líquido do ativo (R$ 750.000,00) excede seu valor recuperável (R$ 520.000,00), a entidade deve reduzir o valor contábil ao valor recuperável, reconhecendo uma perda por redução ao valor recuperável (VPD) de R$ 750.000 − R$ 520.000 = R$ 230.000,00 (alternativa B).',
    },
    {
      id: 'sim1-263-q44',
      numero: 44,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'Uma secretaria estadual emitiu empenho no valor de R$ 180.000,00 para aquisição de materiais de expediente. Após a entrega integral dos materiais contratados e a conferência da documentação, verificou-se que a despesa efetivamente devida era de R$ 156.000,00. Não existem outras entregas ou obrigações pendentes relacionadas ao empenho.\n\nDiante dessa situação, o procedimento orçamentário adequado será:',
      alternativas: [
        { letra: 'A', texto: 'Manter integralmente o empenho de R$ 180.000,00, ainda que não exista obrigação pelo valor excedente.' },
        { letra: 'B', texto: 'Anular integralmente o empenho e realizar novo empenho de R$ 156.000,00, obrigatoriamente.' },
        { letra: 'C', texto: 'Realizar empenho complementar de R$ 24.000,00.' },
        { letra: 'D', texto: 'Efetuar a anulação parcial do empenho no valor de R$ 24.000,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o MCASP e a Lei nº 4.320/1964, quando o valor empenhado (R$ 180.000,00) excede o montante efetivamente liquidado/devido (R$ 156.000,00) e não há saldo a entregar, procede-se à anulação PARCIAL do empenho pela diferença (R$ 180.000 − R$ 156.000 = R$ 24.000,00), revertendo esse valor à dotação orçamentária disponível (alternativa D).',
    },
    {
      id: 'sim1-263-q45',
      numero: 45,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Durante a auditoria das demonstrações contábeis da Companhia Horizonte S.A., o auditor independente identificou um saldo de R$ 480.000,00 na conta Clientes, referente a vendas realizadas a prazo. Para obter evidências apropriadas e suficientes sobre a existência e a exatidão desse saldo, o auditor encaminhou solicitações diretamente aos clientes da companhia, pedindo que confirmassem os valores registrados como obrigações perante a entidade auditada.\n\nDe acordo com a NBC TA 500 – Evidência de Auditoria, o procedimento descrito corresponde à:',
      alternativas: [
        { letra: 'A', texto: 'Inspeção, pois consiste na verificação dos documentos contábeis que sustentam as operações registradas.' },
        { letra: 'B', texto: 'Observação, pois envolve o acompanhamento de procedimentos executados por terceiros.' },
        { letra: 'C', texto: 'Confirmação externa, pois envolve a obtenção de resposta diretamente de terceiros sobre informações relevantes para a auditoria.' },
        { letra: 'D', texto: 'Indagação, pois consiste exclusivamente na obtenção de esclarecimentos junto à administração da entidade.' },
      ],
      gabarito: 'C',
      explicacao:
        'Segundo a NBC TA 500 (e NBC TA 505), a confirmação externa (circularização) representa evidência de auditoria obtida pelo auditor como resposta escrita direta de um terceiro (parte que confirma — no caso, os clientes) em papel, meio eletrônico ou outro meio (alternativa C).',
    },
    {
      id: 'sim1-263-q46',
      numero: 46,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'A empresa Alfa Comércio Ltda. apresentou, ao final do exercício de 2025, um saldo de R$ 1.250.000,00 em estoques. Durante o planejamento da auditoria, o auditor independente identificou que a entidade comercializava produtos sujeitos a rápida obsolescência e possuía controles internos deficientes para acompanhar a movimentação dos estoques. Diante dessa situação, o auditor decidiu ampliar os procedimentos substantivos, com o objetivo de reduzir a possibilidade de não detectar distorções relevantes. Considerando a NBC TA 200, assinale a afirmativa correta.',
      alternativas: [
        { letra: 'A', texto: 'O risco inerente corresponde à possibilidade de os procedimentos de auditoria não detectarem uma distorção relevante.' },
        { letra: 'B', texto: 'O risco de controle corresponde à possibilidade de uma distorção relevante não ser prevenida ou detectada e corrigida tempestivamente pelos controles internos da entidade.' },
        { letra: 'C', texto: 'O risco de detecção decorre exclusivamente das características das operações da entidade, independentemente dos procedimentos executados pelo auditor.' },
        { letra: 'D', texto: 'O risco de auditoria pode ser completamente eliminado quando o auditor amplia a quantidade de testes substantivos.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TA 200 (R1), item 13(n), o risco de controle é o risco de que uma distorção que possa ocorrer em uma afirmação sobre classe de transação, saldo contábil ou divulgação, e que possa ser relevante, não seja prevenida, ou detectada e corrigida tempestivamente pelo controle interno da entidade (alternativa B). A descreve o risco de detecção; C descreve o risco inerente; D está errada porque o risco de auditoria nunca pode ser reduzido a zero (limitações inerentes à auditoria).',
    },
    {
      id: 'sim1-263-q47',
      numero: 47,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-opinioes-enfase',
      enunciado:
        'Durante a auditoria das demonstrações contábeis da Companhia Delta S.A., o auditor independente constatou que a administração deixou de reconhecer uma provisão para perdas judiciais no valor de R$ 3.600.000,00. Após a aplicação dos procedimentos de auditoria, o profissional concluiu que a omissão provocou uma distorção relevante nas demonstrações contábeis. Entretanto, considerando a natureza e a extensão dos efeitos identificados, concluiu que a distorção não era generalizada. A administração foi comunicada, mas decidiu não realizar os ajustes necessários.\n\nDe acordo com a NBC TA 705, o auditor deverá emitir:',
      alternativas: [
        { letra: 'A', texto: 'Opinião sem ressalva, pois a administração foi formalmente comunicada sobre a distorção.' },
        { letra: 'B', texto: 'Opinião adversa, pois qualquer distorção relevante exige a rejeição integral das demonstrações contábeis.' },
        { letra: 'C', texto: 'Abstenção de opinião, pois a recusa da administração em corrigir os registros impede automaticamente a obtenção de evidências apropriadas e suficientes.' },
        { letra: 'D', texto: 'Opinião com ressalva, pois a distorção identificada é relevante, mas não generalizada.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela matriz de opinião modificada da NBC TA 705 (item 7), tendo o auditor obtido evidência apropriada e suficiente e concluído que as distorções, individualmente ou em conjunto, são RELEVANTES, mas NÃO GENERALIZADAS nas demonstrações contábeis, deve emitir Opinião com Ressalva (alternativa D). Se fossem relevantes E generalizadas, seria Opinião Adversa.',
    },
    {
      id: 'sim1-263-q48',
      numero: 48,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'governanca-compliance',
      enunciado:
        'No ambiente empresarial, é cada vez mais relevante a criação de regras claras e de consciência sobre a importância do combate às irregularidades e aos desvios de conduta. Uma cultura de integridade é pautada por ética e transparência nos negócios e nas relações de trabalho e se baseia em um conjunto de regras, normas, políticas, processos e ferramentas voltado a prevenir, detectar e corrigir eventuais desvios. Além disso, deve-se incentivar a implantação de boas práticas de governança, programas de compliance, mecanismos de gerenciamento de riscos e controles internos.\n\nEm relação ao tema, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.\n\n( ) A governança corporativa se resume em mitigar prejuízos causados pelos conflitos de interesses entre acionistas e gestores.\n( ) O compliance é o instrumento de comprovação de aderência a normas e requerimentos estabelecidos, tanto o alinhamento a regras internas como o atendimento a normas externas decorrentes de leis e regulamentos.\n( ) Risco de compliance é o risco de sanções legais ou regulatórias, perdas financeiras ou danos reputacionais, medidas administrativas ou criminais aplicadas à empresa, decorrentes da falta de cumprimento de disposições legais, regulamentares, normas, autorregulações, padrões técnicos ou códigos de conduta.\n( ) Assédios, bullying, discriminação, conduta trabalhista ilícita e outros tipos de comportamentos abusivos não causam danos à reputação da empresa, ao clima organizacional e aos colaboradores, nem geram impacto nos resultados.\n\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'V – F – F – F.' },
        { letra: 'B', texto: 'F – V – V – V.' },
        { letra: 'C', texto: 'F – F – V – V.' },
        { letra: 'D', texto: 'F – V – V – F.' },
      ],
      gabarito: 'D',
      explicacao:
        '• 1ª (F): A governança corporativa não “se resume” a conflitos entre acionistas e gestores; abrange também a relação com todas as partes interessadas (stakeholders), sustentabilidade, transparência, equidade e prestação de contas (IBGC).\n• 2ª (V): Define corretamente o conceito de compliance (aderência a normas internas e externas).\n• 3ª (V): Define corretamente o conceito de risco de compliance (sanções legais/regulatórias, perdas financeiras e danos reputacionais).\n• 4ª (F): Comportamentos abusivos (assédios, discriminação, ilícitos trabalhistas) causam severos danos reputacionais, climáticos e financeiros à organização.\nSequência: F – V – V – F (alternativa D).',
    },
    {
      id: 'sim1-263-q49',
      numero: 49,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'O Conselho Federal de Contabilidade (CFC) regulamenta a atuação dos profissionais inscritos em seus quadros. A execução de trabalhos periciais exige o cumprimento rigoroso de diretrizes normativas estruturais vigentes. Os limites de atuação técnica, o escopo e a competência são definidos pelos normativos do CFC. O exercício profissional em diferentes instâncias jurisdicionais demanda o conhecimento dos tipos de perícia. A estrita observância das normas garante a validade material dos laudos e pareceres elaborados.\n\nÀ luz da NBC TP 01 (R2) - PERÍCIA CONTÁBIL, avalie se cada afirmativa a seguir é verdadeira (V) ou falsa (F).\n\n( ) A perícia contábil é de competência exclusiva de contador em situação regular em Conselho Regional de Contabilidade (CRC).\n( ) O laudo pericial contábil e o parecer técnico contábil não se limitam ao objeto da perícia deferida, determinada ou contratada.\n( ) A perícia extrajudicial é exercida no âmbito arbitral, estatal ou voluntário, sendo esta última contratada espontaneamente pelo interessado.\n( ) As premissas normativas aplicam-se à perícia judicial e estatal, dispensando-se o seu cumprimento obrigatório nas perícias arbitrais.\n\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'V – V – V – V.' },
        { letra: 'B', texto: 'F – F – F – F.' },
        { letra: 'C', texto: 'V – F – F – V.' },
        { letra: 'D', texto: 'V – F – V – F.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme a NBC TP 01:\n• 1ª (V): A perícia contábil é prerrogativa exclusiva de contador em situação regular perante o CRC (item 2).\n• 2ª (F): O laudo pericial e o parecer pericial contábil DEVEM limitar-se estritamente ao objeto da perícia deferida, determinada ou contratada.\n• 3ª (V): A perícia extrajudicial divide-se em arbitral, estatal ou voluntária (contratada espontaneamente pelo interessado).\n• 4ª (F): A norma aplica-se obrigatoriamente a todas as modalidades de perícia, inclusive às perícias arbitrais.\nSequência: V – F – V – F (alternativa D).',
    },
    {
      id: 'sim1-263-q50',
      numero: 50,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Um perito contábil foi intimado para a apresentação de sua proposta de honorários em processo judicial que trata de demanda tributária. Considerando o quanto definido na NBC PP 01 (R2) – PERITO CONTÁBIL, assinale a afirmativa correta.',
      alternativas: [
        { letra: 'A', texto: 'Os honorários periciais são arbitrados pelo juiz de acordo com valores cobrados por outros peritos.' },
        { letra: 'B', texto: 'A proposta de honorários é elaborada pelo perito nomeado e deve considerar, entre outros fatores: o tempo, as etapas de trabalho previstas, a relevância, o vulto, os recursos tecnológicos.' },
        { letra: 'C', texto: 'A proposta de honorários periciais é elaborada pelo perito nomeado, mas deve ser acatada pelo assistente técnico.' },
        { letra: 'D', texto: 'O perito contábil não precisa ressalvar que as despesas com viagens, hospedagens, transporte, alimentação e outras despesas não estão inclusas na proposta de honorários.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC PP 01 (Perito Contábil), ao elaborar sua proposta de honorários, o perito nomeado deve considerar fatores como relevância, vulto, risco, complexidade, quantidade de horas/etapas de trabalho previstas, pessoal técnico, prazo, laudos interprofissionais e recursos tecnológicos necessários (alternativa B). Além disso, caso despesas com viagens/hospedagens/transporte não estejam incluídas na proposta, o perito DEVE ressalvar expressamente essa exclusão.',
    },
  ],
};
