# Collections and licensing

`blood-iconify` uses the standard `IconifyJSON` format instead of a custom icon format. Any collection exported from [iconify/icon-sets](https://github.com/iconify/icon-sets) can be parsed with `parse_icon_set_json` or registered directly with `store.register_json`.

## Starter sets

| File | Prefix | Collection | Icons | Aliases | License |
| :--- | :--- | :--- | ---: | ---: | :--- |
| `collections/lucide.json` | `lucide` | Lucide | 10 | 2 | ISC |
| `collections/tabler.json` | `tabler` | Tabler Icons | 6 | 2 | MIT |
| `collections/mdi.json` | `mdi` | Material Design Icons | 4 | 1 | Apache-2.0 |
| `collections/fluent.json` | `fluent` | Fluent UI System Icons | 4 | 1 | MIT |

## Attribution

Each `IconSet` keeps its `info` block (collection name, author, license SPDX identifier, and URL). Generate a Markdown attribution table for all loaded collections with:

```blood
let report = blood_iconify.generate_license_report(store)
```

Or from the CLI:

```sh
blood run blood_iconify_cli.main -- licenses collections/lucide.json collections/tabler.json collections/mdi.json collections/fluent.json
```

See [LICENSES.md](../LICENSES.md) for the full third-party licensing policy.
