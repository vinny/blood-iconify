<div align="center">
  <h1>
    <img src="docs/logo.svg" alt="Blood Iconify" width="38" height="38" align="absmiddle" />
    Blood Iconify
  </h1>

  <p>
    <a href="https://github.com/vinny/blood-iconify/actions/workflows/blood-tests.yml"><img src="https://github.com/vinny/blood-iconify/actions/workflows/blood-tests.yml/badge.svg" alt="Blood Tests" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT" /></a>
    <a href="https://blood.so/project/vinny--blood-iconify/?utm_source=github&utm_medium=badge"><img src=".github/badges/blood-so.svg" alt="Listed on blood.so" /></a>
    <a href="https://bloodpkg.org/pkg/vinny/blood-iconify/"><img src="https://bloodpkg.org/badge/vinny/blood-iconify.svg" alt="BloodPkg" /></a>
    <a href="https://ko-fi.com/vinny1"><img src="https://img.shields.io/badge/Ko--fi-Support-FF5E5B?logo=ko-fi&logoColor=white" alt="Ko-fi" /></a>
  </p>

  <p>Pure Blood port of <a href="https://iconify.design/">Iconify</a> for Windows, macOS, Android, and Web.</p>
</div>

`blood_iconify` implements the official `IconifyJSON` format natively in Blood. Apps can load icon sets offline, resolve chained aliases safely, apply rotations and flips, cache resolved icons in memory, and render clean SVG strings with zero FFI dependencies.

## Download and install

### From a GitHub release

