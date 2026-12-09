# Caderno CFC 2026

Plataforma web de estudos para o **Exame de Suficiência do Conselho Federal de Contabilidade (CFC)** — curada e alinhada ao **Edital nº 03/2026 (Banca FGV)**.

Reúne apostila estruturada por normas (NBC/CPC), flashcards com revisão ativa ligados diretamente à teoria, provas oficiais e simulados completos padrão FGV com correção comentada, raio-x de incidência real das provas, leitor de PDF integrado no próprio navegador e editor local com exportação/importação em JSON.

---

## Visão Geral do Acervo Curado

Todo o conteúdo foi filtrado contra o **Edital nº 03/2026** e a incidência real das provas da FGV (2024–2026), mantendo apenas tópicos exigidos e de alta relevância (incluindo as novidades expressas do edital, como Sustentabilidade NBC TDS/TAS, Reforma Tributária LC nº 214/2025 e Apuração de Haveres ITP 01):

| Recurso | Quantidade | Detalhes |
| --- | :---: | --- |
| **Disciplinas** | 8 | Contabilidade Geral e NBCs, Custos, Gerencial/Análise, Pública (CASP), Ética, Auditoria, Perícia e Direito/Mat. Financeira/Português |
| **Capítulos de Estudo** | 15 | 48 seções organizadas por norma, com resumos, pontos-chave e tabelas comparativas |
| **Flashcards Interativos** | 106 | Frente e verso 3D com autoavaliação e link direto para a seção teórica correspondente |
| **Provas e Simulados** | 13 | 4 Provas Oficiais FGV (200 q.) + 9 Simulados Completos padrão FGV A–D (450 q.) |
| **Questões Gabaritadas** | 650 | 100% no formato 4 alternativas (A–D), com explicação detalhada para acertos e erros |
| **Acervo de PDFs** | 58 + 12 | 58 documentos essenciais (Edital, Provas, Gabaritos, Simulados e Mapas Mentais) + 12 cadernos alternativos |
| **Fontes Oficiais Web** | 11 | Links diretos para portais do CFC, FGV, CPC, STN/MCASP e legislação |

---

## Funcionalidades Principais

### 1. Material de Estudo (Apostila Normativa)
- Navegação por **15 capítulos** e **48 seções** com busca instantânea por palavra-chave ou norma (ex.: `CPC 27`, `DFC`, `LC 214`).
- Controle de leitura por capítulo e links diretos para praticar os flashcards do capítulo atual.
- Acesso rápido aos **Mapas Mentais** e **Documentos Oficiais FGV** diretamente no leitor de PDF embutido.
- No celular e tablet, o índice de capítulos abre em gaveta retrátil (*bottom sheet*), permitindo iniciar a leitura imediatamente sem rolar listas longas.

### 2. Flashcards de Revisão Ativa
- **106 cartas** com virada em 3D, filtros por disciplina, capítulo e status (`Todos`, `Revisar`, `Novos`, `Dominados`) e opção de embaralhamento.
- **Link direto em caso de dúvida:** no verso de cada carta, abra exatamente o capítulo e a seção teórica relacionados (na mesma janela ou em nova aba).
- **Atalhos rápidos:**
  - **Computador:** `Espaço` vira a carta · `←` e `→` navegam entre cartas.
  - **Celular e tablet:** toque para virar · deslize para a esquerda/direita (*swipe*) para trocar de carta.

### 3. Provas Oficiais e Simulados (650 Questões Auditadas)
- Dois modos de resolução:
  - **Enviar ao final:** simula a prova completa, calcula a pontuação, exibe aprovação/reprovação no critério oficial do CFC (mínimo de **50% / 25 de 50 acertos**) e libera filtros de revisão (`Todas`, `Erradas / em branco`, `Corretas`).
  - **Conferir questão a questão:** permite validar imediatamente cada questão com gabarito e justificativa.
