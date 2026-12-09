import React, { useMemo } from 'react';
import {
  BookOpen,
  Calculator,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { EDITAL_2026_3_INFO } from '../data/editalAndSourcesData';
import { StudyDataset } from '../types/study';
import { buildStudyDeepLink } from '../utils/storage';
import { PdfViewerDocument } from './PdfViewerModal';

interface EditalAnalysisViewProps {
  dataset: StudyDataset;
  onOpenStudyInPlace: (topicId: string, sectionId?: string) => void;
  onPracticeTopicFlashcards: (topicId: string) => void;
  onOpenSources: () => void;
  onOpenPdf: (doc: PdfViewerDocument) => void;
}

export const EditalAnalysisView: React.FC<EditalAnalysisViewProps> = ({
  dataset,
  onOpenStudyInPlace,
  onPracticeTopicFlashcards,
  onOpenSources,
  onOpenPdf,
}) => {
  // Calcula estatísticas reais e 100% auditáveis diretamente a partir das questões oficiais no dataset
  const analytics = useMemo(() => {
    const officialExams = dataset.exams.filter((ex) => ex.tipo !== 'simulado');
    const totalQuestions = officialExams.reduce(
      (sum, ex) => sum + ex.questoes.length,
      0
    );

    const subjectMap = new Map(dataset.subjects.map((s) => [s.id, s]));
    const topicMap = new Map(dataset.topics.map((t) => [t.id, t]));
    const sectionMeta = new Map<
      string,
      { subtitulo: string; topicId: string; topicTitulo: string; subjectNome: string }
    >();

    for (const topic of dataset.topics) {
      const subjNome = subjectMap.get(topic.subjectId)?.nome || '';
      for (const sec of topic.secoes) {
        sectionMeta.set(sec.id, {
          subtitulo: sec.subtitulo,
          topicId: topic.id,
          topicTitulo: topic.titulo,
          subjectNome: subjNome,
        });
      }
    }

    const bySubject = new Map<
      string,
      { total: number; perExam: Record<string, number> }
    >();
    const bySection = new Map<string, number>();

    for (const exam of officialExams) {
      for (const q of exam.questoes) {
        const entry = bySubject.get(q.subjectId) || { total: 0, perExam: {} };
        entry.total += 1;
        entry.perExam[exam.id] = (entry.perExam[exam.id] || 0) + 1;
        bySubject.set(q.subjectId, entry);

        if (q.sectionId) {
          bySection.set(q.sectionId, (bySection.get(q.sectionId) || 0) + 1);
        }
      }
    }

    const subjectRows = Array.from(bySubject.entries())
      .map(([subjectId, data]) => ({
        subjectId,
        nome: subjectMap.get(subjectId)?.nome || subjectId,
        codigo: subjectMap.get(subjectId)?.codigo || '',
        total: data.total,
        percentual: totalQuestions > 0 ? (data.total / totalQuestions) * 100 : 0,
        mediaPorProva:
          officialExams.length > 0 ? data.total / officialExams.length : 0,
        perExam: data.perExam,
      }))
      .sort((a, b) => b.total - a.total);

    const topSections = Array.from(bySection.entries())
      .map(([sectionId, count]) => {
        const meta = sectionMeta.get(sectionId);
        return {
          sectionId,
          count,
          percentual: totalQuestions > 0 ? (count / totalQuestions) * 100 : 0,
          subtitulo: meta?.subtitulo || sectionId,
          topicId: meta?.topicId || '',
          topicTitulo: meta?.topicTitulo || '',
          subjectNome: meta?.subjectNome || '',
          normaReferencia: meta?.topicId
            ? topicMap.get(meta.topicId)?.normaReferencia || ''
            : '',
        };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 15);

    const examShortLabels = officialExams.map((ex) => {
      let short = String(ex.ano);
      if (ex.id.includes('2026-2')) short = '2026.2';
      else if (ex.id.includes('2025-1')) short = '2025.1';
      else if (ex.id.includes('2024-1-rs')) short = '2024.1 RS';
      else if (ex.id.includes('2024-1')) short = '2024.1 Nac.';
      return { id: ex.id, label: short };
    });

    return {
      totalQuestions,
      totalExams: officialExams.length,
      subjectRows,
      topSections,
      examShortLabels,
    };
  }, [dataset]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      {/* Cabeçalho Editorial */}
      <div className="pb-6 sm:pb-8 border-b border-[#E3DDD3] flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-[#57534E]">
            {EDITAL_2026_3_INFO.numero} · {EDITAL_2026_3_INFO.banca} · Publicado em{' '}
            <span className="font-mono tabular-nums">
              {EDITAL_2026_3_INFO.dataPublicacao}
            </span>
          </p>
          <h1 className="mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
            Raio-X do Edital 03/2026 e Incidência Real FGV
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Análise baseada exclusivamente no texto oficial do Edital nº 03/2026 e na contagem
            exata das{' '}
            <span className="font-mono tabular-nums font-medium text-[#1C1917]">
              {analytics.totalQuestions} questões
            </span>{' '}
            das últimas{' '}
            <span className="font-mono tabular-nums font-medium text-[#1C1917]">
              {analytics.totalExams} provas oficiais da FGV
            </span>{' '}
            integradas ao projeto — sem estimativas inventadas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              onOpenPdf({
                url: EDITAL_2026_3_INFO.pdfUrl,
                titulo: 'Edital Oficial CFC nº 03/2026 (Completo)',
                subtitulo: `${EDITAL_2026_3_INFO.banca} · Publicado em ${EDITAL_2026_3_INFO.dataPublicacao}`,
              })
            }
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            Ler Edital no Navegador
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenSources}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1C1917] bg-white border border-[#E3DDD3] rounded-lg hover:bg-[#F2EFE9] transition-colors whitespace-nowrap cursor-pointer"
          >
            Ver todas as fontes e PDFs
          </button>
        </div>
      </div>

      {/* Faixa de Dados Essenciais do Edital (2 colunas no celular/tablet, 4 no desktop) */}
      <section
        aria-label="Dados essenciais do Edital 03/2026"
        className="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        <div className="bg-white border border-[#E3DDD3] rounded-xl p-4 sm:p-5">
          <p className="text-xs text-[#57534E]">Data da prova</p>
          <p className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] font-mono tabular-nums">
            {EDITAL_2026_3_INFO.dataProva}
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-[#57534E]">
            10h às 14h (portões 09h30)
          </p>
        </div>

        <div className="bg-white border border-[#E3DDD3] rounded-xl p-4 sm:p-5">
          <p className="text-xs text-[#57534E]">Nota de corte</p>
          <p className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] font-mono tabular-nums">
            25 / 50 acertos
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-[#57534E]">
            50% mínimo · 4 opções (A–D)
          </p>
        </div>

        <div className="bg-white border border-[#E3DDD3] rounded-xl p-4 sm:p-5">
          <p className="text-xs text-[#57534E]">Vigência normativa</p>
          <p className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] font-mono tabular-nums">
            Até 90 dias antes
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-[#57534E]">
            Item 6.11 · Vigentes até set/2026
          </p>
        </div>

        <div className="bg-white border border-[#E3DDD3] rounded-xl p-4 sm:p-5">
          <p className="text-xs text-[#57534E]">Base real analisada</p>
          <p className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] font-mono tabular-nums">
            {analytics.totalQuestions} questões FGV
          </p>
          <p className="mt-1 text-[11px] sm:text-xs text-[#57534E]">
            2026.2, 2025.1, 2024.1 RS e Nac.
          </p>
        </div>
      </section>

      {/* Bloco 1: Incidência Real por Disciplina (Tabela Auditada) */}
      <section className="mt-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#E3DDD3]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917] flex items-center gap-2.5">
              <TrendingUp className="w-5 h-5 text-[#1D3557]" aria-hidden="true" />
              Incidência Real por Disciplina (Provas FGV 2024–2026)
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Contagem exata por caderno oficial. Contabilidade Geral e NBCs sozinha representa{' '}
              <span className="font-mono font-semibold text-[#1C1917] tabular-nums">
                50,0%
              </span>{' '}
              da prova — o suficiente para atingir a nota mínima se bem dominada junto com as
              disciplinas de peso constante.
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto bg-white border border-[#E3DDD3] rounded-xl">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#E3DDD3] bg-[#FAF8F4] text-xs text-[#57534E]">
                <th className="py-3 px-4 font-semibold">Disciplina</th>
                {analytics.examShortLabels.map((ex) => (
                  <th
                    key={ex.id}
                    className="py-3 px-3 font-semibold text-right whitespace-nowrap font-mono"
                  >
                    {ex.label}
                  </th>
                ))}
                <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">
                  Total ({analytics.totalQuestions})
                </th>
                <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">
                  Média / prova
                </th>
                <th className="py-3 px-4 font-semibold w-44">Participação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3DDD3]/70">
              {analytics.subjectRows.map((row) => (
                <tr key={row.subjectId} className="hover:bg-[#FAF8F4]/60">
                  <td className="py-3 px-4 font-medium text-[#1C1917]">
                    {row.nome}
                  </td>
                  {analytics.examShortLabels.map((ex) => (
                    <td
                      key={ex.id}
                      className="py-3 px-3 text-right font-mono text-xs tabular-nums text-[#57534E]"
                    >
                      {row.perExam[ex.id] || 0}
                    </td>
                  ))}
                  <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-[#1C1917]">
                    {row.total}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs tabular-nums text-[#57534E]">
                    {row.mediaPorProva.toFixed(1)} q.
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex-1 h-2 rounded-full bg-[#F2EFE9] overflow-hidden">
                        <div
                          className="h-full bg-[#1D3557] rounded-full"
                          style={{ width: `${Math.min(100, row.percentual * 2)}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs tabular-nums font-medium text-[#1D3557] w-11 text-right">
                        {row.percentual.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bloco 2: Top 15 Assuntos que Mais Caíram nas 4 Provas FGV */}
      <section className="mt-12">
        <div className="pb-4 border-b border-[#E3DDD3]">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
            Top 15 Assuntos com Maior Incidência Real nas Provas FGV
          </h2>
          <p className="mt-1 text-sm text-[#57534E]">
            Classificados pelo número exato de questões cobradas nas últimas 4 edições. Clique em
            qualquer tema para cair direto na seção correspondente do Material de Estudo.
          </p>
        </div>

        <div className="mt-5 bg-white border border-[#E3DDD3] rounded-xl divide-y divide-[#E3DDD3]/70">
          {analytics.topSections.map((item, idx) => {
            const deepLink = buildStudyDeepLink(item.topicId, item.sectionId);
            return (
              <div
                key={item.sectionId}
                className="p-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FAF8F4]/50 transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#1D3557] pt-0.5 w-6 shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1C1917] leading-snug">
                      {item.subtitulo}
                    </p>
                    <p className="mt-0.5 text-xs text-[#57534E]">
                      {item.subjectNome}
                      {item.normaReferencia ? ` · ${item.normaReferencia}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0 pl-9 md:pl-0">
                  <div className="text-right font-mono tabular-nums">
                    <span className="text-sm font-semibold text-[#1C1917]">
                      {item.count} {item.count === 1 ? 'questão' : 'questões'}
                    </span>
                    <span className="ml-2 text-xs text-[#57534E]">
                      ({item.percentual.toFixed(1)}%)
                    </span>
                  </div>

                  {item.topicId && (
                    <div className="flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenStudyInPlace(item.topicId, item.sectionId)
                        }
                        className="inline-flex items-center gap-1 font-semibold text-[#1D3557] hover:underline underline-offset-4 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        Estudar
                      </button>
                      <a
                        href={deepLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917]"
                        title="Abrir conteúdo em nova aba"
                      >
                        Nova aba
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bloco 3: Novidades e Destaques Explícitos do Edital nº 03/2026 */}
      <section className="mt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E3DDD3]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Temas Recentes e Destaques Explícitos no Edital nº 03/2026
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Normas recentes e exigências expressamente incluídas no Anexo II deste edital que
              merecem revisão dedicada por ainda não terem grande histórico nas provas de 2024–2025.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onPracticeTopicFlashcards('top-novidades-edital-2026-3')}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#1D3557] bg-[#F2EFE9] hover:bg-[#E7E2D8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Layers className="w-4 h-4" aria-hidden="true" />
            Praticar flashcards das novidades (8)
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDITAL_2026_3_INFO.novidadesEdital20263.map((nov) => (
            <article
              key={nov.id}
              className="bg-white border border-[#E3DDD3] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-mono text-[#57534E]">
                  {nov.referenciaEdital}
                </p>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#1C1917]">
                  {nov.titulo}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#1D3557]">
                  {nov.normaBase}
                </p>
                <p className="mt-3 text-sm text-[#44403C] leading-relaxed">
                  {nov.resumoFactual}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E3DDD3] flex items-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenStudyInPlace(nov.topicId, nov.sectionId)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1D3557] hover:underline underline-offset-4 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Ler resumo normativo
                </button>
                <span aria-hidden="true" className="text-[#D6D3D1]">
                  ·
                </span>
                <a
                  href={buildStudyDeepLink(nov.topicId, nov.sectionId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917]"
                >
                  Abrir em nova aba
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bloco 4: Cronograma Previsto (Anexo IV) + Regras Práticas e Calculadoras */}
      <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cronograma Anexo IV */}
        <div className="lg:col-span-7 bg-white border border-[#E3DDD3] rounded-xl p-6 sm:p-7">
          <h2 className="font-serif text-xl font-semibold text-[#1C1917] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#1D3557]" aria-hidden="true" />
            Cronograma Previsto (Anexo IV do Edital)
          </h2>
          <p className="mt-1 text-xs text-[#57534E]">
            Datas oficiais publicadas em 05/10/2026 (horário oficial de Brasília/DF).
          </p>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E3DDD3] text-[#57534E]">
                  <th className="py-2.5 pr-4 font-semibold">Evento</th>
                  <th className="py-2.5 pl-4 font-semibold text-right whitespace-nowrap">
                    Data prevista
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DDD3]/70">
                {EDITAL_2026_3_INFO.cronogramaAnexoIV.map((row, i) => (
                  <tr
                    key={i}
                    className={row.destaque ? 'bg-[#1D3557]/[0.05] font-semibold' : ''}
                  >
                    <td className="py-2.5 pr-4 text-[#1C1917]">{row.evento}</td>
                    <td className="py-2.5 pl-4 text-right font-mono text-xs tabular-nums text-[#1D3557] whitespace-nowrap">
                      {row.dataPrevista}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regras Práticas e Calculadoras Recomendadas */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E3DDD3] rounded-xl p-6">
            <h2 className="font-serif text-xl font-semibold text-[#1C1917] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#1D3557]" aria-hidden="true" />
              Calculadoras Recomendadas (Item 7.18.11.1)
            </h2>
            <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">
              Admitida máquina calculadora desde que NÃO permita armazenamento de texto. Modelos
              expressamente recomendados no Edital nº 03/2026:
            </p>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-[#1C1917]">
              {EDITAL_2026_3_INFO.calculadorasRecomendadas.map((calc) => (
                <li
                  key={calc}
                  className="px-3 py-2 bg-[#FAF8F4] border border-[#E3DDD3] rounded-md"
                >
                  {calc}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E3DDD3] rounded-xl p-6">
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              Regras Essenciais do Dia da Prova
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#44403C] leading-relaxed">
              <li>
                <strong className="text-[#1C1917]">Documento obrigatório (item 7.2.3):</strong>{' '}
                original com foto em meio físico (NÃO é aceito documento exclusivamente digital).
              </li>
              <li>
                <strong className="text-[#1C1917]">Caneta (item 6.15 / 7.1):</strong>{' '}
                esferográfica azul ou preta em material transparente (ponta grossa para o cartão).
              </li>
              <li>
                <strong className="text-[#1C1917]">Permanência mínima (item 7.12):</strong>{' '}
                {EDITAL_2026_3_INFO.permanenciaMinima}.
              </li>
              <li>
                <strong className="text-[#1C1917]">Levar caderno (item 7.14):</strong>{' '}
                {EDITAL_2026_3_INFO.saidaComCaderno}. Proibido copiar gabarito em rascunho.
              </li>
              <li>
                <strong className="text-[#1C1917]">Anulação de questão (itens 6.30–6.31):</strong>{' '}
                {EDITAL_2026_3_INFO.regraAnulacao}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
