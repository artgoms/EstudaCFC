import { ExternalSourceResource, OfficialPdfResource } from '../types/study';

export interface EditalTimelineItem {
  evento: string;
  dataPrevista: string;
  destaque?: boolean;
}

export interface EditalHighlightItem {
  id: string;
  titulo: string;
  referenciaEdital: string;
  normaBase: string;
  resumoFactual: string;
  topicId: string;
  sectionId?: string;
}

export interface SecondaryBookletPdf {
  edicao: string;
  tipo: string;
  url: string;
}

/**
 * Dados 100% auditados do Edital nº 03/2026 (disponibilizado em 05/10/2026 no site do CFC e da FGV).
 * Nenhuma informação ou data foi inventada: todos os campos provêm diretamente do PDF oficial anexado.
 */
export const EDITAL_2026_3_INFO = {
  numero: 'Edital nº 03/2026',
  orgao: 'Conselho Federal de Contabilidade (CFC)',
  banca: 'Fundação Getulio Vargas (FGV Conhecimento)',
  dataPublicacao: '05/10/2026',
  dataProva: '13/12/2026',
  horarioProva: '10h00 às 14h00 (horário oficial de Brasília/DF)',
  fechamentoPortoes: '09h30 (30 minutos antes do início)',
  taxaInscricao: 'R$ 199,00',
  totalQuestoes: 50,
  alternativasPorQuestao: '4 opções (A, B, C e D)',
  criterioAprovacao: 'Mínimo de 50% de acertos (25 pontos)',
  permanenciaMinima: '90 minutos após o início da prova',
  saidaComCaderno: 'Nos últimos 30 minutos anteriores ao término',
  regraVigenciaNormas:
    'Legislações, normas e resoluções vigentes até 90 dias antes da data da prova (item 6.11).',
  regraAnulacao:
    'Em hipótese alguma a prova deixará de valer 50 pontos; questão anulada pontua para todos os examinandos (itens 6.30 e 6.31).',
  elegibilidade:
    'Bacharéis em Ciências Contábeis e estudantes regularmente matriculados a partir do 5º semestre (item 1.4).',
  siteOficial: 'https://conhecimento.fgv.br/exames/cfc/2026.3',
  emailContato: 'examecfc@fgv.br',
  telefoneContato: '0800 591 3078',
  pdfUrl: '/assets/aistudio/cfc-edital-2026.3-05.10.2026_ac705869.pdf',
  calculadorasRecomendadas: [
    'HP 12C',
    'Casio FX 82MS',
    'KK-82MS-D',
    'Casio HR 8RC',
    'Dotad CCD-1501 DX208',
    'Casio FX-82ES Plus',
    'ECOODA EC-82MS',
  ],
  disciplinasOficiaisItem68: [
    'Língua Portuguesa Aplicada',
    'Matemática Financeira e Estatística',
    'Noções de Direito e Legislação Aplicada',
    'Legislação e Ética Profissional',
    'Teoria da Contabilidade',
    'Princípios de Contabilidade e Normas Brasileiras de Contabilidade',
    'Contabilidade Geral',
    'Contabilidade de Custos',
    'Contabilidade Gerencial',
    'Contabilidade Aplicada ao Setor Público',
    'Controladoria',
    'Auditoria Contábil',
    'Perícia Contábil',
  ],
  cronogramaAnexoIV: [
    { evento: 'Publicação do Edital nº 03/2026', dataPrevista: '05/10/2026' },
    { evento: 'Período de Inscrições', dataPrevista: '05/10/2026 a 30/10/2026' },
    { evento: 'Solicitação de Isenção da Taxa (CadÚnico)', dataPrevista: '05/10/2026 a 07/10/2026' },
    { evento: 'Resultado preliminar da Isenção', dataPrevista: '20/10/2026' },
    { evento: 'Recurso contra indeferimento da Isenção', dataPrevista: '21/10/2026 a 22/10/2026' },
    { evento: 'Resultado definitivo da Isenção após recurso', dataPrevista: '30/10/2026' },
    { evento: 'Prazo máximo para pagamento do boleto', dataPrevista: '03/11/2026' },
    { evento: 'Divulgação dos locais de prova (CCI)', dataPrevista: '07/12/2026' },
    { evento: 'Aplicação da Prova Objetiva (10h às 14h)', dataPrevista: '13/12/2026', destaque: true },
    { evento: 'Divulgação do Gabarito Preliminar', dataPrevista: '14/12/2026' },
    { evento: 'Prazo para recursos contra o Gabarito Preliminar (12h de 15/12 às 12h de 17/12)', dataPrevista: '15/12/2026 a 17/12/2026' },
    { evento: 'Resultado dos recursos, Gabarito Definitivo e Resultado Final', dataPrevista: 'Até 45 dias após a prova' },
  ] as EditalTimelineItem[],
  novidadesEdital20263: [
    {
      id: 'nov-sustentabilidade',
      titulo: 'Divulgações de Sustentabilidade e Clima',
      referenciaEdital: 'Anexo II · Item 10.C (pág. 29)',
      normaBase: 'NBC TDS 01 (IFRS S1) e NBC TDS 02 (IFRS S2)',
      resumoFactual:
        'Exige os requisitos gerais de divulgação financeira relacionada à sustentabilidade (4 pilares: Governança, Estratégia, Gestão de Riscos e Métricas/Metas) e divulgações relacionadas ao clima (riscos físicos e de transição).',
      topicId: 'top-novidades-edital-2026-3',
      sectionId: 'edital26-sustentabilidade-clima',
    },
    {
      id: 'nov-tas-5000',
      titulo: 'Asseguração de Relatórios de Sustentabilidade',
      referenciaEdital: 'Anexo II · Item 11.K (pág. 31)',
      normaBase: 'NBC TAS 5000 (ISSA 5000) e NBC TI 01',
      resumoFactual:
        'Inclui expressamente na Auditoria Contábil a norma de asseguração de relatórios de sustentabilidade, relato integrado e correlatos (asseguração limitada e razoável), convergida aos padrões internacionais.',
      topicId: 'top-novidades-edital-2026-3',
      sectionId: 'edital26-sustentabilidade-clima',
    },
    {
      id: 'nov-reforma-tributaria',
      titulo: 'Reforma Tributária sobre o Consumo',
      referenciaEdital: 'Anexo II · Item 6.D (pág. 28)',
      normaBase: 'Lei Complementar nº 214/2025',
      resumoFactual:
        'Cobra expressamente a instituição do IBS (Estados/DF/Municípios — substitui ICMS e ISS), da CBS (União — substitui PIS e Cofins), do Imposto Seletivo (IS) e a criação do Comitê Gestor do IBS.',
      topicId: 'top-novidades-edital-2026-3',
      sectionId: 'edital26-reforma-tributaria',
    },
    {
      id: 'nov-pericia-itp01',
      titulo: 'Apuração de Haveres e Espécies de Lides Periciais',
      referenciaEdital: 'Anexo II · Itens 12.D e 12.E (pág. 31)',
      normaBase: 'ITP 01 · NBC TP 01 · NBC PP 01 · CPC',
      resumoFactual:
        'Detalha a perícia em dissolução parcial de sociedades (apuração de haveres, balanço especial e balanço de determinação pela ITP 01) além de lides bancárias, desapropriação, inventário/tutela/curatela, trabalhistas, condominiais e tributárias.',
      topicId: 'top-novidades-edital-2026-3',
      sectionId: 'edital26-pericia-haveres-mcasp11',
    },
    {
      id: 'nov-mcasp-11',
      titulo: 'MCASP 11ª Edição e Novas NBC TSPs',
      referenciaEdital: 'Anexo II · Item 3 (págs. 24–26)',
      normaBase: 'MCASP 11ª ed. (2025) · Portarias STN/SOF 23/2023, STN/SRPC 22/2023 e STN/MF 1.568/2023',
      resumoFactual:
        'Adota expressamente a 11ª edição do MCASP (válida a partir do exercício de 2025), incorporando NBC TSP de Benefícios Sociais, Instrumentos Financeiros, Mensuração, Arrendamentos, Concessões, Ativo Biológico e PPI/POPP.',
      topicId: 'top-novidades-edital-2026-3',
      sectionId: 'edital26-pericia-haveres-mcasp11',
    },
    {
      id: 'nov-etica-normas',
      titulo: 'Arcabouço Completo de Ética e Organização dos Conselhos',
      referenciaEdital: 'Anexo II · Itens 9.B e 9.C (págs. 28–29)',
      normaBase: 'NBC PG 01, 12, 100, 200, 300 · NBC PA 400 · NBC PO 900 · Res. CFC 1.612/2021',
      resumoFactual:
        'Além do Código de Ética (NBC PG 01) e da EPC (NBC PG 12), explicita o Regulamento Geral dos Conselhos de Contabilidade (Resolução CFC nº 1.612/2021), o Decreto-Lei nº 9.295/1946 e o Decreto-Lei nº 1.040/1969.',
      topicId: 'top-etica-epc',
      sectionId: 'etica-deveres-vedacoes',
    },
  ] as EditalHighlightItem[],
};