- Filtro interno por disciplina dentro da prova e mapa rápido de salto entre as 50 questões (retrátil no celular).
- **Regra oficial de anulação FGV:** questões oficialmente anuladas pontuam automaticamente para o candidato, com nota explicativa.
- Rascunhos de respostas e histórico de tentativas salvos automaticamente no navegador (`localStorage`).

### 4. Análise do Edital nº 03/2026 e Raio-X FGV
- Resumo auditado das regras da prova (data, horários, taxa, permanência mínima, vigência normativa de 90 dias, calculadoras recomendadas e cronograma previsto do Anexo IV).
- Tabela de **incidência real por disciplina** calculada sobre as 4 provas oficiais FGV (200 questões).
- **Top 15 assuntos mais cobrados** com atalho direto para estudar cada tema.
- Destaque dedicado às novidades expressas do Edital nº 03/2026 (NBC TDS 01/02, NBC TAS 5000, LC 214/2025, ITP 01 e MCASP 11ª ed.).

### 5. Leitor de PDF Integrado no Navegador
- Todos os PDFs (Edital, Cadernos de Prova, Gabaritos, Provas Comentadas e Mapas Mentais) abrem **dentro do próprio navegador** usando renderização em `<canvas>` via `pdfjs-dist` (worker local, sem depender de CDN externa).
- Funciona de forma consistente em **Desktop, Android Chrome e iOS Safari** sem forçar o download automático do arquivo.
- Suporte a carregamento sob demanda por página (*lazy rendering*), rolagem contínua, salto de página, zoom (`75%` a `225%`) e botões opcionais de **Nova aba** e **Baixar**.

### 6. 100% Adaptado para Celular e Tablet
- Barra de navegação inferior fixa na zona do polegar em telas pequenas (`Estudo`, `Cards`, `Provas`, `Edital`, `PDFs`), com suporte a `safe-area-inset-bottom`.
- Áreas de toque confortáveis (`>= 44px`), tabelas com rolagem horizontal segura e campos de formulário com tipografia ajustada para evitar zoom automático indesejado no iOS.

### 7. Gerenciador de Conteúdo e Backup Local
- Na aba **Conteúdo**, você pode cadastrar novos capítulos, flashcards, provas e questões gabaritadas.
- **Exportar JSON / Importar JSON:** faça backup completo do seu caderno personalizado ou restaure a base original CFC 2026 a qualquer momento.

---

## Conteúdo Programático Incluído

### Capítulos (15)
1. **Estrutura Conceitual, Elementos, Mensuração e Capital** — `NBC TG Estrutura Conceitual (CPC 00 R2)`
2. **Balanço Patrimonial, DRE, DRA, DLPA, DMPL e Natureza das Contas** — `Lei nº 6.404/76 · NBC TG 26 (R5)`
3. **Estoques, Operações Financeiras, Receitas e Folha de Pagamento** — `NBC TG 16 (R2) · NBC TG 47 · Regime de Competência`
4. **Imobilizado, PPI, Intangível, Impairment, Valor Justo e ANCMV** — `NBC TG 27, 28, 04, 01, 46 e 31`
5. **Provisões, Eventos Subsequentes, Câmbio, Instrumentos Financeiros e Arrendamentos** — `NBC TG 25, 24, 02, 48 e 06`
6. **Equivalência Patrimonial, Goodwill, Consolidação e Resultado por Ação** — `NBC TG 18, 15, 36 e 41`
7. **Fluxos de Caixa (DFC) e Valor Adicionado (DVA)** — `NBC TG 03 (R3) · NBC TG 09 (R1)`
8. **Terminologia, Departamentalização, Absorção, Variável, ABC, RKW e Custo-Padrão** — `Contabilidade de Custos (Martins / CPC 16)`
9. **Margem de Contribuição, Ponto de Equilíbrio, Fator Limitante e Custos Relevantes** — `Análise Custo-Volume-Lucro (CVL)`
10. **Análise das Demonstrações, Ciclos, Preço de Transferência, EVA e Compliance** — `Análise Financeira · Controladoria · Governança`
11. **Contabilidade Aplicada ao Setor Público (CASP e MCASP)** — `NBC TSP EC · NBC TSP 01/02/03 · Lei 4.320/64 · MCASP`
12. **Ética Profissional, Responsabilidade Técnica e Educação Continuada (EPC)** — `NBC PG 01 · NBC PG 100 (R1) · NBC PG 12 (R5) · Res. CFC 1.612/21`
13. **Auditoria Independente (NBC TA) e Perícia Contábil (NBC TP / PP 01)** — `NBC TA 200, 500, 570, 620, 705, 706 · NBC TP 01 · NBC PP 01`
14. **Noções de Direito, Matemática Financeira, Estatística e Português FGV** — `CF/88 · Código Civil · CTN · CLT · Mat. Financeira · Português`
15. **Novidades do Edital 03/2026: Sustentabilidade, Reforma Tributária e Apuração de Haveres** — `NBC TDS 01/02 · NBC TAS 5000 · LC nº 214/2025 · ITP 01 · MCASP 11ª ed.`

