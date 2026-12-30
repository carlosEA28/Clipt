# AGENTS.md — Clipt App Frontend

## Stack & Conventions

- React + TypeScript + Vite + Tailwind CSS, styled as compact floating desktop overlays (dark minimalist aesthetic, monospace content previews, 1px borders, no full-page dashboard chrome).
- Keep the 5 views modular:
  1. Main Carousel (`←` item `→`, counter, subtle footer hints)
  2. Date Filter Overlay
  3. Search Overlay
  4. Commands & Keybinds View (shortcuts are examples/configurable; destructive clear requires confirmation)
  5. Settings View

## Keyboard & State Rules

- Handle `ArrowLeft` / `ArrowRight`, `Enter` (confirm/paste), `Alt+D` / `Alt+F` (or configured action triggers), and `Esc` (back/hide) cleanly without trapping focus unexpectedly.
- Always render truncated previews for long strings/multiline snippets so the floating card never blows up its dimensions.
- Consume Wails bindings/types from a single client wrapper module rather than scattering raw `window.go` calls across components.

## Verification

- Run TypeScript check (`npx tsc --noEmit`), linter (`npm run lint`), and production build (`npm run build`).
