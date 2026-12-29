# Changelog

All notable changes to `blood-iconify` are recorded in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Starter `IconifyJSON` sets under `collections/` for `lucide`, `tabler`, `mdi`, and `fluent` with preserved author and license metadata.
- Collection integration test (`tests/collections_test.blood`) reading real JSON files using `test_caps: [.Fs]` so the library itself stays capability-free.
- Interactive web Iconify Explorer demo under `examples/web-explorer/` with search, collection filter, size/color/transform controls, light/dark preview (`?theme=dark`), Blood snippet copy, license links, and SVG download.
- Light and dark screenshots of the web explorer under `docs/screenshots/`.
- Selective subset extractor (`extract_subset`), `IconifyJSON` exporter (`export_icon_set_json`), and Markdown license report generator (`generate_license_report`) under `src/cli/subset.blood`.
- Renderer-agnostic `IconComponentSpec` adapter helper (`icon_spec`) under `src/integration/ui_adapter.blood`.
- Subset round-trip, license report, UI adapter, and 500-icon scale tests (`tests/subset_and_perf_test.blood`).

### Planned

- Standalone CLI command wrapper and optional Blood `svg`/`ui` widget bindings.

## [0.1.0] - 2026-12-29

### Added

- `package.blood` defining the pure Blood package `blood_iconify` (zero FFI, portable across Windows, macOS, Android, and Web).
- `IconifyJSON` parser using `std.json` with support for default dimensions, `left`/`top`, `rotate`, `hFlip`, `vFlip`, aliases, and `info` metadata.
- Alias resolver supporting single and chained aliases, dimension overrides, transform composition, missing-target checks, and cycle detection.
- Transform helpers to normalize 90-degree rotations, compose flips and rotations, and emit SVG `transform` attributes around the icon center.
- SVG renderer with `viewBox` preservation, proportional width/height scaling, `currentColor` handling, color validation, XML escaping, `opacity`, `id`, `class`, and `<title>`.
- Built-in collection metadata registry for `lucide`, `tabler`, `mdi`, `fluent`, `ph`, and `fa6-solid` preserving upstream license identifiers.
- Offline-first `Iconify` local store with an in-memory `IconCache` (hit/miss counters and prefix invalidation on re-register).
- Pluggable `IconifyRemote` service with `IconifyRemote.Offline` and `IconifyRemote.Static` layers, plus `get_or_fetch` local-first resolution.
- Unit tests covering parsing, aliases, cycles, transforms, rendering, caching, remote fallback, and license metadata.
- GitHub Actions workflow (`blood-tests.yml`) running `blood check .` and `blood test tests/`.
- MIT `LICENSE`, third-party `LICENSES.md`, and project `README.md`.
