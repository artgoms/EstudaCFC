import { Exam } from '../../types/study';

export const EXAM_CFC_2024_1_RS: Exam = {
  id: 'exam-cfc-2024-1-rs',
  titulo: 'Exame de Suficiência CFC 2024.1 — Reaplicação RS (Tipo 1 — Oficial)',
  banca: 'FGV Conhecimento · CFC',
  ano: 2024,
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Prova objetiva oficial completa da Reaplicação Rio Grande do Sul do Exame de Suficiência 2024.1 (50 questões — Caderno Tipo 1 Branca), com gabarito definitivo oficial e explicações comentadas.',
  pdfProvaUrl: '/assets/aistudio/contadorcns001-tipo-1_0_4f58ce52.pdf',
  pdfGabaritoUrl: '/assets/aistudio/cfc-2401-rs-gabarito-definitivo_ab65db26.pdf',
  questoes: [
    {
      id: 'cfc241rs-q01',
      numero: 1,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Quando escrevemos, devemos procurar ser claros e uma das maneiras de conseguir clareza é produzir frases na ordem direta, ou seja, sujeito + verbo + complementos + adjuntos. Assinale a frase em que isso foi feito.',
      alternativas: [
        { letra: 'A', texto: 'Reservaremos nossas passagens para depois de amanhã.' },
        { letra: 'B', texto: 'As passeatas, quando repletas, indicam algum anseio popular.' },
        { letra: 'C', texto: 'No final do mês compraremos novos móveis para a sala.' },
        { letra: 'D', texto: 'Os turistas, apesar da insegurança, gostam da cidade.' },
      ],
      gabarito: 'A',
      explicacao:
        'Em A temos ordem direta pura: [Nós – sujeito oculto] + Reservaremos (verbo) + nossas passagens (objeto direto) + para depois de amanhã (adjunto adverbial). Em B e D há termos intercalados entre sujeito e verbo; em C o adjunto adverbial ("No final do mês") foi anteposto.',
    },
    {
      id: 'cfc241rs-q02',
      numero: 2,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado: 'Assinale o pensamento que mostra oposição de termos.',
      alternativas: [
        { letra: 'A', texto: 'As pessoas a quem servimos de apoio é que nos dão firmeza na vida.' },
        { letra: 'B', texto: 'Podemos pretender ser o que queiramos; mas não é lícito fingir que somos o que não somos.' },
        { letra: 'C', texto: 'Somos criaturas tão instáveis que acabamos vivendo os sentimentos que fingimos.' },
        { letra: 'D', texto: 'A flor não nasceu para decorar uma casa, embora o morador pense o contrário.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na alternativa B ocorre antítese/oposição direta de termos ("somos" × "não somos", além de "pretender ser" × "fingir que somos"), reforçada pela conjunção adversativa "mas".',
    },
    {
      id: 'cfc241rs-q03',
      numero: 3,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Em relação a fundamentos de matemática financeira, avalie as afirmativas a seguir.\nI. O conceito de taxas proporcionais está interligado ao regime de juros compostos, ao passo que o conceito de taxas equivalentes está interligado ao regime de juros simples.\nII. Se a inflação do período analisado foi menor que zero, então a taxa real será maior que a taxa nominal.\nIII. Em uma mesma aplicação, se o período de capitalização for menor que uma unidade, o montante no regime de juros simples será maior que o montante no regime de juros compostos.\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, apenas.' },
        { letra: 'B', texto: 'II e III, apenas.' },
        { letra: 'C', texto: 'I e II, apenas.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'B',
      explicacao:
        'I (Incorreta): inverte os conceitos — taxas proporcionais pertencem aos juros simples e taxas equivalentes aos juros compostos. II (Correta): pela equação de Fisher (1 + r) = (1 + i)/(1 + π), se π < 0 (deflação), então r > i. III (Correta): para 0 < n < 1, (1 + i·n) > (1 + i)^n.',
    },
    {
      id: 'cfc241rs-q04',
      numero: 4,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Em relação a conceitos básicos de estatística, avalie se as afirmativas a seguir são falsas (F) ou verdadeiras (V).\nI. A moda é uma medida de tendência central que apresenta a possibilidade de ser aplicada às variáveis qualitativas.\nII. São exemplos de medida de dispersão a variância e o desvio-padrão, sendo a variância obtida pela raiz quadrada do desvio-padrão.\nIII. A média apresenta, em relação à mediana, a vantagem de não sofrer influência de valores extremos (outliers).\nIV. Se uma variável é representada por números, ela será, necessariamente, uma variável quantitativa.\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'F – F – V – V.' },
        { letra: 'B', texto: 'F – V – F – V.' },
        { letra: 'C', texto: 'V – F – V – F.' },
        { letra: 'D', texto: 'V – F – F – F.' },
      ],
      gabarito: 'D',
      explicacao:
        'I (V): a moda identifica a categoria mais frequente, aplicando-se a variáveis qualitativas. II (F): o desvio-padrão é a raiz quadrada da variância (não o inverso). III (F): a média sofre forte influência de outliers; quem é resistente é a mediana. IV (F): números usados como código (CEP, CPF, telefone) são variáveis qualitativas. Sequência: V – F – F – F.',
    },
    {
      id: 'cfc241rs-q05',
      numero: 5,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'João recebeu comunicação da associação de moradores do Bairro Alfa informando que ele se encontrava em débito com as respectivas mensalidades desde a criação da associação, o que ocorrera dois anos antes. Ao comparecer perante a associação, João informou que jamais se associara, logo, não poderia ter débitos pendentes. Foi-lhe informado, no entanto, que isto era irrelevante, já que todas as conquistas da associação geravam benefícios para João, que era morador do Bairro Alfa. À luz dessa narrativa, é correto afirmar que',
      alternativas: [
        { letra: 'A', texto: 'como é obrigatória a associação de João, o débito é devido, embora ele possa se desassociar a qualquer momento.' },
        { letra: 'B', texto: 'ainda que seja beneficiado pelos atos da associação, cabe a João decidir se irá se associar, ou não, logo, o débito é indevido.' },
        { letra: 'C', texto: 'caso a associação tenha sido criada com a autorização do Município, a associação de João é tida como obrigatória e o débito é devido.' },
        { letra: 'D', texto: 'como as associações não têm fins lucrativos, é vedada a cobrança de mensalidades, logo, o débito é indevido.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pelo art. 5º, XX, da Constituição Federal, ninguém poderá ser compelido a associar-se ou a permanecer associado. Logo, não tendo aderido à associação, João não pode ser cobrado pelas mensalidades.',
    },
    {
      id: 'cfc241rs-q06',
      numero: 6,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'A sociedade empresária Alfa almejava celebrar um contrato com o Estado Beta, de modo que pudesse fornecer alguns móveis de sua fabricação para escolas públicas. Ao consultar um especialista na matéria, foi corretamente informado ao sócio-gerente de Alfa que',
      alternativas: [
        { letra: 'A', texto: 'os contratos celebrados pelo Estado sempre seguem os mesmos parâmetros dos contratos de direito privado, logo, celebraria um contrato de compra e venda de bens móveis.' },
        { letra: 'B', texto: 'todo contrato celebrado pelo Estado Beta deve ser antecedido de licitação, logo, a sociedade empresária Alfa somente poderia fornecer móveis a esse ente federativo caso se saísse vencedora em licitação.' },
        { letra: 'C', texto: 'ressalvadas as exceções legais, eventual celebração de contrato administrativo com o Estado Beta exigiria que a sociedade empresária Alfa fosse vencedora em licitação.' },
        { letra: 'D', texto: 'em razão do princípio da eficiência, que exige celeridade nas ações estatais, a realização de licitação é reservada às situações em que a autoridade administrativa identifique a possibilidade de competição.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o art. 37, XXI, da CF/88, ressalvados os casos especificados na legislação (dispensa e inexigibilidade), as compras e contratações da Administração Pública exigem processo de licitação pública.',
    },
    {
      id: 'cfc241rs-q07',
      numero: 7,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Ana trabalhava em um grande escritório de contabilidade, tendo sido questionada por Maria, sua colega, em relação aos pontos de aproximação e distanciamento entre os referenciais de previdência e assistência social, em especial na perspectiva do caráter contributivo, ou não. À luz desse questionamento, Ana respondeu corretamente que',
      alternativas: [
        { letra: 'A', texto: 'ambas oferecem direitos prestacionais e têm caráter necessariamente contributivo.' },
        { letra: 'B', texto: 'a assistência social assegura benefícios independente de qualquer contribuição.' },
        { letra: 'C', texto: 'a assistência social se aproxima das características da previdência pública, mas se diferencia da previdência privada.' },
        { letra: 'D', texto: 'a assistência social é uma das formas de expressão da previdência social, seguindo as regras gerais desta última.' },
      ],
      gabarito: 'B',
      explicacao:
        'De acordo com o art. 203 da Constituição Federal, a assistência social será prestada a quem dela necessitar, independentemente de contribuição à seguridade social — diferentemente da previdência social (art. 201), que possui caráter contributivo.',
    },
    {
      id: 'cfc241rs-q08',
      numero: 8,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'De acordo com o CÓDIGO DE ÉTICA PROFISSIONAL DO CONTADOR em seu item 6 (letra b), o contador pode transferir o contrato de serviços a seu cargo a outro profissional, com a anuência, sempre por escrito, do',
      alternativas: [
        { letra: 'A', texto: 'cliente.' },
        { letra: 'B', texto: 'seu superior.' },
        { letra: 'C', texto: 'executivo central da entidade em que trabalha.' },
        { letra: 'D', texto: 'acionista majoritário.' },
      ],
      gabarito: 'A',
      explicacao:
        'O item 6(b) da NBC PG 01 estabelece que o contador pode transferir o contrato de serviços a seu cargo a outro profissional, com a anuência do CLIENTE, sempre por escrito.',
    },
    {
      id: 'cfc241rs-q09',
      numero: 9,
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
        'Conforme o item 21 da NBC PG 01, são atenuantes: ação desenvolvida em defesa de prerrogativa profissional, ausência de punição ética anterior, prestação de serviços relevantes à Contabilidade e aplicação de salvaguardas.',
    },
    {
      id: 'cfc241rs-q10',
      numero: 10,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'De acordo com o Código de Ética Profissional, o contador pode praticar os seguintes atos, à exceção de um. Assinale-o.',
      alternativas: [
        { letra: 'A', texto: 'Publicar trabalho, científico ou técnico, assinado e sob sua responsabilidade.' },
        { letra: 'B', texto: 'Transferir o contrato de serviços a seu cargo a outro profissional, com a anuência do cliente, sempre por escrito.' },
        { letra: 'C', texto: 'Transferir integralmente a execução dos serviços a seu cargo a outro profissional, mantendo como sua a responsabilidade técnica.' },
        { letra: 'D', texto: 'Indicar, em qualquer modalidade ou veículo de comunicação, títulos, especializações, serviços oferecidos, trabalhos realizados e a relação de clientes, esta quando autorizada por estes.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo item 6(c) da NBC PG 01, o contador pode transferir PARCIALMENTE (nunca integralmente) a execução dos serviços a seu cargo a outro profissional, mantendo como sua a responsabilidade técnica.',
    },
    {
      id: 'cfc241rs-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'São considerados custos diretamente atribuíveis ao Ativo Imobilizado para sua mensuração no reconhecimento inicial pelo custo histórico, os listados a seguir, à exceção de um. Assinale-o.',
      alternativas: [
        { letra: 'A', texto: 'Custos de abertura de nova instalação.' },
        { letra: 'B', texto: 'Honorários profissionais.' },
        { letra: 'C', texto: 'Custos de frete e manuseio.' },
        { letra: 'D', texto: 'Custos de preparação do local.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o item 19(a) da NBC TG 27 (R4), custos de abertura de nova instalação NÃO são custos de um item do ativo imobilizado (devem ser reconhecidos como despesa). Honorários profissionais, frete/manuseio e preparação do local integram o custo inicial (item 17).',
    },
    {
      id: 'cfc241rs-q12',
      numero: 12,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Uma entidade deseja reconhecer um ativo em seu balanço patrimonial. A sua mensuração envolve estimativas que estão sujeitas a incertezas. Nesse caso, a entidade',
      alternativas: [
        { letra: 'A', texto: 'não deve reconhecer nem divulgar o ativo, uma vez que não há objetividade em sua mensuração.' },
        { letra: 'B', texto: 'deve reconhecer o ativo sem mencionar a existência de estimativas, uma vez que estas foram elaboradas com zelo e são, portanto, confiáveis.' },
        { letra: 'C', texto: 'não deve reconhecer o ativo, mas evidenciá-lo em notas explicativas, uma vez que não há espaço para incertezas nas demonstrações contábeis elaboradas.' },
        { letra: 'D', texto: 'deve reconhecer o ativo e descrever e explicar as estimativas de forma clara e precisa, uma vez que o uso de estimativas razoáveis é parte essencial da elaboração de informações financeiras.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o item 2.19 da NBC TG Estrutura Conceitual, o uso de estimativas razoáveis é parte essencial da elaboração de informações financeiras e não prejudica sua utilidade se as estimativas forem descritas e explicadas de forma clara e precisa.',
    },
    {
      id: 'cfc241rs-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Em 2023, uma entidade desreconheceu um ativo de seu balanço patrimonial. Assinale a opção que indica uma possível causa para o desreconhecimento.',
      alternativas: [
        { letra: 'A', texto: 'A entidade decidiu utilizar um terreno para finalidade diferente.' },
        { letra: 'B', texto: 'A entidade perdeu o controle de um imóvel, por meio de decisão judicial.' },
        { letra: 'C', texto: 'A entidade renegociou o prazo de recebimento de seus clientes, que estavam em situação financeira difícil.' },
        { letra: 'D', texto: 'A entidade constatou que as suas máquinas poderiam ser utilizadas por tempo maior do que a vida útil prevista.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme a NBC TG Estrutura Conceitual, o desreconhecimento de um ativo ocorre normalmente quando a entidade perde o controle sobre todo ou parte do ativo reconhecido — como na perda de imóvel por decisão judicial.',
    },
    {
      id: 'cfc241rs-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'De acordo com o conceito de manutenção de capital financeiro, o lucro é auferido somente se o montante financeiro (ou dinheiro) dos ativos líquidos no final do período exceder o montante financeiro (ou dinheiro) dos ativos líquidos no início do período, após excluir',
      alternativas: [
        { letra: 'A', texto: 'compra e venda de ativos fixos durante o período.' },
        { letra: 'B', texto: 'distribuições para, e contribuições de, sócios durante o período.' },
        { letra: 'C', texto: 'reconhecimento contábil de receitas e de despesas durante o período.' },
        { letra: 'D', texto: 'recebimento de receitas e pagamentos de despesas durante o período.' },
      ],
      gabarito: 'B',
      explicacao:
        'Definição literal do item 8.3(a) da NBC TG Estrutura Conceitual: excluem-se quaisquer distribuições para os sócios e contribuições de sócios durante o período.',
    },
    {
      id: 'cfc241rs-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Uma empresa apresentava, em seu Balanço Patrimonial de 2023, um valor líquido contábil de R$ 400.000, correspondente a uma máquina em seu ativo imobilizado (Custo de Aquisição de R$ 500.000 e Depreciação Acumulada de R$ 100.000). A empresa realizou o teste de recuperabilidade (impairment) desse bem em 31/12/2023 e obteve: Valor em uso: R$ 380.000; Valor justo líquido da despesa de venda: R$ 390.000. Com base nas informações apresentadas, o valor recuperável dessa máquina é',
      alternativas: [
        { letra: 'A', texto: 'R$ 400.000' },
        { letra: 'B', texto: 'R$ 390.000' },
        { letra: 'C', texto: 'R$ 380.000' },
        { letra: 'D', texto: 'R$ 500.000' },
      ],
      gabarito: 'B',
      explicacao:
        'Pela NBC TG 01 (R4), o Valor Recuperável é o MAIOR entre o Valor em Uso (R$ 380.000) e o Valor Justo Líquido de despesa de venda (R$ 390.000). Portanto, o valor recuperável é R$ 390.000 (gerando uma perda por impairment de R$ 10.000 frente ao valor contábil de R$ 400.000).',
    },
    {
      id: 'cfc241rs-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'valor-justo-cpc31',
      enunciado:
        'A entidade tem um imóvel para renda avaliado no seu balanço patrimonial pelo valor justo. O valor contábil no início do exercício do ativo é R$ 1.000. No final do exercício social, considerando o preço por metro quadrado de imóveis semelhantes naquela região, o valor de mercado do imóvel seria R$ 1.120. Acontece que, caso a entidade vendesse o imóvel, teria que pagar R$ 50 para um corretor de imóvel. O valor justo desse imóvel na data de encerramento do exercício social deveria ser de',
      alternativas: [
        { letra: 'A', texto: 'R$ 1.070' },
        { letra: 'B', texto: 'R$ 1.000' },
        { letra: 'C', texto: 'R$ 1.170' },
        { letra: 'D', texto: 'R$ 1.120' },
      ],
      gabarito: 'D',
      explicacao:
        'De acordo com o item 25 da NBC TG 46 (CPC 46), o preço usado para mensurar o valor justo NÃO deve ser ajustado para refletir custos de transação (como comissão de corretor de R$ 50). Logo, o valor justo é R$ 1.120.',
    },
    {
      id: 'cfc241rs-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'De acordo com o CPC 22 - Informações por Segmento, dois ou mais segmentos operacionais podem ser agregados em um único segmento operacional se a agregação for compatível com o princípio básico desta norma, se os segmentos tiverem características econômicas semelhantes e se forem semelhantes em relação a cada um dos seguintes aspectos, à exceção de um. Assinale-o.',
      alternativas: [
        { letra: 'A', texto: 'Natureza dos processos de produção ou de distribuição.' },
        { letra: 'B', texto: 'Tipo ou a categoria de clientes dos seus produtos e serviços.' },
        { letra: 'C', texto: 'Resultados em termos absolutos iguais.' },
        { letra: 'D', texto: 'Se aplicável, a natureza do ambiente regulatório.' },
      ],
      gabarito: 'C',
      explicacao:
        'O item 12 do CPC 22 exige semelhança na natureza dos produtos/serviços, processos de produção, categoria de clientes, métodos de distribuição e ambiente regulatório — jamais exige que apresentem resultados absolutos iguais.',
    },
    {
      id: 'cfc241rs-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'Em relação à estruturação das Normas Brasileiras de Contabilidade Técnicas, analise as afirmações a seguir:\nI. São convergentes com as normas internacionais emitidas pelo International Accounting Standards Board (IASB).\nII. São convergentes com as normas norte-americanas emitidas pelo Financial Accounting Standards Board (FASB).\nIII. São editadas por necessidades locais, sem equivalentes internacionais.\nDe acordo com a Resolução CFC 1.328/11, que dispõe sobre a Estrutura das Normas Brasileiras de Contabilidade Técnicas, as NBC TG são relacionadas ao que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I, somente.' },
        { letra: 'B', texto: 'I e II, somente.' },
        { letra: 'C', texto: 'I e III, somente.' },
        { letra: 'D', texto: 'II e III, somente.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pela Resolução CFC 1.328/11, as NBC TG abrangem as normas convergentes com as normas internacionais emitidas pelo IASB (I) e também normas editadas por necessidades locais, sem equivalentes internacionais (III) — como a DVA e normas específicas de PMEs/entidades locais.',
    },
    {
      id: 'cfc241rs-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual - Estrutura Conceitual para Relatório Financeiro, os principais usuários aos quais se destinam os relatórios financeiros para fins gerais são representados por',
      alternativas: [
        { letra: 'A', texto: 'empregados, clientes e fornecedores.' },
        { letra: 'B', texto: 'detentores de participação societária e interessados em adquiri-la.' },
        { letra: 'C', texto: 'população em geral, impactada direta e indiretamente pelos relatórios.' },
        { letra: 'D', texto: 'investidores, credores por empréstimos e outros credores, existentes e potenciais.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o item 1.5 da NBC TG Estrutura Conceitual, os principais usuários dos relatórios financeiros para fins gerais são investidores, credores por empréstimos e outros credores, existentes e potenciais.',
    },
    {
      id: 'cfc241rs-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Em 01/01/2024, o estoque de uma loja de brinquedos, formado por 10 bonecas, era de R$ 500. No referido mês, foram observados os seguintes fatos:\n• 05/01: compra de 20 unidades, por R$ 62 cada.\n• 12/01: venda de 12 unidades, por R$ 90 cada.\n• 17/01: compra de 15 unidades, por R$ 69 cada.\n• 25/01: venda de 18 unidades, por R$ 100 cada.\nAssinale a opção que indica o valor do estoque final de bonecas em 31/01/2024, considerando o método do Custo Médio Ponderado Móvel.',
      alternativas: [
        { letra: 'A', texto: 'R$ 376,30.' },
        { letra: 'B', texto: 'R$ 758,33.' },
        { letra: 'C', texto: 'R$ 925,00.' },
        { letra: 'D', texto: 'R$ 945,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'Inicial: 10 un. = R$ 500. 05/01 (+20 × 62 = 1.240): 30 un. = R$ 1.740 (CM = R$ 58). 12/01 (−12 × 58 = 696): 18 un. = R$ 1.044. 17/01 (+15 × 69 = 1.035): 33 un. = R$ 2.079 (CM = R$ 63). 25/01 (−18 × 63 = 1.134): restam 15 un. × R$ 63 = R$ 945,00.',
    },
    {
      id: 'cfc241rs-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma joalheria apresenta, em seu Balanço Patrimonial, três imóveis. O primeiro, onde são realizadas as vendas da loja, é avaliado por R$ 900.000. O segundo, avaliado por R$ 700.000, é alugado a terceiros. Já o terceiro, que funciona como escritório e onde acontecem as atividades administrativas, é avaliado por R$ 500.000. Considerando apenas esses fatos, assinale a opção que indica o saldo do ativo imobilizado da joalheria.',
      alternativas: [
        { letra: 'A', texto: 'R$ 500.000.' },
        { letra: 'B', texto: 'R$ 900.000.' },
        { letra: 'C', texto: 'R$ 1.400.000.' },
        { letra: 'D', texto: 'R$ 2.100.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Integram o Imobilizado os imóveis usados na venda (loja: R$ 900.000) e na administração (escritório: R$ 500.000), somando R$ 1.400.000. O imóvel alugado a terceiros (R$ 700.000) é Propriedade para Investimento (grupo Investimentos).',
    },
    {
      id: 'cfc241rs-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em 31/12/2023, a Cia Lua apresentava os seguintes saldos em seu ativo:\n• Aplicações financeiras com vencimento em 720 dias: R$ 70.000;\n• Clientes com previsão de recebimento em 380 dias: R$ 60.000;\n• Disponibilidades: R$ 50.000;\n• Estoques com previsão de venda em até 180 dias: R$ 40.000;\n• Perdas estimadas com crédito de liquidação duvidosa: R$ 6.000;\n• Perdas estimadas com desvalorização de estoque: R$ 8.000.\nAssinale a opção que indica o saldo do ativo circulante em 31/12/2023.',
      alternativas: [
        { letra: 'A', texto: 'R$ 76.000.' },
        { letra: 'B', texto: 'R$ 82.000.' },
        { letra: 'C', texto: 'R$ 90.000.' },
        { letra: 'D', texto: 'R$ 136.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'No Ativo Circulante (até 12 meses / 365 dias) entram apenas Disponibilidades (R$ 50.000) + Estoques (R$ 40.000) − Perdas estimadas de estoque (R$ 8.000) = R$ 82.000. Aplicações (720 dias) e Clientes (380 dias, junto com sua retificadora PECLD de R$ 6.000) pertencem ao Ativo Não Circulante.',
    },
    {
      id: 'cfc241rs-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'De acordo com a NBC TG 26 (R5) – Apresentação das Demonstrações Contábeis, além dos itens requeridos em outras normas, a demonstração do resultado do período deve incluir as rubricas a seguir, com exceção de uma. Assinale-a.',
      alternativas: [
        { letra: 'A', texto: 'Custos de financiamento.' },
        { letra: 'B', texto: 'Distribuição do resultado do período.' },
        { letra: 'C', texto: 'Parcela dos resultados de empresas investidas reconhecida por meio do método da equivalência patrimonial.' },
        { letra: 'D', texto: 'Ganhos e perdas decorrentes do desreconhecimento de ativos financeiros mensurados pelo custo amortizado.' },
      ],
      gabarito: 'B',
      explicacao:
        'O item 82 da NBC TG 26 (R5) exige na DRE as rubricas A, C e D, mas a "distribuição do resultado do período" (destinação a reservas e dividendos) é evidenciada na DMPL (e DLPA), não na DRE.',
    },
    {
      id: 'cfc241rs-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Leia o fragmento a seguir:\n"Resultado abrangente é a mutação que ocorre no _____ durante um período que resulta de transações e outros eventos que não sejam derivados de transações com os sócios na sua qualidade de proprietários."\nAssinale a opção que completa corretamente a lacuna do fragmento.',
      alternativas: [
        { letra: 'A', texto: 'ativo' },
        { letra: 'B', texto: 'passivo' },
        { letra: 'C', texto: 'resultado' },
        { letra: 'D', texto: 'patrimônio líquido' },
      ],
      gabarito: 'D',
      explicacao:
        'Definição literal do item 7 da NBC TG 26 (R5): Resultado Abrangente é a mutação que ocorre no PATRIMÔNIO LÍQUIDO durante um período fora transações com sócios na qualidade de proprietários.',
    },
    {
      id: 'cfc241rs-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Uma empresa que exerce a atividade de auditoria independente elabora a sua Demonstração dos Fluxos de Caixa de acordo com o método indireto. Para o cálculo do lucro ajustado, a empresa deve adicionar ao lucro líquido, como ajuste, a despesa de',
      alternativas: [
        { letra: 'A', texto: 'aluguel de imóveis.' },
        { letra: 'B', texto: 'salários de empregados.' },
        { letra: 'C', texto: 'salários de mão de obra terceirizada.' },
        { letra: 'D', texto: 'depreciação dos ativos imobilizados.' },
      ],
      gabarito: 'D',
      explicacao:
        'No método indireto da DFC (NBC TG 03), adicionam-se ao lucro líquido as despesas que reduziram o resultado mas não representaram saída de caixa — sendo a depreciação dos ativos imobilizados o exemplo clássico.',
    },
    {
      id: 'cfc241rs-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'Uma empresa que atua na atividade de perícia contábil apresentou as seguintes receitas em 2023:\n• Prestação de serviços: R$ 200.000;\n• Venda de ativo imobilizado: R$ 120.000;\n• Equivalência Patrimonial: R$ 50.000;\n• Financeiras: R$ 30.000.\nAssinale a opção que indica o valor adicionado recebido em transferência da empresa de acordo com a Demonstração do Valor Adicionado da empresa.',
      alternativas: [
        { letra: 'A', texto: 'R$ 50.000.' },
        { letra: 'B', texto: 'R$ 80.000.' },
        { letra: 'C', texto: 'R$ 200.000.' },
        { letra: 'D', texto: 'R$ 320.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na DVA (NBC TG 09), o Valor Adicionado Recebido em Transferência compreende o Resultado de Equivalência Patrimonial (R$ 50.000) + Receitas Financeiras (R$ 30.000) = R$ 80.000. Prestação de serviços e venda de imobilizado integram a riqueza criada pela própria entidade.',
    },
    {
      id: 'cfc241rs-q27',
      numero: 27,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'A Cia A é controladora da Cia B mediante participação societária equivalente a 90% do capital social da Cia B. No balanço patrimonial, a participação dos não controladores deve ser apresentada',
      alternativas: [
        { letra: 'A', texto: 'no passivo, no balanço patrimonial consolidado.' },
        { letra: 'B', texto: 'no passivo, no balanço patrimonial individual da Cia A.' },
        { letra: 'C', texto: 'no patrimônio líquido, no balanço patrimonial individual da Cia A.' },
        { letra: 'D', texto: 'no patrimônio líquido, no balanço patrimonial consolidado.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o item 22 da NBC TG 36 (R3), a controladora deve apresentar as participações de não controladores no BALANÇO PATRIMONIAL CONSOLIDADO, dentro do PATRIMÔNIO LÍQUIDO, separadamente do patrimônio líquido dos proprietários da controladora.',
    },
    {
      id: 'cfc241rs-q28',
      numero: 28,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'As Cias Alfa e Beta apresentavam os balanços patrimoniais abaixo em 31/12/2023. Em 10/01/2024, a Cia Beta adquiriu terreno que pertencia à Cia Alfa, por R$ 280.000, à vista. Assinale a opção que indica os valores de mensuração do terreno, em 31/01/2024, no balanço patrimonial individual da Cia Beta e no balanço patrimonial consolidado, respectivamente.',
      tabela: {
        titulo: 'Balanços Patrimoniais em 31/12/2023 (R$)',
        colunas: ['Conta', 'Cia Alfa', 'Cia Beta'],
        linhas: [
          ['Caixa', '650.000', '400.000'],
          ['Terrenos', '250.000', '—'],
          ['Investimentos (Cia Beta)', '400.000', '—'],
          ['Total Ativo', '1.300.000', '400.000'],
          ['Capital Social', '1.300.000', '400.000'],
          ['Total Passivo + PL', '1.300.000', '400.000'],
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
        'No balanço individual da Cia Beta (compradora), o terreno é registrado pelo seu custo de aquisição de R$ 280.000. No balanço consolidado (NBC TG 36), o lucro não realizado intragrupo (R$ 30.000) é eliminado, retornando o terreno ao seu custo original de R$ 250.000.',
    },
    {
      id: 'cfc241rs-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'cambio-instrumentos-financeiros',
      enunciado:
        'Uma sociedade empresária apresenta em seu balanço patrimonial itens monetários em moeda estrangeira. De acordo com a NBC TG 02 (R3) - Efeitos das Mudanças nas Taxas de Câmbio e Conversão de Demonstrações Contábeis, esses itens devem ser convertidos utilizando-se a taxa de câmbio',
      alternativas: [
        { letra: 'A', texto: 'média anual.' },
        { letra: 'B', texto: 'de fechamento.' },
        { letra: 'C', texto: 'vigente na data da transação.' },
        { letra: 'D', texto: 'estimada para a data de vencimento de tais itens monetários.' },
      ],
      gabarito: 'B',
      explicacao:
        'Item 23(a) da NBC TG 02 (R3): ao término de cada período de relatório, os itens monetários em moeda estrangeira devem ser convertidos usando-se a taxa de câmbio de fechamento.',
    },
    {
      id: 'cfc241rs-q30',
      numero: 30,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Em janeiro de 2024, Joana adquiriu ingresso para um show musical que aconteceria em 11/02/2024. O show atrasou 4 horas e Joana não conseguiu assistir. Por conta do atraso, Joana entrou na justiça pedindo a devolução do ingresso (R$ 400) e danos morais (R$ 1.000). Os advogados dos organizadores julgaram que a perda por danos morais era POSSÍVEL, enquanto a perda pela devolução do ingresso era PROVÁVEL. Assinale a opção que indica o valor da provisão reconhecida pelos organizadores do show, devido à causa de Joana.',
      alternativas: [
        { letra: 'A', texto: 'Zero.' },
        { letra: 'B', texto: 'R$ 400.' },
        { letra: 'C', texto: 'R$ 1.000.' },
        { letra: 'D', texto: 'R$ 1.400.' },
      ],
      gabarito: 'B',
      explicacao:
        'Pela NBC TG 25 (R2), reconhece-se provisão apenas para obrigações com saída PROVÁVEL — logo, apenas os R$ 400 do ingresso. Os R$ 1.000 de danos morais (perda possível) são apenas divulgados como passivo contingente em nota explicativa.',
    },
    {
      id: 'cfc241rs-q31',
      numero: 31,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em relação aos ativos, no Balanço Patrimonial de uma entidade, assinale a afirmativa correta, de acordo com a Lei nº 6.404/76 e alterações.',
      alternativas: [
        { letra: 'A', texto: 'No intangível estão as participações permanentes em outras sociedades e os direitos de qualquer natureza, não classificáveis no ativo circulante.' },
        { letra: 'B', texto: 'No imobilizado estão os direitos que tenham por objeto bens incorpóreos destinados à manutenção da companhia ou exercidos com essa finalidade.' },
        { letra: 'C', texto: 'Em investimentos estão os direitos que tenham por objeto bens corpóreos destinados à manutenção das atividades da entidade ou exercidos com essa finalidade.' },
        { letra: 'D', texto: 'No circulante estão as disponibilidades, os direitos realizáveis no curso do exercício social subsequente e as aplicações de recursos em despesas do exercício seguinte.' },
      ],
      gabarito: 'D',
      explicacao:
        'Art. 179, I, da Lei 6.404/76: o Ativo Circulante compreende disponibilidades, direitos realizáveis no exercício social subsequente e aplicações em despesas do exercício seguinte. (A) descreve Investimentos; (B) descreve Intangível (bens incorpóreos); (C) descreve Imobilizado (bens corpóreos).',
    },
    {
      id: 'cfc241rs-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'Uma sociedade empresária apresentava os seguintes saldos relacionados ao capital social em 31/12/2023:\n• Capital autorizado: R$ 500.000;\n• Capital a integralizar: R$ 40.000;\n• Capital a subscrever: R$ 80.000.\nAssinale a opção que indica o capital social realizado da sociedade empresária em 31/12/2023.',
      alternativas: [
        { letra: 'A', texto: 'R$ 380.000.' },
        { letra: 'B', texto: 'R$ 420.000.' },
        { letra: 'C', texto: 'R$ 460.000.' },
        { letra: 'D', texto: 'R$ 540.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Capital Subscrito = Capital Autorizado (500.000) − Capital a Subscrever (80.000) = R$ 420.000. Capital Realizado = Capital Subscrito (420.000) − Capital a Integralizar (40.000) = R$ 380.000.',
    },
    {
      id: 'cfc241rs-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Em relação às contas apresentadas no balanço patrimonial de uma entidade, avalie se as seguintes contas são de natureza devedora:\nI. Adiantamento a sócio.\nII. Receitas antecipadas.\nIII. Ações em tesouraria.\nSão, de fato, contas de natureza devedora',
      alternativas: [
        { letra: 'A', texto: 'I, II e III.' },
        { letra: 'B', texto: 'I e II, somente.' },
        { letra: 'C', texto: 'I e III, somente.' },
        { letra: 'D', texto: 'II e III, somente.' },
      ],
      gabarito: 'C',
      explicacao:
        'Adiantamento a sócio (I) é direito no Ativo → natureza DEVEDORA. Ações em tesouraria (III) é conta retificadora do Patrimônio Líquido → natureza DEVEDORA. Receitas antecipadas (II) é obrigação no Passivo → natureza CREDORA.',
    },
    {
      id: 'cfc241rs-q34',
      numero: 34,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em 01/01/2024, Clara matriculou seus filhos em aulas de natação, por meio de pacote semestral de R$ 4.200, pagos à vista. Clara acordou com a escola de natação que seus filhos não frequentariam as aulas no mês de abril, de modo que o pacote teria validade até 31/07/2024. As crianças iniciaram as aulas em 01/01. Assinale a opção que indica a receita contabilizada pela escola de natação em janeiro de 2024, de acordo com o Regime de Competência.',
      alternativas: [
        { letra: 'A', texto: 'Zero.' },
        { letra: 'B', texto: 'R$ 600.' },
        { letra: 'C', texto: 'R$ 700.' },
        { letra: 'D', texto: 'R$ 4.200.' },
      ],
      gabarito: 'C',
      explicacao:
        'O pacote semestral corresponde a 6 meses efetivos de aulas (jan, fev, mar, mai, jun e jul — abril foi suspenso). Assim, cada mês de prestação de serviço equivale a R$ 4.200 ÷ 6 = R$ 700,00 reconhecidos como receita em janeiro de 2024.',
    },
    {
      id: 'cfc241rs-q35',
      numero: 35,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'valor-justo-cpc31',
      enunciado:
        'De acordo com a NBC TG 46 (R2) – Mensuração do Valor Justo, a mensuração do valor justo presume que o ativo ou o passivo é trocado em uma transação não forçada entre participantes do mercado. Na ausência de mercado principal, a mensuração do valor justo presume que a transação para a venda do ativo ocorre no mercado',
      alternativas: [
        { letra: 'A', texto: 'mais vantajoso.' },
        { letra: 'B', texto: 'mais próximo geograficamente.' },
        { letra: 'C', texto: 'onde estão situados os principais competidores.' },
        { letra: 'D', texto: 'onde está localizada a mão de obra relacionada à produção.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme o item 16 da NBC TG 46 (R2), a mensuração do valor justo presume que a transação ocorre no mercado principal ou, na ausência deste, no mercado MAIS VANTAJOSO para o ativo ou passivo.',
    },
    {
      id: 'cfc241rs-q36',
      numero: 36,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em 01/01/2022, a Editora XYZ adquiriu, por R$ 540.000, os direitos autorais de um livro por seis anos, a partir dessa data. Em 31/12/2022, a Editora estimou que o valor recuperável dos direitos, a partir dessa data, era de R$ 470.000. Assinale a opção que indica a amortização acumulada dos direitos autorais em 31/12/2023, antes da realização do teste de recuperabilidade, considerando que a editora segue as normas contábeis brasileiras.',
      alternativas: [
        { letra: 'A', texto: 'R$ 94.000.' },
        { letra: 'B', texto: 'R$ 180.000.' },
        { letra: 'C', texto: 'R$ 184.000.' },
        { letra: 'D', texto: 'R$ 188.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Amortização anual = R$ 540.000 ÷ 6 = R$ 90.000/ano. Em 31/12/2022, valor contábil = 540.000 − 90.000 = R$ 450.000. Como o valor recuperável (R$ 470.000) é MAIOR que o valor contábil, não há impairment (e a legislação brasileira veda reavaliação). Em 2023 amortizam-se mais R$ 90.000 → Amortização acumulada em 31/12/2023 = R$ 180.000.',
    },
    {
      id: 'cfc241rs-q37',
      numero: 37,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Relacione os tipos de gastos a seguir elencados com seus respectivos conceitos.\n1. Custo  |  2. Despesa  |  3. Investimento\n( ) Gasto ativado em função de sua vida útil ou de benefícios atribuíveis a períodos futuros.\n( ) Gasto relativo ao consumo de recursos utilizados na produção de outros bens ou serviços.\n( ) Gasto relativo a bem ou serviço consumido direta ou indiretamente para obtenção de receitas, manutenção da entidade e remuneração do capital de terceiros.\nAssinale a opção que mostra a relação correta, na ordem apresentada.',
      alternativas: [
        { letra: 'A', texto: '1 – 3 – 2.' },
        { letra: 'B', texto: '2 – 1 – 3.' },
        { letra: 'C', texto: '3 – 1 – 2.' },
        { letra: 'D', texto: '3 – 2 – 1.' },
      ],
      gabarito: 'C',
      explicacao:
        'Gasto ativado por vida útil/benefícios futuros = Investimento (3). Consumo de recursos na produção = Custo (1). Consumo para obtenção de receitas e manutenção = Despesa (2). Sequência: 3 – 1 – 2.',
    },
    {
      id: 'cfc241rs-q38',
      numero: 38,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Um estúdio de pilates oferece apenas aulas individuais. Todas as suas operações são realizadas à vista. O preço da hora-aula é de R$ 200. Já o custo variável por aula referente ao pagamento dos instrutores é de R$ 120. Além disso, o estúdio paga, mensalmente, o salário da secretária (R$ 3.000) e o do contador (R$ 6.000). A depreciação mensal dos aparelhos é de R$ 400, e a despesa mensal de aluguel é de R$ 5.000. O ponto de equilíbrio financeiro do estúdio, em número de aulas, é:',
      alternativas: [
        { letra: 'A', texto: '113.' },
        { letra: 'B', texto: '118.' },
        { letra: 'C', texto: '175.' },
        { letra: 'D', texto: '180.' },
      ],
      gabarito: 'C',
      explicacao:
        'MCu = R$ 200 − R$ 120 = R$ 80/aula. No Ponto de Equilíbrio Financeiro excluímos a depreciação (R$ 400, não desembolsável): Gastos fixos desembolsáveis = 3.000 + 6.000 + 5.000 = R$ 14.000. PEF = R$ 14.000 ÷ R$ 80 = 175 aulas.',
    },
    {
      id: 'cfc241rs-q39',
      numero: 39,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma relojoaria vende um determinado tipo de relógio por R$ 800 cada. Além disso, o seu ponto de equilíbrio é de 400 unidades de relógio. Em maio de 2024, a receita apurada pela loja foi de R$ 500.000. A margem de segurança da relojoaria em maio de 2024 foi de',
      alternativas: [
        { letra: 'A', texto: '36,00%.' },
        { letra: 'B', texto: '43,75%.' },
        { letra: 'C', texto: '56,25%.' },
        { letra: 'D', texto: '64,00%.' },
      ],
      gabarito: 'A',
      explicacao:
        'Receita no ponto de equilíbrio = 400 un. × R$ 800 = R$ 320.000. Margem de segurança em valor = R$ 500.000 − R$ 320.000 = R$ 180.000. Margem de segurança (%) = 180.000 ÷ 500.000 = 36,00%.',
    },
    {
      id: 'cfc241rs-q40',
      numero: 40,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Em 31/12/2023, o passivo de uma sociedade empresária era de R$ 400.000, já o seu patrimônio líquido era de R$ 600.000. O indicador de endividamento geral da sociedade empresária na data era:',
      alternativas: [
        { letra: 'A', texto: '0,33.' },
        { letra: 'B', texto: '0,40.' },
        { letra: 'C', texto: '0,60.' },
        { letra: 'D', texto: '0,67.' },
      ],
      gabarito: 'B',
      explicacao:
        'Ativo Total = Passivo (R$ 400.000) + PL (R$ 600.000) = R$ 1.000.000. Endividamento Geral = Passivo Exigível ÷ Ativo Total = 400.000 ÷ 1.000.000 = 0,40 (40%).',
    },
    {
      id: 'cfc241rs-q41',
      numero: 41,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'custos-oportunidade-perdido',
      enunciado:
        'Em janeiro de 2024, Camila estava planejando viajar a Paris, em junho. Em janeiro, Camila pagou antecipadamente os passeios e a hospedagem, que custaram R$ 2.000 e R$ 4.000, respectivamente. Os valores não eram reembolsáveis. Em maio de 2024, Camila tentou comprar a sua passagem, que estava custando R$ 20.000. O valor era muito mais caro do que o esperado por ela. Deste modo, Camila desistiu de viajar. Assinale a opção que indica o valor classificado como "custo perdido", na situação.',
      alternativas: [
        { letra: 'A', texto: 'Zero.' },
        { letra: 'B', texto: 'R$ 6.000.' },
        { letra: 'C', texto: 'R$ 20.000.' },
        { letra: 'D', texto: 'R$ 26.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'Custo perdido (sunk cost) é o gasto já incorrido no passado e irrecuperável: os passeios (R$ 2.000) + a hospedagem (R$ 4.000) não reembolsáveis, totalizando R$ 6.000. A passagem de R$ 20.000 não chegou a ser comprada.',
    },
    {
      id: 'cfc241rs-q42',
      numero: 42,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Um supermercado apresenta os seguintes prazos médios:\n• de estocagem: 4 dias.\n• de recebimento de clientes: 20 dias.\n• de pagamento a fornecedores: 30 dias.\nO ciclo financeiro do supermercado é favorável em',
      alternativas: [
        { letra: 'A', texto: '6 dias.' },
        { letra: 'B', texto: '10 dias.' },
        { letra: 'C', texto: '14 dias.' },
        { letra: 'D', texto: '24 dias.' },
      ],
      gabarito: 'A',
      explicacao:
        'Ciclo Operacional = PME (4) + PMR (20) = 24 dias. Ciclo Financeiro = Ciclo Operacional (24) − PMP (30) = −6 dias. O sinal negativo indica sobra de caixa: o supermercado recebe 6 dias antes de pagar os fornecedores (favorável em 6 dias).',
    },
    {
      id: 'cfc241rs-q43',
      numero: 43,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Um ente público realizou o reconhecimento, a título de doação, de três imóveis para funcionamento de cinco unidades de saúde pública. Após enquadrar o reconhecimento da transação como uma "Receita sem Contraprestação", a contabilidade procedeu à verificação dos benefícios econômicos futuros e à mensuração do valor justo dos imóveis. De acordo com a NBC TSP 01 – Receita sem Contraprestação e com o MCASP, a contrapartida, no patrimônio público, do reconhecimento dos imóveis no ativo deverá ser classificada como',
      alternativas: [
        { letra: 'A', texto: 'variação patrimonial aumentativa (VPA).' },
        { letra: 'B', texto: 'variação patrimonial diminutiva (VPD).' },
        { letra: 'C', texto: 'receita de doação.' },
        { letra: 'D', texto: 'receita de capital.' },
      ],
      gabarito: 'A',
      explicacao:
        'Na Contabilidade Aplicada ao Setor Público (enfoque patrimonial — NBC TSP 01 e MCASP), o recebimento de bens por doação (sem obrigação/condição de devolução) eleva o ativo em contrapartida a uma Variação Patrimonial Aumentativa (VPA).',
    },
    {
      id: 'cfc241rs-q44',
      numero: 44,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Após um incêndio que comprometeu permanentemente três andares do imóvel em que funciona a sede administrativa, um ente público observou que a perda dos benefícios econômicos futuros ou potencial de serviços do ativo superava o reconhecimento sistemático da depreciação lançada mensalmente. Em cumprimento ao MCASP e às NBC TSP, o procedimento contábil para representação do fenômeno nas atuais condições ocorrerá por meio de',
      alternativas: [
        { letra: 'A', texto: 'depreciação.' },
        { letra: 'B', texto: 'amortização.' },
        { letra: 'C', texto: 'exaustão.' },
        { letra: 'D', texto: 'redução ao valor recuperável.' },
      ],
      gabarito: 'D',
      explicacao:
        'Dano físico permanente (como incêndio) que reduz o potencial de serviços ou benefícios econômicos futuros de um ativo além do desgaste normal exige o procedimento de Redução ao Valor Recuperável (impairment — NBC TSP 09/10 e MCASP).',
    },
    {
      id: 'cfc241rs-q45',
      numero: 45,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'No mês de março de 2024, um grupo de mães acionou uma creche do setor público na Justiça pedindo R$ 100.000 de indenização. Os advogados estimaram que a saída de recursos era provável, lembrando que em 2023 a creche pagou R$ 80.000 em causa semelhante, mas estimaram que desta vez o desembolso necessário seria de R$ 90.000. Assinale a opção que indica a provisão para contingências da creche, relacionada à causa.',
      alternativas: [
        { letra: 'A', texto: 'Zero.' },
        { letra: 'B', texto: 'R$ 80.000.' },
        { letra: 'C', texto: 'R$ 90.000.' },
        { letra: 'D', texto: 'R$ 100.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC TSP 03, a provisão deve ser mensurada pela melhor estimativa do desembolso exigido para liquidar a obrigação presente na data do balanço — no caso, R$ 90.000, conforme avaliação atual dos advogados.',
    },
    {
      id: 'cfc241rs-q46',
      numero: 46,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'governanca-compliance',
      enunciado:
        'Em relação à estrutura de compliance de uma empresa, avalie se as seguintes afirmativas estão corretas.\nI. Visa à redução de riscos.\nII. Sua adoção melhora a transparência do negócio.\nIII. Preserva os controles éticos e de sustentabilidade corporativa.\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I e II, somente.' },
        { letra: 'B', texto: 'I e III, somente.' },
        { letra: 'C', texto: 'II e III, somente.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'D',
      explicacao:
        'Todas as três afirmativas expressam pilares essenciais de um programa de compliance corporativo: redução de riscos legais e reputacionais, maior transparência e preservação de padrões éticos e de sustentabilidade.',
    },
    {
      id: 'cfc241rs-q47',
      numero: 47,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Com relação à auditoria de demonstrações contábeis, avalie se as afirmativas a seguir são verdadeiras (V) ou falsas (F).\n( ) O objetivo da auditoria é aumentar o grau de confiança nas demonstrações contábeis por parte dos usuários.\n( ) O objetivo da auditoria é alcançado mediante a expressão de uma opinião pelo auditor sobre se as demonstrações contábeis foram elaboradas, em todos os aspectos relevantes, em conformidade com uma estrutura de relatório financeiro aplicável.\n( ) As demonstrações contábeis sujeitas à auditoria são as da entidade, elaboradas pela sua administração, com supervisão geral dos responsáveis pela governança.\nAs afirmativas são, respectivamente,',
      alternativas: [
        { letra: 'A', texto: 'V – V – V.' },
        { letra: 'B', texto: 'V – F – V.' },
        { letra: 'C', texto: 'F – V – V.' },
        { letra: 'D', texto: 'V – V – F.' },
      ],
      gabarito: 'A',
      explicacao:
        'Todas as três afirmativas reproduzem literalmente os itens 3 e 4 da NBC TA 200 (R1) — Objetivos Gerais do Auditor Independente. Sequência: V – V – V.',
    },
    {
      id: 'cfc241rs-q48',
      numero: 48,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-opinioes-enfase',
      enunciado:
        'Ao realizar a auditoria independente de uma sociedade empresária, o auditor verificou que não seria possível a obtenção de evidência apropriada e suficiente de auditoria para fundamentar a sua opinião. No entanto, concluiu que os possíveis efeitos de distorções não detectadas sobre as demonstrações contábeis poderiam ser relevantes, mas não generalizados. Nesse caso, o auditor deve expressar uma opinião',
      alternativas: [
        { letra: 'A', texto: 'adversa.' },
        { letra: 'B', texto: 'sem ressalva.' },
        { letra: 'C', texto: 'com ressalva.' },
        { letra: 'D', texto: 'com abstenção.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pela NBC TA 705, quando há impossibilidade de obter evidência apropriada e suficiente e os possíveis efeitos forem relevantes, mas NÃO generalizados, o auditor emite Opinião COM RESSALVA (seria abstenção apenas se fossem relevantes E generalizados).',
    },
    {
      id: 'cfc241rs-q49',
      numero: 49,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'De acordo com a NBC TP 01 (R1) e NBC PP 01 (R1), avalie as afirmativas a seguir.\nI. Quando se tratar de laudo pericial contábil assinado por peritos em conjunto, há responsabilidade solidária sobre o referido documento.\nII. A legislação penal determina responsabilidades e penalidades para o profissional que exerce a função de perito, as quais consistem em multa, indenização e inabilitação.\nIII. A perícia judicial é exercida sob a tutela do Poder Judiciário, ao passo que a perícia extrajudicial é exercida sob a tutela do Poder Executivo ou do Poder Legislativo.\nIV. O planejamento deve ser revisado e atualizado sempre que fatos novos surjam no decorrer da perícia.\nEstão corretas apenas as afirmativas',
      alternativas: [
        { letra: 'A', texto: 'II e III.' },
        { letra: 'B', texto: 'I e IV.' },
        { letra: 'C', texto: 'I, III e IV.' },
        { letra: 'D', texto: 'II, III e IV.' },
      ],
      gabarito: 'B',
      explicacao:
        'I e IV estão corretas conforme a NBC TP 01 e NBC PP 01. II está incorreta porque multa, indenização e inabilitação são sanções da legislação CIVIL (CPC), não penal (reclusão/detenção). III está incorreta porque a perícia extrajudicial é realizada fora do Judiciário (no âmbito privado/arbitral/administrativo), não sob tutela exclusiva do Executivo ou Legislativo.',
    },
    {
      id: 'cfc241rs-q50',
      numero: 50,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'Em relação à perícia contábil, avalie as afirmativas a seguir.\nI. O laudo pericial contábil e o parecer pericial contábil devem ser elaborados somente por contador ou pessoa jurídica, se a lei assim permitir, que estejam devidamente registrados e habilitados.\nII. O perito deve comprovar sua habilitação por intermédio de Certidão de Regularidade Profissional emitida pelos Conselhos Regionais de Contabilidade ou do Cadastro Nacional de Peritos Contábeis do CFC.\nIII. A aprovação no Exame de Qualificação Técnica (EQT) para perito contábil assegura ao contador o registro no Cadastro Nacional de Peritos Contábeis (CNPC) do CFC. Este exame tem por objetivo aferir o nível de conhecimento e a competência técnico-profissional necessários ao contador que pretende atuar na atividade de perícia contábil.\nEstá correto o que se afirma em',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'I e III, apenas.' },
        { letra: 'C', texto: 'II e III, apenas.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'D',
      explicacao:
        'Todas as três afirmativas (I, II e III) estão em plena conformidade com a NBC TP 01 (R1) e a NBC PP 01 (R1) sobre habilitação, prerrogativa profissional, Certidão de Regularidade e ingresso no CNPC mediante aprovação no EQT.',
    },
  ],
};
