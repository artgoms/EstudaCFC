import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  ExternalLink,
  Eye,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import {
  Exam,
  ExamAttempt,
  ExamTable,
  OptionLetter,
  StudyDataset,
} from '../types/study';
import { buildStudyDeepLink } from '../utils/storage';
import { PdfViewerDocument } from './PdfViewerModal';

interface ExamsViewProps {
  dataset: StudyDataset;
  examAttempts: ExamAttempt[];
  examDrafts: Record<string, Record<string, OptionLetter>>;
  onUpdateDraft: (examId: string, answers: Record<string, OptionLetter>) => void;
  onSubmitExam: (attempt: ExamAttempt) => void;
  onOpenStudyInPlace: (topicId: string, sectionId?: string) => void;
  onOpenPdf: (doc: PdfViewerDocument) => void;
}

type ReviewFilter = 'todas' | 'erradas' | 'corretas';

const QuestionTableBlock: React.FC<{ table: ExamTable }> = ({ table }) => (
  <div className="mt-5 overflow-x-auto rounded-lg border border-[#E3DDD3] bg-[#FAF8F4]/50">
    {table.titulo && (
      <div className="px-4 py-2.5 border-b border-[#E3DDD3] bg-[#F2EFE9]/70 text-xs font-semibold text-[#1C1917]">
        {table.titulo}
      </div>
    )}
    <table className="w-full text-left text-xs sm:text-sm border-collapse">
      <thead>
        <tr className="border-b border-[#E3DDD3] bg-[#FAF8F4] text-[#57534E]">
          {table.colunas.map((col, i) => (
            <th
              key={i}
              className="py-2.5 px-3.5 font-semibold whitespace-nowrap first:pl-4 last:pr-4"
            >
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-[#E3DDD3]/70 bg-white">
        {table.linhas.map((linha, rowIdx) => (
          <tr key={rowIdx} className="hover:bg-[#FAF8F4]/60">
            {linha.map((celula, colIdx) => (
              <td
                key={colIdx}
                className={`py-2.5 px-3.5 text-[#1C1917] first:pl-4 last:pr-4 ${
                  colIdx > 0 ? 'font-mono text-xs sm:text-[13px] tabular-nums' : ''
                }`}
              >
                {celula}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const ExamsView: React.FC<ExamsViewProps> = ({
  dataset,
  examAttempts,
  examDrafts,
  onUpdateDraft,
  onSubmitExam,
  onOpenStudyInPlace,
  onOpenPdf,
}) => {
  const [selectedExamId, setSelectedExamId] = useState<string>(
    dataset.exams[0]?.id || ''
  );
  const [immediateCheckMode, setImmediateCheckMode] = useState(false);
  const [checkedQuestionIds, setCheckedQuestionIds] = useState<Record<string, boolean>>({});
  const [submittedAttempt, setSubmittedAttempt] = useState<ExamAttempt | null>(null);
  const [showUnansweredConfirm, setShowUnansweredConfirm] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('todas');
  const [subjectFilter, setSubjectFilter] = useState<string>('todas');
  const [showJumpGrid, setShowJumpGrid] = useState(false);

  const activeExam: Exam | undefined = useMemo(() => {
    return (
      dataset.exams.find((e) => e.id === selectedExamId) || dataset.exams[0]
    );
  }, [dataset.exams, selectedExamId]);

  const subjectMap = useMemo(
    () => new Map(dataset.subjects.map((s) => [s.id, s])),
    [dataset.subjects]
  );

  const topicMap = useMemo(
    () => new Map(dataset.topics.map((t) => [t.id, t])),
    [dataset.topics]
  );

  const currentAnswers: Record<string, OptionLetter> = useMemo(() => {
    if (!activeExam) return {};
    return examDrafts[activeExam.id] || {};
  }, [activeExam, examDrafts]);

  const annulledCount = useMemo(() => {
    if (!activeExam) return 0;
    return activeExam.questoes.filter((q) => Boolean(q.anulada)).length;
  }, [activeExam]);

  const validQuestionsCount = useMemo(() => {
    if (!activeExam) return 0;
    return activeExam.questoes.length - annulledCount;
  }, [activeExam, annulledCount]);

  const answeredCount = useMemo(() => {
    if (!activeExam) return 0;
    return activeExam.questoes.filter(
      (q) => !q.anulada && Boolean(currentAnswers[q.id])
    ).length;
  }, [activeExam, currentAnswers]);

  const examSubjectCounts = useMemo(() => {
    if (!activeExam) return [];
    const counts = new Map<string, number>();
    for (const q of activeExam.questoes) {
      counts.set(q.subjectId, (counts.get(q.subjectId) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([id, count]) => ({
      id,
      nome: subjectMap.get(id)?.nome || id,
      count,
    }));
  }, [activeExam, subjectMap]);

  const handleSelectExam = (examId: string) => {
    setSelectedExamId(examId);
    setSubmittedAttempt(null);
    setCheckedQuestionIds({});
    setShowUnansweredConfirm(false);
    setReviewFilter('todas');
    setSubjectFilter('todas');
  };

  const handleSelectOption = (questionId: string, letra: OptionLetter) => {
    if (!activeExam || submittedAttempt) return;
    if (immediateCheckMode && checkedQuestionIds[questionId]) return;
    const question = activeExam.questoes.find((q) => q.id === questionId);
    if (question?.anulada) return;

    const nextAnswers = {
      ...currentAnswers,
      [questionId]: letra,
    };
    onUpdateDraft(activeExam.id, nextAnswers);
    setShowUnansweredConfirm(false);
  };

  const finalizeExam = () => {
    if (!activeExam) return;
    let acertos = 0;
    for (const q of activeExam.questoes) {
      // Na regra oficial FGV/CFC, questões anuladas têm o ponto atribuído a todos os candidatos
      if (q.anulada || currentAnswers[q.id] === q.gabarito) {
        acertos += 1;
      }
    }
    const total = activeExam.questoes.length;
    const percentual = total > 0 ? Math.round((acertos / total) * 100) : 0;
    const attempt: ExamAttempt = {
      id: `att-${Date.now()}`,
      examId: activeExam.id,
      examTitle: activeExam.titulo,
      dataIso: new Date().toISOString(),
      acertos,
      totalQuestoes: total,
      percentual,
      aprovado: percentual >= activeExam.notaCortePercentual,
      respostas: { ...currentAnswers },
    };
    onSubmitExam(attempt);
    setSubmittedAttempt(attempt);
    setShowUnansweredConfirm(false);
    setReviewFilter('todas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAttemptSubmit = () => {
    if (!activeExam) return;
    const unanswered = validQuestionsCount - answeredCount;
    if (unanswered > 0 && !showUnansweredConfirm) {
      setShowUnansweredConfirm(true);
      return;
    }
    finalizeExam();
  };

  const handleRestartExam = () => {
    if (!activeExam) return;
    onUpdateDraft(activeExam.id, {});
    setSubmittedAttempt(null);
    setCheckedQuestionIds({});
    setShowUnansweredConfirm(false);
    setReviewFilter('todas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const examHistoryForSelected = useMemo(() => {
    if (!activeExam) return [];
    return examAttempts.filter((a) => a.examId === activeExam.id).slice(0, 5);
  }, [examAttempts, activeExam]);

  const displayedQuestions = useMemo(() => {
    if (!activeExam) return [];
    return activeExam.questoes.filter((q) => {
      if (subjectFilter !== 'todas' && q.subjectId !== subjectFilter) {
        return false;
      }
      if (!submittedAttempt) return true;
      const isCorrect =
        Boolean(q.anulada) || submittedAttempt.respostas[q.id] === q.gabarito;
      if (reviewFilter === 'corretas') return isCorrect;
      if (reviewFilter === 'erradas') return !isCorrect;
      return true;
    });
  }, [activeExam, submittedAttempt, reviewFilter, subjectFilter]);

  const scrollToQuestion = (questionId: string) => {
    const el = document.getElementById(`questao-${questionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!activeExam) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-[#E3DDD3] rounded-xl p-12 text-center">
          <ClipboardCheck className="w-8 h-8 text-[#57534E] mx-auto" />
          <h1 className="mt-4 font-serif text-2xl font-semibold text-[#1C1917]">
            Nenhuma prova cadastrada
          </h1>
          <p className="mt-2 text-sm text-[#57534E]">
            Adicione ou importe provas na aba Conteúdo para iniciar seus simulados.
          </p>
        </div>
      </div>
    );
  }

  const unansweredCount = Math.max(0, validQuestionsCount - answeredCount);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10">
      {/* Cabeçalho das Provas */}
      <div className="pb-6 sm:pb-7 border-b border-[#E3DDD3] flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#57534E]">
            {activeExam.banca} · Critério CFC: mínimo{' '}
            <span className="font-mono tabular-nums">{activeExam.notaCortePercentual}%</span> de
            acertos
          </p>
          <h1 className="mt-1.5 sm:mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#1C1917]">
            Provas Oficiais e Simulados
          </h1>
          <p className="mt-2 sm:mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Responda as questões objetivas e envie para ver sua pontuação, o gabarito definitivo da
            FGV e a explicação completa de cada questão — tanto nos acertos quanto nos erros.
          </p>
        </div>

        {/* Seletor de Simulado */}
        <div className="w-full lg:w-96 shrink-0">
          <label htmlFor="exam-selector" className="block text-xs font-medium text-[#57534E] mb-1.5">
            Escolher caderno de prova ou simulado ({dataset.exams.length} disponíveis)
          </label>
          <select
            id="exam-selector"
            value={activeExam.id}
            onChange={(e) => handleSelectExam(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#E3DDD3] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#1D3557]"
          >
            {dataset.exams.some((ex) => ex.tipo === 'simulado') ? (
              <>
                <optgroup label="Provas Oficiais FGV (Edições 2024–2026)">
                  {dataset.exams
                    .filter((ex) => ex.tipo !== 'simulado')
                    .map((exam) => (
                      <option key={exam.id} value={exam.id}>
                        {exam.titulo} ({exam.questoes.length} q.)
                      </option>
                    ))}
                </optgroup>
                <optgroup label="Simulados Completos (Treino CFC / FGV)">
                  {dataset.exams
                    .filter((ex) => ex.tipo === 'simulado')
                    .map((exam) => (
                      <option key={exam.id} value={exam.id}>
                        {exam.titulo} ({exam.questoes.length} q.)
                      </option>
                    ))}
                </optgroup>
              </>
            ) : (
              dataset.exams.map((exam) => (
                <option key={exam.id} value={exam.id}>
                  {exam.titulo} ({exam.questoes.length} q.)
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* Resumo da Prova Selecionada + Links PDF + Barra de Modo */}
      <div className="py-5 border-b border-[#E3DDD3] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm text-[#57534E] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-semibold text-[#1C1917]">{activeExam.titulo}</span>
              <span aria-hidden="true">·</span>
              <span className="text-xs font-medium text-[#1D3557]">
                {activeExam.tipo === 'simulado' ? 'Simulado Preparatório' : 'Prova Oficial FGV'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{activeExam.questoes.length} questões</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {answeredCount}/{validQuestionsCount} respondidas
              </span>
              {annulledCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-xs font-medium text-[#92400E]">
                    {annulledCount} {annulledCount === 1 ? 'anulada pela FGV' : 'anuladas pela FGV'}
                  </span>
                </>
              )}
            </div>
            {activeExam.descricao && (
              <p className="text-xs text-[#57534E] leading-relaxed max-w-[78ch]">
                {activeExam.descricao}
              </p>
            )}
          </div>

          {!submittedAttempt && (
            <div className="grid grid-cols-2 w-full sm:inline-flex sm:w-auto items-center p-1 bg-[#F2EFE9] rounded-lg border border-[#E3DDD3] shrink-0">
              <button
                type="button"
                onClick={() => setImmediateCheckMode(false)}
                className={`min-h-[40px] sm:min-h-0 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !immediateCheckMode
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Enviar ao final
              </button>
              <button
                type="button"
                onClick={() => setImmediateCheckMode(true)}
                className={`min-h-[40px] sm:min-h-0 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  immediateCheckMode
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Conferir questão a questão
              </button>
            </div>
          )}
        </div>

        {/* Botões para abrir os PDFs desta prova ou simulado direto no navegador */}
        {(activeExam.pdfProvaUrl || activeExam.pdfGabaritoUrl || activeExam.pdfComentadaUrl) && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {activeExam.pdfProvaUrl && (
              <button
                type="button"
                onClick={() =>
                  onOpenPdf({
                    url: activeExam.pdfProvaUrl!,
                    titulo:
                      activeExam.tipo === 'simulado'
                        ? `Caderno — ${activeExam.titulo}`
                        : `Caderno Oficial — ${activeExam.titulo}`,
                    subtitulo: activeExam.banca,
                  })
                }
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 font-medium text-[#1D3557] bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {activeExam.tipo === 'simulado' ? 'Ler Caderno PDF' : 'Ler Caderno Oficial'}
              </button>
            )}
            {activeExam.pdfGabaritoUrl && (
              <button
                type="button"
                onClick={() =>
                  onOpenPdf({
                    url: activeExam.pdfGabaritoUrl!,
                    titulo:
                      activeExam.tipo === 'simulado'
                        ? `Gabarito — ${activeExam.titulo}`
                        : `Gabarito Definitivo — ${activeExam.titulo}`,
                    subtitulo: activeExam.banca,
                  })
                }
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 font-medium text-[#1D3557] bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {activeExam.tipo === 'simulado' ? 'Ler Gabarito PDF' : 'Ler Gabarito Definitivo'}
              </button>
            )}
            {activeExam.pdfComentadaUrl && (
              <button
                type="button"
                onClick={() =>
                  onOpenPdf({
                    url: activeExam.pdfComentadaUrl!,
                    titulo:
                      activeExam.tipo === 'simulado'
                        ? `Simulado Comentado — ${activeExam.titulo}`
                        : `Prova Comentada — ${activeExam.titulo}`,
                    subtitulo: activeExam.banca,
                  })
                }
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 font-medium text-[#1D3557] bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {activeExam.tipo === 'simulado' ? 'Ler Comentada PDF' : 'Ler Prova Comentada'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filtro por disciplina dentro da prova */}
      {examSubjectCounts.length > 1 && (
        <div className="py-3.5 sm:py-4 border-b border-[#E3DDD3] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSubjectFilter('todas')}
            className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subjectFilter === 'todas'
                ? 'bg-[#1D3557] text-[#FAF8F4]'
                : 'bg-[#F2EFE9] text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Todas ({activeExam.questoes.length})
          </button>
          {examSubjectCounts.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubjectFilter(item.id)}
              className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subjectFilter === item.id
                  ? 'bg-[#1D3557] text-[#FAF8F4]'
                  : 'bg-[#F2EFE9] text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {item.nome} ({item.count})
            </button>
          ))}
        </div>
      )}

      {/* Painel de Resultado após Envio */}
      {submittedAttempt && (
        <section
          aria-label="Resultado da prova"
          className={`mt-8 rounded-xl border p-6 sm:p-8 ${
            submittedAttempt.aprovado
              ? 'bg-[#F0FDF4] border-[#BBF7D0]'
              : 'bg-[#FEF2F2] border-[#FECACA]'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2">
                {submittedAttempt.aprovado ? (
                  <CheckCircle2 className="w-5 h-5 text-[#166534]" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#991B1B]" aria-hidden="true" />
                )}
                <span
                  className={`text-sm font-semibold ${
                    submittedAttempt.aprovado ? 'text-[#166534]' : 'text-[#991B1B]'
                  }`}
                >
                  {submittedAttempt.aprovado
                    ? `Aprovado no critério CFC (≥ ${activeExam.notaCortePercentual}%)`
                    : `Abaixo da nota de corte CFC (${activeExam.notaCortePercentual}%)`}
                </span>
              </div>

              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] font-mono tabular-nums">
                {submittedAttempt.acertos} de {submittedAttempt.totalQuestoes} acertos (
                {submittedAttempt.percentual}%)
              </h2>
              <p className="mt-1.5 text-sm text-[#44403C]">
                Revise abaixo cada questão com o gabarito definitivo e a justificativa completa.
                {annulledCount > 0 &&
                  ` (${annulledCount} ${
                    annulledCount === 1 ? 'questão anulada contabilizada' : 'questões anuladas contabilizadas'
                  } como acerto, seguindo a regra oficial FGV.)`}
              </p>
            </div>

            <button
              type="button"
              onClick={handleRestartExam}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1C1917] bg-white border border-[#E3DDD3] rounded-lg hover:bg-[#FAF8F4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Refazer simulado
            </button>
          </div>

          {/* Filtros de revisão pós-envio */}
          <div className="mt-6 pt-5 border-t border-black/10 flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'todas', label: `Todas (${submittedAttempt.totalQuestoes})` },
                {
                  id: 'erradas',
                  label: `Erradas / em branco (${
                    submittedAttempt.totalQuestoes - submittedAttempt.acertos
                  })`,
                },
                { id: 'corretas', label: `Corretas (${submittedAttempt.acertos})` },
              ] as { id: ReviewFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  reviewFilter === tab.id
                    ? 'bg-[#1D3557] text-[#FAF8F4]'
                    : 'bg-white/80 text-[#1C1917] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Mapa rápido de navegação entre questões (retrátil no celular para economizar tela) */}
      {displayedQuestions.length > 10 && (
        <nav
          aria-label="Navegação rápida entre questões"
          className="mt-5 sm:mt-6 bg-[#FAF8F4] border border-[#E3DDD3] rounded-xl p-3.5 sm:p-4"
        >
          <div className="flex items-center justify-between gap-2 md:mb-3">
            <span className="text-xs font-semibold text-[#57534E]">
              Ir para a questão ({displayedQuestions.length} exibidas)
            </span>
            <span className="hidden md:inline text-[11px] text-[#78716C] font-mono tabular-nums">
              Clique no número para saltar diretamente
            </span>
            <button
              type="button"
              onClick={() => setShowJumpGrid((prev) => !prev)}
              aria-expanded={showJumpGrid}
              className="md:hidden inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 text-xs font-semibold text-[#1D3557] bg-white border border-[#E3DDD3] rounded-md cursor-pointer"
            >
              {showJumpGrid ? (
                <>
                  Ocultar mapa
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                </>
              ) : (
                <>
                  Ver números
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
          <div
            className={`${
              showJumpGrid ? 'flex mt-3' : 'hidden'
            } md:flex flex-wrap gap-1.5`}
          >
            {displayedQuestions.map((q) => {
              const selected = submittedAttempt
                ? submittedAttempt.respostas[q.id]
                : currentAnswers[q.id];
              const isRevealed =
                Boolean(submittedAttempt) ||
                (immediateCheckMode && Boolean(checkedQuestionIds[q.id]));
              let btnStyle = 'bg-white border-[#E3DDD3] text-[#57534E] hover:border-[#1D3557]';
              if (q.anulada) {
                btnStyle = 'bg-[#FEF3C7] border-[#FCD34D] text-[#92400E]';
              } else if (isRevealed) {
                btnStyle =
                  selected === q.gabarito
                    ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#166534]'
                    : 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]';
              } else if (selected) {
                btnStyle = 'bg-[#1D3557] border-[#1D3557] text-[#FAF8F4]';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    scrollToQuestion(q.id);
                    setShowJumpGrid(false);
                  }}
                  className={`min-w-[38px] min-h-[38px] sm:min-w-0 sm:min-h-0 sm:w-8 sm:h-7 rounded border font-mono text-xs font-medium tabular-nums transition-colors cursor-pointer ${btnStyle}`}
                >
                  {String(q.numero).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Lista de Questões */}
      <div className="mt-8 space-y-8">
        {displayedQuestions.length === 0 ? (
          <div className="bg-white border border-[#E3DDD3] rounded-xl p-10 text-center">
            <p className="text-sm text-[#57534E]">
              Nenhuma questão corresponde aos filtros selecionados.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubjectFilter('todas');
                setReviewFilter('todas');
              }}
              className="mt-3 text-xs font-semibold text-[#1D3557] underline underline-offset-4 cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          displayedQuestions.map((question) => {
            const selectedOption = submittedAttempt
              ? submittedAttempt.respostas[question.id]
              : currentAnswers[question.id];
            const isAnnulled = Boolean(question.anulada);
            const isRevealed =
              isAnnulled ||
              Boolean(submittedAttempt) ||
              (immediateCheckMode && Boolean(checkedQuestionIds[question.id]));
            const isCorrect = isAnnulled || selectedOption === question.gabarito;
            const subject = subjectMap.get(question.subjectId);
            const topic = topicMap.get(question.topicId);
            const deepLinkUrl = buildStudyDeepLink(question.topicId, question.sectionId);
            const tablesToRender: ExamTable[] = [
              ...(question.tabela ? [question.tabela] : []),
              ...(question.tabelas || []),
            ];

            return (
              <article
                key={question.id}
                id={`questao-${question.id}`}
                className="scroll-mt-4 md:scroll-mt-24 bg-white border border-[#E3DDD3] rounded-xl p-4 sm:p-8"
              >
                {/* Metadados da questão */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-[#1D3557] tabular-nums">
                      Questão {String(question.numero).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{subject?.nome || 'Disciplina'}</span>
                  </div>

                  {isAnnulled ? (
                    <div className="inline-flex items-center gap-1.5 font-semibold text-[#92400E]">
                      <AlertCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Anulada pela FGV · Ponto atribuído</span>
                    </div>
                  ) : (
                    isRevealed && (
                      <div
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          !selectedOption
                            ? 'text-[#92400E]'
                            : isCorrect
                              ? 'text-[#166534]'
                              : 'text-[#991B1B]'
                        }`}
                      >
                        {!selectedOption ? (
                          <>
                            <AlertCircle className="w-4 h-4" aria-hidden="true" />
                            <span>Não respondida · Gabarito {question.gabarito}</span>
                          </>
                        ) : isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>Correta · Gabarito {question.gabarito}</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            <span>
                              Incorreta (você marcou {selectedOption}) · Gabarito{' '}
                              {question.gabarito}
                            </span>
                          </>
                        )}
                      </div>
                    )
                  )}
                </div>

                {/* Enunciado (preserva quebras de linha de listas e itens romanos FGV) */}
                <p className="mt-4 text-base text-[#1C1917] leading-relaxed max-w-[74ch] whitespace-pre-line">
                  {question.enunciado}
                </p>

                {/* Tabelas da questão, quando houver */}
                {tablesToRender.map((tbl, idx) => (
                  <QuestionTableBlock key={idx} table={tbl} />
                ))}

                {/* Alternativas A, B, C, D */}
                <div
                  className="mt-6 space-y-2.5"
                  role="radiogroup"
                  aria-label={`Alternativas da questão ${question.numero}`}
                >
                  {question.alternativas.map((alt) => {
                    const isChosen = selectedOption === alt.letra;
                    const isOfficialAnswer = !isAnnulled && alt.letra === question.gabarito;

                    let rowClass =
                      'bg-[#FAF8F4] border-[#E3DDD3] text-[#1C1917] hover:border-[#1D3557]/50';
                    let letterClass = 'bg-white border-[#E3DDD3] text-[#57534E]';

                    if (isAnnulled) {
                      rowClass = 'bg-[#FAF8F4]/50 border-[#E3DDD3]/70 text-[#78716C]';
                      letterClass = 'bg-white border-[#E3DDD3] text-[#78716C]';
                    } else if (isRevealed) {
                      if (isOfficialAnswer) {
                        rowClass = 'bg-[#F0FDF4] border-[#86EFAC] text-[#14532D]';
                        letterClass = 'bg-[#166534] border-[#166534] text-white';
                      } else if (isChosen && !isOfficialAnswer) {
                        rowClass = 'bg-[#FEF2F2] border-[#FCA5A5] text-[#7F1D1D]';
                        letterClass = 'bg-[#991B1B] border-[#991B1B] text-white';
                      } else {
                        rowClass = 'bg-[#FAF8F4]/50 border-[#E3DDD3]/70 text-[#78716C]';
                      }
                    } else if (isChosen) {
                      rowClass = 'bg-[#1D3557]/[0.06] border-[#1D3557] text-[#1C1917]';
                      letterClass = 'bg-[#1D3557] border-[#1D3557] text-white';
                    }

                    return (
                      <button
                        key={alt.letra}
                        type="button"
                        disabled={isRevealed}
                        onClick={() => handleSelectOption(question.id, alt.letra)}
                        className={`w-full text-left min-h-[52px] p-3.5 sm:p-4 rounded-lg border transition-colors flex items-start gap-3 sm:gap-3.5 ${rowClass} ${
                          isRevealed ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-md border font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${letterClass}`}
                        >
                          {alt.letra}
                        </span>
                        <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-3">
                          <span className="text-sm sm:text-[15px] leading-relaxed">
                            {alt.texto}
                          </span>
                          {isRevealed && isOfficialAnswer && (
                            <span className="text-xs font-semibold text-[#166534] shrink-0 sm:self-center">
                              Gabarito
                            </span>
                          )}
                          {isRevealed && !isAnnulled && isChosen && !isOfficialAnswer && (
                            <span className="text-xs font-semibold text-[#991B1B] shrink-0 sm:self-center">
                              Sua escolha
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Botão de conferência individual no modo imediato */}
                {immediateCheckMode && !submittedAttempt && !isRevealed && (
                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      disabled={!selectedOption}
                      onClick={() =>
                        setCheckedQuestionIds((prev) => ({ ...prev, [question.id]: true }))
                      }
                      className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-semibold text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      Conferir esta questão
                    </button>
                  </div>
                )}

                {/* Explicação Completa (sempre exibida após correção ou para questões anuladas) */}
                {isRevealed && (
                  <div className="mt-6 bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs font-semibold tracking-wide text-[#1D3557]">
                        {isAnnulled ? 'Nota oficial e comentário técnico' : 'Explicação da resposta'}
                      </h3>
                      {topic && (
                        <span className="text-xs font-mono text-[#57534E]">
                          {topic.normaReferencia}
                        </span>
                      )}
                    </div>

                    {question.notaGabarito && (
                      <p className="mt-2.5 text-xs font-medium text-[#92400E] flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{question.notaGabarito}</span>
                      </p>
                    )}

                    <p className="mt-2.5 text-sm leading-relaxed text-[#292524] whitespace-pre-line">
                      {question.explicacao}
                    </p>

                    {topic && (
                      <div className="mt-4 pt-4 border-t border-[#E3DDD3] flex flex-wrap items-center gap-3">
                        <a
                          href={deepLinkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3557] hover:underline underline-offset-4"
                        >
                          Revisar teoria deste assunto em nova aba
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <span aria-hidden="true" className="text-[#D6D3D1]">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenStudyInPlace(question.topicId, question.sectionId)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          Abrir capítulo aqui
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* Rodapé de Envio da Prova */}
      {!submittedAttempt && (
        <div className="mt-8 sm:mt-10 bg-white border border-[#E3DDD3] rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#1C1917] font-mono tabular-nums">
              {answeredCount} de {validQuestionsCount} questões válidas respondidas
            </p>
            {showUnansweredConfirm ? (
              <p className="mt-1 text-xs text-[#92400E] font-medium">
                Ainda restam {unansweredCount}{' '}
                {unansweredCount === 1 ? 'questão em branco' : 'questões em branco'}. Clique em
                &ldquo;Confirmar envio mesmo assim&rdquo; para ver o gabarito comentado agora.
              </p>
            ) : (
              <p className="mt-1 text-xs text-[#57534E]">
                Ao enviar, todas as questões mostrarão se estão certas ou erradas com explicação
                detalhada.
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 shrink-0 w-full sm:w-auto">
            {showUnansweredConfirm && (
              <button
                type="button"
                onClick={() => setShowUnansweredConfirm(false)}
                className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#57534E] bg-[#FAF8F4] sm:bg-transparent border border-[#E3DDD3] sm:border-0 rounded-lg hover:text-[#1C1917] cursor-pointer"
              >
                Voltar e completar
              </button>
            )}
            <button
              type="button"
              onClick={handleAttemptSubmit}
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {showUnansweredConfirm ? 'Confirmar envio mesmo assim' : 'Enviar prova e corrigir'}
            </button>
          </div>
        </div>
      )}

      {/* Histórico de Tentativas Salvo Localmente */}
      {examHistoryForSelected.length > 0 && (
        <section className="mt-12 pt-8 border-t border-[#E3DDD3]">
          <h2 className="font-serif text-lg font-semibold text-[#1C1917]">
            Histórico recente neste simulado
          </h2>
          <div className="mt-4 overflow-x-auto bg-white border border-[#E3DDD3] rounded-xl">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E3DDD3] bg-[#FAF8F4] text-xs text-[#57534E]">
                <tr>
                  <th className="py-3 px-4 font-medium">Data</th>
                  <th className="py-3 px-4 font-medium">Pontuação</th>
                  <th className="py-3 px-4 font-medium">Aproveitamento</th>
                  <th className="py-3 px-4 font-medium">Situação CFC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DDD3]/70">
                {examHistoryForSelected.map((att) => (
                  <tr key={att.id}>
                    <td className="py-3 px-4 text-[#57534E] font-mono text-xs tabular-nums">
                      {new Date(att.dataIso).toLocaleString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-[#1C1917]">
                      {att.acertos}/{att.totalQuestoes}
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-[#1C1917]">
                      {att.percentual}%
                    </td>
                    <td
                      className={`py-3 px-4 font-medium ${
                        att.aprovado ? 'text-[#166534]' : 'text-[#991B1B]'
                      }`}
                    >
                      {att.aprovado ? 'Aprovado (≥ 50%)' : 'Abaixo da corte'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
