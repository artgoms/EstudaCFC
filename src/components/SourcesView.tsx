import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Search,
  X,
} from 'lucide-react';
import {
  CFC_OFFICIAL_PDFS,
  CFC_WEB_SOURCES,
  SECONDARY_BOOKLET_PDFS,
} from '../data/editalAndSourcesData';
import { StudyDataset } from '../types/study';
import { PdfViewerDocument } from './PdfViewerModal';

interface SourcesViewProps {
  dataset: StudyDataset;
  onOpenPdf: (doc: PdfViewerDocument) => void;
}

type SourceFilter = 'todos' | 'simulados' | 'mapas' | 'pdfs' | 'sites';

export const SourcesView: React.FC<SourcesViewProps> = ({ dataset, onOpenPdf }) => {
  const [filter, setFilter] = useState<SourceFilter>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSecondaryBooklets, setShowSecondaryBooklets] = useState(false);

  const pdfList = useMemo(
    () =>
      dataset.documentosPdf && dataset.documentosPdf.length > 0
        ? dataset.documentosPdf
        : CFC_OFFICIAL_PDFS,
    [dataset.documentosPdf]
  );

  const webList = useMemo(
    () =>
      dataset.fontesWeb && dataset.fontesWeb.length > 0
        ? dataset.fontesWeb
        : CFC_WEB_SOURCES,
    [dataset.fontesWeb]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const mindMapsCount = useMemo(
    () => pdfList.filter((doc) => doc.categoria === 'Mapa Mental').length,
    [pdfList]
  );

  const simuladosCount = useMemo(
    () => pdfList.filter((doc) => doc.categoria === 'Simulado').length,
    [pdfList]
  );

  const filteredPdfs = useMemo(() => {
    const base =
      filter === 'mapas'
        ? pdfList.filter((doc) => doc.categoria === 'Mapa Mental')
        : filter === 'simulados'
          ? pdfList.filter((doc) => doc.categoria === 'Simulado')
          : pdfList;
    if (!normalizedQuery) return base;
    return base.filter(
      (doc) =>
        doc.titulo.toLowerCase().includes(normalizedQuery) ||
        doc.categoria.toLowerCase().includes(normalizedQuery) ||
        doc.edicao.toLowerCase().includes(normalizedQuery) ||
        (doc.origemResumo || '').toLowerCase().includes(normalizedQuery)
    );
  }, [pdfList, filter, normalizedQuery]);

  const filteredWeb = useMemo(() => {
    if (!normalizedQuery) return webList;
    return webList.filter(
      (src) =>
        src.titulo.toLowerCase().includes(normalizedQuery) ||
        src.orgao.toLowerCase().includes(normalizedQuery) ||
        src.categoria.toLowerCase().includes(normalizedQuery) ||
        src.cobertura.toLowerCase().includes(normalizedQuery) ||
        src.usoNoEstudo.toLowerCase().includes(normalizedQuery) ||
        src.url.toLowerCase().includes(normalizedQuery)
    );
  }, [webList, normalizedQuery]);

  const showPdfs =
    filter === 'todos' ||
    filter === 'pdfs' ||
    filter === 'mapas' ||
    filter === 'simulados';
  const showSites = filter === 'todos' || filter === 'sites';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
      {/* Cabeçalho Editorial */}
      <div className="pb-6 sm:pb-8 border-b border-[#E3DDD3] flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#57534E]">
            Leitura direta no navegador ·{' '}
            <span className="font-mono tabular-nums">
              {pdfList.length} PDFs curados
            </span>{' '}
            ({mindMapsCount}{' '}
            {mindMapsCount === 1 ? 'mapa mental' : 'mapas mentais'}) ·{' '}
            <span className="font-mono tabular-nums">
              {webList.length} portais oficiais
            </span>
          </p>
          <h1 className="mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
            Fontes Oficiais, Mapas Mentais e PDFs
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Todos os PDFs abrem diretamente no leitor integrado do navegador (no celular,
            tablet ou computador), sem precisar baixar o arquivo toda vez.
          </p>
        </div>

        {/* Busca */}
        <div className="w-full lg:w-80 shrink-0">
          <label htmlFor="sources-search" className="sr-only">
            Buscar nas fontes e PDFs
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="sources-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar por norma, lei, edital ou PDF..."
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

      {/* Filtros de Tipo de Fonte */}
      <div className="py-4 border-b border-[#E3DDD3] flex items-center gap-2 overflow-x-auto no-scrollbar">
        {(
          [
            {
              id: 'todos',
              label: `Todas (${pdfList.length + webList.length})`,
            },
            { id: 'simulados', label: `Simulados PDF (${simuladosCount})` },
            { id: 'mapas', label: `Mapas Mentais (${mindMapsCount})` },
            { id: 'pdfs', label: `Todos os PDFs (${pdfList.length})` },
            { id: 'sites', label: `Sites Oficiais (${webList.length})` },
          ] as { id: SourceFilter; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === tab.id
                ? 'bg-[#1D3557] text-[#FAF8F4]'
                : 'bg-[#F2EFE9] text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Seção 1: PDFs Oficiais e Mapas Mentais no Projeto */}
      {showPdfs && (
        <section className="mt-7 sm:mt-8">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E3DDD3]">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-[#1D3557] shrink-0" aria-hidden="true" />
              {filter === 'mapas'
                ? `Mapas Mentais Integrados ao Estudo (${filteredPdfs.length})`
                : filter === 'simulados'
                  ? `Simulados e Gabaritos Padrão FGV (${filteredPdfs.length})`
                  : `Documentos em PDF do Projeto (${filteredPdfs.length})`}
            </h2>
          </div>

          {filteredPdfs.length === 0 ? (
            <p className="mt-4 text-sm text-[#57534E]">
              Nenhum PDF corresponde à busca informada.
            </p>
          ) : (
            <div className="mt-5 bg-white border border-[#E3DDD3] rounded-xl divide-y divide-[#E3DDD3]/70">
              {filteredPdfs.map((doc) => (
                <article
                  key={doc.id}
                  className="p-4 sm:p-5 sm:px-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#FAF8F4]/60 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#57534E]">
                      <span className="font-semibold text-[#1D3557]">{doc.categoria}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{doc.edicao}</span>
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-[#1C1917]">
                      {doc.titulo}
                    </h3>
                    {doc.origemResumo && (
                      <p className="mt-1.5 text-sm text-[#44403C] leading-relaxed max-w-[76ch]">
                        {doc.origemResumo}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenPdf({
                        url: doc.url,
                        titulo: doc.titulo,
                        subtitulo: `${doc.categoria} · ${doc.edicao}`,
                      })
                    }
                    className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#1D3557] bg-[#F2EFE9] hover:bg-[#E7E2D8] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    Ler no navegador
                  </button>
                </article>
              ))}
            </div>
          )}

          {/* Cadernos alternativos Tipos 2, 3 e 4 arquivados no projeto */}
          {!normalizedQuery && filter !== 'mapas' && filter !== 'simulados' && (
            <div className="mt-5 bg-[#FAF8F4] border border-[#E3DDD3] rounded-xl p-4 sm:p-5">
              <button
                type="button"
                onClick={() => setShowSecondaryBooklets((prev) => !prev)}
                className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div>
                  <p className="text-sm font-semibold text-[#1C1917]">
                    Cadernos Alternativos de Conferência (Tipos 2, 3 e 4 ·{' '}
                    {SECONDARY_BOOKLET_PDFS.length} PDFs)
                  </p>
                  <p className="mt-0.5 text-xs text-[#57534E]">
                    Mesmas 50 questões oficiais em ordem permutada (Verde, Amarela e Azul),
                    prontas para leitura no navegador.
                  </p>
                </div>
                {showSecondaryBooklets ? (
                  <ChevronUp className="w-4 h-4 text-[#57534E] shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#57534E] shrink-0" aria-hidden="true" />
                )}
              </button>

              {showSecondaryBooklets && (
                <div className="mt-4 pt-4 border-t border-[#E3DDD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {SECONDARY_BOOKLET_PDFS.map((item) => (
                    <button
                      key={item.url}
                      type="button"
                      onClick={() =>
                        onOpenPdf({
                          url: item.url,
                          titulo: `${item.edicao} · ${item.tipo}`,
                          subtitulo: 'Caderno Oficial Alternativo FGV',
                        })
                      }
                      className="min-h-[44px] flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white border border-[#E3DDD3] rounded-lg text-xs hover:border-[#1D3557] transition-colors cursor-pointer text-left"
                    >
                      <span className="font-medium text-[#1C1917]">
                        {item.edicao} · {item.tipo}
                      </span>
                      <Eye
                        className="w-3.5 h-3.5 text-[#1D3557] shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Seção 2: Sites Oficiais e Portais Normativos */}
      {showSites && (
        <section className="mt-10 sm:mt-12">
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E3DDD3]">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] flex items-center gap-2.5">
              <Globe className="w-5 h-5 text-[#1D3557] shrink-0" aria-hidden="true" />
              Sites Oficiais, Normas Contábeis e Legislação ({filteredWeb.length})
            </h2>
          </div>

          {filteredWeb.length === 0 ? (
            <p className="mt-4 text-sm text-[#57534E]">
              Nenhum site oficial corresponde à busca informada.
            </p>
          ) : (
            <div className="mt-5 bg-white border border-[#E3DDD3] rounded-xl divide-y divide-[#E3DDD3]/70">
              {filteredWeb.map((src) => (
                <article
                  key={src.id}
                  className="p-4 sm:p-5 sm:px-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#FAF8F4]/60 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#57534E]">
                      <span className="font-semibold text-[#1D3557]">{src.categoria}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{src.orgao}</span>
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-[#1C1917]">
                      {src.titulo}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#57534E] break-all">
                      {src.url}
                    </p>
                    <p className="mt-2.5 text-sm text-[#44403C] leading-relaxed max-w-[76ch]">
                      <strong className="font-medium text-[#1C1917]">Conteúdo oficial:</strong>{' '}
                      {src.cobertura}
                    </p>
                    <p className="mt-1 text-xs text-[#57534E] leading-relaxed max-w-[76ch]">
                      <strong className="font-medium text-[#1C1917]">Onde foi usado aqui:</strong>{' '}
                      {src.usoNoEstudo}
                    </p>
                  </div>

                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#1D3557] bg-[#F2EFE9] hover:bg-[#E7E2D8] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start"
                  >
                    Acessar site
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
