# AGENTS.md — Clipt Desktop (Go / Wails)

## Stack & Conventions

- Language: Go (structured logging with `zap` or standard `log/slog`—avoid `fmt.Println` in daemons).
- Bridge: Wails v2 (`main.go` configures frameless/transparent/always-on-top window; `app.go` stays a thin binding layer).
- Package boundaries:
  - `internal/domain`: models & defaults (no OS or DB imports).
  - `internal/store`: `Store` interface with `MemoryStore` (volatile, default when `clear_on_shutdown=true`) and `SQLiteStore` (persistent under `~/.local/share/clipt/history.db` with date filter and search).
  - `internal/clipboard`: OS watcher/paster abstractions and sensitive-content filtering.
  - `internal/config`: atomic read/write for `~/.config/clipt/settings.json`.
  - `internal/service`: deduplication, max-items cap, `auto_move_to_top`, and paste/hide orchestration.

## Safety & Edge Cases

- Never persist items flagged by password managers or matching secret patterns when privacy filtering is enabled.
- Truncate/handle large payloads safely; do not block the watcher goroutine on slow DB writes.
- Use `context.Context` for goroutine lifecycles and clean shutdown (especially when `clear_on_shutdown` is enabled).
- Support terminal paste fallback (`Ctrl+Shift+V` / `wtype` checks) rather than blindly assuming `Ctrl+V`.

## Verification

- Run `go test ./...` for `service`, `store`, and `config` logic.
- Run `go vet ./...` and `wails build` (or `wails dev` check) before finishing.