/**
 * Todos os PDFs principais presentes no projeto (/public/assets/aistudio/),
 * de onde foram extraídos o edital, os enunciados, os gabaritos definitivos e os referenciais de estudo.
 */
export const CFC_OFFICIAL_PDFS: OfficialPdfResource[] = [
  {
    id: 'pdf-edital-cfc-2026-3',
    titulo: 'Edital Oficial CFC nº 03/2026 (Completo · 33 páginas)',
    categoria: 'Edital Oficial',
    edicao: 'Edição 03/2026 · Publicado em 05/10/2026',
    url: '/assets/aistudio/cfc-edital-2026.3-05.10.2026_ac705869.pdf',
    origemResumo:
      'Fonte oficial do cronograma (Anexo IV), regras de aplicação, calculadoras recomendadas (item 7.18.11.1), cidades (Anexo I) e conteúdo programático completo (Anexo II).',
  },
  {
    id: 'pdf-cfc-2026-2-prova',
    titulo: 'Prova CFC 2026.2 — Tipo 1 (Branca)',
    categoria: 'Prova Oficial',
    edicao: 'Edital 02/2026 · FGV',
    url: '/assets/aistudio/contador-cns001-tipo-1_7bd84458.pdf',
    origemResumo:
      'Caderno oficial com as 50 questões integrais (incluindo tabelas de Custos, Estoque e DFC) integradas ao simulado CFC 2026.2 e à estatística de incidência.',
  },
  {
    id: 'pdf-cfc-2026-2-gab',
    titulo: 'Gabarito Definitivo CFC 2026.2',
    categoria: 'Gabarito Definitivo',
    edicao: 'Edital 02/2026 · FGV',
    url: '/assets/aistudio/conselho-federal-de-contabilidade-cfc-exame-de-suficiencia-022026_d50e076f.pdf',
    origemResumo:
      'Gabarito definitivo oficial dos Tipos 1 a 4 da edição 2026.2 (incluindo alteração definitiva da Q32 do Tipo 1 para C).',
  },
  {
    id: 'pdf-cfc-2025-1-prova',
    titulo: 'Prova CFC 2025.1 — Tipo 1 (Branca)',
    categoria: 'Prova Oficial',
    edicao: 'Edital 01/2025 · FGV',
    url: '/assets/aistudio/cfc20251t01_dcb07125.pdf',
    origemResumo:
      'Caderno oficial com as 50 questões integrais da edição 2025.1 integradas ao simulado e ao levantamento de incidência.',
  },
  {
    id: 'pdf-cfc-2025-1-gab',
    titulo: 'Gabarito Definitivo CFC 2025.1',
    categoria: 'Gabarito Definitivo',
    edicao: 'Edital 01/2025 · FGV',
    url: '/assets/aistudio/gabaritodefinitivocfc2025_1_v2_0_0749b277.pdf',
    origemResumo:
      'Gabarito definitivo oficial da edição 2025.1 (incluindo anulação oficial das questões 2 e 10 do Tipo 1).',
  },
  {
    id: 'pdf-cfc-2024-1-rs-prova',
    titulo: 'Prova CFC 2024.1 Reaplicação RS — Tipo 1',
    categoria: 'Prova Oficial',
    edicao: 'Edital 01/2024 RS · FGV',
    url: '/assets/aistudio/contadorcns001-tipo-1_0_4f58ce52.pdf',
    origemResumo:
      'Caderno oficial da reaplicação no Rio Grande do Sul (50 questões integrais) incorporado ao simulado e às estatísticas.',
  },
  {
    id: 'pdf-cfc-2024-1-rs-gab',
    titulo: 'Gabarito Definitivo CFC 2024.1 RS',
    categoria: 'Gabarito Definitivo',
    edicao: 'Edital 01/2024 RS · FGV',
    url: '/assets/aistudio/cfc-2401-rs-gabarito-definitivo_ab65db26.pdf',
    origemResumo:
      'Gabarito definitivo oficial dos 4 tipos de caderno da reaplicação CFC 2024.1 RS.',
  },
  {
    id: 'pdf-cfc-2024-1-prova',
    titulo: 'Prova CFC 2024.1 Nacional — Tipo 1 (Branca)',
    categoria: 'Prova Oficial',
    edicao: 'Edital 01/2024 · FGV',
    url: '/assets/aistudio/contadorcns001-tipo-1_ddbde682.pdf',
    origemResumo:
      'Caderno oficial da primeira edição aplicada pela FGV (50 questões integrais, com tabelas de probabilidade, LPA, custo-padrão, balanço e fator limitante).',
  },
  {
    id: 'pdf-cfc-2024-1-gab',
    titulo: 'Gabarito Definitivo CFC 2024.1 Nacional',
    categoria: 'Gabarito Definitivo',
    edicao: 'Edital 01/2024 · FGV',
    url: '/assets/aistudio/cfc-gabarito-definitivo_e381bcb3.pdf',
    origemResumo:
      'Gabarito definitivo oficial da edição 2024.1 Nacional (incluindo alteração definitiva da Q4 do Tipo 1 para B).',
  },
  {
    id: 'pdf-prova-comentada-2024-1',
    titulo: 'Prova Comentada CFC 2024.1',
    categoria: 'Material Comentado',
    edicao: 'Material Complementar PDF',
    url: '/assets/aistudio/Prova-comentada_59c7531e.pdf',
    origemResumo:
      'Material de apoio em PDF com comentários às questões da edição 2024.1, disponibilizado para consulta complementar.',
  },
  {
    id: 'pdf-simulado-1-2026-3-caderno',
    titulo: 'Simulado 1 — CFC 2026.3 (Caderno de Prova · 50 questões A–D)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV (27 páginas)',
    url: '/assets/aistudio/Caderno_de_Prova___Simulado_1_-_2026.3_bb9b2abb.pdf',
    origemResumo:
      'Integrado integralmente como simulado interativo na aba Provas (50 questões inéditas direcionadas ao Edital nº 03/2026, com correção automática, comentários auditados e link direto para a teoria).',
  },
  {
    id: 'pdf-simulado-1-2026-3-comentada',
    titulo: 'Simulado 1 — CFC 2026.3 (Simulado Comentado e Gabarito · 61 páginas)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Simulado_Comentado_Exame_CFC_2026.3_b7279030.pdf',
    origemResumo:
      'Versão comentada com quadro oficial de gabarito (pág. 61) utilizada na auditoria das 50 questões (com correções técnicas nos comentários da Q7 e Q27 no app).',
  },
  {
    id: 'pdf-simulado-2-2026-2-caderno',
    titulo: 'Simulado 2 — CFC 2026.2 (Caderno de Questões · 50 questões A–D)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV (15 páginas)',
    url: '/assets/aistudio/Caderno_Simulado_2_-_2026.2_c8447994.pdf',
    origemResumo:
      'Integrado integralmente como simulado interativo na aba Provas (50 questões atualizadas para o edital 2026 com tabela estruturada na Q33, correção automática e comentários técnicos auditados).',
  },
  {
    id: 'pdf-simulado-2-2026-2-comentada',
    titulo: 'Simulado 2 — CFC 2026.2 (Prova Comentada · 55 páginas)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Prova_Comentada_-_Simulado_2_-_2026.2_882ba6ec.pdf',
    origemResumo:
      'Versão comentada completa com gabarito final (pág. 55) vinculada diretamente ao Simulado 2 CFC 2026.2 na aba Provas (100% aderente ao gabarito interativo).',
  },
  {
    id: 'pdf-simulado-2-2026-2-gabarito',
    titulo: 'Simulado 2 — CFC 2026.2 (Gabarito Oficial · Q1 a Q50)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Gabarito_Simulado_2_-_2026.2_4cdd9bc0.pdf',
    origemResumo:
      'Folha oficial de gabarito das 50 questões do Simulado 2 CFC 2026.2, integralmente conferida e validada no simulado interativo da aba Provas.',
  },
  {
    id: 'pdf-simulado-1-2026-2-caderno',
    titulo: 'Simulado 1 — CFC 2026.2 (Caderno de Questões · 50 questões A–D)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV (16 páginas)',
    url: '/assets/aistudio/Caderno_Simulado_1___2026.2_a5458884.pdf',
    origemResumo:
      'Integrado integralmente como simulado interativo na aba Provas (50 questões objetivas A–D com tabelas estruturadas na Q30 e Q32, Reforma Tributária LC 214/2025 na Q7 e comentários auditados).',
  },
  {
    id: 'pdf-simulado-1-2026-2-gabarito',
    titulo: 'Simulado 1 — CFC 2026.2 (Gabarito Oficial · Q1 a Q50)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Gabarito_Simulado_1_2026.2_0a23674f.pdf',
    origemResumo:
      'Folha oficial de gabarito das 50 questões do Simulado 1 CFC 2026.2, validada 100% no simulado interativo da aba Provas.',
  },
  {
    id: 'pdf-simulado-1-2026-1-caderno',
    titulo: 'Simulado 1 — CFC 2026.1 (Caderno de Questões · 50 questões A–D)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV (15 páginas)',
    url: '/assets/aistudio/CADERNO_SIMULADO_1_2026.1_758762f9.pdf',
    origemResumo:
      'Integrado integralmente como simulado interativo na aba Provas (50 questões objetivas A–D no padrão FGV, com correção automática, comentários auditados e link direto para a teoria).',
  },
  {
    id: 'pdf-simulado-1-2026-1-gabarito',
    titulo: 'Simulado 1 — CFC 2026.1 (Gabarito Oficial · Q1 a Q50)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Gabarito_Simulado_1_2026.1_25f96c63.pdf',
    origemResumo:
      'Folha oficial de gabarito das 50 questões do Simulado 1 CFC 2026.1, 100% conferida e vinculada ao simulado interativo na aba Provas.',
  },
  {
    id: 'pdf-simulado-1-2026-1-comentada',
    titulo: 'Simulado 1 — CFC 2026.1 (Prova Comentada e Gabarito · 63 páginas)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Prova-comentada-Simulado-1-2026.1_-_Final_67fb12e6.pdf',
    origemResumo:
      'Versão comentada com quadro oficial de gabarito (pág. 63) vinculada ao Simulado 1 CFC 2026.1 na aba Provas (com correção técnica nos comentários da Q1 e da Q16 no app).',
  },
  {
    id: 'pdf-simulado-2-2025-2-caderno',
    titulo: 'Simulado 2 — CFC 2025.2 (Caderno de Questões · 50 questões A–D)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV (14 páginas)',
    url: '/assets/aistudio/CADERNO_SIMULADO_2_2025.2_f339fe5b.pdf',
    origemResumo:
      'Integrado integralmente como simulado interativo na aba Provas (50 questões objetivas A–D com tabela estruturada na Q48, correção automática e comentários técnicos auditados).',
  },
  {
    id: 'pdf-simulado-2-2025-2-comentada',
    titulo: 'Simulado 2 — CFC 2025.2 (Prova Comentada · 64 páginas)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Prova-comentada-Simulado-2-2025.2_10e8ff0f.pdf',
    origemResumo:
      'Versão comentada do Simulado 2 CFC 2025.2 utilizada na conferência das 50 questões (com refinamento técnico nos comentários da Q7, Q31 e Q48).',
  },
  {
    id: 'pdf-simulado-2-2025-2-gabarito',
    titulo: 'Simulado 2 — CFC 2025.2 (Gabarito Oficial · Q1 a Q50)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Gabarito_Simulado_2_2025.2_795e9af5.pdf',
    origemResumo:
      'Folha oficial de gabarito das 50 questões do Simulado 2 CFC 2025.2 usada na validação do simulado interativo na aba Provas.',
  },
  {
    id: 'pdf-simulado-1-2025-2-caderno',
    titulo: 'Simulado 1 — CFC 2025.2 (Caderno de Questões · 50 questões A–D)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV (15 páginas)',
    url: '/assets/aistudio/CADERNO_SIMULADO_1_2025.2_7fe0e4f3.pdf',
    origemResumo:
      'Integrado integralmente como simulado interativo na aba Provas (50 questões objetivas A–D com tabelas estruturadas nas Q2 e Q4, correção automática e comentários técnicos auditados).',
  },
  {
    id: 'pdf-simulado-1-2025-2-comentada',
    titulo: 'Simulado 1 — CFC 2025.2 (Prova Comentada · 64 páginas)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Prova-comentada-Simulado-1-2025.2_fe804fbc.pdf',
    origemResumo:
      'Versão comentada do Simulado 1 CFC 2025.2 usada na conferência técnica das 50 questões (com correções de enunciado/cálculo aplicadas no app nas Q12, Q33, Q42 e Q45).',
  },
  {
    id: 'pdf-simulado-1-2025-2-gabarito',
    titulo: 'Simulado 1 — CFC 2025.2 (Gabarito Oficial · Q1 a Q50)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Gabarito_Simulado_1_2025.2_7103e6b8.pdf',
    origemResumo:
      'Folha oficial de gabarito das 50 questões do Simulado 1 CFC 2025.2, 100% validada no simulado interativo da aba Provas.',
  },
  {
    id: 'pdf-simulado-2-2025-1-caderno',
    titulo: 'Simulado 2 — CFC 2025.1 (Caderno de Questões · 50 questões A–D)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/CADERNO_SIMULADO_2_2025.1_34d2075a.pdf',
    origemResumo:
      'Integrado integralmente como simulado interativo na aba Provas (50 questões objetivas A–D com tabelas estruturadas na Q24 e Q29, correção automática e comentários técnicos auditados).',
  },
  {
    id: 'pdf-simulado-2-2025-1-comentada',
    titulo: 'Simulado 2 — CFC 2025.1 (Prova Comentada · 73 páginas)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Prova-comentada-Simulado_2_2025.1_56cb0789.pdf',
    origemResumo:
      'Versão comentada do Simulado 2 CFC 2025.1 utilizada na auditoria das 50 questões (com correções de cálculo e gabarito aplicadas no app nas Q5, Q7, Q14, Q15, Q20 e Q45).',
  },
  {
    id: 'pdf-simulado-2-2025-1-gabarito',
    titulo: 'Simulado 2 — CFC 2025.1 (Gabarito Oficial · Q1 a Q50)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Gabarito_Simulado_2_5b4c316c.pdf',
    origemResumo:
      'Folha oficial de gabarito das 50 questões do Simulado 2 CFC 2025.1 usada na validação do gabarito interativo na aba Provas.',
  },
  {
    id: 'pdf-simulado-1-2025-1-caderno',
    titulo: 'Simulado 1 — CFC 2025.1 (Caderno de Questões · 50 questões A–D)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV (14 páginas)',
    url: '/assets/aistudio/CADERNO_SIMULADO_2025.1_f13432cf.pdf',
    origemResumo:
      'Integrado integralmente como simulado interativo na aba Provas (50 questões objetivas A–D com tabelas estruturadas na Q18 e Q32, correção automática e comentários técnicos auditados).',
  },
  {
    id: 'pdf-simulado-1-2025-1-correcao',
    titulo: 'Simulado 1 — CFC 2025.1 (Correção e Gabarito · 57 páginas)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/CORRECAO_SIMULADO_2025.1_2c403ed4.pdf',
    origemResumo:
      'Arquivo oficial de correção e gabarito (Q1 a Q50) do Simulado 1 CFC 2025.1, auditado na conversão interativa (incluindo correção da errata tipográfica na Q15 de C para D).',
  },
  {
    id: 'pdf-simulado-1-2024-2-caderno',
    titulo: 'Simulado 1 — CFC 2024.2 (Caderno de Questões · 50 questões A–D)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Simulado_1_CFC_2024.2_9d0b8d9d.pdf',
    origemResumo:
      'Integrado integralmente como simulado interativo na aba Provas (50 questões objetivas A–D com correção automática, comentários auditados e link direto para a teoria).',
  },
  {
    id: 'pdf-simulado-1-2024-2-comentada',
    titulo: 'Simulado 1 — CFC 2024.2 (Prova Comentada · 34 páginas)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Prova-comentada_Simulado_1_CFC_2024.2_e207c076.pdf',
    origemResumo:
      'Versão comentada do Simulado 1 CFC 2024.2 usada na conferência técnica das 50 questões (com correções aplicadas no app para Q20, Q29 e Q30).',
  },
  {
    id: 'pdf-simulado-1-2024-2-gabarito',
    titulo: 'Simulado 1 — CFC 2024.2 (Gabarito Oficial · Q1 a Q50)',
    categoria: 'Simulado',
    edicao: 'Contabilidade Facilitada · Padrão FGV',
    url: '/assets/aistudio/Gabarito_6ed7dcc8.pdf',
    origemResumo:
      'Quadro oficial de gabarito das 50 questões do Simulado 1 CFC 2024.2, utilizado para validar o gabarito interativo na aba Provas.',
  },
  {
    id: 'pdf-mm-19-ancmv',
    titulo: 'Mapa Mental 19 — Ativo Não Circulante Mantido para Venda (NBC TG 31 / CPC 31)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 2 páginas',
    url: '/assets/aistudio/19-MapaMental-ANCMV_d065617c.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 4 e aos flashcards de ANCMV: classificação no Ativo Circulante (venda em até 12 meses), requisitos de venda imediata/altamente provável, mensuração pelo menor entre VC e VJ−DV, suspensão da depreciação e Operações Descontinuadas na DRE.',
  },
  {
    id: 'pdf-mm-21-ppi',
    titulo: 'Mapa Mental 21 — Propriedade para Investimento (NBC TG 28 / CPC 28)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/21-MapaMental-PropriedadeparaInvestimento_521ff7d0.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 4 e aos flashcards de PPI: conceito (aluguel ou valorização do capital), exclusões (Imobilizado e Estoque), reconhecimento inicial ao custo + custos de transação (valor à vista) e mensuração subsequente uniforme (Valor Justo não deprecia vs. Custo deprecia).',
  },
  {
    id: 'pdf-mm-22-valor-justo',
    titulo: 'Mapa Mental 22 — Mensuração do Valor Justo (NBC TG 46 / CPC 46)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/22-MapaMental-ValorJUsto_85a78e15.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 4 e aos flashcards de Valor Justo: dados observáveis vs. não observáveis, participantes do mercado, transação não forçada na data da mensuração, diferença para VRL e Valor Recuperável, Mercado Principal vs. Mercado Mais Vantajoso e as 3 técnicas de avaliação (Mercado, Custo e Receita).',
  },
  {
    id: 'pdf-mm-23-custos-formulas',
    titulo: 'Mapa Mental 23 — Contabilidade de Custos: Fórmulas (CVL)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/23-MapaMental-Custos01_a13cf24c.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 9: Margem de Contribuição (MC = PV − CV − DV), Fator de Restrição, Ponto de Equilíbrio Contábil (PEC), Ponto de Equilíbrio Financeiro (PEF, excluindo depreciação/amortização/exaustão), Ponto de Equilíbrio Econômico (PEE) e Margem de Segurança (MS).',
  },
  {
    id: 'pdf-mm-24-custos-conceitos',
    titulo: 'Mapa Mental 24 — Contabilidade de Custos: Conceitos',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 6 páginas',
    url: '/assets/aistudio/24-MapaMental-Custos02_2a12068e.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 8 e aos flashcards de Custos: terminologia (Gasto, Desembolso, Investimento, Custo, Despesa e Perda), produção por ordem vs. contínua, métodos de custeio (Absorção, Variável, ABC e Pleno/RKW), Custo Padrão (Ideal, Corrente e Estimado), Produção Conjunta (Coproduto, Subproduto e Sucata) e classificações (Diretos, Indiretos, Variáveis, Fixos, CPP, CPA, CPV, Primário e Transformação).',
  },
  {
    id: 'pdf-mm-7-dre',
    titulo: 'Mapa Mental 7 — DRE: Demonstração do Resultado do Exercício',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 5 páginas',
    url: '/assets/aistudio/7-MapaMental-DRE_3b23e02d.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 2 e aos flashcards de DRE: estrutura completa pela Lei nº 6.404/76 (com ordem legal DEAPF de participações), estrutura pelo CPC 26 (NBC TG 26) e as 3 principais diferenças entre os modelos (Receita Bruta vs. Líquida, subtotal antes das Receitas/Despesas Financeiras e Operações Descontinuadas).',
  },
  {
    id: 'pdf-mm-13-impairment',
    titulo: 'Mapa Mental 13 — Teste de Recuperabilidade / Impairment (NBC TG 01 / CPC 01)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 5 páginas',
    url: '/assets/aistudio/13-MapaMental-TestedeRecuperabilidade_1f31e1d8.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 4 e aos flashcards de Impairment: passos do teste (VC ≤ VR), lançamento da perda, periodicidade, os 9 itens excluídos da norma, tratamento em ativos normais vs. reavaliados e indicadores externos e internos de desvalorização.',
  },
  {
    id: 'pdf-mm-14-intangivel',
    titulo: 'Mapa Mental 14 — Ativo Intangível (NBC TG 04 / CPC 04)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 5 páginas',
    url: '/assets/aistudio/14_-_Mapa_Mental_-_Intangivel_0fe897ca.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 4 e aos flashcards de Intangível: definição, Mais-Valia vs. Goodwill, mensuração inicial/subsequente, vida útil definida vs. indefinida, as 3 características obrigatórias (identificável, controlável e benefícios futuros), exceção em combinação de negócios e os 6 requisitos da fase de desenvolvimento.',
  },
  {
    id: 'pdf-mm-15-arrendamento',
    titulo: 'Mapa Mental 15 — Arrendamento Mercantil (NBC TG 06 / CPC 06)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 10 páginas',
    url: '/assets/aistudio/15-MapaMental-Arrendamento_d339dfd8.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 5 e aos flashcards de Arrendamento: conceito, fim da distinção no arrendatário, isenções facultativas (curto prazo ≤ 12 meses sem opção de compra por classe e pequeno valor do bem novo por contrato), reconhecimento inicial a Valor Presente (sem usar valor justo), depreciação e despesas financeiras, distinção mantida no arrendador e exemplo numérico resolvido.',
  },
  {
    id: 'pdf-mm-direito-empresarial',
    titulo: 'Mapa Mental — Direito Empresarial (Código Civil)',
    categoria: 'Mapa Mental',
    edicao: 'Escola Contábil / CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/Direito_Empresarial_mapa_mental_2023_2a353877.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 14 e aos flashcards de Direito Empresarial: conceito de empresário, as 5 exceções legais, registro obrigatório prévio, capacidade civil, impedidos, continuação da empresa por incapaz, regras de sociedade entre cônjuges (permitida na parcial e vedada na universal/separação total) e alienação de imóveis pelo empresário casado sem outorga conjugal.',
  },
  {
    id: 'pdf-mm-12-cpc00',
    titulo: 'Mapa Mental 12 — NBC TG 00: Estrutura Conceitual Básica (Partes I, II e III)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 15 páginas',
    url: '/assets/aistudio/12-MapaMental-CPC00_d7bcb675.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 1 e aos flashcards de Estrutura Conceitual: finalidade, restrição de custo, entidade que reporta, mnemônicos RE RE e CO CO TE VE, prudência e essência sobre a forma (2020), elementos (Ativo, Passivo, PL, Receitas, Despesas), reconhecimento/desreconhecimento e bases de mensuração (Custo Histórico e Valor Atual).',
  },
  {
    id: 'pdf-mm-8-dlpa',
    titulo: 'Mapa Mental 8 — DLPA (Demonstração dos Lucros ou Prejuízos Acumulados)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/8-MapaMental-DLPA_bb958113.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 2 e aos flashcards de DLPA: estrutura completa, as 8 reservas de lucros, dividendos por ação, Lucros Acumulados como conta transitória vs. Prejuízos Acumulados e ordem obrigatória de absorção do prejuízo.',
  },
  {
    id: 'pdf-mm-9-dmpl',
    titulo: 'Mapa Mental 9 — DMPL (Demonstração das Mutações do Patrimônio Líquido)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 3 páginas',
    url: '/assets/aistudio/9-MapaMental-DMPL_c6281932.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 2 e aos flashcards de DMPL: variação de todas as contas do PL (englobando a DLPA), passo a passo de elaboração, estrutura completa de colunas (incluindo PL dos não controladores e PL consolidado) e linhas de movimentação.',
  },
  {
    id: 'pdf-mm-10-dva',
    titulo: 'Mapa Mental 10 — DVA (Demonstração do Valor Adicionado — Partes I e II)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/10-MapaMental-DVA_a7b3c63f.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 7 e aos flashcards de DVA: Parte I (Formação da Riqueza: V.A.B., Retenções, V.A.L., Transferência e Total a Distribuir) e Parte II (Distribuição do Valor Adicionado nos 4 grupos: Pessoal, Impostos, Capitais de Terceiros e Capitais Próprios).',
  },
  {
    id: 'pdf-mm-11-dfc',
    titulo: 'Mapa Mental 11 — DFC (Demonstração do Fluxo de Caixa — NBC TG 03)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/11-MapaMental-DFC_e1dcd210.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 7 e aos flashcards de DFC: siglas AO/AI/AF, os 3 passos do Método Indireto (itens somados e subtraídos sem efeito caixa), mnemônico O FOI FOOI para juros e dividendos/JCP (encorajado vs. alternativa) e classificações de empréstimos, participações societárias, IR e arrendamento de curto prazo.',
  },
  {
    id: 'pdf-mm-1-lancamentos',
    titulo: 'Mapa Mental 1 — Lançamentos Contábeis (Partes I e II)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 10 páginas',
    url: '/assets/aistudio/1_-_Mapa_Mental_-_Lancamentos_Contabeis_f1dab23b.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 2 e aos flashcards de Lançamentos Contábeis: mecanismo de Débito/Crédito, compra de imobilizado, desconto financeiro (condicional) vs. comercial (incondicional), depreciação, PECLD, Provisão de IR (15% + adicional de 10% sobre o excedente a R$ 20.000/mês), ações em tesouraria, adiantamento de clientes (passivo) vs. a fornecedor (ativo), arts. 7º e 8º da Lei 6.404/76, mercadorias/ICMS e compensação, despesa antecipada, dividendos, aluguel e integralização de capital com bem financiado.',
  },
  {
    id: 'pdf-mm-2-demo-obrigatorias',
    titulo: 'Mapa Mental 2 — Demonstrações Contábeis Obrigatórias (Balanço Patrimonial — Parte 01)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 3 páginas',
    url: '/assets/aistudio/2_-_Mapa_Mental_-_Balanco_Patrimonial_-_Parte_01_09baf355.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 2 e aos flashcards de Demonstrações Obrigatórias: comparativo completo entre Lei nº 6.404/76 e CPC 26 (BP, DRE, DFC com exceção da companhia fechada com PL ≥ R$ 2 milhões, DLPA, DMPL, DRA, DVA, Notas Explicativas e extinção da DOAR).',
  },
  {
    id: 'pdf-mm-3-estrutura-bp',
    titulo: 'Mapa Mental 3 — Estrutura Completa do Balanço Patrimonial (Parte 02)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 5 páginas',
    url: '/assets/aistudio/3_-_Mapa_Mental_-_Balanco_Patrimonial_-_Parte_02_2f31ed0d.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 2 e aos flashcards de Balanço Patrimonial e PL: Ativo Circulante e Não Circulante (RLP incluindo negócios não usuais com coligadas, controladas, diretores e acionistas; Investimentos; Imobilizado; Intangível), Passivo Circulante e Não Circulante, mnemônico C R A R A P do PL, o que não integra mais Reserva de Capital e extinção da Reserva de Reavaliação.',
  },
  {
    id: 'pdf-mm-4-imobilizado',
    titulo: 'Mapa Mental 4 — Ativo Imobilizado (NBC TG 27 / CPC 27)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 5 páginas',
    url: '/assets/aistudio/4-MapaMental-Imobilizado_e976b163.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 4 e aos flashcards de Imobilizado: reconhecimento ao custo (valor à vista) e momento em que cessa a capitalização, itens incluídos e excluídos do custo, Valor Contábil Líquido, Encargo de Depreciação vs. Depreciação Acumulada, início da depreciação, 3 métodos (Linha Reta, Soma dos Dígitos/Cole, Unidades Produzidas), revisão anual de vida útil/valor residual, Valor de Mercado > VC vs. Valor Residual > VC e Ativo Qualificável.',
  },
  {
    id: 'pdf-mm-5-estoques',
    titulo: 'Mapa Mental 5 — Operações com Mercadorias: Estoques (NBC TG 16 / CPC 16)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 5 páginas',
    url: '/assets/aistudio/5-MapaMental-Estoques_8427dad6.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 3 e aos flashcards de Estoques: mensuração pelo menor entre custo e VRL (reconhecimento pelo valor à vista), fórmula do CMV, itens incluídos vs. excluídos do custo, perdas normais (custo) vs. anormais (despesa), armazenagem de matéria-prima (custo) vs. produto acabado (despesa), frete sobre compras (custo) vs. vendas (despesa — não afeta Lucro Bruto) e comparação PEPS, UEPS (não aceito) e Custo Médio.',
  },
  {
    id: 'pdf-mm-6-operacoes-financeiras',
    titulo: 'Mapa Mental 6 — Operações Financeiras',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/6-_Mapa_Mental_-_Operacoes_Financeiras_57d92449.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 3 e aos flashcards de Operações Financeiras: reconhecimento de receita na entrega/tradição (competência), Duplicatas Descontadas no Passivo Exigível, Encargos Financeiros a Transcorrer (exceção em ativos qualificáveis), JCP com mesmo tratamento contábil de dividendos, INSS descontado, salário-família/maternidade, tratamento de cheques (Caixa vs. Bancos) e PECLD como conta retificadora.',
  },
  {
    id: 'pdf-mm-16-cpc25',
    titulo: 'Mapa Mental 16 — Provisões, Passivos e Ativos Contingentes (NBC TG 25 / CPC 25)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/16-MapaMental-CPC25_2daf55aa.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 5 e aos flashcards da NBC TG 25: definição de provisão (prazo ou valor incertos), matriz de saída de recursos para passivos (Provável → Provisão no Passivo; Possível → NE; Remota → não contabiliza nem divulga) e de reconhecimento de ativos contingentes (Praticamente certo → contabiliza e não é contingente; Provável → NE; Remoto → não contabiliza nem divulga).',
  },
  {
    id: 'pdf-mm-17-taxa-cambio',
    titulo: 'Mapa Mental 17 — Taxa de Câmbio (NBC TG 02 / CPC 02)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 4 páginas',
    url: '/assets/aistudio/17_-_Mapa_Mental_-_Taxa_de_Cambio_4a269e14.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 5 e aos flashcards da NBC TG 02: reconhecimento inicial pela moeda funcional à taxa à vista, mensuração subsequente (itens monetários à taxa de fechamento, não monetários ao custo histórico à taxa da transação e não monetários ao valor justo à taxa da data do valor justo), as 2 formas de atividade em moeda estrangeira e os 6 conceitos fundamentais.',
  },
  {
    id: 'pdf-mm-26-direito-tributario',
    titulo: 'Mapa Mental 26 — Direito Tributário (Noções de Direito)',
    categoria: 'Mapa Mental',
    edicao: 'CFC de A a Z · 6 páginas',
    url: '/assets/aistudio/26_-_Mapa_Mental_-_Direito_Tributario_f91d5696.pdf',
    origemResumo:
      'Mapa mental integrado ao Capítulo 14 e aos flashcards de Direito Tributário: receitas públicas originárias vs. derivadas, as 5 espécies tributárias (impostos, taxas, contribuição de melhoria, empréstimo compulsório e contribuições especiais), princípios e integração pelo CTN art. 108, obrigação principal vs. acessória, suspensão do crédito tributário (macete MORRER E LIMPAR), exclusão (isenção vs. anistia) e as 11 causas de extinção (CTN art. 156).',
  },
];

