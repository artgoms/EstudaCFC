import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
  AlertCircle,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface PdfViewerDocument {
  url: string;
  titulo: string;
  subtitulo?: string;
}

interface PdfViewerModalProps {
  doc: PdfViewerDocument | null;
  onClose: () => void;
}

interface PdfPageCanvasProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  containerWidth: number;
  zoom: number;
  scrollRoot: HTMLDivElement | null;
  onBecomeVisible: (pageNumber: number) => void;
}

const PdfPageCanvas: React.FC<PdfPageCanvasProps> = ({
  pdfDoc,
  pageNumber,
  containerWidth,
  zoom,
  scrollRoot,
  onBecomeVisible,
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shouldRender, setShouldRender] = useState(pageNumber <= 2);
  const [aspectRatio, setAspectRatio] = useState(1.414);
  const [rendered, setRendered] = useState(false);

  // Lazy-render pages near the viewport so large PDFs (60+ pages) stay fast on mobile
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !scrollRoot) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldRender(true);
          }
        }
      },
      { root: scrollRoot, rootMargin: '600px 0px' }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            onBecomeVisible(pageNumber);
          }
        }
      },
      { root: scrollRoot, threshold: [0.35, 0.6] }
    );

    preloadObserver.observe(el);
    activeObserver.observe(el);

    return () => {
      preloadObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [pageNumber, scrollRoot, onBecomeVisible]);

  useEffect(() => {
    if (!shouldRender || containerWidth <= 0) return;
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const ratio = baseViewport.height / baseViewport.width;
        setAspectRatio(ratio);

        const targetCssWidth = Math.max(240, Math.min(containerWidth, 960)) * zoom;
        const cssScale = targetCssWidth / baseViewport.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const viewport = page.getViewport({ scale: cssScale * dpr });
        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(targetCssWidth)}px`;
        canvas.style.height = `${Math.floor(targetCssWidth * ratio)}px`;

        renderTask = page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        });
        await renderTask.promise;
        if (!cancelled) {
          setRendered(true);
        }
      } catch (err: unknown) {
        if (
          err &&
          typeof err === 'object' &&
          'name' in err &&
          (err as { name: string }).name === 'RenderingCancelledException'
        ) {
          return;
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [pdfDoc, pageNumber, shouldRender, containerWidth, zoom]);

  const targetCssWidth = Math.max(240, Math.min(containerWidth || 340, 960)) * zoom;
  const estHeight = Math.floor(targetCssWidth * aspectRatio);

  return (
    <div
      ref={wrapperRef}
      data-pdf-page={pageNumber}
      className="relative mx-auto bg-white shadow-md rounded-sm overflow-hidden flex items-center justify-center"
      style={{
        width: `${Math.floor(targetCssWidth)}px`,
        minHeight: `${estHeight}px`,
      }}
    >
      {!rendered && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs text-[#78716C] bg-[#FAF8F4]">
          <Loader2 className="w-5 h-5 animate-spin text-[#1D3557]" aria-hidden="true" />
          <span className="font-mono tabular-nums">Página {pageNumber}</span>
        </div>
      )}
      <canvas ref={canvasRef} className="block max-w-none" />
    </div>
  );
};

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({ doc, onClose }) => {
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [scrollRootEl, setScrollRootEl] = useState<HTMLDivElement | null>(null);

  // Lock background scroll and allow Escape to close
  useEffect(() => {
    if (!doc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [doc, onClose]);

  // Track viewport width for responsive page fit
  useEffect(() => {
    if (!scrollRootEl) return;
    const measure = () => {
      const padding = window.innerWidth < 640 ? 20 : 48;
      setContainerWidth(Math.max(260, scrollRootEl.clientWidth - padding));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(scrollRootEl);
    return () => ro.disconnect();
  }, [scrollRootEl]);

  // Load PDF document via pdf.js (never triggers browser download)
  useEffect(() => {
    if (!doc) {
      setPdfDoc(null);
      setNumPages(0);
      setCurrentPage(1);
      setZoom(1);
      setErrorMsg(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);
    setPdfDoc(null);
    setNumPages(0);
    setCurrentPage(1);
    setZoom(1);

    const loadingTask = pdfjsLib.getDocument({
      url: doc.url,
      cMapPacked: true,
    });

    loadingTask.promise
      .then((loadedPdf) => {
        if (cancelled) {
          loadedPdf.cleanup().catch(() => {});
          return;
        }
        setPdfDoc(loadedPdf);
        setNumPages(loadedPdf.numPages);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setErrorMsg(
            'Não foi possível renderizar este PDF diretamente. Você pode abri-lo em uma nova aba abaixo.'
          );
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      loadingTask.destroy().catch(() => {});
    };
  }, [doc]);

  const handleBecomeVisible = useCallback((pageNum: number) => {
    setCurrentPage(pageNum);
  }, []);

  const scrollToPage = (pageNum: number) => {
    if (!scrollRootEl || numPages === 0) return;
    const clamped = Math.max(1, Math.min(numPages, pageNum));
    const target = scrollRootEl.querySelector<HTMLElement>(`[data-pdf-page="${clamped}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setCurrentPage(clamped);
    }
  };

  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Leitor de PDF: ${doc.titulo}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#1C1917]/95 backdrop-blur-xs"
    >
      {/* Barra Superior do Leitor (responsiva para celular, tablet e desktop) */}
      <div className="shrink-0 bg-[#FAF8F4] border-b border-[#E3DDD3] px-3 sm:px-5 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2">
        {/* Linha 1: Título + Fechar */}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-sm sm:text-base font-semibold text-[#1C1917] truncate">
              {doc.titulo}
            </h2>
            {doc.subtitulo && (
              <p className="text-[11px] sm:text-xs text-[#57534E] truncate">{doc.subtitulo}</p>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              title="Abrir em nova aba"
              aria-label="Abrir PDF em nova aba"
              className="min-h-[40px] min-w-[40px] sm:px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1D3557] bg-[#F2EFE9] hover:bg-[#E7E2D8] rounded-lg transition-colors"
            >
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden md:inline whitespace-nowrap">Nova aba</span>
            </a>

            <a
              href={doc.url}
              download
              title="Baixar PDF"
              aria-label="Baixar PDF"
              className="min-h-[40px] min-w-[40px] sm:px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1D3557] bg-[#F2EFE9] hover:bg-[#E7E2D8] rounded-lg transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden md:inline whitespace-nowrap">Baixar</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar leitor de PDF"
              className="min-h-[40px] min-w-[40px] sm:px-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#FAF8F4] bg-[#1D3557] hover:bg-[#152842] rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline whitespace-nowrap">Fechar</span>
            </button>
          </div>
        </div>

        {/* Linha 2: Controles de Página e Zoom (fácil de tocar no celular/tablet) */}
        {numPages > 0 && (
          <div className="mt-2 pt-2 border-t border-[#E3DDD3]/80 flex items-center justify-between gap-2">
            {/* Navegação entre páginas */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Página anterior"
                className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-[#E3DDD3] bg-white text-[#1C1917] disabled:opacity-35 hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="px-2 font-mono text-xs font-medium tabular-nums text-[#1C1917] whitespace-nowrap">
                Pág. {currentPage} / {numPages}
              </span>
              <button
                type="button"
                onClick={() => scrollToPage(currentPage + 1)}
                disabled={currentPage >= numPages}
                aria-label="Próxima página"
                className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-[#E3DDD3] bg-white text-[#1C1917] disabled:opacity-35 hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Controles de Zoom */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                disabled={zoom <= 0.75}
                aria-label="Diminuir zoom"
                className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-[#E3DDD3] bg-white text-[#1C1917] disabled:opacity-35 hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                title="Ajustar à largura"
                className="min-h-[38px] px-2.5 rounded-lg border border-[#E3DDD3] bg-white font-mono text-xs tabular-nums text-[#1C1917] hover:bg-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                disabled={zoom >= 2.25}
                aria-label="Aumentar zoom"
                className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-[#E3DDD3] bg-white text-[#1C1917] disabled:opacity-35 hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Área de Leitura Rolável das Páginas */}
      <div
        ref={setScrollRootEl}
        className="flex-1 overflow-auto px-2.5 sm:px-6 py-4 sm:py-6 space-y-4 overscroll-contain"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {loading && (
          <div className="h-full min-h-[240px] flex flex-col items-center justify-center gap-3 text-[#FAF8F4]">
            <Loader2 className="w-7 h-7 animate-spin" aria-hidden="true" />
            <p className="text-sm font-medium">Carregando documento no navegador...</p>
          </div>
        )}

        {errorMsg && (
          <div className="max-w-md mx-auto mt-10 bg-white border border-[#E3DDD3] rounded-xl p-6 text-center space-y-4">
            <AlertCircle className="w-8 h-8 text-[#991B1B] mx-auto" aria-hidden="true" />
            <p className="text-sm text-[#1C1917] leading-relaxed">{errorMsg}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842]"
              >
                Abrir em nova aba
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-[#57534E] bg-[#F2EFE9] rounded-lg cursor-pointer"
              >
                Voltar
              </button>
            </div>
          </div>
        )}

        {!loading &&
          !errorMsg &&
          pdfDoc &&
          Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
            <PdfPageCanvas
              key={`${doc.url}-${pageNum}`}
              pdfDoc={pdfDoc}
              pageNumber={pageNum}
              containerWidth={containerWidth}
              zoom={zoom}
              scrollRoot={scrollRootEl}
              onBecomeVisible={handleBecomeVisible}
            />
          ))}
      </div>
    </div>
  );
};
