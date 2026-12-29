# blood-iconify

[![Blood Tests](https://github.com/vinny/blood-iconify/actions/workflows/blood-tests.yml/badge.svg)](https://github.com/vinny/blood-iconify/actions/workflows/blood-tests.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Pure Blood port of [Iconify](https://iconify.design/) for Windows, macOS, Android, and Web.

`blood_iconify` implements the official `IconifyJSON` format natively in Blood. Apps can load icon sets offline, resolve chained aliases safely, apply rotations and flips, cache resolved icons in memory, and render clean SVG strings with zero FFI dependencies.

## Status and roadmap

This project is built in stages:

- Stage 1 (`0.1.0`): `IconifyJSON` parser, cycle-safe alias resolver, transform helpers, SVG renderer, collection license metadata registry, local store with cache, pluggable `IconifyRemote` service, host tests, and CI.
- Stage 2: starter `IconifyJSON` collections (`lucide`, `tabler`, `mdi`, `fluent`), integration test reading real collection files, interactive web Iconify Explorer demo, and screenshots.
- Stage 3 (current): selective subset extractor, `IconifyJSON` exporter, Markdown license report generator, `IconComponentSpec` UI adapter, and 500-icon scale test.
- Next stages: standalone CLI binary and optional Blood `svg`/`ui` widget bindings.

## Download and install

### From a GitHub release

1. Download the source archive from the [Releases page](https://github.com/vinny/blood-iconify/releases/latest).
2. Extract it into your project (for example under `deps/blood-iconify`).
3. Add it to your `package.blood`:

```blood
deps: [
    Dep {
        name: "blood_iconify"
        source: .Path { path: "deps/blood-iconify" }
    },
]
```

### From source

```sh
git clone https://github.com/vinny/blood-iconify.git
cd blood-iconify
blood check .
blood test tests/
```

## Requirements

- **Blood `v0.0.26`** (pre-alpha; breaking changes may happen before `1.0`).

## Usage

### Register an IconifyJSON set and render an SVG

```blood
let store = Iconify.new()
let json = "{\"prefix\":\"lucide\",\"icons\":{\"home\":{\"body\":\"<path stroke=\\\"currentColor\\\" d=\\\"M3 10l9-7 9 7\\\"/>\"}}}"
let _ = store.register_json(json)?

let opts = RenderOptions.sized(32)
opts.color = "#0078D4"
opts.rotate = 1

let svg = store.render("lucide:home", opts)?
```

### Local-first lookup with optional remote fetching

Remote loading is disabled by default so offline and mobile builds never hit the network by accident. Pass a `RemoteConfig` and provide an `IconifyRemote` layer when you want on-demand fetches:

```blood
let cfg = RemoteConfig.enabled("https://api.iconify.design")

let icon = provide { my_http_remote_layer() } {
    get_or_fetch(mut store, cfg, "mdi:android")?
}
```

Use `IconifyRemote.Offline()` in offline environments and `IconifyRemote.Static(payload)` in tests.

### Search loaded icons and inspect licenses

```blood
let matches = store.search("home")
let meta = store.collection_meta("lucide")?
let credit = meta.attribution()
```

## Layout

- `src/core/` holds icon data types, `IconSet`, `IconifyJSON` parsing, alias resolution, and transform math.
- `src/collections/` holds collection metadata helpers and the built-in catalog for `lucide`, `tabler`, `mdi`, `fluent`, `ph`, and `fa6-solid`.
- `src/renderer/` holds color validation and standalone SVG rendering.
- `src/loader/` holds the in-memory `IconCache`, offline `Iconify` store, and pluggable `IconifyRemote` service.
- `src/cli/` holds selective subset extraction, `IconifyJSON` export, and Markdown license report generation.
- `src/integration/` holds the renderer-agnostic `IconComponentSpec` UI adapter helper.
- `collections/` holds starter `IconifyJSON` sets (`lucide`, `tabler`, `mdi`, `fluent`) with preserved upstream license blocks.
- `examples/web-explorer/` holds the interactive browser demo for searching, filtering, transforming, copying Blood snippets, and downloading SVGs.
- `docs/screenshots/` holds light and dark preview screenshots of the web demo.
- `tests/` holds unit and collection integration tests.

## Demo

Serve the repository root with any static HTTP server and open `examples/web-explorer/`:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000/examples/web-explorer/` (append `?theme=dark` to open in dark preview).

| Light preview | Dark preview |
| :---: | :---: |
| ![Blood Iconify Explorer light theme](docs/screenshots/explorer-light.png) | ![Blood Iconify Explorer dark theme](docs/screenshots/explorer-dark.png) |

## Checks and tests

```sh
blood check .
blood test tests/
```

GitHub Actions runs both commands on every push and pull request to `main`.

## Licensing

The `blood-iconify` source code is licensed under MIT (see [LICENSE](LICENSE)).

Icon collections remain under their own upstream licenses (ISC, MIT, Apache 2.0, CC BY 4.0, and others). Check [LICENSES.md](LICENSES.md) before bundling or redistributing third-party icon sets.

## AI disclosure

This project was developed with AI assistance. Review and test the code against your target Blood version and platforms before production use.