### Provas Oficiais e Simulados (13 Cadernos · 650 Questões)
- **Provas Oficiais FGV (4 × 50 questões = 200 questões):**
  - Exame de Suficiência CFC 2026.2 (Tipo 1 — Oficial)
  - Exame de Suficiência CFC 2025.1 (Tipo 1 — Oficial)
  - Exame de Suficiência CFC 2024.1 — Reaplicação RS (Tipo 1 — Oficial)
  - Exame CFC 2024.1 Nacional — Prova Oficial FGV (Tipo 1 Branca)
- **Simulados Completos Padrão FGV A–D (9 × 50 questões = 450 questões):**
  - Simulado 1 — CFC 2026.3
  - Simulado 2 — CFC 2026.2
  - Simulado 1 — CFC 2026.2
  - Simulado 1 — CFC 2026.1
  - Simulado 2 — CFC 2025.2
  - Simulado 1 — CFC 2025.2
  - Simulado 2 — CFC 2025.1
  - Simulado 1 — CFC 2025.1
  - Simulado 1 — CFC 2024.2

### Auditoria de Gabaritos
Todas as 650 questões passaram por auditoria automatizada e revisão de gabarito:
- **2 questões anuladas pela FGV** (`CFC 2025.1` Q02 e Q10) sinalizadas e pontuadas automaticamente.
- **2 alterações de gabarito definitivo da FGV** aplicadas (`CFC 2026.2` Q32 e `CFC 2024.1` Q04).
- **9 erratas de PDFs de simulados** corrigidas diretamente no gabarito e documentadas com nota técnica (`notaGabarito`).

---

## Como Usar a Plataforma

1. **Comece pelo Raio-X (aba `Edital`):** consulte os assuntos de maior peso nas provas da FGV (Contabilidade Geral e NBCs representa ~50% da prova) e clique direto nos temas prioritários.
2. **Estude a teoria (aba `Estudo`):** leia os capítulos em sequência, consulte os mapas mentais clicando no botão do PDF (abre na tela sem baixar) e marque os capítulos concluídos.
3. **Fixe os conceitos (aba `Flashcards`):** filtre pelo capítulo recém-estudado, vire as cartas, marque `Dominei` ou `Revisar` e clique em **Ver capítulo** sempre que bater dúvida.
4. **Treine no ritmo da FGV (aba `Provas`):** escolha uma prova oficial ou simulado, resolva no modo `Enviar ao final` (ou `Conferir questão a questão`) e revise as explicações — inclusive nas questões que você acertou.
5. **Consulte o acervo completo (aba `Fontes / PDFs`):** busque e leia qualquer um dos 58 PDFs oficiais, simulados ou mapas mentais diretamente no navegador.
6. **Personalize seu caderno (aba `Conteúdo`):** adicione resumos, flashcards ou questões próprias e exporte seu arquivo `.json` para guardar ou transferir entre dispositivos.

