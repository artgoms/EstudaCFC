import { Exam } from '../../types/study';

/**
 * Simulado 1 — Exame de Suficiência CFC 2024.2 (Contabilidade Facilitada · Padrão FGV).
 * 50 questões objetivas (A–D) extraídas integralmente do caderno oficial do simulado,
 * com gabarito conferido pelo Gabarito Oficial e explicações técnicas auditadas
 * (incluindo correção de cálculos e fundamentação normativa atualizada nas Q20, Q29 e Q30).
 */
export const EXAM_SIMULADO_1_CFC_2024_2: Exam = {
  id: 'simulado-1-cfc-2024-2',
  titulo: 'Simulado 1 — CFC 2024.2 (Padrão FGV)',
  banca: 'Contabilidade Facilitada · Padrão FGV',
  ano: 2024,
  tipo: 'simulado',
  duracaoMin: 240,
  notaCortePercentual: 50,
  descricao:
    'Simulado completo com 50 questões no padrão FGV (4 alternativas A–D), cobrindo Contabilidade Geral/NBCs, Custos, Gerencial, CASP, Matemática Financeira, Estatística, Direito, Ética, Auditoria, Perícia e Português, com comentários técnicos auditados.',
  pdfProvaUrl: '/assets/aistudio/Simulado_1_CFC_2024.2_9d0b8d9d.pdf',
  pdfGabaritoUrl: '/assets/aistudio/Gabarito_6ed7dcc8.pdf',
  pdfComentadaUrl: '/assets/aistudio/Prova-comentada_Simulado_1_CFC_2024.2_e207c076.pdf',
  questoes: [
    {
      id: 'sim1-q1',
      numero: 1,
      subjectId: 'contabilidade-geral',
      topicId: 'top-mep-consolidacao-goodwill',
      sectionId: 'consolidacao-lpa',
      enunciado:
        'Uma empresa apresentou um lucro líquido de R$ 500.000 ao final do exercício, mas tinha ações preferenciais acumuladas que totalizavam R$ 150.000 em dividendos prioritários. Considerando que a empresa possui 50.000 ações ordinárias em circulação e nenhuma ação preferencial é conversível, qual seria o lucro por ação ordinária a ser divulgado nas demonstrações contábeis?',
      alternativas: [
        { letra: 'A', texto: 'R$ 10,00' },
        { letra: 'B', texto: 'R$ 7,00' },
        { letra: 'C', texto: 'R$ 7,50' },
        { letra: 'D', texto: 'R$ 6,00' },
      ],
      gabarito: 'B',
      explicacao:
        'Pela NBC TG 41 (CPC 41 — Resultado por Ação), o Lucro Básico por Ação (LPA) ordinária deduz do lucro líquido os dividendos prioritários atribuíveis às ações preferenciais acumulativas: Lucro atribuível aos acionistas ordinários = R$ 500.000 − R$ 150.000 = R$ 350.000. Dividindo pelas 50.000 ações ordinárias em circulação: R$ 350.000 / 50.000 = R$ 7,00 por ação (alternativa B).',
    },
    {
      id: 'sim1-q2',
      numero: 2,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'imobilizado-custo-depreciacao',
      enunciado:
        'Uma empresa, ao revisar seus ativos imobilizados, verificou que uma de suas máquinas já não possui mais potencial para gerar benefícios econômicos futuros. O valor contábil atual da máquina ainda está registrado no balanço, porém ela não será mais utilizada pela companhia. Qual o procedimento correto a ser adotado pela entidade em relação a este ativo?',
      alternativas: [
        {
          letra: 'A',
          texto:
            'A empresa deve desreconhecer a máquina, retirando-a do balanço patrimonial.',
        },
        {
          letra: 'B',
          texto:
            'A máquina deve permanecer registrada até que esteja totalmente depreciada.',
        },
        {
          letra: 'C',
          texto:
            'O ativo deve ser transferido para o passivo circulante como um passivo contingente.',
        },
        {
          letra: 'D',
          texto:
            'A máquina deve ser mantida no ativo, mas sua depreciação deve ser acelerada.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC TG 27 (CPC 27, item 67) e a NBC TG Estrutura Conceitual, um item do ativo imobilizado deve ser baixado (desreconhecido) quando da sua alienação ou quando não houver expectativa de benefícios econômicos futuros com o seu uso ou alienação. O ganho ou perda resultante da baixa é reconhecido diretamente no resultado do período.',
    },
    {
      id: 'sim1-q3',
      numero: 3,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'eventos-subsequentes',
      enunciado:
        'Após o fechamento das demonstrações contábeis do ano de 2023, uma empresa recebeu uma notificação de um órgão fiscal, exigindo o pagamento de um passivo que não havia sido provisionado anteriormente. Como a empresa deve tratar este evento, considerando que a notificação foi recebida antes da autorização para a emissão das demonstrações financeiras?',
      alternativas: [
        {
          letra: 'A',
          texto:
            'A empresa deve manter as demonstrações inalteradas e divulgar o fato nas notas explicativas.',
        },
        {
          letra: 'B',
          texto:
            'O ajuste deve ser realizado apenas nas demonstrações do próximo período.',
        },
        {
          letra: 'C',
          texto:
            'A empresa deve ajustar as demonstrações financeiras de 2023, reconhecendo o passivo.',
        },
        {
          letra: 'D',
          texto:
            'Não é necessário nenhum ajuste, pois o passivo se refere a fatos do período subsequente.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Pela NBC TG 24 (CPC 24 — Evento Subsequente), eventos ocorridos entre a data do balanço e a data de autorização para emissão que evidenciam condições já existentes na data do balanço (como a confirmação de um passivo fiscal de fato gerador anterior) são eventos subsequentes que originam ajustes nas demonstrações contábeis do período encerrado.',
    },
    {
      id: 'sim1-q4',
      numero: 4,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'O Código de Ética Profissional do Contador estabelece regras claras sobre a transferência de trabalhos entre profissionais. Suponha que um contador contratado para um determinado projeto precise transferir a execução do serviço para outro profissional. Sob quais condições essa transferência pode ser feita, sem infringir o Código de Ética?',
      alternativas: [
        {
          letra: 'A',
          texto: 'Desde que haja autorização expressa por escrito do cliente.',
        },
        {
          letra: 'B',
          texto:
            'Caso o outro profissional tenha sido indicado pelo próprio cliente.',
        },
        {
          letra: 'C',
          texto: 'Somente com a aprovação do Conselho Regional de Contabilidade.',
        },
        {
          letra: 'D',
          texto:
            'Se o contador informante for sócio do profissional que assumirá o trabalho.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'De acordo com a NBC PG 01 (Código de Ética Profissional do Contador, item 4, alínea "i"), o contador pode transferir o contrato de serviços a seu cargo a outro profissional, com a anuência (autorização) do cliente, sempre por escrito.',
    },
    {
      id: 'sim1-q5',
      numero: 5,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'Uma empresa adquiriu ações próprias para manutenção em tesouraria e pretende vendê-las futuramente. De acordo com as normas do CPC, como as ações em tesouraria devem ser tratadas no balanço patrimonial e nas demonstrações financeiras da empresa?',
      alternativas: [
        {
          letra: 'A',
          texto: 'Como ativo circulante, uma vez que poderão ser vendidas.',
        },
        {
          letra: 'B',
          texto:
            'Como redutor do patrimônio líquido, até sua venda ou cancelamento.',
        },
        {
          letra: 'C',
          texto:
            'Como passivo circulante, já que a empresa deverá se desfazer delas.',
        },
        {
          letra: 'D',
          texto:
            'Como ativo imobilizado, por serem bens intangíveis da empresa.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Pela Lei nº 6.404/76 (art. 182, § 5º) e pelo CPC 39 (NBC TG 39, item 33), as ações em tesouraria devem ser destacadas no Balanço Patrimonial como conta retificadora (dedução) do Patrimônio Líquido, nunca como ativo, não sendo reconhecido ganho ou perda na DRE em sua compra, venda ou cancelamento.',
    },
    {
      id: 'sim1-q6',
      numero: 6,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'valor-justo-cpc31',
      enunciado:
        'De acordo com o CPC 46 (R2), o valor justo de um ativo financeiro deve ser medido utilizando os preços observáveis em mercados ativos. No entanto, nem sempre o mercado principal está disponível para negociação. Nesse caso, a entidade deve:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'Adotar uma abordagem conservadora, registrando o ativo pelo custo histórico corrigido.',
        },
        {
          letra: 'B',
          texto:
            'Estimar o valor justo com base nos preços de ativos similares, sem considerar o mercado.',
        },
        {
          letra: 'C',
          texto:
            'Não registrar o valor justo até que um mercado adequado esteja disponível.',
        },
        {
          letra: 'D',
          texto:
            'Utilizar o preço do mercado mais vantajoso disponível, considerando custos de transação.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme a NBC TG 46 (CPC 46, item 16), a mensuração do valor justo presume que a transação ocorra no mercado principal para o ativo ou passivo; na ausência de mercado principal, utiliza-se o mercado mais vantajoso — identificado levando em conta os custos de transação e de transporte (observando que, na mensuração final do valor justo, os custos de transação não ajustam o preço, apenas os de transporte quando a localização for característica do ativo).',
    },
    {
      id: 'sim1-q7',
      numero: 7,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Uma empresa de tecnologia adquiriu direitos sobre patentes que serão usadas para o desenvolvimento de novos produtos. Como esses direitos devem ser contabilizados?',
      alternativas: [
        {
          letra: 'A',
          texto: 'Despesa operacional no exercício de aquisição.',
        },
        {
          letra: 'B',
          texto:
            'Passivo circulante até a conclusão do desenvolvimento dos produtos.',
        },
        {
          letra: 'C',
          texto: 'Receita diferida, reconhecida ao longo do tempo.',
        },
        {
          letra: 'D',
          texto:
            'Ativo intangível, desde que gerem benefícios econômicos futuros identificáveis.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'De acordo com a NBC TG 04 (CPC 04 — Ativo Intangível), patentes adquiridas separadamente atendem aos critérios de identificabilidade (direitos legais), controle e probabilidade de geração de benefícios econômicos futuros, devendo ser reconhecidas inicialmente ao custo como Ativo Intangível.',
    },
    {
      id: 'sim1-q8',
      numero: 8,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Um contador é convidado a assumir um novo projeto de auditoria. Contudo, ao analisar os requisitos técnicos, ele percebe que não possui a competência necessária para realizar o trabalho com qualidade. Segundo o Código de Ética Profissional, o contador deve:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'Recusar o convite e informar ao cliente sobre sua limitação técnica.',
        },
        {
          letra: 'B',
          texto:
            'Aceitar o projeto, mas buscar capacitação durante a execução.',
        },
        {
          letra: 'C',
          texto:
            'Delegar a responsabilidade a outro contador, sem necessidade de comunicar o cliente.',
        },
        {
          letra: 'D',
          texto:
            'Aceitar o projeto, contanto que haja supervisão de um contador mais experiente.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Segundo a NBC PG 01 (item 4, alínea "b"), é dever do contador recusar sua indicação em trabalho quando reconheça não se achar capacitado em face da especialização requerida, comunicando a limitação técnica de forma transparente.',
    },
    {
      id: 'sim1-q9',
      numero: 9,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'bp-estrutura-classificacao',
      enunciado:
        'Segundo a Lei das Sociedades por Ações, as demonstrações financeiras devem ser elaboradas de forma a fornecer informações úteis para a tomada de decisões econômicas pelos usuários. Com base nisso, como a empresa deve descrever os princípios e métodos contábeis utilizados para preparar suas demonstrações?',
      alternativas: [
        {
          letra: 'A',
          texto:
            'Em um relatório separado, exclusivo para os auditores independentes.',
        },
        {
          letra: 'B',
          texto:
            'Nas Notas Explicativas que acompanham as demonstrações financeiras.',
        },
        {
          letra: 'C',
          texto:
            'No Relatório da Administração, junto às projeções financeiras.',
        },
        {
          letra: 'D',
          texto:
            'No Balanço Patrimonial, junto à descrição dos principais ativos.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Nos termos do art. 176, §§ 4º e 5º, da Lei nº 6.404/76 e da NBC TG 26 (CPC 26), as demonstrações financeiras são complementadas por Notas Explicativas, que devem apresentar informações sobre a base de preparação e as principais práticas e critérios contábeis selecionados e aplicados.',
    },
    {
      id: 'sim1-q10',
      numero: 10,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'cambio-instrumentos-financeiros',
      enunciado:
        'Em uma papelaria, quais dos seguintes itens deve ser considerado um ativo não monetário de acordo com a NBC TG 02 (R3)?',
      alternativas: [
        { letra: 'A', texto: 'Contas a receber de clientes.' },
        { letra: 'B', texto: 'Aplicações financeiras de curto prazo.' },
        { letra: 'C', texto: 'Estoques de mercadorias à venda.' },
        { letra: 'D', texto: 'Adiantamentos recebidos de clientes.' },
      ],
      gabarito: 'C',
      explicacao:
        'Pela NBC TG 02 (CPC 02, item 16), a característica essencial de um item não monetário é a ausência do direito de receber (ou obrigação de entregar) número fixo ou determinável de unidades de moeda. Estoques de mercadorias são ativos não monetários (C). Contas a receber e aplicações financeiras são ativos monetários; adiantamentos recebidos de clientes são passivos não monetários (obrigação de entregar bem/serviço, não ativo).',
    },
    {
      id: 'sim1-q11',
      numero: 11,
      subjectId: 'contabilidade-geral',
      topicId: 'top-imobilizado-intangivel-impairment',
      sectionId: 'intangivel-impairment',
      enunciado:
        'Uma empresa identificou que uma de suas máquinas sofreu uma perda irreversível de valor, ou seja, seu valor contábil excede o valor recuperável. Qual o tratamento contábil correto para essa situação?',
      alternativas: [
        {
          letra: 'A',
          texto:
            'O valor contábil deve ser mantido, mas a depreciação anual deve ser aumentada.',
        },
        {
          letra: 'B',
          texto:
            'A empresa deve esperar até o próximo período fiscal para registrar a perda.',
        },
        {
          letra: 'C',
          texto:
            'O valor contábil deve ser ajustado e a perda reconhecida no resultado do período.',
        },
        {
          letra: 'D',
          texto:
            'A máquina deve ser vendida imediatamente e a perda contabilizada como ajuste de capital.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'De acordo com a NBC TG 01 (CPC 01 — Redução ao Valor Recuperável de Ativos, itens 59–60), quando o valor contábil supera o valor recuperável (maior entre valor justo líquido de despesa de venda e valor em uso), o ativo deve ser reduzido ao seu valor recuperável e a perda por desvalorização (impairment) deve ser imediatamente reconhecida no resultado do período (salvo se o ativo estiver reavaliado).',
    },
    {
      id: 'sim1-q12',
      numero: 12,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'Ao aplicar sanções éticas, quais dos seguintes fatores é considerado um agravante, de acordo com o Código de Ética do Profissional Contábil?',
      alternativas: [
        { letra: 'A', texto: 'Recorrência de infrações éticas anteriores.' },
        {
          letra: 'B',
          texto: 'Inexperiência do contador no momento da infração.',
        },
        {
          letra: 'C',
          texto: 'Situações que envolvem pequenos valores financeiros.',
        },
        {
          letra: 'D',
          texto: 'O fato de o contador ter se retratado publicamente.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC PG 01 (item 22), são agravantes na aplicação das sanções éticas: (a) ação ou omissão que macule publicamente a imagem do contador; (b) punição ética anterior transitada em julgado (reincidência/recorrência); e (c) gravidade da infração.',
    },
    {
      id: 'sim1-q13',
      numero: 13,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'governanca-compliance',
      enunciado:
        'No contexto de auditoria interna, o estabelecimento de um sistema de compliance tem se tornado cada vez mais comum nas empresas modernas. Qual das seguintes opções melhor descreve os principais benefícios de uma estrutura de compliance?',
      alternativas: [
        { letra: 'A', texto: 'Eliminação total de fraudes e erros financeiros.' },
        {
          letra: 'B',
          texto: 'Garantia de conformidade com todas as legislações tributárias.',
        },
        {
          letra: 'C',
          texto: 'Foco exclusivo nas normas trabalhistas e regulatórias.',
        },
        {
          letra: 'D',
          texto: 'Redução de riscos e melhoria da transparência organizacional.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Nenhum sistema de controle interno ou compliance oferece garantia absoluta nem eliminação total de fraudes (o que invalida A e B), tampouco se restringe apenas à esfera trabalhista (invalida C). Seus benefícios centrais são a mitigação/redução de riscos legais, operacionais e reputacionais e o fortalecimento da transparência e da governança (D).',
    },
    {
      id: 'sim1-q14',
      numero: 14,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'A manutenção de capital financeiro, conforme descrito no CPC 00, baseia-se na ideia de que uma entidade só deve reconhecer lucro se o montante de seus ativos líquidos ao final do período for superior ao valor inicial.\nQual das seguintes situações exemplifica a manutenção de capital financeiro?',
      alternativas: [
        {
          letra: 'A',
          texto:
            'A empresa aumentou sua capacidade produtiva sem aumento dos ativos líquidos.',
        },
        {
          letra: 'B',
          texto:
            'O lucro é reconhecido apenas se os ativos líquidos finais superarem os iniciais, após excluir distribuições.',
        },
        {
          letra: 'C',
          texto:
            'A empresa registrou lucro ao longo do tempo, mesmo com redução no valor dos ativos líquidos.',
        },
        {
          letra: 'D',
          texto:
            'Lucro é reconhecido com base no aumento de receitas, independentemente dos passivos.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Segundo a NBC TG Estrutura Conceitual (CPC 00, item 8.3(a)), sob o conceito de manutenção de capital financeiro, o lucro é auferido somente se o montante financeiro (ou em dinheiro) dos ativos líquidos no final do período exceder o montante financeiro dos ativos líquidos no início do período, após excluir quaisquer distribuições aos proprietários e aportes de capital durante o período.',
    },
    {
      id: 'sim1-q15',
      numero: 15,
      subjectId: 'contabilidade-geral',
      topicId: 'top-provisoes-eventos-cambio-if',
      sectionId: 'provisoes-contingencias',
      enunciado:
        'Uma empresa enfrenta uma disputa judicial com potencial risco de perda financeira. Como a provisão para contingências deve ser estimada para incluir essa possível perda nas demonstrações contábeis?',
      alternativas: [
        {
          letra: 'A',
          texto:
            'O valor provisionado deve ser igual ao montante total da causa judicial.',
        },
        {
          letra: 'B',
          texto:
            'Deve-se provisionar apenas quando houver certeza de que a perda ocorrerá.',
        },
        {
          letra: 'C',
          texto:
            'A provisão deve ser baseada no valor mínimo exigido pelo processo judicial.',
        },
        {
          letra: 'D',
          texto:
            'O valor a ser provisionado deve refletir a melhor estimativa do desembolso necessário para liquidar a obrigação.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme a NBC TG 25 (CPC 25, item 36), o valor reconhecido como provisão deve ser a melhor estimativa do desembolso exigido para liquidar a obrigação presente na data do balanço, considerando riscos e incertezas (e não o valor mínimo, nem o total automático da causa, nem exigindo certeza absoluta — basta saída provável).',
    },
    {
      id: 'sim1-q16',
      numero: 16,
      subjectId: 'contabilidade-geral',
      topicId: 'top-bp-dre-dmpl',
      sectionId: 'pl-reservas-dmpl',
      enunciado:
        'Uma empresa apresentou um lucro líquido de R$ 1.200.000 ao final do exercício. O capital social da empresa é de R$ 2.000.000, e o saldo atual da reserva legal é de R$ 150.000. Qual o valor que deve ser destinado à reserva legal neste exercício, considerando os limites legais?',
      alternativas: [
        { letra: 'A', texto: 'R$ 60.000' },
        { letra: 'B', texto: 'R$ 40.000' },
        { letra: 'C', texto: 'R$ 50.000' },
        { letra: 'D', texto: 'R$ 10.000' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo art. 193 da Lei nº 6.404/76, destina-se 5% do lucro líquido à Reserva Legal, até o limite obrigatório de 20% do capital social. Cálculo: 5% × R$ 1.200.000 = R$ 60.000. Limite obrigatório = 20% × R$ 2.000.000 = R$ 400.000. Como o saldo atual (R$ 150.000) + R$ 60.000 = R$ 210.000 não ultrapassa o teto de R$ 400.000, destina-se integralmente R$ 60.000 (alternativa A).',
    },
    {
      id: 'sim1-q17',
      numero: 17,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Em relação à manutenção de capital físico, descrita no CPC 00, uma entidade só considera que obteve lucro quando:',
      alternativas: [
        {
          letra: 'A',
          texto: 'O poder de compra de seus ativos líquidos aumentou.',
        },
        {
          letra: 'B',
          texto:
            'A capacidade produtiva da empresa foi mantida ou expandida.',
        },
        {
          letra: 'C',
          texto: 'A receita gerada foi suficiente para quitar todos os passivos.',
        },
        {
          letra: 'D',
          texto:
            'O montante de receitas excedeu o total de despesas operacionais.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Pela NBC TG Estrutura Conceitual (CPC 00, item 8.3(b)), sob o conceito de manutenção de capital físico, o lucro é auferido somente se a capacidade física produtiva (ou capacidade operacional) da entidade no final do período exceder a capacidade física produtiva no início do período, após excluir distribuições e contribuições dos proprietários.',
    },
    {
      id: 'sim1-q18',
      numero: 18,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-rateio-abc-variavel',
      enunciado:
        'Assinale a opção que apresenta a característica principal do Custeio Baseado em Atividades, ou Activity Based Costing.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'A alocação racional dos gastos indiretos aos bens e serviços produzidos.',
        },
        {
          letra: 'B',
          texto:
            'O controle mais apurado dos gastos em empresas monoprodutoras.',
        },
        {
          letra: 'C',
          texto:
            'A alocação direta de todos os custos incorridos sobre os produtos no processo de fabricação.',
        },
        {
          letra: 'D',
          texto:
            'A mensuração objetiva dos custos dos produtos, sem distribuição dos custos fixos.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'O Custeio Baseado em Atividades (ABC) tem como principal característica reduzir a arbitrariedade dos rateios tradicionais, alocando de forma racional os custos e despesas indiretos primeiro às atividades relevantes e, em seguida, aos bens e serviços por meio de direcionadores de custos (cost drivers).',
    },
    {
      id: 'sim1-q19',
      numero: 19,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Uma fábrica produz 2.000 pares de sapatos ao mês. Além disso, incorre nos seguintes gastos mensais:\n• Matéria prima: R$ 24.000\n• Aluguel da fábrica: R$ 30.000\n• Aluguel do escritório: R$ 15.000\n• Salários dos funcionários da fábrica: R$ 20.000\n• Salários dos funcionários do escritório: R$ 7.000\n• Depreciação das máquinas, calculada pelo método linear: R$ 5.000\n\nAssinale a opção que indica o custo fixo incorrido pela fábrica mensalmente.',
      alternativas: [
        { letra: 'A', texto: 'R$ 37.000.' },
        { letra: 'B', texto: 'R$ 50.000.' },
        { letra: 'C', texto: 'R$ 55.000.' },
        { letra: 'D', texto: 'R$ 72.000.' },
      ],
      gabarito: 'C',
      explicacao:
        'Separando custos de produção e despesas administrativas: Aluguel do escritório (R$ 15.000) e Salários do escritório (R$ 7.000) são despesas fixas; Matéria-prima (R$ 24.000) é custo variável. Portanto, os custos fixos mensais da fábrica são: Aluguel da fábrica (R$ 30.000) + Salários dos funcionários da fábrica (R$ 20.000) + Depreciação linear das máquinas (R$ 5.000) = R$ 55.000 (alternativa C).',
    },
    {
      id: 'sim1-q20',
      numero: 20,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-mc-fator-limitante',
      enunciado:
        'Uma fábrica produziu e vendeu, no primeiro trimestre de 2024, 6.000 mochilas. Do valor, 20% foram pagos a seus vendedores em abril de 2024, como comissão sobre as vendas. Além disso, o custo variável unitário da mochila foi de R$ 40 e a receita bruta reconhecida foi de R$ 540.000. O valor foi recebido à vista.\n\nAssinale a opção que indica a margem de contribuição unitária da mochila no período.',
      alternativas: [
        { letra: 'A', texto: 'R$ 32.' },
        { letra: 'B', texto: 'R$ 48.' },
        { letra: 'C', texto: 'R$ 50.' },
        { letra: 'D', texto: 'R$ 72.' },
      ],
      gabarito: 'A',
      notaGabarito:
        'Explicação auditada e corrigida em relação ao PDF comentado (que havia omitido a comissão de 20% sobre vendas).',
      explicacao:
        'Preço de venda unitário (PV) = R$ 540.000 / 6.000 mochilas = R$ 90,00. Pelo regime de competência, a comissão de 20% sobre vendas pertence ao 1º trimestre (mesmo paga em abril) e é despesa variável unitária (DV) = 20% × R$ 90,00 = R$ 18,00. Como o custo variável unitário (CV) é R$ 40,00, a Margem de Contribuição unitária é: MC = PV − CV − DV = R$ 90 − R$ 40 − R$ 18 = R$ 32,00 (alternativa A).',
    },
    {
      id: 'sim1-q21',
      numero: 21,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-classificacao-custeios',
      sectionId: 'custos-terminologia',
      enunciado:
        'Em 31/12/X0, uma fábrica de bonecas possuía em seu estoque de matéria prima R$ 600. Não havia estoque de produtos acabados ou em elaboração.\nEm janeiro de X1, a fábrica transferiu metade da matéria prima para a fabricação de produtos. No mês, ela reconheceu o custo com a mão de obra de operários da fábrica, de R$ 1.000 e a depreciação das máquinas, de R$ 200. Estes foram pagos apenas em fevereiro.\nA produção de janeiro foi de 30 bonecas. Em 31/01/X1, 20 bonecas foram vendidas por R$ 60,00 cada.\nEm relação ao mês de janeiro, assinale a afirmativa correta.',
      alternativas: [
        { letra: 'A', texto: 'O lucro bruto foi de R$ 200.' },
        { letra: 'B', texto: 'O custo primário foi de R$ 600.' },
        { letra: 'C', texto: 'O custo dos produtos fabricados foi de R$ 1.000.' },
        { letra: 'D', texto: 'O custo fabril foi de R$ 1.200.' },
      ],
      gabarito: 'A',
      explicacao:
        'Pelo regime de competência (pouco importando o pagamento em fevereiro): Matéria-prima consumida = 50% × R$ 600 = R$ 300; Mão de obra direta = R$ 1.000; CIF (depreciação) = R$ 200. Custo de Produção do Período (CPP / Custo Fabril / CPF) = 300 + 1.000 + 200 = R$ 1.500 (logo C e D estão incorretas; Custo Primário = MP + MOD = R$ 1.300, logo B incorreta). Custo unitário = R$ 1.500 / 30 bonecas = R$ 50,00. Para 20 bonecas vendidas: Receita = 20 × R$ 60 = R$ 1.200; CPV = 20 × R$ 50 = R$ 1.000; Lucro Bruto = R$ 1.200 − R$ 1.000 = R$ 200 (alternativa A).',
    },
    {
      id: 'sim1-q22',
      numero: 22,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'controladoria-transferencia-eva',
      enunciado:
        'A Contabilidade pode ser segmentada em Contabilidade Financeira e Contabilidade Gerencial. Um objetivo da Contabilidade Gerencial é',
      alternativas: [
        { letra: 'A', texto: 'fornecer informações aos investidores.' },
        { letra: 'B', texto: 'auxiliar a tomada de decisão dos gestores.' },
        { letra: 'C', texto: 'elaborar a declaração do imposto de renda.' },
        {
          letra: 'D',
          texto: 'evidenciar a saúde financeira da entidade ao público em geral.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'A Contabilidade Gerencial volta-se prioritariamente aos usuários internos (administradores e gestores), fornecendo informações tempestivas e flexíveis para planejamento, controle e tomada de decisão (B). Investidores e público em geral (A e D) são foco da Contabilidade Financeira; declaração de IR (C) é foco da Contabilidade Tributária.',
    },
    {
      id: 'sim1-q23',
      numero: 23,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Assinale a opção que indica a diferença entre os pontos de equilíbrio contábil e financeiro.',
      alternativas: [
        {
          letra: 'A',
          texto: 'O contábil é utilizado em serviços e, o financeiro, em comércio.',
        },
        {
          letra: 'B',
          texto:
            'O contábil leva em consideração a despesa com depreciação, e, o financeiro, não leva.',
        },
        {
          letra: 'C',
          texto:
            'O contábil leva em consideração o custo de oportunidade, e, o financeiro, não leva.',
        },
        {
          letra: 'D',
          texto:
            'O contábil é apresentado em termos de unidades vendidas e, o financeiro, em receita gerada.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'No Ponto de Equilíbrio Contábil (PEC = CDF / MC), entram todos os custos e despesas fixos, inclusive os não desembolsáveis como depreciação, amortização e exaustão. Já no Ponto de Equilíbrio Financeiro (PEF = (CDF − Depreciação) / MC), excluem-se os gastos fixos que não representam saída de caixa (como a depreciação). O custo de oportunidade (C) caracteriza o Ponto de Equilíbrio Econômico (PEE).',
    },
    {
      id: 'sim1-q24',
      numero: 24,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'O servidor recém-empossado em uma Secretaria Estadual de Saúde foi solicitado a apresentar uma planilha com informações sobre o custo mensal de materiais descartáveis distribuídos gratuitamente para exames laboratoriais realizados nas unidades de saúde do ente. Esses materiais são adquiridos pela Secretaria e mantidos em almoxarifado, com requisições periódicas por parte das unidades de saúde.\nAo consultar as orientações do Manual de Contabilidade Aplicada ao Setor Público (MCASP) e a legislação aplicável acerca dos estoques para preparar a planilha, o servidor constatou que materiais de almoxarifado devem ser mensurados pelo:',
      alternativas: [
        { letra: 'A', texto: 'custo médio de reposição das compras' },
        { letra: 'B', texto: 'preço médio ponderado das compras' },
        { letra: 'C', texto: 'preço presumido ou valor realizável' },
        { letra: 'D', texto: 'valor de mercado ou valor recuperável' },
      ],
      gabarito: 'B',
      explicacao:
        'Nos termos do art. 106, inciso III, da Lei nº 4.320/1964 e do MCASP (e NBC TSP 04 — Estoques), os bens de almoxarifado na Administração Pública são avaliados pelo preço médio ponderado das compras (alternativa B).',
    },
    {
      id: 'sim1-q25',
      numero: 25,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-patrimonial',
      enunciado:
        'As entidades do setor público podem apresentar variações patrimoniais aumentativas decorrentes de transações com e sem contraprestação. Os tributos geralmente representam transações',
      alternativas: [
        {
          letra: 'A',
          texto: 'sem contraprestação, uma vez que são instituídos mediante lei.',
        },
        {
          letra: 'B',
          texto:
            'com contraprestação, uma vez que há compulsoriedade de pagamento.',
        },
        {
          letra: 'C',
          texto:
            'com contraprestação, uma vez que o ente público fornece serviços públicos aos contribuintes.',
        },
        {
          letra: 'D',
          texto:
            'sem contraprestação, uma vez que o ente público aplica os recursos públicos de acordo com o que julga prioritário.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC TSP 01 (Receita de Transação sem Contraprestação) e o MCASP, tributos são receitas de transações sem contraprestação, instituídos compulsoriamente mediante lei, nos quais o ente público recebe recursos sem entregar diretamente em troca valor aproximadamente igual ao contribuinte.',
    },
    {
      id: 'sim1-q26',
      numero: 26,
      subjectId: 'setor-publico',
      topicId: 'top-casp-mcasp',
      sectionId: 'casp-principios-orcamento',
      enunciado:
        'Nos termos da Lei nº 4.320/1964 os resultados gerais do exercício serão demonstrados em seus balanços.\nÉ correto afirmar que o balanço orçamentário',
      alternativas: [
        { letra: 'A', texto: 'indicará o resultado patrimonial do exercício.' },
        { letra: 'B', texto: 'demonstrará o ativo e o passivo financeiro.' },
        {
          letra: 'C',
          texto:
            'demonstrará os recebimentos e os pagamentos de natureza extraorçamentária.',
        },
        {
          letra: 'D',
          texto:
            'demonstrará a receita e a despesa prevista em confronto com a realizada.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'De acordo com o art. 102 da Lei nº 4.320/1964, o Balanço Orçamentário demonstrará as receitas e despesas previstas em confronto com as realizadas (D). As demais alternativas descrevem: Demonstração das Variações Patrimoniais (A), Balanço Patrimonial (B) e Balanço Financeiro (C).',
    },
    {
      id: 'sim1-q27',
      numero: 27,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'Dois títulos foram resgatados antecipadamente junto a uma instituição financeira, o primeiro deles, de valor nominal R$ 4.000,00, com 45 dias de antecedência, e o outro, com 60 dias de antecipação.\nConsidere o mês de 30 dias. A instituição usou desconto comercial (por fora) com taxa de desconto simples de 2% ao mês. Nessas condições, os descontos nos dois títulos foram iguais.\nÉ correto afirmar que o valor nominal do título descontado com 2 meses de antecedência era',
      alternativas: [
        {
          letra: 'A',
          texto: 'maior do que R$ 3.600,00 e menor do que R$ 3.800,00.',
        },
        {
          letra: 'B',
          texto: 'maior do que R$ 3.400,00 e menor do que R$ 3.600,00.',
        },
        {
          letra: 'C',
          texto: 'maior do que R$ 3.200,00 e menor do que R$ 3.400,00.',
        },
        { letra: 'D', texto: 'menor do que R$ 3.200,00.' },
      ],
      gabarito: 'D',
      explicacao:
        'No desconto comercial simples (por fora), D = N × d × t. Para o 1º título (45 dias = 1,5 mês): D₁ = 4.000 × 0,02 × 1,5 = R$ 120,00. Como D₂ = D₁ = R$ 120,00 e t₂ = 60 dias = 2 meses: 120 = N₂ × 0,02 × 2 ⇒ 120 = 0,04 × N₂ ⇒ N₂ = 120 / 0,04 = R$ 3.000,00, valor menor do que R$ 3.200,00 (alternativa D).',
    },
    {
      id: 'sim1-q28',
      numero: 28,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'matfin-estatistica',
      enunciado:
        'A seguinte amostra de acidentes de trânsito em um mês foi observada:\n\n9, 15, 15, 11, 13, 16, 15, 13, 16, 18, 9.\n\nNesse caso, é correto afirmar, a respeito das principais medidas de tendência central desse conjunto, que:',
      alternativas: [
        { letra: 'A', texto: 'a média é igual a 15;' },
        { letra: 'B', texto: 'o valor da média é menor do que o da mediana;' },
        {
          letra: 'C',
          texto: 'o valor da mediana é duas unidades maior do que o da média;',
        },
        {
          letra: 'D',
          texto:
            'se uma nova medida, igual a 20, for incorporada à amostra, a diferença entre média e mediana deve aumentar.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'Ordenando os 11 valores (rol): 9, 9, 11, 13, 13, 15, 15, 15, 16, 16, 18. A mediana (6º elemento central) é 15. A soma dos 11 valores é 150, logo a média é 150 / 11 ≈ 13,64. Assim, a média (13,64) é menor do que a mediana (15) — alternativa B. A diferença é de 1,36 (não 2), e ao incluir 20 a média sobe para 170/12 ≈ 14,17 enquanto a mediana permanece 15 (a diferença diminui).',
    },
    {
      id: 'sim1-q29',
      numero: 29,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'Wanda é cirurgiã ortopédica, trabalha num hospital privado com CTPS assinada e engravidou. Comunicado de tal fato, o diretor médico do hospital verificou que, em razão da atividade desempenhada, não haveria no hospital um local salubre onde Wanda pudesse trabalhar. Em razão da atividade, realização de cirurgias ortopédicas, a tarefa também não poderia ser feita em domicílio.\nConsiderando a situação apresentada e os termos da CLT, assinale a afirmativa correta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'O contrato de Wanda será suspenso enquanto ela estiver grávida, porque se mostra inviável o exercício da sua atividade.',
        },
        {
          letra: 'B',
          texto:
            'A empregada será afastada, em razão da hipótese de gravidez de risco, e ensejará a percepção de salário-maternidade durante todo o período de afastamento.',
        },
        {
          letra: 'C',
          texto:
            'Wanda será afastada compulsoriamente e terá direito à metade do salário que percebia enquanto estava em atividade até a véspera de ter o seu bebê.',
        },
        {
          letra: 'D',
          texto:
            'A empregada será afastada de imediato, recebendo auxílio por incapacidade temporária até dar à luz, quando então o benefício será transformado em salário-maternidade.',
        },
      ],
      gabarito: 'B',
      notaGabarito:
        'Gabarito oficial B confirmado (o PDF comentado trazia B marcada como correta no corpo, com erro de digitação na última linha).',
      explicacao:
        'Conforme o art. 394-A, § 3º, da CLT, quando não for possível que a gestante ou a lactante afastada de atividades insalubres exerça suas atividades em local salubre na empresa, a hipótese será considerada como gravidez de risco e ensejará a percepção de salário-maternidade, nos termos da Lei nº 8.213/1991, durante todo o período de afastamento (alternativa B).',
    },
    {
      id: 'sim1-q30',
      numero: 30,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-publico-tributario',
      enunciado:
        'A Administração deseja vender bem imóvel de sua propriedade pelo maior preço possível.\nNesse caso, deve adotar a seguinte modalidade de licitação:',
      alternativas: [
        { letra: 'A', texto: 'leilão;' },
        { letra: 'B', texto: 'concorrência;' },
        { letra: 'C', texto: 'pregão;' },
        { letra: 'D', texto: 'concurso.' },
      ],
      gabarito: 'A',
      notaGabarito:
        'Comentário atualizado para a Lei nº 14.133/2021 (o PDF comentado citava erroneamente a revogada Lei nº 8.666/93).',
      explicacao:
        'Pela Nova Lei de Licitações e Contratos Administrativos (Lei nº 14.133/2021, art. 6º, XL, e art. 76, I), a modalidade licitatória obrigatória para a alienação (venda) de bens imóveis ou de bens móveis inservíveis ou legalmente apreendidos pela Administração Pública a quem oferecer o maior lance é o leilão (alternativa A).',
    },
    {
      id: 'sim1-q31',
      numero: 31,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'direito-tributario-ctn',
      enunciado:
        'Mário emprestou gratuitamente a seu irmão Mateus o automóvel de sua propriedade, devidamente registrado em seu nome, firmando com ele contrato em que Mateus se responsabilizava pelo pagamento do Imposto sobre a Propriedade de Veículos Automotores (IPVA).\nPassados três anos do empréstimo e estando o automóvel ainda na posse de Mateus, este não pagou nenhuma vez o IPVA. O Fisco Estadual então iniciou a cobrança dos valores atrasados contra Mário.\nDiante desse cenário e à luz do Código Tributário Nacional',
      alternativas: [
        {
          letra: 'A',
          texto:
            'Mário é o contribuinte do IPVA, mas Mateus é responsável tributário solidariamente pela dívida.',
        },
        {
          letra: 'B',
          texto: 'tanto Mário como Mateus são contribuintes do IPVA.',
        },
        {
          letra: 'C',
          texto: 'Mário responde sozinho perante o Fisco pela dívida.',
        },
        {
          letra: 'D',
          texto:
            'Mário, em razão de seu contrato com Mateus, pode exigir do Fisco que cobre a dívida integralmente de Mateus.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Segundo o art. 123 do Código Tributário Nacional (CTN), salvo disposições de lei em contrário, as convenções particulares relativas à responsabilidade pelo pagamento de tributos não podem ser opostas à Fazenda Pública para modificar a definição legal do sujeito passivo. Portanto, Mário (proprietário do veículo) responde sozinho perante o Fisco (alternativa C), cabendo-lhe eventual ação de regresso civil contra o irmão.',
    },
    {
      id: 'sim1-q32',
      numero: 32,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-objetivo-usuarios',
      enunciado:
        'O custo é uma restrição generalizada sobre as informações que podem ser fornecidas pelo relatório financeiro.\nDe acordo com a NBC TG Estrutura Conceitual - Estrutura Conceitual para Relatório Financeiro, o relatório de informações financeiras impõe custos, e é importante que esses custos sejam justificados pelo(s)',
      alternativas: [
        { letra: 'A', texto: 'resultados financeiros deste período.' },
        { letra: 'B', texto: 'número de horas trabalhadas para elabora-lo.' },
        { letra: 'C', texto: 'número de profissionais envolvidos no processo.' },
        { letra: 'D', texto: 'benefícios de apresentar essas informações.' },
      ],
      gabarito: 'D',
      explicacao:
        'Conforme a NBC TG Estrutura Conceitual (CPC 00, item 2.39), o custo é uma restrição generalizada às informações que podem ser fornecidas pelo relatório financeiro, sendo essencial que esses custos sejam justificados pelos benefícios de apresentar tais informações aos usuários (alternativa D).',
    },
    {
      id: 'sim1-q33',
      numero: 33,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Uma empresa atualizou seu sistema contábil. Após a finalização de implementação do novo sistema, o plano de contas não mais segregava as contas a receber de controladas e coligadas.\nNesse caso, a mudança ocorrida afeta a:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'tempestividade, devido ao atraso na divulgação da informação contábil, prejudicando a sua confiabilidade;',
        },
        {
          letra: 'B',
          texto:
            'materialidade, devido à informação ser incompleta e fora dos limites de materialidade e custo;',
        },
        {
          letra: 'C',
          texto:
            'consistência, pois a apresentação e a classificação de itens nas demonstrações contábeis devem ser mantidas de um período para outro;',
        },
        {
          letra: 'D',
          texto:
            'uniformidade, pois permite aos usuários identificar e compreender similaridades e diferenças.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Pela NBC TG Estrutura Conceitual (item 2.26) e pela NBC TG 26 (item 45), consistência refere-se ao uso dos mesmos métodos e critérios de apresentação e classificação para os mesmos itens de um período para outro dentro da mesma entidade, sendo o meio pelo qual se alcança a comparabilidade. Alterar o plano de contas deixando de segregar contas de partes relacionadas quebra a consistência (C).',
    },
    {
      id: 'sim1-q34',
      numero: 34,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'De acordo com a NBC TG Estrutura Conceitual- Estrutura Conceitual para Relatório Financeiro, ativo é um direito que tem o potencial de produzir benefícios econômicos, presente e controlado pela entidade, como resultado de eventos passados.\nAs opções a seguir indicam exemplos de direitos que representam ativos reconhecidos pela Contabilidade e que correspondem à obrigação de outra parte, à exceção de uma. Assinale-a.',
      alternativas: [
        { letra: 'A', texto: 'Direitos de receber caixa.' },
        { letra: 'B', texto: 'Direitos de receber produtos ou serviços.' },
        {
          letra: 'C',
          texto: 'Direitos de influenciar a tomada de decisões estratégicas.',
        },
        {
          letra: 'D',
          texto:
            'Direitos de trocar recursos econômicos com outra parte em condições favoráveis.',
        },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme o item 4.6(a) da NBC TG Estrutura Conceitual (CPC 00), direitos que correspondem à obrigação de outra parte incluem: (i) direitos de receber caixa; (ii) direitos de receber produtos ou serviços; (iii) direitos de trocar recursos econômicos em condições favoráveis; e (iv) direitos de beneficiar-se da obrigação de outra parte de transferir recurso econômico em evento futuro incerto. "Influenciar a tomada de decisões estratégicas" (C) não figura entre esses exemplos.',
    },
    {
      id: 'sim1-q35',
      numero: 35,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-elementos-desreconhecimento',
      enunciado:
        'Segundo a NBC TG Estrutura Conceitual- Estrutura Conceitual para Relatório Financeiro, as receitas e as despesas são os elementos das demonstrações contábeis de uma entidade que se referem a(o)',
      alternativas: [
        { letra: 'A', texto: 'Posição financeira.' },
        { letra: 'B', texto: 'Situação patrimonial.' },
        { letra: 'C', texto: 'Desempenho financeiro.' },
        { letra: 'D', texto: 'Desempenho econômico.' },
      ],
      gabarito: 'C',
      explicacao:
        'Na Tabela 4.1 da NBC TG Estrutura Conceitual (CPC 00), Ativos, Passivos e Patrimônio Líquido são os elementos relacionados à posição financeira da entidade, enquanto Receitas e Despesas são os elementos diretamente relacionados ao desempenho financeiro (alternativa C).',
    },
    {
      id: 'sim1-q36',
      numero: 36,
      subjectId: 'contabilidade-custos',
      topicId: 'top-custos-decisao-cvl',
      sectionId: 'cvl-pe-ms',
      enunciado:
        'Um estúdio oferece aulas de ginástica. O aluguel do estúdio é de R$ 5.000 ao mês. Além disso, os salários mensais dos funcionários da parte administrativa são de R$ 8.000. Já os professores recebem R$ 80 por hora de aula ministrada.\nO preço cobrado dos alunos pela hora de aula é de R$ 200.\n\nAssinale a opção que indica o número mínimo de horas de aula que o estúdio precisa oferecer para não apresentar prejuízo contábil.',
      alternativas: [
        { letra: 'A', texto: '42.' },
        { letra: 'B', texto: '65.' },
        { letra: 'C', texto: '67.' },
        { letra: 'D', texto: '109.' },
      ],
      gabarito: 'D',
      explicacao:
        'Custos e despesas fixos mensais (CDF) = R$ 5.000 (aluguel) + R$ 8.000 (salários administrativos) = R$ 13.000. Margem de Contribuição por hora de aula = PV − CV = R$ 200 − R$ 80 = R$ 120/hora. Ponto de Equilíbrio Contábil (PEC) = R$ 13.000 / R$ 120 = 108,33 horas. Como não é possível ministrar fração de hora sem incorrer em prejuízo com 108 horas (108 × 120 = R$ 12.960 < R$ 13.000), o número mínimo inteiro é de 109 horas (alternativa D).',
    },
    {
      id: 'sim1-q37',
      numero: 37,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Um analista contábil que deseje avaliar a trajetória de liquidez de uma entidade nos últimos cinco anos deve considerar que, para a apuração do índice de liquidez seca:',
      alternativas: [
        {
          letra: 'A',
          texto: 'apenas o disponível deve ser considerado no numerador;',
        },
        {
          letra: 'B',
          texto:
            'as obrigações tributárias devem ser excluídas do passivo circulante;',
        },
        {
          letra: 'C',
          texto: 'o valor dos estoques deve ser excluído do ativo circulante;',
        },
        {
          letra: 'D',
          texto:
            'o saldo de contas a receber deve ser excluído do ativo circulante;',
        },
      ],
      gabarito: 'C',
      explicacao:
        'A fórmula clássica do Índice de Liquidez Seca é (Ativo Circulante − Estoques − Despesas Antecipadas) / Passivo Circulante. Exclui-se o valor dos estoques do ativo circulante (C) por serem os bens de menor liquidez no curto prazo. Considerar apenas o disponível no numerador (A) define a Liquidez Imediata.',
    },
    {
      id: 'sim1-q38',
      numero: 38,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'No ano de X0, uma entidade apresentou índice de liquidez geral de 1,2.\nCom base somente nesta informação, pode-se inferir em relação à entidade que',
      alternativas: [
        {
          letra: 'A',
          texto:
            'os ativos circulantes são maiores do que os ativos não circulantes.',
        },
        {
          letra: 'B',
          texto:
            'os passivos circulantes são maiores do que os passivos não circulantes.',
        },
        {
          letra: 'C',
          texto:
            'a entidade deve ter condições de arcar com os seus compromissos de curto prazo.',
        },
        {
          letra: 'D',
          texto:
            'a entidade deve ter condições de arcar com os seus compromissos de longo prazo.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'O Índice de Liquidez Geral = (AC + RLP) / (PC + PNC) mede a capacidade de pagamento global da entidade considerando tanto o curto quanto o longo prazo. Um índice de 1,2 (> 1) indica R$ 1,20 de ativos realizáveis para cada R$ 1,00 de dívidas totais, permitindo inferir folga para honrar compromissos de longo prazo (D) — sem garantir isoladamente que o curto prazo (Liquidez Corrente) esteja acima de 1.',
    },
    {
      id: 'sim1-q39',
      numero: 39,
      subjectId: 'contabilidade-gerencial',
      topicId: 'top-analise-controladoria',
      sectionId: 'analise-vh-indices',
      enunciado:
        'Indicadores de desempenho permitem comparar e investigar as relações entre as diferentes partes das informações financeiras. Relacione os indicadores financeiros tradicionalmente usados com suas respectivas definições.\n\n1. Índice de Liquidez Seca\n2. Índice de Endividamento Total\n3. Margem Líquida\n4. Valor de mercado\n\n( ) preço por ação da empresa multiplicado pelo número de ações em circulação.\n( ) considera todas as dívidas de todos os vencimentos e credores.\n( ) razão do lucro líquido sobre vendas.\n( ) índice de liquidez corrente, mas o estoque é omitido.\n\nAssinale a opção que indica a relação correta, na ordem apresentada.',
      alternativas: [
        { letra: 'A', texto: '1, 3, 2 e 4.' },
        { letra: 'B', texto: '1, 4, 2 e 3.' },
        { letra: 'C', texto: '4, 2, 3 e 1.' },
        { letra: 'D', texto: '4, 3, 2 e 1.' },
      ],
      gabarito: 'C',
      explicacao:
        'Fazendo a correspondência direta: (4) Valor de mercado = preço por ação × número de ações em circulação; (2) Índice de Endividamento Total = considera todas as dívidas de curto e longo prazo; (3) Margem Líquida = Lucro Líquido / Receita Líquida de Vendas; (1) Índice de Liquidez Seca = liquidez corrente excluindo estoques. Sequência correta: 4, 2, 3 e 1 (alternativa C).',
    },
    {
      id: 'sim1-q40',
      numero: 40,
      subjectId: 'contabilidade-geral',
      topicId: 'top-estrutura-conceitual',
      sectionId: 'ec-qualidades',
      enunciado:
        'Um analista preparou a análise horizontal de cinco anos do balanço patrimonial de uma sociedade empresária.\nEste posicionamento vincula-se, na essência, à seguinte característica qualitativa de melhoria de informações financeiras úteis:',
      alternativas: [
        { letra: 'A', texto: 'materialidade.' },
        { letra: 'B', texto: 'tempestividade.' },
        { letra: 'C', texto: 'verificabilidade.' },
        { letra: 'D', texto: 'comparabilidade.' },
      ],
      gabarito: 'D',
      explicacao:
        'A análise horizontal compara a evolução das contas patrimoniais ao longo de vários períodos consecutivos (série histórica de 5 anos), apoiando-se diretamente na característica qualitativa de melhoria chamada comparabilidade (NBC TG Estrutura Conceitual, itens 2.24–2.29).',
    },
    {
      id: 'sim1-q41',
      numero: 41,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Em relação aos atos permitidos ao contador, de acordo com a NBC PG 01 – Código de Ética Profissional do Contador, analise as afirmativas a seguir:\n\nI. Transferir o contrato de serviços a seu cargo a outro profissional, com a anuência do cliente por escrito.\nII. Transferir, parcialmente, a execução dos serviços a seu cargo a outro profissional, mantendo como sua a responsabilidade técnica.\nIII. Indicar, em qualquer modalidade ou veículo de comunicação, títulos, especializações, serviços oferecidos, trabalhos realizados e a relação de clientes, esta quando autorizada por estes.\n\nDe acordo com a norma, é permitido ao contador o que se afirma em:',
      alternativas: [
        { letra: 'A', texto: 'I, somente.' },
        { letra: 'B', texto: 'II, somente.' },
        { letra: 'C', texto: 'I e II, somente.' },
        { letra: 'D', texto: 'I, II e III.' },
      ],
      gabarito: 'D',
      explicacao:
        'Todas as três afirmativas reproduzem literalmente permissões expressas do item 6 da NBC PG 01: transferir contrato com anuência por escrito do cliente (I), transferir parcialmente a execução mantendo a responsabilidade técnica (II) e divulgar títulos, especializações, serviços, trabalhos realizados e relação de clientes quando autorizada por estes (III).',
    },
    {
      id: 'sim1-q42',
      numero: 42,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-sancoes-epc',
      enunciado:
        'De acordo com a NBC PG 01 – Código de Ética Profissional do Contador, a transgressão de preceito da norma constitui infração ética, sancionada, segundo a gravidade.\nNa aplicação das sanções éticas, analise os itens a seguir.\n\nI. Aplicação de salvaguardas.\nII. Punição ética anterior transitada em julgado.\nIII. Prestação de serviços relevantes à Contabilidade.\nIV. Ação desenvolvida em defesa de prerrogativa profissional.\nV. Ação ou omissão que macule publicamente a imagem do contador.\n\nNa aplicação das sanções éticas, devem ser consideradas como atenuantes,',
      alternativas: [
        { letra: 'A', texto: 'I e IV, apenas.' },
        { letra: 'B', texto: 'III e IV, apenas.' },
        { letra: 'C', texto: 'I, II e III, apenas.' },
        { letra: 'D', texto: 'I, III e IV, apenas.' },
      ],
      gabarito: 'D',
      explicacao:
        'Segundo o item 21 da NBC PG 01, são atenuantes: ação desenvolvida em defesa de prerrogativa profissional (IV), ausência de punição ética anterior, prestação de serviços relevantes à Contabilidade (III) e aplicação de salvaguardas (I). Já os itens II (punição anterior transitada em julgado) e V (macular publicamente a imagem do contador) são agravantes (item 22).',
    },
    {
      id: 'sim1-q43',
      numero: 43,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'De acordo com a NBC PG 01 – Código de Ética Profissional do Contador, entre os deveres do contador está guardar sigilo sobre o que souber em razão do exercício profissional, inclusive no âmbito do serviço público, ressalvados os casos previstos em lei ou quando',
      alternativas: [
        { letra: 'A', texto: 'representar vantagem monetária.' },
        { letra: 'B', texto: 'for solicitado por autoridades competentes.' },
        { letra: 'C', texto: 'não houver cláusula específica em contrato.' },
        { letra: 'D', texto: 'julgar que não irá prejudicar as partes envolvidas.' },
      ],
      gabarito: 'B',
      explicacao:
        'De acordo com a NBC PG 01 (item 4, alínea "d"), é dever do contador guardar sigilo sobre o que souber em razão do exercício profissional, inclusive no âmbito do serviço público, ressalvados os casos previstos em lei ou quando solicitado por autoridades competentes, entre estas os Conselhos Federal e Regionais de Contabilidade (alternativa B).',
    },
    {
      id: 'sim1-q44',
      numero: 44,
      subjectId: 'etica-legislacao',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
      enunciado:
        'Uma entidade oferece um encargo profissional a um contador.\nO profissional antes responsável pelo encargo desistiu do mesmo para preservar os interesses da classe. Foi verificado que as condições que ditaram o procedimento permanecem.\nDe acordo com a NBC PG 01 – Código de Ética Profissional do Contador, o contador que recebeu a proposta deve',
      alternativas: [
        { letra: 'A', texto: 'abster-se da aceitação.' },
        { letra: 'B', texto: 'denunciar a entidade aos órgãos reguladores.' },
        {
          letra: 'C',
          texto: 'aceitar, sem comunicar o profissional que antes ocupava o cargo.',
        },
        {
          letra: 'D',
          texto:
            'aceitar, após informar por escrito ao profissional que antes ocupava o cargo.',
        },
      ],
      gabarito: 'A',
      explicacao:
        'Conforme a NBC PG 01 (item 17), o contador deve abster-se da aceitação de encargo profissional em substituição a colega que dele tenha desistido para preservar a dignidade ou os interesses da profissão ou da classe, desde que permaneçam as mesmas condições que ditaram o referido procedimento (alternativa A).',
    },
    {
      id: 'sim1-q45',
      numero: 45,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'De acordo com a NBC TA 240 (R1) – Responsabilidade do Auditor em Relação à Fraude, no Contexto da Auditoria de Demonstrações Contábeis, a principal responsabilidade pela prevenção e detecção de fraude em uma entidade é',
      alternativas: [
        { letra: 'A', texto: 'dos auditores.' },
        { letra: 'B', texto: 'dos auditores e das entidades reguladoras.' },
        {
          letra: 'C',
          texto: 'da administração da entidade e das entidades reguladoras.',
        },
        {
          letra: 'D',
          texto:
            'dos responsáveis pela governança da entidade e da sua administração.',
        },
      ],
      gabarito: 'D',
      explicacao:
        'Nos termos literais do item 4 da NBC TA 240 (R1), a principal responsabilidade pela prevenção e detecção da fraude é dos responsáveis pela governança da entidade e da sua administração (D). Ao auditor cabe obter segurança razoável de que as demonstrações contábeis como um todo estão livres de distorção relevante, independentemente se causada por fraude ou erro.',
    },
    {
      id: 'sim1-q46',
      numero: 46,
      subjectId: 'auditoria-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'auditoria-objetivo-evidencia',
      enunciado:
        'Como parte dos procedimentos planejados para um trabalho de auditoria, um auditor interno acompanhou, in loco e sem agendamento prévio, uma comissão de servidores de uma entidade pública executando as atividades associadas ao recebimento de bens e materiais adquiridos pela entidade. Ao final de cada período de acompanhamento, o auditor interno registrou se as atividades foram desempenhadas de acordo com os padrões definidos. Esse procedimento realizado pelo auditor corresponde a um(a):',
      alternativas: [
        { letra: 'A', texto: 'indagação;' },
        { letra: 'B', texto: 'observação;' },
        { letra: 'C', texto: 'inspeção física;' },
        { letra: 'D', texto: 'reexecução de atividades.' },
      ],
      gabarito: 'B',
      explicacao:
        'Segundo a NBC TA 500 (Evidência de Auditoria, item A17), a observação consiste no exame de processo ou procedimento executado por outros — exatamente o que fez o auditor ao acompanhar presencialmente a comissão executando o recebimento de bens (alternativa B).',
    },
    {
      id: 'sim1-q47',
      numero: 47,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'A NBC PP 01 – Perito Contábil apresenta diversos termos e os conceitos atribuídos a cada um.\nÀ luz da referida norma, e marque V para as afirmativas verdadeiras e F para as falsas.\n\n( ) Perito oficial: é nomeado pelo juiz, árbitro, autoridade pública ou privada para exercício da perícia contábil.\n( ) Perito-assistente: é o contador, regularmente registrado em Conselho Regional de Contabilidade, que exerce a atividade pericial de forma pessoal, devendo ser profundo conhecedor, por suas qualidades e experiências, da matéria periciada.\n( ) Perito do juízo: é o investido na função por lei e pertencente a órgão especial do Estado destinado, exclusivamente, a produzir perícias e que exerce a atividade por profissão.\n( ) Perito: é o contratado e indicado pela parte em perícias contábeis.\n\nA sequência está correta em',
      alternativas: [
        { letra: 'A', texto: 'F, F, F, F.' },
        { letra: 'B', texto: 'V, F, V, F.' },
        { letra: 'C', texto: 'F, V, F, V.' },
        { letra: 'D', texto: 'F, V, V, V.' },
      ],
      gabarito: 'A',
      explicacao:
        'Todas as quatro definições da NBC PP 01 (R1) foram trocadas entre si: (1ª — F) a definição apresentada é de Perito do juízo (Perito oficial é o investido por lei em órgão especial do Estado); (2ª — F) a definição apresentada é de Perito (em sentido amplo); (3ª — F) a definição apresentada é de Perito oficial; (4ª — F) a definição apresentada é de Perito-assistente. Portanto, a sequência correta é F, F, F, F (alternativa A).',
    },
    {
      id: 'sim1-q48',
      numero: 48,
      subjectId: 'pericia-contabil',
      topicId: 'top-auditoria-pericia',
      sectionId: 'pericia-nbctp-nbcpp',
      enunciado:
        'De acordo com a NBC PP 01 – PERITO CONTÁBIL, a respeito de suspeição e impedimento legal, julgue os itens a seguir como Verdadeiros (V) ou Falsos (F) e, em seguida, assinale a opção CORRETA.\n\nI. O perito do juízo ou assistente deve declarar-se suspeito quando, após nomeado ou contratado, verificar a ocorrência de situações que venham suscitar suspeição em função da sua imparcialidade ou independência e, dessa maneira, comprometer o resultado do seu trabalho em relação à decisão.\nII. O perito deve declarar-se suspeito apenas nos casos previstos da NBC PP 01 – PERITO CONTÁBIL, não sendo possível declarar-se suspeito por motivo íntimo.\nIII. São exemplos de casos de suspeição a que está sujeito o perito do juízo: ser amigo íntimo ou inimigo capital de qualquer das partes.\n\nA sequência CORRETA é:',
      alternativas: [
        { letra: 'A', texto: 'F, F, V.' },
        { letra: 'B', texto: 'F, V, F.' },
        { letra: 'C', texto: 'V, F, V.' },
        { letra: 'D', texto: 'V, V, F.' },
      ],
      gabarito: 'C',
      explicacao:
        'Conforme a NBC PP 01 (R1, itens 21 a 23): o item I é verdadeiro (dever de declarar suspeição ao identificar situação que comprometa imparcialidade/independência); o item II é falso, pois a norma permite expressamente que o perito se declare suspeito por motivo íntimo; e o item III é verdadeiro, pois amizade íntima ou inimizade capital com qualquer das partes são casos clássicos de suspeição. Sequência: V, F, V (alternativa C).',
    },
    {
      id: 'sim1-q49',
      numero: 49,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        '“Se você escolher a cidade como local de residência, você deve estar preparado para escutar a bela música das buzinas e a respirar um ar saudável, enriquecido de fumaça de todas as espécies. Por outro lado, viver no campo é benéfico porque isso permite que você se aproxime da natureza, que escute os belos cantos dos pássaros, sem contar a solidariedade dos vizinhos em caso de aborrecimento ou doença.”\n\nSobre esse segmento textual, é correto afirmar que:',
      alternativas: [
        {
          letra: 'A',
          texto:
            'a tese defendida no texto é a de que a vida no campo e na cidade apresentam diferentes vantagens;',
        },
        {
          letra: 'B',
          texto:
            'o conector “Por outro lado”, empregado entre os dois principais segmentos do texto, indica semelhança entre a vida na cidade e a vida no campo;',
        },
        {
          letra: 'C',
          texto:
            'o processo utilizado pelo argumentador na desvalorização da vida na cidade é a ironia;',
        },
        {
          letra: 'D',
          texto:
            'os argumentos utilizados na defesa da tese pelo argumentador se apoiam em valores humanos, sociais e econômicos;',
        },
      ],
      gabarito: 'C',
      explicacao:
        'As expressões "bela música das buzinas" e "ar saudável, enriquecido de fumaça de todas as espécies" dizem literalmente o oposto do que pretendem significar, caracterizando ironia para criticar a vida urbana (C). "Por outro lado" marca contraste/oposição (invalida B), o texto defende apenas a vida no campo (invalida A) e não apresenta argumentos econômicos (invalida D).',
    },
    {
      id: 'sim1-q50',
      numero: 50,
      subjectId: 'direito-matematica-portugues',
      topicId: 'top-direito-mat-port',
      sectionId: 'portugues-fgv',
      enunciado:
        'Observe o seguinte texto de uma autora inglesa.\n“A aristocracia numa república é como um frango cuja cabeça foi cortada: pode até correr com vivacidade de um lado para outro, mas na verdade está morto.”\n\nSobre a estrutura ou significação do texto acima, assinale a afirmativa incorreta.',
      alternativas: [
        {
          letra: 'A',
          texto:
            'O pensamento desse texto se apoia argumentativamente numa analogia.',
        },
        {
          letra: 'B',
          texto:
            'A crítica central feita à aristocracia nesse texto é a sua hipocrisia social.',
        },
        {
          letra: 'C',
          texto:
            'A forma passiva “foi cortada” poderia ser adequadamente substituída por “se cortou”.',
        },
        {
          letra: 'D',
          texto:
            'O emprego da conjunção “mas” mostra uma oposição entre elementos das duas últimas frases do texto.',
        },
      ],
      gabarito: 'B',
      explicacao:
        'A analogia do frango sem cabeça critica a ausência de sentido, poder efetivo e vitalidade real da aristocracia dentro de um regime republicano (ela parece agir com vivacidade, mas está politicamente morta), e não sua "hipocrisia social" — logo, a alternativa B é a afirmativa incorreta pedida pelo enunciado. As demais (analogia em A, passiva analítica para sintética em C e oposição com "mas" em D) estão corretas.',
    },
  ],
};