/**
 * Cadernos alternativos (Tipos 2, 3 e 4 — mesmas 50 questões em ordem diferente)
 * também armazenados no acervo local do projeto para conferência cruzada.
 */
export const SECONDARY_BOOKLET_PDFS: SecondaryBookletPdf[] = [
  { edicao: 'CFC 2026.2', tipo: 'Tipo 2 (Verde)', url: '/assets/aistudio/contador-cns001-tipo-2_72092e09.pdf' },
  { edicao: 'CFC 2026.2', tipo: 'Tipo 3 (Amarela)', url: '/assets/aistudio/contador-cns001-tipo-3_d6ad348c.pdf' },
  { edicao: 'CFC 2026.2', tipo: 'Tipo 4 (Azul)', url: '/assets/aistudio/contador-cns001-tipo-4_bcfafec9.pdf' },
  { edicao: 'CFC 2025.1', tipo: 'Tipo 2 (Verde)', url: '/assets/aistudio/cfc20251t02_739752b8.pdf' },
  { edicao: 'CFC 2025.1', tipo: 'Tipo 3 (Amarela)', url: '/assets/aistudio/cfc20251t03_3f0b2f88.pdf' },
  { edicao: 'CFC 2025.1', tipo: 'Tipo 4 (Azul)', url: '/assets/aistudio/cfc20251t04_c746ded3.pdf' },
  { edicao: 'CFC 2024.1 RS', tipo: 'Tipo 2 (Verde)', url: '/assets/aistudio/contadorcns001-tipo-2_0_7d978e1a.pdf' },
  { edicao: 'CFC 2024.1 RS', tipo: 'Tipo 3 (Amarela)', url: '/assets/aistudio/contadorcns001-tipo-3_0_461536e8.pdf' },
  { edicao: 'CFC 2024.1 RS', tipo: 'Tipo 4 (Azul)', url: '/assets/aistudio/contadorcns001-tipo-4_0_f11c38db.pdf' },
  { edicao: 'CFC 2024.1 Nacional', tipo: 'Tipo 2 (Verde)', url: '/assets/aistudio/contadorcns001-tipo-2_43374c51.pdf' },
  { edicao: 'CFC 2024.1 Nacional', tipo: 'Tipo 3 (Amarela)', url: '/assets/aistudio/contadorcns001-tipo-3_55746836.pdf' },
  { edicao: 'CFC 2024.1 Nacional', tipo: 'Tipo 4 (Azul)', url: '/assets/aistudio/contadorcns001-tipo-4_d3e7deb6.pdf' },
];

