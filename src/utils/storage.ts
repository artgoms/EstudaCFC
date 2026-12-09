import { INITIAL_CFC_2026_DATA } from '../data/cfc2026Data';
import { AppSection, StudyDataset, StudyProgress } from '../types/study';

const DATASET_STORAGE_KEY = 'caderno_cfc_2026_dataset_v15';
const PROGRESS_STORAGE_KEY = 'caderno_cfc_2026_progress_v1';

export const DEFAULT_PROGRESS: StudyProgress = {
  readTopicIds: [],
  flashcardStatuses: {},
  examAttempts: [],
  examDrafts: {},
};

export function loadDataset(): StudyDataset {
  try {
    const raw = localStorage.getItem(DATASET_STORAGE_KEY);
    if (!raw) return INITIAL_CFC_2026_DATA;
    const parsed = JSON.parse(raw) as Partial<StudyDataset>;
    if (
      !parsed ||
      !Array.isArray(parsed.subjects) ||
      !Array.isArray(parsed.topics) ||
      !Array.isArray(parsed.flashcards) ||
      !Array.isArray(parsed.exams)
    ) {
      return INITIAL_CFC_2026_DATA;
    }
    return {
      tituloColecao: parsed.tituloColecao || INITIAL_CFC_2026_DATA.tituloColecao,
      edicao: parsed.edicao || INITIAL_CFC_2026_DATA.edicao,
      subjects: parsed.subjects,
      topics: parsed.topics,
      flashcards: parsed.flashcards,
      exams: parsed.exams,
      documentosPdf:
        parsed.documentosPdf || INITIAL_CFC_2026_DATA.documentosPdf,
      fontesWeb: parsed.fontesWeb || INITIAL_CFC_2026_DATA.fontesWeb,
    };
  } catch {
    return INITIAL_CFC_2026_DATA;
  }
}

export function saveDataset(dataset: StudyDataset): void {
  try {
    localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(dataset));
  } catch {
    // Silencioso caso o storage esteja indisponível
  }
}

export function resetDatasetToDefault(): StudyDataset {
  try {
    localStorage.removeItem(DATASET_STORAGE_KEY);
  } catch {
    // Ignorar
  }
  return INITIAL_CFC_2026_DATA;
}

export function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      readTopicIds: Array.isArray(parsed.readTopicIds) ? parsed.readTopicIds : [],
      flashcardStatuses: parsed.flashcardStatuses && typeof parsed.flashcardStatuses === 'object' ? parsed.flashcardStatuses : {},
      examAttempts: Array.isArray(parsed.examAttempts) ? parsed.examAttempts : [],
      examDrafts: parsed.examDrafts && typeof parsed.examDrafts === 'object' ? parsed.examDrafts : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudyProgress): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Silencioso caso o storage esteja indisponível
  }
}

export function buildStudyDeepLink(topicId: string, sectionId?: string): string {
  const params = new URLSearchParams();
  params.set('secao', 'estudo');
  params.set('topico', topicId);
  if (sectionId) {
    params.set('ancora', sectionId);
  }
  const basePath = typeof window !== 'undefined' ? window.location.pathname : '/';
  return `${basePath}?${params.toString()}`;
}

export function readUrlNavigation(): {
  secao: AppSection;
  topico?: string;
  ancora?: string;
  prova?: string;
} {
  if (typeof window === 'undefined') {
    return { secao: 'estudo' };
  }
  const params = new URLSearchParams(window.location.search);
  const rawSecao = params.get('secao');
  const validSections: AppSection[] = [
    'estudo',
    'flashcards',
    'provas',
    'edital',
    'fontes',
    'conteudo',
  ];
  const secao: AppSection = validSections.includes(rawSecao as AppSection)
    ? (rawSecao as AppSection)
    : 'estudo';

  return {
    secao,
    topico: params.get('topico') || undefined,
    ancora: params.get('ancora') || undefined,
    prova: params.get('prova') || undefined,
  };
}

export function syncUrlNavigation(
  secao: AppSection,
  options?: { topico?: string; ancora?: string; prova?: string }
): void {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams();
  params.set('secao', secao);
  if (options?.topico) params.set('topico', options.topico);
  if (options?.ancora) params.set('ancora', options.ancora);
  if (options?.prova) params.set('prova', options.prova);
  const nextUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, '', nextUrl);
}
