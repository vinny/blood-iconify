# API reference

All public items live in the `blood_iconify` namespace.

## Core types and parsing

- `parse_icon_ref(id: str) -> IconRef fails { IconError }` parses `"prefix:name"`.
- `parse_icon_set_json(json_text: str) -> IconSet fails { IconError }` parses an `IconifyJSON` payload.
- `resolve_icon(set: IconSet, name: str) -> ResolvedIcon fails { IconError }` resolves direct or chained aliases, composes transforms, and fails on cycles (`AliasCycle`), missing parents (`AliasTargetNotFound`), or depth above `32` (`AliasDepthExceeded`).
- `normalize_rotate(rotate: i64) -> i64`, `rotate_degrees(rotate: i64) -> i64`, `compose_transform(parent, child) -> Transform`, `build_svg_transform(t, left, top, width, height) -> str`.

## Rendering

- `RenderOptions.default()` returns 1:1 original dimensions with `currentColor`.
- `RenderOptions.sized(size: i64)` returns a square pixel size.
- `render_svg(icon: ResolvedIcon, opts: RenderOptions) -> str fails { IconError }` produces a standalone `<svg>` string.
- `svg_to_data_uri(svg: str) -> str` and `store.render_data_uri(id, opts)` return UTF-8 `data:image/svg+xml` URIs.
- `resolve_color(raw: str) -> str fails { IconError }` validates `currentColor`, `none`, `inherit`, hex colors, and ASCII color names.

## Local store, cache, and remote service

- `Iconify.new()` creates an empty store with an integrated `IconCache`.
- `store.register_set(move set)` and `store.register_json(json_text)` register collections and invalidate stale cache entries for that prefix.
- `store.get(id)` resolves and caches `"prefix:name"`.
- `store.render(id, opts)` resolves, caches, and renders SVG.
- `store.search(query)` searches loaded icon and alias names.
- `store.collection_meta(prefix)` returns `CollectionMeta` with preserved license fields.
- `IconifyRemote` service with `IconifyRemote.Offline()` and `IconifyRemote.Static(move payload)` layers, plus `get_or_fetch(mut store, config, id)`.

## Subset, licensing, and UI adapter

- `extract_subset(source: IconSet, names: Vec<str>) -> IconSet fails { IconError }` flattens requested icons and aliases into a minimal `IconSet`.
- `export_icon_set_json(set: IconSet) -> str` encodes an `IconSet` back to `IconifyJSON`.
- `generate_license_report(store: Iconify) -> str` returns a Markdown table of loaded collections and SPDX licenses.
- `icon_spec(mut store: Iconify, id: str, opts: RenderOptions) -> IconComponentSpec fails { IconError }` builds a renderer-agnostic UI component spec.
