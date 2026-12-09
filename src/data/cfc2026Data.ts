import { StudyDataset } from '../types/study';
import { CFC_SUBJECTS, CFC_STUDY_TOPICS } from './studyMaterial';
import { CFC_FLASHCARDS } from './flashcardsData';
import {
  CFC_OFFICIAL_PDFS,
  CFC_WEB_SOURCES,
} from './editalAndSourcesData';
import { EXAM_CFC_2026_2 } from './exams/cfc2026_2';
import { EXAM_CFC_2025_1 } from './exams/cfc2025_1';
import { EXAM_CFC_2024_1_RS } from './exams/cfc2024_1_rs';
import { EXAM_CFC_2024_1 } from './exams/cfc2024_1';
import { EXAM_SIMULADO_1_CFC_2024_2 } from './exams/simulado1_2024_2';
import { EXAM_SIMULADO_1_CFC_2025_1 } from './exams/simulado1_2025_1';
import { EXAM_SIMULADO_2_CFC_2025_1 } from './exams/simulado2_2025_1';
import { EXAM_SIMULADO_1_CFC_2025_2 } from './exams/simulado1_2025_2';
import { EXAM_SIMULADO_2_CFC_2025_2 } from './exams/simulado2_2025_2';
import { EXAM_SIMULADO_1_CFC_2026_1 } from './exams/simulado1_2026_1';
import { EXAM_SIMULADO_1_CFC_2026_2 } from './exams/simulado1_2026_2';
import { EXAM_SIMULADO_2_CFC_2026_2 } from './exams/simulado2_2026_2';
import { EXAM_SIMULADO_1_CFC_2026_3 } from './exams/simulado1_2026_3';

/**
 * Base curada de estudos do Exame de Suficiência CFC (Edital nº 03/2026 · Banca FGV).
 * Reúne 15 capítulos de alta incidência e novidades expressas do Edital 03/2026, 106 flashcards,
 * 4 provas oficiais completas FGV (200 questões) + 9 simulados completos padrão FGV A–D (450 questões)
 * = 650 questões objetivas estritamente no formato do edital, além dos PDFs e portais normativos essenciais.
 */
export const INITIAL_CFC_2026_DATA: StudyDataset = {
  tituloColecao: 'Exame de Suficiência CFC 2026',
  edicao: 'Edital nº 03/2026 · Acervo Curado FGV (2024–2026)',
  subjects: CFC_SUBJECTS,
  topics: CFC_STUDY_TOPICS,
  flashcards: CFC_FLASHCARDS,
  exams: [
    EXAM_CFC_2026_2,
    EXAM_CFC_2025_1,
    EXAM_CFC_2024_1_RS,
    EXAM_CFC_2024_1,
    EXAM_SIMULADO_1_CFC_2026_3,
    EXAM_SIMULADO_2_CFC_2026_2,
    EXAM_SIMULADO_1_CFC_2026_2,
    EXAM_SIMULADO_1_CFC_2026_1,
    EXAM_SIMULADO_2_CFC_2025_2,
    EXAM_SIMULADO_1_CFC_2025_2,
    EXAM_SIMULADO_2_CFC_2025_1,
    EXAM_SIMULADO_1_CFC_2025_1,
    EXAM_SIMULADO_1_CFC_2024_2,
  ],
  documentosPdf: CFC_OFFICIAL_PDFS,
  fontesWeb: CFC_WEB_SOURCES,
};
