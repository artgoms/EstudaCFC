import React, { useRef, useState } from 'react';
import {
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  Exam,
  ExamQuestion,
  Flashcard,
  OptionLetter,
  StudyDataset,
  StudyTopic,
} from '../types/study';

interface ContentManagerViewProps {
  dataset: StudyDataset;
  onUpdateDataset: (next: StudyDataset, message: string) => void;
  onResetDefault: () => void;
}

type EditorTab = 'topicos' | 'flashcards' | 'provas';

function slugifyId(prefix: string, text: string): string {
  const clean = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 32);
  return `${prefix}-${clean || 'item'}-${Date.now().toString(36).slice(-4)}`;
}

export const ContentManagerView: React.FC<ContentManagerViewProps> = ({
  dataset,
  onUpdateDataset,
  onResetDefault,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('topicos');
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Formulário Novo Capítulo de Estudo
  const [topicSubjectId, setTopicSubjectId] = useState(dataset.subjects[0]?.id || '');
  const [topicTitle, setTopicTitle] = useState('');
  const [topicNorma, setTopicNorma] = useState('');
  const [topicResumo, setTopicResumo] = useState('');
  const [topicSectionTitle, setTopicSectionTitle] = useState('');
  const [topicContentText, setTopicContentText] = useState('');
  const [topicKeyPointsText, setTopicKeyPointsText] = useState('');

  // Formulário Novo Flashcard
  const [fcTopicId, setFcTopicId] = useState(dataset.topics[0]?.id || '');
  const [fcSectionId, setFcSectionId] = useState(
    dataset.topics[0]?.secoes[0]?.id || ''
  );
  const [fcFrente, setFcFrente] = useState('');
  const [fcVerso, setFcVerso] = useState('');
  const [fcDica, setFcDica] = useState('');

  // Formulário Nova Prova / Nova Questão
  const [selectedExamId, setSelectedExamId] = useState(dataset.exams[0]?.id || '');
  const [newExamTitle, setNewExamTitle] = useState('');
  const [newExamDesc, setNewExamDesc] = useState('');
  const [qTopicId, setQTopicId] = useState(dataset.topics[0]?.id || '');
  const [qEnunciado, setQEnunciado] = useState('');
  const [qAltA, setQAltA] = useState('');
  const [qAltB, setQAltB] = useState('');
  const [qAltC, setQAltC] = useState('');
  const [qAltD, setQAltD] = useState('');
  const [qGabarito, setQGabarito] = useState<OptionLetter>('A');
  const [qExplicacao, setQExplicacao] = useState('');

  const handleExportJson = () => {
    const jsonString = JSON.stringify(dataset, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'caderno-cfc-2026-dados.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    setImportSuccess(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<StudyDataset>;
        if (
          !parsed ||
          !Array.isArray(parsed.subjects) ||
          !Array.isArray(parsed.topics) ||
          !Array.isArray(parsed.flashcards) ||
          !Array.isArray(parsed.exams)
        ) {
          setImportError(
            'Formato inválido. O arquivo JSON deve conter as listas: subjects, topics, flashcards e exams.'
          );
          return;
        }
        const validated: StudyDataset = {
          tituloColecao: parsed.tituloColecao || dataset.tituloColecao,
          edicao: parsed.edicao || dataset.edicao,
          subjects: parsed.subjects,
          topics: parsed.topics,
          flashcards: parsed.flashcards,
          exams: parsed.exams,
        };
        onUpdateDataset(validated, 'Arquivo JSON importado com sucesso.');
        setImportSuccess(
          `Importado: ${validated.topics.length} capítulos, ${validated.flashcards.length} flashcards e ${validated.exams.length} provas.`
        );
      } catch {
        setImportError(
          'Não foi possível ler o arquivo JSON. Verifique se a sintaxe está correta.'
        );
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicTitle.trim() || !topicContentText.trim()) return;

    const paragrafos = topicContentText
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);

    const pontosChave = topicKeyPointsText
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean);

    const nextOrder =
      dataset.topics.reduce((max, t) => Math.max(max, t.ordem), 0) + 1;
    const topicId = slugifyId('topico', topicTitle);
    const sectionId = slugifyId('sec', topicSectionTitle || topicTitle);

    const newTopic: StudyTopic = {
      id: topicId,
      subjectId: topicSubjectId || dataset.subjects[0]?.id || 'geral',
      ordem: nextOrder,
      titulo: topicTitle.trim(),
      normaReferencia: topicNorma.trim() || 'Material próprio',
      tempoLeituraMin: Math.max(2, Math.ceil(paragrafos.join(' ').split(/\s+/).length / 180)),
      resumo: topicResumo.trim() || paragrafos[0]?.slice(0, 180) || '',
      secoes: [
        {
          id: sectionId,
          subtitulo: topicSectionTitle.trim() || '1. Conteúdo Principal',
          paragrafos,
          pontosChave: pontosChave.length > 0 ? pontosChave : undefined,
        },
      ],
    };

    onUpdateDataset(
      { ...dataset, topics: [...dataset.topics, newTopic] },
      'Capítulo adicionado ao material de estudo.'
    );
    setTopicTitle('');
    setTopicNorma('');
    setTopicResumo('');
    setTopicSectionTitle('');
    setTopicContentText('');
    setTopicKeyPointsText('');
  };

  const handleDeleteTopic = (topicId: string) => {
    onUpdateDataset(
      {
        ...dataset,
        topics: dataset.topics.filter((t) => t.id !== topicId),
      },
      'Capítulo removido do material.'
    );
  };

  const selectedTopicForFc = dataset.topics.find((t) => t.id === fcTopicId);

  const handleCreateFlashcard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fcFrente.trim() || !fcVerso.trim() || !fcTopicId) return;

    const linkedTopic = dataset.topics.find((t) => t.id === fcTopicId);
    const newCard: Flashcard = {
      id: slugifyId('fc', fcFrente),
      subjectId: linkedTopic?.subjectId || dataset.subjects[0]?.id || 'geral',
      topicId: fcTopicId,
      sectionId: fcSectionId || linkedTopic?.secoes[0]?.id,
      frente: fcFrente.trim(),
      verso: fcVerso.trim(),
      dicaNorma: fcDica.trim() || linkedTopic?.normaReferencia || 'Referência de estudo',
    };

    onUpdateDataset(
      { ...dataset, flashcards: [...dataset.flashcards, newCard] },
      'Flashcard criado e vinculado ao capítulo.'
    );
    setFcFrente('');
    setFcVerso('');
    setFcDica('');
  };

  const handleDeleteFlashcard = (cardId: string) => {
    onUpdateDataset(
      {
        ...dataset,
        flashcards: dataset.flashcards.filter((c) => c.id !== cardId),
      },
      'Flashcard removido.'
    );
  };

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExamTitle.trim()) return;
    const newExam: Exam = {
      id: slugifyId('prova', newExamTitle),
      titulo: newExamTitle.trim(),
      banca: 'Acervo Próprio · CFC 2026',
      ano: 2026,
      duracaoMin: 60,
      notaCortePercentual: 50,
      descricao: newExamDesc.trim() || 'Simulado personalizado cadastrado na plataforma.',
      questoes: [],
    };
    onUpdateDataset(
      { ...dataset, exams: [...dataset.exams, newExam] },
      'Nova prova criada. Agora adicione as questões abaixo.'
    );
    setSelectedExamId(newExam.id);
    setNewExamTitle('');
    setNewExamDesc('');
  };

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const targetExam = dataset.exams.find((ex) => ex.id === selectedExamId);
    if (
      !targetExam ||
      !qEnunciado.trim() ||
      !qAltA.trim() ||
      !qAltB.trim() ||
      !qAltC.trim() ||
      !qAltD.trim() ||
      !qExplicacao.trim()
    ) {
      return;
    }

    const linkedTopic = dataset.topics.find((t) => t.id === qTopicId);
    const nextNumber = targetExam.questoes.length + 1;
    const newQuestion: ExamQuestion = {
      id: slugifyId('q', qEnunciado),
      numero: nextNumber,
      subjectId: linkedTopic?.subjectId || dataset.subjects[0]?.id || 'geral',
      topicId: qTopicId || dataset.topics[0]?.id || '',
      sectionId: linkedTopic?.secoes[0]?.id,
      enunciado: qEnunciado.trim(),
      alternativas: [
        { letra: 'A', texto: qAltA.trim() },
        { letra: 'B', texto: qAltB.trim() },
        { letra: 'C', texto: qAltC.trim() },
        { letra: 'D', texto: qAltD.trim() },
      ],
      gabarito: qGabarito,
      explicacao: qExplicacao.trim(),
    };

    const updatedExams = dataset.exams.map((ex) =>
      ex.id === targetExam.id
        ? { ...ex, questoes: [...ex.questoes, newQuestion] }
        : ex
    );

    onUpdateDataset(
      { ...dataset, exams: updatedExams },
      `Questão ${nextNumber} adicionada à prova "${targetExam.titulo}".`
    );
    setQEnunciado('');
    setQAltA('');
    setQAltB('');
    setQAltC('');
    setQAltD('');
    setQExplicacao('');
  };

  const handleDeleteQuestion = (examId: string, questionId: string) => {
    const updatedExams = dataset.exams.map((ex) => {
      if (ex.id !== examId) return ex;
      const remaining = ex.questoes
        .filter((q) => q.id !== questionId)
        .map((q, idx) => ({ ...q, numero: idx + 1 }));
      return { ...ex, questoes: remaining };
    });
    onUpdateDataset({ ...dataset, exams: updatedExams }, 'Questão removida da prova.');
  };

  const selectedExamObj = dataset.exams.find((e) => e.id === selectedExamId) || dataset.exams[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-10">
      {/* Cabeçalho e Ações de Arquivo JSON */}
      <div className="pb-6 sm:pb-7 border-b border-[#E3DDD3] flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#57534E]">
            Gerenciamento local · Salvo automaticamente no navegador
          </p>
          <h1 className="mt-1.5 sm:mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#1C1917]">
            Gerenciar Conteúdo e Arquivos
          </h1>
          <p className="mt-2 sm:mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Cadastre seus próprios capítulos, flashcards e questões diretamente por aqui, ou
            exporte e importe tudo em um único arquivo JSON estruturado.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1C1917] bg-white border border-[#E3DDD3] rounded-lg hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            Importar JSON
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Exportar JSON
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="col-span-2 sm:col-span-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-[#57534E] bg-[#FAF8F4] sm:bg-transparent border border-[#E3DDD3] sm:border-0 rounded-lg hover:text-[#991B1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Restaurar CFC 2026
            </button>
          ) : (
            <div className="col-span-2 sm:col-span-1 min-h-[44px] inline-flex items-center justify-center gap-3 px-3 py-1.5 bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-xs">
              <span className="text-[#991B1B] font-medium">Restaurar base inicial?</span>
              <button
                type="button"
                onClick={() => {
                  onResetDefault();
                  setConfirmReset(false);
                }}
                className="font-semibold text-[#991B1B] underline cursor-pointer"
              >
                Sim
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-[#57534E] cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Feedback de importação */}
      {importError && (
        <div className="mt-5 p-4 bg-[#FEF2F2] border border-[#FECACA] rounded-lg flex items-start gap-2.5 text-sm text-[#991B1B]">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{importError}</span>
        </div>
      )}
      {importSuccess && (
        <div className="mt-5 p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg flex items-start gap-2.5 text-sm text-[#166534]">
          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{importSuccess}</span>
        </div>
      )}

      {/* Abas do Editor */}
      <div className="mt-5 sm:mt-6 flex items-center gap-1 sm:gap-2 border-b border-[#E3DDD3] overflow-x-auto no-scrollbar">
        {(
          [
            { id: 'topicos', label: `Capítulos (${dataset.topics.length})` },
            { id: 'flashcards', label: `Flashcards (${dataset.flashcards.length})` },
            { id: 'provas', label: `Provas (${dataset.exams.length})` },
          ] as { id: EditorTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[44px] px-3.5 sm:px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === tab.id
                ? 'border-[#1D3557] text-[#1D3557]'
                : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ABA 1: CAPÍTULOS DE ESTUDO */}
      {activeTab === 'topicos' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCreateTopic}
            className="lg:col-span-6 bg-white border border-[#E3DDD3] rounded-xl p-6 space-y-4"
          >
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              Novo capítulo de estudo
            </h2>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Disciplina
              </label>
              <select
                value={topicSubjectId}
                onChange={(e) => setTopicSubjectId(e.target.value)}
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              >
                {dataset.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nome}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Título do capítulo *
              </label>
              <input
                type="text"
                required
                value={topicTitle}
                onChange={(e) => setTopicTitle(e.target.value)}
                placeholder="Ex.: Demonstração dos Fluxos de Caixa (DFC)"
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Norma ou referência
              </label>
              <input
                type="text"
                value={topicNorma}
                onChange={(e) => setTopicNorma(e.target.value)}
                placeholder="Ex.: NBC TG 03 (CPC 03)"
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Resumo introdutório
              </label>
              <textarea
                rows={2}
                value={topicResumo}
                onChange={(e) => setTopicResumo(e.target.value)}
                placeholder="Síntese curta do que cai na prova sobre este capítulo..."
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Subtítulo da seção
              </label>
              <input
                type="text"
                value={topicSectionTitle}
                onChange={(e) => setTopicSectionTitle(e.target.value)}
                placeholder="Ex.: 1. Classificação das Atividades na DFC"
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Texto do conteúdo * (uma linha por parágrafo)
              </label>
              <textarea
                rows={5}
                required
                value={topicContentText}
                onChange={(e) => setTopicContentText(e.target.value)}
                placeholder="Cole aqui o material de estudo deste assunto..."
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Pontos-chave (opcional, um item por linha)
              </label>
              <textarea
                rows={3}
                value={topicKeyPointsText}
                onChange={(e) => setTopicKeyPointsText(e.target.value)}
                placeholder="Ex.: Método Direto vs Indireto altera apenas o Fluxo Operacional."
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Adicionar capítulo
            </button>
          </form>

          <div className="lg:col-span-6 space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              Capítulos cadastrados
            </h2>
            <div className="bg-white border border-[#E3DDD3] rounded-xl divide-y divide-[#E3DDD3]">
              {dataset.topics.map((topic) => (
                <div
                  key={topic.id}
                  className="p-4 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1C1917]">
                      {String(topic.ordem).padStart(2, '0')}. {topic.titulo}
                    </p>
                    <p className="mt-0.5 text-xs font-mono text-[#57534E]">
                      {topic.normaReferencia} · {topic.secoes.length}{' '}
                      {topic.secoes.length === 1 ? 'seção' : 'seções'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteTopic(topic.id)}
                    aria-label={`Remover capítulo ${topic.titulo}`}
                    className="p-2 text-[#78716C] hover:text-[#991B1B] transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ABA 2: FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCreateFlashcard}
            className="lg:col-span-6 bg-white border border-[#E3DDD3] rounded-xl p-6 space-y-4"
          >
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              Novo flashcard vinculado ao conteúdo
            </h2>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Capítulo de destino (ao clicar em &ldquo;Dúvida&rdquo;) *
              </label>
              <select
                value={fcTopicId}
                onChange={(e) => {
                  const nextId = e.target.value;
                  setFcTopicId(nextId);
                  const found = dataset.topics.find((t) => t.id === nextId);
                  setFcSectionId(found?.secoes[0]?.id || '');
                }}
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              >
                {dataset.topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {String(t.ordem).padStart(2, '0')}. {t.titulo}
                  </option>
                ))}
              </select>
            </div>

            {selectedTopicForFc && selectedTopicForFc.secoes.length > 0 && (
              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">
                  Seção específica dentro do capítulo
                </label>
                <select
                  value={fcSectionId}
                  onChange={(e) => setFcSectionId(e.target.value)}
                  className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
                >
                  {selectedTopicForFc.secoes.map((sec) => (
                    <option key={sec.id} value={sec.id}>
                      {sec.subtitulo}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Frente da carta (Pergunta) *
              </label>
              <textarea
                rows={3}
                required
                value={fcFrente}
                onChange={(e) => setFcFrente(e.target.value)}
                placeholder="Digite a pergunta ou conceito a memorizar..."
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Verso da carta (Resposta certa) *
              </label>
              <textarea
                rows={3}
                required
                value={fcVerso}
                onChange={(e) => setFcVerso(e.target.value)}
                placeholder="Digite a resposta objetiva e correta..."
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Referência / Norma (opcional)
              </label>
              <input
                type="text"
                value={fcDica}
                onChange={(e) => setFcDica(e.target.value)}
                placeholder="Ex.: CPC 27 · Item 55"
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Salvar flashcard
            </button>
          </form>

          <div className="lg:col-span-6 space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              Flashcards cadastrados ({dataset.flashcards.length})
            </h2>
            <div className="bg-white border border-[#E3DDD3] rounded-xl divide-y divide-[#E3DDD3] max-h-[560px] overflow-y-auto">
              {dataset.flashcards.map((card) => (
                <div
                  key={card.id}
                  className="p-4 flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1C1917] line-clamp-2">
                      {card.frente}
                    </p>
                    <p className="mt-1 text-xs font-mono text-[#57534E]">
                      {card.dicaNorma}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteFlashcard(card.id)}
                    aria-label="Remover flashcard"
                    className="p-2 text-[#78716C] hover:text-[#991B1B] transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ABA 3: PROVAS E QUESTÕES */}
      {activeTab === 'provas' && (
        <div className="mt-8 space-y-8">
          {/* Criar nova prova */}
          <form
            onSubmit={handleCreateExam}
            className="bg-white border border-[#E3DDD3] rounded-xl p-6 flex flex-col md:flex-row md:items-end gap-4"
          >
            <div className="flex-1">
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Criar novo caderno de prova
              </label>
              <input
                type="text"
                required
                value={newExamTitle}
                onChange={(e) => setNewExamTitle(e.target.value)}
                placeholder="Ex.: Prova CFC 2025.2 — Caderno Branco"
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-[#57534E] mb-1">
                Descrição breve (opcional)
              </label>
              <input
                type="text"
                value={newExamDesc}
                onChange={(e) => setNewExamDesc(e.target.value)}
                placeholder="Ex.: Questões oficiais comentadas"
                className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Criar prova
            </button>
          </form>

          {/* Adicionar questão e listar questões da prova selecionada */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleCreateQuestion}
              className="lg:col-span-7 bg-white border border-[#E3DDD3] rounded-xl p-6 space-y-4"
            >
              <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                Adicionar questão gabaritada
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Prova de destino
                  </label>
                  <select
                    value={selectedExamObj?.id || ''}
                    onChange={(e) => setSelectedExamId(e.target.value)}
                    className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
                  >
                    {dataset.exams.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.titulo}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Capítulo relacionado (para revisão)
                  </label>
                  <select
                    value={qTopicId}
                    onChange={(e) => setQTopicId(e.target.value)}
                    className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
                  >
                    {dataset.topics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {String(t.ordem).padStart(2, '0')}. {t.titulo}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">
                  Enunciado da questão *
                </label>
                <textarea
                  rows={3}
                  required
                  value={qEnunciado}
                  onChange={(e) => setQEnunciado(e.target.value)}
                  placeholder="Digite o enunciado completo da questão..."
                  className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Alternativa A *
                  </label>
                  <input
                    type="text"
                    required
                    value={qAltA}
                    onChange={(e) => setQAltA(e.target.value)}
                    className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Alternativa B *
                  </label>
                  <input
                    type="text"
                    required
                    value={qAltB}
                    onChange={(e) => setQAltB(e.target.value)}
                    className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Alternativa C *
                  </label>
                  <input
                    type="text"
                    required
                    value={qAltC}
                    onChange={(e) => setQAltC(e.target.value)}
                    className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">
                    Alternativa D *
                  </label>
                  <input
                    type="text"
                    required
                    value={qAltD}
                    onChange={(e) => setQAltD(e.target.value)}
                    className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">
                  Gabarito oficial *
                </label>
                <div className="inline-flex items-center gap-2">
                  {(['A', 'B', 'C', 'D'] as OptionLetter[]).map((letra) => (
                    <button
                      key={letra}
                      type="button"
                      onClick={() => setQGabarito(letra)}
                      className={`w-10 h-10 rounded-lg font-mono text-sm font-semibold border transition-colors cursor-pointer ${
                        qGabarito === letra
                          ? 'bg-[#1D3557] border-[#1D3557] text-white'
                          : 'bg-[#FAF8F4] border-[#E3DDD3] text-[#1C1917]'
                      }`}
                    >
                      {letra}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">
                  Explicação detalhada do gabarito (exibida para acertos e erros) *
                </label>
                <textarea
                  rows={3}
                  required
                  value={qExplicacao}
                  onChange={(e) => setQExplicacao(e.target.value)}
                  placeholder="Explique por que o gabarito está correto e o erro das demais alternativas..."
                  className="w-full px-3 py-2.5 sm:py-2 text-base sm:text-sm bg-[#FAF8F4] border border-[#E3DDD3] rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Salvar questão na prova
              </button>
            </form>

            <div className="lg:col-span-5 space-y-3">
              <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                Questões em {selectedExamObj?.titulo}
              </h2>
              <div className="bg-white border border-[#E3DDD3] rounded-xl divide-y divide-[#E3DDD3] max-h-[600px] overflow-y-auto">
                {selectedExamObj && selectedExamObj.questoes.length > 0 ? (
                  selectedExamObj.questoes.map((q) => (
                    <div
                      key={q.id}
                      className="p-4 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-mono text-[#1D3557] font-semibold">
                          Q{String(q.numero).padStart(2, '0')} · Gabarito {q.gabarito}
                        </p>
                        <p className="mt-1 text-sm text-[#1C1917] line-clamp-2">
                          {q.enunciado}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteQuestion(selectedExamObj.id, q.id)}
                        aria-label={`Remover questão ${q.numero}`}
                        className="p-2 text-[#78716C] hover:text-[#991B1B] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="p-6 text-sm text-[#57534E]">
                    Esta prova ainda não possui questões cadastradas.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
