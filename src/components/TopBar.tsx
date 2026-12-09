import React from 'react';
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  FolderOpen,
  Layers,
  SlidersHorizontal,
} from 'lucide-react';
import { AppSection } from '../types/study';

interface TopBarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  onStartExam: () => void;
}

const DESKTOP_NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'estudo', label: 'Estudo' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'provas', label: 'Provas' },
  { id: 'edital', label: 'Edital 2026.3' },
  { id: 'fontes', label: 'Fontes' },
  { id: 'conteudo', label: 'Conteúdo' },
];

const MOBILE_BOTTOM_TABS: {
  id: AppSection;
  label: string;
  Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}[] = [
  { id: 'estudo', label: 'Estudo', Icon: BookOpen },
  { id: 'flashcards', label: 'Cards', Icon: Layers },
  { id: 'provas', label: 'Provas', Icon: ClipboardCheck },
  { id: 'edital', label: 'Edital', Icon: FileText },
  { id: 'fontes', label: 'PDFs', Icon: FolderOpen },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  onNavigate,
  onStartExam,
}) => {
  return (
    <>
      {/* Header: normal-flow no celular (deixa 90%+ da tela livre) e sticky em tablet/desktop */}
      <header className="md:sticky md:top-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E3DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zona 1: Marca editorial em linha única */}
          <a
            href="?secao=estudo"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('estudo');
            }}
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3557]"
          >
            Caderno CFC 2026
          </a>

          {/* Zona 2: Links de navegação em tipografia limpa (tablet e desktop) */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-4 lg:gap-7"
          >
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative py-2 text-xs lg:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D3557] ${
                    isActive
                      ? 'text-[#1D3557]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#1D3557]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zona 3: Ação primária (Desktop/Tablet) e atalho Gerenciar (Mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('conteudo')}
              aria-label="Gerenciar conteúdo e arquivos"
              className={`md:hidden min-h-[40px] px-3 inline-flex items-center gap-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'conteudo'
                  ? 'bg-[#1D3557] text-[#FAF8F4] border-[#1D3557]'
                  : 'bg-white text-[#1C1917] border-[#E3DDD3]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              Conteúdo
            </button>

            <button
              type="button"
              onClick={onStartExam}
              className="hidden md:inline-flex items-center justify-center px-3.5 lg:px-4 py-2 text-xs lg:text-sm font-medium text-[#FAF8F4] bg-[#1D3557] rounded-lg hover:bg-[#152842] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3557]"
            >
              Iniciar Simulado
            </button>
          </div>
        </div>
      </header>

      {/* Barra Inferior Fixa para Celular (Thumb Zone — altura compacta com safe-area) */}
      <nav
        aria-label="Navegação inferior mobile"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-t border-[#E3DDD3] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-16">
          {MOBILE_BOTTOM_TABS.map(({ id, label, Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1D3557] font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917] font-medium'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
                  aria-hidden={true}
                />
                <span className="text-[11px] leading-none tracking-tight whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
