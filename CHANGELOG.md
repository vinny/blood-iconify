# Changelog

All notable changes to `blood-iconify` are recorded in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.4] - 2027-01-02

### Changed

- Updated `package.lock` (`color`, `svg`, `xml`) from `e81cbcb1b714` to `c28f09053cb2` for Blood `v0.0.30`.
- Updated CI (`blood-tests.yml`), `README.md`, and `docs/getting-started.md` to Blood `v0.0.30`.
- Checked Blood `v0.0.30` release notes (`api-diff`: 0 removed, 0 changed, 0 added); no code changes required.
- Bumped workspace package versions to `0.2.4`.

## [0.2.3] - 2026-12-31

### Changed

- Updated `package.lock` (`color`, `svg`, `xml`) from `c3b7430d145e` to `e81cbcb1b714` for Blood `v0.0.29`.
- Updated CI (`blood-tests.yml`), `README.md`, and `docs/getting-started.md` to Blood `v0.0.29`.
- Checked Blood `v0.0.29` release notes; no code changes required (core library, CLI, demo, and `blood_iconify_ui` pass unchanged on `v0.0.29`).
- Bumped workspace package versions to `0.2.3`.

## [0.2.2] - 2026-12-30

### Changed

- Updated `package.lock` (`color`, `svg`, `xml`) from `635fdfc3b31d` to `c3b7430d145e` for Blood `v0.0.28`.
- Updated CI (`blood-tests.yml`), `README.md`, and `docs/getting-started.md` to Blood `v0.0.28`.
- Checked Blood `v0.0.28` release notes; no code changes required (removed `crypto.openssl`/`tls.openssl` and changed `ui` wheel fields do not affect `blood_iconify`, `blood_iconify_cli`, `blood_iconify_demo`, or `blood_iconify_ui`).
- Bumped workspace package versions to `0.2.2`.

## [0.2.1] - 2026-12-30

### Changed

- Updated CI (`blood-tests.yml`), `README.md`, and `docs/getting-started.md` to Blood `v0.0.27`.
- Checked Blood `v0.0.27` release notes; no breaking changes affect `blood_iconify`, `blood_iconify_cli`, `blood_iconify_demo`, or `blood_iconify_ui`.
- Bumped workspace package versions to `0.2.1`.

## [0.2.0] - 2026-12-29

### Added

- Optional pure Blood workspace package `blood_iconify_ui` under `adapters/ui/` using Blood's `svg` package (`pkg/svg`) to rasterize Iconify icons to RGBA8 `RasterIcon` / `svg.Surface` bitmaps with an in-memory `UiIconCache` (`icon`, `icon_sized`, `icon_with`, `render_icon_surface`, `render_icon_surface_bg`).
- Host tests under `adapters/ui/tests/` verifying RGBA8 pixel output, cache hits/misses/clear, cache keys, and background compositing.
- `package.lock` locking verified dependencies for the workspace, and `blood pkg fetch` + `blood test adapters/ui/tests/` in CI.

## [0.1.0] - 2026-12-29

### Added

- `package.blood` defining the pure Blood library `blood_iconify` (`caps: []`, zero FFI, `test_caps: [.Fs]`) and `workspace.blood` linking the core package with `cli/`.
- `IconifyJSON` parser using `std.json` with support for default dimensions, `left`/`top`, `rotate`, `hFlip`, `vFlip`, aliases, and `info` metadata.
- Cycle-safe alias resolver supporting single and chained aliases, dimension overrides, transform composition, missing-target checks, and max-depth protection.
- Transform helpers to normalize 90-degree rotations, compose flips and rotations, and emit SVG `transform` attributes around the icon center.
- SVG renderer with `viewBox` preservation, proportional width/height scaling, `currentColor` handling, color validation, XML escaping, `opacity`, `id`, `class`, and `<title>`.
- SVG data URI helpers (`svg_to_data_uri`, `render_data_uri`) and renderer-agnostic `IconComponentSpec` UI adapter (`icon_spec`).
- Built-in collection metadata registry for `lucide`, `tabler`, `mdi`, `fluent`, `ph`, and `fa6-solid` preserving upstream license identifiers.
- Starter `IconifyJSON` sets under `collections/` for `lucide`, `tabler`, `mdi`, and `fluent` with preserved author and license metadata.
- Offline-first `Iconify` local store with an in-memory `IconCache` (hit/miss counters and prefix invalidation on re-register).
- Pluggable `IconifyRemote` service with `IconifyRemote.Offline` and `IconifyRemote.Static` layers, plus `get_or_fetch` local-first resolution.
- Selective subset extractor (`extract_subset`), `IconifyJSON` exporter (`export_icon_set_json`), and Markdown license report generator (`generate_license_report`).
- Executable CLI package (`blood_iconify_cli`) under `cli/` supporting `collections`, `search`, `render`, `subset`, and `licenses`.
- Interactive web Iconify Explorer demo under `examples/web-explorer/` with search, collection filter, size/color/transform controls, light/dark preview (`?theme=dark`), Blood snippet copy, license links, and SVG download.
- Light and dark screenshots of the web explorer under `docs/screenshots/`.
- Documentation under `docs/` (`architecture.md`, `getting-started.md`, `collections.md`, `api.md`).
- Unit, collection integration, subset round-trip, license report, UI adapter, and 500-icon scale tests (23/23 passing).
- GitHub Actions workflow (`blood-tests.yml`) running `blood check .` and `blood test tests/`.
- MIT `LICENSE`, third-party `LICENSES.md`, and project `README.md`.