---

## Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) **20+** (ou [Bun](https://bun.sh/))
- `npm` (incluído com o Node.js)

### Instalação e Execução

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento (http://localhost:3000)
npm run dev
```

### Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor Vite em modo desenvolvimento na porta `3000` (`0.0.0.0`) |
| `npm run build` | Gera o bundle de produção otimizado em `dist/` |
| `npm run preview` | Pré-visualiza localmente o build gerado em `dist/` |
| `npm run lint` | Executa a verificação estrita de tipos TypeScript (`tsc --noEmit`) |
| `npm run clean` | Remove os diretórios/artefatos de build (`dist`) |

> **Persistência:** Todo o progresso (capítulos lidos, status dos flashcards, rascunhos de simulados, histórico de notas e conteúdos adicionados manualmente) é salvo localmente no `localStorage` do navegador, sem necessidade de banco de dados externo ou criação de conta.

---

## Tecnologias Utilizadas

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **PDF.js (`pdfjs-dist`)** — renderização de PDFs em `<canvas>` direto no navegador
- **Lucide React** — ícones vetoriais

---

## Estrutura do Projeto

```text
.
├── index.html                        # Entrada HTML, fontes e metadados mobile
├── public/assets/aistudio/           # PDFs locais (edital, provas, gabaritos, simulados e mapas mentais)
├── src/
│   ├── App.tsx                       # Shell principal, estado persistido e modal global de PDF
│   ├── index.css                     # Estilos globais Tailwind v4 e animações de flashcard 3D
│   ├── components/
│   │   ├── TopBar.tsx                # Cabeçalho desktop/tablet + barra inferior mobile
│   │   ├── StudyView.tsx             # Apostila, busca, gaveta mobile de capítulos e mapas mentais
│   │   ├── FlashcardsView.tsx        # Baralho 3D com swipe, filtros e deep-link teórico
│   │   ├── ExamsView.tsx             # Provas oficiais e simulados com correção e histórico
│   │   ├── EditalAnalysisView.tsx    # Raio-X de incidência FGV e regras do Edital 03/2026
│   │   ├── SourcesView.tsx           # Biblioteca pesquisável de PDFs e fontes web
│   │   ├── ContentManagerView.tsx    # Editor de capítulos/cards/questões e import/export JSON
│   │   └── PdfViewerModal.tsx        # Leitor de PDF integrado (PDF.js + lazy rendering + zoom)
│   ├── data/
│   │   ├── cfc2026Data.ts            # Agregador principal do dataset curado
│   │   ├── studyMaterial.ts          # 8 disciplinas e 15 capítulos (48 seções)
│   │   ├── flashcardsData.ts         # 106 flashcards vinculados à teoria
│   │   ├── editalAndSourcesData.ts   # Dados do Edital 03/2026, 58 PDFs e 11 portais oficiais
│   │   └── exams/                    # 13 arquivos de provas oficiais e simulados (650 questões)
│   ├── types/study.ts                # Tipagens TypeScript do domínio de estudos
│   └── utils/storage.ts              # Persistência em localStorage e deep-links de estudo
├── LICENSE                           # Licença MIT
└── README.md                         # Documentação do projeto
```

---

## Aviso sobre Materiais Oficiais

Os editais, cadernos de prova e gabaritos oficiais pertencem ao **Conselho Federal de Contabilidade (CFC)** e à **Fundação Getulio Vargas (FGV)** e são utilizados exclusivamente para fins educacionais e de estudo preparatório.

---

## Licença

O código-fonte deste projeto está licenciado sob a **Licença MIT** — consulte o arquivo [`LICENSE`](./LICENSE) para mais detalhes.
