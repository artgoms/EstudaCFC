import { Exam } from '../../types/study';

export const EXAM_CFC_2025_1: Exam = {
  id: 'exam-cfc-2025-1',
  titulo: 'Exame de Suficiência CFC 2025.1 (Tipo 1 — Oficial)',
  banca: 'FGV Conhecimento · CFC',
  ano: 2025,
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Prova objetiva oficial completa do Exame de Suficiência 2025.1 (50 questões — Caderno Tipo 1), com gabarito definitivo oficial (questões 2 e 10 anuladas oficialmente pela FGV) e explicações comentadas.',
  pdfProvaUrl: '/assets/aistudio/cfc20251t01_dcb07125.pdf',
  pdfGabaritoUrl: '/assets/aistudio/gabaritodefinitivocfc2025_1_v2_0_0749b277.pdf',
  questoes: [
    {
      id: 'cfc251-q01',
      numero: 1,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Um cartaz, na porta de um supermercado, dizia:\n"Compre hoje! Amanhã pode estar mais caro!"\nEsse cartaz',
      alternativas: [
        { letra: 'A', texto: 'aconselha o cliente a economizar.' },
        { letra: 'B', texto: 'dá ordem ao cliente para ganhar tempo.' },
        { letra: 'C', texto: 'chama a atenção do cliente para a possível falta de produtos.' },
        { letra: 'D', texto: 'pretende ensinar o cliente a controlar seu orçamento.' },
      ],
      gabarito: 'A',
      explicacao:
        'O apelo "Compre hoje! Amanhã pode estar mais caro!" usa o argumento de evitar um futuro aumento de preços, aconselhando o cliente a economizar comprando imediatamente.',
    },
    {
      id: 'cfc251-q02',
      numero: 2,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Um famoso escritor falou sobre a leitura:\n"A leitura é para a mente o que a ginástica é para o corpo."\nCom essa frase, o autor quer dizer que',
      alternativas: [
        { letra: 'A', texto: 'exercícios físicos devem ser feitos todos os dias.' },
        { letra: 'B', texto: 'a leitura, como a ginástica, deve ser feita diariamente.' },
        { letra: 'C', texto: 'a leitura enriquece o nosso conhecimento.' },
        { letra: 'D', texto: 'exercícios físicos e leitura fortalecem o corpo.' },
      ],
      gabarito: 'C',
      anulada: true,
      notaGabarito: 'Questão ANULADA oficialmente no gabarito definitivo FGV (ponto atribuído a todos os candidatos).',
      explicacao:
        'Esta questão foi oficialmente anulada pela banca FGV no gabarito definitivo, pois a analogia ("leitura exercita/fortalece a mente como a ginástica fortalece o corpo") não possuía correspondência exata e unívoca entre as alternativas apresentadas.',
    },
    {
      id: 'cfc251-q03',
      numero: 3,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Uma caixa contém seis bolas brancas e quatro bolas azuis, todas de mesmo tamanho. Se sortearmos ao acaso 3 dessas bolas, sem reposição, a probabilidade de que todas sejam brancas é igual a',
      alternativas: [
        { letra: 'A', texto: '1/3.' },
        { letra: 'B', texto: '1/4.' },
        { letra: 'C', texto: '1/5.' },
        { letra: 'D', texto: '1/6.' },
      ],
      gabarito: 'D',
      explicacao:
        'Sem reposição, há 10 bolas inicialmente (6 brancas): P = (6/10) × (5/9) × (4/8) = 120 / 720 = 1/6.',
    },
    {
      id: 'cfc251-q04',
      numero: 4,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Em 2023, uma universidade tradicional que, até então, só ofertava cursos presenciais de graduação, resolveu se arriscar em um novo projeto: a abertura de seu primeiro curso 100% à distância. Para tal, ainda em 2023, foram investidos R$ 100.000,00 para a estruturação do curso. Além disso, foram estimadas despesas e receitas anuais conforme dados na tabela. Considerando as informações apresentadas, é possível determinar que o payback simples ocorreu em',
      tabela: {
        colunas: ['Ano', 'Receitas', 'Despesas'],
        linhas: [
          ['2024', 'R$ 50.000,00', 'R$ 35.000,00'],
          ['2025', 'R$ 65.000,00', 'R$ 30.000,00'],
          ['2026', 'R$ 80.000,00', 'R$ 30.000,00'],
          ['2027', 'R$ 90.000,00', 'R$ 20.000,00'],
          ['2028', 'R$ 90.000,00', 'R$ 20.000,00'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: '2025.' },
        { letra: 'B', texto: '2026.' },
        { letra: 'C', texto: '2027.' },
        { letra: 'D', texto: '2028.' },
      ],
      gabarito: 'B',
      explicacao:
        'Fluxo líquido anual (Receitas − Despesas): 2024 = R$ 15.000 (acumulado R$ 15.000); 2025 = R$ 35.000 (acumulado R$ 50.000); 2026 = R$ 50.000 (acumulado R$ 100.000). Assim, o investimento inicial de R$ 100.000,00 é totalmente recuperado em 2026.',
    },
    {
      id: 'cfc251-q05',
      numero: 5,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Avalie se os princípios da Administração Pública incluem:\nI. a legalidade;\nII. a moralidade;\nIII. a livre concorrência;\nIV. a publicidade.\nSão de fato princípios da Administração Pública os itens',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'II, III e IV, apenas.' },
        { letra: 'C', texto: 'I, II e IV, apenas.' },
        { letra: 'D', texto: 'I, II, III e IV.' },
      ],
      gabarito: 'C',
      explicacao:
        'O art. 37, caput, da CF/88 enumera os princípios expressos da Administração Pública (LIMPE): Legalidade (I), Impessoalidade, Moralidade (II), Publicidade (IV) e Eficiência. A livre concorrência (III) é princípio da ordem econômica (art. 170, CF/88).',
    },
    {
      id: 'cfc251-q06',
      numero: 6,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Entre as limitações ao poder de tributar, previstas na Constituição Federal de 1988, estão os princípios gerais do Direito Tributário que, além de estabelecer limites ao poder de tributar, garantem segurança jurídica e justiça fiscal. Sobre esse tema, assinale a afirmativa correta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'O princípio da anterioridade nonagesimal ou noventena estabelece que nenhum tributo pode ser cobrado antes de decorridos 90 dias da data da publicação da sua instituição ou majoração, exceto as contribuições sociais, que podem ser exigidas imediatamente.',
        },
        {
          letra: 'B',
          texto: 'O princípio da legalidade tributária determina que nenhum tributo pode ser instituído ou majorado sem previsão em lei complementar.',
        },
        {
          letra: 'C',
          texto:
            'O princípio da isonomia garante tratamento igualitário a todos que se encontram em situação equivalente, sendo proibida qualquer distinção em razão de ocupação profissional ou função por eles exercida, independentemente da denominação jurídica dos rendimentos, títulos ou direitos.',
        },
        {
          letra: 'D',
          texto: 'O princípio da irretroatividade veda a aplicação da lei a ato ou fato pretérito, ainda que a lei seja expressamente interpretativa.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'A alternativa C reproduz o art. 150, II, da CF/88 (isonomia tributária). Erros nas demais: (A) contribuições sociais se submetem à anterioridade nonagesimal (art. 195, §6º); (B) a regra geral é lei ordinária, não complementar; (D) o art. 106, I, do CTN permite retroatividade de lei expressamente interpretativa.',
    },
    {
      id: 'cfc251-q07',
      numero: 7,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'A empresa Alfa Indústria Ltda. realizou, ao final do mês de julho, o levantamento de suas obrigações tributárias, verificando os seguintes tributos devidos: ICMS (sobre operações de vendas), ISS (sobre serviços prestados) e IRPJ (sobre a renda tributável). De acordo com os conceitos de obrigação tributária e tributo, assinale a afirmativa correta.',
      alternativas: [
        { letra: 'A', texto: 'O ISS e o ICMS são impostos de mesma competência tributária, pois ambos são devidos aos Estados.' },
        {
          letra: 'B',
          texto:
            'A obrigação tributária principal consiste no pagamento do tributo devido, enquanto a obrigação tributária acessória está relacionada a deveres instrumentais, como a emissão de notas fiscais e declarações ao Fisco.',
        },
        {
          letra: 'C',
          texto: 'O IRPJ, por ser um imposto sobre a renda, é classificado como um tributo indireto, pois seu ônus pode ser repassado ao consumidor.',
        },
        { letra: 'D', texto: 'O fato gerador do ICMS ocorre quando a empresa apura seus lucros ao final do exercício contábil.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o art. 113 do CTN, a obrigação principal tem por objeto o pagamento de tributo ou penalidade pecuniária, enquanto a obrigação acessória refere-se a prestações instrumentais positivas ou negativas (emissão de notas fiscais, escrituração e declarações). (A) ISS é municipal; (C) IRPJ é tributo direto; (D) ICMS incide sobre circulação de mercadorias/serviços específicos.',
    },
    {
      id: 'cfc251-q08',
      numero: 8,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'De acordo com o CÓDIGO DE ÉTICA PROFISSIONAL DO CONTADOR em seu item 3:\n"Este código de ética profissional do contador se aplica também ao _____, no exercício de suas prerrogativas profissionais."\nA lacuna fica corretamente preenchida por',
      alternativas: [
        { letra: 'A', texto: 'empresário contábil.' },
        { letra: 'B', texto: 'técnico em contabilidade.' },
        { letra: 'C', texto: 'administrador de empresas.' },
        { letra: 'D', texto: 'gestor financeiro.' },
      ],
      gabarito: 'B',
      explicacao:
        'O item 3 da NBC PG 01 estabelece textualmente que o Código de Ética Profissional do Contador aplica-se também ao Técnico em Contabilidade no exercício de suas prerrogativas profissionais.',
    },
    {
      id: 'cfc251-q09',
      numero: 9,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'A NBC PG 01 tem por objetivo fixar a conduta do contador, quando no exercício da sua atividade e nos assuntos relacionados à profissão e à classe. Com base na NBC PG 01 é correto afirmar que o contador pode',
      alternativas: [
        { letra: 'A', texto: 'se utilizar de posição ocupada em entidades de classe para benefício próprio ou para proveito pessoal.' },
        { letra: 'B', texto: 'fazer afirmações desproporcionais sobre os serviços que oferece, sua capacitação ou sobre a experiência que possui.' },
        { letra: 'C', texto: 'se apropriar de trabalhos, iniciativas ou de soluções encontradas por colegas, que deles não tenha participado, apresentando-os como próprios.' },
        {
          letra: 'D',
          texto:
            'indicar, em qualquer modalidade ou veículo de comunicação, os títulos, as especializações, os serviços oferecidos, os trabalhos realizados e a relação de clientes, quando ela for autorizada por eles.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'O item 6 da NBC PG 01 autoriza expressamente o contador a indicar, em qualquer veículo de comunicação, títulos, especializações, serviços oferecidos, trabalhos realizados e relação de clientes, esta quando autorizada por eles. As opções A, B e C descrevem vedações éticas.',
    },
    {
      id: 'cfc251-q10',
      numero: 10,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Para que um passivo se qualifique para reconhecimento, é necessário haver não somente uma obrigação presente, mas também a probabilidade de saída de recursos. Em relação ao reconhecimento de um PASSIVO CONTINGENTE, de acordo com a NBC TG 25 (R2), é correto afirmar que',
      alternativas: [
        { letra: 'A', texto: 'não é reconhecido e nem divulgado em notas explicativas.' },
        { letra: 'B', texto: 'não é reconhecido, mas é divulgado em notas explicativas.' },
        { letra: 'C', texto: 'é reconhecido e divulgado em notas explicativas.' },
        { letra: 'D', texto: 'é reconhecido, mas não é divulgado em notas explicativas.' },
      ],
      gabarito: 'B',
      anulada: true,
      notaGabarito: 'Questão ANULADA oficialmente no gabarito definitivo FGV (ponto atribuído a todos os candidatos).',
      explicacao:
        'A questão foi oficialmente anulada pela FGV porque o enunciado não especificou a probabilidade de saída de recursos: um passivo contingente com probabilidade POSSÍVEL é divulgado em notas explicativas (B), mas um passivo contingente com probabilidade REMOTA não é reconhecido nem divulgado (A).',
    },
    {
      id: 'cfc251-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Um supermercado funciona na região sul do país. Em maio de 2024, devido às fortes chuvas, o supermercado perdeu todo o seu estoque. Nas demonstrações contábeis mensais, em 31/05/24, o supermercado optou por baixar todo o estoque, mesmo sem ter recebido um laudo oficial, de modo a tornar as demonstrações mais úteis aos tomadores de decisões. A informação apresenta a seguinte característica qualitativa:',
      alternativas: [
        { letra: 'A', texto: 'neutralidade.' },
        { letra: 'B', texto: 'materialidade.' },
        { letra: 'C', texto: 'verificabilidade.' },
        { letra: 'D', texto: 'tempestividade.' },
      ],
      gabarito: 'D',
      explicacao:
        'Tempestividade significa ter a informação disponível para os tomadores de decisão a tempo de poder influenciar suas decisões — baixar a perda já em 31/05/24, sem esperar o laudo posterior, garante utilidade tempestiva.',
    },
    {
      id: 'cfc251-q12',
      numero: 12,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual - ESTRUTURA CONCEITUAL PARA RELATÓRIO FINANCEIRO, as demonstrações contábeis consolidadas fornecem informações sobre os ativos, passivos, patrimônio líquido, receitas e despesas',
      alternativas: [
        { letra: 'A', texto: 'apenas das controladas.' },
        { letra: 'B', texto: 'apenas da controladora.' },
        { letra: 'C', texto: 'da controladora e de suas controladas, como entidades independentes.' },
        { letra: 'D', texto: 'da controladora e de suas controladas, como uma única entidade que reporta.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o item 3.15 da NBC TG Estrutura Conceitual, as demonstrações contábeis consolidadas apresentam os elementos da controladora e de suas controladas como se fossem uma única entidade que reporta.',
    },
    {
      id: 'cfc251-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual - ESTRUTURA CONCEITUAL PARA RELATÓRIO FINANCEIRO, patrimônio líquido é a participação nos ativos da entidade após',
      alternativas: [
        { letra: 'A', texto: 'a dedução de seus passivos.' },
        { letra: 'B', texto: 'a dedução de suas despesas.' },
        { letra: 'C', texto: 'o acréscimo de suas receitas.' },
        { letra: 'D', texto: 'o acréscimo de seus passivos.' },
      ],
      gabarito: 'A',
      explicacao:
        'Definição literal do item 4.63 da NBC TG Estrutura Conceitual: Patrimônio Líquido é a participação residual nos ativos da entidade após a dedução de todos os seus passivos (PL = Ativo − Passivo).',
    },
    {
      id: 'cfc251-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Segundo a NBC TG ESTRUTURA CONCEITUAL, para a representação dos relatórios financeiros ser fidedigna ela precisa ser',
      alternativas: [
        { letra: 'A', texto: 'completa, neutra e isenta de erros.' },
        { letra: 'B', texto: 'confiável, tempestiva e com erros mínimos.' },
        { letra: 'C', texto: 'tempestiva, útil e comparável.' },
        { letra: 'D', texto: 'consistente, completa e compreensível.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o item 2.13 da NBC TG Estrutura Conceitual, para ser representação perfeitamente fidedigna, a descrição deve ter três características: ser completa, neutra e isenta de erros.',
    },
    {
      id: 'cfc251-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'Segundo a NBC TG 26 (R5) - APRESENTAÇÃO DAS DEMONSTRAÇÕES CONTÁBEIS, quando da elaboração de demonstrações contábeis, a administração deve avaliar a capacidade de a entidade continuar em operação no futuro previsível, o que significa que as demonstrações contábeis devem ser elaboradas no pressuposto da',
      alternativas: [
        {
          letra: 'A',
          texto:
            'continuidade, a menos que a administração tenha a intenção de liquidar a entidade ou cessar seus negócios, ou ainda não possua uma alternativa realista senão a descontinuidade de suas atividades.',
        },
        {
          letra: 'B',
          texto: 'competência, sendo os itens reconhecidos como ativos, passivos, patrimônio líquido, receitas e despesas, inclusive para a demonstração de fluxo de caixa.',
        },
        {
          letra: 'C',
          texto:
            'materialidade e agregação, tendo a entidade que apresentar conjuntamente nas demonstrações contábeis cada classe material de itens semelhantes, aglutinando os de natureza ou função distinta mesmo que sejam materiais.',
        },
        {
          letra: 'D',
          texto: 'compensação de valores, ativos e passivos ou receitas e despesas devem ser compensados, exceto quando permitido exclusivamente por norma.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o item 25 da NBC TG 26 (R5), as demonstrações são elaboradas no pressuposto da continuidade, salvo intenção de liquidar ou cessar negócios ou ausência de alternativa realista. (B) DFC não segue competência; (C) itens de natureza distinta e materiais não devem ser aglutinados; (D) a regra é vedação à compensação.',
    },
    {
      id: 'cfc251-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'valor-justo-cpc31',
      enunciado:
        'Sobre a classificação e mensuração de ativos não circulantes mantidos para a venda, de acordo com a NBC TG 31 (R4) - ATIVO NÃO CIRCULANTE MANTIDO PARA VENDA E OPERAÇÃO DESCONTINUADA, analise as seguintes afirmativas:\nI. Os ativos não circulantes mantidos para a venda, desde que satisfeitos os critérios de classificação, são realocados para o ativo circulante da entidade.\nII. A classificação, a apresentação e a mensuração requeridas pela NBC TG 31 aplicáveis a ativo não circulante classificado como mantido para venda também se aplicam a ativo não circulante que seja classificado como destinado a ser distribuído aos sócios na sua condição de proprietários.\nIII. O ativo não circulante mantido para venda será mensurado pelo maior entre o seu valor contábil e o valor justo menos as despesas de venda.\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, somente.' },
        { letra: 'B', texto: 'I e II, somente.' },
        { letra: 'C', texto: 'I, II e III.' },
        { letra: 'D', texto: 'II, somente.' },
      ],
      gabarito: 'B',
      explicacao:
        'I (Correta): atendidos os critérios, reclassifica-se para o Ativo Circulante. II (Correta): item 5A da NBC TG 31 estende as regras aos ativos destinados à distribuição aos sócios. III (Incorreta): mensura-se pelo MENOR (não pelo maior) entre o valor contábil e o valor justo líquido de despesas de venda.',
    },
    {
      id: 'cfc251-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'A NBC TG ESTRUTURA CONCEITUAL descreve uma série de conceitos utilizados para a elaboração de relatórios financeiros para fins gerais. Relacione cada elemento a seguir com sua correta definição segundo a Estrutura Conceitual. Os elementos a, b e c correspondem, respectivamente, às definições',
      tabela: {
        colunas: ['Elemento', 'Definição'],
        linhas: [
          ['a. Despesa', 'I. Aumentos nos ativos, ou reduções nos passivos, que resultam em aumento no patrimônio líquido.'],
          ['b. Patrimônio Líquido', 'II. Reduções nos ativos, ou aumentos nos passivos, que resultam em reduções no patrimônio líquido.'],
          ['c. Receita', 'III. Participação residual nos ativos da entidade após a dedução de todos os seus passivos.'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'II – III – I.' },
        { letra: 'B', texto: 'I – III – II.' },
        { letra: 'C', texto: 'II – I – III.' },
        { letra: 'D', texto: 'I – II – III.' },
      ],
      gabarito: 'A',
      explicacao:
        'Despesa (a) = II (reduções nos ativos ou aumentos nos passivos que reduzem o PL); Patrimônio Líquido (b) = III (participação residual nos ativos após dedução dos passivos); Receita (c) = I (aumentos nos ativos ou reduções nos passivos que aumentam o PL). Sequência: II – III – I.',
    },
    {
      id: 'cfc251-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'De acordo com a NBC TG 25 (R2) - PROVISÕES, PASSIVOS CONTINGENTES E ATIVOS CONTINGENTES, provisão é um passivo de prazo incerto ou de valor incerto. Considere que a sociedade empresária Beta tenha recebido laudo de seu advogado sobre um provável pagamento de processo trabalhista, entretanto com mensuração ainda não confiável. Nesse caso, o seu reconhecimento nas demonstrações financeiras deve ser',
      alternativas: [
        { letra: 'A', texto: 'como apropriação por competência no balanço patrimonial.' },
        { letra: 'B', texto: 'como provisão trabalhista no balanço patrimonial.' },
        { letra: 'C', texto: 'não realizar reconhecimento de provisão trabalhista no balanço patrimonial e não divulgar em nota explicativa.' },
        {
          letra: 'D',
          texto: 'não realizar reconhecimento de provisão trabalhista no balanço patrimonial, mas divulgar em nota explicativa como passivo contingente.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Para reconhecer uma provisão, os três critérios (obrigação presente, saída provável e estimativa confiável) são cumulativos. Como a mensuração ainda NÃO é confiável, não se reconhece no passivo, divulgando-se como passivo contingente em nota explicativa.',
    },
    {
      id: 'cfc251-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'De acordo com a NBC TG 09 (R1) - DEMONSTRAÇÃO DO VALOR ADICIONADO, considerando que a sociedade empresária "B" possui reversão de perdas estimadas com créditos de liquidação duvidosa, essa informação deve ser apresentada, em sua DVA, do seguinte modo:',
      alternativas: [
        { letra: 'A', texto: 'em remuneração de capitais próprios, na segunda parte da DVA.' },
        { letra: 'B', texto: 'em remuneração de capitais de terceiros, na segunda parte da DVA.' },
        { letra: 'C', texto: 'em valor adicionado recebido em transferência, na primeira parte da DVA.' },
        { letra: 'D', texto: 'em riqueza criada pela própria entidade, na primeira parte da DVA.' },
      ],
      gabarito: 'D',
      explicacao:
        'Na estrutura da DVA (NBC TG 09 R1), a constituição e a reversão de PECLD compõem o grupo 1 (Receitas), integrando a riqueza criada pela própria entidade na primeira parte da demonstração.',
    },
    {
      id: 'cfc251-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'A Demonstração do Valor Adicionado proporciona aos usuários das demonstrações contábeis informações relativas à riqueza criada pela entidade em determinado período e à forma como tais riquezas foram distribuídas. Na distribuição do valor adicionado, o total de "Remuneração de capitais próprios" deve ser igual',
      alternativas: [
        { letra: 'A', texto: 'às reservas de lucro reportadas no Balanço Patrimonial.' },
        { letra: 'B', texto: 'ao pagamento de dividendos reportado na Demonstração dos Fluxos de Caixa.' },
        { letra: 'C', texto: 'ao resultado líquido do exercício reportado na Demonstração do Resultado do Período.' },
        { letra: 'D', texto: 'à distribuição de dividendos reportada na Demonstração das Mutações do Patrimônio Líquido.' },
      ],
      gabarito: 'C',
      explicacao:
        'Na segunda parte da DVA, a Remuneração de Capitais Próprios soma Juros sobre Capital Próprio (JCP), Dividendos e Lucros Retidos/Prejuízo do exercício — o que totaliza exatamente o Resultado Líquido do Exercício apresentado na DRE.',
    },
    {
      id: 'cfc251-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'Uma loja que vende produtos de escritório apresentava os saldos em 31/12/2023 descritos na tabela abaixo. Assinale a opção que indica o saldo do valor adicionado líquido produzido pela loja, apresentado em sua Demonstração do Valor Adicionado em 31/12/2023.',
      tabela: {
        colunas: ['Conta', 'Valor (R$)'],
        linhas: [
          ['Custo da mercadoria vendida (inclui os valores dos impostos recuperáveis)', 'R$ 80.000,00'],
          ['Despesa de depreciação dos ativos imobilizados', 'R$ 15.000,00'],
          ['Perdas estimadas com crédito de liquidação duvidosa', 'R$ 6.000,00'],
          ['Perdas por desvalorização dos ativos imobilizados', 'R$ 10.000,00'],
          ['Receita de contrato com clientes', 'R$ 200.000,00'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$ 89.000,00.' },
        { letra: 'B', texto: 'R$ 114.000,00.' },
        { letra: 'C', texto: 'R$ 104.000,00.' },
        { letra: 'D', texto: 'R$ 194.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Receitas (200.000 − PECLD 6.000 = 194.000) − Insumos adquiridos de terceiros (CMV com impostos 80.000 + Perdas por desvalorização de ativos 10.000 = 90.000) = VA Bruto R$ 104.000 − Retenção de Depreciação (15.000) = Valor Adicionado Líquido Produzido de R$ 89.000,00.',
    },
    {
      id: 'cfc251-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'De acordo com a NBC TG 25 (R2) - PROVISÕES, PASSIVOS CONTINGENTES E ATIVOS CONTINGENTES, a entidade deve divulgar, em notas explicativas, para cada classe de passivo contingente na data do balanço, uma breve descrição da natureza do passivo contingente, a menos que a possibilidade de ocorrer qualquer desembolso na liquidação seja',
      alternativas: [
        { letra: 'A', texto: 'remota.' },
        { letra: 'B', texto: 'possível.' },
        { letra: 'C', texto: 'provável.' },
        { letra: 'D', texto: 'possível e provável.' },
      ],
      gabarito: 'A',
      explicacao:
        'Item 86 da NBC TG 25 (R2): a divulgação em notas explicativas de cada classe de passivo contingente é obrigatória, a menos que seja REMOTA a possibilidade de ocorrer qualquer desembolso na liquidação.',
    },
    {
      id: 'cfc251-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'A sociedade empresária Solar administra a carreira de influenciadores digitais. As empresas interessadas em divulgar o seu produto ou serviço por meio dos influenciadores devem pagar para a Solar R$ 20.000,00 por um pacote que consiste em oito inserções em redes sociais, sendo quatro ao mês. Em 01/05/2024, a Cia Yellow assinou contrato e pagou, à vista, R$ 20.000,00 para a Cia Solar. Foram realizadas quatro inserções em junho e quatro em julho. A Cia Yellow estimou que, por conta da divulgação, o seu faturamento aumentou em R$ 15.000,00 em agosto e em R$ 18.000,00 em setembro. De acordo com o Regime de Competência, a despesa com a divulgação deve ser reconhecida pela Cia Yellow do seguinte modo:',
      alternativas: [
        { letra: 'A', texto: 'R$ 20.000,00 em maio.' },
        { letra: 'B', texto: 'R$ 10.000,00 em junho e R$ 10.000,00 em julho.' },
        { letra: 'C', texto: 'R$ 10.000,00 em agosto e R$ 10.000,00 em setembro.' },
        { letra: 'D', texto: 'R$ 5.000,00 em cada um dos meses de junho a setembro.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo Regime de Competência, a despesa de publicidade é reconhecida quando os serviços são efetivamente prestados (em maio o pagamento antecipado fica no Ativo como Despesa Antecipada). Como 4 inserções ocorreram em junho (50%) e 4 em julho (50%), reconhece-se R$ 10.000,00 em junho e R$ 10.000,00 em julho.',
    },
    {
      id: 'cfc251-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em 01/09/2024, uma sociedade empresária localizada em Belo Horizonte adquiriu aparelhos de informática de Manaus por R$ 40.000,00. O frete para a entrega por caminhão era de R$ 2.000,00. No entanto, para receber os aparelhos mais rápido, a sociedade empresária solicitou a entrega por avião e pagou o valor de R$ 5.500,00 pelo frete. A instalação dos aparelhos no escritório custou R$ 1.000,00. Ainda, foram gastos R$ 2.000,00 com testes para verificar se os aparelhos estavam funcionando corretamente. O valor dos aparelhos de informática a serem registrados no ativo imobilizado da sociedade empresária é de',
      alternativas: [
        { letra: 'A', texto: 'R$ 43.000,00.' },
        { letra: 'B', texto: 'R$ 45.000,00.' },
        { letra: 'C', texto: 'R$ 46.500,00.' },
        { letra: 'D', texto: 'R$ 48.500,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Compõem o custo inicial do imobilizado (NBC TG 27) todos os custos diretamente atribuíveis efetivamente incorridos: Preço (R$ 40.000) + Frete aéreo pago (R$ 5.500) + Instalação (R$ 1.000) + Testes de funcionamento (R$ 2.000) = R$ 48.500,00.',
    },
    {
      id: 'cfc251-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Em janeiro de 2025, um artista, que possui uma empresa, estava em um evento estratégico em um resort na Bahia. Ao voltar da viagem, descobriu que um influenciador digital, que também estava no evento, divulgou fotos e vídeos do artista em redes sociais. A empresa do artista entrou na justiça por quebra de privacidade contra o resort e contra o influenciador, pedindo, respectivamente, R$ 10.000,00 e R$ 15.000,00. Os advogados da empresa do artista julgaram que as chances de ganho das causas eram, respectivamente, remota e possível. Com base no julgamento dos advogados, a empresa deve apresentar, em suas demonstrações contábeis, um ativo contingente',
      alternativas: [
        { letra: 'A', texto: 'igual a zero.' },
        { letra: 'B', texto: 'de R$ 10.000,00.' },
        { letra: 'C', texto: 'de R$ 15.000,00.' },
        { letra: 'D', texto: 'de R$ 25.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pela NBC TG 25 (R2), ativos contingentes NÃO são reconhecidos no balanço patrimonial (só se reconhece ativo quando o ganho é praticamente certo) e sequer são divulgados quando a chance é apenas possível ou remota. Logo, o valor apresentado nas demonstrações contábeis é igual a zero.',
    },
    {
      id: 'cfc251-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'A Cia Lua atua no setor de comércio de relógios e tem 20 empregados. Todos os anos, na primeira semana de janeiro, a empresa contrata uma equipe de médicos para ir ao escritório realizar exames de rotina em seus empregados. Em janeiro de 2025, os gastos com os médicos foram de R$ 6.000,00. Do valor, 20% são pagos pelos empregados, enquanto o restante é pago pela empresa. O impacto do atendimento médico na Demonstração do Resultado da Cia Lua em janeiro de 2025, de acordo com o Regime de Competência, foi de',
      alternativas: [
        { letra: 'A', texto: '-R$ 400,00.' },
        { letra: 'B', texto: '-R$ 500,00.' },
        { letra: 'C', texto: '-R$ 4.800,00.' },
        { letra: 'D', texto: '-R$ 6.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Os exames ocorreram integralmente em janeiro (competência de janeiro). Como 20% (R$ 1.200) são pagos pelos empregados, apenas os 80% arcados pela empresa configuram despesa da Cia Lua: 80% × R$ 6.000,00 = −R$ 4.800,00 na DRE.',
    },
    {
      id: 'cfc251-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em fevereiro de 2025, um hotel adquiriu um televisor de 98 polegadas para que os seus hóspedes assistissem à cerimônia do Oscar, em março. O preço do televisor era de R$ 40.000,00. Na data da compra foi acordado com o fornecedor que o pagamento seria realizado por Pix e, em decorrência, o hotel obteve uma redução de 5% sobre o preço original. Assinale a opção que indica a contrapartida da diminuição de R$ 38.000,00 na conta "Disponibilidades", nas demonstrações contábeis do hotel.',
      alternativas: [
        { letra: 'A', texto: 'Ativo imobilizado de R$ 38.000,00.' },
        { letra: 'B', texto: 'Ativo imobilizado de R$ 40.000,00 e receita financeira de R$ 2.000,00.' },
        { letra: 'C', texto: 'Ativo imobilizado de R$ 40.000,00 e outras receitas de R$ 2.000,00.' },
        { letra: 'D', texto: 'Ativo imobilizado de R$ 40.000,00 e retificação do ativo imobilizado de R$ 2.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o item 16(a) da NBC TG 27 (R4), descontos comerciais e abatimentos negociados na compra deduzem diretamente o custo de aquisição do ativo imobilizado: R$ 40.000 × (1 − 5%) = R$ 38.000,00 debitados em Ativo Imobilizado.',
    },
    {
      id: 'cfc251-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma empresa de doces e bolos possui em 31/12/X0 os seguintes saldos em seu Balanço Patrimonial:\n• Caixa e equivalentes de caixa: R$ 100.000,00;\n• Empréstimos a pagar de curto prazo: R$ 250.000,00;\n• Financiamentos a pagar de longo prazo: R$ 330.000,00;\n• Imobilizado: R$ 450.000,00;\n• Intangível: R$ 320.000,00;\n• Estoques: R$ 250.000,00;\n• Capital Social: R$ 540.000,00.\nCom base nesses saldos, o valor do ativo não circulante da empresa é',
      alternativas: [
        { letra: 'A', texto: 'R$ 770.000,00.' },
        { letra: 'B', texto: 'R$ 350.000,00.' },
        { letra: 'C', texto: 'R$ 1.020.000,00.' },
        { letra: 'D', texto: 'R$ 450.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Integram o Ativo Não Circulante: Imobilizado (R$ 450.000) + Intangível (R$ 320.000) = R$ 770.000,00. Caixa e Estoques são Ativo Circulante; Empréstimos e Financiamentos são Passivo; Capital Social é PL.',
    },
    {
      id: 'cfc251-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'A empresa ABC S.A. comprou materiais, em agosto de X1, com a finalidade de utilizá-los em suas atividades. O pagamento foi realizado em novembro de X1, e os materiais foram utilizados na prestação de serviços em setembro de X1. Esses materiais devem ser reconhecidos como despesa no mês de',
      alternativas: [
        { letra: 'A', texto: 'novembro de X1.' },
        { letra: 'B', texto: 'setembro de X1.' },
        { letra: 'C', texto: 'agosto de X1.' },
        { letra: 'D', texto: 'dezembro de X1.' },
      ],
      gabarito: 'B',
      explicacao:
        'Em agosto os materiais entram no Ativo (Estoque/Almoxarifado). Pelo Regime de Competência, eles se tornam despesa no mês em que são consumidos na prestação de serviços — ou seja, em setembro de X1 (independentemente do pagamento em novembro).',
    },
    {
      id: 'cfc251-q30',
      numero: 30,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Relacione as contas contábeis do balanço patrimonial apresentadas a seguir com seus respectivos grupos contábeis.\n1. Empréstimos a pagar após 12 meses.  |  2. Contas a receber em 5 meses.  |  3. Contas a pagar em 3 meses.  |  4. Imóveis para uso por 10 anos.\n( ) Ativo Circulante.\n( ) Ativo Não Circulante.\n( ) Passivo Circulante.\n( ) Passivo Não Circulante.\nA relação correta, na ordem apresentada, é',
      alternativas: [
        { letra: 'A', texto: '4 – 2 – 1 – 3.' },
        { letra: 'B', texto: '2 – 4 – 3 – 1.' },
        { letra: 'C', texto: '3 – 1 – 2 – 4.' },
        { letra: 'D', texto: '1 – 3 – 4 – 2.' },
      ],
      gabarito: 'B',
      explicacao:
        'Ativo Circulante = Contas a receber em 5 meses (2). Ativo Não Circulante = Imóveis para uso por 10 anos (4). Passivo Circulante = Contas a pagar em 3 meses (3). Passivo Não Circulante = Empréstimos a pagar após 12 meses (1). Sequência: 2 – 4 – 3 – 1.',
    },
    {
      id: 'cfc251-q31',
      numero: 31,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'Assinale a opção que contempla apenas componentes do Patrimônio Líquido, descritos na Lei nº 6.404/76 e alterações posteriores.',
      alternativas: [
        { letra: 'A', texto: 'Capital Social – Investimentos – Ações em Tesouraria.' },
        { letra: 'B', texto: 'Capital Social – Dividendos Obrigatórios a Pagar – Ajustes de Avaliação Patrimonial.' },
        { letra: 'C', texto: 'Reservas de Capital – Reservas de Lucros – Ações em Tesouraria.' },
        { letra: 'D', texto: 'Ajustes de Avaliação Patrimonial – Capital Social – Debêntures.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo art. 178, §2º, III, da Lei 6.404/76, Reservas de Capital, Reservas de Lucros e Ações em Tesouraria pertencem integralmente ao Patrimônio Líquido. (A) Investimentos é ANC; (B) Dividendos Obrigatórios a Pagar é Passivo Circulante; (D) Debêntures é Passivo.',
    },
    {
      id: 'cfc251-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'A companhia investidora Alfa S.A., obrigada legalmente a elaborar demonstrações financeiras consolidadas, possui as participações societárias indicadas na tabela abaixo. Com base exclusivamente nas informações acima, o montante registrado na conta de participação de acionistas não controladores no balanço consolidado da investidora Alfa S.A. em 31/12/2023 deverá ser de',
      tabela: {
        colunas: ['Investida', '% de participação de Alfa S.A.', 'PL da investida em 31/12/2023'],
        linhas: [
          ['Kappa (controlada)', '90%', 'R$ 1.000.000,00'],
          ['Sigma (controlada)', '70%', 'R$ 700.000,00'],
          ['Zeta (coligada)', '25%', 'R$ 600.000,00'],
          ['Delta (sem influência significativa)', '15%', 'R$ 900.000,00'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$ 100.000,00.' },
        { letra: 'B', texto: 'R$ 310.000,00.' },
        { letra: 'C', texto: 'R$ 760.000,00.' },
        { letra: 'D', texto: 'R$ 1.525.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Somente CONTROLADAS são consolidadas linha a linha e geram Participação de Não Controladores (coligadas e participações sem influência significativa não entram). Kappa: 10% × R$ 1.000.000 = R$ 100.000. Sigma: 30% × R$ 700.000 = R$ 210.000. Total PNC = R$ 310.000,00.',
    },
    {
      id: 'cfc251-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma empresa adquiriu uma máquina e registrou na contabilidade os seguintes dispêndios:\n• Preço de aquisição: R$ 500.000,00;\n• Imposto de importação: R$ 50.000,00 (não recuperável);\n• Preparação do local: R$ 100.000,00;\n• Custo com materiais consumido na realização de testes de funcionamento: R$ 50.000,00;\n• Honorários dos técnicos que realizaram os testes: R$ 60.000,00;\n• Vida útil estimada: 10 anos; Valor residual: R$ 100.000,00.\nDe acordo com a NBC TG 27 (R4) - ATIVO IMOBILIZADO, o custo da máquina, ou seja, o valor contábil de registro inicial desse imobilizado, será de',
      alternativas: [
        { letra: 'A', texto: 'R$ 500.000,00.' },
        { letra: 'B', texto: 'R$ 550.000,00.' },
        { letra: 'C', texto: 'R$ 650.000,00.' },
        { letra: 'D', texto: 'R$ 760.000,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Custo inicial = Preço (500.000) + Imposto de importação não recuperável (50.000) + Preparação do local (100.000) + Materiais de testes (50.000) + Honorários dos técnicos dos testes (60.000) = R$ 760.000,00. O valor residual só é descontado para calcular a base depreciável, não o custo inicial.',
    },
    {
      id: 'cfc251-q34',
      numero: 34,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma empresa adquiriu uma máquina em 01/01/2020 pelo custo total de R$ 240.000,00. No registro inicial da máquina no imobilizado, a empresa estimou a vida útil da máquina em 8 anos, sem valor residual. Na data da aquisição, a empresa iniciou a depreciação pelo método linear. Em 31/12/2024, a empresa reavaliou a vida útil para 10 anos, aumentando em 2 anos a vida útil inicialmente estimada. Além disso, verificou que o valor residual da máquina passou a ser de R$ 40.000,00. Com base exclusivamente nos dados acima apresentados, o valor anual da despesa de depreciação a ser contabilizada a partir das alterações ocorridas em 31/12/2024 deve ser de',
      alternativas: [
        { letra: 'A', texto: 'R$ 40.000,00.' },
        { letra: 'B', texto: 'R$ 30.000,00.' },
        { letra: 'C', texto: 'R$ 18.000,00.' },
        { letra: 'D', texto: 'R$ 10.000,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Depreciação anual inicial = R$ 240.000 ÷ 8 = R$ 30.000/ano. Em 31/12/2024 (após 5 anos: 2020 a 2024), depreciação acumulada = 5 × R$ 30.000 = R$ 150.000 → Valor Contábil = R$ 90.000. Com a nova vida útil total de 10 anos, restam 10 − 5 = 5 anos; com novo valor residual de R$ 40.000, a nova depreciação anual prospectiva é (R$ 90.000 − R$ 40.000) ÷ 5 = R$ 10.000,00.',
    },
    {
      id: 'cfc251-q35',
      numero: 35,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'A Indústria Cadeiras Maceió Ltda. produz e comercializa cadeiras de escritório. No mês de setembro de X4, a empresa produziu 30.000 cadeiras e não possuía estoque inicial. No mês, vendeu 24.000 unidades a um preço unitário de R$ 100,00. Os custos variáveis totais somaram R$ 1.800.000,00. Os custos fixos totalizaram R$ 200.000,00. As despesas fixas somaram R$ 100.000,00. Com base nessas informações, o lucro obtido com as vendas, aplicando o método de custeio variável, foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 660.000,00.' },
        { letra: 'B', texto: 'R$ 960.000,00.' },
        { letra: 'C', texto: 'R$ 700.000,00.' },
        { letra: 'D', texto: 'R$ 300.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Custo Variável Unitário = R$ 1.800.000 ÷ 30.000 = R$ 60,00/un. Receita de vendas = 24.000 × R$ 100 = R$ 2.400.000. CPV Variável = 24.000 × R$ 60 = R$ 1.440.000. Margem de Contribuição = R$ 960.000. No custeio variável, deduzem-se 100% dos custos fixos (R$ 200.000) e despesas fixas (R$ 100.000): Lucro = 960.000 − 200.000 − 100.000 = R$ 660.000,00.',
    },
    {
      id: 'cfc251-q36',
      numero: 36,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Em janeiro de 2024, uma fábrica que produz bolas de futebol incorreu nos seguintes gastos: aluguel do imóvel e das máquinas: R$ 30.000,00; embalagens indispensáveis ao produto final: R$ 2.000,00; matéria-prima: R$ 10.000,00; seguro do imóvel: R$ 5.000,00. Assinale a opção que indica os custos fixos da fábrica no mês.',
      alternativas: [
        { letra: 'A', texto: 'R$ 5.000,00.' },
        { letra: 'B', texto: 'R$ 30.000,00.' },
        { letra: 'C', texto: 'R$ 35.000,00.' },
        { letra: 'D', texto: 'R$ 45.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Custos fixos independem do volume produzido: Aluguel do imóvel e máquinas (R$ 30.000) + Seguro do imóvel (R$ 5.000) = R$ 35.000,00. Matéria-prima e embalagens indispensáveis ao produto são custos variáveis.',
    },
    {
      id: 'cfc251-q37',
      numero: 37,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Leia o fragmento a seguir:\n"Departamento é a unidade _____ administrativa para a Contabilidade de Custos, representada, na maioria dos casos, por pessoas e máquinas, em que se desenvolvem atividades _____."\nAssinale a opção cujos itens completam corretamente as lacunas do fragmento.',
      alternativas: [
        { letra: 'A', texto: 'padrão – heterogêneas' },
        { letra: 'B', texto: 'mínima – homogêneas' },
        { letra: 'C', texto: 'máxima – complementares' },
        { letra: 'D', texto: 'padrão – complementares' },
      ],
      gabarito: 'B',
      explicacao:
        'Conceito clássico de Eliseu Martins em Contabilidade de Custos: Departamento é a unidade MÍNIMA administrativa para a Contabilidade de Custos, em que se desenvolvem atividades HOMOGÊNEAS.',
    },
    {
      id: 'cfc251-q38',
      numero: 38,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Gasto pode ser definido como o sacrifício financeiro necessário para obter um produto ou serviço, representado pela entrega ou promessa de entrega de ativos. Em relação ao tema, analise as afirmativas a seguir.\nI. Custo é um gasto diretamente relacionado a um bem ou serviço utilizado na produção de outros bens e serviços.\nII. Despesa é um gasto com bens ou serviços consumidos direta ou indiretamente para obtenção de receitas.\nIII. Investimento é um gasto que se tornou um item do patrimônio líquido em função da expectativa de geração futura de caixa para a entidade ou em função de sua vida útil.\nIV. Desembolso é um gasto que ocorre quando bens ou serviços são consumidos de forma anormal e/ou involuntária que afetam diretamente o resultado da entidade.\nEstão corretas as afirmativas',
      alternativas: [
        { letra: 'A', texto: 'III e IV, apenas.' },
        { letra: 'B', texto: 'I, II e III, apenas.' },
        { letra: 'C', texto: 'I e II, apenas.' },
        { letra: 'D', texto: 'II, III e IV, apenas.' },
      ],
      gabarito: 'C',
      explicacao:
        'I e II trazem as definições corretas de Custo e Despesa. III está incorreta porque Investimento é ativado (Ativo, não Patrimônio Líquido). IV está incorreta porque define PERDA (consumo anormal/involuntário), e não Desembolso (pagamento).',
    },
    {
      id: 'cfc251-q39',
      numero: 39,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Em 01/01/2024, uma loja de teclados apresentava os seguintes saldos em seu balanço patrimonial: Disponibilidades R$ 60.000,00; Estoque R$ 240.000,00 (400 unidades); Patrimônio Líquido R$ 300.000,00. Cada teclado era vendido por R$ 1.000,00. No primeiro semestre de 2024, os gastos fixos da loja e do escritório foram: Aluguel R$ 36.000,00; Depreciação R$ 30.000,00; Salários R$ 60.000,00. Além disso, foi paga, antecipadamente, uma despesa de R$ 4.000,00 relacionada ao segundo semestre do ano. O ponto de equilíbrio contábil da loja, em unidades, no primeiro semestre de 2024, foi de',
      alternativas: [
        { letra: 'A', texto: '240.' },
        { letra: 'B', texto: '300.' },
        { letra: 'C', texto: '315.' },
        { letra: 'D', texto: '375.' },
      ],
      gabarito: 'C',
      explicacao:
        'Custo unitário do teclado = R$ 240.000 ÷ 400 = R$ 600,00. MCu = R$ 1.000 − R$ 600 = R$ 400,00. Gastos fixos de competência do 1º semestre = 36.000 + 30.000 + 60.000 = R$ 126.000,00 (a despesa antecipada de R$ 4.000 pertence ao 2º semestre). PEC = R$ 126.000 ÷ R$ 400 = 315 unidades.',
    },
    {
      id: 'cfc251-q40',
      numero: 40,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'controladoria-transferencia-eva',
      enunciado:
        'Acerca do Modelo de Determinação do Preço de Transferência, avalie as afirmativas a seguir.\nI. No Modelo de Preço de Transferência Baseado em Custo Total Realizado (Full Cost), o bem/serviço é transferido pelo valor resultante do somatório dos custos totais incorridos (fixos e variáveis) dividido pelo volume de produção de um determinado período (custeio por absorção).\nII. No Modelo de Preço de Transferência Baseado em Negociação entre os Gestores, o bem/serviço é transferido pelo preço vigente no mercado, que pode ser um preço médio.\nIII. No Modelo de Preço de Transferência Baseado em Custo de Oportunidade, o preço do bem/serviço transferido estrutura-se a partir da premissa de que deveria refletir o valor do benefício possível de ser auferido na melhor alternativa econômica de obtenção dos insumos demandados.\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, apenas.' },
        { letra: 'B', texto: 'I e II, apenas.' },
        { letra: 'C', texto: 'I e III, apenas.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'C',
      explicacao:
        'I e III estão corretas. II está incorreta porque descreve o modelo baseado em Preço de Mercado, e não o modelo baseado em Negociação entre os Gestores (no qual o valor resulta de livre acordo interno entre as divisões).',
    },
    {
      id: 'cfc251-q41',
      numero: 41,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Analise as contas do Balanço Patrimonial abaixo. O Índice de Liquidez Seca e o Índice de Liquidez Corrente são, respectivamente, iguais a',
      tabela: {
        colunas: ['ATIVO', '2023', 'PASSIVO', '2023'],
        linhas: [
          ['Caixa', 'R$ 5.000,00', 'Fornecedores', 'R$ 15.000,00'],
          ['Aplicações financeiras', 'R$ 10.000,00', 'Impostos a pagar', 'R$ 5.000,00'],
          ['Contas a receber', 'R$ 15.000,00', 'Empréstimos de curto prazo', 'R$ 10.000,00'],
          ['Estoques', 'R$ 30.000,00', 'Empréstimos de longo prazo', 'R$ 20.000,00'],
          ['Imobilizado', 'R$ 10.000,00', 'Patrimônio líquido', 'R$ 80.000,00'],
          ['Intangível', 'R$ 50.000,00', '', ''],
          ['Investimentos', 'R$ 10.000,00', '', ''],
          ['TOTAL', 'R$ 130.000,00', 'TOTAL', 'R$ 130.000,00'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: '2,00 e 1,00.' },
        { letra: 'B', texto: '1,00 e 2,00.' },
        { letra: 'C', texto: '1,00 e 2,60.' },
        { letra: 'D', texto: '2,00 e 0,75.' },
      ],
      gabarito: 'B',
      explicacao:
        'Ativo Circulante = Caixa (5k) + Aplicações (10k) + Contas a receber (15k) + Estoques (30k) = R$ 60.000. Passivo Circulante = Fornecedores (15k) + Impostos a pagar (5k) + Empréstimos CP (10k) = R$ 30.000. Liquidez Seca = (60k − 30k) ÷ 30k = 1,00. Liquidez Corrente = 60k ÷ 30k = 2,00.',
    },
    {
      id: 'cfc251-q42',
      numero: 42,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'A Lei Orçamentária Anual de cada ente federado deverá conter todas as receitas e despesas de todos os Poderes, órgãos, entidades, fundos e fundações instituídas e mantidas pelo Poder Público. Esse princípio orçamentário é denominado',
      alternativas: [
        { letra: 'A', texto: 'Unidade.' },
        { letra: 'B', texto: 'Universalidade.' },
        { letra: 'C', texto: 'Exclusividade.' },
        { letra: 'D', texto: 'Orçamento Bruto.' },
      ],
      gabarito: 'B',
      explicacao:
        'O princípio da Universalidade determina que a LOA deve conter TODAS as receitas e TODAS as despesas de todos os Poderes, órgãos, entidades, fundos e fundações instituídas e mantidas pelo Poder Público.',
    },
    {
      id: 'cfc251-q43',
      numero: 43,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'De acordo com a NBC TSP ESTRUTURA CONCEITUAL - ESTRUTURA CONCEITUAL PARA ELABORAÇÃO E DIVULGAÇÃO DE INFORMAÇÃO CONTÁBIL DE PROPÓSITO GERAL PELAS ENTIDADES DO SETOR PÚBLICO, as informações financeiras e não financeiras são relevantes quando',
      alternativas: [
        { letra: 'A', texto: 'permitem que os usuários compreendam o seu significado.' },
        { letra: 'B', texto: 'retratam a substância da transação, a qual pode não corresponder, necessariamente, à sua forma jurídica.' },
        {
          letra: 'C',
          texto: 'são capazes de influenciar significativamente o cumprimento dos objetivos da elaboração e da divulgação da informação contábil.',
        },
        {
          letra: 'D',
          texto: 'estão disponíveis aos usuários a tempo de serem úteis para fins de prestação de contas, responsabilização e tomada de decisão.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Item 3.6 da NBC TSP Estrutura Conceitual: informações financeiras e não financeiras são relevantes caso sejam capazes de influenciar significativamente o cumprimento dos objetivos da elaboração e divulgação da informação contábil. (A) Compreensibilidade; (B) Representação Fidedigna; (D) Tempestividade.',
    },
    {
      id: 'cfc251-q44',
      numero: 44,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'Com relação aos usuários dos Relatórios Contábeis de Propósito Geral das Entidades do Setor Público (RCPGs), avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.\n( ) Os RCPGs devem ser elaborados e divulgados, principalmente, para atender às necessidades de informações dos usuários dos serviços e dos provedores de recursos, quando estes detêm a prerrogativa de exigir que a entidade do setor público divulgue as informações que atendam às suas necessidades específicas.\n( ) Os membros do Poder Legislativo são também usuários primários dos RCPGs e utilizam extensiva e continuamente os relatórios enquanto atuam como representantes dos interesses dos usuários de serviços e dos provedores de recursos.\n( ) Alguns usuários dos serviços e alguns provedores de recursos que dependem dos RCPGs para obter informações podem não ser cidadãos, como agências bilaterais ou multilaterais.\nDe acordo com a NBC TSP ESTRUTURA CONCEITUAL, as afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'V – F – F.' },
        { letra: 'B', texto: 'V – F – V.' },
        { letra: 'C', texto: 'F – V – V.' },
        { letra: 'D', texto: 'V – V – F.' },
      ],
      gabarito: 'C',
      explicacao:
        '1ª (F): Os RCPGs destinam-se aos usuários que NÃO detêm a prerrogativa de exigir informações específicas sob medida. 2ª (V): Membros do Legislativo são usuários primários como representantes da população. 3ª (V): Usuários/provedores podem incluir entidades não cidadãs, como agências bilaterais ou multilaterais. Sequência: F – V – V.',
    },
    {
      id: 'cfc251-q45',
      numero: 45,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'controladoria-transferencia-eva',
      enunciado:
        'Em 2022, uma entidade tinha o seu desempenho financeiro analisado com base no Retorno sobre o Investimento. Em 2023, a administração da entidade determinou que o seu desempenho passasse a ser avaliado com base no EVA (Valor Econômico Agregado). Uma vantagem dessa substituição é a incorporação, na avaliação,',
      alternativas: [
        { letra: 'A', texto: 'do custo de oportunidade.' },
        { letra: 'B', texto: 'das receitas operacionais.' },
        { letra: 'C', texto: 'das despesas operacionais.' },
        { letra: 'D', texto: 'das receitas financeiras.' },
      ],
      gabarito: 'A',
      explicacao:
        'Diferente do ROI tradicional, o EVA (Economic Value Added) subtrai do lucro operacional líquido após impostos (NOPAT) o custo total do capital investido, incorporando diretamente o custo de oportunidade do capital.',
    },
    {
      id: 'cfc251-q46',
      numero: 46,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'controladoria-transferencia-eva',
      enunciado:
        'A Administração de uma empresa, na elaboração de seu plano estratégico, deve observar aspectos de formalidade necessários. A respeito desse tema, avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.\n( ) O Plano Estratégico deve ser executado pela Controladoria sob o comando da alta administração da empresa.\n( ) Uma vez elaborado e aprovado, o Plano Estratégico não deve ser alterado ou ajustado.\n( ) Planejamento Estratégico é a atividade que se ocupa da implementação do Plano Estratégico e assegura que os recursos necessários foram obtidos e também que estão sendo usados de maneira eficiente.\n( ) A elaboração de um Planejamento Estratégico deve levar em consideração que todas as decisões são interdependentes, sejam elas simples ou complexas. Assim, um dos principais desafios dessa atividade é um ajustamento dessa cadeia sistêmica de decisões e a avaliação de suas consequências.\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'F – V – V – F.' },
        { letra: 'B', texto: 'F – V – F – V.' },
        { letra: 'C', texto: 'V – F – F – V.' },
        { letra: 'D', texto: 'V – F – V – F.' },
      ],
      gabarito: 'C',
      explicacao:
        '1ª (V): A Controladoria coordena e executa o processo sob comando da alta administração. 2ª (F): O plano estratégico é dinâmico e deve ser revisado/ajustado diante de mudanças ambientais. 3ª (F): A definição descrita refere-se ao Controle Gerencial (não ao Planejamento Estratégico). 4ª (V): Decisões estratégicas formam uma cadeia sistêmica interdependente. Sequência: V – F – F – V.',
    },
    {
      id: 'cfc251-q47',
      numero: 47,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Uma empresa de auditoria independente precisou contratar o trabalho de um especialista na área de Tecnologia da Informação. Após receber as conclusões do especialista, foi constatado que esse trabalho era adequado para fins da auditoria. Com base na NBC TA 620 – UTILIZAÇÃO DO TRABALHO DE ESPECIALISTAS, assinale a afirmativa correta acerca da responsabilidade do auditor ao emitir a sua opinião.',
      alternativas: [
        { letra: 'A', texto: 'O auditor tem sua responsabilidade dividida com o especialista em todo o trabalho.' },
        {
          letra: 'B',
          texto: 'O auditor é o único responsável por expressar opinião de auditoria, e essa responsabilidade não é reduzida pelo trabalho de especialista contratado pelo auditor.',
        },
        { letra: 'C', texto: 'O auditor é responsável pela parte contábil, e o especialista, pelo trabalho que fez.' },
        {
          letra: 'D',
          texto: 'O auditor, modificando sua opinião em virtude do trabalho do especialista, não terá nenhuma responsabilidade, sendo a responsabilidade transferida ao especialista.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Item 3 da NBC TA 620: o auditor tem responsabilidade exclusiva pela opinião de auditoria expressa, e essa responsabilidade não é reduzida pela utilização do trabalho de especialista contratado pelo auditor.',
    },
    {
      id: 'cfc251-q48',
      numero: 48,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-opinioes-enfase',
      enunciado:
        'No exercício de 2024, uma sociedade empresária foi incluída em um Plano de Refinanciamento de Impostos. O fato foi apropriadamente divulgado nas demonstrações contábeis. Mesmo sendo divulgado o Plano de Refinanciamento de Impostos, o auditor julgou que o assunto é de importância fundamental para o entendimento pelos usuários das demonstrações contábeis. Assim, o auditor independente incluirá, em seu relatório,',
      alternativas: [
        { letra: 'A', texto: 'uma ressalva.' },
        { letra: 'B', texto: 'um fato relevante.' },
        { letra: 'C', texto: 'um parágrafo de ênfase.' },
        { letra: 'D', texto: 'um parágrafo de outros assuntos.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC TA 706, o Parágrafo de Ênfase é utilizado para chamar a atenção dos usuários para assunto apropriadamente apresentado ou divulgado nas demonstrações contábeis que seja fundamental para o seu entendimento.',
    },
    {
      id: 'cfc251-q49',
      numero: 49,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Julgue as afirmativas a seguir, com base na NBC TP 01 (R1) - PERÍCIA CONTÁBIL.\nI. Concluídos os trabalhos periciais, o perito nomeado deve apresentar laudo pericial contábil, e o assistente técnico deve oferecer seu parecer pericial contábil, obedecendo aos respectivos prazos legais e/ou contratuais.\nII. O assistente técnico não pode validar o laudo pericial quando o documento tiver sido elaborado por leigo ou profissional de outra área, devendo, nesse caso, oferecer o parecer pericial contábil sobre a matéria periciada.\nIII. Mesmo quando assinado em conjunto por peritos, a responsabilidade acerca do laudo pericial contábil é exclusiva do perito nomeado, não sendo passível a assunção de responsabilidade solidária pelos demais peritos assinantes no documento.\nIV. As respostas aos quesitos devem ser objetivas, completas e não lacônicas.\nEstão corretas as afirmativas',
      alternativas: [
        { letra: 'A', texto: 'III e IV, apenas.' },
        { letra: 'B', texto: 'I e II, apenas.' },
        { letra: 'C', texto: 'I e III, apenas.' },
        { letra: 'D', texto: 'II e IV, apenas.' },
      ],
      gabarito: 'D',
      explicacao:
        'II e IV refletem fielmente a NBC TP 01 (R1). I é considerada incorreta porque o assistente técnico PODE oferecer parecer (ou assinar em conjunto/concordar), não havendo obrigatoriedade incondicional ("deve") de emitir parecer divergente. III é incorreta porque há responsabilidade SOLIDÁRIA quando o laudo é assinado em conjunto por peritos.',
    },
    {
      id: 'cfc251-q50',
      numero: 50,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Analise as afirmativas a seguir, com base na NBC PP 01 – PERITO CONTÁBIL, e assinale (V) para a afirmativa verdadeira e (F) para a falsa.\n( ) Em casos de impedimento ou suspeição, o perito contábil tem a opção de continuar no caso desde que obtenha o consentimento expresso de todas as partes envolvidas e da autoridade competente.\n( ) A NBC PP 01 permite que o perito utilize documentos externos aos autos processuais como elementos de prova, desde que previamente acordado com as partes e autorizado pelo juiz ou autoridade competente.\n( ) O perito contábil deve elaborar a proposta de honorários periciais considerando não apenas os custos e o tempo necessário para a execução dos trabalhos, mas também levando em conta a relevância e o risco envolvidos no objeto da perícia.\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'F – F – V.' },
        { letra: 'B', texto: 'V – F – F.' },
        { letra: 'C', texto: 'F – V – F.' },
        { letra: 'D', texto: 'V – V – V.' },
      ],
      gabarito: 'A',
      explicacao:
        '1ª (F): Havendo impedimento ou suspeição, o perito DEVE declarar-se impedido/suspeito e escusar-se do encargo, não havendo opção de continuar por consentimento. 2ª (F): O uso de documentos externos/diligências probatórias é disciplinado na norma técnica (NBC TP 01) e independe de "acordo prévio com as partes" como condicionante na NBC PP 01. 3ª (V): A proposta de honorários na NBC PP 01 considera custos, tempo, relevância, vulto e risco. Sequência: F – F – V.',
    },
  ],
};
