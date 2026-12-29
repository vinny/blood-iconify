# Local testing guide

Run these steps from the repository root to verify every part of `blood-iconify` before publishing.

## 1. Type check and automated tests

```sh
blood check .
blood test tests/
```

Expected: `ok: check` and `passed=23 failed=0 skipped=0 refused=0`.

## 2. Run the sample application (`examples/basic-demo/`)

```sh
blood run blood_iconify_demo.main
```

Expected output covers 9 checks:

1. Loads `lucide`, `tabler`, `mdi`, and `fluent` from `collections/*.json`.
2. Searches `home` across all loaded sets.
3. Resolves `lucide:house` twice and prints `hits=1 misses=1`.
4. Renders `tabler:arrow-left` (alias with `hFlip`) at `32px`, color `#1f4e8c`, rotated `90°`.
5. Produces a UTF-8 `data:image/svg+xml` URI for `lucide:camera`.
6. Builds an `IconComponentSpec` for `mdi:star`.
7. Verifies `IconifyRemote.Offline()` returns `RemoteDisabled` and `IconifyRemote.Static(...)` fetches and caches `ph:rocket`.
8. Extracts a 2-icon subset from `tabler`, exports it to `IconifyJSON`, and parses it back with license `MIT`.
9. Prints the Markdown license attribution report.

## 3. Test every CLI command

```sh
blood run blood_iconify_cli.main -- collections
blood run blood_iconify_cli.main -- search collections/lucide.json home
blood run blood_iconify_cli.main -- render collections/tabler.json arrow-left 28 "#1f4e8c"
blood run blood_iconify_cli.main -- subset collections/tabler.json /tmp/tabler-sub.json arrow-left,check
blood run blood_iconify_cli.main -- render /tmp/tabler-sub.json arrow-left 24
blood run blood_iconify_cli.main -- licenses collections/lucide.json collections/tabler.json collections/mdi.json collections/fluent.json
```

Remove the temporary subset file afterwards (on PowerShell, use `$env:TEMP\tabler-sub.json`).

## 4. Test the web explorer demo

Start a static server from the repository root:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/examples/web-explorer/` and check:

- Subtitle states the explorer displays the 30 starter icons from `collections/*.json`.
- Search input filters live (try `home` and `arrow`).
- Collection dropdown filters each prefix (`lucide`, `tabler`, `mdi`, `fluent`).
- Size slider updates grid and preview sizes.
- Color picker and text input recolor `currentColor` icons.
- Rotate, Flip H, Flip V, and Reset update the preview and Blood snippet.
- Dark preview toggle switches themes (`?theme=dark` opens directly in dark preview).
- Copy name, Copy Blood code, and Download SVG all work.
- Inspector shows alias origin (click `tabler:arrow-left`) and clickable license link.
