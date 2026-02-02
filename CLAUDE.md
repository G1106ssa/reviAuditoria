# CLAUDE.md

This file provides guidance for AI assistants working with the **SEFAZ GO - Auditoria** codebase.

## Project Overview

A Progressive Web App (PWA) for studying Audit Planning (Planejamento de Auditoria) for the SEFAZ GO (Secretaria da Fazenda de Goias) civil service exam. Built with **vanilla HTML/CSS/JavaScript** — no frameworks, no build tools, no npm dependencies.

**Language:** All UI text, comments, variable names, and data content are in **Brazilian Portuguese**.

## File Structure

```
reviAuditoria/
├── index.html            # Main SPA entry point (305 lines)
├── script.js             # Application logic and state management (777 lines)
├── data.js               # Quiz questions (60) and flashcard concepts (10)
├── styles.css            # All styling with CSS variables for theming (996 lines)
├── sw.js                 # Service Worker — offline-first caching
├── manifest.json         # PWA manifest for installability
├── auditoria_completa.html  # Compiled standalone HTML version
├── indexauditoria.html      # Compiled standalone HTML version
├── README.md             # Project documentation (Portuguese)
└── .gitignore            # Ignores Python scripts, editor files, OS files
```

## Architecture

### No Build System

This project has **zero build dependencies**. There is no `package.json`, bundler, transpiler, or task runner. Files are served directly as-is. To run locally, use any static file server (e.g., `python3 -m http.server`, VS Code Live Server).

### Single Page Application (Tab-Based)

Navigation uses tab switching via `switchTab(tabName)` — no URL routing or hash navigation. Four tabs:

| Tab | ID | Description |
|---|---|---|
| Conceitos | `conceitos` | Flip-card flashcards for key audit concepts |
| Simulado | `simulado` | Quiz simulator with filtering, search, pagination |
| Resumo | `resumo` | Static executive summary / study notes |
| Desempenho | `dashboard` | Performance analytics and activity log |

### State Management

A single global `state` object in `script.js`:

```javascript
let state = {
    currentTab: 'conceitos',
    filtroAtual: 'todas',
    paginaAtual: 1,
    questoesPorPagina: 5,
    progresso: {},          // User answers keyed by question number
    favoritos: new Set(),   // Bookmarked question numbers
    fontSize: 16,
    focoAtivo: false,
    questaoFocoIndex: 0
};
```

State is mutated directly (no immutability pattern). Persistence uses **localStorage** with these keys:

| Key | Type | Content |
|---|---|---|
| `sefaz_progresso` | JSON object | User answers and results |
| `sefaz_favoritos` | JSON array | Bookmarked question numbers |
| `sefaz_fonte` | string | Font size preference |
| `sefaz_tema` | string | `"light"` or `"dark"` |
| `sefaz_conceitos` | JSON array | Flipped concept indices |
| `sefaz_streak` | string | Study streak counter |
| `sefaz_ultimo_acesso` | string | Last access date (for streak) |

After mutations, call `salvarProgresso()` to persist and `atualizarEstatisticas()` to update the UI sidebar.

### Data Model (`data.js`)

Two exported arrays:

**`questoes`** — 60 quiz questions with this shape:
```javascript
{
    numero: "001",                    // Zero-padded string ID
    tipo: "Certo ou Errado",         // or "Multipla Escolha"
    categoria: "comentada",          // "comentada" | "nao-comentada" | "complementar"
    fonte: "CEBRASPE-CESPE/...",     // Exam source and year
    enunciado: "...",                // Question statement
    alternativas: null,              // null for C/E, array of strings for MC
    resposta: "Errado",              // Legacy field (same as respostaCorreta)
    respostaCorreta: "Errado",       // "Certo"/"Errado" or "a"/"b"/"c"/etc.
    comentario: "...",               // Educational explanation
    topico: "..."                    // Topic classification
}
```

Question categories: 5 commented, 45 uncommented, 10 complementary.

**`conceitos`** — 10 flashcard objects with `titulo` and `descricao` fields.

### CSS Theming

CSS custom properties in `:root` control the entire theme. Dark mode applies via `[data-theme="dark"]` on the `<html>` element. Key variables:

- `--primary`, `--primary-dark`, `--accent` — brand colors
- `--bg-color`, `--card-bg` — background surfaces
- `--text-primary`, `--text-secondary` — typography
- `--border-color`, `--shadow`, `--shadow-hover` — elevation
- `--transition` — standard easing (`all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`)
- `--font-size-base` — user-adjustable (12–24px)

### PWA / Service Worker

`sw.js` implements an **offline-first (cache-then-network)** strategy. Cache version is `auditoria-v1`. When updating cached assets, bump the `CACHE_NAME` constant so old caches get cleaned on activation.

The manifest configures standalone display with theme color `#2a5298`.

## Coding Conventions

### Naming

