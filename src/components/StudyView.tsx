import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookCheck,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Eye,
  FileText,
  Layers,
  List,
  Network,
  Search,
  X,
} from 'lucide-react';
import { StudyDataset, StudyTopic } from '../types/study';
import { PdfViewerDocument } from './PdfViewerModal';

interface StudyViewProps {
  dataset: StudyDataset;
  selectedTopicId: string;
  highlightedSectionId?: string;
  readTopicIds: string[];
  onSelectTopic: (topicId: string, sectionId?: string) => void;
  onToggleReadTopic: (topicId: string) => void;
  onPracticeTopicFlashcards: (topicId: string) => void;
  onOpenExams: () => void;
  onOpenSources: () => void;
  onOpenPdf: (doc: PdfViewerDocument) => void;
}

export const StudyView: React.FC<StudyViewProps> = ({
  dataset,
  selectedTopicId,
  highlightedSectionId,
  readTopicIds,
  onSelectTopic,
  onToggleReadTopic,
  onPracticeTopicFlashcards,
  onOpenExams,
  onOpenSources,
  onOpenPdf,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('todos');
  const [activeSpotlightId, setActiveSpotlightId] = useState<string | undefined>(
    highlightedSectionId
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Atualiza destaque e rola até a seção exata quando aberto via flashcard ou questão
  useEffect(() => {
    if (!highlightedSectionId) return;
    setActiveSpotlightId(highlightedSectionId);

    const scrollTimer = window.setTimeout(() => {
      const target = document.getElementById(`secao-${highlightedSectionId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);

    const clearTimer = window.setTimeout(() => {
      setActiveSpotlightId(undefined);
    }, 2800);

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(clearTimer);
    };
  }, [highlightedSectionId, selectedTopicId]);

  // Trava rolagem do fundo quando o drawer de capítulos está aberto no celular/tablet
  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileDrawerOpen]);

  const subjectMap = useMemo(() => {
    return new Map(dataset.subjects.map((s) => [s.id, s]));
  }, [dataset.subjects]);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...dataset.topics]
      .sort((a, b) => a.ordem - b.ordem)
      .filter((topic) => {
        if (
          selectedSubjectFilter !== 'todos' &&
          topic.subjectId !== selectedSubjectFilter
        ) {
          return false;
        }
        if (!q) return true;
        const subjectName = subjectMap.get(topic.subjectId)?.nome.toLowerCase() || '';
        const inHeader =
          topic.titulo.toLowerCase().includes(q) ||
          topic.normaReferencia.toLowerCase().includes(q) ||
          topic.resumo.toLowerCase().includes(q) ||
          subjectName.includes(q);
        const inMindMaps = (topic.mapasMentais || []).some(
          (mm) =>
            mm.titulo.toLowerCase().includes(q) ||
            mm.norma.toLowerCase().includes(q)
        );
        if (inHeader || inMindMaps) return true;
        return topic.secoes.some(
          (sec) =>
            sec.subtitulo.toLowerCase().includes(q) ||
            sec.paragrafos.some((p) => p.toLowerCase().includes(q)) ||
            (sec.pontosChave || []).some((pt) => pt.toLowerCase().includes(q))
        );
      });
  }, [dataset.topics, searchQuery, selectedSubjectFilter, subjectMap]);

  const activeTopic: StudyTopic | undefined = useMemo(() => {
    return (
      dataset.topics.find((t) => t.id === selectedTopicId) ||
      filteredTopics[0] ||
      dataset.topics[0]
    );
  }, [dataset.topics, selectedTopicId, filteredTopics]);

  const essentialPdfs = useMemo(() => {
    return (dataset.documentosPdf || []).filter(
      (doc) => doc.categoria === 'Edital Oficial' || doc.categoria === 'Prova Oficial'
    );
  }, [dataset.documentosPdf]);

  const relatedFlashcardsCount = useMemo(() => {
    if (!activeTopic) return 0;
    return dataset.flashcards.filter((f) => f.topicId === activeTopic.id).length;
  }, [dataset.flashcards, activeTopic]);

  const relatedQuestionsCount = useMemo(() => {
    if (!activeTopic) return 0;
    return dataset.exams.reduce(
      (acc, exam) =>
        acc + exam.questoes.filter((q) => q.topicId === activeTopic.id).length,
      0
    );
  }, [dataset.exams, activeTopic]);

  const sortedAllTopics = useMemo(
    () => [...dataset.topics].sort((a, b) => a.ordem - b.ordem),
    [dataset.topics]
  );

  const currentTopicIndex = useMemo(() => {
    if (!activeTopic) return -1;
    return sortedAllTopics.findIndex((t) => t.id === activeTopic.id);
  }, [sortedAllTopics, activeTopic]);

  const nextTopic =
    currentTopicIndex >= 0 && currentTopicIndex < sortedAllTopics.length - 1
      ? sortedAllTopics[currentTopicIndex + 1]
      : undefined;

  const isTopicRead = activeTopic ? readTopicIds.includes(activeTopic.id) : false;
  const activeSubject = activeTopic ? subjectMap.get(activeTopic.subjectId) : undefined;

  const handleChooseTopic = (topicId: string) => {
    onSelectTopic(topicId);
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderChapterList = () => {
    if (filteredTopics.length === 0) {
      return (
        <div className="py-8 text-sm text-[#57534E] space-y-3">
          <p>Nenhum capítulo encontrado para esse filtro.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedSubjectFilter('todos');
            }}
            className="text-[#1D3557] font-medium underline underline-offset-4 cursor-pointer min-h-[44px]"
          >
            Mostrar todos os capítulos
          </button>
        </div>
      );
    }

    return (
      <ul className="divide-y divide-[#E3DDD3]/70">
        {filteredTopics.map((topic) => {
          const isSelected = activeTopic?.id === topic.id;
          const isRead = readTopicIds.includes(topic.id);
          const subj = subjectMap.get(topic.subjectId);
          return (
            <li key={topic.id}>
              <button
                type="button"
                onClick={() => handleChooseTopic(topic.id)}
                className={`w-full text-left py-3.5 px-3 rounded-lg transition-colors cursor-pointer flex items-start gap-3 min-h-[56px] ${
                  isSelected
                    ? 'bg-white border border-[#E3DDD3]'
                    : 'hover:bg-[#F2EFE9]/70 border border-transparent'
                }`}
              >
                <span className="font-mono text-xs tabular-nums text-[#57534E] pt-0.5 shrink-0">
                  {String(topic.ordem).padStart(2, '0')}.
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-[#57534E] truncate">
                      {subj?.nome || 'Disciplina'}
                    </span>
                    {isRead && (
                      <span className="text-xs font-medium text-[#166534] inline-flex items-center gap-1 shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Lido
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1 text-sm leading-snug ${
                      isSelected
                        ? 'font-semibold text-[#1D3557]'
                        : 'font-medium text-[#1C1917]'
                    }`}
                  >
                    {topic.titulo}
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#78716C] truncate">
                    {topic.normaReferencia}
                    {topic.mapasMentais && topic.mapasMentais.length > 0 && (
                      <span className="font-sans text-[#1D3557] font-medium">
                        {' '}
                        · {topic.mapasMentais.length}{' '}
                        {topic.mapasMentais.length === 1
                          ? 'mapa mental'
                          : 'mapas mentais'}
                      </span>
                    )}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      {/* Cabeçalho Editorial da Seção */}
      <div className="pb-6 sm:pb-8 border-b border-[#E3DDD3] flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#57534E]">
            {dataset.edicao} · {dataset.topics.length} capítulos ·{' '}
            <span className="font-mono tabular-nums">
              {readTopicIds.length}/{dataset.topics.length}
            </span>{' '}
            concluídos
          </p>
          <h1 className="mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
            Material de Estudo
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Leia a teoria organizada por disciplina e norma oficial. Cada seção está
            conectada diretamente aos flashcards, mapas mentais e questões de simulado.
          </p>
        </div>

        {/* Busca editorial */}
        <div className="w-full lg:w-80 shrink-0">
          <label htmlFor="study-search" className="sr-only">
            Buscar no material de estudo
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="study-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar norma, termo ou assunto..."
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 text-base sm:text-sm bg-white border border-[#E3DDD3] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#1D3557]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filtro de Disciplinas (scroll horizontal limpo no celular/tablet) */}
      <div className="py-4 border-b border-[#E3DDD3] flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => setSelectedSubjectFilter('todos')}
          className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedSubjectFilter === 'todos'
              ? 'bg-[#1D3557] text-[#FAF8F4]'
              : 'bg-[#F2EFE9] text-[#57534E] hover:text-[#1C1917]'
          }`}
        >
          Todas as disciplinas
        </button>
        {dataset.subjects.map((subject) => {
          const active = selectedSubjectFilter === subject.id;
          return (
            <button
              key={subject.id}
              type="button"
              onClick={() => setSelectedSubjectFilter(subject.id)}
              className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#1D3557] text-[#FAF8F4]'
                  : 'bg-[#F2EFE9] text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {subject.nome}
            </button>
          );
        })}
      </div>

      {/* Seletor Rápido de Capítulos para Celular e Tablet (evita rolar lista longa antes de ler) */}
      <div className="lg:hidden mt-5">
        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className="w-full min-h-[52px] px-4 py-3 bg-white border border-[#E3DDD3] rounded-xl flex items-center justify-between gap-3 text-left hover:border-[#1D3557]/50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <List className="w-4 h-4 text-[#1D3557] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#57534E]">
                Capítulos ({filteredTopics.length} disponíveis) · Toque para trocar
              </p>
              <p className="text-sm font-semibold text-[#1C1917] truncate">
                {activeTopic
                  ? `${String(activeTopic.ordem).padStart(2, '0')}. ${activeTopic.titulo}`
                  : 'Selecionar capítulo'}
              </p>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-[#57534E] shrink-0" aria-hidden="true" />
        </button>

        {/* Resultados da busca instantânea no mobile/tablet */}
        {(searchQuery.trim() !== '' || selectedSubjectFilter !== 'todos') &&
          filteredTopics.length > 0 && (
            <div className="mt-3 bg-[#FAF8F4] border border-[#E3DDD3] rounded-xl p-3">
              <p className="text-xs font-medium text-[#57534E] px-2 pb-2">
                {filteredTopics.length}{' '}
                {filteredTopics.length === 1
                  ? 'capítulo encontrado'
                  : 'capítulos encontrados'}
                :
              </p>
              <div className="max-h-64 overflow-y-auto">{renderChapterList()}</div>
            </div>
          )}
      </div>

      {/* Drawer (Bottom Sheet) de Capítulos no Celular e Tablet */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Selecionar capítulo de estudo"
          className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-xs"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="bg-[#FAF8F4] rounded-t-3xl max-h-[82vh] flex flex-col border-t border-[#E3DDD3] pb-[env(safe-area-inset-bottom)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pt-3 pb-2 px-5 flex flex-col items-center border-b border-[#E3DDD3]">
              <div
                aria-hidden="true"
                className="w-10 h-1.5 rounded-full bg-[#D6D3D1] mb-3"
              />
              <div className="w-full flex items-center justify-between">
                <h2 className="font-serif text-lg font-semibold text-[#1C1917]">
                  Índice de Capítulos ({filteredTopics.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Fechar índice"
                  className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto px-4 py-3 flex-1">{renderChapterList()}</div>
          </div>
        </div>
      )}

      {/* Grade Assimétrica: Índice Lateral no Desktop (30%) + Coluna de Leitura Editorial (70%) */}
      <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Índice Lateral (Desktop) */}
        <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div>
            <h2 className="text-xs font-semibold tracking-wide text-[#57534E] pb-3 border-b border-[#E3DDD3]">
              Índice de Capítulos ({filteredTopics.length})
            </h2>
            <div className="mt-1">{renderChapterList()}</div>
          </div>

          {/* Atalhos das Seções do Capítulo Atual */}
          {activeTopic && activeTopic.secoes.length > 0 && (
            <div className="pt-4 border-t border-[#E3DDD3]">
              <h3 className="text-xs font-semibold tracking-wide text-[#57534E] mb-3">
                Neste capítulo
              </h3>
              <ul className="space-y-2">
                {activeTopic.secoes.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#secao-${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById(`secao-${sec.id}`);
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                      }}
                      className="text-sm text-[#57534E] hover:text-[#1D3557] flex items-center gap-1.5 transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{sec.subtitulo}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Acesso Rápido aos Documentos Oficiais (abre no leitor integrado) */}
          {essentialPdfs.length > 0 && (
            <div className="pt-4 border-t border-[#E3DDD3]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-xs font-semibold tracking-wide text-[#57534E]">
                  Documentos Oficiais FGV
                </h3>
                <button
                  type="button"
                  onClick={onOpenSources}
                  className="text-xs font-medium text-[#1D3557] hover:underline underline-offset-4 cursor-pointer"
                >
                  Ver todos ({dataset.documentosPdf?.length || 0})
                </button>
              </div>
              <ul className="divide-y divide-[#E3DDD3]/70">
                {essentialPdfs.map((doc) => (
                  <li key={doc.id} className="py-2 first:pt-0">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPdf({
                          url: doc.url,
                          titulo: doc.titulo,
                          subtitulo: `${doc.categoria} · ${doc.edicao}`,
                        })
                      }
                      className="group w-full flex items-start gap-2.5 text-left cursor-pointer"
                    >
                      <FileText
                        className="w-4 h-4 text-[#57534E] group-hover:text-[#1D3557] shrink-0 mt-0.5 transition-colors"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-[#1C1917] group-hover:text-[#1D3557] leading-snug transition-colors">
                          {doc.titulo}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#78716C] truncate">
                          {doc.categoria} · {doc.edicao}
                        </p>
                      </div>
                      <Eye
                        className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#1D3557] shrink-0 mt-0.5 transition-colors"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Área Principal de Leitura Editorial */}
        <main className="lg:col-span-8">
          {!activeTopic ? (
            <div className="bg-white border border-[#E3DDD3] rounded-xl p-8 sm:p-10 text-center">
              <BookOpen className="w-8 h-8 text-[#57534E] mx-auto" />
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#1C1917]">
                Nenhum material cadastrado
              </h2>
              <p className="mt-2 text-sm text-[#57534E]">
                Adicione seu primeiro capítulo na aba Conteúdo para começar a estudar.
              </p>
            </div>
          ) : (
            <article className="bg-white border border-[#E3DDD3] rounded-xl p-5 sm:p-8 lg:p-12">
              {/* Metadados limpos sem pílulas */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57534E]">
                <span className="font-medium text-[#1D3557]">
                  {activeSubject?.nome || 'Disciplina'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono break-words">{activeTopic.normaReferencia}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {activeTopic.tempoLeituraMin} min de leitura
                </span>
              </div>

              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-tight">
                {String(activeTopic.ordem).padStart(2, '0')}. {activeTopic.titulo}
              </h2>

              <p className="mt-4 text-[15px] sm:text-lg text-[#44403C] leading-relaxed max-w-[68ch]">
                {activeTopic.resumo}
              </p>

              {/* Ações integradas do capítulo */}
              <div className="mt-6 pt-5 border-t border-[#E3DDD3] grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onPracticeTopicFlashcards(activeTopic.id)}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  Praticar flashcards ({relatedFlashcardsCount})
                </button>

                <button
                  type="button"
                  onClick={() => onToggleReadTopic(activeTopic.id)}
                  className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isTopicRead
                      ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]'
                      : 'bg-white border-[#E3DDD3] text-[#1C1917] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <BookCheck className="w-4 h-4" aria-hidden="true" />
                  {isTopicRead ? 'Capítulo concluído' : 'Marcar como lido'}
                </button>

                {relatedQuestionsCount > 0 && (
                  <button
                    type="button"
                    onClick={onOpenExams}
                    className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 text-sm font-medium text-[#57534E] hover:text-[#1D3557] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {relatedQuestionsCount}{' '}
                    {relatedQuestionsCount === 1
                      ? 'questão em simulados'
                      : 'questões em simulados'}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Atalho rápido de seções no celular/tablet */}
              {activeTopic.secoes.length > 1 && (
                <div className="lg:hidden mt-6 pt-5 border-t border-[#E3DDD3]">
                  <p className="text-xs font-semibold text-[#57534E] mb-2.5">
                    Neste capítulo
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeTopic.secoes.map((sec, idx) => (
                      <a
                        key={sec.id}
                        href={`#secao-${sec.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById(`secao-${sec.id}`);
                          if (el) {
                            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }}
                        className="px-3 py-2 text-xs font-medium text-[#1D3557] bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg leading-snug"
                      >
                        {idx + 1}. {sec.subtitulo}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Mapas Mentais do Capítulo (abre no leitor integrado no navegador) */}
              {activeTopic.mapasMentais && activeTopic.mapasMentais.length > 0 && (
                <div className="mt-6 bg-[#FAF8F4] border border-[#E3DDD3] rounded-xl p-4 sm:p-5 max-w-[68ch]">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#1D3557]">
                    <Network className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {activeTopic.mapasMentais.length === 1
                        ? 'Mapa Mental de Revisão do Capítulo (PDF)'
                        : `Mapas Mentais de Revisão do Capítulo (${activeTopic.mapasMentais.length} PDFs)`}
                    </span>
                  </div>
                  <ul className="mt-3.5 divide-y divide-[#E3DDD3]/80">
                    {activeTopic.mapasMentais.map((mm) => (
                      <li
                        key={mm.id}
                        className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#1C1917] leading-snug">
                            {mm.titulo}
                          </p>
                          <p className="mt-0.5 text-xs text-[#57534E]">
                            <span className="font-mono text-[#1D3557]">{mm.norma}</span>
                            {mm.origem ? ` · ${mm.origem}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenPdf({
                              url: mm.url,
                              titulo: mm.titulo,
                              subtitulo: `${mm.norma}${mm.origem ? ` · ${mm.origem}` : ''}`,
                            })
                          }
                          className="min-h-[42px] w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1D3557] bg-white border border-[#E3DDD3] hover:border-[#1D3557] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          Ler mapa mental
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Corpo das Seções de Estudo */}
              <div className="mt-8 sm:mt-10 space-y-10 sm:space-y-12 max-w-[68ch]">
                {activeTopic.secoes.map((secao) => {
                  const isSpotlit = activeSpotlightId === secao.id;
                  return (
                    <section
                      key={secao.id}
                      id={`secao-${secao.id}`}
                      className={`scroll-mt-6 md:scroll-mt-24 p-2.5 -m-2.5 sm:p-3 sm:-m-3 transition-colors ${
                        isSpotlit ? 'anchor-spotlight' : ''
                      }`}
                    >
                      {isSpotlit && (
                        <p className="mb-2 text-xs font-medium text-[#1D3557]">
                          Trecho de referência aberto a partir do seu estudo
                        </p>
                      )}
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917]">
                        {secao.subtitulo}
                      </h3>

                      <div className="mt-3.5 sm:mt-4 space-y-4 text-[15px] sm:text-[16px] leading-[1.75] text-[#292524]">
                        {secao.paragrafos.map((paragrafo, idx) => (
                          <p key={idx}>{paragrafo}</p>
                        ))}
                      </div>

                      {/* Pontos-chave sem borda esquerda grossa */}
                      {secao.pontosChave && secao.pontosChave.length > 0 && (
                        <div className="mt-6 bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg p-4 sm:p-5">
                          <h4 className="text-xs font-semibold tracking-wide text-[#1D3557]">
                            Pontos-chave para a prova FGV
                          </h4>
                          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#292524]">
                            {secao.pontosChave.map((ponto, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="font-mono text-xs text-[#1D3557] pt-0.5 shrink-0"
                                >
                                  0{idx + 1}.
                                </span>
                                <span>{ponto}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Quadro de Fórmula / Exemplo Contábil */}
                      {secao.formulaOuExemplo && (
                        <div className="mt-6 bg-[#F2EFE9] border border-[#E3DDD3] rounded-lg p-4 sm:p-5 overflow-hidden">
                          <h4 className="text-xs font-semibold tracking-wide text-[#57534E]">
                            {secao.formulaOuExemplo.titulo}
                          </h4>
                          <pre className="mt-3 font-mono text-xs sm:text-[13px] leading-relaxed text-[#1C1917] whitespace-pre-wrap break-words overflow-x-auto tabular-nums">
                            {secao.formulaOuExemplo.conteudo}
                          </pre>
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>

              {/* Rodapé do Capítulo */}
              {nextTopic && (
                <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-[#E3DDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#57534E]">Próximo capítulo</p>
                    <p className="mt-0.5 font-serif text-lg font-semibold text-[#1C1917]">
                      {String(nextTopic.ordem).padStart(2, '0')}. {nextTopic.titulo}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleChooseTopic(nextTopic.id)}
                    className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1D3557] bg-[#F2EFE9] hover:bg-[#E7E2D8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Continuar leitura
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </article>
          )}
        </main>
      </div>
    </div>
  );
};
