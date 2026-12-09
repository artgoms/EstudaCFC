import { Exam } from '../../types/study';

/**
 * Simulado 1 — Exame de Suficiência CFC 2026.2 (Contabilidade Facilitada · Padrão FGV).
 * 50 questões objetivas (A–D) extraídas integralmente do caderno oficial do simulado,
 * com gabarito oficial verificado (Gabarito_Simulado_1_2026.2 e Simulado_CFC_2026.2___Geral),
 * tabelas estruturadas (Q30 e Q32) e comentários técnicos auditados.
 */
export const EXAM_SIMULADO_1_CFC_2026_2: Exam = {
  id: 'simulado-1-cfc-2026-2',
  titulo: 'Simulado 1 — CFC 2026.2 (Padrão FGV)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2026,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado completo atualizado para 2026 (50 questões objetivas A–D no padrão FGV), abrangendo Língua Portuguesa, Matemática Financeira e Probabilidade, Direito Público, Empresarial e Reforma Tributária (LC nº 214/2025 — IBS), Ética (NBC PG 01), Contabilidade Geral e NBCs (CPC 00, CPC 03, CPC 04, CPC 06, CPC 09, CPC 12, CPC 16, CPC 22, CPC 25, CPC 27, CPC 36, CPC 47), Custos (Absorção, Variável e CVL), CASP (PCASP/MCASP/NBC TSP) e Auditoria (NBC TA EC, 230, 240 e 705).',
  pdfProvaUrl: '/assets/aistudio/Caderno_Simulado_1___2026.2_a5458884.pdf',
  pdfGabaritoUrl: '/assets/aistudio/Gabarito_Simulado_1_2026.2_0a23674f.pdf',
  questoes: [
    {
      id: 'sim1-262-q1',
      numero: 1,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Entre as frases abaixo, assinale aquela que mostra uma visão positiva dos conhecimentos gramaticais.',
      alternativas: [
        { letra: 'A', texto: 'Pode-se ser um gênio em gramática e um cretino a escrever.' },
        { letra: 'B', texto: 'Escrever é uma questão de colocar acentos.' },
        { letra: 'C', texto: 'Há muitos literatos que, pretendendo castigar os erros gramaticais, castigam os leitores.' },
        { letra: 'D', texto: 'Considero a gramática como parte da arte de pensar.' },
      ],
      gabarito: 'D',
      explicacao:
        'As opções A, B e C minimizam ou ironizam o papel da gramática (dissociando-a da boa escrita, reduzindo-a a acentuação ou retratando-a como castigo). Apenas a alternativa D valoriza a gramática ao elevá-la à condição de “parte da arte de pensar”.',
    },
    {
      id: 'sim1-262-q2',
      numero: 2,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'A frase abaixo em que o termo adjetivo sublinhado foi adequadamente substituído por um adjetivo de sentido equivalente, é:',
      alternativas: [
        { letra: 'A', texto: '“Uma morte honrosa pode glorificar uma vida [sem nobreza].” (Cícero) / humilde.' },
        { letra: 'B', texto: '“O homem morre tal como nasce: sem cabelo, sem dentes, [sem ilusões].” (Voltaire) / iludido.' },
        { letra: 'C', texto: '“A melhor morte é aquela [que nos satisfaz].” (Henri de Montherlant) / opcional.' },
        {
          letra: 'D',
          texto: '“Mais vale um jovem pobre e sábio do que um rei velho e insensato [que não aceita mais conselho].” (Eclesiastes 4, 13) / insensível.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Em “uma vida sem nobreza”, a locução adjetiva opõe-se a origem/condição nobre ou elevada, equivalendo a uma vida “humilde” (alternativa A). Nas demais: “sem ilusões” equivale a desiludido (e não iludido); “que nos satisfaz” equivale a satisfatória (e não opcional); “que não aceita mais conselho” equivale a teimoso/obstinado (e não insensível).',
    },
    {
      id: 'sim1-262-q3',
      numero: 3,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Juliano contraiu um empréstimo de R$ 12.000,00 a uma taxa de juros de 2% ao mês sobre o saldo devedor. Juliano pretende pagar, daqui a um mês, R$ 4.000,00 de sua dívida e mais R$ 4.000,00 daqui a dois meses, deixando o restante para quitar no terceiro mês.\n\nSe Juliano seguir esse plano, deverá pagar, no terceiro mês, a seguinte quantia (despreze décimos de centavos):',
      alternativas: [
        { letra: 'A', texto: 'R$ 4.298,10.' },
        { letra: 'B', texto: 'R$ 4.302,90.' },
        { letra: 'C', texto: 'R$ 4.408,50.' },
        { letra: 'D', texto: 'R$ 4.493,90.' },
      ],
      gabarito: 'D',
      explicacao:
        'Evolução mensal do saldo devedor a 2% ao mês (juros compostos):\n• Mês 1: 12.000,00 × 1,02 = R$ 12.240,00 → paga R$ 4.000,00 → saldo = R$ 8.240,00\n• Mês 2: 8.240,00 × 1,02 = R$ 8.404,80 → paga R$ 4.000,00 → saldo = R$ 4.404,80\n• Mês 3: 4.404,80 × 1,02 = R$ 4.492,896 → R$ 4.492,90.\nNota de auditoria: há uma diferença tipográfica de R$ 1,00 na alternativa oficial D do caderno (“R$ 4.493,90” em vez de R$ 4.492,90), sendo D o gabarito oficial confirmado.',
    },
    {
      id: 'sim1-262-q4',
      numero: 4,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Em uma caixa há uma determinada quantidade de bolas. Qualquer bola nessa caixa ou é branca ou é preta.\n\nSe uma dessas bolas for retirada ao acaso, a probabilidade de que tal bola seja branca é 2/9.\n\nPortanto, a quantidade de bolas pretas na caixa pode ser',
      alternativas: [
        { letra: 'A', texto: '14.' },
        { letra: 'B', texto: '15.' },
        { letra: 'C', texto: '16.' },
        { letra: 'D', texto: '18.' },
      ],
      gabarito: 'A',
      explicacao:
        'Como todas as bolas são brancas ou pretas e P(branca) = 2/9, tem-se P(preta) = 1 − 2/9 = 7/9.\nLogo, o número de bolas pretas é dado por 7k (um múltiplo inteiro de 7, pois 7 e 9 são primos entre si). Entre as alternativas, o único múltiplo de 7 é 14 (k = 2, correspondendo a 4 brancas, 14 pretas e 18 bolas ao todo — alternativa A).',
    },
    {
      id: 'sim1-262-q5',
      numero: 5,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Caio, candidato à Prefeitura do Município Alfa, afirmou, durante discurso televisivo para sua campanha, que os atos do Poder Público devem ser divulgados e exteriorizados, até mesmo para que possam ser controlados pela sociedade.\n\nNesse cenário, considerando o entendimento doutrinário e jurisprudencial dominante, é correto afirmar que se está diante de uma manifestação do princípio da',
      alternativas: [
        { letra: 'A', texto: 'publicidade, que não tem previsão expressa na Constituição Federal, mas apenas no ordenamento infraconstitucional.' },
        { letra: 'B', texto: 'impessoalidade, que tem previsão expressa na Constituição Federal.' },
        { letra: 'C', texto: 'publicidade, que tem previsão expressa na Constituição Federal.' },
        { letra: 'D', texto: 'legalidade, que tem previsão expressa na Constituição Federal.' },
      ],
      gabarito: 'C',
      explicacao:
        'A divulgação e exteriorização dos atos administrativos para viabilizar a transparência e o controle social concretiza o princípio da PUBLICIDADE, previsto expressamente no art. 37, caput, da Constituição Federal (LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência — alternativa C).',
    },
    {
      id: 'sim1-262-q6',
      numero: 6,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-empresarial',
      enunciado:
        'Durante a evolução do direito empresarial brasileiro, um tipo societário ganhou destaque por oferecer estrutura simples, flexível e adequada tanto a pequenos empreendimentos quanto a organizações de maior porte que buscam reduzir formalidades excessivas. Nesse modelo, o capital social é dividido em quotas, e a responsabilidade dos sócios é restrita à quantia integralizada, o que o torna especialmente atraente para empresários que desejam limitar riscos patrimoniais.\n\nConsiderando essas características, assinale a opção que apresenta corretamente a modalidade societária descrita.',
      alternativas: [
        { letra: 'A', texto: 'Sociedade simples.' },
        { letra: 'B', texto: 'Sociedade limitada.' },
        { letra: 'C', texto: 'Sociedade anônima.' },
        { letra: 'D', texto: 'Sociedade cooperativa.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o art. 1.052 do Código Civil, na Sociedade Limitada (Ltda.) o capital social divide-se em quotas e a responsabilidade de cada sócio é restrita ao valor de suas quotas, respondendo todos solidariamente pela integralização do capital social (alternativa B). Na S.A., o capital divide-se em ações.',
    },
    {
      id: 'sim1-262-q7',
      numero: 7,
      subjectId: 'contabilidade-geral',
      topicId: 'top-novidades-edital-2026-3',
      sectionId: 'edital26-reforma-tributaria',
      enunciado:
        'Uma sociedade empresária paranaense do setor de tecnologia desenvolveu softwares personalizados para clientes no exterior. Os programas são produzidos no Brasil e entregues digitalmente aos clientes internacionais por meio de servidores online.\n\nA sociedade empresária quer saber se, com a futura vigência do Imposto sobre Bens e Serviços (IBS), tais operações estarão sujeitas à incidência do novo tributo.\n\nSobre o tema, com base na Lei Complementar nº 214/2025, assinale a afirmativa correta.',
      alternativas: [
        { letra: 'A', texto: 'As exportações de serviços não estão contempladas pela imunidade ao IBS, que se aplica exclusivamente à exportação de bens tangíveis.' },
        { letra: 'B', texto: 'A exportação do software será tributada pelo IBS, salvo se envolver bens corpóreos embarcados fisicamente para fora do território nacional.' },
        { letra: 'C', texto: 'As exportações de bens e serviços estão imunes ao IBS, conforme previsão expressa da Lei Complementar nº 214/2025.' },
        { letra: 'D', texto: 'A operação descrita será tributada pelo IBS, pois o software entregue digitalmente não se enquadra como exportação de bens.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo princípio do destino consagrado na EC nº 132/2023 (art. 156-A, § 1º, III, da CF) e regulamentado na Lei Complementar nº 214/2025 (art. 8º e arts. 79 e seguintes), as exportações de bens materiais, bens imateriais (inclusive direitos/softwares) e serviços para o exterior são IMUNES ao IBS e à CBS, assegurada a manutenção e o aproveitamento dos créditos das etapas anteriores (alternativa C).',
    },
    {
      id: 'sim1-262-q8',
      numero: 8,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'Na aplicação das sanções éticas, avalie os itens a seguir:\n\nI. A gravidade da infração.\nII. A punição ética anterior transitada em julgado.\nIII. A aplicação de salvaguardas.\nIV. A ação ou omissão que macule publicamente a imagem do contador.\n\nPodem ser considerados agravantes os itens.',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'I, II e III.' },
        { letra: 'C', texto: 'I, II e IV.' },
        { letra: 'D', texto: 'II, III e IV.' },
      ],
      gabarito: 'C',
      explicacao:
        'De acordo com a NBC PG 01 (item 20), são circunstâncias AGRAVANTES na aplicação das sanções éticas: a ação ou omissão que macule publicamente a imagem do contador (IV), a punição ética anterior transitada em julgado (II) e a gravidade da infração (I). Já a aplicação de salvaguardas (item III) é circunstância ATENUANTE (item 21). Portanto, I, II e IV (alternativa C).',
    },
    {
      id: 'sim1-262-q9',
      numero: 9,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Um contador presta serviços ao cliente X há dez anos. O contador costuma expor a sua convicção pessoal sobre os direitos e obrigações das partes interessadas e expressar argumentos relacionados a situações que envolvem o cliente, mas que estão fora do âmbito técnico.\n\nDe acordo com a NBC PG 01 – CÓDIGO DE ÉTICA PROFISSIONAL DO CONTADOR, o posicionamento está',
      alternativas: [
        { letra: 'A', texto: 'correto, uma vez que a convicção pessoal do contador é parte integrante do trabalho.' },
        { letra: 'B', texto: 'incorreto, uma vez que o contador deve expor a sua convicção pessoal apenas após ser indagado pelo cliente.' },
        { letra: 'C', texto: 'incorreto, uma vez que o contador deve manter o seu trabalho no âmbito técnico, limitando-se ao seu alcance.' },
        { letra: 'D', texto: 'correto, uma vez que quando a convicção pessoal do contador não é levada em consideração, o trabalho pode apresentar resultados incompletos.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC PG 01 (item 4, alínea “l”), é dever do contador abster-se de interpretações tendenciosas sobre a matéria que constitui objeto do trabalho, mantendo a independência profissional, bem como (item 5) é vedado expor convicções pessoais sobre direitos e obrigações das partes interessadas fora do âmbito técnico — devendo o profissional manter o seu trabalho estritamente no âmbito técnico, limitando-se ao seu alcance (alternativa C).',
    },
    {
      id: 'sim1-262-q10',
      numero: 10,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com o Pronunciamento Técnico CPC 00 (R2) - Estrutura Conceitual para Relatório Financeiro, muitos investidores, credores por empréstimos e outros credores, existentes e potenciais, são os principais usuários aos quais se destinam relatórios financeiros para fins gerais.\n\nIsso significa que esses usuários',
      alternativas: [
        { letra: 'A', texto: 'têm as mesmas necessidades e desejos de informação.' },
        { letra: 'B', texto: 'podem exigir que a entidade que reporta forneça informações diretamente a eles.' },
        { letra: 'C', texto: 'devem se basear nestes relatórios para muitas das informações financeiras de que necessitam.' },
        { letra: 'D', texto: 'recebem informação sobre o montante que representa o valor da entidade por meio destes relatórios.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o item 1.5 do CPC 00 (R2), muitos investidores, credores por empréstimos e outros credores, existentes e potenciais, NÃO podem exigir que as entidades que reportam forneçam informações diretamente a eles, devendo, portanto, basear-se nos relatórios financeiros para fins gerais para muitas das informações financeiras de que necessitam (alternativa C). Além disso, relatórios para fins gerais não se destinam a apresentar o valor da entidade (item 1.7) e os usuários possuem necessidades diversas.',
    },
    {
      id: 'sim1-262-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Uma entidade do setor público elabora anualmente informações sobre a sua situação patrimonial e o seu desempenho.\n\nEm 2023, ela elaborou as informações de maneira diferenciada, de modo que não foi possível aos usuários identificar semelhanças e diferenças entre as informações de 2023 e de 2022 e nem tomar decisões com base nelas.\n\nAssinale a opção que indica a característica qualitativa que não foi diretamente atendida no período:',
      alternativas: [
        { letra: 'A', texto: 'Materialidade.' },
        { letra: 'B', texto: 'Compreensibilidade.' },
        { letra: 'C', texto: 'Verificabilidade.' },
        { letra: 'D', texto: 'Comparabilidade.' },
      ],
      gabarito: 'D',
      explicacao:
        'Tanto na NBC TSP Estrutura Conceitual quanto no CPC 00 (R2), COMPARABILIDADE é a característica qualitativa que permite aos usuários identificar e compreender semelhanças e diferenças entre itens — seja entre períodos distintos da mesma entidade (2022 vs. 2023) ou entre entidades diferentes (alternativa D).',
    },
    {
      id: 'sim1-262-q12',
      numero: 12,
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
        'De acordo com o Capítulo 4 do CPC 00 (R2):\n• 1ª (V): Ativo é um recurso econômico presente controlado pela entidade como resultado de eventos passados (item 4.3).\n• 2ª (V): Passivo é uma obrigação presente da entidade de transferir um recurso econômico como resultado de eventos passados (item 4.26).\n• 3ª (F): Patrimônio Líquido é a participação residual nos ATIVOS da entidade após a dedução de todos os seus PASSIVOS (item 4.63) — e não receitas menos despesas (que define resultado).\nSequência: V – V – F (alternativa A).',
    },
    {
      id: 'sim1-262-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'Uma entidade afirma que os seus relatórios financeiros para fins gerais seguem o objetivo divulgado na Estrutura Conceitual para Relatório Financeiro.\n\nIsso significa que os relatórios buscam',
      alternativas: [
        { letra: 'A', texto: 'maximizar o resultado financeiro obtido pela entidade que reporta, em cumprimento às normas contábeis.' },
        { letra: 'B', texto: 'publicar seus dados financeiros com precisão suficiente para que estes não recebam ressalva de auditores independentes.' },
        { letra: 'C', texto: 'representar fonte de informação financeira ao maior número de usuários possível, em relação aos investimentos realizados na entidade que reporta.' },
        { letra: 'D', texto: 'fornecer informações financeiras sobre a entidade que reporta que sejam úteis a seus usuários primários na tomada de decisões referente à oferta de recursos à entidade.' },
      ],
      gabarito: 'D',
      explicacao:
        'Literalidade do item 1.2 do CPC 00 (R2): o objetivo do relatório financeiro para fins gerais é fornecer informações financeiras sobre a entidade que reporta que sejam úteis a seus usuários primários (investidores, credores por empréstimos e outros credores, existentes e potenciais) na tomada de decisões referente à oferta de recursos à entidade (alternativa D).',
    },
    {
      id: 'sim1-262-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Dois ou mais segmentos operacionais podem ser agregados em um único segmento operacional se a agregação for compatível com o princípio básico deste Pronunciamento, se os segmentos tiverem características econômicas semelhantes e se forem semelhantes em relação a cada um dos seguintes aspectos:',
      alternativas: [
        { letra: 'A', texto: 'Natureza dos produtos ou serviços e métodos utilizados para distribuí-los.' },
        { letra: 'B', texto: 'Quantidade de produção e valor de receita.' },
        { letra: 'C', texto: 'Usuários de produtos ou serviços e custo de produção.' },
        { letra: 'D', texto: 'Ambiente regulatório e quantidade produzida.' },
      ],
      gabarito: 'A',
      explicacao:
        'Segundo o item 12 do CPC 22 (Informações por Segmento), os cinco critérios de semelhança para agregação de segmentos operacionais são: (a) natureza dos produtos ou serviços; (b) natureza dos processos de produção; (c) tipo ou categoria de clientes; (d) métodos utilizados para distribuir os produtos ou prestar os serviços; e (e) natureza do ambiente regulatório, se aplicável. Apenas a alternativa A traz exclusivamente critérios válidos do item 12.',
    },
    {
      id: 'sim1-262-q15',
      numero: 15,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'Uma empresa de educação online possui 300 colaboradores e um lucro crescente ano após ano desde que foi fundada. A sua sede está em São Paulo e a sua atuação ocorre em todo o território nacional. Considerando que o seu regime fiscal é o lucro real, em relação ao IRPJ (Imposto de Renda sobre a Pessoa Jurídica) é correto afirmar que:',
      alternativas: [
        { letra: 'A', texto: 'Possui uma alíquota fixa mensal.' },
        { letra: 'B', texto: 'Possui uma alíquota fixa e uma variável, a depender da cidade de atuação.' },
        { letra: 'C', texto: 'Possui uma alíquota fixa e uma variável com base no seu lucro apurado.' },
        { letra: 'D', texto: 'Possui apenas uma alíquota variável com base no seu faturamento médio mensal.' },
      ],
      gabarito: 'C',
      explicacao:
        'O IRPJ é tributo federal (não depende do município) e, no Lucro Real, incide à alíquota básica fixa de 15% sobre o lucro real apurado, acrescida do adicional de 10% sobre a parcela do lucro que exceder R$ 20.000,00 multiplicados pelo número de meses do período de apuração (R$ 60.000/trimestre ou R$ 240.000/ano). Assim, possui uma alíquota fixa e uma parcela adicional variável conforme o lucro apurado (alternativa C).',
    },
    {
      id: 'sim1-262-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'A empresa ABC é especializada em construir e reformar navios de grande porte, ficando sediada no estado do Espírito Santo. Os contratos firmados pela empresa preveem que a construção e reforma de plataformas sejam feitas na base do seu cliente, com pagamentos mensais no decorrer do serviço, que pode durar de 12 a 36 meses.\n\nConsiderando as informações apresentadas e os preceitos da NBC TG 47 – RECEITA DE CONTRATO COM CLIENTE, o reconhecimento da receita deve ocorrer:',
      alternativas: [
        { letra: 'A', texto: 'Após aprovação do serviço por parte do cliente.' },
        { letra: 'B', texto: 'Ao longo do tempo, pois o desempenho da entidade cria ou melhora ativo que o cliente controla à medida que é construído.' },
        { letra: 'C', texto: 'No momento da conclusão do serviço, quando riscos e benefícios são transferidos.' },
        { letra: 'D', texto: 'Na assinatura do contrato, momento que surge a obrigação de fazer pela empresa ABC.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o item 35(b) da NBC TG 47 (CPC 47), a entidade transfere o controle de um bem ou serviço AO LONGO DO TEMPO — e, portanto, reconhece a receita ao longo do tempo — quando o desempenho da entidade cria ou melhora um ativo que o cliente controla à medida que esse ativo é criado ou melhorado (como obras e reformas realizadas na base do próprio cliente — alternativa B).',
    },
    {
      id: 'sim1-262-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'arrendamento-cpc06',
      enunciado:
        'A cia BETA arrendou para a cia ALFA um galpão para desenvolvimento logístico pelo prazo de 20 anos.\n\nNo balanço patrimonial da cia ALFA foi reconhecido um passivo de arrendamento. Nessa situação, a mensuração inicial desse passivo no balanço patrimonial se dá pelo:',
      alternativas: [
        { letra: 'A', texto: 'Valor justo.' },
        { letra: 'B', texto: 'Valor de mercado.' },
        { letra: 'C', texto: 'Custo histórico.' },
        { letra: 'D', texto: 'Valor presente descontado.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o item 26 do CPC 06 (R2) — Arrendamentos, na data de início do contrato, o arrendatário deve mensurar o passivo de arrendamento ao VALOR PRESENTE dos pagamentos de arrendamento que não são efetuados nessa data, descontados pela taxa de juros implícita no arrendamento (ou, se não determinável, pela taxa incremental sobre empréstimo — alternativa D).',
    },
    {
      id: 'sim1-262-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Um escritório de contabilidade prestou serviços contábeis para terceiros em 2025 pelo valor de R$ 100.000,00. O valor foi recebido de forma integral pelo escritório em janeiro de 2026.\n\nNa elaboração da Demonstração dos Fluxos de Caixa pelo método direto em 31/12/2025, o valor:',
      alternativas: [
        { letra: 'A', texto: 'Não foi reconhecido nem apresentado.' },
        { letra: 'B', texto: 'Foi apresentado como atividade operacional.' },
        { letra: 'C', texto: 'Foi apresentado como atividade de investimento.' },
        { letra: 'D', texto: 'Foi deduzido no lucro ajustado.' },
      ],
      gabarito: 'A',
      explicacao:
        'A DFC pelo método direto evidencia exclusivamente as entradas e saídas efetivas de caixa e equivalentes de caixa ocorridas dentro do exercício. Como o serviço prestado em 2025 só foi recebido em janeiro de 2026, não houve ingresso de caixa em 2025; logo, o valor não foi reconhecido nem apresentado na DFC de 31/12/2025 (alternativa A).',
    },
    {
      id: 'sim1-262-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Uma empresa de tecnologia que busca novos negócios para o seu portfólio adquiriu, em dezembro de 2025, uma licença para utilização de software, sem vínculo com hardware específico, que será utilizado por 5 anos e apropriado mensalmente de forma linear, com o valor total de R$ 200.000,00.\n\nAssinale como ficaria a classificação desse software no Balanço Patrimonial dessa empresa em 31/12/2025:',
      alternativas: [
        { letra: 'A', texto: 'Ativo circulante no valor de R$ 200.000,00.' },
        { letra: 'B', texto: 'Ativo não circulante realizável a longo prazo no valor de R$ 200.000,00.' },
        { letra: 'C', texto: 'Ativo intangível no valor de R$ 200.000,00.' },
        { letra: 'D', texto: 'Ativo circulante no valor de R$ 40.000,00 e ativo não circulante no valor de R$ 160.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Nos termos do CPC 04 (R1), item 4, um software adquirido que NÃO é parte integrante do respectivo hardware constitui um ATIVO INTANGÍVEL (Ativo Não Circulante – Intangível), reconhecido inicialmente pelo seu custo integral de aquisição de R$ 200.000,00 (alternativa C), não se segregando entre circulante e não circulante.',
    },
    {
      id: 'sim1-262-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'A empresa XTO Comércio adquiriu para revenda um estoque de materiais por R$ 60.000,00 para pagamento em 90 dias. O ICMS da operação é de 12%.\n\nO contador responsável da empresa identificou que o valor real do estoque após a compra no Balanço Patrimonial seria de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 52.800,00.' },
        { letra: 'B', texto: 'R$ 67.200,00.' },
        { letra: 'C', texto: 'R$ 60.000,00.' },
        { letra: 'D', texto: 'Zero.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo CPC 16 (item 11), os tributos recuperáveis (como o ICMS na aquisição de mercadorias para revenda por empresa comercial) devem ser excluídos do custo do estoque e contabilizados em conta de ICMS a Recuperar:\n• Valor da nota: R$ 60.000,00\n• (−) ICMS recuperável (12% × 60.000): −R$ 7.200,00\n• (=) Custo do estoque: R$ 52.800,00 (alternativa A).',
    },
    {
      id: 'sim1-262-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'A empresa XPO Perícias presta serviços de consultoria tributária.\n\nEm dezembro de 2025, ela vendeu um galpão alugado a terceiros por R$ 500.000,00 à vista.\n\nNa Demonstração do Valor Adicionado em 31/12/2025, a venda do ativo foi reconhecida como:',
      alternativas: [
        { letra: 'A', texto: 'Receita.' },
        { letra: 'B', texto: 'Remuneração de capital próprio.' },
        { letra: 'C', texto: 'Remuneração de capital de terceiros.' },
        { letra: 'D', texto: 'Insumos adquiridos de terceiros.' },
      ],
      gabarito: 'A',
      explicacao:
        'De acordo com o CPC 09 (DVA), valores obtidos com operações fora da atividade-fim (como a venda de imobilizado ou propriedade para investimento) integram o grupo 1 – RECEITAS (subitem “Outras receitas” — alternativa A).',
    },
    {
      id: 'sim1-262-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'operacoes-financeiras-duplicatas-pecld',
      enunciado:
        'Em uma perícia contábil para verificação das demonstrações contábeis de uma entidade prestadora de serviços, em 31/12/2025, foi constatado um saldo de ajuste a valor presente de vendas a prazo de R$ 50.000,00.\n\nEsse valor pode ser observado em conta:',
      alternativas: [
        { letra: 'A', texto: 'Receitas financeiras.' },
        { letra: 'B', texto: 'Outras receitas.' },
        { letra: 'C', texto: 'Redutora da receita bruta.' },
        { letra: 'D', texto: 'Integrante do custo das mercadorias vendidas.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o CPC 12 (Ajuste a Valor Presente), no reconhecimento inicial de vendas a prazo relevantes, a parcela correspondente aos juros embutidos (AVP) é contabilizada como conta REDUTORA DA RECEITA BRUTA na DRE (e retificadora de Clientes no Ativo), sendo posteriormente apropriada como receita financeira pro rata temporis pelo transcurso do tempo (alternativa C).',
    },
    {
      id: 'sim1-262-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'A empresa CFC EXPRESS adquiriu um novo imóvel para prestar seus serviços de educação por R$ 100.000,00 à vista. O custo total para abertura da nova instalação foi de R$ 50.000,00 e os custos de transferência das atividades para o novo local foram de R$ 10.000,00.\n\nO custo desse imóvel, no ativo não circulante imobilizado, no momento da compra foi de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 100.000,00.' },
        { letra: 'B', texto: 'R$ 110.000,00.' },
        { letra: 'C', texto: 'R$ 150.000,00.' },
        { letra: 'D', texto: 'R$ 160.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Segundo o CPC 27 (itens 19 e 20), custos de abertura de nova instalação (R$ 50.000,00) e custos de transferência ou reorganização de operações (R$ 10.000,00) NÃO integram o custo do ativo imobilizado, sendo lançados diretamente como despesa no resultado. Portanto, o custo inicial do imóvel é apenas R$ 100.000,00 (alternativa A).',
    },
    {
      id: 'sim1-262-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'O escritório de contabilidade ABC LTDA prestou serviços de consultoria em reforma tributária em junho de 2026 e recebeu à vista o valor de R$ 50.000,00.\n\nEm relação à variação do patrimônio, essa movimentação trouxe variação nos seguintes grupos de contas:',
      alternativas: [
        { letra: 'A', texto: 'Ativo, apenas.' },
        { letra: 'B', texto: 'Ativo e passivo, apenas.' },
        { letra: 'C', texto: 'Passivo, apenas.' },
        { letra: 'D', texto: 'Ativo e patrimônio líquido.' },
      ],
      gabarito: 'D',
      explicacao:
        'Trata-se de fato contábil modificativo aumentativo:\n• D – Caixa / Bancos (Ativo): +R$ 50.000,00\n• C – Receita de Serviços (Resultado → aumenta o Patrimônio Líquido): +R$ 50.000,00.\nPortanto, há variação no Ativo e no Patrimônio Líquido (alternativa D).',
    },
    {
      id: 'sim1-262-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Em 2026 uma empresa do comércio reconheceu em seu patrimônio uma provisão para adequação de saldos no seu passivo.\n\nSobre essa provisão, temos os seguintes fatos:\n\nI. Há uma estimativa confiável do valor;\nII. É possível que exista uma saída de recursos para liquidação dessa obrigação; e\nIII. Espera uma liquidação ainda em 2026 dessa provisão.\n\nEstá correto o disposto em:',
      alternativas: [
        { letra: 'A', texto: 'I, apenas.' },
        { letra: 'B', texto: 'I e II, apenas.' },
        { letra: 'C', texto: 'I e III, apenas.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o CPC 25 (item 14), os três critérios obrigatórios para reconhecimento de uma provisão são: (1) obrigação presente resultante de evento passado; (2) saída PROVÁVEL (e não meramente “possível”) de recursos; e (3) estimativa confiável do valor.\n• Item I: correto (requisito normativo).\n• Item II: incorreto — saída apenas “possível” caracteriza passivo contingente (apenas divulgado em notas), não provisão.\n• Item III: incorreto — a liquidação no mesmo exercício não é condição para reconhecer uma provisão (existem provisões tanto circulantes quanto não circulantes).\nLogo, I, apenas (alternativa A).',
    },
    {
      id: 'sim1-262-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Uma sociedade comercial apresentava a sua Demonstração dos Fluxos de Caixa (DFC) de acordo com o método direto e a partir de 2026 decidiu apresentar sua DFC pelo método indireto.\n\nEm junho de 2026 ela decidiu apresentar as demonstrações de forma comparativa, sendo as anteriores pelo método direto e a atual pelo método indireto.\n\nAo comparar o saldo de caixa gerado pelas três atividades na Demonstração dos Fluxos de Caixa, referente a 31/12/2025, de acordo com o método direto e indireto, pode-se verificar que:',
      alternativas: [
        { letra: 'A', texto: 'Apenas o saldo de caixa gerado pela atividade operacional apresenta mudança.' },
        { letra: 'B', texto: 'Apenas o saldo de caixa gerado pela atividade de financiamento apresenta mudança.' },
        { letra: 'C', texto: 'O saldo de caixa apresentado pelas três atividades apresenta mudança.' },
        { letra: 'D', texto: 'Apenas a forma de apresentação das atividades operacionais que apresentou mudança.' },
      ],
      gabarito: 'D',
      explicacao:
        'Os métodos direto e indireto da DFC (CPC 03 R2) chegam exatamente ao MESMO fluxo de caixa líquido nas três atividades (Operacional, Investimento e Financiamento). A única diferença entre eles reside na forma de apresentação do fluxo de caixa das Atividades Operacionais (recebimentos/pagamentos brutos no método direto vs. conciliação a partir do lucro líquido no método indireto — alternativa D).',
    },
    {
      id: 'sim1-262-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'operacoes-financeiras-duplicatas-pecld',
      enunciado:
        'Em 01/01/2025, uma sociedade empresária investiu R$ 90.000 em uma aplicação financeira de longo prazo. Os juros são reconhecidos mensalmente e adicionados ao principal, para resgate no final do período da aplicação.\n\nAo analisar as movimentações nas demonstrações contábeis, o perito contábil constatou que, mensalmente, em 2025, houve:',
      alternativas: [
        { letra: 'A', texto: 'reconhecimento de receita financeira e aumento no ativo circulante.' },
        { letra: 'B', texto: 'reconhecimento de receita financeira e aumento no ativo realizável a longo prazo.' },
        { letra: 'C', texto: 'reconhecimento de receita financeira e aumento em investimentos.' },
        { letra: 'D', texto: 'reconhecimento de receita operacional e aumento no ativo realizável a longo prazo.' },
      ],
      gabarito: 'B',
      explicacao:
        'Como a aplicação financeira é de longo prazo e os juros apropriados mensalmente (regime de competência) são capitalizados ao principal para resgate apenas no vencimento final:\n• D – Aplicações Financeiras de Longo Prazo (Ativo Não Circulante – Realizável a Longo Prazo)\n• C – Receita Financeira (Resultado).\nLogo, há reconhecimento de receita financeira e aumento no ativo realizável a longo prazo (alternativa B).',
    },
    {
      id: 'sim1-262-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em janeiro de 2023, uma sociedade empresária encomendou de uma editora livros especializados para serem utilizados exclusivamente no treinamento de seus empregados. Em fevereiro, foi pago à editora R$ 500.000, que representa o valor integral da preparação e distribuição dos livros. Os livros foram elaborados durante o mês de março e entregues à sociedade empresária em abril. Em maio, a sociedade empresária ofereceu o treinamento a seus empregados, onde os livros foram adotados.\n\nAssinale a opção que indica o mês em que a receita foi reconhecida pela editora dos livros, de acordo com o Regime de Competência.',
      alternativas: [
        { letra: 'A', texto: 'Janeiro.' },
        { letra: 'B', texto: 'Fevereiro.' },
        { letra: 'C', texto: 'Março.' },
        { letra: 'D', texto: 'Abril.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pelo Regime de Competência e pelo CPC 47 (item 31), a editora reconhece a receita quando satisfaz sua obrigação de desempenho transferindo o controle dos livros ao cliente — o que ocorre na ENTREGA, em abril (alternativa D). O recebimento em fevereiro é registrado como Adiantamento de Clientes (Passivo), e o uso dos livros em maio diz respeito apenas à cliente (despesa de treinamento).',
    },
    {
      id: 'sim1-262-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 01/01/2025, uma sociedade empresária pagou, antecipadamente, o seguro de dois anos de seus veículos. O valor pago foi de R$ 36.000 e o seguro é apropriado mensalmente de modo linear.\n\nNo momento do pagamento, o Balanço Patrimonial da sociedade empresária variou do seguinte modo:',
      alternativas: [
        { letra: 'A', texto: 'o ativo circulante e o patrimônio líquido diminuíram em R$ 36.000.' },
        { letra: 'B', texto: 'o passivo circulante aumentou e o patrimônio líquido diminuiu em R$ 18.000.' },
        { letra: 'C', texto: 'o ativo circulante diminuiu e o realizável a longo prazo aumentou em R$ 18.000.' },
        { letra: 'D', texto: 'o ativo realizável a longo prazo e o passivo circulante aumentaram em R$ 36.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'O seguro cobre 24 meses (01/01/2025 a 31/12/2026) ao custo de R$ 1.500/mês:\n• C – Caixa / Bancos (Ativo Circulante): −R$ 36.000\n• D – Seguros a Apropriar – Curto Prazo (Ativo Circulante, 12 meses de 2025): +R$ 18.000\n• D – Seguros a Apropriar – Longo Prazo (Ativo Realizável a Longo Prazo, 12 meses de 2026): +R$ 18.000\nEfeito líquido no momento do pagamento:\n• Ativo Circulante: −36.000 + 18.000 = −R$ 18.000 (diminuiu R$ 18.000)\n• Ativo Realizável a Longo Prazo: +R$ 18.000 (aumentou R$ 18.000).\nPortanto, alternativa C.',
    },
    {
      id: 'sim1-262-q30',
      numero: 30,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Um supermercado apresentava, em 31/12/X0, o seguinte balanço patrimonial:\n\nEm janeiro de X1, aconteceram os seguintes fatos:\n• Compra de computadores para serem utilizados na atividade fim, à vista: R$ 12.000.\n• Compra à vista de estoque para revenda: R$ 30.000.\n• Reconhecimento de despesas gerais com pagamento previsto para fevereiro de X1: R$ 25.000.\n\nAssinale a opção que indica o saldo do ativo circulante da sociedade empresária, em 31/01/X1.',
      tabela: {
        titulo: 'Balanço Patrimonial em 31/12/X0 (R$)',
        colunas: ['ATIVO', 'Valor (R$)', 'PATRIMÔNIO LÍQUIDO', 'Valor (R$)'],
        linhas: [
          ['CAIXA', '100.000', 'CAPITAL SOCIAL', '100.000'],
          ['TOTAL', '100.000', 'TOTAL', '100.000'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$ 58.000.' },
        { letra: 'B', texto: 'R$ 75.000.' },
        { letra: 'C', texto: 'R$ 83.000.' },
        { letra: 'D', texto: 'R$ 88.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Acompanhando o saldo do Ativo Circulante (AC) em janeiro de X1:\n• Saldo inicial (Caixa): R$ 100.000\n• Compra de computadores à vista (R$ 12.000): Caixa −12.000 (AC) e Imobilizado +12.000 (ANC) → impacto no AC: −R$ 12.000\n• Compra de estoques à vista (R$ 30.000): Caixa −30.000 (AC) e Estoques +30.000 (AC) → permutação dentro do próprio AC (impacto líquido = R$ 0)\n• Despesas gerais a pagar em fev/X1 (R$ 25.000): D – Despesa (PL) / C – Contas a Pagar (PC) → não afeta o AC.\nSaldo final do AC em 31/01/X1 = Caixa (58.000) + Estoques (30.000) = R$ 88.000 (alternativa D).',
    },
    {
      id: 'sim1-262-q31',
      numero: 31,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma sociedade empresária apresentava os seguintes saldos em 31/12/X0:\n\n• Disponibilidades: R$ 10.000;\n• Estoques: R$ 15.000;\n• Contas a receber de clientes: R$ 20.000;\n• Terrenos: R$ 40.000;\n• Empréstimos obtidos: R$ 12.000;\n• Fornecedores: R$ 14.000;\n• Salários a pagar: R$ 7.000.\n\nCom base nos saldos, assinale a opção que indica o patrimônio líquido da sociedade empresária em 31/12/X0.',
      alternativas: [
        { letra: 'A', texto: 'R$ 52.000.' },
        { letra: 'B', texto: 'R$ 76.000.' },
        { letra: 'C', texto: 'R$ 85.000.' },
        { letra: 'D', texto: 'R$ 104.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pela equação fundamental da contabilidade (PL = Ativo − Passivo):\n• Ativos: Disponibilidades (10.000) + Estoques (15.000) + Clientes (20.000) + Terrenos (40.000) = R$ 85.000\n• Passivos: Empréstimos obtidos (12.000) + Fornecedores (14.000) + Salários a pagar (7.000) = R$ 33.000\n• Patrimônio Líquido = R$ 85.000 − R$ 33.000 = R$ 52.000 (alternativa A).',
    },
    {
      id: 'sim1-262-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'As Cias Alfa e Beta apresentavam os seguintes balanços patrimoniais em 31/12/2023:\n\nEm 10/01/2024, a Cia Beta adquiriu terreno que pertencia à Cia Alfa, por R$ 280.000, à vista.\n\nAssinale a opção que indica os valores de mensuração do terreno, em 31/01/2024, no balanço patrimonial individual da Cia Beta e no balanço patrimonial consolidado, respectivamente.',
      tabela: {
        titulo: 'Balanços Patrimoniais em 31/12/2023 (R$)',
        colunas: ['Conta', 'Cia Alfa', 'Cia Beta'],
        linhas: [
          ['Caixa', '650.000', '400.000'],
          ['Terrenos', '250.000', '—'],
          ['Investimentos (Cia Beta)', '400.000', '—'],
          ['Total do Ativo', '1.300.000', '400.000'],
          ['Capital Social', '1.300.000', '400.000'],
          ['Total do PL', '1.300.000', '400.000'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$ 250.000 e R$ 250.000.' },
        { letra: 'B', texto: 'R$ 250.000 e R$ 280.000.' },
        { letra: 'C', texto: 'R$ 280.000 e R$ 250.000.' },
        { letra: 'D', texto: 'R$ 280.000 e R$ 280.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'A Cia Alfa detém 100% da Cia Beta (Investimentos de R$ 400.000 = Capital Social da Beta de R$ 400.000).\n• Balanço individual da Cia Beta: o terreno é registrado pelo seu custo de aquisição pago à Cia Alfa = R$ 280.000.\n• Balanço consolidado (CPC 36, item B86): os ganhos não realizados em transações intragrupo (R$ 280.000 − R$ 250.000 = R$ 30.000) devem ser integralmente eliminados, pois o terreno permanece no grupo econômico sem venda a terceiros. Assim, no consolidado, o terreno permanece pelo custo original de R$ 250.000.\nLogo, R$ 280.000 e R$ 250.000 (alternativa C).',
    },
    {
      id: 'sim1-262-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma empresa adquiriu uma máquina em 01/01/2020 pelo custo total de R$ 240.000,00. No registro inicial da máquina no imobilizado, a empresa estimou a vida útil da máquina em 8 anos, sem valor residual. Na data da aquisição, a empresa iniciou a depreciação pelo método linear.\n\nEm 31/12/2024, a empresa reavaliou a vida útil para 10 anos, aumentando em 2 anos a vida útil inicialmente estimada. Além disso, verificou que o valor residual da máquina passou a ser de R$ 40.000,00.\n\nCom base exclusivamente nos dados acima apresentados, o valor anual da despesa de depreciação a ser contabilizada a partir das alterações ocorridas em 31/12/2024 deve ser de',
      alternativas: [
        { letra: 'A', texto: 'R$ 40.000,00.' },
        { letra: 'B', texto: 'R$ 30.000,00.' },
        { letra: 'C', texto: 'R$ 18.000,00.' },
        { letra: 'D', texto: 'R$ 10.000,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Alteração de vida útil e valor residual é mudança de estimativa contábil (CPC 23 e CPC 27 — aplicação prospectiva):\n1) Depreciação inicial: R$ 240.000 / 8 anos = R$ 30.000/ano.\n2) Período já decorrido (01/01/2020 a 31/12/2024): 5 anos completos (2020, 2021, 2022, 2023 e 2024).\n3) Depreciação acumulada até 31/12/2024: 5 × R$ 30.000 = R$ 150.000.\n4) Valor contábil em 31/12/2024: 240.000 − 150.000 = R$ 90.000.\n5) Vida útil total revista = 10 anos → vida útil remanescente = 10 − 5 = 5 anos.\n6) Nova base depreciável = Valor contábil (90.000) − Novo valor residual (40.000) = R$ 50.000.\n7) Nova depreciação anual = R$ 50.000 / 5 anos = R$ 10.000,00 (alternativa D).',
    },
    {
      id: 'sim1-262-q34',
      numero: 34,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'A empresa Delta S.A. adquiriu uma máquina por R$ 350.000,00 em 01/01/2020. No momento da aquisição, a administração de Delta S.A. estimou a vida útil desse ativo em 10 anos e um valor residual de R$ 50.000,00. A máquina estava disponível para uso em 01/01/2020 e a empresa adotou o método de depreciação linear.\n\nEm 31/12/2023, a empresa procedeu a uma revisão das suas estimativas, conforme previsto na NBC TG 27 (R4) - ATIVO IMOBILIZADO, e constatou as seguintes informações:\n\n• Vida útil remanescente: 9 anos;\n• Valor Residual: R$ 50.000,00.\n\nCom base exclusivamente nas informações apresentadas, o valor da depreciação anual dessa máquina a partir de 01/01/2024 será de',
      alternativas: [
        { letra: 'A', texto: 'R$ 35.000,00.' },
        { letra: 'B', texto: 'R$ 30.000,00.' },
        { letra: 'C', texto: 'R$ 20.000,00.' },
        { letra: 'D', texto: 'R$ 15.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        '1) Depreciação anual inicial = (350.000 − 50.000) / 10 anos = R$ 30.000,00/ano.\n2) Período decorrido de 01/01/2020 a 31/12/2023 = 4 anos (2020, 2021, 2022 e 2023).\n3) Depreciação acumulada = 4 × R$ 30.000 = R$ 120.000,00.\n4) Valor contábil em 31/12/2023 = 350.000 − 120.000 = R$ 230.000,00.\n5) Valor depreciável remanescente = 230.000 − 50.000 (VR) = R$ 180.000,00.\n6) Nova depreciação anual (vida útil remanescente = 9 anos) = 180.000 / 9 = R$ 20.000,00 (alternativa C).',
    },
    {
      id: 'sim1-262-q35',
      numero: 35,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'Uma fábrica produz mensalmente 100 caixas grandes e 200 caixas pequenas. Todas as caixas são produzidas integralmente no mês, de modo que não há estoque de produtos em processo.\n\nO gasto com a matéria-prima utilizada na produção de cada caixa grande é de R$ 20, e o de cada caixa pequena é de R$ 6.\n\nAlém disso, os custos indiretos mensais de fabricação das caixas são de R$ 80.000, rateados de acordo com o gasto com a matéria-prima utilizada.\n\nOs custos indiretos mensais de fabricação da caixa grande, de acordo com o Custeio por Absorção, são de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 26.667.' },
        { letra: 'B', texto: 'R$ 37.500.' },
        { letra: 'C', texto: 'R$ 40.000.' },
        { letra: 'D', texto: 'R$ 50.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Base de rateio (gasto total com matéria-prima):\n• Caixas grandes: 100 un. × R$ 20 = R$ 2.000\n• Caixas pequenas: 200 un. × R$ 6 = R$ 1.200\n• Total de matéria-prima: R$ 3.200\nProporção das caixas grandes = 2.000 / 3.200 = 0,625 (62,5%).\nCIF alocado às caixas grandes = 62,5% × R$ 80.000 = R$ 50.000 (alternativa D).',
    },
    {
      id: 'sim1-262-q36',
      numero: 36,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma fábrica produz e vende relógios. Cada relógio é vendido por R$ 300,00. Um perito estava investigando a fábrica e desejava calcular quantas unidades de relógio ela precisaria vender mensalmente para não apurar prejuízo no mês.\n\nO perito verificou que o custo da matéria-prima consumida na produção de cada relógio era de R$ 100,00, enquanto a mão de obra direta era de R$ 50,00. Além disso, a máquina utilizada para produzir os relógios custou R$ 30.000. Ela é depreciada de acordo com o método dos benefícios gerados e a fábrica estima produzir 5.000 relógios com ela, e não considera valor residual.\n\nAinda, os custos e as despesas fixos mensais da fábrica eram, respectivamente, de R$ 20.000 e R$ 40.000. O perito verificou que era necessário vender o seguinte número de relógios para que a fábrica não reconhecesse prejuízo:',
      alternativas: [
        { letra: 'A', texto: '278 unidades.' },
        { letra: 'B', texto: '300 unidades.' },
        { letra: 'C', texto: '400 unidades.' },
        { letra: 'D', texto: '417 unidades.' },
      ],
      gabarito: 'D',
      explicacao:
        'Como a depreciação utiliza o método das unidades produzidas (benefícios gerados), ela comporta-se como custo VARIÁVEL por unidade:\n• Depreciação variável unitária = R$ 30.000 / 5.000 relógios = R$ 6,00/un.\n• Custo variável unitário (CVu) = R$ 100,00 (MP) + R$ 50,00 (MOD) + R$ 6,00 (depreciação) = R$ 156,00/un.\n• Margem de Contribuição Unitária (MCu) = R$ 300,00 − R$ 156,00 = R$ 144,00/un.\n• Custos e despesas fixos (CDF) = R$ 20.000 + R$ 40.000 = R$ 60.000.\n• Ponto de Equilíbrio Contábil (PEC) = 60.000 / 144 = 416,67 → mínimo de 417 unidades para não apurar prejuízo (alternativa D).',
    },
    {
      id: 'sim1-262-q37',
      numero: 37,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma empresa de consultoria empresarial funciona em sede própria e possui 25 empregados.\n\nAo elaborar seu planejamento mensal, os proprietários estabeleceram que, além de cobrir todos os custos e despesas do período, a empresa deverá alcançar uma remuneração mínima de R$ 50.000,00 sobre o capital investido.\n\nPara determinar a receita mínima necessária à cobertura dos gastos e à obtenção da remuneração pretendida pelos proprietários, a empresa deverá calcular o ponto de equilíbrio:',
      alternativas: [
        { letra: 'A', texto: 'contábil.' },
        { letra: 'B', texto: 'econômico.' },
        { letra: 'C', texto: 'financeiro.' },
        { letra: 'D', texto: 'operacional.' },
      ],
      gabarito: 'B',
      explicacao:
        'O Ponto de Equilíbrio ECONÔMICO (PEE) soma aos custos e despesas fixos o custo de oportunidade (remuneração mínima desejada sobre o capital próprio investido — no caso, R$ 50.000,00): PEE = (CDF + Custo de Oportunidade) / MCu (alternativa B). Já o contábil zera o lucro contábil, e o financeiro exclui gastos não desembolsáveis como depreciação.',
    },
    {
      id: 'sim1-262-q38',
      numero: 38,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma sociedade empresária oferecia treinamentos contábeis. Cada hora de aula tinha preço de R$ 400 e custo variável de R$ 280,00.\n\nEm dezembro de 2024, o ponto de equilíbrio contábil da sociedade empresária era de 75 horas de aula.\nNo mês, os sócios se reuniram e decidiram aumentar o preço da hora de aula para R$ 450,00.\n\nConsiderando que os custos fixos e variáveis não tiveram alteração, assinale a opção que indica o ponto de equilíbrio contábil da sociedade empresária após o aumento.',
      alternativas: [
        { letra: 'A', texto: '47 horas de aula.' },
        { letra: 'B', texto: '53 horas de aula.' },
        { letra: 'C', texto: '67 horas de aula.' },
        { letra: 'D', texto: '125 horas de aula.' },
      ],
      gabarito: 'B',
      explicacao:
        '1) Encontrando os gastos fixos (CDF):\nMCu inicial = R$ 400,00 − R$ 280,00 = R$ 120,00/hora.\nCDF = PEC × MCu = 75 × R$ 120,00 = R$ 9.000,00.\n2) Calculando o novo PEC com preço = R$ 450,00:\nNova MCu = R$ 450,00 − R$ 280,00 = R$ 170,00/hora.\nNovo PEC = R$ 9.000,00 / R$ 170,00 = 52,94 ≈ 53 horas de aula (alternativa B).',
    },
    {
      id: 'sim1-262-q39',
      numero: 39,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'Uma indústria fabrica e comercializa mesas para escritório. Em determinado mês, a empresa produziu 20.000 mesas e não possuía estoques no início do período. Durante o mês, foram vendidas 16.000 unidades pelo preço unitário de R$ 150,00.\n\nOs custos variáveis de produção, formados por matéria-prima, mão de obra direta e outros custos variáveis, totalizaram R$ 1.200.000,00. No mesmo período, os custos fixos de produção alcançaram R$ 300.000,00, enquanto as despesas fixas administrativas e comerciais totalizaram R$ 180.000,00.\n\nConsiderando exclusivamente essas informações, o lucro líquido apurado no período pelo método do custeio variável foi de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 720.000,00.' },
        { letra: 'B', texto: 'R$ 960.000,00.' },
        { letra: 'C', texto: 'R$ 1.140.000,00.' },
        { letra: 'D', texto: 'R$ 1.440.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo método do custeio variável:\n• Custo variável unitário = R$ 1.200.000 / 20.000 un. = R$ 60,00/un.\n• Receita de vendas = 16.000 × R$ 150,00 = R$ 2.400.000,00\n• (−) CPV variável = 16.000 × R$ 60,00 = −R$ 960.000,00\n• (=) Margem de Contribuição Total = R$ 1.440.000,00\n• (−) Custos fixos de produção = −R$ 300.000,00\n• (−) Despesas fixas = −R$ 180.000,00\n• (=) Lucro Líquido = 1.440.000 − 300.000 − 180.000 = R$ 960.000,00 (alternativa B).',
    },
    {
      id: 'sim1-262-q40',
      numero: 40,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'Avalie se a informação produzida pelo método de custeio variável pode ser utilizada para:\n\nI. Tomada de decisão pela contabilidade gerencial.\nII. Evidenciação das demonstrações contábeis pela contabilidade financeira.\nIII. Apuração de impostos pela contabilidade tributária.\n\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, somente.' },
        { letra: 'B', texto: 'I e II, somente.' },
        { letra: 'C', texto: 'I e III, somente.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'A',
      explicacao:
        'O custeio variável fere o regime de competência (confrontação de receitas e custos) ao lançar todos os custos fixos diretamente no resultado, razão pela qual NÃO é aceito nem pela contabilidade societária/financeira (CPC 16 exige o Custeio por Absorção) nem pela legislação fiscal/tributária (RIR). Sua utilização restringe-se à contabilidade gerencial e à tomada de decisões de curto prazo (item I, somente — alternativa A).',
    },
    {
      id: 'sim1-262-q41',
      numero: 41,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'Uma entidade do setor público reconheceu receitas de capital de R$ 200.000. A receita pode se referir a',
      alternativas: [
        { letra: 'A', texto: 'operações de crédito.' },
        { letra: 'B', texto: 'contribuições de melhoria.' },
        { letra: 'C', texto: 'prestação de serviços.' },
        { letra: 'D', texto: 'receita industrial.' },
      ],
      gabarito: 'A',
      explicacao:
        'Nos termos do art. 11, § 2º, da Lei nº 4.320/1964 e do MCASP, são Receitas de Capital (mnemônico OPERA): Operações de Crédito, Alienação de Bens, Amortização de Empréstimos, Transferências de Capital e Outras Receitas de Capital (alternativa A). Contribuições de melhoria (tributária), prestação de serviços e receita industrial são Receitas Correntes.',
    },
    {
      id: 'sim1-262-q42',
      numero: 42,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'A Estrutura Conceitual para Elaboração e Divulgação de Informação Contábil de Propósito Geral pelas Entidades do Setor Público estabelece os conceitos que devem ser aplicados no desenvolvimento das demais Normas Brasileiras de Contabilidade Aplicadas ao Setor Público (NBCs TSP) do Conselho Federal de Contabilidade (CFC) destinados às entidades do setor público.\n\nAlém disso, tais conceitos são aplicáveis à elaboração e à divulgação formal dos Relatórios Contábeis de Propósito Geral das Entidades do Setor Público (RCPGs). Considerando a finalidade dos RCPGs, assinale a opção que apresenta corretamente uma informação necessária aos usuários desses relatórios.',
      alternativas: [
        { letra: 'A', texto: 'Avaliar a capacidade da entidade de maximizar o lucro operacional ao longo dos exercícios.' },
        { letra: 'B', texto: 'Verificar se a entidade prestou serviços de forma eficiente e eficaz à sociedade.' },
        { letra: 'C', texto: 'Identificar o potencial de distribuição de dividendos acumulados em exercícios futuros.' },
        { letra: 'D', texto: 'Mensurar o retorno econômico esperado pelos investidores privados que financiam a entidade.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TSP Estrutura Conceitual (Capítulo 2), o principal objetivo da maioria das entidades do setor público é prestar serviços à sociedade, em vez de obter lucros e gerar retorno financeiro a investidores. Assim, os RCPGs fornecem informações úteis para prestação de contas (accountability) e tomada de decisão, permitindo verificar se a entidade prestou serviços à sociedade de forma eficiente e eficaz (alternativa B).',
    },
    {
      id: 'sim1-262-q43',
      numero: 43,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'As características qualitativas da informação incluída nos Relatórios Contábeis de Propósito Geral das Entidades do Setor Público (RCPGs) contribuem para que essa informação seja útil aos usuários.\n\nUma dessas características diz respeito à necessidade de que a informação esteja disponível no momento adequado, de modo que possa ser utilizada efetivamente para fins de prestação de contas, accountability e tomada de decisão. Quando a informação chega tarde demais, sua utilidade é reduzida. Considerando essa característica qualitativa, assinale a opção que a identifica corretamente.',
      alternativas: [
        { letra: 'A', texto: 'Relevância.' },
        { letra: 'B', texto: 'Compreensibilidade.' },
        { letra: 'C', texto: 'Verificabilidade.' },
        { letra: 'D', texto: 'Tempestividade.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o item 3.19 da NBC TSP Estrutura Conceitual, TEMPESTIVIDADE significa ter informação disponível para os usuários antes que ela perca a sua capacidade de ser útil para fins de prestação de contas e responsabilização (accountability) e tomada de decisão (alternativa D).',
    },
    {
      id: 'sim1-262-q44',
      numero: 44,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Em 31/12/2025, uma entidade do setor público apresenta, em seu ativo circulante, no Balanço Patrimonial, bens de almoxarifado.\n\nEstes representam valor considerado material para a entidade e devem ser utilizados no primeiro semestre de 2026. Além disso, são mensurados pelo PEPS. O fato foi considerado incorreto, uma vez que estes bens devem ser',
      alternativas: [
        { letra: 'A', texto: 'reconhecidos como ativo realizável a longo prazo.' },
        { letra: 'B', texto: 'reconhecidos como despesa, na data de aquisição.' },
        { letra: 'C', texto: 'mensurados pelo valor justo na data de aquisição.' },
        { letra: 'D', texto: 'mensurados pelo preço médio ponderado das compras.' },
      ],
      gabarito: 'D',
      explicacao:
        'Nos termos do art. 106, inciso III, da Lei nº 4.320/1964 (e MCASP), os bens de almoxarifado (estoques no setor público) devem ser avaliados pelo PREÇO MÉDIO PONDERADO DAS COMPRAS — e não pelo PEPS (alternativa D).',
    },
    {
      id: 'sim1-262-q45',
      numero: 45,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'O Plano de Contas Aplicado ao Setor Público (PCASP) organiza suas contas de forma hierarquizada. O segundo nível representa o desdobramento da classe. Considerando essa estrutura da classe do PCASP, assinale a opção correta.',
      alternativas: [
        { letra: 'A', texto: 'A classe “Controles Devedores” registra a execução do planejamento aprovado no exercício.' },
        { letra: 'B', texto: 'A classe “Passivo e Patrimônio Líquido” abrange contas referentes a obrigações presentes e à posição residual dos ativos após a dedução dos passivos.' },
        { letra: 'C', texto: 'A classe “Controles da Aprovação do Planejamento e Orçamento” representa fenômenos que alteram diretamente o patrimônio líquido.' },
        { letra: 'D', texto: 'A classe “Ativo” registra informações acerca das receitas arrecadadas e dos ganhos obtidos com a venda de bens e serviços.' },
      ],
      gabarito: 'B',
      explicacao:
        'No PCASP (8 classes, estruturadas em 3 naturezas de informação), a Classe 2 (“Passivo e Patrimônio Líquido”, natureza patrimonial) compreende as obrigações presentes da entidade (passivos) e o valor residual dos ativos depois de deduzidos todos os passivos (patrimônio líquido — alternativa B). As classes 5/6 controlam planejamento e orçamento (sem alterar diretamente o PL), e as classes 7/8 registram controles devedores/credores (atos potenciais, custos, etc.).',
    },
    {
      id: 'sim1-262-q46',
      numero: 46,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Um ente estadual possui um edifício administrativo de 10 andares localizado no centro da cidade, registrado em seu patrimônio no grupo Ativo Imobilizado.\n\nAo final do exercício de 20x3, o valor contábil do ativo era de R$ 3.000.000,00 (custo histórico de R$ 5.000.000,00 e depreciação acumulada de R$ 2.000.000,00). No final desse mesmo ano, o ente procedeu à reavaliação dos seus imóveis de uso administrativo.\n\nO laudo técnico determinou que o valor justo do prédio é de R$ 4.600.000,00. Considerando as disposições do Manual de Contabilidade Aplicada ao Setor Público (MCASP) para tratamento de reavaliação de itens classificados no Ativo Imobilizado e o caso hipotético apresentado, é correto afirmar que:',
      alternativas: [
        {
          letra: 'A',
          texto: 'a depreciação acumulada na data da reavaliação deve ser eliminada contra o valor contábil bruto do ativo, atualizando-se o seu valor líquido pelo valor reavaliado;',
        },
        {
          letra: 'B',
          texto: 'o valor do imóvel sofreu um decréscimo de R$ 400.000,00, que deverá ser reconhecido como variação patrimonial diminutiva, no grupo desvalorização e perdas de ativos;',
        },
        {
          letra: 'C',
          texto: 'a diferença entre o valor justo e o valor contábil deve ser reconhecida como ganho na Demonstração das Variações Patrimoniais do exercício, não sendo admitido o uso de conta específica de reserva de reavaliação;',
        },
        {
          letra: 'D',
          texto: 'o ganho por reavaliação deve ser registrado apenas sobre o valor líquido do imóvel, mantendo-se inalterado o custo histórico, pois é vedado reclassificar a depreciação acumulada em casos de reavaliação.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o MCASP (Parte II – Procedimentos Contábeis Patrimoniais, Reavaliação de Imobilizado), o procedimento padrão adotado no setor público elimina a depreciação acumulada (R$ 2.000.000) contra o valor contábil bruto do ativo (R$ 5.000.000 → R$ 3.000.000), atualizando-se então o valor líquido para o novo valor reavaliado (R$ 4.600.000), com o acréscimo de R$ 1.600.000 registrado em Reserva de Reavaliação no Patrimônio Líquido (alternativa A).',
    },
    {
      id: 'sim1-262-q47',
      numero: 47,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Ao comparar o risco do trabalho e a extensão dos procedimentos executados no trabalho de asseguração razoável e no trabalho de asseguração limitada, de acordo com a NBC TA Estrutura Conceitual para Trabalhos de Asseguração, é correto afirmar que',
      alternativas: [
        { letra: 'A', texto: 'no trabalho de asseguração razoável, o risco do trabalho é maior, enquanto a natureza, a época e a extensão dos procedimentos executados são menos extensos.' },
        { letra: 'B', texto: 'no trabalho de asseguração limitada, o risco do trabalho é menor, e a natureza, a época e a extensão dos procedimentos executados são menos extensos.' },
        { letra: 'C', texto: 'no trabalho de asseguração limitada, o risco do trabalho é maior, enquanto a natureza, a época e a extensão dos procedimentos executados são menos extensos.' },
        { letra: 'D', texto: 'o risco do trabalho é igual, no entanto, no trabalho de asseguração razoável, a natureza, a época e a extensão dos procedimentos executados são menos extensos.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC TA Estrutura Conceitual para Trabalhos de Asseguração, no trabalho de ASSEGURAÇÃO LIMITADA, o auditor reduz o risco do trabalho a um nível aceitável nas circunstâncias, mas cujo risco ainda é MAIOR do que em um trabalho de asseguração razoável, justamente porque a natureza, a época e a extensão dos procedimentos executados são MENOS EXTENSOS (alternativa C).',
    },
    {
      id: 'sim1-262-q48',
      numero: 48,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'De acordo com a NBC TA 240 (R1) – Responsabilidade do Auditor em Relação à Fraude, no Contexto da Auditoria de Demonstrações Contábeis, a principal responsabilidade pela prevenção e detecção de fraude em uma entidade é',
      alternativas: [
        { letra: 'A', texto: 'dos auditores.' },
        { letra: 'B', texto: 'da administração da entidade e das entidades reguladoras.' },
        { letra: 'C', texto: 'dos auditores e dos responsáveis pela governança da entidade.' },
        { letra: 'D', texto: 'dos responsáveis pela governança da entidade e da sua administração.' },
      ],
      gabarito: 'D',
      explicacao:
        'Literalidade do item 4 da NBC TA 240 (R1): a principal responsabilidade pela prevenção e detecção da fraude é dos RESPONSÁVEIS PELA GOVERNANÇA DA ENTIDADE E DA SUA ADMINISTRAÇÃO (alternativa D). Ao auditor independente cabe obter segurança razoável de que as demonstrações contábeis como um todo não contêm distorções relevantes causadas por fraude ou erro.',
    },
    {
      id: 'sim1-262-q49',
      numero: 49,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Sobre a documentação de auditoria, considere as afirmativas a seguir:\n\nI. Deve incluir uma estratégia de auditoria e um plano de auditoria.\nII. Deve ser suficientemente detalhada para permitir a um auditor experiente, sem nenhum conhecimento prévio da auditoria, entender a natureza, a época, o escopo e os resultados dos procedimentos executados.\nIII. Deve registrar os procedimentos executados e a evidência obtida e apoiar a comunicação dos resultados da auditoria.\n\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, II e III.' },
        { letra: 'B', texto: 'II e III, apenas.' },
        { letra: 'C', texto: 'I e III, apenas.' },
        { letra: 'D', texto: 'II, apenas.' },
      ],
      gabarito: 'A',
      explicacao:
        'Todas as três afirmativas refletem integralmente os requisitos das NBC TA 230 (Documentação de Auditoria) e NBC TA 300 (Planejamento da Auditoria): a documentação inclui a estratégia global e o plano de auditoria (I), deve permitir a um auditor experiente sem envolvimento prévio compreender natureza, época, extensão e resultados dos procedimentos (II), e registra os procedimentos executados e evidências obtidas, fundamentando o relatório e as comunicações da auditoria (III). Logo, I, II e III (alternativa A).',
    },
    {
      id: 'sim1-262-q50',
      numero: 50,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-opinioes-enfase',
      enunciado:
        'Na realização de auditoria independente de uma entidade, ao verificar os saldos a receber de empresas localizadas no exterior, o auditor independente não conseguiu obter evidência apropriada e suficiente de auditoria para fundamentar a sua opinião.\n\nO auditor concluiu que os possíveis efeitos de distorções não detectadas sobre as demonstrações contábeis poderiam ser relevantes, mas não generalizados. Nesse caso o auditor deve emitir, em seu relatório,',
      alternativas: [
        { letra: 'A', texto: 'opinião adversa.' },
        { letra: 'B', texto: 'opinião com ressalva.' },
        { letra: 'C', texto: 'opinião personalizada.' },
        { letra: 'D', texto: 'abstenção de opinião.' },
      ],
      gabarito: 'B',
      explicacao:
        'De acordo com a NBC TA 705 (item 7, alínea “b”), quando o auditor NÃO consegue obter evidência de auditoria apropriada e suficiente para suportar sua opinião, mas conclui que os possíveis efeitos de distorções não detectadas sobre as demonstrações contábeis, se houver, poderiam ser RELEVANTES, mas NÃO GENERALIZADOS, deve expressar OPINIÃO COM RESSALVA (alternativa B). (Se fossem relevantes E generalizados, seria abstenção de opinião.)',
    },
  ],
};
