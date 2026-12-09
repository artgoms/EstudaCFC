import { Exam } from '../../types/study';

export const EXAM_CFC_2024_1: Exam = {
  id: 'cfc-2024-1',
  titulo: 'Exame CFC 2024.1 Nacional — Prova Oficial FGV (Tipo 1 Branca)',
  banca: 'FGV Conhecimento · Edital nº 01/2024',
  ano: 2024,
  duracaoMin: 240,
  notaCortePercentual: 50,
  pdfProvaUrl: '/assets/aistudio/contadorcns001-tipo-1_ddbde682.pdf',
  pdfGabaritoUrl: '/assets/aistudio/cfc-gabarito-definitivo_e381bcb3.pdf',
  pdfComentadaUrl: '/assets/aistudio/Prova-comentada_59c7531e.pdf',
  descricao:
    'Primeira edição aplicada pela FGV no Exame de Suficiência do CFC (Tipo 1 — Branca), com 50 questões oficiais, gabarito definitivo (incluindo alteração oficial da Q4) e explicações completas.',
  questoes: [
    {
      id: 'cfc241-q01',
      numero: 1,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'O escritor Érico Veríssimo falou sobre o consumidor:\n\n"O objetivo do consumidor não é o de possuir coisas, mas de consumir cada vez mais e mais, a fim de com isso compensar seu vácuo interior, sua passividade, sua solidão, seu tédio e sua ansiedade."\n\nSeguindo a opinião do autor, o consumidor inveterado',
      alternativas: [
        { letra: 'A', texto: 'pretende possuir cada vez mais.' },
        { letra: 'B', texto: 'procura compensar algumas deficiências.' },
        { letra: 'C', texto: 'mostra tendência a economizar exageradamente.' },
        { letra: 'D', texto: 'vive permanentemente com dificuldades econômicas.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B. O trecho afirma explicitamente que o objetivo do consumidor é consumir "a fim de com isso compensar seu vácuo interior, sua passividade, sua solidão, seu tédio e sua ansiedade" — ou seja, compensar carências e deficiências emocionais, e não possuir coisas (A é expressamente negada no texto).',
    },
    {
      id: 'cfc241-q02',
      numero: 2,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Os adjetivos podem representar estados, características, qualidades ou relações.\nAssinale a frase em que o adjetivo destacado indica um estado.',
      alternativas: [
        { letra: 'A', texto: 'Profetizar o futuro não é difícil, mas é "perigoso".' },
        { letra: 'B', texto: 'Para o homem trabalhador, o tempo é "elástico".' },
        { letra: 'C', texto: 'Estamos sempre "preocupados" com o que vai acontecer.' },
        { letra: 'D', texto: 'O futuro é a mais "valiosa" fonte de renda da imaginação.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C. Em "Estamos sempre preocupados", o verbo de ligação "estar" indica condição transitória ou estado emocional do sujeito. Nas demais alternativas ("perigoso", "elástico", "valiosa"), os adjetivos expressam características ou qualidades atribuídas aos substantivos.',
    },
    {
      id: 'cfc241-q03',
      numero: 3,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Um determinado investimento foi realizado em 31/12/20X1, sob o regime de juros compostos, cuja taxa era de 2% ao mês.\nO aporte inicial foi de R$ 12.000.\nO valor total dos juros obtidos na operação, se ela for liquidada em 31/12/20X2, é de',
      alternativas: [
        { letra: 'A', texto: 'R$ 15.218,90.' },
        { letra: 'B', texto: 'R$ 14.880,00.' },
        { letra: 'C', texto: 'R$ 3.218,90.' },
        { letra: 'D', texto: 'R$ 2.880,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C (R$ 3.218,90). De 31/12/20X1 a 31/12/20X2 há n = 12 meses. Montante: M = 12.000 × (1,02)^12 = 12.000 × 1,26824179 ≈ R$ 15.218,90. Juros compostos: J = M − C = 15.218,90 − 12.000 = R$ 3.218,90. (R$ 2.880 seria no regime de juros simples e R$ 15.218,90 é o montante total.)',
    },
    {
      id: 'cfc241-q04',
      numero: 4,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Uma firma de auditoria foi contratada para realizar um trabalho em uma empresa do ramo automobilístico. Os auditores independentes definiram, em seu processo de amostragem, que irão selecionar a partir do método aleatório (disposto como um dos principais pela NBC TA 530 – Amostragem) apenas uma nota fiscal de venda por mês para sua posterior análise.\nPara o mês de novembro de 20X1, as notas fiscais de venda foram distribuídas conforme a tabela.\nConsiderando o exposto, a probabilidade de que seja selecionada uma nota fiscal referente à venda de um veículo de cor preta e de câmbio manual na amostragem de novembro de 20X1 é igual a',
      tabela: {
        titulo: 'Notas fiscais de venda — Novembro de 20X1',
        colunas: ['Cor do veículo / Tipo de câmbio', 'Câmbio manual', 'Câmbio automático'],
        linhas: [
          ['Preto', '5', '7'],
          ['Prateado', '7', '6'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: '5%.' },
        { letra: 'B', texto: '20%.' },
        { letra: 'C', texto: '25%.' },
        { letra: 'D', texto: '50%.' },
      ],
      gabarito: 'B',
      notaGabarito: 'Gabarito alterado definitivamente pela FGV para a letra B.',
      explicacao:
        'Gabarito oficial: B (20%). O espaço amostral total de notas fiscais emitidas em novembro é 5 + 7 + 7 + 6 = 25 notas. As notas que satisfazem simultaneamente "cor preta" e "câmbio manual" são 5. Logo, P = 5 / 25 = 0,20 = 20%.',
    },
    {
      id: 'cfc241-q05',
      numero: 5,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'João comunicou a Maria que:\nI. a Lei nº X, editada pela União, disciplinou as situações em que poderia ocorrer a renúncia a determinada posição jurídica;\nII. a renúncia, para ser válida, deveria observar os estritos termos legais;\nIII. Pedro renunciou a um direito que deixou de integrar a sua esfera jurídica e, automaticamente, passou a integrar a esfera jurídica de Maria.\n\nNas situações descritas por João em I, II e III, estamos perante, respectivamente, os denominados:',
      alternativas: [
        { letra: 'A', texto: 'poder estatal, direito positivo e direito natural.' },
        { letra: 'B', texto: 'direito objetivo, direito natural e faculdade jurídica.' },
        { letra: 'C', texto: 'direito positivo, direito objetivo e direito subjetivo.' },
        { letra: 'D', texto: 'direito subjetivo, direito natural e dinâmica relacional.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C. (I) Lei editada pelo Estado em determinado tempo e lugar = direito positivo; (II) norma de conduta imposta a todos para validade do ato = direito objetivo; (III) faculdade ou posição jurídica titularizada por Pedro e transferida a Maria = direito subjetivo.',
    },
    {
      id: 'cfc241-q06',
      numero: 6,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Pedro é empregado, há exatos três anos, da sociedade empresária Alfa, que cumpria todas as suas obrigações, a começar pelo rigoroso pagamento do salário mensal dos seus empregados. No entanto, Maria, sua superior hierárquica, decidiu que Pedro não vinha cumprindo a contento suas obrigações, logo, deveria ser demitido.\nÀ luz desse quadro, Maria consultou o Departamento de Recursos Humanos em relação à concessão de aviso prévio a Pedro, sendo-lhe corretamente informado que',
      alternativas: [
        { letra: 'A', texto: 'cabe a Alfa optar pela concessão de aviso prévio ou pela permanência de Pedro em casa, sem remuneração.' },
        { letra: 'B', texto: 'o aviso prévio a ser dado a Pedro é de 30 (trinta) dias.' },
        { letra: 'C', texto: 'é necessário o pagamento de indenização correspondente a um mês de trabalho.' },
        { letra: 'D', texto: 'o aviso prévio a ser dado a Pedro é de 39 (trinta e nove) dias.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D (39 dias). Pela Lei nº 12.506/2011 (aviso prévio proporcional ao tempo de serviço), na dispensa sem justa causa são concedidos 30 dias base mais 3 dias por ano completo de serviço prestado na mesma empresa. Para exatos 3 anos: 30 + (3 × 3) = 39 dias.',
    },
    {
      id: 'cfc241-q07',
      numero: 7,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'A sociedade empresária Delta acabou de ser constituída, o que foi feito com estrita observância da sistemática legal, tendo por objeto a venda de livros. No dia imediatamente anterior ao início de suas atividades, os sócios da Delta questionaram o seu contador sobre a respectiva carga tributária, mais especificamente a respeito dos tributos que Delta estava obrigada a recolher.\nO contador respondeu corretamente que Delta, em razão do seu objeto social,',
      alternativas: [
        { letra: 'A', texto: 'não recolheria nenhum tributo.' },
        { letra: 'B', texto: 'somente recolheria impostos.' },
        { letra: 'C', texto: 'recolheria taxas.' },
        { letra: 'D', texto: 'somente recolheria contribuições de melhoria.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C. A imunidade cultural prevista no Art. 150, VI, "d", da CF/88 (livros, jornais, periódicos e o papel destinado a sua impressão) alcança exclusivamente IMPOSTOS sobre esses bens, não abrangendo outras espécies tributárias como taxas (e nem impostos sobre renda/lucro da empresa). Portanto, Delta recolheria taxas.',
    },
    {
      id: 'cfc241-q08',
      numero: 8,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'Na aplicação das sanções éticas, avalie os itens a seguir:\nI. A gravidade da infração.\nII. A punição ética anterior transitada em julgado.\nIII. A aplicação de salvaguardas.\nIV. A ação ou omissão que macule publicamente a imagem do contador.\n\nPodem ser considerados agravantes os itens',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'I, II e III.' },
        { letra: 'C', texto: 'I, II e IV.' },
        { letra: 'D', texto: 'II, III e IV.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C (I, II e IV). De acordo com a NBC PG 01 (item 21), são circunstâncias agravantes: gravidade da infração, punição ética anterior transitada em julgado, e ação ou omissão que macule publicamente a imagem do contador. Já a aplicação de salvaguardas (item III) é circunstância ATENUANTE.',
    },
    {
      id: 'cfc241-q09',
      numero: 9,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Avalie, com base no Código de Ética do contador, se os deveres do contador incluem, entre outros:\nI. exercer a profissão com zelo, diligência, honestidade e capacidade técnica, observando as Normas Brasileiras de Contabilidade e a legislação vigente, resguardando o interesse público, os interesses de seus clientes ou empregadores, sem prejuízo da dignidade e independência profissionais;\nII. recusar sua indicação em trabalho quando reconheça não se achar capacitado para a especialização requerida;\nIII. guardar sigilo sobre o que souber em razão do exercício profissional, inclusive no âmbito do serviço público, ressalvados os casos previstos em lei ou quando solicitado por autoridades competentes, entre estas os Conselhos Federal e Regionais de Contabilidade.\n\nEstá correto o que se afirma em:',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'I e III, apenas.' },
        { letra: 'C', texto: 'II e III, apenas.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D (I, II e III). Todos os três itens reproduzem literalmente deveres expressos no item 4 da NBC PG 01 — Código de Ética Profissional do Contador (alíneas "a", "b" e "c").',
    },
    {
      id: 'cfc241-q10',
      numero: 10,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        '"A ética pode ser aplicada em praticamente todas as nossas ações. Em algumas, ela terá um peso maior que em outras e o importante é buscar agir de acordo com princípios morais e valores alinhados ao que consideramos mais justo para nós e para os outros. Isto é, pensar no que faz mais sentido para o contexto e a melhoria de todos e não apenas em nosso próprio ganho pessoal."\n\nCom base na reflexão, avalie se as afirmativas a seguir são falsas (F) ou verdadeiras (V):\n( ) No ambiente de trabalho, a ética é fundamental para garantir um ambiente saudável e produtivo entre as pessoas.\n( ) Agir de forma ética pode ser ter uma postura respeitosa em relação aos colegas, clientes e fornecedores; manter a confidencialidade das informações e evitar conflitos de interesse.\n( ) A ética envolve tomar decisões justas, cumprindo as leis e normas regulatórias e considerando o impacto de nossas ações em relação aos outros.\n\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'V – V – V.' },
        { letra: 'B', texto: 'V – F – F.' },
        { letra: 'C', texto: 'F – V – V.' },
        { letra: 'D', texto: 'F – F – F.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (V – V – V). Todas as três afirmativas refletem os fundamentos da conduta ética profissional: promoção de ambiente saudável, respeito, confidencialidade, prevenção de conflitos de interesse e observância às leis considerando o impacto sobre terceiros.',
    },
    {
      id: 'cfc241-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Desreconhecimento é a retirada de parte ou da totalidade de ativo ou passivo reconhecido do balanço patrimonial da entidade. O desreconhecimento normalmente ocorre quando esse item não atende mais à definição de ativo ou passivo, que expirou, foi consumido, recebido, executado ou transferido.\nA máquina utilizada para a produção do principal produto de uma determinada entidade deve ser desreconhecida quando',
      alternativas: [
        { letra: 'A', texto: 'perder todo o potencial de produzir benefícios econômicos para a entidade.' },
        { letra: 'B', texto: 'estiver parcialmente depreciado.' },
        { letra: 'C', texto: 'sofrer perda de valor recuperável.' },
        { letra: 'D', texto: 'estiver sob controle da entidade.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A. Segundo a NBC TG Estrutura Conceitual e a NBC TG 27 (item 67), um item do ativo imobilizado deve ser baixado (desreconhecido) por ocasião de sua alienação ou quando não houver expectativa de benefícios econômicos futuros com a sua utilização ou alienação. Depreciação parcial e impairment apenas reduzem o valor contábil sem gerar baixa.',
    },
    {
      id: 'cfc241-q12',
      numero: 12,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Conforme a NBC TG – ESTRUTURA CONCEITUAL, uma Receita reflete aumento nos ativos, ou redução nos passivos, que resultam em aumentos no patrimônio líquido, exceto aqueles referentes a contribuições de detentores de direitos sobre o patrimônio.\nAvalie se são reconhecidos como Receita, nesse contexto, os seguintes itens:\nI. Ganho de aplicação financeira.\nII. Transferência de estoques a clientes.\nIII. Ganho na venda de imobilizado.\nIV. Entrada de recursos pela emissão/venda de debêntures.\nV. Entrada de recursos pela integralização do capital social.\nVI. Ganho na venda de ações em tesouraria.\n\nSão considerados receitas os itens',
      alternativas: [
        { letra: 'A', texto: 'IV, V e VI.' },
        { letra: 'B', texto: 'II, III e VI.' },
        { letra: 'C', texto: 'I, III e IV.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D (I, II e III). Ganhos de aplicações financeiras, vendas de estoques e ganho na alienação de imobilizado aumentam o PL sem envolver transações com sócios na qualidade de proprietários. Já a emissão de debêntures (IV) gera passivo (não aumenta PL); integralização de capital (V) e ganho na venda de ações em tesouraria (VI) são transações de capital com sócios registradas diretamente no PL.',
    },
    {
      id: 'cfc241-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'O conceito de Capital é adotado pela maioria das entidades na elaboração das Demonstrações Contábeis. A seleção do conceito apropriado de Capital pela entidade deve ser baseada nas necessidades dos seus usuários, principalmente, os preocupados com a manutenção de capital nominal investido ou com o poder de compra do capital investido.\nA manutenção do Capital em que o lucro é auferido somente se o montante dos ativos líquidos no final do período exceder o montante dos ativos líquidos no início do período, após excluir quaisquer distribuições para, e contribuições de, sócios durante o período, é a Manutenção do',
      alternativas: [
        { letra: 'A', texto: 'Capital Físico.' },
        { letra: 'B', texto: 'Capital Financeiro.' },
        { letra: 'C', texto: 'Capital Social.' },
        { letra: 'D', texto: 'Capital Integralizado.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B (Capital Financeiro). Conforme o item 8.3(a) da NBC TG Estrutura Conceitual, sob o conceito de manutenção de capital financeiro, o lucro é auferido se o montante financeiro (ou dinheiro) dos ativos líquidos no final do período exceder o do início, excluindo distribuições aos sócios e contribuições de sócios. O capital físico baseia-se na capacidade produtiva física.',
    },
    {
      id: 'cfc241-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'As demonstrações contábeis são normalmente elaboradas com base na suposição de que a entidade que reporta está em continuidade operacional.\nDesse modo, presume-se que a entidade não tem a intenção e nem a necessidade de',
      alternativas: [
        { letra: 'A', texto: 'tornar-se internacional.' },
        { letra: 'B', texto: 'modificar a sua atividade-fim.' },
        { letra: 'C', texto: 'entrar em liquidação ou deixar de negociar.' },
        { letra: 'D', texto: 'expandir os seus negócios para outras localidades.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C. Conforme o item 3.9 da NBC TG Estrutura Conceitual, a premissa da continuidade operacional presume que a entidade está em funcionamento e continuará em operação no futuro previsível, não tendo a intenção nem a necessidade de entrar em liquidação ou deixar de negociar.',
    },
    {
      id: 'cfc241-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Conforme a NBC TG 04 (R4) – ATIVO INTANGÍVEL, NÃO são exemplos de gastos a serem reconhecidos como despesa aqueles incorridos com',
      alternativas: [
        { letra: 'A', texto: 'atividades pré-operacionais destinadas a constituir a empresa.' },
        { letra: 'B', texto: 'treinamento do pessoal próprio.' },
        { letra: 'C', texto: 'publicidade e atividades promocionais.' },
        { letra: 'D', texto: 'o desenvolvimento de ativos intangíveis gerados internamente.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D. Segundo a NBC TG 04 (item 69), gastos pré-operacionais, treinamento e publicidade/atividades promocionais são sempre despesas quando incorridos. Já os gastos na fase de DESENVOLVIMENTO de intangíveis gerados internamente devem ser reconhecidos como Ativo Intangível quando atendidos os seis critérios técnicos do item 57 da norma.',
    },
    {
      id: 'cfc241-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'mep-cpc18',
      enunciado:
        'A Sociedade A possui 65% de ações com direito a voto sobre a Sociedade B, cujo Patrimônio Líquido equivale a R$ 2.000.000. Com essa participação a Sociedade A exerce o controle da sociedade B. Durante o exercício de 2023, a Sociedade "B" apresentou um lucro de R$ 200.000.\nDiante dos dados apresentados, e de acordo com a NBC TG 18 (R3) – INVESTIMENTO EM COLIGADA, em Controlada e em Empreendimento Controlado em Conjunto, a Sociedade A efetuará, em suas demonstrações contábeis individuais, um registro de',
      alternativas: [
        { letra: 'A', texto: 'débito em Caixa e crédito em Investimentos na Sociedade B no valor de R$ 130.000.' },
        { letra: 'B', texto: 'débito em Investimentos na Sociedade B e crédito em Receita de equivalência patrimonial no valor de R$ 200.000.' },
        { letra: 'C', texto: 'débito em Receita de equivalência patrimonial e crédito em Investimentos na Sociedade B no valor de R$ 200.000.' },
        { letra: 'D', texto: 'débito em Investimentos na Sociedade B e crédito em Receita de equivalência patrimonial no valor de R$ 130.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D. Pelo Método da Equivalência Patrimonial (MEP), a investidora reconhece proporcionalmente sua participação no lucro da controlada: 65% × R$ 200.000 = R$ 130.000. Lançamento: D – Investimentos na Sociedade B (ANC) R$ 130.000 / C – Receita de Equivalência Patrimonial (DRE) R$ 130.000.',
    },
    {
      id: 'cfc241-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'cambio-instrumentos-financeiros',
      enunciado:
        'Sem observar as exceções previstas no item 4.1.5 da NBC TG 48 – INSTRUMENTOS FINANCEIROS, um ativo financeiro que, para a entidade que reporta a informação, é mantido dentro de modelo de negócios, cujo objetivo seja atingido tanto pelo recebimento de fluxos de caixa contratuais quanto pela venda de ativos financeiros, e se os termos contratuais do ativo financeiro derem origem, em datas especificadas, a fluxos de caixa que constituam exclusivamente pagamentos de principal e juros sobre o valor do principal em aberto, deve ser mensurado no momento subsequente ao',
      alternativas: [
        { letra: 'A', texto: 'Custo Amortizado.' },
        { letra: 'B', texto: 'Valor Justo Por Meio de Outros Resultados Abrangentes.' },
        { letra: 'C', texto: 'Valor Justo Por Meio de Resultado.' },
        { letra: 'D', texto: 'Valor Realizável Líquido.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B (Valor Justo Por Meio de Outros Resultados Abrangentes — VJORA). Conforme o item 4.1.2A da NBC TG 48 (CPC 48), o modelo misto ("manter para receber fluxos contratuais E vender") aliado ao teste SPPI (somente principal e juros) classifica o ativo financeiro como VJORA. Se fosse apenas para receber fluxos contratuais, seria Custo Amortizado.',
    },
    {
      id: 'cfc241-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'eventos-subsequentes',
      enunciado:
        'No ano de 2023, a Sociedade Empresária XXX foi autuada por um órgão fiscal que alegava o não recolhimento de determinado imposto no valor de R$ 7.000.000. Com base na análise de seu departamento jurídico, a Sociedade Empresária constituiu uma provisão no valor de R$ 5.000.000 nas demonstrações de 2023 e impetrou recurso administrativo ao referido órgão. Em 15/03/2024, o recurso da Sociedade Empresária foi julgado e o órgão fiscal determinou que a Sociedade Empresária recolhesse a quantia de R$ 6.000.000. A Sociedade Empresária optou por não recorrer da decisão.\nA elaboração das demonstrações contábeis foi finalizada pelo Departamento Contábil em 28/02/2024 e o Conselho de Administração autorizou a emissão de tais demonstrações em 25/03/2024. Instado a decidir se a Sociedade Empresária XXX deve ajustar as Demonstrações Contábeis de 2023 e por qual valor, você declara, corretamente, que a Sociedade Empresária XXX',
      alternativas: [
        { letra: 'A', texto: 'deve ajustar as Demonstrações Contábeis de 2023, reduzindo o lucro do período e aumentando o passivo em R$ 1.000.000.' },
        { letra: 'B', texto: 'deve ajustar as Demonstrações Contábeis de 2023, reduzindo o lucro do período e aumentando o passivo em R$ 2.000.000.' },
        { letra: 'C', texto: 'não deve ajustar as Demonstrações Contábeis de 2023, sendo a determinação do órgão fiscal ocorrida depois de 31/12/2023.' },
        { letra: 'D', texto: 'não deve ajustar as Demonstrações Contábeis de 2023, sendo a determinação do órgão fiscal ocorrida depois da data de finalização das Demonstrações Contábeis por parte do Departamento Contábil.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A. Segundo a NBC TG 24 (CPC 24), o período de eventos subsequentes estende-se até a data de AUTORIZAÇÃO para emissão das demonstrações (25/03/2024). A decisão em 15/03/2024 confirmou o valor definitivo (R$ 6.000.000) de uma obrigação já existente em 31/12/2023 (autuação de 2023). Como já havia provisão de R$ 5.000.000, é necessário ajuste complementar de R$ 1.000.000 (D – Despesa Tributária / C – Passivo).',
    },
    {
      id: 'cfc241-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'Em 31/12/2022, uma companhia tinha seu capital social dividido em 40.000 ações ordinárias (ON). Naquela data, todas estavam em poder dos acionistas.\nAs operações com ações registradas durante o exercício de 2023 estão apresentadas na tabela.\nAo final do exercício de 2023, a companhia apurou Lucro Líquido de R$ 202.110. Os valores do Resultado Básico por ação e do Resultado Diluído por ação, a serem divulgados pela companhia, são, respectivamente,',
      tabela: {
        titulo: 'Movimentação de ações ordinárias em 2023',
        colunas: ['Data', 'Operação'],
        linhas: [
          ['30/04/2023', 'Emissão de 1.000 novas ações ON, imediatamente subscritas e integralizadas pelos acionistas.'],
          ['30/09/2023', 'Recompra de 2.000 ações, mantidas em tesouraria.'],
          ['30/11/2023', 'Venda de 1.000 ações que estavam em tesouraria.'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: '5,05275 e 5,02137.' },
        { letra: 'B', texto: '5,02137 e 5,02137.' },
        { letra: 'C', texto: '5,05275 e 4,92951.' },
        { letra: 'D', texto: '5,05275 e 5,0275.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B (5,02137 e 5,02137). Pela NBC TG 41 (CPC 41), calcula-se a média ponderada de ações em circulação:\n• 40.000 × 12/12 = 40.000\n• +1.000 × 8/12 (mai–dez) = +666,67\n• −2.000 × 3/12 (out–dez, tesouraria não entra) = −500\n• +1.000 × 1/12 (dez) = +83,33\nMédia ponderada = 40.250 ações.\nLPA Básico = R$ 202.110 ÷ 40.250 = 5,021366 ≈ 5,02137. Como não há instrumentos potenciais diluidores (opções, debêntures conversíveis), o LPA Diluído é igual ao Básico (5,02137).',
    },
    {
      id: 'cfc241-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'A Sociedade Empresária A possui estoque de um mix de mercadorias para revenda e deseja mensurar as mercadorias da categoria b de acordo com a NORMA BRASILEIRA DE CONTABILIDADE NBC TG 16 (R2) – ESTOQUES. Em termos unitários, o valor de custo das mercadorias dessa categoria é de R$ 20; o valor realizável líquido é de R$ 15 e o preço de venda é de R$ 30.\nConsiderando a quantidade de mil unidades, o seguinte valor dessas mercadorias deve ser apresentado no balanço patrimonial:',
      alternativas: [
        { letra: 'A', texto: 'R$ 15.' },
        { letra: 'B', texto: 'R$ 15.000.' },
        { letra: 'C', texto: 'R$ 20.000.' },
        { letra: 'D', texto: 'R$ 30.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B (R$ 15.000). Segundo o item 9 da NBC TG 16 (CPC 16), os estoques devem ser mensurados pelo valor de custo ou pelo valor realizável líquido (VRL), dos dois o MENOR. Entre custo (R$ 20) e VRL (R$ 15), prevalece R$ 15/un. Para 1.000 unidades: 1.000 × R$ 15 = R$ 15.000.',
    },
    {
      id: 'cfc241-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em janeiro de 2024, uma companhia aérea anunciou uma promoção especial de Dia das Mães e vendeu, em fevereiro, 200 passagens aéreas do Rio de Janeiro para Porto Alegre, por R$ 300 cada, recebidos à vista.\nEm maio de 2024, os aeroportos de Porto Alegre foram fechados, de modo que a companhia aérea comunicou aos clientes que as passagens poderiam ser utilizadas em junho, sem pagamento de taxas e penalidades. Suponha que todos os clientes viajem em junho de 2024.\nNesse caso, de acordo com a NBC TG 47 – Receita de Contratos com Clientes, a receita da companhia aérea relativa à venda das 200 passagens deve ser reconhecida no mês de',
      alternativas: [
        { letra: 'A', texto: 'janeiro.' },
        { letra: 'B', texto: 'fevereiro.' },
        { letra: 'C', texto: 'maio.' },
        { letra: 'D', texto: 'junho.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D (junho). Conforme a NBC TG 47 (CPC 47), a receita somente é reconhecida quando a entidade satisfaz a obrigação de desempenho mediante a transferência do serviço prometido ao cliente. Em fevereiro houve apenas adiantamento (passivo contratual). Como o transporte aéreo efetivamente ocorreu em junho, a receita é reconhecida em junho.',
    },
    {
      id: 'cfc241-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 01/07/2021, uma loja de roupas adquiriu uma máquina de costura por R$ 840. Na data, estimou que iria usar a máquina durante 4 anos e vendê-la pelo equivalente à vista de R$ 200 após esse período.\nEm 01/01/2023, a loja constatou que poderia utilizar a máquina por mais 3 anos, a partir dessa data, mas seu valor residual seria zero.\nAssinale a opção que indica o valor contábil da máquina de costura em 31/12/2023, conforme a NBC TG 27 – Ativo Imobilizado.',
      alternativas: [
        { letra: 'A', texto: 'R$ 400.' },
        { letra: 'B', texto: 'R$ 440.' },
        { letra: 'C', texto: 'R$ 320.' },
        { letra: 'D', texto: 'R$ 210.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (R$ 400). Passo 1 (01/07/2021 a 31/12/2022 = 1,5 ano): Valor depreciável inicial = 840 − 200 = 640; depreciação anual = 640 / 4 = R$ 160/ano; acumulada em 1,5 ano = R$ 240. Valor contábil em 01/01/2023 = 840 − 240 = R$ 600. Passo 2 (mudança de estimativa prospectiva em 01/01/2023): nova vida útil remanescente = 3 anos e valor residual = 0 → depreciação de 2023 = 600 / 3 = R$ 200. Valor contábil em 31/12/2023 = 600 − 200 = R$ 400.',
    },
    {
      id: 'cfc241-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em 01/01/2022, uma fábrica de cosméticos adquiriu, por R$ 180.000, um terreno para a construção de um estacionamento para seus empregados.\nEm 31/12/2022, a fábrica realizou o teste de recuperabilidade desse terreno e constatou que seu valor em uso era de R$ 170.000, enquanto o seu valor justo era de R$ 190.000. Para vender o terreno, a fábrica deveria incorrer em despesas legais de alienação no valor de R$ 15.000.\nAssinale o valor do terreno no balanço patrimonial da fábrica após o teste de recuperabilidade, conforme a NBC TG 01 – REDUÇÃO AO VALOR RECUPERÁVEL DE ATIVOS.',
      alternativas: [
        { letra: 'A', texto: 'R$ 170.000.' },
        { letra: 'B', texto: 'R$ 175.000.' },
        { letra: 'C', texto: 'R$ 180.000.' },
        { letra: 'D', texto: 'R$ 190.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B (R$ 175.000). Valor justo líquido de despesas de venda = R$ 190.000 − R$ 15.000 = R$ 175.000. Valor recuperável = maior entre valor em uso (R$ 170.000) e valor justo líquido de venda (R$ 175.000) = R$ 175.000. Como o valor contábil (R$ 180.000) supera o valor recuperável (R$ 175.000), reconhece-se perda por impairment de R$ 5.000, ficando o terreno registrado por R$ 175.000.',
    },
    {
      id: 'cfc241-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'De acordo com a Lei nº 6.404/76, em uma sociedade empresária, as Reservas de Capital poderão ser utilizadas para absorver prejuízos quando',
      alternativas: [
        { letra: 'A', texto: 'não houver ações em tesouraria.' },
        { letra: 'B', texto: 'estes estiverem acumulados há no mínimo três exercícios sociais.' },
        { letra: 'C', texto: 'estes ultrapassarem os lucros acumulados e as reservas de lucros.' },
        { letra: 'D', texto: 'houver garantia de que os dividendos mínimos obrigatórios serão pagos em conformidade.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C. Conforme o Art. 200, inciso I, da Lei nº 6.404/76, as reservas de capital somente poderão ser utilizadas para absorção de prejuízos que ultrapassarem os lucros acumulados e as reservas de lucros (incluindo a reserva legal).',
    },
    {
      id: 'cfc241-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Em dezembro de 2023, uma empresa de consultoria comprou, à vista, aparelhos de ar condicionado, para o seu escritório, por R$ 6.000. Na data, pagou o frete no valor de R$ 200 e a instalação no valor de R$ 2.000.\nOs caixas consumidos, reconhecidos na Demonstração dos Fluxos de Caixa da empresa, elaborada pelo método direto, pelas atividades operacional e de investimento, de acordo com a NBC TG 03 (R3) – DEMONSTRAÇÕES DOS FLUXOS DE CAIXA, ATIVIDADES DE INVESTIMENTOS, são, respectivamente:',
      alternativas: [
        { letra: 'A', texto: 'zero e R$ 8.200.' },
        { letra: 'B', texto: 'R$ 200 e R$ 8.000.' },
        { letra: 'C', texto: 'R$ 2.000 e R$ 6.200.' },
        { letra: 'D', texto: 'R$ 2.200 e R$ 6.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (zero e R$ 8.200). Pela NBC TG 27, o frete (R$ 200) e a instalação (R$ 2.000) integram o custo inicial do Ativo Imobilizado (total R$ 8.200). Conforme a NBC TG 03, apenas desembolsos que resultam em ativo reconhecido no balanço são classificáveis como atividades de investimento — logo, todo o desembolso de R$ 8.200 é fluxo de investimento e zero é operacional.',
    },
    {
      id: 'cfc241-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'Uma joalheria reconheceu as seguintes receitas em 2023 com:\n• vendas de mercadorias: R$ 800.000;\n• financeira: R$ 400.000;\n• equivalência patrimonial: R$ 200.000;\n• venda de ativo imobilizado: R$ 170.000;\n• aluguel de imóvel a terceiros: R$ 120.000.\n\nDe acordo com a NBC TG 09 (R1) – DEMONSTRAÇÃO DO VALOR ADICIONADO, na Demonstração do Valor Adicionado da joalheria, em 31/12/2023, o valor adicionado recebido em transferência apresenta o seguinte montante:',
      alternativas: [
        { letra: 'A', texto: 'R$ 490.000.' },
        { letra: 'B', texto: 'R$ 600.000.' },
        { letra: 'C', texto: 'R$ 720.000.' },
        { letra: 'D', texto: 'R$ 890.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C (R$ 720.000). Na DVA (NBC TG 09), o Valor Adicionado Recebido em Transferência compreende: Receitas Financeiras (R$ 400.000) + Resultado de Equivalência Patrimonial (R$ 200.000) + Outras receitas recebidas em transferência, como aluguéis de terceiros quando não for atividade-fim (R$ 120.000) = R$ 720.000. Vendas de mercadorias e venda de ativo imobilizado integram o grupo 1 (Receitas / geração própria).',
    },
    {
      id: 'cfc241-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma sociedade empresária apresenta a seus usuários externos as informações sobre a base de preparação das demonstrações financeiras e das práticas contábeis específicas selecionadas e aplicadas para negócios e eventos significativos.\nConforme a Lei nº 6.404/76, essa informação deve ser incluída',
      alternativas: [
        { letra: 'A', texto: 'nas Notas Explicativas.' },
        { letra: 'B', texto: 'no Relatório do Auditor.' },
        { letra: 'C', texto: 'no Relatório da Administração.' },
        { letra: 'D', texto: 'na Carta de Responsabilidade da Administração.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (nas Notas Explicativas). Conforme o Art. 176, § 5º, inciso I, da Lei nº 6.404/76 e a NBC TG 26, as notas explicativas devem apresentar informações sobre a base de preparação das demonstrações financeiras e das práticas contábeis específicas selecionadas e aplicadas.',
    },
    {
      id: 'cfc241-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'cambio-instrumentos-financeiros',
      enunciado:
        'De acordo com a NBC TG 02 (R3) – EFEITOS DAS MUDANÇAS NAS TAXAS DE CÂMBIO E CONVERSÃO DE DEMONSTRAÇÕES CONTÁBEIS, os elementos do balanço patrimonial podem ser classificados como monetários e não monetários.\nAssinale a opção que indica um ativo classificado como ativo não monetário em uma papelaria.',
      alternativas: [
        { letra: 'A', texto: 'Estoques.' },
        { letra: 'B', texto: 'Contas a receber.' },
        { letra: 'C', texto: 'Aplicações financeiras.' },
        { letra: 'D', texto: 'Adiantamento de clientes.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (Estoques). Pela NBC TG 02 (item 16), a característica essencial de um item não monetário é a ausência do direito de receber (ou obrigação de entregar) um número fixo ou determinável de unidades de moeda — caso típico de Estoques, Imobilizado e Intangível. Contas a receber e aplicações financeiras são ativos monetários; adiantamento de clientes é passivo (não monetário).',
    },
    {
      id: 'cfc241-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Conforme a Lei nº 6.404/76, no Balanço Patrimonial, as contas do ativo são apresentadas de acordo com a ordem decrescente de grau de',
      alternativas: [
        { letra: 'A', texto: 'liquidez.' },
        { letra: 'B', texto: 'relevância.' },
        { letra: 'C', texto: 'objetividade.' },
        { letra: 'D', texto: 'valor monetário.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (liquidez). Nos termos do Art. 178, § 1º, da Lei nº 6.404/76, no ativo, as contas serão dispostas em ordem decrescente de grau de liquidez dos elementos nelas registrados (do mais líquido, como Caixa e Equivalentes, ao menos líquido, como Imobilizado e Intangível).',
    },
    {
      id: 'cfc241-q30',
      numero: 30,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Em 2023, a Demonstração do Resultado do Exercício de uma entidade apresentou Receita Líquida de R$ 200.000 e Lucro Bruto de R$ 150.000.\nPode-se constatar que, na demonstração, a seguinte conta apresenta saldo de R$ 50.000:',
      alternativas: [
        { letra: 'A', texto: 'despesas de vendas.' },
        { letra: 'B', texto: 'despesas operacionais.' },
        { letra: 'C', texto: 'deduções da receita.' },
        { letra: 'D', texto: 'custo das mercadorias vendidas.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D (custo das mercadorias vendidas). Na estrutura da DRE (Art. 187 da Lei nº 6.404/76): Receita Líquida − CMV = Lucro Bruto. Logo, R$ 200.000 − CMV = R$ 150.000 → CMV = R$ 50.000.',
    },
    {
      id: 'cfc241-q31',
      numero: 31,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Uma livraria utiliza o critério PEPS (Primeiro a Entrar, Primeiro a Sair) para mensurar os seus estoques.\nEm 01/01/2024, havia 20 livros de Contabilidade Avançada em estoque, que foram comprados por R$ 100 cada. Em 05/01/2024, a livraria adquiriu mais 30 unidades desse mesmo título, por R$ 120 cada. Já em 10/01/2024, a livraria vendeu 35 exemplares desse livro a um grupo de estudantes, por R$ 200 cada.\nDe acordo com a NBC TG 16 (R2) – ESTOQUES, o custo das mercadorias vendidas reconhecido em janeiro foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 3.500.' },
        { letra: 'B', texto: 'R$ 3.800.' },
        { letra: 'C', texto: 'R$ 4.100.' },
        { letra: 'D', texto: 'R$ 4.200.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B (R$ 3.800). Pelo critério PEPS (FIFO), saem primeiro os lotes mais antigos:\n• 20 livros do estoque inicial × R$ 100 = R$ 2.000\n• 15 livros da compra de 05/01 × R$ 120 = R$ 1.800\nTotal do CMV (35 unidades) = R$ 2.000 + R$ 1.800 = R$ 3.800.',
    },
    {
      id: 'cfc241-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma sociedade empresária apresenta saldo de R$ 80.000 na conta "Despesas antecipadas".\nNas Demonstrações contábeis, essa conta é apresentada como',
      alternativas: [
        { letra: 'A', texto: 'ativo, no balanço patrimonial.' },
        { letra: 'B', texto: 'passivo, no balanço patrimonial.' },
        { letra: 'C', texto: 'outras despesas, na demonstração do resultado do exercício.' },
        { letra: 'D', texto: 'despesas operacionais, na demonstração do resultado do exercício.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (ativo, no balanço patrimonial). Despesas antecipadas (como seguros pagos antecipadamente ou assinaturas) representam direitos de usufruir benefícios em períodos futuros (aplicações de recursos em despesas do exercício seguinte — Art. 179, I, Lei 6.404/76), classificadas no Ativo Circulante (ou RLP se além do exercício seguinte).',
    },
    {
      id: 'cfc241-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em abril de 2024, uma empresa de consultoria adquiriu 10 cadeiras para seus funcionários por R$ 400 cada. Metade do valor foi pago à vista e o restante tem pagamento previsto para junho do mesmo ano.\nNo momento da compra, observam-se as seguintes modificações nos saldos de seus elementos patrimoniais:',
      alternativas: [
        { letra: 'A', texto: 'aumento de R$ 2.000 no ativo e no passivo.' },
        { letra: 'B', texto: 'aumento de R$ 4.000 no ativo e no passivo.' },
        { letra: 'C', texto: 'aumento de R$ 4.000 no ativo e no patrimônio líquido.' },
        { letra: 'D', texto: 'diminuição de R$ 2.000 no ativo, aumento de R$ 2.000 no passivo e diminuição de R$ 4.000 no patrimônio líquido.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (aumento de R$ 2.000 no ativo e no passivo). Compra total = 10 × R$ 400 = R$ 4.000. Lançamento: D – Móveis e Utensílios (Ativo +4.000) / C – Caixa (Ativo −2.000) / C – Fornecedores (Passivo +2.000). Efeito líquido: Ativo +2.000 (+4.000 − 2.000), Passivo +2.000 e Patrimônio Líquido inalterado (fato permutativo).',
    },
    {
      id: 'cfc241-q34',
      numero: 34,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma sociedade empresária oferece serviços de entrega de documentos. Para realizar as entregas, possui cinco motos, sendo que cada uma apresentava, em 31/12/2023, valor contábil de R$ 30.000. Além disso, a sociedade empresária possui duas motos que são utilizadas exclusivamente para a locomoção de seus diretores. Cada uma dessas motos apresentava, em 31/12/2023, valor contábil de R$ 50.000.\nAssinale a opção que indica a apresentação das motos no balanço patrimonial da sociedade empresária em 31/12/2023.',
      alternativas: [
        { letra: 'A', texto: 'Investimentos: R$ 250.000.' },
        { letra: 'B', texto: 'Ativo Imobilizado: R$ 250.000.' },
        { letra: 'C', texto: 'Investimentos: R$ 100.000 e Ativo Imobilizado: R$ 150.000.' },
        { letra: 'D', texto: 'Investimentos: R$ 150.000 e Ativo Imobilizado: R$ 100.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B (Ativo Imobilizado: R$ 250.000). Segundo a NBC TG 27 (item 6), ativo imobilizado é o item tangível mantido para uso na produção ou fornecimento de mercadorias/serviços, para aluguel a outros OU para fins administrativos. Tanto as 5 motos de entregas (R$ 150.000) quanto as 2 motos de locomoção dos diretores (fins administrativos, R$ 100.000) integram o Ativo Imobilizado (total R$ 250.000).',
    },
    {
      id: 'cfc241-q35',
      numero: 35,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Considere os seguintes elementos das demonstrações contábeis:\nI. Ativo.\nII. Despesa.\nIII. Receita.\nIV. Passivo.\nV. Patrimônio Líquido.\n\nDesses elementos os que apresentam natureza devedora são:',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'I e III, apenas.' },
        { letra: 'C', texto: 'II e IV, apenas.' },
        { letra: 'D', texto: 'I, III e V, apenas.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (I e II, apenas). Na escrituração contábil por partidas dobradas, as contas de Ativo e de Despesa (bem como Custos) possuem natureza DEVEDORA (aumentam a débito). Já Passivo, Patrimônio Líquido e Receita têm natureza CREDORA (salvo contas retificadoras).',
    },
    {
      id: 'cfc241-q36',
      numero: 36,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma farmácia apresentava os seguintes saldos em seu ativo, em 31/12/2023:\n• Aplicação financeira com vencimento em 380 dias: R$ 200.000;\n• Clientes com recebimento previsto para 180 dias: R$ 140.000;\n• Disponibilidades: R$ 50.000;\n• Estoque com venda prevista para até 60 dias: R$ 120.000;\n• Imóvel onde funciona a farmácia: R$ 600.000;\n• Móveis e utensílios utilizados em suas lojas: R$ 300.000.\n\nO ativo circulante da farmácia em 31/12/2023 foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 170.000.' },
        { letra: 'B', texto: 'R$ 190.000.' },
        { letra: 'C', texto: 'R$ 310.000.' },
        { letra: 'D', texto: 'R$ 510.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C (R$ 310.000). Compõem o Ativo Circulante (realizáveis até 12 meses / 365 dias): Clientes 180 dias (R$ 140.000) + Disponibilidades (R$ 50.000) + Estoque 60 dias (R$ 120.000) = R$ 310.000. A aplicação financeira com vencimento em 380 dias é Ativo Não Circulante (Realizável a Longo Prazo); imóvel e móveis são Imobilizado.',
    },
    {
      id: 'cfc241-q37',
      numero: 37,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-padrao',
      enunciado:
        'A Euza Batista Modas é uma indústria têxtil que confecciona apenas calças. No mês de maio de 2024, apresentou os dados de produção da tabela.\nA gestora da companhia tem por costume utilizar o método de custo padrão para tomar suas decisões.\nA partir dos dados apresentados, assinale a principal conclusão a respeito da variação dos insumos de produção.',
      tabela: {
        titulo: 'Comparativo Custo Padrão × Custo Real (maio/2024)',
        colunas: [
          'Descrição',
          'Padrão Qtd',
          'Padrão Unit.',
          'Padrão Total',
          'Real Qtd',
          'Real Unit.',
          'Real Total',
        ],
        linhas: [
          ['Tecido Jeans', '1,50', '45,00', '67,50', '2,00', '55,00', '110,00'],
          ['Botão', '3,00', '6,55', '19,65', '6,00', '5,47', '32,82'],
          ['Linha', '220,00', '0,15', '33,00', '290,00', '0,11', '31,90'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'Todas as variações foram desfavoráveis.' },
        { letra: 'B', texto: 'Todas as variações de quantidade foram desfavoráveis.' },
        { letra: 'C', texto: 'As variações de custo unitário dos itens botão e linha foram desfavoráveis.' },
        { letra: 'D', texto: 'O tecido jeans foi o único insumo da produção que teve variações favoráveis.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B. Comparando Quantidade Real com Quantidade Padrão: Tecido Jeans (2,00 > 1,50 → desfavorável), Botão (6,00 > 3,00 → desfavorável) e Linha (290,00 > 220,00 → desfavorável). Todas as variações de quantidade foram desfavoráveis. Quanto ao preço unitário, Botão (5,47 < 6,55) e Linha (0,11 < 0,15) tiveram variações FAVORÁVEIS (o que invalida A, C e D).',
    },
    {
      id: 'cfc241-q38',
      numero: 38,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'custos-oportunidade-perdido',
      enunciado:
        'Observe a seguinte definição:\n\n"Conceito fundamental de finanças e economia que diz respeito aos benefícios que podem ser perdidos quando uma opção é escolhida em detrimento de outra; em outras palavras, ele representa o valor da melhor opção a ser considerada após a tomada de decisão."\n\nA definição é referente a',
      alternativas: [
        { letra: 'A', texto: 'Custo Controlável.' },
        { letra: 'B', texto: 'Custo de Oportunidade.' },
        { letra: 'C', texto: 'Custo Perdido.' },
        { letra: 'D', texto: 'Custos Imputados.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B (Custo de Oportunidade). O custo de oportunidade mede o benefício sacrificado da melhor alternativa preterida quando se escolhe determinado curso de ação. Já custo perdido (sunk cost) é o gasto já incorrido e irrecuperável, irrelevante para decisões futuras.',
    },
    {
      id: 'cfc241-q39',
      numero: 39,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'A Sociedade Empresária Alegria Alegria Ltda. apresentou o Balanço Patrimonial comparativo em 31/12/20X1 e 31/12/20X0 conforme a tabela.\nA partir dos dados apresentados é correto afirmar que',
      tabela: {
        titulo: 'Balanço Patrimonial — ALEGRIA ALEGRIA Ltda. (R$)',
        colunas: ['Ativo', '31/12/20X1', '31/12/20X0', 'Passivo e PL', '31/12/20X1', '31/12/20X0'],
        linhas: [
          ['Circulante', '145.000,00', '290.000,00', 'Circulante', '34.000,00', '68.000,00'],
          ['  Banco', '25.000,00', '50.000,00', '  Fornecedores', '12.000,00', '24.000,00'],
          ['  Caixa', '40.000,00', '80.000,00', '  Duplicatas a pagar', '22.000,00', '44.000,00'],
          ['  Estoque', '80.000,00', '160.000,00', 'Não Circulante', '145.000,00', '290.000,00'],
          ['Não Circulante', '270.000,00', '540.000,00', 'Patrimônio Líquido', '236.000,00', '472.000,00'],
          ['  Realizável a Longo Prazo', '35.000,00', '70.000,00', '  Capital Social', '236.000,00', '472.000,00'],
          ['  Imobilizado', '145.000,00', '290.000,00', '', '', ''],
          ['  Investimentos', '55.000,00', '110.000,00', '', '', ''],
          ['  Intangível', '35.000,00', '70.000,00', '', '', ''],
          ['Total Ativo', '415.000,00', '830.000,00', 'Total Passivo + PL', '415.000,00', '830.000,00'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'o percentual dos ativos financiados por capital de terceiros corresponde a 8,19% em 20X1.' },
        { letra: 'B', texto: 'a liquidez corrente em 20X1 é 111.000,00 e em 20X0 é -68.000,00.' },
        { letra: 'C', texto: 'a empresa não tem capacidade de pagamento a curto prazo em 20X0 e em 20X1, sem considerar os seus estoques.' },
        { letra: 'D', texto: 'a empresa possui mais que 50% dos seus recursos aplicados no ativo não circulante em 20X0.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D. Em 20X0, Ativo Não Circulante = 540.000 e Ativo Total = 830.000 → AV = 540.000 / 830.000 = 65,06% (mais de 50%). Conferindo as incorretas: (A) Endividamento em 20X1 = (34.000 + 145.000) / 415.000 = 43,13%; (B) Liquidez corrente é índice (145/34 = 4,26), não valor em reais (CCL = AC − PC); (C) Liquidez seca = (145 − 80) / 34 = 1,91 (> 1, tem folga financeira).',
    },
    {
      id: 'cfc241-q40',
      numero: 40,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-mc-fator-limitante',
      enunciado:
        'Uma fábrica de brinquedos produz dois tipos de carrinhos: com quatro portas e com duas portas. A demanda mensal de cada tipo de carrinho é de 200 e de 250 unidades, respectivamente. Além disso, o preço de venda e o custo variável unitário de cada tipo de carrinho estão na tabela.\nEm janeiro de 2024, a fábrica tinha 900 portas para a produção dos carrinhos que seriam vendidos em fevereiro e não era possível realizar compras adicionais.\nCom o objetivo de maximização do resultado, assinale a opção que indica, respectivamente, o número de carrinhos de quatro e de duas portas que devem ser produzidos.',
      tabela: {
        titulo: 'Preço de venda e custo variável por carrinho (R$)',
        colunas: ['Tipo de carrinho', 'Preço de venda', 'Custo variável'],
        linhas: [
          ['Quatro portas', '100', '40'],
          ['Duas portas', '70', '30'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: '100 e 250.' },
        { letra: 'B', texto: '200 e 250.' },
        { letra: 'C', texto: '225 e zero.' },
        { letra: 'D', texto: '800 e 50.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (100 e 250). Havendo fator limitante (900 portas), prioriza-se o produto com maior Margem de Contribuição por unidade do fator escasso:\n• Quatro portas: MCu = 100 − 40 = R$ 60 → MC/porta = 60 ÷ 4 = R$ 15/porta.\n• Duas portas: MCu = 70 − 30 = R$ 40 → MC/porta = 40 ÷ 2 = R$ 20/porta (prioritário!).\nProduz-se toda a demanda de duas portas: 250 un. × 2 portas = 500 portas. Restam 900 − 500 = 400 portas, que permitem produzir 400 ÷ 4 = 100 carrinhos de quatro portas.',
    },
    {
      id: 'cfc241-q41',
      numero: 41,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Um contador realizou uma análise completa das demonstrações contábeis de uma empresa, efetuando as análises horizontal, vertical e por indicadores.\nO contador constatou que as seguintes metodologias de análise traziam o mesmo resultado:',
      alternativas: [
        { letra: 'A', texto: 'análise vertical do Balanço Patrimonial e indicadores de prazos médios.' },
        { letra: 'B', texto: 'análise horizontal do Balanço Patrimonial e indicadores de liquidez.' },
        { letra: 'C', texto: 'análise vertical da Demonstração do Resultado do Exercício e indicadores de lucratividade.' },
        { letra: 'D', texto: 'análise horizontal da Demonstração do Resultado do Exercício e indicadores de rentabilidade.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C. Na Análise Vertical da DRE, a base (100%) é a Receita Operacional Líquida; dividindo Lucro Bruto, Lucro Operacional e Lucro Líquido pela Receita Líquida obtêm-se exatamente os indicadores de lucratividade (Margem Bruta, Margem Operacional e Margem Líquida).',
    },
    {
      id: 'cfc241-q42',
      numero: 42,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Uma sociedade empresária apresentou os seguintes saldos em seu Balanço Patrimonial em 31/12/2023:\n• Capital Social: 180.000;\n• Disponibilidades: 80.000;\n• Empréstimos a pagar a Longo Prazo: 150.000;\n• Estoques: 20.000;\n• Fornecedores a pagar: 70.000;\n• Imobilizado: 130.000;\n• Realizável a Longo Prazo: 170.000.\n\nConsiderando apenas os saldos dessas contas, a liquidez corrente aproximada da sociedade empresária em 31/12/2023 foi',
      alternativas: [
        { letra: 'A', texto: '1,14.' },
        { letra: 'B', texto: '1,23.' },
        { letra: 'C', texto: '1,43.' },
        { letra: 'D', texto: '1,82.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C (1,43). Ativo Circulante (AC) = Disponibilidades (80.000) + Estoques (20.000) = 100.000. Passivo Circulante (PC) = Fornecedores a pagar = 70.000. Liquidez Corrente = AC / PC = 100.000 / 70.000 = 1,4285... ≈ 1,43.',
    },
    {
      id: 'cfc241-q43',
      numero: 43,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'O setor de contabilidade de um determinado ente público estadual identificou que, em janeiro de 2024, parte dos benefícios a serem pagos aos servidores ativos não foram processados em época própria, quando foi observado o direito ao recebimento, em outubro de 2023.\nAo proceder com a emissão de empenho, considerando que o orçamento do referido ano consignava crédito próprio, com saldo suficiente para atendê-los, os benefícios foram classificados contabilmente como',
      alternativas: [
        { letra: 'A', texto: 'despesa corrente.' },
        { letra: 'B', texto: 'despesa de capital.' },
        { letra: 'C', texto: 'despesa de exercícios anteriores.' },
        { letra: 'D', texto: 'despesa extraordinária.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gabarito oficial: C (despesa de exercícios anteriores — DEA). Nos termos do Art. 37 da Lei nº 4.320/64 e do MCASP, despesas de exercícios encerrados para as quais o orçamento respectivo consignava crédito próprio com saldo suficiente, mas que não se tenham processado na época própria (e portanto não foram empenhadas nem inscritas em Restos a Pagar), podem ser pagas à conta de Despesas de Exercícios Anteriores (elemento 92).',
    },
    {
      id: 'cfc241-q44',
      numero: 44,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Nas eleições realizadas em outubro de 2022, uma escola do setor público funcionou como seção eleitoral para a realização da votação. A escola geralmente recebe R$ 5.000 ao ceder o seu espaço para a realização de outras atividades, no entanto, como se tratava de eleições, a escola cobrou R$ 4.500.\nEm outubro de 2022, a escola reconheceu uma receita',
      alternativas: [
        { letra: 'A', texto: 'com contraprestação de R$ 4.500.' },
        { letra: 'B', texto: 'com contraprestação de R$ 5.000.' },
        { letra: 'C', texto: 'sem contraprestação de R$ 4.500.' },
        { letra: 'D', texto: 'sem contraprestação de R$ 5.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (com contraprestação de R$ 4.500). De acordo com a NBC TSP 02 (Receita de Transação com Contraprestação), caracteriza-se transação com contraprestação quando a entidade fornece serviço/cessão de espaço e recebe diretamente em troca valor aproximadamente igual ao de mercado (R$ 4.500 vs. R$ 5.000), mensurada pelo valor justo da contraprestação recebida ou a receber (R$ 4.500).',
    },
    {
      id: 'cfc241-q45',
      numero: 45,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'Em relação às despesas orçamentárias, avalie se as despesas a seguir são classificadas como despesas correntes:\nI. Despesas de custeio.\nII. Investimentos.\nIII. Inversões Financeiras.\n\nEstá correto o que se apresenta em',
      alternativas: [
        { letra: 'A', texto: 'I, apenas.' },
        { letra: 'B', texto: 'I e II, apenas.' },
        { letra: 'C', texto: 'I e III, apenas.' },
        { letra: 'D', texto: 'II e III, apenas.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A (I, apenas). Conforme o Art. 12 da Lei nº 4.320/64, Despesas Correntes dividem-se em Despesas de Custeio e Transferências Correntes. Já Investimentos (II), Inversões Financeiras (III) e Transferências de Capital pertencem à categoria econômica Despesas de Capital.',
    },
    {
      id: 'cfc241-q46',
      numero: 46,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'governanca-compliance',
      enunciado:
        'No ambiente empresarial, é cada vez mais relevante a criação de regras claras e de consciência sobre a importância do combate às irregularidades e aos desvios de conduta. Uma cultura de integridade é pautada por ética e transparência nos negócios e nas relações de trabalho e se baseia em um conjunto de regras, normas, políticas, processos e ferramentas voltado a prevenir, detectar e corrigir eventuais desvios. Além disso, deve-se incentivar a implantação de boas práticas de governança, programas de compliance, mecanismos de gerenciamento de riscos e controles internos.\nEm relação ao tema, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.\n( ) A governança corporativa se resume em mitigar prejuízos causados pelos conflitos de interesses entre acionistas e gestores.\n( ) O compliance é o instrumento de comprovação de aderência a normas e requerimentos estabelecidos, tanto o alinhamento a regras internas como o atendimento a normas externas decorrentes de leis e regulamentos.\n( ) Risco de compliance é o risco de sanções legais ou regulatórias, perdas financeiras ou danos reputacionais, medidas administrativas ou criminais aplicadas à empresa, decorrentes da falta de cumprimento de disposições legais, regulamentares, normas, autorregulações, padrões técnicos ou códigos de conduta.\n( ) Assédios, bullying, discriminação, conduta trabalhista ilícita e outros tipos de comportamentos abusivos não causam danos à reputação da empresa, ao clima organizacional e aos colaboradores, nem geram impacto nos resultados.\n\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'V – F – F – F.' },
        { letra: 'B', texto: 'F – V – V – V.' },
        { letra: 'C', texto: 'F – F – V – V.' },
        { letra: 'D', texto: 'F – V – V – F.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D (F – V – V – F). A 1ª é Falsa porque a governança corporativa não se resume ao conflito acionistas-gestores, abrangendo transparência, equidade, prestação de contas, responsabilidade corporativa e geração de valor para todas as partes interessadas. A 2ª e a 3ª são Verdadeiras (definições corretas de compliance e risco de compliance). A 4ª é Falsa, pois assédios e condutas abusivas geram graves danos reputacionais, climáticos, jurídicos e financeiros.',
    },
    {
      id: 'cfc241-q47',
      numero: 47,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Joaquim, auditor renomado, foi consultado pela firma de auditoria Novos Auditores ABC, com a seguinte problemática: ao realizarem a análise do Balanço Patrimonial de um de seus clientes, foi constatado um valor substancial de Fornecedores em seu Passivo em todos os meses, caracterizando um acordo firmado de maneira recorrente; apesar disso, não foi encontrado na documentação de seu cliente o contrato que assegurasse essa relação contratual.\nDe acordo com a NBC TA 500 – EVIDÊNCIA DE AUDITORIA, nessa situação hipotética, assinale o procedimento mais adequado que Joaquim deveria indicar à firma Novos Auditores ABC, para que eles confirmassem tal relação.',
      alternativas: [
        { letra: 'A', texto: 'Observação.' },
        { letra: 'B', texto: 'Recálculo.' },
        { letra: 'C', texto: 'Análise Recombinante.' },
        { letra: 'D', texto: 'Confirmação Externa.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D (Confirmação Externa). Segundo a NBC TA 500 e a NBC TA 505, a confirmação externa (circularização) consiste na obtenção de resposta escrita diretamente de terceiro independente (neste caso, o fornecedor) confirmando saldos, termos contratuais e obrigações — procedimento mais confiável quando falta documentação interna.',
    },
    {
      id: 'cfc241-q48',
      numero: 48,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-opinioes-enfase',
      enunciado:
        'Com base na NBC TA 705 – MODIFICAÇÕES NA OPINIÃO DO AUDITOR INDEPENDENTE, o tipo de parecer que o Auditor deve emitir quando, tendo obtido evidência de auditoria apropriada e suficiente, conclui que as distorções, individualmente ou em conjunto, são relevantes e generalizadas para as demonstrações contábeis é',
      alternativas: [
        { letra: 'A', texto: 'a opinião com ressalva.' },
        { letra: 'B', texto: 'a opinião adversa.' },
        { letra: 'C', texto: 'a abstenção de opinião.' },
        { letra: 'D', texto: 'o parágrafo de ênfase.' },
      ],
      gabarito: 'B',
      explicacao:
        'Gabarito oficial: B (a opinião adversa). Pela matriz da NBC TA 705 (item 8), quando o auditor obtém evidência apropriada e suficiente e conclui que as distorções são relevantes E generalizadas, deve expressar Opinião Adversa. Se fossem relevantes mas não generalizadas, seria Com Ressalva; se não obtivesse evidência com efeitos relevantes e generalizados, seria Abstenção.',
    },
    {
      id: 'cfc241-q49',
      numero: 49,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Acerca dos procedimentos periciais, julgue as afirmativas a seguir, considerando as disposições da NBC TP 01 (R1) – PERÍCIA CONTÁBIL:\nI. Indagação é a busca de informações mediante entrevista com conhecedores do objeto ou de fato relacionado à perícia.\nII. Arbitramento é a determinação de valores e quantidades ou a solução de controvérsia por critério técnico-científico.\nIII. Vistoria é a análise de livros, registros de transações e documentos.\n\nEstá correto apenas o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'II.' },
        { letra: 'B', texto: 'I e III.' },
        { letra: 'C', texto: 'III.' },
        { letra: 'D', texto: 'I e II.' },
      ],
      gabarito: 'D',
      explicacao:
        'Gabarito oficial: D (I e II). Segundo a NBC TP 01 (R1), Indagação (I) e Arbitramento (II) estão definidos corretamente. Já o item III está incorreto porque a análise de livros, registros de transações e documentos corresponde ao EXAME (enquanto a Vistoria é a diligência que objetiva a verificação e a constatação de situação, coisa ou fato, de forma circunstancial).',
    },
    {
      id: 'cfc241-q50',
      numero: 50,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'No que tange ao conceito de honorários da perícia contábil, é correto afirmar, com base na NBC PP 01 (R1) – PERITO CONTÁBIL, que',
      alternativas: [
        { letra: 'A', texto: 'os honorários periciais fixados ou arbitrados e não quitados podem ser executados, judicialmente, pelo perito em conformidade com os dispositivos do Código de Processo Civil.' },
        { letra: 'B', texto: 'ainda que a perícia seja considerada inconclusiva ou ineficiente, não há hipótese prevista em lei que determine a devolução parcial ou total dos valores recebidos.' },
        { letra: 'C', texto: 'o perito nomeado pode requerer a liberação de até 30% dos honorários depositados, quando julgar necessário para o custeio antes do início dos trabalhos.' },
        { letra: 'D', texto: 'na elaboração da proposta de honorários, o perito deve considerar, entre outros fatores: quem será o magistrado da causa; quem são as partes da causa; a complexidade da matéria e o prazo estabelecido para o recebimento dos honorários.' },
      ],
      gabarito: 'A',
      explicacao:
        'Gabarito oficial: A. Segundo a NBC PP 01 (R1) e o CPC (Art. 515, V), os honorários periciais fixados ou arbitrados judicialmente constituem título executivo e podem ser executados pelo perito se não quitados. Erros das demais: (B) o CPC prevê restituição/redução se o trabalho for inconclusivo ou deficiente; (C) o levantamento antecipado autorizado pelo juiz é de até 50% (não 30%); (D) quem é o magistrado ou as partes não compõe critérios éticos de precificação de honorários.',
    },
  ],
};
