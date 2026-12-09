export type AppSection =
  | 'estudo'
  | 'flashcards'
  | 'provas'
  | 'edital'
  | 'fontes'
  | 'conteudo';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type FlashcardStatus = 'nao_visto' | 'revisar' | 'dominado';

export interface Subject {
  id: string;
  nome: string;
  codigo: string;
  descricao: string;
  pesoEstimadoCfc: string;
}

export interface StudySectionBlock {
  id: string;
  subtitulo: string;
  paragrafos: string[];
  pontosChave?: string[];
  formulaOuExemplo?: {
    titulo: string;
    conteudo: string;
  };
}

export interface MindMapResource {
  id: string;
  titulo: string;
  norma: string;
  url: string;
  origem?: string;
}

export interface StudyTopic {
  id: string;
  subjectId: string;
  ordem: number;
  titulo: string;
  normaReferencia: string;
  tempoLeituraMin: number;
  resumo: string;
  mapasMentais?: MindMapResource[];
  secoes: StudySectionBlock[];
}

export interface Flashcard {
  id: string;
  subjectId: string;
  topicId: string;
  sectionId?: string;
  frente: string;
  verso: string;
  dicaNorma: string;
}

export interface ExamOption {
  letra: OptionLetter;
  texto: string;
}

export interface ExamTable {
  titulo?: string;
  colunas: string[];
  linhas: string[][];
}

export interface ExamQuestion {
  id: string;
  numero: number;
  subjectId: string;
  topicId: string;
  sectionId?: string;
  enunciado: string;
  tabela?: ExamTable;
  tabelas?: ExamTable[];
  alternativas: ExamOption[];
  gabarito: OptionLetter;
  anulada?: boolean;
  notaGabarito?: string;
  explicacao: string;
}

export interface Exam {
  id: string;
  titulo: string;
  banca: string;
  ano: number;
  tipo?: 'oficial' | 'simulado';
  duracaoMin: number;
  notaCortePercentual: number;
  descricao: string;
  pdfProvaUrl?: string;
  pdfGabaritoUrl?: string;
  pdfComentadaUrl?: string;
  questoes: ExamQuestion[];
}

export interface OfficialPdfResource {
  id: string;
  titulo: string;
  categoria:
    | 'Edital Oficial'
    | 'Prova Oficial'
    | 'Gabarito Definitivo'
    | 'Material Comentado'
    | 'Simulado'
    | 'Mapa Mental';
  edicao: string;
  url: string;
  origemResumo?: string;
}

export interface ExternalSourceResource {
  id: string;
  titulo: string;
  orgao: string;
  categoria:
    | 'Banca e Edital'
    | 'Normas Contábeis (CFC)'
    | 'Legislação Federal'
    | 'Setor Público (STN)';
  url: string;
  cobertura: string;
  usoNoEstudo: string;
}

export interface StudyDataset {
  tituloColecao: string;
  edicao: string;
  subjects: Subject[];
  topics: StudyTopic[];
  flashcards: Flashcard[];
  exams: Exam[];
  documentosPdf?: OfficialPdfResource[];
  fontesWeb?: ExternalSourceResource[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  dataIso: string;
  acertos: number;
  totalQuestoes: number;
  percentual: number;
  aprovado: boolean;
  respostas: Record<string, OptionLetter>;
}

export interface StudyProgress {
  readTopicIds: string[];
  flashcardStatuses: Record<string, FlashcardStatus>;
  examAttempts: ExamAttempt[];
  examDrafts: Record<string, Record<string, OptionLetter>>;
}
