import React, { useEffect, useState } from 'react';
import { ContentManagerView } from './components/ContentManagerView';
import { EditalAnalysisView } from './components/EditalAnalysisView';
import { ExamsView } from './components/ExamsView';
import { FlashcardsView } from './components/FlashcardsView';
import { PdfViewerDocument, PdfViewerModal } from './components/PdfViewerModal';
import { SourcesView } from './components/SourcesView';
import { StudyView } from './components/StudyView';
import { TopBar } from './components/TopBar';
import {
  AppSection,
  ExamAttempt,
  FlashcardStatus,
  OptionLetter,
  StudyDataset,
  StudyProgress,
} from './types/study';
import {
  loadDataset,
  loadProgress,
  readUrlNavigation,
  resetDatasetToDefault,
  saveDataset,
  saveProgress,
  syncUrlNavigation,
} from './utils/storage';

export function App() {
  const [dataset, setDataset] = useState<StudyDataset>(() => loadDataset());
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  // Lê deep-link da URL ao iniciar (permite que "Abrir conteúdo em nova aba" caia direto na seção exata)
  const initialNav = readUrlNavigation();
  const [activeSection, setActiveSection] = useState<AppSection>(initialNav.secao);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(() => {
    if (initialNav.topico) return initialNav.topico;
    return loadDataset().topics[0]?.id || '';
  });
  const [highlightedSectionId, setHighlightedSectionId] = useState<string | undefined>(
    initialNav.ancora
  );
  const [flashcardTopicFilter, setFlashcardTopicFilter] = useState<string | undefined>(
    undefined
  );
  const [activePdf, setActivePdf] = useState<PdfViewerDocument | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    if (section === 'estudo') {
      syncUrlNavigation('estudo', { topico: selectedTopicId });
    } else {
      syncUrlNavigation(section);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTopic = (topicId: string, sectionId?: string) => {
    setSelectedTopicId(topicId);
    setHighlightedSectionId(sectionId);
    setActiveSection('estudo');
    syncUrlNavigation('estudo', { topico: topicId, ancora: sectionId });
  };

  const handleToggleReadTopic = (topicId: string) => {
    setProgress((prev) => {
      const exists = prev.readTopicIds.includes(topicId);
      const nextRead = exists
        ? prev.readTopicIds.filter((id) => id !== topicId)
        : [...prev.readTopicIds, topicId];
      return { ...prev, readTopicIds: nextRead };
    });
  };

  const handlePracticeTopicFlashcards = (topicId: string) => {
    setFlashcardTopicFilter(topicId);
    setActiveSection('flashcards');
    syncUrlNavigation('flashcards');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRateFlashcard = (cardId: string, status: FlashcardStatus) => {
    setProgress((prev) => ({
      ...prev,
      flashcardStatuses: {
        ...prev.flashcardStatuses,
        [cardId]: status,
      },
    }));
  };

  const handleUpdateExamDraft = (
    examId: string,
    answers: Record<string, OptionLetter>
  ) => {
    setProgress((prev) => ({
      ...prev,
      examDrafts: {
        ...prev.examDrafts,
        [examId]: answers,
      },
    }));
  };

  const handleSubmitExam = (attempt: ExamAttempt) => {
    setProgress((prev) => ({
      ...prev,
      examAttempts: [attempt, ...prev.examAttempts].slice(0, 30),
    }));
    showToast(
      `Prova corrigida: ${attempt.acertos}/${attempt.totalQuestoes} acertos (${attempt.percentual}%).`
    );
  };

  const handleUpdateDataset = (nextDataset: StudyDataset, message: string) => {
    setDataset(nextDataset);
    saveDataset(nextDataset);
    if (
      nextDataset.topics.length > 0 &&
      !nextDataset.topics.some((t) => t.id === selectedTopicId)
    ) {
      setSelectedTopicId(nextDataset.topics[0].id);
    }
    showToast(message);
  };

  const handleResetDefault = () => {
    const restored = resetDatasetToDefault();
    setDataset(restored);
    setSelectedTopicId(restored.topics[0]?.id || '');
    showToast('Base padrão do CFC 2026 restaurada.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917] pb-20 md:pb-0">
      <TopBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onStartExam={() => handleNavigate('provas')}
      />

      <div className="flex-1">
        {activeSection === 'estudo' && (
          <StudyView
            dataset={dataset}
            selectedTopicId={selectedTopicId}
            highlightedSectionId={highlightedSectionId}
            readTopicIds={progress.readTopicIds}
            onSelectTopic={handleSelectTopic}
            onToggleReadTopic={handleToggleReadTopic}
            onPracticeTopicFlashcards={handlePracticeTopicFlashcards}
            onOpenExams={() => handleNavigate('provas')}
            onOpenSources={() => handleNavigate('fontes')}
            onOpenPdf={setActivePdf}
          />
        )}

        {activeSection === 'flashcards' && (
          <FlashcardsView
            dataset={dataset}
            flashcardStatuses={progress.flashcardStatuses}
            initialTopicFilter={flashcardTopicFilter}
            onClearInitialTopicFilter={() => setFlashcardTopicFilter(undefined)}
            onRateFlashcard={handleRateFlashcard}
            onOpenStudyInPlace={(topicId, sectionId) => {
              handleSelectTopic(topicId, sectionId);
            }}
          />
        )}

        {activeSection === 'provas' && (
          <ExamsView
            dataset={dataset}
            examAttempts={progress.examAttempts}
            examDrafts={progress.examDrafts}
            onUpdateDraft={handleUpdateExamDraft}
            onSubmitExam={handleSubmitExam}
            onOpenStudyInPlace={(topicId, sectionId) => {
              handleSelectTopic(topicId, sectionId);
            }}
            onOpenPdf={setActivePdf}
          />
        )}

        {activeSection === 'edital' && (
          <EditalAnalysisView
            dataset={dataset}
            onOpenStudyInPlace={(topicId, sectionId) => {
              handleSelectTopic(topicId, sectionId);
            }}
            onPracticeTopicFlashcards={handlePracticeTopicFlashcards}
            onOpenSources={() => handleNavigate('fontes')}
            onOpenPdf={setActivePdf}
          />
        )}

        {activeSection === 'fontes' && (
          <SourcesView dataset={dataset} onOpenPdf={setActivePdf} />
        )}

        {activeSection === 'conteudo' && (
          <ContentManagerView
            dataset={dataset}
            onUpdateDataset={handleUpdateDataset}
            onResetDefault={handleResetDefault}
          />
        )}
      </div>

      {/* Rodapé discreto e útil */}
      <footer className="mt-12 md:mt-16 border-t border-[#E3DDD3] bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#57534E] text-center sm:text-left">
          <span>
            Projeto feito por <span className="font-bold">Artur Gomes (github.com/artgoms)</span> · Progresso salvo automaticamente neste navegador
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={() => handleNavigate('estudo')}
              className="hover:text-[#1C1917] cursor-pointer py-1"
            >
              Estudo
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('flashcards')}
              className="hover:text-[#1C1917] cursor-pointer py-1"
            >
              Flashcards
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('provas')}
              className="hover:text-[#1C1917] cursor-pointer py-1"
            >
              Provas
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('edital')}
              className="hover:text-[#1C1917] cursor-pointer py-1"
            >
              Edital 2026.3
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('fontes')}
              className="hover:text-[#1C1917] cursor-pointer py-1"
            >
              Fontes
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('conteudo')}
              className="hover:text-[#1C1917] cursor-pointer py-1"
            >
              Conteúdo
            </button>
          </div>
        </div>
      </footer>

      {/* Leitor de PDF Integrado no Navegador (sem forçar download) */}
      <PdfViewerModal doc={activePdf} onClose={() => setActivePdf(null)} />

      {/* Toast discreto de confirmação (acima da barra inferior no mobile) */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-5 left-4 right-4 sm:left-auto sm:right-5 z-50 px-4 py-3 bg-[#1C1917] text-[#FAF8F4] text-sm rounded-lg shadow-lg border border-white/10"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
