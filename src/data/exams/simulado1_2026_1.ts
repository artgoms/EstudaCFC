import { Exam } from '../../types/study';

/**
 * Simulado 1 — Exame de Suficiência CFC 2026.1 (Contabilidade Facilitada · Padrão FGV).
 * 50 questões objetivas (A–D) extraídas integralmente do caderno oficial do simulado,
 * com gabarito oficial verificado (Prova-comentada-Simulado-1-2026.1 - Final, pág. 63)
 * e comentários técnicos auditados (incluindo correção dos comentários da Q1 e da Q16).
 */
export const EXAM_SIMULADO_1_CFC_2026_1: Exam = {
  id: 'simulado-1-cfc-2026-1',
  titulo: 'Simulado 1 — CFC 2026.1 (Padrão FGV)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2026,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado completo no padrão FGV (50 questões objetivas A–D), abrangendo Língua Portuguesa, Matemática Financeira e Probabilidade, Direito Administrativo/Trabalhista/Tributário, Ética (NBC PG 01), Estrutura Conceitual (CPC 00), Contabilidade Geral e NBCs (CPC 01, 03, 04, 05, 09, 16, 25, 27, 28, DMPL e Consolidação), Custos e CVL, Contabilidade Pública (MCASP, PCASP, Lei nº 4.320/1964 e Balanço Financeiro) e Auditoria (NBC TA Estrutura Conceitual, 300, 500, 530 e Fraude/Erro).',
  pdfProvaUrl: '/assets/aistudio/CADERNO_SIMULADO_1_2026.1_758762f9.pdf',
  pdfGabaritoUrl: '/assets/aistudio/Gabarito_Simulado_1_2026.1_25f96c63.pdf',
  pdfComentadaUrl: '/assets/aistudio/Prova-comentada-Simulado-1-2026.1_-_Final_67fb12e6.pdf',
  questoes: [
    {
      id: 'sim1-261-q1',
      numero: 1,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Em todas as frases abaixo, estão sublinhados (destacados entre colchetes) um substantivo e um adjetivo.\n\nA opção em que o adjetivo NÃO corresponde semanticamente ao substantivo é:',
      alternativas: [
        {
          letra: 'A',
          texto: 'As [crianças] algumas vezes mudam de reações diante das mesmas coisas e essa mudança [infantil] é frequente.',
        },
        {
          letra: 'B',
          texto: 'Os esgotos [urbanos] são muito importantes para a limpeza das [cidades].',
        },
        {
          letra: 'C',
          texto: 'Periódicos exames [cardíacos] deixam o [coração] em paz.',
        },
        {
          letra: 'D',
          texto: 'Após a leitura de várias [linhas], o aluno decidiu abandonar essa leitura [literal] e ler mais rapidamente.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Nas alternativas A, B e C há perfeita correspondência semântica entre substantivo e adjetivo erudito/relacional: crianças ↔ infantil, cidades ↔ urbanos e coração ↔ cardíacos. Na alternativa D, porém, “literal” corresponde semanticamente ao substantivo “letra” (ao pé da letra), enquanto o adjetivo correspondente a “linha” é “linear”. Portanto, gabarito D.',
    },
    {
      id: 'sim1-261-q2',
      numero: 2,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'A frase que mostra um termo sublinhado (destacado entre colchetes) que só pode ser identificado graças ao conhecimento de mundo do leitor, já que não foi mencionado antes, é:',
      alternativas: [
        {
          letra: 'A',
          texto: 'O telefone tocou no escritório e [o toque] foi escutado por todos os presentes.',
        },
        {
          letra: 'B',
          texto: 'A igreja estava cheia, pois era dia de casamento de gente importante; o sacerdote estava com [a batina] nova.',
        },
        {
          letra: 'C',
          texto: 'A mulher estava grávida de seis meses e durante toda [a gravidez] pediu que lhe comprassem doces variados.',
        },
        {
          letra: 'D',
          texto: 'O carro era novo e o proprietário exigia que os passageiros limpassem os pés antes de entrarem [no veículo].',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Em A (“tocou” → “o toque”) e C (“grávida” → “a gravidez”), o termo destacado retoma diretamente vocábulo da mesma família morfológica já expresso no texto; em D (“carro” → “no veículo”), há retomada por hiperônimo. Apenas em B ocorre anáfora associativa baseada no conhecimento de mundo: “a batina” não foi mencionada antes, sendo identificada porque sabemos que se trata da veste típica de um sacerdote. Gabarito B.',
    },
    {
      id: 'sim1-261-q3',
      numero: 3,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Um investidor aplicou R$ 10.000,00 em dois investimentos: uma aplicação em regime de juros simples com taxa de 10% ao ano e uma aplicação em regime de juros compostos com taxa de 10% ao ano. Ambas as aplicações têm o prazo de DOIS anos.\n\nConsiderando os valores finais de cada investimento, a diferença entre os montantes das duas aplicações ao final desse período é igual a',
      alternativas: [
        { letra: 'A', texto: 'R$ 100,00.' },
        { letra: 'B', texto: 'R$ 200,00.' },
        { letra: 'C', texto: 'R$ 300,00.' },
        { letra: 'D', texto: 'R$ 400,00.' },
      ],
      gabarito: 'A',
      explicacao:
        'Juros simples: M₁ = 10.000 × (1 + 0,10 × 2) = 10.000 × 1,20 = R$ 12.000,00.\nJuros compostos: M₂ = 10.000 × (1 + 0,10)² = 10.000 × 1,21 = R$ 12.100,00.\nDiferença entre os montantes: R$ 12.100,00 − R$ 12.000,00 = R$ 100,00 (juros sobre os R$ 1.000,00 de juros do 1º ano). Gabarito A.',
    },
    {
      id: 'sim1-261-q4',
      numero: 4,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Cinco bolinhas iguais estão em uma caixa e cada uma delas contém uma letra diferente da sigla EXAME.\nRetirando ao acaso duas bolinhas da caixa em sequência e sem reposição, a probabilidade de que uma bolinha contenha uma vogal e a outra uma consoante é',
      alternativas: [
        { letra: 'A', texto: '1/2.' },
        { letra: 'B', texto: '3/4.' },
        { letra: 'C', texto: '2/5.' },
        { letra: 'D', texto: '3/5.' },
      ],
      gabarito: 'D',
      explicacao:
        'As 5 letras de EXAME dividem-se em 3 vogais (E, A, E) e 2 consoantes (X, M).\nHá duas sequências favoráveis sem reposição:\n• 1ª vogal e 2ª consoante: (3/5) × (2/4) = 6/20.\n• 1ª consoante e 2ª vogal: (2/5) × (3/4) = 6/20.\nSomando: 6/20 + 6/20 = 12/20 = 3/5 (ou 60%). Gabarito D.',
    },
    {
      id: 'sim1-261-q5',
      numero: 5,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'A entidade dotada de personalidade jurídica de direito privado, com criação autorizada por lei e com patrimônio próprio, cujo capital social é integralmente detido pela União, pelos Estados, pelo Distrito Federal ou pelos Municípios é denominada:',
      alternativas: [
        { letra: 'A', texto: 'sociedade de economia mista.' },
        { letra: 'B', texto: 'empresa pública.' },
        { letra: 'C', texto: 'sociedade anônima.' },
        { letra: 'D', texto: 'organização da sociedade civil de interesse público.' },
      ],
      gabarito: 'B',
      explicacao:
        'Nos termos do art. 3º da Lei nº 13.303/2016 (e art. 5º, II, do Decreto-Lei nº 200/1967), empresa pública é a entidade dotada de personalidade jurídica de direito privado, com criação autorizada por lei e patrimônio próprio, cujo capital social é integralmente detido pelo poder público (União, Estados, DF ou Municípios). Na sociedade de economia mista (A), há capital público e privado (com controle acionário estatal). Gabarito B.',
    },
    {
      id: 'sim1-261-q6',
      numero: 6,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Dos direitos listados a seguir, assinale aquele que foi extinto pela Lei n.° 13.467/2017, conhecida como Reforma Trabalhista.',
      alternativas: [
        { letra: 'A', texto: 'Horas de sobreaviso.' },
        { letra: 'B', texto: 'Adicional de transferência.' },
        { letra: 'C', texto: 'Horas in itinere.' },
        { letra: 'D', texto: 'Salário-família.' },
      ],
      gabarito: 'C',
      explicacao:
        'A Lei nº 13.467/2017 (Reforma Trabalhista) alterou o § 2º do art. 58 da CLT e extinguiu as horas in itinere, dispondo que o tempo despendido pelo empregado no deslocamento até o local de trabalho e no retorno, por qualquer meio de transporte, não é computado na jornada de trabalho. Sobreaviso, adicional de transferência e salário-família permaneceram vigentes. Gabarito C.',
    },
    {
      id: 'sim1-261-q7',
      numero: 7,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'As espécies tributárias representam os diferentes instrumentos fiscais que o Estado utiliza para arrecadar recursos e financiar suas atividades.\n\nA espécie tributária cuja obrigação tem por fato gerador uma situação independente de qualquer atividade estatal específica relativa ao contribuinte é o(a).',
      alternativas: [
        { letra: 'A', texto: 'imposto.' },
        { letra: 'B', texto: 'taxa.' },
        { letra: 'C', texto: 'contribuição de melhoria.' },
        { letra: 'D', texto: 'empréstimo compulsório.' },
      ],
      gabarito: 'A',
      explicacao:
        'Transcrição literal do art. 16 do Código Tributário Nacional (CTN): “Imposto é o tributo cuja obrigação tem por fato gerador uma situação independente de qualquer atividade estatal específica, relativa ao contribuinte.” Trata-se de tributo não vinculado (ao contrário da taxa e da contribuição de melhoria). Gabarito A.',
    },
    {
      id: 'sim1-261-q8',
      numero: 8,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Uma entidade oferece um encargo profissional a um contador.\n\nO profissional antes responsável pelo encargo desistiu do mesmo para preservar os interesses da classe. Foi verificado que as condições que ditaram o procedimento permanecem.\n\nDe acordo com a NBC PG 01 – Código de Ética Profissional do Contador, o contador que recebeu a proposta deve.',
      alternativas: [
        { letra: 'A', texto: 'abster-se da aceitação.' },
        { letra: 'B', texto: 'denunciar a entidade aos órgãos reguladores.' },
        { letra: 'C', texto: 'aceitar, sem comunicar o profissional que antes ocupava o cargo.' },
        { letra: 'D', texto: 'aceitar, após informar por escrito ao profissional que antes ocupava o cargo.' },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC PG 01 (item 4, alínea “s”), é dever do contador abster-se da aceitação de encargo profissional em substituição a colega que dele tenha desistido para preservar a dignidade ou os interesses da profissão ou da classe, desde que permaneçam as mesmas condições que ditaram o referido procedimento. Gabarito A.',
    },
    {
      id: 'sim1-261-q9',
      numero: 9,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'De acordo com a NBC PG 01 – Código de Ética Profissional do Contador, entre os deveres do contador está guardar sigilo sobre o que souber em razão do exercício profissional, inclusive no âmbito do serviço público, ressalvados os casos previstos em lei ou quando:',
      alternativas: [
        { letra: 'A', texto: 'representar vantagem monetária.' },
        { letra: 'B', texto: 'for solicitado por autoridades competentes.' },
        { letra: 'C', texto: 'não houver cláusula específica em contrato.' },
        { letra: 'D', texto: 'julgar que não irá prejudicar as partes envolvidas.' },
      ],
      gabarito: 'B',
      explicacao:
        'Segundo o item 4, alínea “c”, da NBC PG 01, é dever do contador guardar sigilo sobre o que souber em razão do exercício profissional, inclusive no âmbito do serviço público, ressalvados os casos previstos em lei ou quando solicitado por autoridades competentes, entre estas os Conselhos Federal e Regionais de Contabilidade. Gabarito B.',
    },
    {
      id: 'sim1-261-q10',
      numero: 10,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'De acordo com a característica qualitativa da relevância, as informações financeiras e não financeiras são relevantes caso sejam capazes de influenciar significativamente o cumprimento dos objetivos da elaboração e da divulgação da informação contábil.\n\nPara que a informação exerça essa influência, deve',
      alternativas: [
        { letra: 'A', texto: 'ser inédita aos usuários.' },
        { letra: 'B', texto: 'ser apresentada de maneira clara e sucinta.' },
        { letra: 'C', texto: 'ter valor confirmatório, preditivo ou ambos.' },
        { letra: 'D', texto: 'estar disponível no momento em que acontece.' },
      ],
      gabarito: 'C',
      explicacao:
        'De acordo com a Estrutura Conceitual (NBC TG Estrutura Conceitual / CPC 00, item 2.7, e NBC TSP Estrutura Conceitual), a informação é capaz de fazer diferença nas decisões (ser relevante) quando possui valor preditivo, valor confirmatório ou ambos. Clareza/concisão refere-se à compreensibilidade (B) e disponibilidade a tempo refere-se à tempestividade (D). Gabarito C.',
    },
    {
      id: 'sim1-261-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Segundo a NBC TG Estrutura Conceitual- Estrutura Conceitual para Relatório Financeiro, as receitas e as despesas são os elementos das demonstrações contábeis de uma entidade que se referem a(o)',
      alternativas: [
        { letra: 'A', texto: 'Posição financeira.' },
        { letra: 'B', texto: 'Posição econômica.' },
        { letra: 'C', texto: 'Desempenho financeiro.' },
        { letra: 'D', texto: 'Desempenho econômico.' },
      ],
      gabarito: 'C',
      explicacao:
        'No Capítulo 4 da NBC TG Estrutura Conceitual (CPC 00 R2, item 4.1), os elementos diretamente relacionados à posição financeira são ativos, passivos e patrimônio líquido; já as receitas e despesas são os elementos vinculados ao desempenho financeiro da entidade. Gabarito C.',
    },
    {
      id: 'sim1-261-q12',
      numero: 12,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'De acordo com o Pronunciamento Técnico CPC 00 – Estrutura Conceitual para Relatório Financeiro, assinale a opção que apresenta uma restrição generalizada sobre as informações que podem ser fornecidas em relatório financeiro.',
      alternativas: [
        { letra: 'A', texto: 'O tempo.' },
        { letra: 'B', texto: 'O custo.' },
        { letra: 'C', texto: 'Os recursos limitados.' },
        { letra: 'D', texto: 'A quantidade de normas.' },
      ],
      gabarito: 'B',
      explicacao:
        'O item 2.39 do CPC 00 (R2) estabelece expressamente que o custo é uma restrição generalizada sobre as informações que podem ser fornecidas pelo relatório financeiro, devendo ser justificado pelos benefícios de apresentar tais informações. Gabarito B.',
    },
    {
      id: 'sim1-261-q13',
      numero: 13,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'De acordo com o Pronunciamento Técnico CPC 00 (R2) Estrutura Conceitual para Relatório Financeiro, os investidores, credores por empréstimos e outros credores, existentes e potenciais, são os principais usuários aos quais se destinam relatórios financeiros para fins gerais.\n\nIsso acontece porque muitos deles',
      alternativas: [
        { letra: 'A', texto: 'recebem a maior parte do resultado gerado pela entidade que reporta.' },
        { letra: 'B', texto: 'representam os principais financiadores das entidades que reportam.' },
        { letra: 'C', texto: 'assumem os maiores riscos operacionais ao se relacionarem com a entidade que reporta.' },
        { letra: 'D', texto: 'não podem exigir que as entidades que reportam forneçam informações diretamente a eles.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o item 1.5 do CPC 00 (R2), muitos investidores, credores por empréstimos e outros credores, existentes e potenciais, não podem exigir que as entidades que reportam forneçam informações diretamente a eles, devendo se basear nos relatórios financeiros para fins gerais para obter grande parte das informações de que necessitam. Gabarito D.',
    },
    {
      id: 'sim1-261-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Uma sociedade empresária adquiriu um pacote de viagens para Fernando de Noronha para premiar os empregados que apresentaram os melhores resultados em 2024. O pacote foi adquirido de uma companhia de turismo especializada e utilizado em maio de 2025. No entanto, os empregados reclamaram que o tempo foi chuvoso durante todo o período da viagem.\n\nDeste modo, a sociedade empresária entrou na Justiça contra a companhia de turismo pedindo ressarcimento de seus gastos, já que não foram informados sobre a possibilidade de chuvas na época reservada.\n\nOs advogados da companhia de turismo julgaram que a probabilidade de uma saída de recursos ocasionada pela situação é remota.\n\nNesse caso, a companhia de turismo deve',
      alternativas: [
        { letra: 'A', texto: 'reconhecer uma provisão, apenas.' },
        { letra: 'B', texto: 'reconhecer um passivo contingente, apenas.' },
        { letra: 'C', texto: 'reconhecer um passivo contingente e divulgar em notas explicativas.' },
        { letra: 'D', texto: 'não realizar reconhecimento e nem divulgação relacionados ao fato.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pela matriz da NBC TG 25 / CPC 25 (itens 28 e 86), quando a probabilidade de saída de recursos for: (i) provável → reconhece provisão e divulga; (ii) possível → não reconhece, mas divulga passivo contingente em notas explicativas; (iii) remota → não realiza reconhecimento nem divulgação. Como a probabilidade foi julgada remota, aplica-se a alternativa D.',
    },
    {
      id: 'sim1-261-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'As Cias Branco e Azul apresentavam os seguintes saldos em seus Balanços Patrimoniais, em 31/12/2025:\n\n• Cia Branco: Disponibilidades: R$40.000; Capital Social: R$40.000.\n• Cia Azul: Disponibilidades: R$10.000; Capital Social: R$10.000.\n\nEm janeiro de 2026, a Cia Branco adquiriu participação de 100% na Cia Azul por R$12.000, pagos à vista.\n\nAssinale a opção que indica o saldo da conta “Disponibilidades” no Balanço Patrimonial Consolidado, após a aquisição.',
      alternativas: [
        { letra: 'A', texto: 'R$28.000.' },
        { letra: 'B', texto: 'R$38.000.' },
        { letra: 'C', texto: 'R$50.000.' },
        { letra: 'D', texto: 'R$52.000.' },
      ],
      gabarito: 'B',
      explicacao:
        'A Cia Branco pagou R$ 12.000 aos antigos acionistas da Cia Azul (terceiros externos ao grupo), reduzindo suas disponibilidades de R$ 40.000 para R$ 28.000. As disponibilidades da Cia Azul permanecem em R$ 10.000. Na consolidação (CPC 36), somam-se os saldos de caixa das entidades controladora e controlada: R$ 28.000 + R$ 10.000 = R$ 38.000. Gabarito B.',
    },
    {
      id: 'sim1-261-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'ppi-cpc28',
      enunciado:
        'Em 01/01/2025, uma sociedade empresária adquiriu um terreno por R$ 400.000,00. Os impostos incidentes para a transferência da propriedade foram de R$ 8.000,00.\n\nNo momento da compra, a sociedade empresária não havia definido como usaria o terreno, classificando seu uso como indeterminado.\n\nAssinale a opção que indica, na data da compra, a apresentação do terreno no Balanço Patrimonial da sociedade empresária.',
      alternativas: [
        { letra: 'A', texto: 'Ativo imobilizado: R$ 400.000,00.' },
        { letra: 'B', texto: 'Ativo imobilizado: R$ 408.000,00.' },
        { letra: 'C', texto: 'Propriedade para investimento: R$ 408.000,00.' },
        { letra: 'D', texto: 'Ativo não circulante mantido para venda: R$ 408.000,00.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o CPC 28 / NBC TG 28 (item 8, alínea “b”), terrenos mantidos para uso futuro ainda indeterminado são classificados como Propriedade para Investimento (subgrupo Investimentos, no Ativo Não Circulante), pois presumem-se mantidos para valorização de capital. Pelo item 20 e 21 do CPC 28, a mensuração inicial ocorre pelo custo de aquisição somado aos custos de transação (como tributos não recuperáveis de transferência — ITBI/emolumentos): R$ 400.000,00 + R$ 8.000,00 = R$ 408.000,00. Gabarito C.',
    },
    {
      id: 'sim1-261-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Uma sociedade empresarial adquiriu um ativo, com elementos tangíveis e intangíveis, para ser utilizado em sua atividade fim.\n\nDe acordo com o Pronunciamento Técnico CPC 04 (R1)- Ativo Intangível, para determinar se o ativo deve ser tratado como ativo imobilizado ou como ativo intangível, a entidade deve avaliar o elemento que:',
      alternativas: [
        { letra: 'A', texto: 'apresenta maior vida útil.' },
        { letra: 'B', texto: 'apresenta maior valor monetário.' },
        { letra: 'C', texto: 'é mais significativo.' },
        { letra: 'D', texto: 'será utilizado de forma inicial na atuação da empresa.' },
      ],
      gabarito: 'C',
      explicacao:
        'Segundo o item 4 do CPC 04 (R1) / NBC TG 04, alguns ativos intangíveis podem estar contidos em elementos que possuem substância física (como um software em um equipamento). Para saber se o ativo deve ser tratado como imobilizado (CPC 27) ou intangível (CPC 04), a entidade utiliza julgamento para avaliar qual elemento é mais significativo. Gabarito C.',
    },
    {
      id: 'sim1-261-q18',
      numero: 18,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Acerca da NBC TG 25 (R1) – Provisões, Passivos Contingentes e Ativos Contingentes, julgue os itens abaixo e, em seguida, assinale a opção CORRETA.\n\nI. Presumindo-se que possa ser feita uma estimativa confiável, as provisões são reconhecidas como passivo porque são obrigações presentes, e é provável que uma saída de recursos que incorporam benefícios econômicos seja necessária para liquidar a obrigação.\n\nII. Passivos Contingentes não são reconhecidos como passivo porque são obrigações possíveis, visto que ainda há de ser confirmado se a entidade tem, ou não, uma obrigação presente que possa conduzir a uma saída de recursos que incorporam benefícios econômicos ou obrigações presentes que não satisfazem aos critérios de reconhecimento da NBC TG 25 (R1).\n\nIII. Os Ativos Contingentes são reconhecidos nas demonstrações contábeis, pois tratam-se de resultados que virão a ser realizados.\n\nEstão CORRETOS os itens',
      alternativas: [
        { letra: 'A', texto: 'I e II, apenas.' },
        { letra: 'B', texto: 'I e III, apenas.' },
        { letra: 'C', texto: 'I, II e III.' },
        { letra: 'D', texto: 'II e III, apenas.' },
      ],
      gabarito: 'A',
      explicacao:
        'Os itens I e II reproduzem exatamente o item 13 da NBC TG 25 (CPC 25). O item III está incorreto, pois ativos contingentes NÃO são reconhecidos nas demonstrações contábeis (item 31), para evitar o reconhecimento antecipado de receitas que podem nunca se realizar — apenas são divulgados em notas explicativas quando a entrada de benefícios for provável (se for praticamente certa, o ativo deixa de ser contingente). Gabarito A.',
    },
    {
      id: 'sim1-261-q19',
      numero: 19,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dva-estrutura',
      enunciado:
        'De acordo com a NBC TG 09– Demonstração do Valor Adicionado, o seguinte item deve ser contabilizado como Outras Receitas, em Valor Adicionado Recebido em Transferência:',
      alternativas: [
        { letra: 'A', texto: 'Receitas financeiras.' },
        { letra: 'B', texto: 'Dividendos relativos a investimentos avaliados ao custo.' },
        { letra: 'C', texto: 'Venda de ativo imobilizado com lucro.' },
        { letra: 'D', texto: 'Resultado de equivalência patrimonial.' },
      ],
      gabarito: 'B',
      explicacao:
        'Na estrutura da DVA (NBC TG 09 / CPC 09), o bloco “Valor Adicionado Recebido em Transferência” possui três linhas principais: Resultado de Equivalência Patrimonial (D), Receitas Financeiras (A) e Outras — onde se classificam dividendos relativos a investimentos avaliados ao custo, aluguéis, direitos de franquia etc. (B). Já a venda de ativo imobilizado com lucro (C) integra “Outras receitas” no bloco 1 (Receitas / Valor Adicionado Bruto). Gabarito B.',
    },
    {
      id: 'sim1-261-q20',
      numero: 20,
      subjectId: 'contabilidade-geral',
      topicId: 'top-dfc-dva',
      sectionId: 'dfc-metodos',
      enunciado:
        'Em 2024, um escritório de contabilidade efetuou uma reforma completa em seu escritório. Para isso, adquiriu novas mesas e cadeiras por R$ 50.000. O frete pago para a entrega foi de R$ 500. Além disso, pagou R$ 6.000 pela decoração do escritório, o que tornou o local de trabalho mais funcional e apto para ser utilizado por diversos exercícios.\n\nConsiderando que todas os gastos foram realizados à vista, assinale a opção que indica o caixa consumido pela atividade de investimento.',
      alternativas: [
        { letra: 'A', texto: 'R$ 6.000.' },
        { letra: 'B', texto: 'R$ 50.000.' },
        { letra: 'C', texto: 'R$ 56.500.' },
        { letra: 'D', texto: 'R$ 56.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pelo CPC 27 (imobilizado), integram o custo do ativo imobilizado o preço de compra de mesas e cadeiras (R$ 50.000), o frete diretamente atribuível à entrega (R$ 500) e os gastos com reforma/decoração que aumentam a funcionalidade e geram benefícios por diversos exercícios (R$ 6.000). Como tudo foi pago à vista, o fluxo de caixa consumido nas Atividades de Investimento (CPC 03) é R$ 50.000 + R$ 500 + R$ 6.000 = R$ 56.500. Gabarito C.',
    },
    {
      id: 'sim1-261-q21',
      numero: 21,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Uma empresa industrial trabalha com a produção de produtos de beleza. Em dezembro de 2024, a empresa foi acionada na justiça por seus empregados por conta de atraso no pagamento de benefícios. Eles pediam R$ 50.000 na justiça.\n\nOs advogados da fábrica julgaram que a perda era provável e estimavam que a causa seria julgada e finalizada em 2025. O valor deve ser reconhecido como',
      alternativas: [
        { letra: 'A', texto: 'Não deve haver reconhecimento.' },
        { letra: 'B', texto: 'um custo em 2025.' },
        { letra: 'C', texto: 'uma despesa em 2025.' },
        { letra: 'D', texto: 'uma despesa em 2024.' },
      ],
      gabarito: 'D',
      explicacao:
        'Em dezembro de 2024 já estão presentes os três requisitos da NBC TG 25 / CPC 25: obrigação presente resultante de evento passado, saída provável de recursos e estimativa confiável (R$ 50.000). Pelo Regime de Competência, a provisão trabalhista deve ser constituída imediatamente em 2024, debitando-se uma despesa na DRE de 2024 em contrapartida ao passivo (Provisão para Contingências Trabalhistas). Gabarito D.',
    },
    {
      id: 'sim1-261-q22',
      numero: 22,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'competencia-cpc47',
      enunciado:
        'Em dezembro de 2025, uma loja reconheceu receita de vendas de R$ 900.000. Do valor, 30% foi recebido à vista. O restante dos clientes comprou com cartão de crédito. O recebimento será feito em três parcelas de igual valor, em janeiro, fevereiro e março de 2026.\n\nDe acordo com o Regime de Competência, a loja reconheceu a seguinte receita relacionada às vendas',
      alternativas: [
        { letra: 'A', texto: 'zero em março.' },
        { letra: 'B', texto: 'R$ 210.000 em fevereiro.' },
        { letra: 'C', texto: 'R$ 270.000 em dezembro.' },
        { letra: 'D', texto: 'R$ 630.000 em janeiro.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo Regime de Competência (CPC 00 e CPC 47), a receita de vendas é reconhecida integralmente no período em que ocorre o fato gerador (transferência de controle dos bens ao cliente), ou seja, R$ 900.000 em dezembro de 2025 — independentemente do parcelamento no cartão de crédito. Assim, em janeiro, fevereiro e março de 2026 haverá apenas entrada financeira (baixa de contas a receber), sendo zero a receita de vendas reconhecida em março. Gabarito A.',
    },
    {
      id: 'sim1-261-q23',
      numero: 23,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'estoques-custo-vrl',
      enunciado:
        'Em 01/12/2024, uma loja adquiriu estoque para revenda por R$ 30.000, com pagamento previsto para quatorze meses. Caso a compra tivesse sido feita à vista, a loja teria pago R$ 28.000. A alíquota do ICMS incidente sobre a compra é de 18%. Qualquer montante relacionado ao ICMS será compensado no curto prazo.\n\nAssinale a opção que indica o valor contabilizado como estoque no momento da compra.',
      alternativas: [
        { letra: 'A', texto: 'R$22.600.' },
        { letra: 'B', texto: 'R$22.960.' },
        { letra: 'C', texto: 'R$24.600.' },
        { letra: 'D', texto: 'R$28.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo CPC 16 (item 18) e CPC 12 (AVP), estoques comprados a prazo com elemento de financiamento devem ser registrados pelo valor equivalente à vista (R$ 28.000), enquanto os juros embutidos (R$ 2.000) vão para Encargos Financeiros a Transcorrer (retificadora de Fornecedores). Contudo, o ICMS recuperável (tributo por dentro na nota fiscal) é calculado sobre o valor faturado da operação: 18% × R$ 30.000 = R$ 5.400. Logo, Estoque = R$ 28.000 − R$ 5.400 = R$ 22.600. Gabarito A.',
    },
    {
      id: 'sim1-261-q24',
      numero: 24,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma entidade deprecia os seus ativos imobilizados com base no método da linha reta.\n\nEm 01/01/2022, a entidade adquiriu de terceiros um veículo usado, fabricado em 2020, por R$ 40.000 para ser utilizado no deslocamento de seus empregados. Na data, a entidade esperava utilizar o veículo por cinco anos e vende-lo por R$ 10.000.\n\nEm 31/01/2024, a entidade vendeu o veículo por R$ 35.000.\n\nAssinale a opção que indica o resultado obtido com a venda.',
      alternativas: [
        { letra: 'A', texto: 'R$ 3.929,00.' },
        { letra: 'B', texto: 'R$ 7.500,00.' },
        { letra: 'C', texto: 'R$ 11.667,00.' },
        { letra: 'D', texto: 'R$ 13.929,00.' },
      ],
      gabarito: 'B',
      explicacao:
        'Valor depreciável = Custo (R$ 40.000) − Valor residual (R$ 10.000) = R$ 30.000.\nVida útil definida pela entidade (CPC 27) = 5 anos (60 meses) → Depreciação mensal = R$ 30.000 / 60 = R$ 500/mês (ou R$ 6.000/ano).\nPeríodo de uso de 01/01/2022 a 31/01/2024 = 2 anos e 1 mês = 25 meses.\nDepreciação acumulada = 25 × R$ 500 = R$ 12.500.\nValor contábil na venda = R$ 40.000 − R$ 12.500 = R$ 27.500.\nResultado com a venda = R$ 35.000 − R$ 27.500 = R$ 7.500,00 (ganho). Gabarito B.',
    },
    {
      id: 'sim1-261-q25',
      numero: 25,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Em 01/01/2025, uma sociedade empresária adquiriu um ativo intangível de vida útil definida por R$ 60.000, para utilizar em sua atividade fim. A sociedade empresária amortiza esse ativo com base no método da linha reta e estimou, na data, vida útil de 6 anos.\n\nEm 31/12/25, a despesa de amortização na Demonstração do Resultado anual da sociedade empresária era de R$ 8.000.\n\nConsiderando que não houve reconhecimento de perda de recuperabilidade e nem mudanças de estimativas, o valor residual do ativo intangível foi, inicialmente, estimado em',
      alternativas: [
        { letra: 'A', texto: 'zero.' },
        { letra: 'B', texto: 'R$ 2.000.' },
        { letra: 'C', texto: 'R$ 12.000.' },
        { letra: 'D', texto: 'R$ 10.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Na amortização linear (CPC 04): Amortização anual = (Custo − Valor Residual) / Vida útil.\nSubstituindo: 8.000 = (60.000 − VR) / 6 → 60.000 − VR = 48.000 → VR = R$ 12.000. Gabarito C.',
    },
    {
      id: 'sim1-261-q26',
      numero: 26,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'dre-dra-segmentos',
      enunciado:
        'Em 01/12/2025, uma sociedade empresária tinha R$ 80.000 em estoque. No mês de dezembro, todo o estoque foi vendido, à vista, por R$ 200.000. Além disso, a sociedade empresária reconheceu despesas administrativas de R$ 40.000 e comerciais de R$ 20.000.\n\nNa Demonstração do Resultado mensal da sociedade empresária, relativa ao mês de dezembro, o lucro bruto foi de',
      alternativas: [
        { letra: 'A', texto: 'R$ 60.000.' },
        { letra: 'B', texto: 'R$ 80.000.' },
        { letra: 'C', texto: 'R$ 100.000.' },
        { letra: 'D', texto: 'R$ 120.000.' },
      ],
      gabarito: 'D',
      explicacao:
        'Na DRE (Lei nº 6.404/1976, art. 187, e CPC 26), o Lucro Bruto corresponde à Receita Líquida de Vendas menos o Custo das Mercadorias Vendidas (CMV): R$ 200.000 − R$ 80.000 = R$ 120.000. As despesas administrativas (R$ 40.000) e comerciais (R$ 20.000) são deduzidas somente após o Lucro Bruto, para apurar o Resultado Operacional (R$ 60.000). Gabarito D.',
    },
    {
      id: 'sim1-261-q27',
      numero: 27,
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
        'Em 01/01/2025, o seguro cobre 24 meses (2025 e 2026) ao custo de R$ 1.500/mês. No pagamento antecipado, o lançamento é:\n• D – Seguros a Apropriar (Ativo Circulante – 12 meses de 2025): R$ 18.000\n• D – Seguros a Apropriar (Ativo Realizável a Longo Prazo – 12 meses de 2026): R$ 18.000\n• C – Caixa/Bancos (Ativo Circulante): R$ 36.000\nVariação líquida no BP: Ativo Circulante = +18.000 − 36.000 = −R$ 18.000; Ativo Realizável a Longo Prazo = +R$ 18.000 (fato permutativo, sem impacto no PL). Gabarito C.',
    },
    {
      id: 'sim1-261-q28',
      numero: 28,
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
        'Pelo Regime de Competência, a receita de vendas de R$ 10.000 foi reconhecida em novembro de 2024 (data da venda). O atraso ocorreu após 10/12/2024, gerando juros/encargos moratórios de R$ 1.000 incorridos em dezembro de 2024. Logo, no resultado de dezembro reconhece-se apenas a receita financeira de R$ 1.000. Gabarito A.',
    },
    {
      id: 'sim1-261-q29',
      numero: 29,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'Uma conta que é apresentada na Demonstração das Mutações do Patrimônio Líquido e que afeta o total do patrimônio líquido é o(a)',
      alternativas: [
        { letra: 'A', texto: 'aumento de capital social com a utilização de reservas.' },
        { letra: 'B', texto: 'reversão de reserva patrimonial para a conta de prejuízos acumulados.' },
        { letra: 'C', texto: 'reversão da reserva de lucros a realizar para a conta de dividendos a pagar.' },
        { letra: 'D', texto: 'transferência de valores de outros resultados abrangentes para o resultado do exercício.' },
      ],
      gabarito: 'C',
      explicacao:
        'Na DMPL, o aumento de capital com reservas (A), a absorção de prejuízos acumulados com reservas (B) e a reclassificação de ORA para o resultado do exercício (D) são meras permutações entre contas do próprio Patrimônio Líquido, mantendo seu total inalterado. Já a destinação da reserva de lucros a realizar para Dividendos a Pagar (Passivo Circulante) retira recursos do PL para o Passivo Exigível, reduzindo o total do Patrimônio Líquido. Gabarito C.',
    },
    {
      id: 'sim1-261-q30',
      numero: 30,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Uma sociedade empresária apresentava os seguintes saldos em seu Balanço Patrimonial:\n\n• Ativo Circulante: R$ 300.000;\n• Passivo Circulante: R$ 150.000;\n• Patrimônio Líquido: R$ 500.000.\n\nOs possíveis saldos para o Ativo não Circulante e o Passivo não Circulante são, respectivamente',
      alternativas: [
        { letra: 'A', texto: 'R$ 700.000 e R$ 350.000.' },
        { letra: 'B', texto: 'R$ 20.000 e R$ 30.000.' },
        { letra: 'C', texto: 'R$ 100.000 e R$ 750.000.' },
        { letra: 'D', texto: 'R$ 200.000 e R$ 50.000.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pela equação fundamental da contabilidade: Ativo Total = Passivo Total + PL.\nAC + ANC = PC + PNC + PL → 300.000 + ANC = 150.000 + PNC + 500.000 → ANC − PNC = 350.000.\nTestando as opções: apenas em A temos 700.000 − 350.000 = 350.000 (Ativo = R$ 1.000.000; Passivo + PL = R$ 1.000.000). Gabarito A.',
    },
    {
      id: 'sim1-261-q31',
      numero: 31,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Um analista deseja determinar o saldo das origens de recursos de uma entidade, que são atribuídos ao capital próprio. O analista deve determinar o saldo',
      alternativas: [
        { letra: 'A', texto: 'do ativo.' },
        { letra: 'B', texto: 'das receitas.' },
        { letra: 'C', texto: 'do passivo.' },
        { letra: 'D', texto: 'do patrimônio líquido.' },
      ],
      gabarito: 'D',
      explicacao:
        'Na estrutura patrimonial, o Ativo representa as aplicações de recursos; o Passivo Exigível representa as origens de recursos de terceiros (capital de terceiros); e o Patrimônio Líquido representa as origens de recursos atribuídas ao capital próprio (recursos dos sócios/acionistas e lucros retidos). Gabarito D.',
    },
    {
      id: 'sim1-261-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'De acordo com o CPC 05 (R1) – Divulgação sobre Partes Relacionadas, os relacionamentos entre a controladora e as suas controladas devem ser divulgados.',
      alternativas: [
        { letra: 'A', texto: 'nos exercícios em que não há transações entre elas, apenas.' },
        { letra: 'B', texto: 'independentemente de ter havido ou não transações entre elas.' },
        { letra: 'C', texto: 'quando há transações entre elas, em situações favoráveis a uma das partes, apenas.' },
        { letra: 'D', texto: 'quando há transações entre elas, com impacto na demonstração do resultado do exercício da controladora, apenas.' },
      ],
      gabarito: 'B',
      explicacao:
        'Conforme o item 13 do CPC 05 (R1) / NBC TG 05, os relacionamentos entre a controladora e suas controladas devem ser divulgados independentemente de ter havido ou não transações entre essas partes relacionadas, pois a própria relação de controle já pode influenciar a posição financeira e o resultado. Gabarito B.',
    },
    {
      id: 'sim1-261-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'A empresa Gama S.A., fabricante de equipamentos eletrônicos, realizou, em 2021, uma combinação de negócios adquirindo a empresa Beta Ltda. Na data da aquisição, foi reconhecido um ágio por expectativa de rentabilidade futura (goodwill) no montante de R$ 15 milhões.\n\nEm 2023, a empresa Alfa também capitalizou um ativo intangível no valor de R$ 8 milhões referente a uma marca que, pela natureza de seu uso, possui vida útil indefinida. Em 2024, uma ação judicial envolvendo ambas as empresas exige a análise pericial das demonstrações financeiras, especialmente sobre o cumprimento das normas relativas à redução ao valor recuperável desses ativos.\n\nComo perito contábil, o procedimento correto quanto à aplicação da NBC TG 01 (R4), considerando os ativos intangíveis e o goodwill apresentados, é',
      alternativas: [
        { letra: 'A', texto: 'testar o goodwill apenas quando houver indício de perda.' },
        { letra: 'B', texto: 'testar o ativo intangível anualmente apenas se houver sinais de perda.' },
        { letra: 'C', texto: 'testar o goodwill e o intangível anualmente, independentemente de indícios de perda.' },
        { letra: 'D', texto: 'testar o goodwill anualmente e o intangível somente se reconhecido há mais de um ano.' },
      ],
      gabarito: 'C',
      explicacao:
        'De acordo com o item 10 da NBC TG 01 (R4) / CPC 01, independentemente de existir qualquer indicação de redução ao valor recuperável, a entidade deve testar anualmente quanto à recuperabilidade: (a) ativo intangível com vida útil indefinida (ou ainda não disponível para uso) e (b) ágio pago por expectativa de rentabilidade futura (goodwill) adquirido em combinação de negócios. Gabarito C.',
    },
    {
      id: 'sim1-261-q34',
      numero: 34,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estoques-receitas-folha',
      sectionId: 'operacoes-financeiras-duplicatas-pecld',
      enunciado:
        'Em 2024, uma sociedade empresária reconheceu receita com prestação de serviços de R$ 1.000.000. Do valor, 30% foi recebido em 2024, 60% tem prazo de recebimento previsto para 2025, e 10% tem prazo de recebimento previsto para 2026.\n\nA sociedade empresária estima inadimplência de 4%.\n\nEm 2024, a sociedade empresária reconheceu como Despesa com Perdas Estimadas para Crédito de Liquidação Duvidosa, na Demonstração do Resultado, o seguinte montante:',
      alternativas: [
        { letra: 'A', texto: 'R$ 4.000.' },
        { letra: 'B', texto: 'R$ 24.000.' },
        { letra: 'C', texto: 'R$ 28.000.' },
        { letra: 'D', texto: 'R$ 36.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'A PECLD incide exclusivamente sobre os créditos ainda a receber no encerramento de 2024 (não sobre a parcela de 30% já recebida à vista).\nSaldo a receber = 60% (curto prazo: R$ 600.000) + 10% (longo prazo: R$ 100.000) = R$ 700.000.\nDespesa com PECLD = 4% × R$ 700.000 = R$ 28.000 (sendo R$ 24.000 no AC e R$ 4.000 no ARLP). Gabarito C.',
    },
    {
      id: 'sim1-261-q35',
      numero: 35,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma fábrica produz e vende material escolar. Em 2025, a fábrica manteve os custos fixos e o preço de venda. No entanto, o custo da matéria prima utilizada na fabricação teve um aumento de 20%.\n\nO aumento irá gerar o seguinte efeito na margem de contribuição e no ponto de equilíbrio contábil, respectivamente:',
      alternativas: [
        { letra: 'A', texto: 'aumento e aumento.' },
        { letra: 'B', texto: 'aumento e diminuição.' },
        { letra: 'C', texto: 'diminuição e aumento.' },
        { letra: 'D', texto: 'diminuição e diminuição.' },
      ],
      gabarito: 'C',
      explicacao:
        'A matéria-prima é um custo variável. Mantendo-se o Preço de Venda (PV) e os Custos Fixos (CF) constantes:\n• Margem de Contribuição unitária (MCu = PV − CVu − DVu): com maior CVu, a MCu DIMINUI.\n• Ponto de Equilíbrio Contábil (PEC = CF / MCu): com denominador menor, o PEC AUMENTA (precisa vender mais unidades para cobrir os mesmos custos fixos). Gabarito C.',
    },
    {
      id: 'sim1-261-q36',
      numero: 36,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-mc-fator-limitante',
      enunciado:
        'Uma fábrica produziu e vendeu, no primeiro trimestre de 2024, 6.000 mochilas. Do valor, 20% foram pagos a seus vendedores em abril de 2024, como comissão sobre as vendas. Além disso, o custo variável unitário da mochila foi de R$40 e a receita bruta reconhecida foi de R$540.000.\n\nO valor foi recebido à vista. Assinale a opção que indica a margem de contribuição unitária da mochila no período',
      alternativas: [
        { letra: 'A', texto: 'R$32.' },
        { letra: 'B', texto: 'R$48.' },
        { letra: 'C', texto: 'R$50.' },
        { letra: 'D', texto: 'R$90.' },
      ],
      gabarito: 'A',
      explicacao:
        'Preço de venda unitário = R$ 540.000 / 6.000 = R$ 90,00.\nComissão de vendas (despesa variável incorrida pelo regime de competência sobre as vendas do trimestre, mesmo paga em abril) = 20% × R$ 90,00 = R$ 18,00.\nCusto variável unitário = R$ 40,00.\nMargem de contribuição unitária = R$ 90,00 − R$ 40,00 − R$ 18,00 = R$ 32,00. Gabarito A.',
    },
    {
      id: 'sim1-261-q37',
      numero: 37,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'Um sistema de custeio caracteriza-se por incluir, como custo dos produtos, todos os custos e todas as despesas incorridas no período, sem distinção entre itens relacionados diretamente à fabricação e gastos operacionais.\n\nEmbora exista em alguns países, sua aplicação contabilmente é inviável no Brasil, pois conflita com o regime de competência e com a legislação tributária.\n\nCom base na descrição apresentada, classifique o sistema de custeio mencionado',
      alternativas: [
        { letra: 'A', texto: 'Por absorção.' },
        { letra: 'B', texto: 'RKW.' },
        { letra: 'C', texto: 'Direto.' },
        { letra: 'D', texto: 'ABC.' },
      ],
      gabarito: 'B',
      explicacao:
        'O método RKW (Reichskuratorium für Wirtschaftlichkeit), também chamado de Custeio Pleno ou Integral, aloca aos produtos todos os custos de produção (fixos e variáveis) e também todas as despesas (administrativas, comerciais e financeiras). No Brasil, apenas o Custeio por Absorção é aceito pela legislação fiscal e pelo CPC 16 para fins societários. Gabarito B.',
    },
    {
      id: 'sim1-261-q38',
      numero: 38,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Um escritório de contabilidade presta serviços a terceiros, em um imóvel próprio. O escritório tem 30 empregados trabalhando. Além disso, os sócios esperam reconhecer um lucro líquido mensal de R$40.000.\n\nPara determinar a receita mínima com a prestação de serviços necessária para que o escritório apresente pelo menos o lucro esperado é necessário calcular o ponto de equilíbrio.',
      alternativas: [
        { letra: 'A', texto: 'contábil.' },
        { letra: 'B', texto: 'econômico.' },
        { letra: 'C', texto: 'financeiro.' },
        { letra: 'D', texto: 'operacional.' },
      ],
      gabarito: 'B',
      explicacao:
        'O Ponto de Equilíbrio Econômico (PEE) incorpora ao numerador o lucro desejado pelos sócios ou o custo de oportunidade do capital próprio: PEE = (Custos e Despesas Fixos + Lucro Esperado) / MCu. O contábil (A) busca lucro zero; o financeiro (C) exclui gastos fixos não desembolsáveis como a depreciação. Gabarito B.',
    },
    {
      id: 'sim1-261-q39',
      numero: 39,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Uma loja de brincos só realiza vendas à vista. Além disso, todas as despesas são pagas no momento de seu reconhecimento.\n\nEm 2024, a loja reconheceu receita de R$ 400.000,00. No ano, 500 pares de brincos foram vendidos. Cada unidade de brinco tinha um custo variável de R$ 100,00. Além disso, a loja reconheceu as seguintes despesas em 2024:\n\n• Salários: R$ 180.000,00\n• Depreciação dos ativos imobilizados: R$ 30.000,00.\n• Aluguel do escritório: R$ 72.000,00.\n• Perda de recuperabilidade dos ativos imobilizados: R$ 15.000,00.\n• Constituição de provisão para contingências: R$ 28.000,00.\n\nAssinale a opção que indica o ponto de equilíbrio financeiro da loja no ano.',
      alternativas: [
        { letra: 'A', texto: '258 pares de brincos.' },
        { letra: 'B', texto: '360 pares de brincos.' },
        { letra: 'C', texto: '400 pares de brincos.' },
        { letra: 'D', texto: '420 pares de brincos.' },
      ],
      gabarito: 'D',
      explicacao:
        'Atenção à pegadinha clássica FGV “par vs. unidade”:\n• Preço de venda por par = R$ 400.000 / 500 pares = R$ 800,00/par.\n• Custo variável de cada unidade de brinco = R$ 100,00 → logo, cada PAR (2 unidades) custa R$ 200,00.\n• Margem de Contribuição por par = R$ 800,00 − R$ 200,00 = R$ 600,00/par.\n• Despesas fixas desembolsáveis (para o Ponto de Equilíbrio Financeiro, excluem-se depreciação R$ 30.000, impairment R$ 15.000 e provisão R$ 28.000): Salários (R$ 180.000) + Aluguel (R$ 72.000) = R$ 252.000.\n• PEF = R$ 252.000 / R$ 600,00 = 420 pares de brincos. Gabarito D.',
    },
    {
      id: 'sim1-261-q40',
      numero: 40,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Um estúdio oferece aulas de ginástica. O aluguel do estúdio é de R$5.000 ao mês. Além disso, os salários mensais dos funcionários da parte administrativa são de R$8.000. Já os professores recebem R$80 por hora de aula ministrada. O preço cobrado dos alunos pela hora de aula é de R$200.\n\nAssinale a opção que indica o número mínimo de horas de aula que o estúdio precisa oferecer para não apresentar prejuízo contábil',
      alternativas: [
        { letra: 'A', texto: '42.' },
        { letra: 'B', texto: '65.' },
        { letra: 'C', texto: '67.' },
        { letra: 'D', texto: '109.' },
      ],
      gabarito: 'D',
      explicacao:
        'Custos e despesas fixos mensais = R$ 5.000 (aluguel) + R$ 8.000 (salários administrativos) = R$ 13.000.\nMargem de contribuição por hora de aula = R$ 200 − R$ 80 = R$ 120/hora.\nPonto de Equilíbrio Contábil = R$ 13.000 / R$ 120 = 108,33 horas.\nComo 108 horas ainda geram prejuízo de R$ 40, o número inteiro mínimo de horas para não apresentar prejuízo contábil é 109 horas. Gabarito D.',
    },
    {
      id: 'sim1-261-q41',
      numero: 41,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'De acordo com o Manual de Contabilidade Aplicada ao Setor Público (MCASP), a origem da receita identifica a procedência no momento que as mesmas ingressam no patrimônio público.\n\nAssinale a opção que aponta uma origem das receitas correntes.',
      alternativas: [
        { letra: 'A', texto: 'Transferência de capital.' },
        { letra: 'B', texto: 'Operações de crédito.' },
        { letra: 'C', texto: 'Alienação de bens.' },
        { letra: 'D', texto: 'Contribuições.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o MCASP, as origens das Receitas Correntes (categoria econômica 1) são: Impostos, Taxas e Contribuições de Melhoria; Contribuições; Receita Patrimonial; Receita Agropecuária; Receita Industrial; Receita de Serviços; Transferências Correntes; e Outras Receitas Correntes. Já Transferências de Capital (A), Operações de Crédito (B) e Alienação de Bens (C) são origens de Receitas de Capital (categoria 2). Gabarito D.',
    },
    {
      id: 'sim1-261-q42',
      numero: 42,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'A realização da despesa pública envolve fases encadeadas, disciplinadas pela Lei nº 4.320/1964, que definem a forma como o gasto é registrado, verificado e autorizado para pagamento. Esse processo garante que o Estado somente efetue despesas após constituir obrigação válida, comprovar o direito do credor e autorizar o pagamento por autoridade competente.\n\nConsiderando os estágios da despesa previstos na legislação financeira, assinale a opção que descreve corretamente a fase de liquidação.',
      alternativas: [
        { letra: 'A', texto: 'Ato que autoriza o pagamento da despesa e determina sua quitação perante a tesouraria.' },
        { letra: 'B', texto: 'Verificação prévia sobre a necessidade de licitação como condição para iniciar a despesa.' },
        { letra: 'C', texto: 'Registro contábil que cria obrigação de pagamento, limitado ao crédito orçamentário disponível.' },
        { letra: 'D', texto: 'Verificação do direito adquirido pelo credor com base nos títulos e documentos comprobatórios da despesa.' },
      ],
      gabarito: 'D',
      explicacao:
        'Nos termos do art. 63 da Lei nº 4.320/1964, a liquidação da despesa consiste na verificação do direito adquirido pelo credor tendo por base os títulos e documentos comprobatórios do respectivo crédito. A letra A descreve o pagamento (art. 64) e a letra C descreve o empenho (art. 58). Gabarito D.',
    },
    {
      id: 'sim1-261-q43',
      numero: 43,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-estrutura-rcpg',
      enunciado:
        'As características qualitativas da informação incluída nos Relatórios Contábeis de Propósito Geral das Entidades do Setor Público (RCPGs) contribuem para que essa informação seja útil aos usuários. Uma dessas características diz respeito à necessidade de que a informação esteja disponível no momento adequado, de modo que possa ser utilizada efetivamente para fins de prestação de contas, accountability e tomada de decisão. Quando a informação chega tarde demais, sua utilidade é reduzida.\n\nConsiderando essa característica qualitativa, assinale a opção que a identifica corretamente',
      alternativas: [
        { letra: 'A', texto: 'Relevância.' },
        { letra: 'B', texto: 'Tempestividade.' },
        { letra: 'C', texto: 'Comparabilidade.' },
        { letra: 'D', texto: 'Verificabilidade.' },
      ],
      gabarito: 'B',
      explicacao:
        'De acordo com a NBC TSP Estrutura Conceitual (item 3.19), a tempestividade significa ter informação disponível para os usuários antes que ela perca a sua capacidade de ser útil para fins de prestação de contas e responsabilização (accountability) e tomada de decisão. Gabarito B.',
    },
    {
      id: 'sim1-261-q44',
      numero: 44,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Uma entidade do setor público presta serviços a terceiros de modo remunerado. Ao realizar o registro contábil de prestação de serviços em 2025, em seu plano de contas, a entidade realizou um lançamento na conta Clientes (classe 1) em contrapartida à conta Receita Realizada (classe 6), de R$ 400.000.\n\nCom relação às regras de integridade relativas ao Plano de Contas Aplicado ao Setor Público (PCASP), o fato foi considerado',
      alternativas: [
        { letra: 'A', texto: 'correto, uma vez que foi utilizado o método das partidas dobradas.' },
        { letra: 'B', texto: 'correto, uma vez que os valores lançados a débito e a crédito apresentados no balancete contábil não apresentam diferença.' },
        { letra: 'C', texto: 'incorreto, uma vez que a prestação de serviços deve ser reconhecida apenas quando há entrada de dinheiro em caixa.' },
        { letra: 'D', texto: 'incorreto, uma vez que os lançamentos devem debitar e creditar contas que apresentam a mesma natureza de informação.' },
      ],
      gabarito: 'D',
      explicacao:
        'Pelas regras de integridade do PCASP (MCASP), cada lançamento contábil deve debitar e creditar exclusivamente contas pertencentes à mesma natureza de informação: Patrimonial (classes 1, 2, 3 e 4), Orçamentária (classes 5 e 6) ou de Controle (classes 7 e 8). Misturar classe 1 (Patrimonial) com classe 6 (Orçamentária) no mesmo lançamento viola a regra básica do PCASP. Gabarito D.',
    },
    {
      id: 'sim1-261-q45',
      numero: 45,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'Ao elaborar o balanço financeiro da autarquia Alfa, o contador verificou as seguintes informações:\n\n• O orçamento da autarquia foi aprovado no montante de $ 150;\n• Foram arrecadados $ 30 em receitas tributárias e patrimoniais\n• As despesas empenhadas, liquidadas e inscritas em restos a pagar somaram $ 10;\n• A autarquia recebeu transferências voluntárias no montante de $15;\n• Foram adquiridos e pagos integralmente equipamentos de tecnologia da informação no valor de $ 90.\n\nConsiderando os fatos narrados, assinale a opção que apresenta o valor correto do resultado financeiro apurado pelo contador e registrado no Balanço Financeiro:',
      alternativas: [
        { letra: 'A', texto: 'Superavitário em $ 55.' },
        { letra: 'B', texto: 'Deficitário em $ 135.' },
        { letra: 'C', texto: 'Deficitário em $ 45.' },
        { letra: 'D', texto: 'Superavitário em $ 65.' },
      ],
      gabarito: 'C',
      explicacao:
        'No Balanço Financeiro (MCASP / Lei nº 4.320/1964), o orçamento aprovado ($ 150) não é ingresso nem dispêndio.\n• Ingressos = Receita Orçamentária Arrecadada ($ 30) + Transferências Financeiras Recebidas ($ 15) + Recebimentos Extraorçamentários [Inscrição em Restos a Pagar] ($ 10) = $ 55.\n• Dispêndios = Despesa Orçamentária Empenhada ($ 10 + $ 90) = $ 100.\n• Resultado Financeiro do Exercício = Ingressos ($ 55) − Dispêndios ($ 100) = −$ 45 (Deficitário em $ 45 — note que a inscrição de $ 10 em RP anula-se financeiramente entre ingresso extraorçamentário e despesa empenhada, restando +30 + 15 − 90 = −45). Gabarito C.',
    },
    {
      id: 'sim1-261-q46',
      numero: 46,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'De acordo com a NBC TA Estrutura Conceitual – Estrutura Conceitual para Trabalhos de Asseguração, as precondições para que o trabalho de asseguração seja relevante para aceitação e continuidade exigem que o trabalho apresente as características listadas a seguir, à exceção de uma. Assinale-a.',
      alternativas: [
        {
          letra: 'A',
          texto: 'O objeto é apropriado e a conclusão do auditor independente, na forma apropriada tanto para o trabalho de asseguração razoável quanto para o trabalho de asseguração limitada, será incluída no relatório.',
        },
        {
          letra: 'B',
          texto: 'As etapas de trabalho e os critérios aplicados na elaboração da informação do objeto são mantidos em sigilo em relação aos usuários previstos',
        },
        {
          letra: 'C',
          texto: 'Os critérios que o auditor independente espera que sejam aplicados na elaboração da informação do objeto são apropriados às circunstâncias do trabalho',
        },
        {
          letra: 'D',
          texto: 'O auditor independente espera ser capaz de obter a evidência necessária para fundamentar a sua conclusão.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Segundo o item 24 da NBC TA Estrutura Conceitual para Trabalhos de Asseguração, uma das precondições essenciais é justamente que os critérios aplicados na elaboração da informação do objeto sejam DISPONIBILIZADOS aos usuários previstos (e nunca mantidos em sigilo). As alternativas A, C e D refletem precondições válidas da norma. Gabarito B.',
    },
    {
      id: 'sim1-261-q47',
      numero: 47,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'De acordo com a NBC TA 300 (R1) – PLANEJAMENTO DA AUDITORIA DE DEMONSTRAÇÕES CONTÁBEIS, o sócio do trabalho e outros membros-chave da equipe de trabalho devem ser envolvidos no planejamento da auditoria, incluindo o planejamento e a participação na discussão entre os membros da equipe de trabalho.\n\nO envolvimento do sócio do trabalho e de outros membros-chave da equipe de trabalho no planejamento da auditoria',
      alternativas: [
        { letra: 'A', texto: 'confere prestígio a esta etapa da auditoria, valorizando o início do desenvolvimento do trabalho.' },
        { letra: 'B', texto: 'amplia a sua participação no processo de auditoria, reduzindo a responsabilidade do restante da equipe.' },
        { letra: 'C', texto: 'reduz o tempo de preparação e conclusão do planejamento, refletindo uma condução mais econômica.' },
        { letra: 'D', texto: 'incorpora a sua experiência e seus pontos de vista, otimizando a eficácia e a eficiência do processo de planejamento.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme o item A4 da NBC TA 300 (R1), o envolvimento do sócio do trabalho e de outros membros-chave da equipe no planejamento da auditoria aproveita sua experiência e seus pontos de vista, otimizando, assim, a eficácia e a eficiência do processo de planejamento. Gabarito D.',
    },
    {
      id: 'sim1-261-q48',
      numero: 48,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Evidência de auditoria compreende as informações utilizadas pelo auditor para chegar às conclusões em que se fundamentam a sua opinião. A evidência de auditoria inclui as informações contidas nos registros contábeis que suportam as demonstrações contábeis e informações obtidas de outras fontes.\n\nO auditor deve definir e executar procedimentos de auditoria que sejam apropriados às circunstâncias com o objetivo de obter evidência de auditoria que sejam.',
      alternativas: [
        { letra: 'A', texto: 'apropriadas e suficientes.' },
        { letra: 'B', texto: 'fidedignas e oportunas.' },
        { letra: 'C', texto: 'relevantes e confiáveis.' },
        { letra: 'D', texto: 'com volume e convenientes.' },
      ],
      gabarito: 'A',
      explicacao:
        'Segundo o item 6 da NBC TA 500 (R1) – Evidência de Auditoria, o auditor deve definir e executar procedimentos de auditoria apropriados às circunstâncias com o objetivo de obter evidência de auditoria apropriada (qualidade: relevância e confiabilidade) e suficiente (quantidade). Gabarito A.',
    },
    {
      id: 'sim1-261-q49',
      numero: 49,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'O objetivo do auditor, ao usar a amostragem em auditoria, de acordo com a NBC TA 530 – Amostragem em Auditoria, é.',
      alternativas: [
        { letra: 'A', texto: 'construir uma amostra tempestiva e que represente toda a população.' },
        { letra: 'B', texto: 'otimizar os recursos despendidos para gerar informação completa e livre de erros.' },
        { letra: 'C', texto: 'minimizar o tempo e os recursos necessários para que sejam apresentados resultados confiáveis.' },
        { letra: 'D', texto: 'proporcionar uma base razoável para o auditor concluir quanto à população da qual a amostra é selecionada.' },
      ],
      gabarito: 'D',
      explicacao:
        'Transcrição literal do item 4 da NBC TA 530 – Amostragem em Auditoria: “O objetivo do auditor, ao usar a amostragem em auditoria, é o de proporcionar uma base razoável para o auditor concluir quanto à população da qual a amostra é selecionada.” Gabarito D.',
    },
    {
      id: 'sim1-261-q50',
      numero: 50,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Na realização da auditoria interna de uma entidade, foi constatado que houve um ato de omissão de receitas na elaboração das demonstrações contábeis. Após o processo de auditoria, verificou-se que o ato foi intencional.\n\nDeste modo, houve um(a)',
      alternativas: [
        { letra: 'A', texto: 'erro.' },
        { letra: 'B', texto: 'lapso.' },
        { letra: 'C', texto: 'fraude.' },
        { letra: 'D', texto: 'equívoco.' },
      ],
      gabarito: 'C',
      explicacao:
        'Tanto na NBC TI 01 (Auditoria Interna) quanto na NBC TA 240, o fator distintivo entre fraude e erro é a intencionalidade: fraude é o ato intencional de omissão ou manipulação de transações/demonstrações contábeis para obter vantagem injusta ou ilegal; erro é o ato não intencional. Como a omissão de receitas foi intencional, caracteriza-se fraude. Gabarito C.',
    },
  ],
};
