import { Exam } from '../../types/study';

export const EXAM_CFC_2026_2: Exam = {
  id: 'exam-cfc-2026-2',
  titulo: 'Exame de Suficiência CFC 2026.2 (Tipo 1 — Oficial)',
  banca: 'FGV Conhecimento · CFC',
  ano: 2026,
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Prova objetiva oficial completa do Exame de Suficiência 2026.2 (50 questões — Caderno Tipo 1), com gabarito definitivo oficial (incluindo alteração da questão 32) e explicação comentada de cada questão.',
  pdfProvaUrl: '/assets/aistudio/contador-cns001-tipo-1_7bd84458.pdf',
  pdfGabaritoUrl:
    '/assets/aistudio/conselho-federal-de-contabilidade-cfc-exame-de-suficiencia-022026_d50e076f.pdf',
  questoes: [
    {
      id: 'cfc262-q01',
      numero: 1,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Nas frases abaixo foram feitas substituições, mantendo-se o mesmo sentido original. Assinale a opção em que a modificação não está adequada por alterar esse sentido original.',
      alternativas: [
        { letra: 'A', texto: 'A música é a alma da geometria / A música é a essência da geometria.' },
        {
          letra: 'B',
          texto:
            'Somente por meio do amor o homem pode ser liberado de si mesmo / Por meio do amor somente o homem pode ser liberado de si mesmo.',
        },
        {
          letra: 'C',
          texto:
            'O amor é a capacidade de perceber o semelhante no dessemelhante / O amor é a capacidade de percepção do semelhante no dessemelhante.',
        },
        {
          letra: 'D',
          texto:
            'Todas as paixões nos fazem cometer erros / Todas as paixões fazem que cometamos erros.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Na alternativa B, o deslocamento do advérbio restritivo "somente" altera o foco semântico: na frase original restringe-se o meio ("somente por meio do amor"); na reescrita restringe-se o agente ("somente o homem"). Nas demais opções (A, C e D), a substituição preserva o sentido original.',
    },
    {
      id: 'cfc262-q02',
      numero: 2,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado: 'Assinale a única frase abaixo que se mostra gramaticalmente correta.',
      alternativas: [
        { letra: 'A', texto: 'A polícia interviu na briga entre as torcidas, após o jogo.' },
        { letra: 'B', texto: 'Compras à crédito podem trazer problemas futuros.' },
        { letra: 'C', texto: 'Haviam muitos carros abandonados na estrada por causa dos desabamentos.' },
        { letra: 'D', texto: 'Para mim, trabalhar é uma atividade prazerosa.' },
      ],
      gabarito: 'D',
      explicacao:
        'Em D, "Para mim" é complemento/termo isolado por vírgula e "trabalhar" é o sujeito oracional de "é" — construção perfeitamente correta. Erros nas demais: (A) o verbo intervir conjuga-se como vir ("interveio", não "interviu"); (B) não ocorre crase antes de substantivo masculino ("a crédito"); (C) o verbo haver no sentido de existir é impessoal e fica no singular ("Havia muitos carros").',
    },
    {
      id: 'cfc262-q03',
      numero: 3,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Um empréstimo no valor de R$ 500.000,00 será quitado segundo o Sistema de Amortização Constante (SAC). O contrato estabelece um prazo de 40 meses para a quitação, com parcelas mensais, postecipadas e juros fixos de 2% ao mês, incidentes sobre o saldo devedor remanescente do período imediatamente anterior. Sabe-se que uma das parcelas mensais terá valor de R$ 18.250,00. Desconsiderando-se quaisquer encargos adicionais, tais como IOF, seguros, moras e taxas, é correto concluir que esse é o valor do',
      alternativas: [
        { letra: 'A', texto: '17º pagamento.' },
        { letra: 'B', texto: '18º pagamento.' },
        { letra: 'C', texto: '19º pagamento.' },
        { letra: 'D', texto: '20º pagamento.' },
      ],
      gabarito: 'B',
      explicacao:
        'No SAC, a amortização mensal fixa é R$ 500.000 ÷ 40 = R$ 12.500,00. Se a prestação é R$ 18.250,00, os juros dessa parcela são R$ 18.250 − R$ 12.500 = R$ 5.750,00. Como os juros são de 2% sobre o saldo devedor anterior, o saldo anterior era R$ 5.750 ÷ 0,02 = R$ 287.500,00. Logo, já haviam sido amortizados R$ 500.000 − R$ 287.500 = R$ 212.500,00, correspondendo a 212.500 ÷ 12.500 = 17 parcelas pagas. Portanto, trata-se do 18º pagamento.',
    },
    {
      id: 'cfc262-q04',
      numero: 4,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Ao encerrar o exercício social, o contador de uma empresa identificou um excedente temporário de caixa no valor de R$ 25.000,00. A diretoria autorizou a aplicação desse valor em um investimento financeiro remunerado à taxa de 8% ao ano, sob o regime de juros compostos. Se o recurso permanecer aplicado por 2 anos, sem aportes ou resgates intermediários, o montante acumulado ao final do período de aplicação será de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 26.000,00.' },
        { letra: 'B', texto: 'R$ 27.000,00.' },
        { letra: 'C', texto: 'R$ 28.160,00.' },
        { letra: 'D', texto: 'R$ 29.160,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Aplicando a fórmula de juros compostos M = C × (1 + i)^n: M = 25.000 × (1,08)² = 25.000 × 1,1664 = R$ 29.160,00.',
    },
    {
      id: 'cfc262-q05',
      numero: 5,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Em observância às formalidades constitucionais e legais aplicáveis à espécie, a autarquia Alfa publicou edital de licitação visando à celebração de futuro contrato administrativo. Busca-se, assim, a prestação de serviços públicos de forma descentralizada e especializada, em atendimento ao interesse público primário. Nesse cenário, considerando as disposições da Constituição Federal e o entendimento doutrinário dominante, é correto afirmar que a autarquia Alfa, por se tratar de uma pessoa jurídica de direito',
      alternativas: [
        { letra: 'A', texto: 'privado integrante da Administração Direta, teve a sua criação autorizada por lei específica.' },
        { letra: 'B', texto: 'público integrante da Administração Direta, teve a sua criação autorizada por lei específica.' },
        { letra: 'C', texto: 'público integrante da Administração Indireta, foi criada por lei específica.' },
        { letra: 'D', texto: 'privado integrante da Administração Indireta, foi criada por lei específica.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o art. 37, XIX, da Constituição Federal, a autarquia é pessoa jurídica de direito PÚBLICO, integrante da Administração INDIRETA, sendo CRIADA diretamente por lei específica (e não apenas autorizada, como ocorre com empresas públicas e sociedades de economia mista).',
    },
    {
      id: 'cfc262-q06',
      numero: 6,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Após a observância do contraditório e da ampla defesa, como consectários do devido processo legal, a autoridade pública competente, no âmbito da autarquia Alfa, editou ato administrativo punitivo em detrimento de Lucas, servidor público estatutário, a ele aplicando a sanção administrativa de suspensão, em razão de infração funcional outrora praticada. Nesse cenário, considerando o entendimento doutrinário dominante, é correto afirmar que a infração funcional praticada por Lucas é',
      alternativas: [
        { letra: 'A', texto: 'a finalidade do ato administrativo punitivo.' },
        { letra: 'B', texto: 'o motivo do ato administrativo punitivo.' },
        { letra: 'C', texto: 'o objeto do ato administrativo punitivo.' },
        { letra: 'D', texto: 'o móvel do ato administrativo punitivo.' },
      ],
      gabarito: 'B',
      explicacao:
        'Nos elementos do ato administrativo, o MOTIVO corresponde ao pressuposto de fato e de direito que justifica a prática do ato — no caso, a infração funcional cometida pelo servidor. O objeto é a própria sanção de suspensão e a finalidade é o atendimento ao interesse público/disciplina administrativa.',
    },
    {
      id: 'cfc262-q07',
      numero: 7,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Ao analisar o teor da Constituição Federal, João, estudante, constatou que determinado princípio foi nela incluído por meio da Emenda Constitucional nº 19/1998, com o objetivo de substituir a Administração Pública burocrática pela Administração Pública gerencial. A ideia por trás desse princípio está intimamente relacionada com a necessidade de efetivação célere das finalidades públicas elencadas no ordenamento jurídico. Nesse cenário, considerando as disposições da Constituição Federal e o entendimento doutrinário dominante, é correto afirmar que se está fazendo referência ao princípio da',
      alternativas: [
        { letra: 'A', texto: 'impessoalidade.' },
        { letra: 'B', texto: 'moralidade.' },
        { letra: 'C', texto: 'legalidade.' },
        { letra: 'D', texto: 'eficiência.' },
      ],
      gabarito: 'D',
      explicacao:
        'A Emenda Constitucional nº 19/1998 (Reforma Administrativa) inseriu expressamente o princípio da EFICIÊNCIA no caput do art. 37 da Constituição Federal, completando os cinco princípios expressos (LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência).',
    },
    {
      id: 'cfc262-q08',
      numero: 8,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'A empresa Horizonte Ltda. enfrenta dificuldades financeiras e seus gestores solicitam ao contador que elabore relatórios financeiros para fins gerais "menos detalhados" para evitar questionamentos de credores e investidores. Considerando o papel da Contabilidade na sociedade e as disposições da NBC PG 01 – CÓDIGO DE ÉTICA PROFISSIONAL DO CONTADOR e da NBC PG 100 (R1) – CUMPRIMENTO DO CÓDIGO, DOS PRINCÍPIOS FUNDAMENTAIS E DA ESTRUTURA CONCEITUAL, a atuação adequada do profissional deve refletir o princípio de que a Contabilidade',
      alternativas: [
        { letra: 'A', texto: 'serve exclusivamente como instrumento interno de controle gerencial.' },
        {
          letra: 'B',
          texto:
            'atende prioritariamente aos interesses dos administradores da entidade, o que gera a necessidade de se balancear função social com interesses financeiros.',
        },
        { letra: 'C', texto: 'deve adaptar o nível de transparência das informações à conveniência da administração.' },
        {
          letra: 'D',
          texto:
            'tem a função social de produzir informações úteis, fidedignas e transparentes para os diversos usuários, preservando o interesse público e a confiança na profissão contábil.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Pela NBC PG 01 e NBC PG 100 (R1), a responsabilidade do profissional da contabilidade não é atender exclusivamente às conveniências do cliente ou empregador, mas agir no interesse público, garantindo integridade, objetividade e transparência nas informações financeiras.',
    },
    {
      id: 'cfc262-q09',
      numero: 9,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Durante procedimento de fiscalização do CRC, verificou-se que um contador responsável técnico delegava integralmente a execução de serviços contábeis a terceiros não registrados, assinando posteriormente as demonstrações sem revisão técnica adequada. O contador alegava que a responsabilidade era apenas contratual perante o cliente. Considerando a Resolução CFC nº 1.612/2021 – REGULAMENTO GERAL DOS CONSELHOS DE CONTABILIDADE, a NBC PG 01 e a NBC PG 100 (R1), a conduta profissional adequada reconhece que a responsabilidade técnica é',
      alternativas: [
        {
          letra: 'A',
          texto:
            'pessoal e indelegável, limitada ao vínculo contratual firmado com o cliente, exigindo supervisão efetiva, observância das normas profissionais e cooperação com a fiscalização para preservar o interesse público.',
        },
        {
          letra: 'B',
          texto:
            'pessoal e delegável, exigindo supervisão seletiva, observância das normas profissionais e alinhamento automático com a fiscalização na preservação dos interesses particulares.',
        },
        {
          letra: 'C',
          texto:
            'impessoal e delegável, exigindo supervisão seletiva, inobservância das normas profissionais e embate com a fiscalização a respeito do interesse público.',
        },
        {
          letra: 'D',
          texto:
            'pessoal e indelegável, exigindo supervisão efetiva, observância das normas profissionais e cooperação com a fiscalização para preservar o interesse público.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'A responsabilidade técnica do contador é pessoal e indelegável — não se limita ao contrato privado com o cliente (o que torna a alternativa A incorreta), abrangendo dever ético-legal perante a sociedade, supervisão efetiva dos trabalhos e cooperação com a fiscalização do sistema CFC/CRCs.',
    },
    {
      id: 'cfc262-q10',
      numero: 10,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'O contador Marcos atua como Perito Contábil inscrito no CNPC. Em um ano-calendário, cumpriu 35 pontos de Educação Profissional Continuada (EPC), sendo 10 na diretriz de aquisição de conhecimento. Acreditando estar regular, inseriu seus comprovantes no sistema Web EPC do Conselho Federal de Contabilidade, no dia 20 de fevereiro do exercício subsequente. Nesse caso, com base na NBC PG 12 (R5) – EDUCAÇÃO PROFISSIONAL CONTINUADA, avalie se cada afirmativa a seguir é verdadeira (V) ou falsa (F).\n( ) A submissão à Educação Profissional Continuada é facultativa para Marcos, pois a obrigatoriedade normativa restringe-se aos auditores independentes e responsáveis técnicos.\n( ) A pontuação alcançada por Marcos foi insuficiente, uma vez que a norma exige, no mínimo, 40 pontos anuais, sendo obrigatoriamente 12 pontos em aquisição de conhecimento.\n( ) O envio da comprovação documental no sistema Web EPC foi intempestivo, visto que o prazo máximo determinado pela regulamentação é até 31 de janeiro do exercício subsequente.\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'F – V – V.' },
        { letra: 'B', texto: 'V – F – F.' },
        { letra: 'C', texto: 'F – F – V.' },
        { letra: 'D', texto: 'V – V – F.' },
      ],
      gabarito: 'A',
      explicacao:
        '1ª (F): Peritos inscritos no CNPC também estão obrigados ao cumprimento da EPC (não é facultativa). 2ª (V): A NBC PG 12 exige no mínimo 40 pontos anuais, com pelo menos 12 pontos na diretriz de aquisição de conhecimento (Marcos cumpriu apenas 35 e 10). 3ª (V): O prazo máximo para prestação de contas no Web EPC é 31 de janeiro do ano subsequente (logo, 20 de fevereiro foi intempestivo). Sequência: F – V – V.',
    },
    {
      id: 'cfc262-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'Em março de 2026, uma sociedade empresária publicou as suas demonstrações contábeis referentes a 31/12/2025. De acordo com a NBC TG ESTRUTURA CONCEITUAL – ESTRUTURA CONCEITUAL PARA RELATÓRIO FINANCEIRO, as demonstrações contábeis são elaboradas para um período de tempo específico (período de relatório), para ajudar os usuários a identificar e avaliar mudanças e tendências e também',
      alternativas: [
        { letra: 'A', texto: 'calculam os principais indicadores de análise contábil.' },
        { letra: 'B', texto: 'apresentam projeções para, pelo menos, o exercício seguinte.' },
        { letra: 'C', texto: 'reproduzem as normas contábeis relacionadas a cada ponto apresentado.' },
        { letra: 'D', texto: 'fornecem informações comparativas de, pelo menos, um período de relatório anterior.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o item 3.5 da NBC TG Estrutura Conceitual, para ajudar os usuários a identificar e avaliar mudanças e tendências, as demonstrações contábeis também fornecem informações comparativas de, pelo menos, um período de relatório anterior.',
    },
    {
      id: 'cfc262-q12',
      numero: 12,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Com base nos conceitos de ativos, passivos, receitas e despesas e dos critérios necessários para reconhecimento apresentados na NBC TG ESTRUTURA CONCEITUAL, assinale a afirmativa correta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'A receita deve ser reconhecida quando o cliente realiza o pedido para a realização de um determinado serviço, com contrapartida em Contas a Receber de Clientes.',
        },
        {
          letra: 'B',
          texto: 'A distribuição de dividendos deve ser reconhecida como despesa financeira no resultado, em contrapartida ao passivo ou caixa.',
        },
        { letra: 'C', texto: 'O aumento de capital gera o reconhecimento de receitas em contrapartida ao registro em caixa.' },
        {
          letra: 'D',
          texto:
            'O custo das mercadorias vendidas deve ser reconhecido quando ocorre a transferência de controle das mercadorias ao cliente, com a baixa dos estoques no ativo.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'O CMV (despesa) é reconhecido no momento da transferência de controle das mercadorias ao cliente, simultaneamente à baixa do estoque e ao reconhecimento da receita. (A) Pedido não gera receita; (B) Dividendos são distribuição de lucro no PL, não despesa; (C) Aumento de capital é transação com sócios no PL, não receita.',
    },
    {
      id: 'cfc262-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'Uma companhia S.A. realizou recentemente sua oferta pública inicial de ações (IPO) e passou a negociar seus papéis em Bolsa de Valores. Em uma reunião do conselho de administração, o diretor de relações com investidores destacou a importância do relatório financeiro para fins gerais, afirmando que ele deve atender às necessidades informacionais dos diversos usuários externos da companhia. Durante a reunião, foram apresentadas algumas afirmações sobre o objetivo do relatório financeiro para fins gerais. Considerando-se os preceitos da NBC TG ESTRUTURA CONCEITUAL, é correto afirmar que',
      alternativas: [
        { letra: 'A', texto: 'o relatório financeiro para fins gerais destina-se a apresentar o valor de mercado da entidade que reporta.' },
        {
          letra: 'B',
          texto: 'a administração da companhia depende das informações do relatório financeiro para fins gerais para basear suas decisões estratégicas.',
        },
        {
          letra: 'C',
          texto:
            'o relatório financeiro para fins gerais fornece todas as informações de que necessitam investidores, credores por empréstimos e administradores da companhia para a tomada de decisões.',
        },
        {
          letra: 'D',
          texto:
            'o objetivo do relatório financeiro para fins gerais é fornecer informações úteis a investidores, credores por empréstimos e outros credores, existentes e potenciais, para decisões sobre o fornecimento de recursos à entidade.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'É a redação literal do item 1.2 da NBC TG Estrutura Conceitual. Os relatórios para fins gerais não exibem o valor de mercado da entidade (A errada), a administração possui acesso direto às informações internas (B errada) e eles não fornecem todas as informações de que os usuários precisam (C errada).',
    },
    {
      id: 'cfc262-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'eventos-subsequentes',
      enunciado:
        'Uma empresa S.A. tem como objeto a lavra, o processamento, o comércio e o transporte de petróleo proveniente de poço. Após o encerramento do exercício social de 2025, em 31/12/2025, e antes da data de autorização para emissão das demonstrações contábeis, uma plataforma de petróleo da empresa pegou fogo, gerando danos significativos ao ativo imobilizado. Considerando-se as informações apresentadas e os preceitos da NBC TG 24 (R2) – EVENTO SUBSEQUENTE, o incêndio',
      alternativas: [
        { letra: 'A', texto: 'deve ser desconsiderado como um evento subsequente, pois ocorreu fora do período contábil de 2025.' },
        { letra: 'B', texto: 'deve ser desconsiderado nas demonstrações contábeis, pois ainda não houve baixa da plataforma incendiada.' },
        {
          letra: 'C',
          texto: 'é um evento subsequente que representa condição surgida após a data-base, devendo ser divulgado em nota explicativa.',
        },
        {
          letra: 'D',
          texto: 'é um evento subsequente que exige ajuste nas demonstrações contábeis, pois evidencia uma condição existente na data-base.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Pela NBC TG 24 (R2), um incêndio ocorrido após 31/12/2025 e antes da autorização para emissão das demonstrações é um evento subsequente que NÃO origina ajuste, pois refere-se a condição surgida após o período contábil — por ser material, deve ser divulgado em nota explicativa.',
    },
    {
      id: 'cfc262-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'A empresa Cargas ABC S.A. possui em seu Ativo Imobilizado um veículo utilizado para entregas. Ao final do exercício de 2025, a empresa realizou o teste de recuperabilidade (impairment) para esse Ativo. O contador da empresa levantou as seguintes informações:\n• Valor Contábil (após depreciação): R$ 150.000,00.\n• Valor Justo Líquido de despesas de venda: R$ 130.000,00.\n• Valor em uso: R$ 145.000,00.\nCom base nas disposições da NBC TG 01 (R4) – REDUÇÃO AO VALOR RECUPERÁVEL DE ATIVOS, o procedimento correto a ser adotado pela empresa é',
      alternativas: [
        {
          letra: 'A',
          texto: 'reconhecer uma perda por desvalorização no valor de R$ 20.000,00, pois o valor de venda é o menor dentre os valores apresentados.',
        },
        { letra: 'B', texto: 'não reconhecer nenhuma perda, pois o valor recuperável, de R$ 145.000,00, é maior do que o valor de venda.' },
        {
          letra: 'C',
          texto: 'reconhecer uma perda por desvalorização no valor de R$ 5.000,00, para ajustar o valor contábil ao valor recuperável.',
        },
        { letra: 'D', texto: 'ajustar o valor do ativo para R$ 130.000,00, em observância ao princípio da prudência.' },
      ],
      gabarito: 'C',
      explicacao:
        'O Valor Recuperável é o MAIOR entre o Valor Justo Líquido de despesas de venda (R$ 130.000) e o Valor em Uso (R$ 145.000), portanto R$ 145.000,00. Como o Valor Contábil (R$ 150.000) supera o Valor Recuperável (R$ 145.000), reconhece-se perda por impairment de R$ 150.000 − R$ 145.000 = R$ 5.000,00.',
    },
    {
      id: 'cfc262-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'A Indústria Metalúrgica Aço S.A. adquiriu uma nova máquina para sua linha de produção. Durante o processo de aquisição e instalação, a empresa incorreu nos seguintes gastos:\n• Preço de compra da máquina: R$ 200.000,00.\n• Gastos com frete e seguro para transporte até a fábrica: R$ 10.000,00.\n• Gastos com a preparação do local e fundação para instalação da máquina: R$ 15.000,00.\n• Treinamento dos funcionários para operar a nova máquina: R$ 5.000,00.\n• Gastos com testes para verificar se o equipamento está funcionando adequadamente: R$ 3.000,00.\nCom base nas disposições da NBC TG 27 (R4) – ATIVO IMOBILIZADO, o valor total que deve ser reconhecido inicialmente no Ativo da empresa referente a essa máquina é de',
      alternativas: [
        { letra: 'A', texto: 'R$ 228.000,00.' },
        { letra: 'B', texto: 'R$ 233.000,00.' },
        { letra: 'C', texto: 'R$ 200.000,00.' },
        { letra: 'D', texto: 'R$ 210.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pela NBC TG 27 (R4), integram o custo inicial do imobilizado: Preço de compra (R$ 200.000) + Frete e seguro (R$ 10.000) + Preparação do local e fundação (R$ 15.000) + Testes de funcionamento (R$ 3.000) = R$ 228.000,00. O treinamento de funcionários (R$ 5.000) NÃO integra o custo do ativo, sendo despesa do período.',
    },
    {
      id: 'cfc262-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Uma empresa adquiriu uma marca com vida útil considerada indefinida, um software com vida útil definida e máquinas industriais. Considerando o que estabelecem a NBC TG 01 (R4) – REDUÇÃO AO VALOR RECUPERÁVEL DE ATIVOS, a NBC TG 04 (R4) – ATIVO INTANGÍVEL e a NBC TG 27 (R4) – ATIVO IMOBILIZADO, assinale a opção que apresenta o tratamento contábil correto para o caso.',
      alternativas: [
        {
          letra: 'A',
          texto: 'A empresa inicia a amortização dos intangíveis apenas quando obtém a propriedade legal, mesmo que já esteja utilizando esses ativos.',
        },
        {
          letra: 'B',
          texto: 'A empresa amortiza a marca de vida útil indefinida a uma taxa anual fixa de 10%, por não ser possível estimar sua vida útil econômica.',
        },
        {
          letra: 'C',
          texto: 'A empresa não amortiza a marca de vida útil indefinida, mas realiza anualmente o teste de redução ao valor recuperável desse ativo.',
        },
        {
          letra: 'D',
          texto: 'A empresa utiliza as taxas de depreciação definidas pela legislação fiscal para registrar a depreciação das máquinas nas demonstrações contábeis societárias.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC TG 04 e a NBC TG 01, ativo intangível com vida útil indefinida não deve ser amortizado, mas submetido anualmente ao teste de impairment. (A) Amortização inicia quando disponível para uso; (B) Vida útil indefinida não é amortizada; (D) Depreciação societária segue vida útil econômica, não taxas fiscais.',
    },
    {
      id: 'cfc262-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'A Sociedade Empresária "A" adquiriu mercadorias para revenda à vista pelo valor bruto de R$ 100.000,00, indicado na nota fiscal do fornecedor. Nessa operação, considere as seguintes informações para a empresa compradora:\n• ICMS (imposto recuperável) incluído na nota fiscal: R$ 18.000,00.\n• Frete para transporte das mercadorias até a empresa, pago pela Sociedade Empresária "A": R$ 4.000,00.\nConsiderando as regras da NBC TG 16 (R2) – ESTOQUES, o valor inicial a ser registrado na conta de Estoques é de',
      alternativas: [
        { letra: 'A', texto: 'R$ 86.000,00.' },
        { letra: 'B', texto: 'R$ 100.000,00.' },
        { letra: 'C', texto: 'R$ 82.000,00.' },
        { letra: 'D', texto: 'R$ 104.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pela NBC TG 16 (R2), excluem-se os tributos recuperáveis e somam-se os gastos de transporte pagos pelo comprador: R$ 100.000,00 − R$ 18.000,00 (ICMS recuperável) + R$ 4.000,00 (frete) = R$ 86.000,00.',
    },
    {
      id: 'cfc262-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'O Departamento jurídico da Empresa Ltda. apresentou parecer acerca dos seguintes casos que envolvem situações jurídicas e fiscais em andamento:\n• CASO 1: Autuação Fiscal: Auto de infração recebido do fisco Federal. A probabilidade de perda é avaliada como PROVÁVEL, sendo possível fazer uma estimativa confiável do valor.\n• CASO 2: Ação Cível: Processo movido por um cliente por danos morais. A probabilidade de perda é classificada como POSSÍVEL.\n• CASO 3: Processo Trabalhista: Ação judicial movida por um empregado. Os advogados da empresa classificam a perda como REMOTA.\nDe acordo com as informações do departamento jurídico da empresa e as determinações da NBC TG 25 (R2) – PROVISÕES, PASSIVOS CONTINGENTES E ATIVOS CONTINGENTES, assinale a opção correta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'CASO 1: Reconhecer a provisão no Passivo e divulgar em notas explicativas; CASO 2: Não reconhecer no Passivo, apenas divulgar como passivo contingente em nota explicativa; CASO 3: Não reconhecer e nem divulgar em notas explicativas.',
        },
        {
          letra: 'B',
          texto:
            'CASO 1: Não reconhecer no Passivo, apenas divulgar como passivo contingente em nota explicativa; CASO 2: Reconhecer provisão no Passivo; CASO 3: Não reconhecer no Passivo, apenas divulgar como passivo contingente em nota explicativa.',
        },
        {
          letra: 'C',
          texto:
            'CASO 1: Não reconhecer e nem divulgar em notas explicativas; CASO 2: Não reconhecer no Passivo, apenas divulgar como passivo contingente em nota explicativa; CASO 3: Reconhecer provisão no Passivo.',
        },
        {
          letra: 'D',
          texto:
            'CASO 1: Reconhecer a provisão no Passivo; CASO 2: Não reconhecer e nem divulgar em notas explicativas; CASO 3: Não reconhecer e nem divulgar em notas explicativas.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Regra clássica da NBC TG 25 (R2): Perda PROVÁVEL com estimativa confiável (Caso 1) → reconhece provisão no passivo e divulga em notas explicativas; Perda POSSÍVEL (Caso 2) → não reconhece no passivo, apenas divulga como passivo contingente em NE; Perda REMOTA (Caso 3) → não reconhece e nem divulga.',
    },
    {
      id: 'cfc262-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Relacione os conceitos de bases de mensuração do valor atual previstos na NBC TG ESTRUTURA CONCEITUAL para relatório financeiro, apresentados na primeira coluna, com seus respectivos significados, descritos na segunda coluna.\n1. Valor Justo  |  2. Valor em uso  |  3. Custo corrente  |  4. Valor de cumprimento\n( ) É o preço que seria recebido pela venda de ativo ou que seria pago pela transferência de passivo em transação ordenada entre participantes do mercado na data de mensuração.\n( ) É o valor presente do caixa, ou de outros recursos econômicos, que a entidade espera ser obrigada a transferir para cumprir a obrigação.\n( ) É o valor presente dos fluxos de caixa, ou outros benefícios econômicos, que a entidade espera obter do uso de ativo e de sua alienação final.\n( ) É a contraprestação que seria paga pelo ativo equivalente na data de mensuração mais os custos de transação que seriam incorridos nessa data, ou a contraprestação que seria recebida pelo passivo equivalente na data de mensuração menos os custos de transação que seriam incorridos nessa data.\nA relação correta, na ordem apresentada, é:',
      alternativas: [
        { letra: 'A', texto: '4 – 2 – 3 – 1.' },
        { letra: 'B', texto: '1 – 4 – 2 – 3.' },
        { letra: 'C', texto: '2 – 3 – 1 – 4.' },
        { letra: 'D', texto: '3 – 4 – 2 – 1.' },
      ],
      gabarito: 'B',
      explicacao:
        '1º parêntese: Valor Justo (1). 2º parêntese: Valor de cumprimento, voltado a passivos (4). 3º parêntese: Valor em uso, voltado a ativos (2). 4º parêntese: Custo corrente (3). Sequência correta: 1 – 4 – 2 – 3.',
    },
    {
      id: 'cfc262-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'folha-pagamento',
      enunciado:
        'Uma empresa comercial apresentou os seguintes dados e valores referentes à folha de pagamento de seus empregados do mês de agosto de 2026:\n• Salários Brutos: R$ 100.000,00, a serem pagos em setembro;\n• Contribuição Previdenciária retida dos empregados (INSS): R$ 11.000,00;\n• Imposto de Renda Retido na Fonte (IRRF): R$ 4.000,00.\nConsiderando exclusivamente essas informações, assinale a opção que apresenta corretamente o reconhecimento da apropriação dos salários e retenções no mês de agosto de 2026.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'Débito – Despesa com Salários (R$ 85.000,00); Débito – Passivo Circulante – INSS a Recolher (R$ 11.000,00); Débito – Passivo Circulante – IRRF a Recolher (R$ 4.000,00), e Crédito – Passivo Circulante – Salários a Pagar (R$ 100.000,00).',
        },
        {
          letra: 'B',
          texto:
            'Débito – Despesa com Salários (R$ 85.000,00); Débito – Despesa com INSS (R$ 11.000,00); Débito – Despesa com IRRF (R$ 4.000,00), e Crédito – Passivo não Circulante – Salários a Pagar (R$ 100.000,00).',
        },
        {
          letra: 'C',
          texto:
            'Débito – Passivo Circulante – Salários a Pagar (R$ 100.000,00); Crédito – Despesa com Salários (R$ 85.000,00); Crédito – Passivo Circulante – INSS a Recolher (R$ 11.000,00), e Crédito – Passivo Circulante – IRRF a Recolher (R$ 4.000,00).',
        },
        {
          letra: 'D',
          texto:
            'Débito – Despesa com Salários (R$ 100.000,00); Crédito – Passivo Circulante – Salários a Pagar (R$ 85.000,00); Crédito – Passivo Circulante – INSS a Recolher (R$ 11.000,00), e Crédito – Passivo Circulante – IRRF a Recolher (R$ 4.000,00).',
        },
      ],
      gabarito: 'D',
      explicacao:
        'A despesa com salários é apropriada pelo valor bruto (R$ 100.000,00 a débito). As retenções descontadas dos empregados (INSS R$ 11.000 e IRRF R$ 4.000) são creditadas como obrigações no Passivo Circulante, restando R$ 85.000,00 de Salários a Pagar no Passivo Circulante.',
    },
    {
      id: 'cfc262-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em junho de 2026, uma entidade contratou um professor externo para ministrar um curso sobre inteligência artificial a seus empregados, por R$ 12.000,00. O valor foi pago em três parcelas iguais, em junho, julho e agosto de 2026. Metade das aulas foi ministrada em junho, e o restante, em julho. De acordo com o Regime de Competência, a despesa com o professor na Demonstração do Resultado mensal da entidade, em 30/06/2026, foi',
      alternativas: [
        { letra: 'A', texto: 'zero.' },
        { letra: 'B', texto: 'R$ 4.000,00.' },
        { letra: 'C', texto: 'R$ 6.000,00.' },
        { letra: 'D', texto: 'R$ 12.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo Regime de Competência, a despesa acompanha a prestação do serviço (não o calendário de pagamentos). Como metade (50%) das aulas foi ministrada em junho, reconhece-se 50% × R$ 12.000,00 = R$ 6.000,00 em 30/06/2026.',
    },
    {
      id: 'cfc262-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'Em 31/12/2025, a Cia Gama reconheceu a distribuição de R$ 50.000,00 a título de dividendos mínimos obrigatórios. O valor foi pago aos acionistas da empresa em 2026. Ao analisar a Demonstração de Mutações do Patrimônio Líquido anual da Cia Gama, em 31/12/2025, pôde-se constatar que, em decorrência da distribuição dos dividendos obrigatórios, o total do patrimônio líquido',
      alternativas: [
        { letra: 'A', texto: 'diminuiu.' },
        { letra: 'B', texto: 'aumentou.' },
        { letra: 'C', texto: 'permaneceu o mesmo, assim como o saldo das contas.' },
        { letra: 'D', texto: 'permaneceu o mesmo, mas houve modificações nos saldos das contas.' },
      ],
      gabarito: 'A',
      explicacao:
        'O reconhecimento de dividendos mínimos obrigatórios debita Lucros Acumulados (no Patrimônio Líquido) e credita Dividendos a Pagar (no Passivo Circulante). Assim, em 31/12/2025 o total do Patrimônio Líquido diminuiu em R$ 50.000,00.',
    },
    {
      id: 'cfc262-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Em 01/01/2025, a Cia XYZ comprou um veículo para utilizar em seus negócios por R$ 50.000,00, à vista. Na data, a entidade planejava utilizar o veículo durante cinco anos. No entanto, em 31/12/2025, os gestores da Cia XYZ constataram que o veículo era pouco utilizado e o venderam por R$ 42.000,00, à vista. A Cia XYZ utiliza o método da linha reta para depreciar os seus ativos imobilizados e considera valor residual nulo. Considerando apenas esses fatos, em 31/12/2025, na Demonstração dos Fluxos de Caixa anual da entidade, a atividade de investimento',
      alternativas: [
        { letra: 'A', texto: 'gerou líquido R$ 2.000,00.' },
        { letra: 'B', texto: 'gerou líquido R$ 42.000,00.' },
        { letra: 'C', texto: 'consumiu líquido R$ 8.000,00.' },
        { letra: 'D', texto: 'consumiu líquido R$ 10.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'A DFC registra fluxos efetivos de caixa (a depreciação não afeta o caixa). Na atividade de investimento houve saída de R$ 50.000,00 (compra do veículo à vista) e entrada de R$ 42.000,00 (venda do veículo à vista), resultando em consumo líquido de caixa de R$ 8.000,00 (−50.000 + 42.000 = −8.000).',
    },
    {
      id: 'cfc262-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'Em 31/12/2025, a Cia. KMLK não apresentou, em sua Demonstração do Valor Adicionado, saldo no item "Valor Adicionado Recebido em Transferência". O fato de a empresa não apresentar valor nesse item pode indicar que a Cia. KMLK',
      alternativas: [
        { letra: 'A', texto: 'presta as suas atividades em imóvel próprio.' },
        { letra: 'B', texto: 'não possui investimento em controladas e coligadas.' },
        { letra: 'C', texto: 'não reconheceu perda de recuperabilidade de seus ativos.' },
        { letra: 'D', texto: 'tem todo o serviço realizado por mão de obra contratada.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na DVA (NBC TG 09), o item "Valor Adicionado Recebido em Transferência" inclui principalmente o Resultado de Equivalência Patrimonial (proveniente de investimentos em controladas e coligadas), além de receitas financeiras e aluguéis recebidos. A ausência de saldo pode indicar que a entidade não possui investimentos em controladas/coligadas.',
    },
    {
      id: 'cfc262-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'goodwill-cpc15',
      enunciado:
        'Em 31/12/2025, a Cia. Alfa apresentava os seguintes saldos em seu Balanço Patrimonial: Disponibilidades R$ 300.000,00; Capital Social R$ 300.000,00. Já a Cia. Beta apresentava os seguintes saldos: Disponibilidades R$ 12.000,00; Terrenos R$ 40.000,00; Capital Social R$ 52.000,00. Em 01/01/2026, a Cia. Alfa adquiriu 100% de participação na Cia. Beta por R$ 90.000,00, que corresponde ao valor justo dessa participação. Na data, foi avaliado que os terrenos tinham valor de mercado de R$ 45.000,00. Além disso, no processo de apropriação do preço pago, foi atribuído à marca da Cia. Beta um valor de R$ 18.000,00. Ainda, foi avaliado que a Cia. Beta possuía empregados bem treinados e com grande capacidade de geração de benefícios futuros. Assinale a opção que indica o goodwill reconhecido pela Cia. Alfa na data da compra, em seu Balanço Patrimonial, de acordo com a NBC TG 15 (R4) – COMBINAÇÃO DE NEGÓCIOS.',
      alternativas: [
        { letra: 'A', texto: 'R$ 15.000,00.' },
        { letra: 'B', texto: 'R$ 27.000,00.' },
        { letra: 'C', texto: 'R$ 33.000,00.' },
        { letra: 'D', texto: 'R$ 38.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Valor justo dos ativos identificáveis da Cia. Beta: Disponibilidades (R$ 12.000) + Terrenos a valor de mercado (R$ 45.000) + Marca identificável (R$ 18.000) = R$ 75.000,00 (a força de trabalho treinada não é um intangível separável). Logo, Goodwill = Preço pago (R$ 90.000) − Valor justo líquido (R$ 75.000) = R$ 15.000,00.',
    },
    {
      id: 'cfc262-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'A companhia Delta possuía, em 31/12/2025: numerário em caixa no valor de R$ 40.000,00; valores a receber no valor de R$ 10.000,00 referentes a vendas entregues; e patrimônio líquido no valor de R$ 50.000,00. Em janeiro de 2026, a diretoria da empresa aprovou a intenção de comprar novos equipamentos avaliados em R$ 30.000,00 no mês seguinte. Concomitantemente, a entidade firmou um contrato para serviços de manutenção, ainda não prestados, a terceiro, no valor de R$ 15.000,00. Nenhum valor foi recebido. Por fim, a contabilidade reconheceu uma dívida de R$ 25.000,00 referente à compra de matérias-primas que já foram recebidas no estoque. Avalie as afirmativas:\nI. O total de ativos da entidade soma R$ 80.000,00, uma vez que a intenção de aquisição futura dos equipamentos atende à definição normativa de recurso econômico presente controlado por evento passado.\nII. O passivo da entidade totaliza estritamente R$ 25.000,00, caracterizando-se como a única obrigação presente de transferir um recurso econômico resultante da ocorrência de um evento já passado.\nIII. O contrato de manutenção firmado eleva as obrigações para R$ 40.000,00, pois a assinatura documental por si só caracteriza o recebimento de benefícios econômicos e o surgimento de um passivo imediato.\nÀ luz das definições de ativos e passivos preconizadas pela NBC TG ESTRUTURA CONCEITUAL, está correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I e III, apenas.' },
        { letra: 'B', texto: 'III, apenas.' },
        { letra: 'C', texto: 'II, apenas.' },
        { letra: 'D', texto: 'I e II, apenas.' },
      ],
      gabarito: 'C',
      explicacao:
        'Item I (Falso): a mera intenção de compra futura (R$ 30.000) não é ativo; o ativo real soma Caixa 40k + Receber 10k + Estoques 25k = R$ 75.000. Item II (Verdadeiro): apenas a dívida pelas matérias-primas já recebidas (R$ 25.000) configura obrigação presente decorrente de evento passado. Item III (Falso): contrato ainda não executado por nenhuma das partes e sem adiantamento não gera passivo imediato.',
    },
    {
      id: 'cfc262-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'Ao longo de 2021, a Controladora Alfa vendeu mercadorias para sua controlada Beta por R$ 500.000,00. O custo das mercadorias era de R$ 350.000,00. Em 31/12/2021, 40% dessas mercadorias permaneciam em estoque na controlada. Na elaboração das demonstrações consolidadas de acordo com a NBC TG 36 (R3) – DEMONSTRAÇÕES CONSOLIDADAS, o lucro não realizado que deverá ser eliminado é de',
      alternativas: [
        { letra: 'A', texto: 'R$ 60.000,00.' },
        { letra: 'B', texto: 'R$ 90.000,00.' },
        { letra: 'C', texto: 'R$ 120.000,00.' },
        { letra: 'D', texto: 'R$ 150.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'O lucro total na operação intragrupo foi de R$ 500.000 − R$ 350.000 = R$ 150.000,00. Como 40% das mercadorias permaneceram em estoque na controlada (não vendidas a terceiros), o lucro não realizado a eliminar na consolidação é 40% × R$ 150.000 = R$ 60.000,00.',
    },
    {
      id: 'cfc262-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'A empresa "F" S.A. iniciou suas atividades em 01/11/2025 com as seguintes operações no primeiro mês:\n• Subscrição e integralização total de Capital no valor de R$ 200.000,00 em depósito bancário.\n• Compra de mercadorias para revenda no valor de R$ 50.000,00, a prazo, para pagamento em 60 dias.\n• Prestação de serviços a clientes no valor de R$ 30.000,00, recebida integralmente à vista, por PIX.\n• Pagamento à vista de despesas gerais do mês no valor de R$ 5.000,00.\nConsiderando apenas as operações descritas e aplicando o regime de competência para a apuração do resultado do exercício, os valores do Ativo Total e do Patrimônio Líquido no Balanço Patrimonial de 30/11/2025 foram, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'R$ 225.000,00 e R$ 225.000,00.' },
        { letra: 'B', texto: 'R$ 275.000,00 e R$ 225.000,00.' },
        { letra: 'C', texto: 'R$ 275.000,00 e R$ 200.000,00.' },
        { letra: 'D', texto: 'R$ 225.000,00 e R$ 175.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Bancos = R$ 200.000 + R$ 30.000 − R$ 5.000 = R$ 225.000. Estoques = R$ 50.000. Logo, Ativo Total = R$ 275.000,00. No lado direito: Passivo (Fornecedores) = R$ 50.000; Patrimônio Líquido = Capital Social (R$ 200.000) + Lucro do mês (R$ 30.000 − R$ 5.000 = R$ 25.000) = R$ 225.000,00.',
    },
    {
      id: 'cfc262-q30',
      numero: 30,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Em 10/06/2025, a empresa "CD" S.A. realizou o pagamento em atraso de uma duplicata de sua responsabilidade no valor nominal de R$ 10.000,00. Em decorrência do atraso, a instituição bancária processou uma transferência eletrônica total no valor de R$ 10.500,00, sendo liquidadas as condições contratuais com a inclusão de R$ 500,00 relativos a juros de mora, uma despesa financeira. O contador, ao registrar a operação no livro diário, deve realizar o seguinte lançamento contábil:',
      alternativas: [
        {
          letra: 'A',
          texto: 'Débito: Duplicatas a pagar R$ 10.000,00 | Débito: Despesas com juros R$ 500,00 | Crédito: Bancos R$ 10.500,00',
        },
        {
          letra: 'B',
          texto: 'Débito: Duplicatas a pagar R$ 10.500,00 | Crédito: Bancos R$ 10.500,00',
        },
        {
          letra: 'C',
          texto: 'Débito: Duplicatas a pagar R$ 11.000,00 | Crédito: Despesas com juros R$ 500,00 | Crédito: Bancos R$ 10.500,00',
        },
        {
          letra: 'D',
          texto: 'Débito: Bancos R$ 10.500,00 | Crédito: Duplicatas a pagar R$ 10.000,00 | Crédito: Despesas com juros R$ 500,00',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Baixa-se o passivo debitando Duplicatas a pagar (R$ 10.000), reconhece-se a despesa financeira debitando Despesas com juros (R$ 500) e reduz-se o ativo creditando Bancos pelo desembolso total (R$ 10.500).',
    },
    {
      id: 'cfc262-q31',
      numero: 31,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'O departamento de contabilidade da empresa "Qui" S.A. extraiu os seguintes saldos das suas contas patrimoniais em 31/12/20X5, antes da estruturação final do Balanço Patrimonial:\n• Caixa e equivalentes de caixa: R$ 15.000,00;\n• Duplicatas a receber (vencimento em até 60 dias): R$ 45.000,00;\n• Perdas estimadas com créditos de liquidação duvidosa: R$ 2.000,00;\n• Estoques de mercadorias para revenda: R$ 25.000,00;\n• Adiantamento a fornecedor de curto prazo: R$ 10.000,00;\n• Adiantamento de Clientes: R$ 14.000,00;\n• Veículos para uso nas entregas: R$ 50.000,00;\n• Fornecedores (vencimento em 90 dias): R$ 30.000,00.\nCom base estritamente nas normas de apresentação e classificação do Balanço Patrimonial, assinale a opção que apresenta o valor total líquido a ser evidenciado no subgrupo do Ativo Circulante.',
      alternativas: [
        { letra: 'A', texto: 'R$ 83.000,00.' },
        { letra: 'B', texto: 'R$ 93.000,00.' },
        { letra: 'C', texto: 'R$ 95.000,00.' },
        { letra: 'D', texto: 'R$ 97.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Ativo Circulante = Caixa (15.000) + Duplicatas a receber (45.000) − PECLD (2.000) + Estoques (25.000) + Adiantamento a fornecedor de curto prazo (10.000) = R$ 93.000,00. Adiantamento de Clientes e Fornecedores são Passivo Circulante; Veículos integra o Ativo Não Circulante (Imobilizado).',
    },
    {
      id: 'cfc262-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'A empresa "Q" construiu uma máquina em 2024 para utilizar na fabricação do seu principal produto. Os custos para a construção foram de R$ 410.000,00. Esse ativo passou a estar em condições de funcionamento em 01/02/2025. Nesse momento, foi estimado que o ativo seria vendido ao final de sua vida útil por R$ 50.000,00. A vida útil estimada foi de 30 anos. Devido a uma mudança nas condições de mercado, em 01/11/2025 foi realizada uma nova estimativa de vida útil, que passou a ser de 25 anos, a partir da data da nova mensuração, enquanto o valor de venda estimado ao final da utilização do ativo passou para R$ 30.000,00. A empresa "Q" utiliza o método linear para o cálculo da depreciação e apura e divulga demonstrações contábeis mensalmente. Com base nessas informações, assinale a opção que apresenta a despesa de depreciação que deve ser registrada em 2025.',
      alternativas: [
        { letra: 'A', texto: 'R$ 13.527,51.' },
        { letra: 'B', texto: 'R$ 13.933,33.' },
        { letra: 'C', texto: 'R$ 11.473,33.' },
        { letra: 'D', texto: 'R$ 11.000,00.' },
      ],
      gabarito: 'C',
      notaGabarito: 'Gabarito alterado oficialmente pela FGV para C no resultado definitivo.',
      explicacao:
        'De 01/02/2025 a 31/10/2025 (9 meses): base depreciável = 410.000 − 50.000 = 360.000 ÷ 360 meses (30 anos) = R$ 1.000/mês → 9 meses = R$ 9.000,00. Em 01/11/2025, valor contábil = 410.000 − 9.000 = R$ 401.000,00. Nova base depreciável = 401.000 − 30.000 = R$ 371.000 ÷ 300 meses (25 anos) = R$ 1.236,67/mês → 2 meses (nov e dez) = R$ 2.473,33. Total de depreciação em 2025 = R$ 9.000,00 + R$ 2.473,33 = R$ 11.473,33.',
    },
    {
      id: 'cfc262-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Uma empresa possuía no início do mês saldo na conta de estoques no valor de R$ 8.000,00, representando 100 unidades. Ao longo do mês realizou as seguintes operações:\n• Dia 2: aquisição de 100 unidades por R$ 100,00 cada;\n• Dia 10: venda de 100 unidades por R$ 200,00 cada;\n• Dia 15: aquisição de 200 unidades por R$ 120,00 cada;\n• Dia 20: venda de 200 unidades por R$ 230,00 cada;\n• Dia 25: aquisição de 100 unidades por R$ 130,00 cada.\nDesconsiderando qualquer tributação sobre as operações e sabendo que a empresa adota o custo médio ponderado móvel como método de mensuração de seus estoques, o valor do saldo final de estoques dessa empresa é de',
      alternativas: [
        { letra: 'A', texto: 'R$ 21.000,00.' },
        { letra: 'B', texto: 'R$ 22.000,00.' },
        { letra: 'C', texto: 'R$ 24.000,00.' },
        { letra: 'D', texto: 'R$ 25.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Inicial: 100 un. = R$ 8.000. Dia 2 (+100 un. × 100 = 10.000): 200 un. = R$ 18.000 (CM = R$ 90). Dia 10 (−100 un. × 90): 100 un. = R$ 9.000. Dia 15 (+200 un. × 120 = 24.000): 300 un. = R$ 33.000 (CM = R$ 110). Dia 20 (−200 un. × 110): 100 un. = R$ 11.000. Dia 25 (+100 un. × 130 = 13.000): 200 un. = R$ 24.000,00.',
    },
    {
      id: 'cfc262-q34',
      numero: 34,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'A Fábrica de Utensílios Domésticos JP Ltda. realiza sua produção em um único departamento, fabricando dois tipos de colheres: colheres de sobremesa e colheres de sopa. Em determinado período, foram apurados os seguintes dados:\nColheres de sobremesa: MOD R$ 26.250,00; Material direto R$ 12.000,00; Horas/máquina 22.400.\nColheres de sopa: MOD R$ 8.750,00; Material direto R$ 18.000,00; Horas/máquina 9.600.\nO valor total dos Custos Indiretos de Produção (CIP) no período foi de R$ 140.000,00.\nCom base nessas informações, assinale a afirmativa correta.',
      alternativas: [
        {
          letra: 'A',
          texto: 'R$ 35.000,00 de CIP foram alocados às colheres de sopa, utilizando-se o critério da proporcionalidade ao custo de Mão de Obra Direta (MOD).',
        },
        {
          letra: 'B',
          texto: 'R$ 84.000,00 de CIP foram alocados às colheres de sobremesa, utilizando-se o critério da proporcionalidade ao custo de Material Direto.',
        },
        {
          letra: 'C',
          texto: 'R$ 98.000,00 de CIP foram alocados às colheres de sopa, utilizando-se o critério da proporcionalidade ao tempo de Horas/Máquina.',
        },
        {
          letra: 'D',
          texto: 'R$ 56.000,00 de CIP foram alocados às colheres de sobremesa, utilizando-se o critério da proporcionalidade ao custo de mão de obra direta (MOD).',
        },
      ],
      gabarito: 'A',
      explicacao:
        'MOD total = R$ 26.250 + R$ 8.750 = R$ 35.000. Participação das colheres de sopa na MOD = 8.750 ÷ 35.000 = 25%. Aplicando 25% sobre o CIP de R$ 140.000, obtém-se R$ 35.000,00 (e R$ 105.000 para sobremesa). Em B, sobremesa teria 40% de MD = R$ 56.000; em C, sopa teria 30% de HM = R$ 42.000.',
    },
    {
      id: 'cfc262-q35',
      numero: 35,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'A empresa Roupas em Linho LTDA. produz 500 Camisas e 450 Camisetas. Os custos unitários de matéria-prima são: Camisa = R$ 20,00 e Camiseta = R$ 10,00. A partir do levantamento dos Custos das Atividades e Direcionadores apresentado na tabela abaixo, assinale a opção que corresponde ao custo unitário para produzir Camisas e Camisetas, respectivamente, pelo método do Custeio ABC.',
      tabela: {
        titulo: 'Custos das Atividades e Direcionadores (R$)',
        colunas: ['Departamento', 'Atividades', 'Direcionadores', 'Custos (R$)', 'Camisas', 'Camisetas', 'Total'],
        linhas: [
          ['Compras', 'Comprar Materiais', 'nº de pedidos', '20.000,00', '200', '100', '300'],
          ['Compras', 'Desenvolver Fornecedores', 'nº de fornecedores', '12.000,00', '4', '6', '10'],
          ['Corte e Costura', 'Cortar', 'tempo de corte', '25.000,00', '6', '6', '12'],
          ['Corte e Costura', 'Colar', 'tempo para colar', '25.600,00', '16', '8', '24'],
          ['Acabamento', 'Acabar', 'tempo de acabamento', '18.000,00', '4', '10', '14'],
          ['Acabamento', 'Despachar Produtos', 'tempo de despacho', '30.200,00', '5', '5', '10'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'Camisas R$ 125,69; Camisetas R$ 116,13.' },
        { letra: 'B', texto: 'Camisas R$ 155,89; Camisetas R$ 149,68.' },
        { letra: 'C', texto: 'Camisas R$ 129,22; Camisetas R$ 134,87.' },
        { letra: 'D', texto: 'Camisas R$ 139,89; Camisetas R$ 139,65.' },
      ],
      gabarito: 'B',
      explicacao:
        'Alocação das atividades para Camisas: Comprar (20k×200/300 = 13.333,33) + Fornecedores (12k×4/10 = 4.800) + Cortar (25k×6/12 = 12.500) + Colar (25,6k×16/24 = 17.066,67) + Acabar (18k×4/14 = 5.142,86) + Despachar (30,2k×5/10 = 15.100) = R$ 67.942,86 ÷ 500 un. = R$ 135,89 + MP R$ 20,00 = R$ 155,89. Para Camisetas: R$ 62.857,14 ÷ 450 un. = R$ 139,68 + MP R$ 10,00 = R$ 149,68.',
    },
    {
      id: 'cfc262-q36',
      numero: 36,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma indústria realizou os seguintes eventos durante determinado período. Com base nos conceitos de custos, despesas e investimentos, o valor total dos custos incorridos no período foi de',
      tabela: {
        colunas: ['Evento', 'Valor (R$)'],
        linhas: [
          ['Compra de matéria-prima', '18.000,00'],
          ['Consumo de matéria-prima na produção', '12.000,00'],
          ['Aquisição de máquinas para a fábrica', '40.000,00'],
          ['Depreciação das máquinas utilizadas na produção', '2.500,00'],
          ['Salários das equipes jurídica e de marketing', '6.000,00'],
          ['Comissão sobre vendas (remuneração dos vendedores)', '3.000,00'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$ 14.500,00.' },
        { letra: 'B', texto: 'R$ 18.000,00.' },
        { letra: 'C', texto: 'R$ 17.500,00.' },
        { letra: 'D', texto: 'R$ 72.500,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'São CUSTOS apenas os recursos consumidos na produção: Consumo de matéria-prima na produção (R$ 12.000) + Depreciação das máquinas utilizadas na produção (R$ 2.500) = R$ 14.500,00. Compra de MP e aquisição de máquinas são Investimentos; salários jurídico/marketing e comissão sobre vendas são Despesas.',
    },
    {
      id: 'cfc262-q37',
      numero: 37,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-mc-fator-limitante',
      enunciado:
        'Uma loja vendia mochilas. Em 01/08/2026 não havia mochilas em estoque. Na data, a loja adquiriu 200 mochilas pelo total de R$ 16.000,00. O frete pago para o recebimento das mochilas foi de R$ 400,00. Em agosto de 2026, 180 mochilas foram vendidas, sendo que a receita da loja foi de R$ 36.000,00. A loja paga comissão a seus vendedores de 5% sobre o preço da mochila vendida. A margem de contribuição unitária da mochila foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 108,00.' },
        { letra: 'B', texto: 'R$ 110,00.' },
        { letra: 'C', texto: 'R$ 118,00.' },
        { letra: 'D', texto: 'R$ 120,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Custo unitário da mochila (com frete) = (R$ 16.000 + R$ 400) ÷ 200 = R$ 82,00. Preço unitário de venda = R$ 36.000 ÷ 180 = R$ 200,00. Despesa variável unitária (comissão 5%) = 5% × R$ 200 = R$ 10,00. MCu = R$ 200 − R$ 82 − R$ 10 = R$ 108,00.',
    },
    {
      id: 'cfc262-q38',
      numero: 38,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma empresa está estudando quais quantidades deve produzir para chegar aos seus pontos de equilíbrio contábil, econômico e financeiro. Para isso, seu contador levantou as seguintes informações referentes ao mês de junho de 2026:\n• Custos fixos: R$ 400.000,00;\n• Despesas fixas: R$ 100.000,00;\n• Custos variáveis: R$ 200,00/unidade;\n• Despesas variáveis: R$ 50,00/unidade;\n• Preço unitário de venda: R$ 750,00;\n• Custo de oportunidade: R$ 500.000,00;\n• Parcela não desembolsável dos custos: R$ 250.000,00.\nCom base nos dados levantados pelo contador, os pontos de equilíbrio contábil, econômico e financeiro dessa empresa são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: '1.000 unidades, 1.800 unidades e 1.500 unidades.' },
        { letra: 'B', texto: '1.000 unidades, 2.000 unidades e 500 unidades.' },
        { letra: 'C', texto: '1.500 unidades, 1.800 unidades e 800 unidades.' },
        { letra: 'D', texto: '1.500 unidades, 1.700 unidades e 300 unidades.' },
      ],
      gabarito: 'B',
      explicacao:
        'MCu = 750 − 200 − 50 = R$ 500/un. Gastos Fixos totais = 400.000 + 100.000 = R$ 500.000. PEC = 500.000 ÷ 500 = 1.000 un. PEE = (500.000 + 500.000) ÷ 500 = 2.000 un. PEF = (500.000 − 250.000) ÷ 500 = 500 un.',
    },
    {
      id: 'cfc262-q39',
      numero: 39,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Um administrador deseja verificar qual é a relação entre a receita de vendas e o custo das mercadorias vendidas. Para a obtenção da informação, é recomendável que seja realizada a análise',
      alternativas: [
        { letra: 'A', texto: 'vertical do Balanço Patrimonial.' },
        { letra: 'B', texto: 'horizontal do Balanço Patrimonial.' },
        { letra: 'C', texto: 'vertical da Demonstração do Resultado.' },
        { letra: 'D', texto: 'horizontal da Demonstração do Resultado.' },
      ],
      gabarito: 'C',
      explicacao:
        'A análise vertical da DRE expressa cada rubrica (como o CMV) como percentual da Receita de Vendas do mesmo período, evidenciando diretamente a relação entre receita e custo das mercadorias vendidas.',
    },
    {
      id: 'cfc262-q40',
      numero: 40,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Uma empresa, buscando captar um empréstimo junto a uma instituição financeira, apurou seus indicadores de liquidez para verificar sua capacidade de pagamento. O contador apurou o balanço patrimonial dos 2 últimos anos abaixo. Com base nesses dados, os indicadores de liquidez geral da empresa nos anos de 2024 e 2025 foram, respectivamente,',
      tabelas: [
        {
          titulo: 'Ativo',
          colunas: ['Conta', '31/12/24', '31/12/25'],
          linhas: [
            ['Disponível', 'R$ 300.000,00', 'R$ 400.000,00'],
            ['Contas a Receber no Curto Prazo', 'R$ 500.000,00', 'R$ 600.000,00'],
            ['Estoques', 'R$ 500.000,00', 'R$ 800.000,00'],
            ['Realizável a Longo Prazo', 'R$ 700.000,00', 'R$ 1.200.000,00'],
            ['TOTAL', 'R$ 2.000.000,00', 'R$ 3.000.000,00'],
          ],
        },
        {
          titulo: 'Passivo + PL',
          colunas: ['Conta', '31/12/24', '31/12/25'],
          linhas: [
            ['Fornecedores', 'R$ 400.000,00', 'R$ 1.100.000,00'],
            ['Empréstimos de Curto Prazo', 'R$ 100.000,00', 'R$ 500.000,00'],
            ['Empréstimos de Longo Prazo', 'R$ 500.000,00', 'R$ 400.000,00'],
            ['Patrimônio Líquido', 'R$ 1.000.000,00', 'R$ 1.000.000,00'],
            ['TOTAL', 'R$ 2.000.000,00', 'R$ 3.000.000,00'],
          ],
        },
      ],
      alternativas: [
        { letra: 'A', texto: '1,0 e 1,0.' },
        { letra: 'B', texto: '1,6 e 0,6.' },
        { letra: 'C', texto: '2,6 e 1,1.' },
        { letra: 'D', texto: '2,0 e 1,5.' },
      ],
      gabarito: 'D',
      explicacao:
        'Liquidez Geral = (Ativo Circulante + Realizável a Longo Prazo) ÷ (Passivo Circulante + Passivo Não Circulante). Em 2024: (1.300.000 + 700.000) ÷ (500.000 + 500.000) = 2.000.000 ÷ 1.000.000 = 2,0. Em 2025: (1.800.000 + 1.200.000) ÷ (1.600.000 + 400.000) = 3.000.000 ÷ 2.000.000 = 1,5.',
    },
    {
      id: 'cfc262-q41',
      numero: 41,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'O Município ABC está desenvolvendo um projeto para reconhecimento dos bens do patrimônio cultural no Balanço Patrimonial. Nas reuniões para mensuração e evidenciação dos referidos ativos, foram mapeadas dificuldades em potencial na representação contábil do fenômeno de forma completa, neutra e livre de erro material. Com base na NBC TSP – ESTRUTURA CONCEITUAL, o reconhecimento dos bens do patrimônio cultural, nessas condições, descumpre a seguinte característica qualitativa da informação contábil:',
      alternativas: [
        { letra: 'A', texto: 'relevância.' },
        { letra: 'B', texto: 'representação fidedigna.' },
        { letra: 'C', texto: 'compreensibilidade.' },
        { letra: 'D', texto: 'verificabilidade.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na NBC TSP Estrutura Conceitual, a característica qualitativa da Representação Fidedigna exige que a informação contábil represente o fenômeno econômico de forma completa, neutra e livre de erro material.',
    },
    {
      id: 'cfc262-q42',
      numero: 42,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'Os Princípios Orçamentários visam estabelecer diretrizes norteadoras básicas, a fim de conferir racionalidade, eficiência e transparência para os processos de elaboração, execução e controle do orçamento público. Com base nos princípios orçamentários aplicáveis ao setor público brasileiro, conforme apresentados no MCASP, analise os casos a seguir:\n• Caso 1: Um município elaborou dois documentos orçamentários para o mesmo exercício: uma Lei Orçamentária Anual para a administração direta e outro documento orçamentário separado para as autarquias municipais.\n• Caso 2: A Lei Orçamentária Anual de um município foi elaborada para vigorar por dois anos consecutivos, prevendo receitas e despesas para o período de 2025 a 2026.\n• Caso 3: Na elaboração da Lei Orçamentária Anual de determinado estado, as receitas e despesas de uma fundação pública estadual não foram incluídas na Lei Orçamentária Anual, sendo registradas apenas em relatórios internos da própria entidade.\nOs casos 1, 2 e 3 estão infringindo os seguintes princípios orçamentários, respectivamente:',
      alternativas: [
        { letra: 'A', texto: 'exclusividade; legalidade; e unidade ou totalidade.' },
        { letra: 'B', texto: 'universalidade; unidade ou totalidade; e exclusividade.' },
        { letra: 'C', texto: 'unidade ou totalidade; anualidade ou periodicidade; e universalidade.' },
        { letra: 'D', texto: 'legalidade; orçamento bruto; e unidade ou totalidade.' },
      ],
      gabarito: 'C',
      explicacao:
        'Caso 1 fere a Unidade ou Totalidade (cada ente deve ter apenas um orçamento consolidado). Caso 2 fere a Anualidade ou Periodicidade (vigência de 1 exercício financeiro). Caso 3 fere a Universalidade (a LOA deve conter todas as receitas e despesas de todos os órgãos e fundações).',
    },
    {
      id: 'cfc262-q43',
      numero: 43,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Em junho de 2026, um posto de saúde aplicou 3.000 doses de vacina. Em julho, o posto foi acionado na Justiça por um grupo de pessoas que tiveram fortes reações atribuídas às vacinas e pediam uma indenização. A Procuradoria Jurídica da Secretaria de Saúde à qual o posto de saúde encontra-se vinculado emitiu parecer que considerou que a probabilidade da saída de recursos, em decorrência da causa judicial, era remota, de modo que não houve reconhecimento em contas patrimoniais. Nesse caso, a divulgação em notas explicativas é',
      alternativas: [
        { letra: 'A', texto: 'proibida.' },
        { letra: 'B', texto: 'dispensada.' },
        { letra: 'C', texto: 'incentivada.' },
        { letra: 'D', texto: 'obrigatória.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TSP 03 (Provisões, Passivos Contingentes e Ativos Contingentes), quando a probabilidade de saída de recursos de um passivo contingente é considerada REMOTA, a divulgação em notas explicativas é dispensada.',
    },
    {
      id: 'cfc262-q44',
      numero: 44,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'Ao encerrar o exercício financeiro, a equipe contábil de um município analisava os procedimentos de execução da despesa orçamentária. Em reunião, surgiram dúvidas acerca dos efeitos do empenho, das características da liquidação e dos requisitos para a realização do pagamento pela Administração Pública. Considerando esse contexto, analise as afirmativas a seguir.\nI. O empenho da despesa cria para o Estado a obrigação de pagamento, pendente ou não de implemento de condição.\nII. A liquidação da despesa consiste na verificação do direito adquirido pelo credor, com base nos títulos e documentos comprobatórios do respectivo crédito.\nIII. O pagamento da despesa pode ocorrer independentemente da liquidação prévia, desde que haja previsão contratual ou mera conveniência administrativa para a antecipação do desembolso.\nIV. A etapa da execução da despesa orçamentária percorre, em regra, os estágios de empenho, liquidação e pagamento.\nEstão corretas as afirmativas',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'I, II e IV, apenas.' },
        { letra: 'C', texto: 'II, III e IV, apenas.' },
        { letra: 'D', texto: 'I, III e IV, apenas.' },
      ],
      gabarito: 'B',
      explicacao:
        'Afirmativas I, II e IV reproduzem fielmente os arts. 58, 62 e 63 da Lei nº 4.320/64 e o MCASP. A afirmativa III está incorreta porque o art. 62 da Lei 4.320/64 determina expressamente que o pagamento da despesa só será efetuado quando ordenado após sua regular liquidação.',
    },
    {
      id: 'cfc262-q45',
      numero: 45,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'controladoria-transferencia-eva',
      enunciado:
        'Uma entidade deseja elaborar o seu orçamento de 2026, começando pela projeção da receita bruta de vendas. As seguintes informações foram estimadas para 2026:\nI. Projeção do número de unidades vendidas.\nII. Projeção do preço a ser praticado.\nIII. Projeção do aluguel das lojas.\nPara estimar o valor da receita bruta de vendas, a entidade deve levar em consideração o que se apresenta em:',
      alternativas: [
        { letra: 'A', texto: 'I, somente.' },
        { letra: 'B', texto: 'I e II, somente.' },
        { letra: 'C', texto: 'I e III, somente.' },
        { letra: 'D', texto: 'II e III, somente.' },
      ],
      gabarito: 'B',
      explicacao:
        'A projeção da receita bruta de vendas obtém-se multiplicando a quantidade estimada de unidades vendidas (I) pelo preço unitário projetado (II). O aluguel das lojas (III) compõe o orçamento de despesas comerciais/operacionais.',
    },
    {
      id: 'cfc262-q46',
      numero: 46,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Uma determinada empresa, do ramo de varejo, contratou uma firma de auditoria, para verificar as demonstrações contábeis do ano anterior. O presidente da empresa esperava que a asseguração de uma auditoria trouxesse credibilidade para sua empresa no ramo, por trazer um maior grau de confiança às demonstrações contábeis. Considerando os dizeres da NBC TA 200 (R1), é correto afirmar que o presidente da empresa do ramo de varejo estava',
      alternativas: [
        { letra: 'A', texto: 'errado, pois a auditoria independente tem como objetivo assegurar a continuidade e a viabilidade do negócio analisado.' },
        { letra: 'B', texto: 'certo, porque a auditoria visa, principalmente, à verificação de fraudes e erros.' },
        {
          letra: 'C',
          texto: 'certo, pois o objetivo da auditoria é obter segurança razoável de que as demonstrações contábeis como um todo estão livres de distorção relevante.',
        },
        { letra: 'D', texto: 'errado, pois cabe à auditoria externa auxiliar a Administração na elaboração das demonstrações contábeis.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC TA 200 (R1), o objetivo da auditoria é aumentar o grau de confiança nas demonstrações contábeis, obtendo segurança razoável de que elas estão livres de distorção relevante (causada por fraude ou erro) para expressar opinião sobre sua conformidade com a estrutura aplicável.',
    },
    {
      id: 'cfc262-q47',
      numero: 47,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-opinioes-enfase',
      enunciado:
        'De acordo com a NBC TA 705 – MODIFICAÇÕES NA OPINIÃO DO AUDITOR INDEPENDENTE, quando o auditor prevê modificar a opinião no seu relatório, ele deve comunicar aos responsáveis pela governança as circunstâncias que levaram à modificação prevista e o texto proposto da modificação. Isso permite que os responsáveis pela governança, quando apropriado, tenham a oportunidade de',
      alternativas: [
        { letra: 'A', texto: 'aumentar os honorários previstos inicialmente.' },
        { letra: 'B', texto: 'comunicar, previamente, o fato às entidades reguladoras.' },
        {
          letra: 'C',
          texto: 'fornecer ao auditor informações e explicações adicionais sobre os assuntos que deram origem às modificações previstas.',
        },
        {
          letra: 'D',
          texto: 'contratar outra firma de auditoria para fornecer um relatório com informações e explicações que deram origem às modificações previstas.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Segundo o item A27 da NBC TA 705, comunicar previamente aos responsáveis pela governança as circunstâncias e o texto proposto da modificação permite que eles forneçam informações e explicações adicionais sobre os assuntos que originaram a modificação prevista.',
    },
    {
      id: 'cfc262-q48',
      numero: 48,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-opinioes-enfase',
      enunciado:
        'Durante a auditoria das demonstrações contábeis da Companhia Beta S.A., referentes ao exercício findo em 31 de dezembro de 2025, o auditor identificou que a entidade apresentou prejuízo de R$ 30 milhões no exercício e que o passivo circulante excedia o ativo circulante em R$ 35 milhões nas demonstrações contábeis individuais e em R$ 32 milhões nas consolidadas. Essas condições estão adequadamente divulgadas na nota explicativa nº 3, na qual a administração também descreve as ações que está implementando para restabelecer o equilíbrio econômico-financeiro da companhia. O auditor concluiu que tais eventos indicam a existência de incerteza relevante que pode levantar dúvida significativa quanto à capacidade de continuidade operacional, mas verificou que a divulgação nas demonstrações contábeis é apropriada, adequada e suficiente. Nessas circunstâncias, o relatório do auditor independente deve conter',
      alternativas: [
        { letra: 'A', texto: 'opinião com ressalva, em razão da deterioração da posição financeira da companhia.' },
        { letra: 'B', texto: 'opinião adversa, em razão do prejuízo relevante apresentado no exercício.' },
        { letra: 'C', texto: 'abstenção de opinião, em razão da incerteza quanto à continuidade operacional.' },
        {
          letra: 'D',
          texto: 'parágrafo de ênfase, chamando a atenção para a nota explicativa que descreve a incerteza relacionada à continuidade operacional.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Quando existe incerteza relevante quanto à continuidade operacional, mas a administração faz divulgação apropriada e suficiente nas notas explicativas, o auditor NÃO modifica sua opinião (não emite ressalva, adversa nem abstenção) — chama a atenção para a nota explicativa em destaque específico/parágrafo de ênfase (NBC TA 570 / 706).',
    },
    {
      id: 'cfc262-q49',
      numero: 49,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'No âmbito de uma perícia judicial, o perito contábil nomeado, Dr. Y, concluiu os trabalhos e protocolou o laudo. O assistente técnico indicado pela parte autora, contador X, discordou dos critérios de avaliação patrimonial adotados e pretende elaborar seu parecer técnico contábil. Ocorre que a avaliação dos ativos imóveis foi realizada exclusivamente por engenheiro de avaliações, profissional de outra área, sem participação técnica de Dr. Y. O assistente X cogita subscrever o laudo do engenheiro como forma de validá-lo, para ampliar a força probatória da perícia. Considerando a NBC TP 01 (R2) – PERÍCIA CONTÁBIL, a conduta de X, ao subscrever o laudo do engenheiro, seria',
      alternativas: [
        { letra: 'A', texto: 'lícita, desde que X declare expressamente que se responsabiliza apenas pela parte contábil do documento.' },
        {
          letra: 'B',
          texto: 'lícita, pois o assistente técnico pode validar laudo de especialista de outra área quando o objeto da perícia for multidisciplinar.',
        },
        {
          letra: 'C',
          texto:
            'vedada, pois é defeso ao assistente técnico validar, ratificar ou subscrever laudo elaborado por profissional de outra área; X deve oferecer seu próprio parecer técnico contábil.',
        },
        { letra: 'D', texto: 'vedada apenas se o laudo do engenheiro não tiver sido homologado pelo juízo, sendo lícita após a homologação.' },
      ],
      gabarito: 'C',
      explicacao:
        'A NBC TP 01 veda expressamente ao assistente técnico validar, ratificar ou subscrever laudo elaborado por leigo ou profissional de outra área; nesses casos, cabe ao assistente oferecer seu próprio parecer técnico contábil sobre a matéria de sua competência.',
    },
    {
      id: 'cfc262-q50',
      numero: 50,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'A perita contábil Dra. W foi contratada para realizar perícia extrajudicial voluntária, visando apurar haveres em dissolução parcial de sociedade empresária. Ao elaborar o laudo pericial contábil, W estruturou o documento com os seguintes elementos: identificação das partes; síntese do caso; síntese do objeto e do objetivo da perícia; relato das diligências; transcrição dos quesitos e respostas; e assinatura com número de CRC. Após análise técnica, a parte contrária apontou que o laudo carecia de elemento obrigatório previsto na NBC TP 01 (R2) – PERÍCIA CONTÁBIL. Nesse caso, o seguinte elemento obrigatório da estrutura mínima do laudo pericial contábil foi omitido por Dra. W:',
      alternativas: [
        { letra: 'A', texto: 'o cronograma das diligências realizadas durante a execução da perícia.' },
        { letra: 'B', texto: 'a fundamentação, contemplando o método científico adotado e a análise técnica e/ou científica realizada.' },
        { letra: 'C', texto: 'a ata das reuniões técnicas realizadas com os assistentes técnicos das partes.' },
        { letra: 'D', texto: 'o contrato de prestação de serviços firmado entre a perita e o contratante.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pela estrutura mínima obrigatória do laudo pericial contábil prevista na NBC TP 01 (R2), é indispensável constar a fundamentação, explicitando o método científico adotado e a análise técnica/científica que sustenta as conclusões da perita.',
    },
  ],
};