1. Download the source archive from the [Releases page](https://github.com/vinny/blood-iconify/releases/latest).
2. Extract it into your project (for example under `deps/blood-iconify`).
3. Add it to your `package.blood` and `workspace.blood`:

```blood
// package.blood
deps: [
    Dep {
        name: "blood_iconify"
        source: .Path { path: "deps/blood-iconify" }
    },
]
```

```blood
// workspace.blood
Workspace {
    members: [".", "deps/blood-iconify"]
}
```

### From source

```sh
git clone https://github.com/vinny/blood-iconify.git
cd blood-iconify
blood check .
blood test tests/
```

## Requirements

- **Blood `v0.0.30`** (pre-alpha; breaking changes may happen before `1.0`).

## Usage

### Register an IconifyJSON set and render an SVG

```blood
let store = blood_iconify.Iconify.new()
let json = "{\"prefix\":\"lucide\",\"icons\":{\"home\":{\"body\":\"<path stroke=\\\"currentColor\\\" d=\\\"M3 10l9-7 9 7\\\"/>\"}}}"
let _ = store.register_json(json)?

let opts = blood_iconify.RenderOptions.sized(32)
opts.color = "#0078D4"
opts.rotate = 1

let svg = store.render("lucide:home", opts)?
```

### Local-first lookup with optional remote fetching

Remote loading is disabled by default so offline and mobile builds never hit the network by accident. Pass a `RemoteConfig` and provide an `IconifyRemote` layer when you want on-demand fetches:

```blood
let cfg = blood_iconify.RemoteConfig.enabled("https://api.iconify.design")

let icon = provide { my_http_remote_layer() } {
    blood_iconify.get_or_fetch(mut store, cfg, "mdi:android")?
}
```

Use `blood_iconify.IconifyRemote.Offline()` in offline environments and `blood_iconify.IconifyRemote.Static(move payload)` in tests.

### Search loaded icons and inspect licenses

```blood
let matches = store.search("home")
let meta = store.collection_meta("lucide")?
let credit = meta.attribution()
```

## CLI

`cli/` ships a separate workspace package (`blood_iconify_cli`) so the core library stays capability-free. Run commands from the repository root with `blood run blood_iconify_cli.main -- <command>`:

| Command | Arguments | What it does |
| :--- | :--- | :--- |
| `collections` | none | Lists the built-in collection catalog with prefix, display name, and SPDX license. |
| `search` | `<file.json> <query>` | Searches icon and alias names inside an `IconifyJSON` file and prints matching `prefix:name` ids. |
| `render` | `<file.json> <icon_name> [size] [color]` | Resolves an icon or alias and prints the standalone SVG to stdout. Defaults to `size = 24` and `color = currentColor`. |
| `subset` | `<file.json> <out.json> <name1,name2,...>` | Extracts only the requested icons/aliases (flattening alias chains and preserving license metadata) and writes a minimal `IconifyJSON` file. |
| `licenses` | `<file1.json> [file2.json ...]` | Reads one or more `IconifyJSON` files and prints a Markdown attribution table with author and SPDX license. |

Examples:

```sh
blood run blood_iconify_cli.main -- collections
blood run blood_iconify_cli.main -- search collections/lucide.json home
blood run blood_iconify_cli.main -- render collections/tabler.json arrow-left 32 "#0078D4"
blood run blood_iconify_cli.main -- subset collections/tabler.json out.json arrow-left,check
blood run blood_iconify_cli.main -- licenses collections/lucide.json collections/mdi.json
```

## `blood_iconify_ui` adapter

`adapters/ui/` ships a separate pure Blood workspace package (`blood_iconify_ui`, `caps: []`) that rasterizes Iconify icons to RGBA8 bitmaps via Blood's `svg` package and caches them by `(id, size, color, rotate, flip, opacity)`:

```blood
let store = blood_iconify.Iconify.new()
let _ = store.register_json(lucide_json)?

let cache = blood_iconify_ui.UiIconCache.new()
let raster = blood_iconify_ui.icon_sized(mut store, mut cache, "lucide:home", 24, "#1f4e8c")?
```

Use `blood_iconify_ui` directly or inside higher-level UI layers (such as a future `blood-design` package) without adding `svg` as a dependency to the core `blood_iconify` package.

## Optional `pkg/svg` integration

`blood_iconify` outputs standard SVG strings and UTF-8 data URIs (`store.render_data_uri`). To draw or inspect icons on the CPU with Blood's first-party `svg` package, add `svg` (`blood pkg add svg`) to your application's `package.blood` and pass the rendered SVG string directly to it.

## Documentation

- [Architecture](docs/architecture.md)
- [Getting started](docs/getting-started.md)
- [Collections and licensing](docs/collections.md)
- [API reference](docs/api.md)
- [Local testing guide](docs/testing-guide.md)

## Layout

- `src/core/` holds icon data types, `IconSet`, `IconifyJSON` parsing, alias resolution, and transform math.
- `src/collections/` holds collection metadata helpers and the built-in catalog for `lucide`, `tabler`, `mdi`, `fluent`, `ph`, and `fa6-solid`.
- `src/renderer/` holds color validation and standalone SVG rendering.
- `src/loader/` holds the in-memory `IconCache`, offline `Iconify` store, and pluggable `IconifyRemote` service.
- `src/cli/` holds selective subset extraction, `IconifyJSON` export, and Markdown license report generation.
- `src/integration/` holds the renderer-agnostic `IconComponentSpec` UI adapter helper.
- `collections/` holds starter `IconifyJSON` sets (`lucide`, `tabler`, `mdi`, `fluent`) with preserved upstream license blocks.
- `examples/basic-demo/` holds a runnable Blood app exercising every feature end to end.
- `examples/web-explorer/` holds the interactive browser demo for searching, filtering, transforming, copying Blood snippets, and downloading SVGs.
- `docs/screenshots/` holds light and dark preview screenshots of the web demo.
- `tests/` holds unit and collection integration tests.

## Demo

The web explorer previews the 30 starter entries bundled under `collections/*.json` for display only. Your Blood apps can still load any full `IconifyJSON` collection from [iconify/icon-sets](https://github.com/iconify/icon-sets) or fetch icons on demand through `IconifyRemote`.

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

## Used in

- [BloodRead](https://github.com/vinny/bloodread) (`v0.3.0+`): lightweight Android reader for manga, comics, PDFs, and EPUBs. Uses `blood-iconify` `v0.2.0` and `blood_iconify_ui` to rasterize a 12-icon Lucide `IconifyJSON` subset on-device into a `768×64` RGBA8 Vulkan sprite atlas with live theme tinting across Light, Dark, and OLED themes.

## Licensing

The `blood-iconify` source code is licensed under MIT (see [LICENSE](LICENSE)).

Icon collections remain under their own upstream licenses (ISC, MIT, Apache 2.0, CC BY 4.0, and others). Check [LICENSES.md](LICENSES.md) before bundling or redistributing third-party icon sets.

This project is an independent community port and is not affiliated with, endorsed by, or maintained by Iconify.

## AI disclosure

This project was developed with AI assistance. Review and test the code against your target Blood version and platforms before production use.
