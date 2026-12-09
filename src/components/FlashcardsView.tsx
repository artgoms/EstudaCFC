import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Shuffle,
  HelpCircle,
} from 'lucide-react';
import { FlashcardStatus, StudyDataset } from '../types/study';
import { buildStudyDeepLink } from '../utils/storage';

interface FlashcardsViewProps {
  dataset: StudyDataset;
  flashcardStatuses: Record<string, FlashcardStatus>;
  initialTopicFilter?: string;
  onClearInitialTopicFilter: () => void;
  onRateFlashcard: (cardId: string, status: FlashcardStatus) => void;
  onOpenStudyInPlace: (topicId: string, sectionId?: string) => void;
}

type StatusFilter = 'todos' | 'revisar' | 'nao_visto' | 'dominado';

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  dataset,
  flashcardStatuses,
  initialTopicFilter,
  onClearInitialTopicFilter,
  onRateFlashcard,
  onOpenStudyInPlace,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<string>('todos');
  const [topicFilter, setTopicFilter] = useState<string>(initialTopicFilter || 'todos');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffleOrder, setShuffleOrder] = useState<string[] | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (initialTopicFilter) {
      setTopicFilter(initialTopicFilter);
      setSubjectFilter('todos');
      setStatusFilter('todos');
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  }, [initialTopicFilter]);

  const subjectMap = useMemo(
    () => new Map(dataset.subjects.map((s) => [s.id, s])),
    [dataset.subjects]
  );

  const topicMap = useMemo(
    () => new Map(dataset.topics.map((t) => [t.id, t])),
    [dataset.topics]
  );

  const filteredCards = useMemo(() => {
    let list = dataset.flashcards.filter((card) => {
      if (subjectFilter !== 'todos' && card.subjectId !== subjectFilter) return false;
      if (topicFilter !== 'todos' && card.topicId !== topicFilter) return false;
      const status = flashcardStatuses[card.id] || 'nao_visto';
      if (statusFilter !== 'todos' && status !== statusFilter) return false;
      return true;
    });

    if (shuffleOrder) {
      const orderIndex = new Map(shuffleOrder.map((id, idx) => [id, idx]));
      list = [...list].sort(
        (a, b) => (orderIndex.get(a.id) ?? 9999) - (orderIndex.get(b.id) ?? 9999)
      );
    }

    return list;
  }, [dataset.flashcards, subjectFilter, topicFilter, statusFilter, flashcardStatuses, shuffleOrder]);

  // Garante índice válido quando a lista filtrada diminui
  const safeIndex =
    filteredCards.length === 0 ? 0 : Math.min(currentIndex, filteredCards.length - 1);
  const currentCard = filteredCards[safeIndex];

  const stats = useMemo(() => {
    let dominados = 0;
    let revisar = 0;
    let naoVistos = 0;
    for (const card of dataset.flashcards) {
      const st = flashcardStatuses[card.id] || 'nao_visto';
      if (st === 'dominado') dominados += 1;
      else if (st === 'revisar') revisar += 1;
      else naoVistos += 1;
    }
    return {
      total: dataset.flashcards.length,
      dominados,
      revisar,
      naoVistos,
    };
  }, [dataset.flashcards, flashcardStatuses]);

  const handleNext = useCallback(() => {
    if (filteredCards.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  }, [filteredCards.length]);

  const handlePrev = useCallback(() => {
    if (filteredCards.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  }, [filteredCards.length]);

  const handleShuffle = () => {
    const ids = dataset.flashcards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffleOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleRate = (status: FlashcardStatus) => {
    if (!currentCard) return;
    onRateFlashcard(currentCard.id, status);
    setIsFlipped(false);
    if (filteredCards.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }
  };

  // Atalhos de teclado: Espaço vira, setas navegam
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const currentCardStatus: FlashcardStatus = currentCard
    ? flashcardStatuses[currentCard.id] || 'nao_visto'
    : 'nao_visto';

  const currentSubject = currentCard ? subjectMap.get(currentCard.subjectId) : undefined;
  const currentTopic = currentCard ? topicMap.get(currentCard.topicId) : undefined;
  const deepLinkUrl = currentCard
    ? buildStudyDeepLink(currentCard.topicId, currentCard.sectionId)
    : '?secao=estudo';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10">
      {/* Cabeçalho e resumo numérico limpo */}
      <div className="pb-6 sm:pb-7 border-b border-[#E3DDD3] flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
        <div>
          <p className="text-xs font-medium text-[#57534E]">
            Revisão ativa ·{' '}
            <span className="hidden sm:inline">
              Atalhos: <span className="font-mono">Espaço</span> vira a carta ·{' '}
              <span className="font-mono">← / →</span> navega
            </span>
            <span className="sm:hidden">Toque para virar · Deslize para trocar</span>
          </p>
          <h1 className="mt-1.5 sm:mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#1C1917]">
            Flashcards de Estudo
          </h1>
        </div>

        {/* Contadores limpos em texto tabular (zero pílulas) */}
        <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-xs sm:text-sm text-[#57534E] font-mono tabular-nums">
          <span>
            <strong className="text-[#166534] font-semibold">{stats.dominados}</strong> dominados
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-[#92400E] font-semibold">{stats.revisar}</strong> para revisar
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-[#1C1917] font-semibold">{stats.naoVistos}</strong> novos
          </span>
        </div>
      </div>

      {/* Barra de Filtros do Baralho */}
      <div className="py-4 sm:py-5 border-b border-[#E3DDD3] flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
          <div className="w-full sm:w-auto">
            <label htmlFor="fc-subject-filter" className="sr-only">
              Filtrar por disciplina
            </label>
            <select
              id="fc-subject-filter"
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value);
                setTopicFilter('todos');
                onClearInitialTopicFilter();
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-3 py-2 text-base sm:text-sm bg-white border border-[#E3DDD3] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#1D3557]"
            >
              <option value="todos">Todas as disciplinas</option>
              {dataset.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nome}
                </option>
              ))}
            </select>
          </div>

          <div className="w-full sm:w-auto">
            <label htmlFor="fc-topic-filter" className="sr-only">
              Filtrar por capítulo
            </label>
            <select
              id="fc-topic-filter"
              value={topicFilter}
              onChange={(e) => {
                setTopicFilter(e.target.value);
                onClearInitialTopicFilter();
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="w-full sm:w-auto sm:max-w-[260px] min-h-[44px] sm:min-h-0 px-3 py-2 text-base sm:text-sm bg-white border border-[#E3DDD3] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#1D3557]"
            >
              <option value="todos">Todos os capítulos</option>
              {dataset.topics
                .filter((t) => subjectFilter === 'todos' || t.subjectId === subjectFilter)
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {String(t.ordem).padStart(2, '0')}. {t.titulo}
                  </option>
                ))}
            </select>
          </div>

          {/* Controle segmentado de status */}
          <div className="grid grid-cols-4 w-full sm:inline-flex sm:w-auto items-center p-1 bg-[#F2EFE9] rounded-lg border border-[#E3DDD3]">
            {(
              [
                { id: 'todos', label: 'Todos' },
                { id: 'revisar', label: 'Revisar' },
                { id: 'nao_visto', label: 'Novos' },
                { id: 'dominado', label: 'Dominados' },
              ] as { id: StatusFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.id);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`min-h-[38px] sm:min-h-0 px-2 sm:px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-white border border-[#E3DDD3] rounded-lg hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
          Embaralhar baralho
        </button>
      </div>

      {/* Palco Principal do Flashcard */}
      {!currentCard ? (
        <div className="mt-10 bg-white border border-[#E3DDD3] rounded-xl p-12 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
            Nenhuma carta neste filtro
          </h2>
          <p className="mt-2 text-sm text-[#57534E]">
            Altere o filtro de status ou disciplina para continuar sua revisão.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubjectFilter('todos');
              setTopicFilter('todos');
              setStatusFilter('todos');
              onClearInitialTopicFilter();
              setCurrentIndex(0);
            }}
            className="mt-6 px-4 py-2 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors cursor-pointer"
          >
            Mostrar todas as cartas
          </button>
        </div>
      ) : (
        <div className="mt-8">
          {/* Barra de posição da carta */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] mb-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-medium text-[#1D3557] truncate">
                {currentSubject?.nome || 'Disciplina'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono truncate">{currentCard.dicaNorma}</span>
            </div>
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 font-mono tabular-nums">
              <span>
                {currentCardStatus === 'dominado'
                  ? 'Dominado'
                  : currentCardStatus === 'revisar'
                    ? 'Revisar'
                    : 'Novo'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {safeIndex + 1} / {filteredCards.length}
              </span>
            </div>
          </div>

          {/* Barra de progresso fina */}
          <div className="h-1 w-full bg-[#E3DDD3] rounded-full overflow-hidden mb-5 sm:mb-6">
            <div
              className="h-full bg-[#1D3557] transition-transform duration-200 origin-left"
              style={{
                transform: `scaleX(${(safeIndex + 1) / filteredCards.length})`,
              }}
            />
          </div>

          {/* Carta com Virada 3D e suporte a gesto de deslizar (swipe) no celular/tablet */}
          <div
            className="flashcard-scene touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className={`flashcard-inner min-h-[380px] sm:min-h-[390px] ${
                isFlipped ? 'is-flipped' : ''
              }`}
            >
              {/* FRENTE DA CARTA */}
              <div
                role="button"
                tabIndex={0}
                aria-label="Virar flashcard para ver a resposta"
                onClick={() => setIsFlipped(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setIsFlipped(true);
                }}
                className="flashcard-face absolute inset-0 bg-white border border-[#E3DDD3] rounded-xl p-5 sm:p-10 lg:p-12 flex flex-col justify-between cursor-pointer hover:border-[#1D3557]/40 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-[#57534E]">
                  <span>Frente · Pergunta</span>
                  <span className="font-mono">
                    {currentTopic ? `Cap. ${String(currentTopic.ordem).padStart(2, '0')}` : ''}
                  </span>
                </div>

                <div className="my-auto py-4 sm:py-6 overflow-y-auto">
                  <p className="font-serif text-lg sm:text-2xl lg:text-[27px] font-normal text-[#1C1917] leading-snug max-w-[42ch]">
                    {currentCard.frente}
                  </p>
                </div>

                <div className="pt-4 sm:pt-5 border-t border-[#E3DDD3]/80 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#57534E]">
                    <span className="hidden sm:inline">
                      Tente formular a resposta mentalmente antes de virar.
                    </span>
                    <span className="sm:hidden">Toque na carta para conferir</span>
                  </span>
                  <span className="text-sm font-medium text-[#1D3557] whitespace-nowrap shrink-0">
                    Virar carta →
                  </span>
                </div>
              </div>

              {/* VERSO DA CARTA */}
              <div className="flashcard-face flashcard-back absolute inset-0 bg-white border border-[#1D3557]/35 rounded-xl p-5 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
                  <span className="font-medium text-[#1D3557]">Verso · Resposta oficial</span>
                  <button
                    type="button"
                    onClick={() => setIsFlipped(false)}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-2 -mr-2 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Voltar para pergunta</span>
                    <span className="sm:hidden">Pergunta</span>
                  </button>
                </div>

                <div className="my-auto py-4 sm:py-5 space-y-3 sm:space-y-4 overflow-y-auto">
                  <p className="text-base sm:text-xl font-medium text-[#1C1917] leading-relaxed">
                    {currentCard.verso}
                  </p>
                  <p className="text-xs font-mono text-[#57534E]">
                    Referência: {currentCard.dicaNorma}
                    {currentTopic ? ` · ${currentTopic.titulo}` : ''}
                  </p>
                </div>

                {/* Ação de Dúvida: Abre o conteúdo teórico correspondente */}
                <div className="pt-4 sm:pt-5 border-t border-[#E3DDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-[#57534E]">
                    <HelpCircle className="w-4 h-4 text-[#1D3557] shrink-0" aria-hidden="true" />
                    <span>Ficou com dúvida sobre esse assunto?</span>
                  </div>
                  <div className="grid grid-cols-2 sm:flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenStudyInPlace(currentCard.topicId, currentCard.sectionId)
                      }
                      className="min-h-[40px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      Ver capítulo
                    </button>
                    <a
                      href={deepLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1D3557] bg-[#F2EFE9] hover:bg-[#E7E2D8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Nova aba
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controles de Autoavaliação e Navegação */}
          <div className="mt-5 sm:mt-6 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            {/* Navegação Anterior / Próxima */}
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={filteredCards.length <= 1}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1C1917] bg-white border border-[#E3DDD3] rounded-lg hover:bg-[#F2EFE9] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Anterior
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={filteredCards.length <= 1}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1C1917] bg-white border border-[#E3DDD3] rounded-lg hover:bg-[#F2EFE9] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Próxima
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Ação principal de Virar ou Avaliar */}
            {!isFlipped ? (
              <button
                type="button"
                onClick={() => setIsFlipped(true)}
                className="min-h-[46px] px-6 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Mostrar resposta
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={() => handleRate('revisar')}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] rounded-lg hover:bg-[#FEF3C7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Revisar
                </button>
                <button
                  type="button"
                  onClick={() => handleRate('dominado')}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#166534] bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg hover:bg-[#DCFCE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Dominei
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
