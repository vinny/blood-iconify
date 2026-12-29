# Architecture

`blood-iconify` splits the Iconify runtime into five focused areas while keeping the core library capability-free (`caps: []`).

```text
Application / UI / CLI
        |
   Iconify store (local_loader + IconCache)
     /        \
IconifyJSON   IconifyRemote (optional pluggable service)
  parser       (Offline / Static / host HTTP layer)
    |
alias_resolver + transformations
    |
svg_renderer / color_resolver / ui_adapter / svg_adapter
```

## Modules

- `src/core/` defines the `IconifyJSON` wire parser (`std.json`), `IconSet`, `IconData`, `ResolvedIcon`, `RenderOptions`, cycle-safe alias resolution, and transform math (`rotate` mod 4, `h_flip`, `v_flip`).
- `src/collections/` defines `CollectionMeta` and the built-in catalog of upstream license metadata (`lucide`, `tabler`, `mdi`, `fluent`, `ph`, `fa6-solid`).
- `src/renderer/` validates colors, replaces `currentColor`, escapes XML attributes and titles, computes proportional dimensions, and builds standalone `<svg>` strings.
- `src/loader/` provides an in-memory `IconCache` (with hit/miss counters and prefix invalidation), the offline-first `Iconify` store, and the pluggable `IconifyRemote` service.
- `src/cli/` provides pure Blood helpers for selective subset extraction, `IconifyJSON` export, and Markdown license report generation.
- `src/integration/` provides `IconComponentSpec` for UI adapters and `svg_to_data_uri` / `render_data_uri` for SVG-capable hosts.
- `cli/` is a separate workspace package (`blood_iconify_cli`) that adds `.Fs`, `.Env`, and `.Stdio` capabilities on top of the pure core package.

## Portability

Because `blood_iconify` declares `caps: []` and uses no FFI, the core package compiles for Windows, macOS, Android, and Web without platform-specific native code.