/**
 * Sites e portais oficiais citados no Edital nº 03/2026 e consultados para
 * validar normas, leis e manuais presentes no Material de Estudo e nos Flashcards.
 */
export const CFC_WEB_SOURCES: ExternalSourceResource[] = [
  {
    id: 'src-fgv-2026-3',
    titulo: 'Página Oficial do Exame de Suficiência CFC 2026.3 — FGV Conhecimento',
    orgao: 'Fundação Getulio Vargas (FGV)',
    categoria: 'Banca e Edital',
    url: 'https://conhecimento.fgv.br/exames/cfc/2026.3',
    cobertura: 'Inscrições, Cartão de Confirmação (CCI), comunicados, gabaritos e recursos (citado nos itens 2.2, 3.3, 6.3 e 9.1 do Edital).',
    usoNoEstudo: 'Base oficial de acompanhamento de datas, retificações e resultados da edição 03/2026.',
  },
  {
    id: 'src-cfc-portal',
    titulo: 'Portal Oficial do Conselho Federal de Contabilidade (CFC)',
    orgao: 'Conselho Federal de Contabilidade',
    categoria: 'Banca e Edital',
    url: 'https://cfc.org.br/',
    cobertura: 'Divulgação oficial do Exame de Suficiência, gabaritos, certidão de aprovação e publicações institucionais (citado no item 6.33 do Edital).',
    usoNoEstudo: 'Referência institucional do Exame de Suficiência e normativos da profissão contábil.',
  },
  {
    id: 'src-cfc-nbcs',
    titulo: 'Normas Brasileiras de Contabilidade (NBC TG, TSP, TA, TP, PP, PG, TDS, TAS)',
    orgao: 'CFC — Câmara Técnica',
    categoria: 'Normas Contábeis (CFC)',
    url: 'https://cfc.org.br/tecnica/normas-brasileiras-de-contabilidade/',
    cobertura: 'Texto integral das NBC TG (CPC 00 a 48), NBC TSP, NBC TA (200 a 706), NBC TP 01, NBC PP 01, ITP 01, NBC PG 01/12, NBC TDS 01/02 e NBC TAS 5000 (citado no Anexo II, item 10.B do Edital).',
    usoNoEstudo: 'Fonte normativa direta dos Capítulos 1 a 7, 11, 12, 13 e 15 do Material de Estudo e das justificativas técnicas das 200 questões.',
  },
  {
    id: 'src-cfc-sre',
    titulo: 'Sistema de Resoluções e Normas do CFC (SISWEB / SRE)',
    orgao: 'Conselho Federal de Contabilidade',
    categoria: 'Normas Contábeis (CFC)',
    url: 'https://www2.cfc.org.br/sisweb/sre/Default.aspx',
    cobertura: 'Resolução CFC nº 1.328/2011 (Estrutura das NBCs), Resolução CFC nº 1.486/2015 (Exame de Suficiência) e Resolução CFC nº 1.612/2021 (Regulamento Geral dos Conselhos) — citado no Anexo II, item 10.B.',
    usoNoEstudo: 'Validação de estrutura das NBCs, responsabilidade técnica, EPC e regras do Exame de Suficiência.',
  },
  {
    id: 'src-planalto-6404',
    titulo: 'Lei nº 6.404/1976 — Lei das Sociedades por Ações',
    orgao: 'Presidência da República · Portal da Legislação',
    categoria: 'Legislação Federal',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm',
    cobertura: 'Estrutura do Balanço Patrimonial (arts. 178–179), DRE (art. 187), Reservas de Lucros e Capital (arts. 193–200), Notas Explicativas (art. 176) e consolidação.',
    usoNoEstudo: 'Fundamento legal dos Capítulos 2, 6 e 7 (classificação de contas, reservas, DVA e demonstrações obrigatórias).',
  },
  {
    id: 'src-planalto-lc214',
    titulo: 'Lei Complementar nº 214/2025 — Reforma Tributária (IBS, CBS e IS)',
    orgao: 'Presidência da República · Portal da Legislação',
    categoria: 'Legislação Federal',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm',
    cobertura: 'Institui o Imposto sobre Bens e Serviços (IBS), a Contribuição Social sobre Bens e Serviços (CBS), o Imposto Seletivo (IS) e o Comitê Gestor do IBS (Anexo II, item 6.D do Edital).',
    usoNoEstudo: 'Fonte oficial da seção de Reforma Tributária (Capítulo 15) e dos flashcards fc-52 e fc-53.',
  },
  {
    id: 'src-planalto-ctn',
    titulo: 'Lei nº 5.172/1966 — Código Tributário Nacional (CTN) e CF/1988',
    orgao: 'Presidência da República · Portal da Legislação',
    categoria: 'Legislação Federal',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm',
    cobertura: 'Definição e espécies de tributos, competência tributária, obrigação principal/acessória, crédito tributário e limitações ao poder de tributar (Anexo II, item 6.D).',
    usoNoEstudo: 'Base legal do Capítulo 14 (Direito Tributário) e explicações das questões de tributos das provas FGV.',
  },
  {
    id: 'src-planalto-cf88',
    titulo: 'Constituição da República Federativa do Brasil de 1988',
    orgao: 'Presidência da República · Portal da Legislação',
    categoria: 'Legislação Federal',
    url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    cobertura: 'Direitos fundamentais (art. 5º), princípios da Administração Pública (art. 37 — LIMPE), imunidades tributárias (art. 150, VI) e seguridade/assistência social (arts. 194–204).',
    usoNoEstudo: 'Base do Capítulo 14 (Direito Constitucional, Administrativo e Previdenciário/Assistência Social).',
  },
  {
    id: 'src-planalto-dl9295',
    titulo: 'Decreto-Lei nº 9.295/1946 (com redação da Lei nº 12.249/2010)',
    orgao: 'Presidência da República · Portal da Legislação',
    categoria: 'Legislação Federal',
    url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del9295.htm',
    cobertura: 'Criação do CFC e dos CRCs, atribuições profissionais do contador, obrigatoriedade do Exame de Suficiência e penalidades disciplinares (preâmbulo e item 9.C do Edital).',
    usoNoEstudo: 'Base legal de Ética e Legislação Profissional (Capítulo 12).',
  },
  {
    id: 'src-planalto-4320',
    titulo: 'Lei nº 4.320/1964 e Lei Complementar nº 101/2000 (LRF)',
    orgao: 'Presidência da República · Portal da Legislação',
    categoria: 'Setor Público (STN)',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm',
    cobertura: 'Normas gerais de Direito Financeiro, princípios orçamentários, classificação das receitas e despesas (art. 12), estágios da despesa, Restos a Pagar e DEA (art. 37).',
    usoNoEstudo: 'Base legal do Capítulo 11 (Contabilidade Aplicada ao Setor Público — CASP).',
  },
  {
    id: 'src-stn-mcasp',
    titulo: 'Manual de Contabilidade Aplicada ao Setor Público (MCASP) — 11ª Edição',
    orgao: 'Secretaria do Tesouro Nacional (STN · Ministério da Fazenda)',
    categoria: 'Setor Público (STN)',
    url: 'https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais',
    cobertura: 'MCASP 11ª edição (válida a partir do exercício de 2025), PCASP, Procedimentos Contábeis Orçamentários, Patrimoniais e Específicos (Anexo II, item 3.R do Edital).',
    usoNoEstudo: 'Base normativa dos Capítulos 11 e 15 (VPA/VPD, receitas com/sem contraprestação, impairment público, NBC TSP 29 e 30/31/33).',
  },
];