- **JavaScript functions/variables:** camelCase, Portuguese names (e.g., `renderizarQuestoes`, `carregarDados`, `filtroAtual`)
- **CSS classes:** kebab-case (e.g., `question-card`, `filter-btn`, `progress-fill`)
- **Question IDs:** Zero-padded 3-digit strings (`"001"`, `"002"`, ..., `"060"`)
- **DOM IDs:** kebab-case, often prefixed by section (e.g., `stat-resolvidas`, `prog-acerto`, `dash-erros`, `chart-comentadas`)

### HTML Patterns

- Inline `onclick` handlers for event binding (not addEventListener)
- Template literals in JS for dynamic HTML generation
- Semantic elements: `<header>`, `<aside>`, `<main>`
- Comments in Portuguese marking major sections (`<!-- Container Principal -->`)

### JavaScript Patterns

- All code in global scope (no modules, no classes)
- Functions grouped by feature, not by layer
- `Set` for O(1) lookups (favorites, flipped concepts)
- Debounced search (300ms via `setTimeout`/`clearTimeout`)
- String normalization with `normalize()` helper for answer comparison
- Toast notifications via `showToast(message, type)` — types: `'success'`, `'error'`

### CSS Patterns

- Mobile-first responsive design with breakpoints at 968px and 600px
- Animations: `fadeIn`, `slideDown`, `popIn`, `pulse` (defined via `@keyframes`)
- GPU-accelerated transforms for transitions
- Custom scrollbar styling (`::-webkit-scrollbar`)
- Gradient backgrounds for header and visual hierarchy

## Key Functions Reference

### Core Lifecycle
- `carregarDados()` — Load state from localStorage on init
- `salvarProgresso()` — Persist state to localStorage
- `atualizarUI()` — Full UI re-render
- `atualizarEstatisticas()` — Update sidebar progress stats

### Questions
- `renderizarQuestoes()` — Render paginated questions list
- `responderQuestao(numero, resposta)` — Handle answer submission
- `getQuestoesFiltradas()` — Apply current filters and search
- `filterQuestions(filtro, btn)` — Set active filter
- `toggleFavorito(numero)` — Toggle bookmark on question
- `debounceSearch()` — Trigger filtered re-render after 300ms

### Concepts
- `renderizarConceitos()` — Render flashcard grid
- `virarConceito(index, element)` — Flip card animation

### Focus Mode
- `toggleFocusMode()` — Enter/exit full-screen question mode
- `entrarModoFoco(numero)` — Display single question in overlay
- `navegarFoco(direcao)` — Navigate between questions (-1/+1)
- `responderFoco(numero, resposta)` — Answer in focus mode

### UI Controls
- `switchTab(tabName, btn)` — Tab navigation
- `toggleTheme()` — Toggle dark/light mode
- `adjustFontSize(delta)` — Scale font size
- `resetProgress()` — Clear all data with confirmation
- `showToast(mensagem, tipo)` — Notification popup
- `setupKeyboardNavigation()` — Register keyboard shortcuts

### Gamification
- `verificarStreak()` — Track consecutive study days
- `mostrarNovaDica()` — Rotate daily study tips

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Arrow Left/Right` | Navigate questions in focus mode |
| `F` | Enter focus mode |
| `M` | Toggle favorite on current question |
| `Esc` | Exit focus mode |

## Common Tasks

### Adding a New Question

Add an object to the `questoes` array in `data.js`. Follow the existing schema exactly:
- `numero` must be the next sequential zero-padded string
- `tipo` must be `"Certo ou Errado"` or `"Multipla Escolha"`
- `categoria` must be `"comentada"`, `"nao-comentada"`, or `"complementar"`
- For multiple choice, `alternativas` is an array of strings prefixed with `"a) "`, `"b) "`, etc.
- For true/false, `alternativas` is `null`
- Update the total count in dashboard HTML (`id="dash-pendentes"`) if needed
- Update the sidebar stat denominator (`id="stat-resolvidas"`) if needed

### Adding a New Concept

Add an object with `titulo` and `descricao` to the `conceitos` array in `data.js`.

### Modifying Themes

Edit CSS custom properties in `:root` (light) and `[data-theme="dark"]` (dark) in `styles.css`.

### Updating Service Worker Cache

When changing any file, bump `CACHE_NAME` in `sw.js` (e.g., `'auditoria-v2'`) and ensure the file is listed in `ASSETS_TO_CACHE`.

## Important Notes

- **No test suite exists.** Verify changes by manual testing in the browser.
- **No build step required.** Open `index.html` directly or use any static server.
- **Both `resposta` and `respostaCorreta` fields exist** in question objects — they hold the same value. `respostaCorreta` is what the app logic uses.
- The standalone HTML files (`auditoria_completa.html`, `indexauditoria.html`) are compiled bundles — do not edit them directly. Edit the source files instead.
- Icons are loaded from an external CDN (flaticon.com). The app works offline only after the initial load caches all assets.
