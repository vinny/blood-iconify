# Getting started

## Requirements

- Blood `v0.0.28`

## Add to a project

Place `blood-iconify` inside your workspace (for example under `deps/blood-iconify`) and declare it in both `package.blood` and `workspace.blood`:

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

## Basic usage

```blood
let store = blood_iconify.Iconify.new()
let json = std.sys.Fs.read_text("collections/lucide.json")?
let _ = store.register_json(json)?

let opts = blood_iconify.RenderOptions.sized(32)
opts.color = "#1f4e8c"
opts.rotate = 1

let svg = store.render("lucide:home", opts)?
```

## Optional `pkg/svg` integration

To rasterize or inspect rendered SVGs on the CPU with Blood's first-party `svg` package, add `svg` to your app's `package.blood` (`blood pkg add svg`) and pass the string returned by `store.render(id, opts)?` directly into `svg`.

`blood_iconify` keeps `svg` optional so projects that emit inline SVGs, data URIs, or native platform vectors do not carry an extra dependency.

## Run the CLI

```sh
blood run blood_iconify_cli.main -- collections
blood run blood_iconify_cli.main -- search collections/lucide.json home
blood run blood_iconify_cli.main -- render collections/lucide.json home 32 "#0078D4"
blood run blood_iconify_cli.main -- subset collections/tabler.json out.json arrow-left,check
blood run blood_iconify_cli.main -- licenses collections/lucide.json collections/mdi.json
```

## Run the web explorer

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/examples/web-explorer/` (append `?theme=dark` for dark preview).
