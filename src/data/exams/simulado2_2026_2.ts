import { Exam } from '../../types/study';

/**
 * Simulado 2 — Exame de Suficiência CFC 2026.2 (Contabilidade Facilitada · Padrão FGV).
 * 50 questões objetivas (A–D) extraídas integralmente do caderno oficial do simulado,
 * com gabarito oficial verificado (Gabarito_Simulado_2_-_2026.2) e comentários técnicos auditados.
 */
export const EXAM_SIMULADO_2_CFC_2026_2: Exam = {
  id: 'simulado-2-cfc-2026-2',
  titulo: 'Simulado 2 — CFC 2026.2 (Padrão FGV)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2026,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado completo atualizado para o edital 2026 (50 questões objetivas A–D no padrão FGV), cobrindo Contabilidade Geral e NBCs (CPC 00, CPC 01, CPC 03, CPC 04, CPC 06, CPC 09, CPC 15, CPC 16, CPC 18, CPC 22, CPC 25, CPC 27, CPC 28, CPC 47), Perícia e Apuração de Haveres, Custos e CVL, CASP (PCASP/MCASP), Auditoria, Ética, Direito (Civil, Trabalho, Tributário), Matemática Financeira, Estatística e Português.',
  pdfProvaUrl: '/assets/aistudio/Caderno_Simulado_2_-_2026.2_c8447994.pdf',
  pdfGabaritoUrl: '/assets/aistudio/Gabarito_Simulado_2_-_2026.2_4cdd9bc0.pdf',
  pdfComentadaUrl: '/assets/aistudio/Prova_Comentada_-_Simulado_2_-_2026.2_882ba6ec.pdf',
  questoes: [
    {
      id: 'sim2-262-q1',
      numero: 1,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Leia o trecho a seguir.\n\n“Nas minhas andanças, fui parar na África e lá conversei com aqueles homens da Unesco, os bons, não os burocratas. Um deles me disse: Cada vez que morre um velho africano é uma biblioteca que se incendeia”.\n(TELLES, Lygia Fagundes. A disciplina do amor, fragmentos. Rio de Janeiro: Nova Fronteira, 1980.)\n\nA partir do trecho acima, foram feitas várias inferências. Assinale a opção que apresenta a inferência adequada.',
      alternativas: [
        { letra: 'A', texto: 'Só há burocratas na Unesco.' },
        { letra: 'B', texto: 'A autora do texto faz poucas viagens.' },
        { letra: 'C', texto: 'As pessoas dão pouco valor aos africanos.' },
        { letra: 'D', texto: 'Os velhos africanos são exemplos de sabedoria.' },
      ],
      gabarito: 'D',
      explicacao:
        'A metáfora “Cada vez que morre um velho africano é uma biblioteca que se incendeia” (célebre provérbio citado por Amadou Hampâté Bâ) associa os anciãos africanos a um vasto acervo de memória, conhecimento e tradição oral — permitindo inferir adequadamente que os velhos africanos são exemplos de sabedoria (alternativa D). A (incorreta: o texto menciona “os bons, não os burocratas”); B (incorreta: “Nas minhas andanças” indica muitas viagens).',
    },
    {
      id: 'sim2-262-q2',
      numero: 2,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Falando de seus amores na vida, um personagem de Machado de Assis declara:\n\n“Marcela amou-me durante quinze meses e onze contos de réis.”\n\nNesse caso, a relação amorosa mostrou um(a):',
      alternativas: [
        { letra: 'A', texto: 'sentimento puro.' },
        { letra: 'B', texto: 'duração efêmera.' },
        { letra: 'C', texto: 'conexão profunda.' },
        { letra: 'D', texto: 'interesse financeiro.' },
      ],
      gabarito: 'D',
      explicacao:
        'Na célebre passagem irônica de Memórias Póstumas de Brás Cubas, Machado de Assis emprega o zeugma/coordenação inusitada entre tempo (“quinze meses”) e dinheiro (“onze contos de réis”) para revelar que o amor de Marcela durou exatamente enquanto durou o dinheiro gasto por Brás Cubas — evidenciando interesse financeiro (alternativa D).',
    },
    {
      id: 'sim2-262-q3',
      numero: 3,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Determinado empreendimento possui um investimento inicial de R$ 13.000,00 e uma previsão de retorno nos três anos seguintes de R$ 5.500,00; R$ 6.050,00 e R$ 6.655,00, respectivamente.\n\nSe a Taxa Mínima de Atratividade for de 10%, o Valor Presente Líquido do empreendimento será de aproximadamente:',
      alternativas: [
        { letra: 'A', texto: 'R$ 1.000,00.' },
        { letra: 'B', texto: 'R$ 1.500,00.' },
        { letra: 'C', texto: 'R$ 2.000,00.' },
        { letra: 'D', texto: 'R$ 2.500,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Trazendo cada entrada futura a valor presente à TMA de 10% a.a.: Ano 1 = 5.500 / 1,10 = R$ 5.000,00; Ano 2 = 6.050 / 1,10² (1,21) = R$ 5.000,00; Ano 3 = 6.655 / 1,10³ (1,331) = R$ 5.000,00. Total das entradas a valor presente = R$ 15.000,00. VPL = 15.000,00 − 13.000,00 = R$ 2.000,00 (alternativa C).',
    },
    {
      id: 'sim2-262-q4',
      numero: 4,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'A prefeitura de certo município possui uma ouvidoria para receber mensagens da população: reclamações, sugestões, críticas, elogios etc. Durante 10 dias, o número de mensagens recebidas em cada dia foram: 6, 5, 8, 10, 6, 13, 5, 8, 6, 8.\n\nA diferença entre a média e a mediana desses dados é',
      alternativas: [
        { letra: 'A', texto: '0,4.' },
        { letra: 'B', texto: '0,5.' },
        { letra: 'C', texto: '0,6.' },
        { letra: 'D', texto: '0,7.' },
      ],
      gabarito: 'B',
      explicacao:
        'Soma dos 10 valores: 6 + 5 + 8 + 10 + 6 + 13 + 5 + 8 + 6 + 8 = 75 → Média = 75 / 10 = 7,5. Ordenando os 10 valores em rol crescente: 5, 5, 6, 6, 6, 8, 8, 8, 10, 13 → a mediana é a média do 5º e do 6º termos: (6 + 8) / 2 = 7,0. Diferença entre média e mediana = 7,5 − 7,0 = 0,5 (alternativa B).',
    },
    {
      id: 'sim2-262-q5',
      numero: 5,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'As pessoas jurídicas podem ser classificadas como pessoas jurídicas de direito público e pessoas jurídicas de direito privado.\n\nA esse respeito, assinale a opção que o Código Civil indica como pessoa jurídica de direito público.',
      alternativas: [
        { letra: 'A', texto: 'Autarquia.' },
        { letra: 'B', texto: 'Partido político.' },
        { letra: 'C', texto: 'Associação.' },
        { letra: 'D', texto: 'Entidade religiosa.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o art. 41, inciso IV, do Código Civil, são pessoas jurídicas de direito público interno: a União, os Estados, o Distrito Federal, os Territórios, os Municípios, as AUTARQUIAS (inclusive as associações públicas) e demais entidades de caráter público criadas por lei (alternativa A). Partidos políticos, associações e organizações religiosas são pessoas jurídicas de direito PRIVADO (art. 44 do Código Civil).',
    },
    {
      id: 'sim2-262-q6',
      numero: 6,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Durante uma auditoria interna no CFC, a área de Gestão de Pessoas revisou os registros de jornada para verificar conformidade com a legislação trabalhista vigente. Entre os pontos analisados, destacou-se o limite diário de horas que podem ser cumpridas pelos empregados contratados sob o regime da Consolidação das Leis do Trabalho (CLT).\n\nConsiderando o que estabelece a legislação, assinale a regra que corresponde ao limite legal e expresso da jornada diária do trabalhador.',
      alternativas: [
        { letra: 'A', texto: 'Fixação de jornada diária não superior a oito horas, conforme previsto na CLT.' },
        {
          letra: 'B',
          texto: 'Adoção de jornada diária de sete horas como parâmetro obrigatório para atividades administrativas.',
        },
        {
          letra: 'C',
          texto: 'Estabelecimento de jornada diária de nove horas mediante decisão unilateral do empregador.',
        },
        {
          letra: 'D',
          texto: 'Implementação de jornada diária de doze horas condicionada, exclusivamente, ao descanso semanal.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Nos termos do art. 58 da CLT e do art. 7º, inciso XIII, da Constituição Federal, a duração normal do trabalho, para os empregados em qualquer atividade privada, não excederá de 8 (oito) horas diárias (e 44 horas semanais), desde que não seja fixado expressamente outro limite (alternativa A).',
    },
    {
      id: 'sim2-262-q7',
      numero: 7,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'O lançamento é a etapa da receita orçamentária que representa o ato da repartição competente, em que há verificação da procedência do crédito fiscal, a pessoa que lhe é devedora e a inscrição do débito desta.\n\nAssinale a opção que indica quando há o lançamento por ofício.',
      alternativas: [
        { letra: 'A', texto: 'ICMS e IPI.' },
        { letra: 'B', texto: 'IPTU e IPVA.' },
        { letra: 'C', texto: 'IR e CSLL.' },
        { letra: 'D', texto: 'ITBI e ITCMD.' },
      ],
      gabarito: 'B',
      explicacao:
        'No lançamento de ofício (ou direto — CTN, art. 149), a Administração Tributária dispõe previamente dos dados cadastrais do contribuinte e do bem, efetuando o lançamento sem prévia participação do sujeito passivo — exemplos clássicos: IPTU e IPVA (alternativa B). Já ICMS, IPI, IR e CSLL são lançados por homologação (autolançamento), e ITBI/ITCMD costumam seguir lançamento por declaração ou homologação conforme legislação local.',
    },
    {
      id: 'sim2-262-q8',
      numero: 8,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Conforme o Código de Ética Profissional do Contador, o profissional da contabilidade, ao elaborar propostas de prestação de serviços, deve estabelecer, de forma escrita, a remuneração devida, considerando diversos elementos.\n\nAvalie se os fatores a serem ponderados na determinação do valor dos honorários incluem:\n\nI. a relevância, o vulto, a complexidade, os custos e a dificuldade do serviço a executar;\nII. o tempo que será consumido para a realização do trabalho;\nIII. o resultado lícito favorável que, para o contratante, advirá com o serviço prestado;\nIV. a peculiaridade de tratar-se de cliente eventual, habitual ou permanente.\n\nEstão corretos os fatores:',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'I, II e IV, apenas.' },
        { letra: 'C', texto: 'II, III e IV, apenas.' },
        { letra: 'D', texto: 'I, II, III e IV.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o item 8 da NBC PG 01 (Código de Ética Profissional do Contador), o contador deve fixar previamente o valor dos serviços por contrato escrito, considerados TODOS os seguintes elementos: relevância, vulto, complexidade, custos e dificuldade (I); tempo consumido (II); possibilidade de ficar impedido de realizar outros serviços; resultado lícito favorável para o contratante (III); peculiaridade de cliente eventual, habitual ou permanente (IV); e local da prestação. Todos os quatro itens estão corretos (alternativa D).',
    },
    {
      id: 'sim2-262-q9',
      numero: 9,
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
        'O item 20 da NBC PG 01 estabelece exatamente três penalidades éticas: Advertência reservada (I), Censura reservada (III) e Censura pública (IV). Não existe “advertência pública” (II incorreta). Logo, estão corretos os itens I, III e IV (alternativa B).',
    },
    {
      id: 'sim2-262-q10',
      numero: 10,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com o Pronunciamento Técnico CPC 00 (R2) – Estrutura Conceitual para Relatório Financeiro, o objetivo do relatório financeiro para fins gerais é fornecer informações financeiras sobre a entidade que reporta que sejam úteis para os seus principais usuários na tomada de decisões referente à oferta de recursos à entidade.\n\nO público em geral também pode considerar relatórios financeiros para fins gerais úteis. No entanto, esses relatórios serão direcionados a eles quando são',
      alternativas: [
        { letra: 'A', texto: 'credores e reguladores.' },
        { letra: 'B', texto: 'investidores e credores.' },
        { letra: 'C', texto: 'empregados e administradores.' },
        { letra: 'D', texto: 'reguladores e entidades governamentais.' },
      ],
      gabarito: 'B',
      explicacao:
        'Nos termos do CPC 00 (R2), itens 1.2 e 1.10, os relatórios financeiros para fins gerais são direcionados aos usuários primários (principais usuários): INVESTIDORES, credores por empréstimos e outros CREDORES, existentes e potenciais (alternativa B). Reguladores, governo, empregados e administração podem achar úteis os relatórios, mas não são os destinatários primários.',
    },
    {
      id: 'sim2-262-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Um passivo representa uma obrigação da entidade de transferir um recurso econômico.\n\nEssa obrigação é resultado de eventos:',
      alternativas: [
        { letra: 'A', texto: 'passados.' },
        { letra: 'B', texto: 'presentes.' },
        { letra: 'C', texto: 'futuros.' },
        { letra: 'D', texto: 'passados e presentes.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo CPC 00 (R2), item 4.26, passivo é uma obrigação presente da entidade de transferir um recurso econômico como resultado de eventos PASSADOS (alternativa A). Obrigação presente ≠ evento presente: o evento gerador que originou a obrigação já deve ter ocorrido no passado.',
    },
    {
      id: 'sim2-262-q12',
      numero: 12,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Uma entidade vende matéria-prima a terceiros.\n\nEm 01/03/2026, um cliente mostrou interesse em realizar uma grande encomenda com pagamento previsto para 120 dias.\n\nEm 31/03/2026, as demonstrações contábeis do cliente foram publicadas. Após analisar o Balanço Patrimonial, a entidade decidiu não aceitar a encomenda.\n\nCom base no Pronunciamento Técnico CPC 00 (R2) – Estrutura Conceitual para Relatório Financeiro, a informação recebida',
      alternativas: [
        { letra: 'A', texto: 'é relevante, uma vez que teve valor confirmatório da situação.' },
        { letra: 'B', texto: 'é relevante, uma vez que fez diferença na decisão tomada pela entidade.' },
        { letra: 'C', texto: 'não é relevante, uma vez que a entidade não terá um relacionamento com o cliente.' },
        {
          letra: 'D',
          texto: 'não é relevante, uma vez que a entidade poderia ter conhecimento sobre a situação a partir de outras fontes.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o CPC 00 (R2), item 2.6, informação financeira relevante é aquela capaz de fazer diferença nas decisões tomadas pelos usuários. Como a análise do Balanço Patrimonial levou a fornecedora a decidir não aceitar a encomenda (avaliando o risco de crédito), a informação é relevante por ter feito diferença na decisão (alternativa B). Além disso, nesse caso ela atuou principalmente com valor preditivo (sobre a capacidade futura de pagamento em 120 dias), não confirmatório de uma avaliação anterior.',
    },
    {
      id: 'sim2-262-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual – Estrutura Conceitual para Relatório Financeiro, o objetivo do relatório financeiro para fins gerais é fornecer informações financeiras sobre a entidade que reporta que sejam úteis para os seus principais usuários na tomada de decisões.\n\nEntre estas decisões está',
      alternativas: [
        { letra: 'A', texto: 'reter ou distribuir o resultado obtido.' },
        { letra: 'B', texto: 'expandir ou retrair os negócios perante uma crise.' },
        { letra: 'C', texto: 'aumentar ou manter o preço de venda dos produtos e serviços.' },
        { letra: 'D', texto: 'comprar, vender ou manter instrumento de patrimônio e de dívida.' },
      ],
      gabarito: 'D',
      explicacao:
        'Literalidade do item 1.2 do CPC 00 (R2): as decisões dos principais usuários (investidores e credores) envolvem (a) comprar, vender ou manter instrumentos de patrimônio e de dívida (alternativa D); (b) conceder ou liquidar empréstimos ou outras formas de crédito; ou (c) exercer direitos de voto ou influenciar as ações da administração. As alternativas A, B e C descrevem decisões internas da gestão/administração.',
    },
    {
      id: 'sim2-262-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Os segmentos operacionais apresentam muitas vezes desempenho financeiro de longo prazo semelhante se possuírem características econômicas similares. Dois ou mais segmentos operacionais podem ser agregados em um único segmento operacional se a agregação for compatível com o princípio básico deste Pronunciamento, se os segmentos tiverem características econômicas semelhantes e se forem semelhantes em relação a cada um dos seguintes aspectos abaixo:',
      alternativas: [
        { letra: 'A', texto: 'Receita bruta de venda e custo da mercadoria vendida.' },
        { letra: 'B', texto: 'Auditoria interna e ambiente regulatório.' },
        { letra: 'C', texto: 'Natureza dos produtos ou serviços e métodos utilizados para distribuí-los.' },
        { letra: 'D', texto: 'Método usado e quantidade de produtos distribuídos aos clientes.' },
      ],
      gabarito: 'C',
      explicacao:
        'De acordo com o CPC 22 (NBC TG 22 — Informações por Segmento), item 12, dois ou mais segmentos operacionais podem ser agregados quando possuírem características econômicas semelhantes e forem semelhantes quanto a: (a) natureza dos produtos ou serviços; (b) natureza dos processos de produção; (c) tipo ou categoria de clientes; (d) métodos utilizados para distribuir os produtos ou prestar os serviços; e (e) natureza do ambiente regulatório, se aplicável (alternativa C).',
    },
    {
      id: 'sim2-262-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'mep-cpc18',
      enunciado:
        'Um auditor deseja confirmar o cálculo do valor da contribuição social sobre o lucro de uma empresa de educação.\n\nPara tal fim, efetuou o cálculo da CSLL com base no último exercício fechado em 2025.\n\nDessa forma, o auditor considerou a adição de',
      alternativas: [
        { letra: 'A', texto: 'Reversão de provisão.' },
        { letra: 'B', texto: 'Resultado negativo com MEP.' },
        { letra: 'C', texto: 'Receita com a venda de materiais.' },
        { letra: 'D', texto: 'Despesa reconhecida com salários.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na apuração da base de cálculo da CSLL (e do IRPJ pelo Lucro Real), o resultado da equivalência patrimonial (MEP) é fiscalmente neutro: se positivo (ganho), é EXCLUÍDO; se negativo (despesa/perda com MEP), é indedutível e deve ser ADICIONADO ao lucro líquido contábil (alternativa B). Demais itens: reversão de provisão anteriormente adicionada é exclusão (A); receita de venda de materiais já compõe o lucro tributável (C); salários são despesas dedutíveis (D).',
    },
    {
      id: 'sim2-262-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em dezembro de 2025 uma loja de celulares vendeu 10 aparelhos por R$ 10.000,00 cada um. O celular previa uma garantia de 1 ano. Porém, ao comprar os aparelhos, cada usuário decidiu estender a garantia por mais 2 anos adicionais, no valor de R$ 1.000,00 cada.\n\nDe acordo com os critérios de receita de contrato com cliente, na Demonstração do Resultado em 31/12/2025, esse fato deve ser apresentado como',
      alternativas: [
        { letra: 'A', texto: 'Receita de R$ 100.000,00.' },
        { letra: 'B', texto: 'Receita de R$ 110.000,00.' },
        { letra: 'C', texto: 'Receita com vendas de R$ 100.000,00 e Outras receitas de R$ 10.000,00.' },
        { letra: 'D', texto: 'Receita com vendas de R$ 110.000,00 e Deduções de R$ 10.000,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Nos termos do CPC 47 (NBC TG 47, itens B28–B33), a garantia padrão de 1 ano é garantia de conformidade (tratada pelo CPC 25), mas a garantia estendida adquirida separadamente pelo cliente (2 anos adicionais × R$ 1.000 × 10 = R$ 10.000) constitui uma obrigação de desempenho distinta (serviço futuro). Em dezembro/2025, somente a obrigação de entrega dos 10 aparelhos foi satisfeita → reconhece-se Receita de R$ 100.000,00 na DRE de 2025 (alternativa A), ficando os R$ 10.000,00 diferidos no Passivo Contratual para apropriação ao longo do período de cobertura da garantia estendida.',
    },
    {
      id: 'sim2-262-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'arrendamento-cpc06',
      enunciado:
        'Para identificação da existência de arrendamento em uma operação, deve-se levar em consideração se as condições para controle do ativo existem, como no exemplo abaixo:',
      alternativas: [
        {
          letra: 'A',
          texto: 'Ativo identificado, direito de obter substancialmente os benefícios econômicos e direito de uso do ativo.',
        },
        { letra: 'B', texto: 'Reconhecimento de valor, mensuração confiável e identificação de ativo.' },
        {
          letra: 'C',
          texto: 'Direito de obter benefícios econômicos, direito de uso do ativo e mensuração confiável.',
        },
        { letra: 'D', texto: 'Mensuração confiável, ativo identificado e direito de uso.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o CPC 06 (R2) / NBC TG 06 (R3), itens 9 e B9, um contrato contém arrendamento quando transmite o direito de controlar o uso de um ATIVO IDENTIFICADO por um período de tempo em troca de contraprestação — existindo controle quando o cliente possui simultaneamente: (1) o direito de obter substancialmente todos os benefícios econômicos do uso do ativo identificado e (2) o direito de direcionar o uso do ativo identificado (alternativa A).',
    },
    {
      id: 'sim2-262-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Em 2025, a sede de uma empresa de educação resolveu reformar o seu escritório para mais conforto aos seus colaboradores. Nisso, comprou novas mesas e cadeiras por R$ 80.000,00. O frete da entrega foi pago no valor de R$ 3.000,00. Além disso, pagou mais R$ 7.000,00 pela decoração do local, a fim de deixá-lo mais funcional e conservado.\n\nConsiderando que tudo foi pago à vista, qual o valor contabilizado como consumido pelas atividades de investimento:',
      alternativas: [
        { letra: 'A', texto: 'R$ 80.000,00.' },
        { letra: 'B', texto: 'R$ 83.000,00.' },
        { letra: 'C', texto: 'R$ 87.000,00.' },
        { letra: 'D', texto: 'R$ 90.000,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Na DFC (CPC 03 R2, item 16-a), os pagamentos de caixa para aquisição e colocação em condições de uso de ativos imobilizados (incluindo móveis R$ 80.000, frete de entrega R$ 3.000 e benfeitorias/decoração permanente que integra a reforma do escritório R$ 7.000) compõem as saídas das Atividades de Investimento: 80.000 + 3.000 + 7.000 = R$ 90.000,00 (alternativa D).',
    },
    {
      id: 'sim2-262-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em julho de 2026, uma empresa de consultoria decidiu encomendar uma pesquisa de mercado para aprimorar a entrega de seus serviços para os clientes. O valor pago foi de R$ 20.000,00. Em dezembro do mesmo ano, a empresa constatou que tal pesquisa não refletiu efeitos positivos para o seu negócio.\n\nAssinale abaixo a opção que indica o tratamento contábil dos gastos realizados:',
      alternativas: [
        { letra: 'A', texto: 'Ativo em julho.' },
        { letra: 'B', texto: 'Passivo em dezembro.' },
        { letra: 'C', texto: 'Despesa em julho.' },
        { letra: 'D', texto: 'Despesa em julho e ativo em dezembro.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo CPC 04 (R1) / NBC TG 04 (R4), item 54, nenhum ativo intangível resultante de fase de PESQUISA deve ser reconhecido — os gastos com pesquisa (como estudos e pesquisas de mercado) devem ser reconhecidos imediatamente como DESPESA quando incorridos (ou seja, em julho de 2026, alternativa C).',
    },
    {
      id: 'sim2-262-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'A empresa SEMPRE EDUCA LTDA adquiriu um lote de livros por R$ 30.000,00 para pagamento em 16 meses. Se o mesmo lote fosse comprado à vista, o valor seria de R$ 28.000,00. A alíquota de ICMS incidente na operação é de 12%. O valor destacado de ICMS será compensado com menos de 12 meses.\n\nAssinale a alternativa que indica o valor a ser contabilizado como estoque no momento da compra:',
      alternativas: [
        { letra: 'A', texto: 'R$ 24.640,00.' },
        { letra: 'B', texto: 'R$ 24.400,00.' },
        { letra: 'C', texto: 'R$ 28.000,00.' },
        { letra: 'D', texto: 'R$ 30.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo CPC 16 (R1), itens 11 e 18, e CPC 12 (AVP): (1) exclui-se o encargo financeiro embutido na compra a prazo de longo prazo (16 meses), tomando-se como base o valor equivalente à vista = R$ 28.000,00 (a diferença de R$ 2.000,00 é Encargo Financeiro a Transcorrer); (2) exclui-se o ICMS recuperável destacado na nota fiscal de R$ 30.000,00: 12% × R$ 30.000,00 = R$ 3.600,00 (registrado em ICMS a Recuperar no AC, sem necessidade de AVP pois será compensado em menos de 12 meses). Valor do Estoque = R$ 28.000,00 − R$ 3.600,00 = R$ 24.400,00 (alternativa B).',
    },
    {
      id: 'sim2-262-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'A empresa HB Contabilidade possui alguns investimentos no exterior.\n\nEm 2025, a empresa reconheceu R$ 10.000,00 referente à receita de juros e R$ 2.000,00 como variação cambial, com a aplicação financeira.\n\nNa Demonstração do Valor Adicionado em 31/12/2025, deve-se reconhecer como “Valor Adicionado recebido em Transferência”:',
      alternativas: [
        { letra: 'A', texto: 'Zero.' },
        { letra: 'B', texto: 'R$ 2.000,00.' },
        { letra: 'C', texto: 'R$ 10.000,00.' },
        { letra: 'D', texto: 'R$ 12.000,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o CPC 09 / NBC TG 09 (DVA), o grupo “Valor Adicionado Recebido em Transferência” compreende o resultado de equivalência patrimonial, as receitas financeiras (incluindo juros e variações cambiais ativas sobre aplicações financeiras) e outras receitas recebidas de terceiros (como aluguéis e dividendos de investimentos avaliados ao custo). Portanto, somam-se a receita de juros (R$ 10.000,00) e a variação cambial ativa (R$ 2.000,00) = R$ 12.000,00 (alternativa D).',
    },
    {
      id: 'sim2-262-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Em 2025, uma empresa de contabilidade prestou serviços de consultoria para um grande grupo econômico pelo valor de R$ 120.000,00. Paralelo a isso, obteve uma receita de juros no valor de R$ 200.000,00 decorrentes de aplicações financeiras na instituição bancária de movimentação.\n\nNa primeira linha da Demonstração do Resultado anual, em 31/12/2025, a empresa de contabilidade apresentou receita de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 120.000,00.' },
        { letra: 'B', texto: 'R$ 200.000,00.' },
        { letra: 'C', texto: 'R$ 320.000,00.' },
        { letra: 'D', texto: 'Zero.' },
      ],
      gabarito: 'A',
      explicacao:
        'Na estrutura da DRE (CPC 26 R1 e CPC 47), a primeira linha (Receita Operacional / Receita de Contratos com Clientes) apresenta exclusivamente as receitas oriundas das atividades ordinárias (objeto social) da entidade — no caso, a prestação de serviços de consultoria contábil: R$ 120.000,00 (alternativa A). A receita de juros sobre aplicações financeiras (R$ 200.000,00) é apresentada posteriormente, no Resultado Financeiro, mesmo que seja numericamente superior à receita de serviços.',
    },
    {
      id: 'sim2-262-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em 31/12/2025 uma sociedade empresária apresentava em seu balanço patrimonial um terreno avaliado em R$ 200.000,00.\n\nNa realização do teste de recuperabilidade desse terreno, foi constatado que o seu valor em uso era de R$ 180.000,00, enquanto que o seu valor justo era estimado em R$ 230.000,00, tendo ainda que considerar as despesas com futura alienação de R$ 20.000,00.\n\nO valor do terreno nesse balanço patrimonial, após a realização do teste, é de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 180.000,00.' },
        { letra: 'B', texto: 'R$ 200.000,00.' },
        { letra: 'C', texto: 'R$ 210.000,00.' },
        { letra: 'D', texto: 'R$ 230.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo CPC 01 (R1), Valor Recuperável (VR) = maior entre Valor em Uso (R$ 180.000) e Valor Justo líquido de despesas de alienação (R$ 230.000 − R$ 20.000 = R$ 210.000) → VR = R$ 210.000,00. Como o Valor Recuperável (R$ 210.000) é SUPERIOR ao Valor Contábil (R$ 200.000), não há perda por desvalorização — e, sendo vedada a reavaliação positiva no Brasil (Lei nº 11.638/2007), o terreno permanece registrado por R$ 200.000,00 (alternativa B).',
    },
    {
      id: 'sim2-262-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em janeiro de 2026, a entidade TOPA TUDO LTDA reconheceu de forma contábil um débito na conta de estoques, referente a uma operação a prazo com terceiros.\n\nConsiderando o método das partidas dobradas, esse lançamento pode ter como contrapartida um(a):',
      alternativas: [
        { letra: 'A', texto: 'Aumento no resultado.' },
        { letra: 'B', texto: 'Aumento no ativo.' },
        { letra: 'C', texto: 'Aumento no passivo.' },
        { letra: 'D', texto: 'Redução no resultado.' },
      ],
      gabarito: 'C',
      explicacao:
        'Na compra de estoques a prazo com terceiros, o lançamento pelo método das partidas dobradas é: D – Estoques (+Ativo Circulante) / C – Fornecedores (+Passivo Circulante). Portanto, a contrapartida do débito no ativo é um crédito que representa aumento no passivo (alternativa C).',
    },
    {
      id: 'sim2-262-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Uma sociedade empresária de construção civil trabalha no ramo de licitações públicas. Em dezembro de 2025, alguns de seus colaboradores a acionaram na justiça alegando atrasos nos pagamentos dos benefícios. Somando os valores, eles requeriam R$ 80.000,00 da empresa.\n\nO advogado da sociedade julgou ser provável a perda em 2026, mas alegou que o valor não poderia ser medido com confiabilidade. Esse saldo deve ser reconhecido como:',
      alternativas: [
        { letra: 'A', texto: 'Custo em 2025.' },
        { letra: 'B', texto: 'Custo em 2026.' },
        { letra: 'C', texto: 'Despesa em 2025.' },
        { letra: 'D', texto: 'Não reconhece o saldo.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pelo CPC 25 (NBC TG 25), item 14, o reconhecimento de uma provisão exige TRÊS condições cumulativas: (1) obrigação presente de evento passado; (2) saída provável de recursos; e (3) estimativa CONFIÁVEL do valor. Como o advogado afirmou que o valor NÃO pode ser medido com confiabilidade, falha o 3º requisito: trata-se de Passivo Contingente, que NÃO deve ser reconhecido contabilmente (apenas divulgado em notas explicativas) — alternativa D.',
    },
    {
      id: 'sim2-262-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Um escritório de consultoria empresarial presta serviços para pequenas e médias empresas no Estado do Espírito Santo. Para atendimento aos seus clientes, o escritório adquiriu 3 veículos para seus consultores.\n\nNa Demonstração dos Fluxos de Caixa da entidade, essa redução de caixa teve impacto na atividade:',
      alternativas: [
        { letra: 'A', texto: 'Operacional.' },
        { letra: 'B', texto: 'Equivalentes de caixa.' },
        { letra: 'C', texto: 'Financiamento.' },
        { letra: 'D', texto: 'Investimento.' },
      ],
      gabarito: 'D',
      explicacao:
        'Os 3 veículos adquiridos para uso dos consultores no atendimento aos clientes são bens do Ativo Imobilizado (CPC 27). Conforme o CPC 03 (R2), item 16(a), os pagamentos de caixa para aquisição de ativo imobilizado, intangível e outros ativos de longo prazo integram as Atividades de Investimento (alternativa D).',
    },
    {
      id: 'sim2-262-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'ppi-cpc28',
      enunciado:
        'Um perito contábil foi contratado para avaliar a classificação de ativos de uma empresa que controla diversos bens imóveis. Nesse contexto, ele está analisando as seguintes informações:\n\nI. terrenos mantidos para valorização de capital a longo prazo, em vez de venda a curto prazo no curso normal dos negócios;\nII. terrenos mantidos para uso futuro ainda não determinado;\nIII. um prédio de propriedade da entidade e alugado sob um ou mais contratos de arrendamento operacional;\nIV. um prédio que está vago, mas que está sendo alugado sob um ou mais contratos de arrendamento operacional;\nV. propriedade que está sendo construída ou desenvolvida para uso futuro como propriedade de investimento.\n\nConsiderando-se as informações apresentadas e os preceitos da NBC TG 28 – PROPRIEDADES PARA INVESTIMENTO, os seguintes itens são considerados propriedades para investimento:',
      alternativas: [
        { letra: 'A', texto: 'I, III e V, apenas.' },
        { letra: 'B', texto: 'II, III e IV, apenas.' },
        { letra: 'C', texto: 'I, II, III e V, apenas.' },
        { letra: 'D', texto: 'I, II, III, IV e V.' },
      ],
      gabarito: 'D',
      explicacao:
        'Todos os cinco itens reproduzem fielmente o rol de exemplos de Propriedades para Investimento do item 8 da NBC TG 28 / CPC 28 (alíneas “a” a “e”): terrenos para valorização de LP (I), terrenos para uso futuro ainda não determinado (II), prédio de propriedade da entidade alugado sob arrendamento operacional (III), prédio vago mantido para ser alugado sob arrendamento operacional (IV) e propriedade em construção/desenvolvimento para uso futuro como PPI (V). Logo, I, II, III, IV e V (alternativa D).',
    },
    {
      id: 'sim2-262-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'No âmbito de uma perícia contábil judicial em ação de dissolução parcial de sociedade, o perito contábil foi instado a verificar se determinado ativo imobilizado da empresa, registrado contabilmente por R$ 90.000,00, estava com valor superavaliado nos balanços.\n\nApós análise técnica, constatou-se que o valor líquido de venda do bem seria de R$ 65.000,00 e que o valor em uso, estimado com base no fluxo de caixa futuro descontado, totalizava R$ 68.000,00.\n\nDe acordo com a NBC TG 01 – REDUÇÃO AO VALOR RECUPERÁVEL DE ATIVOS, o valor recuperável do ativo, que deverá ser considerado na mensuração do ajuste, corresponde a:',
      alternativas: [
        { letra: 'A', texto: 'R$ 90.000,00.' },
        { letra: 'B', texto: 'R$ 68.000,00.' },
        { letra: 'C', texto: 'R$ 65.000,00.' },
        { letra: 'D', texto: 'R$ 75.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pela NBC TG 01 (R4) / CPC 01 (R1), item 6, o Valor Recuperável de um ativo é o MAIOR montante entre o seu valor justo líquido de despesas de venda (R$ 65.000,00) e o seu valor em uso (R$ 68.000,00). Portanto, o valor recuperável é R$ 68.000,00 (alternativa B) — implicando ajuste/perda por impairment de R$ 22.000,00 frente ao valor contábil de R$ 90.000,00.',
    },
    {
      id: 'sim2-262-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'ppi-cpc28',
      enunciado:
        'Um perito contábil foi contratado para analisar a reclassificação de ativos imobiliários nas demonstrações financeiras de uma empresa S.A., cujo objeto social abrange tanto a locação quanto a compra e venda de imóveis.\n\nDurante a análise documental e reuniões com a administração, o perito identificou que um imóvel da empresa, avaliado pelo método do custo e classificado como propriedade para investimento, permaneceu no ativo não circulante e, durante esse período, foi alugado. No entanto, com o intuito de angariar caixa, a empresa decidiu vender o imóvel classificado como propriedade para investimento, contratando arquitetos, engenheiros e iniciando a reforma do imóvel.\n\nDiante desse cenário e considerando as diretrizes da NBC TG 28 – PROPRIEDADE PARA INVESTIMENTO, a empresa deve:',
      alternativas: [
        {
          letra: 'A',
          texto: 'continuar a tratar o imóvel como ativo imobilizado até que seja desreconhecido, mensurando-o pelo custo.',
        },
        {
          letra: 'B',
          texto:
            'continuar a tratar o imóvel como propriedade para investimento até que seja desreconhecido, mensurando-o pelo custo.',
        },
        {
          letra: 'C',
          texto: 'transferir de propriedade para investimento para estoque e manter o valor contábil da propriedade transferida.',
        },
        {
          letra: 'D',
          texto:
            'transferir de propriedade para investimento para estoque e alterar o valor contábil da propriedade transferida para o valor justo.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC TG 28 / CPC 28, itens 57(b), 58 e 59: (1) quando a entidade decide vender uma PPI COM início de desenvolvimento/reforma tendo em vista a venda (no curso ordinário de uma imobiliária), configura-se mudança de uso e deve haver transferência de PPI para ESTOQUE (se vendesse SEM desenvolvimento/reforma, continuaria como PPI); (2) como a entidade utiliza o MÉTODO DO CUSTO, as transferências entre PPI, imobilizado e estoques NÃO alteram o valor contábil da propriedade transferida (item 59) — logo, transfere para estoque mantendo o valor contábil (alternativa C).',
    },
    {
      id: 'sim2-262-q30',
      numero: 30,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Em uma situação de divergência entre os sócios da entidade S.A. acerca da apuração de haveres, em especial quanto aos custos iniciais para uma máquina X, um contador foi contratado para realizar uma perícia extrajudicial cujo objeto era apurar o valor devido a cada sócio.\n\nA seguir, são apresentados os dados contábeis referentes aos gastos para a aquisição e a preparação do equipamento para uso:\n\n• preço de aquisição da máquina: R$ 500.000,00;\n• impostos de importação e tributos não recuperáveis: R$ 40.000,00;\n• desconto comercial concedido pelo fornecedor: R$ 20.000,00;\n• frete e manuseio para recebimento e instalação: R$ 25.000,00;\n• preparação do local onde a máquina seria instalada: R$ 15.000,00;\n• honorários profissionais relacionados à montagem: R$ 10.000,00;\n• custos de testes de funcionamento, líquidos da venda de amostras produzidas: R$ 8.000,00;\n• estimativa inicial dos custos de desmontagem e restauração do local ao final da vida útil: R$ 12.000,00;\n• custos de abertura de nova instalação industrial: R$ 18.000,00;\n• gastos com propaganda para introdução de novo produto: R$ 22.000,00;\n• treinamento de empregados decorrente da transferência das atividades para novo local: R$ 9.000,00;\n• custos administrativos indiretos relacionados ao projeto: R$ 6.000,00.\n\nConsiderando-se as informações apresentadas e os preceitos da NBC TG 27 – ATIVO IMOBILIZADO, o valor do custo inicial a ser reconhecido para a máquina era de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 480.000,00.' },
        { letra: 'B', texto: 'R$ 590.000,00.' },
        { letra: 'C', texto: 'R$ 608.000,00.' },
        { letra: 'D', texto: 'R$ 612.000,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pela NBC TG 27 / CPC 27 (itens 16 a 19), integram o custo inicial do imobilizado:\n• Preço de aquisição: +R$ 500.000\n• Impostos de importação e tributos não recuperáveis: +R$ 40.000\n• Desconto comercial: −R$ 20.000\n• Frete e manuseio: +R$ 25.000\n• Preparação do local: +R$ 15.000\n• Honorários profissionais de montagem: +R$ 10.000\n• Testes de funcionamento (líquidos): +R$ 8.000\n• Estimativa inicial de desmontagem e restauração: +R$ 12.000\nTotal = R$ 590.000,00 (alternativa B).\nNÃO integram o custo (item 19): abertura de nova instalação (18k), propaganda/introdução de novo produto (22k), treinamento de empregados (9k) e custos administrativos indiretos (6k).',
    },
    {
      id: 'sim2-262-q31',
      numero: 31,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'goodwill-cpc15',
      enunciado:
        'Uma empresa comprou, à vista, 100% do capital social de uma outra pelo valor de R$ 100.000,00. O acervo líquido da controlada a valor contábil era representado por ativos de R$ 105.000,00 e passivos de R$ 25.000,00, enquanto o acervo líquido a valor justo era representado por ativos de R$ 100.000,00 e passivos de R$ 25.000,00.\n\nA empresa contratou uma perita contábil que, com base na NBC TG 15 – COMBINAÇÃO DE NEGÓCIOS, certificou que essa compra constitui um negócio com a seguinte contabilização:',
      alternativas: [
        { letra: 'A', texto: 'ganho em compra vantajosa de R$ 5.000,00.' },
        { letra: 'B', texto: 'ágio de R$ 20.000,00.' },
        { letra: 'C', texto: 'menos-valia de R$ 5.000,00.' },
        { letra: 'D', texto: 'mais-valia de R$ 5.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Decompondo a aquisição de 100% da controlada pela NBC TG 15 / CPC 15 e ICPC 09:\n• PL Contábil (acervo líquido contábil) = R$ 105.000 − R$ 25.000 = R$ 80.000,00;\n• PL a Valor Justo (ativos líquidos identificáveis a VJ) = R$ 100.000 − R$ 25.000 = R$ 75.000,00;\n• Diferença entre Valor Justo e Valor Contábil = R$ 75.000 − R$ 80.000 = −R$ 5.000,00 → MENOS-VALIA de R$ 5.000,00 (alternativa C);\n• Ágio por expectativa de rentabilidade futura (Goodwill) = Preço pago (R$ 100.000) − PL a Valor Justo (R$ 75.000) = R$ 25.000,00 (o que torna a letra B incorreta).',
    },
    {
      id: 'sim2-262-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'mep-cpc18',
      enunciado:
        'Em processo de dissolução societária, o perito contábil identifica que uma empresa detém 35% do capital votante de outra entidade e participa das decisões financeiras e operacionais relevantes.\n\nEm conformidade com a NBC TG 18 (R4) – INVESTIMENTO EM COLIGADA, EM CONTROLADA E EM EMPREENDIMENTO CONTROLADO EM CONJUNTO, nas demonstrações contábeis do investidor, esse investimento deve ser contabilizado pelo:',
      alternativas: [
        { letra: 'A', texto: 'método do custo histórico.' },
        { letra: 'B', texto: 'método da consolidação integral.' },
        { letra: 'C', texto: 'método da equivalência patrimonial.' },
        { letra: 'D', texto: 'valor justo por meio do resultado.' },
      ],
      gabarito: 'C',
      explicacao:
        'Nos termos da NBC TG 18 (R4) / CPC 18 (R2), itens 5 e 16, deter 20% ou mais do poder de voto (aqui, 35%) e participar das decisões financeiras e operacionais relevantes caracteriza influência significativa (investimento em COLIGADA), que deve ser mensurado nas demonstrações contábeis do investidor pelo Método da Equivalência Patrimonial — MEP (alternativa C).',
    },
    {
      id: 'sim2-262-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Um perito contábil está analisando as seguintes informações que recebeu de uma empresa S.A. que é ré dos seguintes processos:\n\nConsiderando-se as informações apresentadas e os preceitos da NBC TG 25 – PROVISÕES, PASSIVOS CONTINGENTES E ATIVOS CONTINGENTES, o perito contábil identificou que deveria ter sido reconhecido um montante de provisões no valor de:',
      tabela: {
        titulo: 'Processos judiciais da empresa S.A.',
        colunas: ['Processo nº 1', 'Processo nº 2', 'Processo nº 3'],
        linhas: [
          [
            'Natureza da Ação: Reclamação Trabalhista',
            'Natureza da Ação: Reclamação Trabalhista',
            'Natureza da Ação: Ação Civil Pública por Ato de Improbidade Administrativa',
          ],
          ['Valor da Causa: R$ 50.000,00', 'Valor da Causa: R$ 300.000,00', 'Valor da Causa: R$ 300.000,00'],
          ['Perda: Remota', 'Perda: Provável', 'Perda: Possível'],
          [
            'Melhor Estimativa Nominal: R$ 50.000,00',
            'Melhor Estimativa Nominal: R$ 200.000,00',
            'Melhor Estimativa Nominal: R$ 200.000,00',
          ],
          ['Prazo estimado: 2 anos', 'Prazo estimado: 3 anos', 'Prazo estimado: 4 anos'],
          ['Taxa de desconto: 8% ao ano', 'Taxa de desconto: 10% ao ano', 'Taxa de desconto: 9% ao ano'],
        ],
      },
      alternativas: [
        { letra: 'A', texto: 'R$ 150.262,96.' },
        { letra: 'B', texto: 'R$ 181.818,18.' },
        { letra: 'C', texto: 'R$ 200.000,00.' },
        { letra: 'D', texto: 'R$ 362.790,52.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pela NBC TG 25 / CPC 25 (itens 14 e 45): (1) Processo nº 1 (perda remota) não é reconhecido nem divulgado; (2) Processo nº 3 (perda possível) é passivo contingente (apenas divulgado em notas explicativas, não provisionado); (3) Apenas o Processo nº 2 (perda PROVÁVEL) gera provisão — e, quando o efeito do valor do dinheiro no tempo for material (prazo de 3 anos), o valor da provisão deve ser o VALOR PRESENTE dos desembolsos estimados: VP = 200.000 / (1,10)³ = 200.000 / 1,331 = R$ 150.262,96 (alternativa A).',
    },
    {
      id: 'sim2-262-q34',
      numero: 34,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Uma sociedade empresária apresentou, no exercício de 2010, uma variação positiva no saldo de caixa e equivalentes de caixa no valor de R$ 18.000,00.\n\nSabendo-se que o caixa gerado pelas atividades operacionais foi de R$ 28.000,00 e o caixa consumido pelas atividades de investimento foi de R$ 25.000,00, as atividades de financiamento:',
      alternativas: [
        { letra: 'A', texto: 'geraram um caixa de R$ 21.000,00.' },
        { letra: 'B', texto: 'consumiram um caixa de R$ 15.000,00.' },
        { letra: 'C', texto: 'consumiram um caixa de R$ 21.000,00.' },
        { letra: 'D', texto: 'geraram um caixa de R$ 15.000,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Na DFC (CPC 03 R2), a variação líquida de caixa e equivalentes de caixa equivale à soma dos três fluxos: ΔCaixa = Fluxo Operacional + Fluxo de Investimento + Fluxo de Financiamento. Substituindo: +18.000 = (+28.000) + (−25.000) + FF → +18.000 = +3.000 + FF → FF = +R$ 15.000,00. Logo, as atividades de financiamento GERARAM um caixa de R$ 15.000,00 (alternativa D).',
    },
    {
      id: 'sim2-262-q35',
      numero: 35,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma fábrica produz e vende dez tipos diferentes de canetas. Em janeiro de X1, a fábrica incorreu nos seguintes custos:\n\n• Matéria prima: R$ 95.000\n• Depreciação: R$ 40.000\n• Seguro: R$ 20.000\n• Aluguel: R$ 60.000.\n\nAssinale a opção que indica o valor total dos custos indiretos no mês.',
      alternativas: [
        { letra: 'A', texto: 'R$ 60.000.' },
        { letra: 'B', texto: 'R$ 100.000.' },
        { letra: 'C', texto: 'R$ 120.000.' },
        { letra: 'D', texto: 'R$ 135.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Como a fábrica produz dez tipos diferentes de canetas, a matéria-prima (R$ 95.000) é custo direto (mensurável por unidade/modelo), enquanto Depreciação (R$ 40.000), Seguro (R$ 20.000) e Aluguel (R$ 60.000) são custos comuns à fábrica, exigindo rateio (Custos Indiretos de Fabricação — CIF). Total dos custos indiretos = 40.000 + 20.000 + 60.000 = R$ 120.000 (alternativa C).',
    },
    {
      id: 'sim2-262-q36',
      numero: 36,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma indústria fabrica e vende cafeteiras elétricas pelo preço unitário de R$ 420,00. Para cada unidade produzida, são consumidos R$ 150,00 de matéria-prima e R$ 70,00 de mão de obra direta.\n\nA máquina empregada na produção foi adquirida por R$ 48.000,00, não possui valor residual e é depreciada pelo método das unidades produzidas, estimando-se uma produção total de 8.000 cafeteiras. Os custos fixos mensais, excluída a depreciação calculada por unidade, somam R$ 24.000,00, e as despesas fixas mensais totalizam R$ 34.200,00.\n\nConsiderando essas informações, o número de cafeteiras que a indústria deverá vender mensalmente para atingir o ponto de equilíbrio contábil é:',
      alternativas: [
        { letra: 'A', texto: '278 unidades.' },
        { letra: 'B', texto: '300 unidades.' },
        { letra: 'C', texto: '324 unidades.' },
        { letra: 'D', texto: '360 unidades.' },
      ],
      gabarito: 'B',
      explicacao:
        'Atenção à pegadinha clássica da FGV: a depreciação pelo método das UNIDADES PRODUZIDAS é um custo VARIÁVEL por unidade! Depreciação/un = R$ 48.000 / 8.000 = R$ 6,00/un.\n• Custo Variável Unitário (CVu) = MP (150) + MOD (70) + Depreciação variável (6) = R$ 226,00;\n• Margem de Contribuição Unitária (MCu) = Preço (420) − CVu (226) = R$ 194,00;\n• Custos e Despesas Fixos Totais (CDF) = R$ 24.000 + R$ 34.200 = R$ 58.200,00;\n• Ponto de Equilíbrio Contábil (PEC) = 58.200 / 194 = 300 unidades (alternativa B).',
    },
    {
      id: 'sim2-262-q37',
      numero: 37,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma clínica de diagnóstico estabeleceu como meta mensal obter receitas suficientes para cobrir todos os seus custos e despesas e, adicionalmente, proporcionar aos proprietários uma remuneração mínima de R$ 72.000,00 sobre o capital investido.\n\nPara determinar o nível de receita necessário ao alcance dessa meta, a clínica deverá calcular o ponto de equilíbrio:',
      alternativas: [
        { letra: 'A', texto: 'contábil.' },
        { letra: 'B', texto: 'econômico.' },
        { letra: 'C', texto: 'financeiro.' },
        { letra: 'D', texto: 'operacional.' },
      ],
      gabarito: 'B',
      explicacao:
        'O Ponto de Equilíbrio Econômico (PEE) acrescenta ao numerador (Custos e Despesas Fixos) o custo de oportunidade / lucro mínimo desejado pelos proprietários sobre o capital investido: PEE = (CDF + Custo de Oportunidade) / MCu (alternativa B). Já o contábil iguala o lucro a zero, e o financeiro desconta gastos não desembolsáveis (como depreciação).',
    },
    {
      id: 'sim2-262-q38',
      numero: 38,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma empresa de capacitação profissional cobrava R$ 500,00 por hora de treinamento e incorria em custo variável de R$ 320,00 por hora. Em janeiro de 2026, seu ponto de equilíbrio contábil era de 90 horas.\n\nNo mês seguinte, o preço da hora foi elevado para R$ 590,00, sem alteração dos custos fixos ou do custo variável unitário. O novo ponto de equilíbrio contábil passou a ser de:',
      alternativas: [
        { letra: 'A', texto: '54 horas.' },
        { letra: 'B', texto: '60 horas.' },
        { letra: 'C', texto: '72 horas.' },
        { letra: 'D', texto: '90 horas.' },
      ],
      gabarito: 'B',
      explicacao:
        'Em janeiro/2026: MCu₁ = R$ 500 − R$ 320 = R$ 180/hora. Como PEC₁ = CDF / MCu₁ → 90 = CDF / 180 → Custos e Despesas Fixos (CDF) = 90 × 180 = R$ 16.200,00. No mês seguinte: MCu₂ = R$ 590 − R$ 320 = R$ 270/hora. Novo PEC₂ = R$ 16.200 / R$ 270 = 60 horas (alternativa B).',
    },
    {
      id: 'sim2-262-q39',
      numero: 39,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'Uma indústria produziu 18.000 cadeiras ergonômicas em determinado mês e não possuía estoques iniciais. No período, vendeu 15.000 unidades por R$ 180,00 cada. Os custos variáveis de produção totalizaram R$ 1.350.000,00; os custos fixos de produção foram de R$ 360.000,00; e as despesas fixas administrativas e comerciais somaram R$ 210.000,00. Não houve despesas variáveis de venda.\n\nPelo método do custeio variável, o lucro apurado no mês foi de:',
      alternativas: [
        { letra: 'A', texto: 'R$ 795.000,00.' },
        { letra: 'B', texto: 'R$ 930.000,00.' },
        { letra: 'C', texto: 'R$ 1.005.000,00.' },
        { letra: 'D', texto: 'R$ 1.350.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'No Custeio Variável (Direto), apenas os custos variáveis são apropriados aos produtos/estoques; TODOS os custos fixos de produção vão integralmente ao resultado do mês:\n• Receita de Vendas = 15.000 × R$ 180 = R$ 2.700.000,00\n• Custo Variável unitário = R$ 1.350.000 / 18.000 = R$ 75,00/un\n• CPV variável = 15.000 × R$ 75 = R$ 1.125.000,00\n• Margem de Contribuição Total = 2.700.000 − 1.125.000 = R$ 1.575.000,00\n• (−) Custos Fixos de produção (100% no resultado): −R$ 360.000,00\n• (−) Despesas Fixas: −R$ 210.000,00\n• Lucro pelo Custeio Variável = 1.575.000 − 360.000 − 210.000 = R$ 1.005.000,00 (alternativa C).',
    },
    {
      id: 'sim2-262-q40',
      numero: 40,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'A respeito do custeio variável, analise as afirmativas a seguir.\n\nI. Pode apoiar decisões gerenciais, como análise da margem de contribuição e definição do mix de produtos.\nII. É admitido, como regra, para mensurar os estoques apresentados nas demonstrações contábeis de propósito geral.\nIII. É o método obrigatório para a apuração do lucro tributável das sociedades empresárias.\n\nEstá correto o que se afirma em:',
      alternativas: [
        { letra: 'A', texto: 'I, somente.' },
        { letra: 'B', texto: 'I e II, somente.' },
        { letra: 'C', texto: 'I e III, somente.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'A',
      explicacao:
        'I (Correta): o Custeio Variável é a principal ferramenta gerencial para análise CVL, margem de contribuição e mix ótimo de produção. II (Incorreta): para demonstrações contábeis externas (CPC 16 / Lei 6.404/76), o método exigido é o Custeio por Absorção, não o variável. III (Incorreta): o Fisco (RIR/2018) também não admite o custeio variável para apuração do lucro real, exigindo o custeio por absorção. Portanto, apenas I (alternativa A).',
    },
    {
      id: 'sim2-262-q41',
      numero: 41,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'No exercício de 2026, um ente público reconheceu R$ 480.000,00 em receitas orçamentárias de capital. Esse valor pode decorrer de:',
      alternativas: [
        { letra: 'A', texto: 'receita de concessões e permissões.' },
        { letra: 'B', texto: 'contribuições de melhoria.' },
        { letra: 'C', texto: 'operação de crédito interna.' },
        { letra: 'D', texto: 'receita de serviços administrativos.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pela Lei nº 4.320/1964 (art. 11, § 2º) e pelo MCASP (mnemônico OPERA-ALI-AMOR): são Receitas de Capital as Operações de Crédito (internas e externas), Alienação de Bens, Amortização de Empréstimos, Transferências de Capital e Outras Receitas de Capital (alternativa C). Concessões/permissões (Receita Patrimonial), contribuições de melhoria (Receita Tributária) e serviços administrativos (Receita de Serviços) são todas Receitas CORRENTES.',
    },
    {
      id: 'sim2-262-q42',
      numero: 42,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'Os Relatórios Contábeis de Propósito Geral das Entidades do Setor Público (RCPGs) devem fornecer informações úteis à prestação de contas e responsabilização (accountability) e à tomada de decisão.\n\nNesse contexto, constitui necessidade típica dos usuários desses relatórios:',
      alternativas: [
        { letra: 'A', texto: 'estimar a distribuição futura de dividendos aos controladores privados.' },
        {
          letra: 'B',
          texto: 'avaliar se os recursos foram utilizados com eficiência e eficácia na prestação de serviços.',
        },
        { letra: 'C', texto: 'mensurar exclusivamente a capacidade de maximização do lucro líquido.' },
        { letra: 'D', texto: 'determinar o retorno esperado dos investidores em ações da entidade.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TSP Estrutura Conceitual (Capítulo 2), o objetivo primordial da maioria das entidades do setor público é prestar serviços à sociedade, e não obter lucros para gerar retorno financeiro a investidores. Assim, os usuários dos RCPGs (usuários de serviços, provedores de recursos/contribuintes e seus representantes) buscam avaliar se a entidade prestou serviços e aplicou recursos com eficiência, eficácia e conformidade orçamentária (alternativa B).',
    },
    {
      id: 'sim2-262-q43',
      numero: 43,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'Uma entidade pública divulgou informação tecnicamente correta e relevante, mas somente após a conclusão das decisões orçamentárias às quais ela poderia dar suporte.\n\nEm consequência, os usuários já não puderam utilizá-la de maneira efetiva. A característica qualitativa da informação que foi prejudicada é a:',
      alternativas: [
        { letra: 'A', texto: 'comparabilidade.' },
        { letra: 'B', texto: 'compreensibilidade.' },
        { letra: 'C', texto: 'tempestividade.' },
        { letra: 'D', texto: 'verificabilidade.' },
      ],
      gabarito: 'C',
      explicacao:
        'De acordo com a NBC TSP Estrutura Conceitual (item 3.19), Tempestividade significa ter informação disponível para os usuários ANTES que ela perca a sua capacidade de ser útil para fins de prestação de contas e responsabilização (accountability) e tomada de decisão. Divulgá-la após o encerramento das decisões orçamentárias prejudica diretamente a tempestividade (alternativa C).',
    },
    {
      id: 'sim2-262-q44',
      numero: 44,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Em 31/12/2026, uma entidade do setor público mantinha materiais de consumo em almoxarifado, classificados no ativo circulante, para utilização durante o primeiro semestre de 2027. Os itens eram fungíveis e estavam mensurados pelo método PEPS.\n\nConsiderando as regras aplicáveis aos estoques no setor público, o procedimento deverá ser ajustado para que esses materiais sejam:',
      alternativas: [
        { letra: 'A', texto: 'reconhecidos integralmente como despesa na data da aquisição.' },
        { letra: 'B', texto: 'reclassificados para o ativo não circulante.' },
        { letra: 'C', texto: 'mensurados pelo preço médio ponderado das compras.' },
        { letra: 'D', texto: 'mensurados obrigatoriamente pelo valor justo da data de aquisição.' },
      ],
      gabarito: 'C',
      explicacao:
        'Embora a NBC TSP 04 admita em tese PEPS ou Custo Médio, no setor público brasileiro vigora a regra expressa do art. 106, inciso III, da Lei nº 4.320/1964 (recepcionada pelo MCASP): os bens de almoxarifado (materiais de consumo fungíveis) devem ser avaliados pelo PREÇO MÉDIO PONDERADO das compras (alternativa C).',
    },
    {
      id: 'sim2-262-q45',
      numero: 45,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'O Plano de Contas Aplicado ao Setor Público (PCASP) estrutura as contas em classes, de acordo com a natureza da informação registrada. Assinale a opção que descreve corretamente uma dessas classes.',
      alternativas: [
        { letra: 'A', texto: 'A classe 1 – Ativo registra a execução da receita e da despesa orçamentárias.' },
        {
          letra: 'B',
          texto: 'A classe 2 – Passivo e Patrimônio Líquido contempla obrigações presentes e a situação patrimonial líquida.',
        },
        {
          letra: 'C',
          texto:
            'A classe 5 – Controles da Aprovação do Planejamento e Orçamento registra variações patrimoniais aumentativas.',
        },
        {
          letra: 'D',
          texto: 'A classe 7 – Controles Devedores registra exclusivamente fatos que alteram o patrimônio líquido.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Na estrutura do PCASP (MCASP): Classes 1 (Ativo), 2 (Passivo e Patrimônio Líquido), 3 (VPD) e 4 (VPA) têm natureza PATRIMONIAL; Classes 5 e 6 têm natureza ORÇAMENTÁRIA; Classes 7 e 8 têm natureza de CONTROLE. Logo, a Classe 2 contempla obrigações presentes (Passivo) e a situação patrimonial líquida (Patrimônio Líquido) (alternativa B).',
    },
    {
      id: 'sim2-262-q46',
      numero: 46,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'Um município empenhou R$ 960.000,00 para a aquisição de equipamentos destinados às unidades básicas de saúde. Até o encerramento do exercício, foram entregues e regularmente liquidados equipamentos no valor de R$ 840.000,00, dos quais R$ 650.000,00 foram pagos.\n\nO saldo restante do empenho, no valor de R$ 120.000,00, referia-se a equipamentos ainda não entregues. Não houve anulação do empenho.\n\nConsiderando os estágios da execução da despesa orçamentária e a inscrição em restos a pagar, assinale a afirmativa correta:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'A despesa orçamentária executada no exercício foi de R$ 650.000,00, pois a execução da despesa somente ocorre no momento do pagamento.',
        },
        {
          letra: 'B',
          texto:
            'O município deverá inscrever R$ 310.000,00 em restos a pagar processados, pois todo o saldo ainda não pago já passou pelo estágio do empenho.',
        },
        {
          letra: 'C',
          texto:
            'O município deverá inscrever R$ 190.000,00 em restos a pagar processados e R$ 120.000,00 em restos a pagar não processados.',
        },
        {
          letra: 'D',
          texto:
            'O valor de R$ 120.000,00 deverá ser reconhecido como despesa de exercícios anteriores, uma vez que os equipamentos não foram entregues até o encerramento do exercício.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a Lei nº 4.320/1964 (art. 36) e o MCASP: consideram-se Restos a Pagar as despesas empenhadas mas não pagas até 31 de dezembro, distinguindo-se as processadas das não processadas:\n• Restos a Pagar PROCESSADOS (despesas já liquidadas e não pagas) = Liquidado (R$ 840.000) − Pago (R$ 650.000) = R$ 190.000,00;\n• Restos a Pagar NÃO PROCESSADOS (despesas empenhadas e ainda não liquidadas) = Empenhado (R$ 960.000) − Liquidado (R$ 840.000) = R$ 120.000,00.\nPortanto, alternativa C.',
    },
    {
      id: 'sim2-262-q47',
      numero: 47,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Nos termos da NBC TA Estrutura Conceitual para Trabalhos de Asseguração, ao comparar um trabalho de asseguração limitada com um trabalho de asseguração razoável, é correto afirmar que, no trabalho de asseguração limitada:',
      alternativas: [
        { letra: 'A', texto: 'o risco do trabalho é menor e os procedimentos são mais extensos.' },
        { letra: 'B', texto: 'o risco do trabalho é maior e os procedimentos são menos extensos.' },
        { letra: 'C', texto: 'o risco do trabalho e a extensão dos procedimentos são necessariamente iguais.' },
        { letra: 'D', texto: 'o risco do trabalho é menor e a conclusão é expressa de forma positiva.' },
      ],
      gabarito: 'B',
      explicacao:
        'Segundo a NBC TA Estrutura Conceitual para Trabalhos de Asseguração (itens 14–16): no trabalho de ASSEGURAÇÃO LIMITADA (como revisão limitada), o risco aceitável de trabalho de asseguração é MAIOR do que na asseguração razoável, a natureza/época/extensão dos procedimentos de obtenção de evidência são MENOS extensos (restringindo-se principalmente a indagações e procedimentos analíticos) e a conclusão é expressa de forma NEGATIVA (alternativa B). Na asseguração razoável (como auditoria), o risco é menor, os procedimentos são mais extensos e a opinião é expressa de forma positiva.',
    },
    {
      id: 'sim2-262-q48',
      numero: 48,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Durante o planejamento de uma auditoria independente, discutiu-se quem detém a responsabilidade primária por estabelecer controles destinados a prevenir e detectar fraudes.\n\nDe acordo com a NBC TA 240 (R1), essa responsabilidade cabe:',
      alternativas: [
        { letra: 'A', texto: 'exclusivamente ao auditor independente.' },
        { letra: 'B', texto: 'à administração e aos responsáveis pela governança da entidade.' },
        { letra: 'C', texto: 'ao auditor independente e aos órgãos reguladores.' },
        { letra: 'D', texto: 'exclusivamente ao setor de auditoria interna.' },
      ],
      gabarito: 'B',
      explicacao:
        'Literalidade do item 4 da NBC TA 240 (R1) — Responsabilidade do Auditor em Relação a Fraude: a principal (primária) responsabilidade pela prevenção e detecção da fraude é dos responsáveis pela governança da entidade e da sua administração (alternativa B). Ao auditor independente cabe obter segurança razoável de que as demonstrações contábeis como um todo estão livres de distorção relevante causada por fraude ou erro.',
    },
    {
      id: 'sim2-262-q49',
      numero: 49,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Sobre a documentação de auditoria, analise as afirmativas a seguir.\n\nI. Deve conter elementos relativos à estratégia global e ao plano de auditoria.\nII. Deve permitir que um auditor experiente, sem envolvimento anterior no trabalho, compreenda a natureza, a época, a extensão e os resultados dos procedimentos executados.\nIII. Deve registrar as evidências obtidas, as conclusões alcançadas e os assuntos significativos identificados durante a auditoria.\n\nEstá correto o que se afirma em:',
      alternativas: [
        { letra: 'A', texto: 'I, apenas.' },
        { letra: 'B', texto: 'I e II, apenas.' },
        { letra: 'C', texto: 'II e III, apenas.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme a NBC TA 300 (R1), item 12, o auditor deve incluir na documentação de auditoria a estratégia global e o plano de auditoria (I correta). Conforme a NBC TA 230 (R1), item 8, a documentação deve ser suficiente para permitir que um auditor experiente, sem nenhum envolvimento anterior com a auditoria, entenda a natureza, a época, a extensão e os resultados dos procedimentos executados, a evidência de auditoria obtida, os assuntos significativos identificados e as conclusões alcançadas (II e III corretas). Logo, I, II e III (alternativa D).',
    },
    {
      id: 'sim2-262-q50',
      numero: 50,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-opinioes-enfase',
      enunciado:
        'Ao auditar as demonstrações contábeis de uma companhia, o auditor não conseguiu obter evidência de auditoria apropriada e suficiente sobre determinado saldo de contas a receber.\n\nEle concluiu que os possíveis efeitos das distorções não detectadas poderiam ser relevantes, porém não generalizados. Nessa situação, o relatório do auditor deverá conter:',
      alternativas: [
        { letra: 'A', texto: 'opinião adversa.' },
        { letra: 'B', texto: 'opinião não modificada.' },
        { letra: 'C', texto: 'opinião com ressalva.' },
        { letra: 'D', texto: 'abstenção de opinião.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pela matriz de opinião modificada da NBC TA 705 (item 7 e A1): quando há impossibilidade de obter evidência de auditoria apropriada e suficiente (limitação de escopo) cujos possíveis efeitos sobre as demonstrações contábeis sejam RELEVANTES, PORÉM NÃO GENERALIZADOS, o auditor deve expressar OPINIÃO COM RESSALVA (alternativa C). (Se fossem relevantes E generalizados na limitação de escopo, seria Abstenção de Opinião; se fossem distorções efetivamente identificadas relevantes e generalizadas, seria Opinião Adversa).',
    },
  ],
};
