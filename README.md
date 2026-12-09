# shadcn-svelte registry

A personal [shadcn-svelte](https://shadcn-svelte.com) registry: the stock primitives plus a composed layer, semantic colour tokens, and installable bundles. Consumers install by URL; nothing is published to npm.

## What's in here

| kind                 | count | notes                                                                                                                                           |
| -------------------- | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `registry:ui`        | 55    | the stock shadcn-svelte primitives, twelve of them renamed to `<name>-primitive`                                                                |
| `registry:component` | 12    | composed: `accordion`, `alert`, `alert-dialog`, `avatar`, `card`, `collapsible`, `dialog`, `drawer`, `empty`, `field`, `scroll-area`, `tooltip` |
| `registry:hook`      | 2     | `is-mobile`, `use-highlighted-code`                                                                                                             |
| `registry:lib`       | 2     | `icons` — every icon re-exported from one module; `highlighter` — the shiki loader `use-highlighted-code` imports                               |
| `registry:style`     | 6     | the `theme` token item + 5 bundles                                                                                                              |

## Quick start (consumer)

Point `components.json` at this registry. The `style` slot is `luma` — not a design choice, just the directory the CLI reads. `nova` works too: it's the same build written to a second path, because the CLI normalises a missing or unknown `style` to `nova`.

```json
{
    "registry": "https://raw.githubusercontent.com/<you>/<repo>/main/static/r",
    "style": "luma"
}
```

The path stops at `/r` — the CLI appends `/styles/<style>`. Anything that serves `static/` works: raw GitHub, jsDelivr, GitHub Pages (published from `static/`), or Netlify/Vercel with `static` as the publish directory.

Install a bundle or a single item:

```bash
npx shadcn-svelte add https://raw.githubusercontent.com/<you>/<repo>/main/static/r/styles/luma/bundle-01-core.json
npx shadcn-svelte add https://raw.githubusercontent.com/<you>/<repo>/main/static/r/styles/luma/alert.json
```

Two rules that are not obvious:

- **Always install by URL.** Internally-referenced items use `local:` deps, which the build rewrites to `./item.json`. Those resolve only relative to the parent item's URL, so name-based installs (`add alert`) fail with a registry fetch error.
- **Pass `--overwrite`** (or answer the prompt) when an item carries CSS variables — otherwise the run stalls at "Updates to your stylesheet are required".

## Bundles

A bundle is a meta-item — `type: "registry:style"`, `files: []`, and a `registryDependencies` list. The CLI resolves it recursively and dedupes by name, so overlapping bundles are safe to install in any order. "Installs" below is the full closure, the bundle itself excluded. Every bundle also pulls the `icons` module, since nearly every component renders an icon.

| bundle                   | direct | installs | files | npm deps pulled                                                                              |
| ------------------------ | ------ | -------- | ----- | -------------------------------------------------------------------------------------------- |
| `bundle-01-core`         | 34     | 45 items | 254   | `bits-ui`, `tailwind-variants`, `@lucide/svelte`, `@internationalized/date`, `svelte-sonner` |
| `bundle-forms`           | 17     | 21 items | 95    | `bits-ui`, `tailwind-variants`, `@lucide/svelte`, `@internationalized/date`                  |
| `bundle-overlays`        | 6      | 15 items | 72    | `bits-ui`, `tailwind-variants`, `@lucide/svelte`, `@internationalized/date`, `vaul-svelte`   |
| `bundle-data-and-visual` | 6      | 10 items | 36    | `layerchart`, `tailwind-variants`, `@lucide/svelte`, `bits-ui`                               |
| `bundle-content-display` | 9      | 15 items | 40    | `bits-ui`, `tailwind-variants`, `@lucide/svelte`, `svelte-sonner`                            |
| `bundle-menu`            | 3      | 5 items  | 36    | `bits-ui`, `tailwind-variants`, `@lucide/svelte`                                             |
| `bundle-layout`          | 4      | 16 items | 64    | `bits-ui`, `tailwind-variants`, `@lucide/svelte`                                             |
| `bundle-components`      | 5      | 14 items | 57    | `bits-ui`, `tailwind-variants`, `@lucide/svelte`, `@internationalized/date`, `vaul-svelte`   |

Install any of them by URL:

```bash
npx shadcn-svelte add https://kowen26.github.io/shadcn-svelte-registry/r/styles/luma/bundle-01-core.json
npx shadcn-svelte add https://kowen26.github.io/shadcn-svelte-registry/r/styles/luma/bundle-forms.json
npx shadcn-svelte add https://kowen26.github.io/shadcn-svelte-registry/r/styles/luma/bundle-overlays.json
npx shadcn-svelte add https://kowen26.github.io/shadcn-svelte-registry/r/styles/luma/bundle-data-and-visual.json
npx shadcn-svelte add https://kowen26.github.io/shadcn-svelte-registry/r/styles/luma/bundle-content-display.json
npx shadcn-svelte add https://kowen26.github.io/shadcn-svelte-registry/r/styles/luma/bundle-menu.json
npx shadcn-svelte add https://kowen26.github.io/shadcn-svelte-registry/r/styles/luma/bundle-layout.json
npx shadcn-svelte add https://kowen26.github.io/shadcn-svelte-registry/r/styles/luma/bundle-components.json
```

The same commands, with live counts and the current registry base, are on `/inventory`.

### `bundle-01-core` — 45 items / 254 files

```
theme  field  label  input  textarea  select  checkbox  radio-group  switch  button
calendar  range-calendar
sidebar  breadcrumb  tabs  card  separator  item
table  pagination
dialog  alert-dialog  sheet  popover  dropdown-menu  tooltip
alert  sonner  badge  skeleton  spinner  progress  empty  avatar
```

Also installs `alert-primitive`, `alert-dialog-primitive`, `avatar-primitive`, `card-primitive`, `dialog-primitive`, `empty-primitive`, `field-primitive`, `tooltip-primitive`, `kbd` and the `is-mobile` hook — the raw halves behind the composed members, plus what `sidebar` needs.

The set is chosen for what shadcn is actually good at: **forms and admin/dashboard panels**. Form controls and date filters on one side; the shell (`sidebar`, `breadcrumb`, `tabs`), data views (`table`, `pagination`), surfaces (`dialog`, `sheet`, `popover`, `dropdown-menu`) and status (`alert`, `sonner`, `progress`, `empty`, `badge`) on the other.

It is deliberately the big one — 44 items, 253 files — and it subsumes most of `bundle-forms`, `bundle-content-display` and `bundle-layout`. Install it alone, or take the smaller bundles instead; dedupe makes mixing harmless.

Left out: `chart` (only in `bundle-data-and-visual`), `drawer` (only in `bundle-overlays`), `command`/`context-menu`/`menubar` (niche), `resizable`/`aspect-ratio`/`native-select`/`code-block`/`kbd` (noted), `carousel`/`hover-card`/`slider`/`toggle`/`toggle-group`/`input-otp` (not dashboard surface), and `accordion`/`collapsible`/`scroll-area` (structure, in `bundle-layout`).

Dependency weight, by number of items declaring it: `bits-ui` 15, `@lucide/svelte` 12, `tailwind-variants` 6, `@internationalized/date` 3, `svelte-sonner` 1. No new runtime dependency enters the bundle over the old core set: the calendars need `@internationalized/date`, which `dialog` was already pulling, and `sidebar` needs only the `is-mobile` hook.

### `bundle-forms` — 21 items / 95 files

```
field  label  input  textarea  select  input-otp  input-group
checkbox  radio-group  switch  slider  calendar  range-calendar
button  button-group  toggle  toggle-group
```

Date pickers are here on purpose: `calendar` and `range-calendar` are form controls, not a separate domain. They bring `@internationalized/date` with them, so this is no longer the smallest bundle in dependency terms — it's the tightest in purpose.

Brings `field-primitive`, `separator` and `theme` along through `field`, `select` and `button-group`; `toggle-group` pulls `toggle` (both direct here) and `input-group` pulls `input`/`textarea`/`button`.

`native-select` is deliberately absent — the styled `select` covers the same ground and is the one that gets themed.

### `bundle-overlays` — 15 items / 72 files

```
dialog  drawer  alert-dialog  sheet  popover  tooltip
```

Also installs `dialog-primitive`, `drawer-primitive`, `alert-dialog-primitive`, `tooltip-primitive`, `kbd`, `button`, `spinner` and `theme`. The only bundle pulling `vaul-svelte` (a `@next` release), for the drawer.

`command` was removed from this bundle: the command palette is niche enough to install on its own, and taking it out drops the input stack (`input`, `input-group`, `textarea`) that came with it.

### `bundle-data-and-visual` — 10 items / 36 files

```
table  pagination  chart  empty  skeleton  spinner
```

Also installs `empty-primitive`, `button` and `theme`. **`chart` is the cost here**: it alone brings `layerchart`, and nothing else in the bundle needs it. If you don't chart, install `table`, `pagination` and `empty` individually instead — or take `bundle-content-display`, which covers the empty/loading side without the chart.

### `bundle-content-display` — 15 items / 40 files

```
avatar  empty  skeleton  badge  item  alert  sonner  spinner  progress
```

Also installs `alert-primitive`, `avatar-primitive`, `empty-primitive`, `separator` and `theme`. The presentational layer: who/what something is (`avatar`, `item`, `badge`), whether there is anything to show (`empty`, `skeleton`, `spinner`, `progress`), and how it's announced (`alert`, `sonner`). `sonner` is the only item here that brings a runtime dependency, `svelte-sonner`.

### `bundle-menu` — 5 items / 36 files

```
dropdown-menu  navigation-menu  breadcrumb
```

Also installs `theme`. Surfaces that present choices, minus the niche ones: `context-menu` (right-click), `menubar` (desktop pattern) and `command` (palette) are tagged in the table and install individually.

### `bundle-layout` — 16 items / 64 files

```
sidebar  scroll-area  accordion  collapsible
```

Also installs `accordion-primitive`, `collapsible-primitive`, `scroll-area-primitive`, `tooltip-primitive`, `is-mobile`, `sheet`, `skeleton`, `separator`, `button`, `input` and `theme` — `sidebar` alone accounts for most of that. `resizable` and `aspect-ratio` are tagged niche in the table and left out; dropping `resizable` also drops `paneforge`.

### `bundle-components` — 14 items / 57 files

```
alert  alert-dialog  card  dialog  drawer
```

The composed layer only. Expands to `alert-primitive`, `alert-dialog-primitive`, `card-primitive`, `dialog-primitive`, `drawer-primitive`, `button`, `spinner` and `theme` — so it's the "give me your wrappers, not your primitives" bundle, even though the primitives necessarily come with them.

## Primitives

All 55 `registry:ui` items, alphabetical — every one is a stock shadcn-svelte primitive, twelve of them renamed. `bundles` is computed from the manifest: a `*` marks a direct member of that bundle, an unstarred name means the primitive arrives transitively through another member, and `—` means no bundle installs it (9 of the 55). `installs with` lists the sibling items that arrive alongside it, by their real item ids. `files` is the item's file count; npm deps are what it pulls beyond `svelte`; `note` carries caveats where the primitive is questionable value.

Names are shown without the suffix: the twelve primitives that back a composed component — `accordion`, `alert`, `alert-dialog`, `avatar`, `card`, `collapsible`, `dialog`, `drawer`, `empty`, `field`, `scroll-area`, `tooltip` — are published as `<name>-primitive` and arrive as that component's dependency. Importable directly, but the composed version is the intended API.

| primitive         | group              | bundles                                                         | installs with                                                                                  | files | npm deps                         | note                                                        |
| ----------------- | ------------------ | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----- | -------------------------------- | ----------------------------------------------------------- |
| `accordion`       | Layout & structure | layout                                                          | `icons`                                                                                        | 5     | bits-ui                          | —                                                           |
| `alert`           | Feedback & status  | core, content-display, components                               | `theme`                                                                                        | 5     | tailwind-variants                | —                                                           |
| `alert-dialog`    | Overlays           | core, overlays, components                                      | `button`                                                                                       | 13    | bits-ui                          | —                                                           |
| `aspect-ratio`    | Layout & structure | —                                                               | —                                                                                              | 1     | bits-ui                          | solvable by CSS; niche                                      |
| `avatar`          | Display & content  | core, content-display                                           | —                                                                                              | 7     | bits-ui                          | —                                                           |
| `badge`           | Feedback & status  | core*, content-display*                                         | `theme`                                                                                        | 1     | tailwind-variants                | —                                                           |
| `breadcrumb`      | Navigation         | core*, menu*                                                    | `icons`                                                                                        | 8     | —                                | —                                                           |
| `button`          | Inputs & forms     | core*, forms*, overlays, data-and-visual, layout, components    | `theme`                                                                                        | 1     | tailwind-variants                | —                                                           |
| `button-group`    | Inputs & forms     | forms*                                                          | `separator`                                                                                    | 4     | tailwind-variants                | —                                                           |
| `calendar`        | Inputs & forms     | core*, forms*                                                   | `button`, `icons`                                                                              | 19    | @internationalized/date, bits-ui | —                                                           |
| `card`            | Layout & structure | core, components                                                | —                                                                                              | 8     | —                                | —                                                           |
| `carousel`        | Media              | —                                                               | `button`, `icons`                                                                              | 7     | bits-ui, embla-carousel-svelte   | —                                                           |
| `chart`           | Display & content  | data-and-visual*                                                | —                                                                                              | 5     | layerchart                       | —                                                           |
| `checkbox`        | Inputs & forms     | core*, forms*                                                   | `icons`, `theme`                                                                               | 1     | bits-ui                          | —                                                           |
| `code-block`      | Display & content  | —                                                               | `button`, `icons`, `theme`                                                                     | 9     | tailwind-variants                | rarely used, niche — not bundled                            |
| `collapsible`     | Layout & structure | layout                                                          | —                                                                                              | 4     | bits-ui                          | —                                                           |
| `command`         | Overlays           | —                                                               | `dialog-primitive`, `icons`, `input-group`                                                     | 12    | bits-ui                          | niche — command palette                                     |
| `context-menu`    | Overlays           | —                                                               | `icons`, `theme`                                                                               | 17    | bits-ui                          | niche — right-click only                                    |
| `dialog`          | Overlays           | core, overlays, components                                      | `button`, `icons`                                                                              | 11    | bits-ui                          | —                                                           |
| `drawer`          | Overlays           | overlays, components                                            | —                                                                                              | 12    | vaul-svelte                      | —                                                           |
| `dropdown-menu`   | Overlays           | core*, menu*                                                    | `icons`, `theme`                                                                               | 18    | bits-ui                          | —                                                           |
| `empty`           | Layout & structure | core, data-and-visual, content-display                          | —                                                                                              | 7     | tailwind-variants                | —                                                           |
| `field`           | Inputs & forms     | core, forms                                                     | `label`, `separator`, `theme`                                                                  | 11    | tailwind-variants                | —                                                           |
| `hover-card`      | Overlays           | —                                                               | —                                                                                              | 5     | bits-ui                          | —                                                           |
| `input`           | Inputs & forms     | core*, forms*, layout                                           | `theme`                                                                                        | 1     | —                                | —                                                           |
| `input-group`     | Inputs & forms     | forms*                                                          | `button`, `input`, `textarea`, `theme`                                                         | 7     | tailwind-variants                | —                                                           |
| `input-otp`       | Inputs & forms     | forms*                                                          | `icons`, `theme`                                                                               | 5     | bits-ui                          | —                                                           |
| `item`            | Layout & structure | core*, content-display*                                         | `separator`                                                                                    | 11    | tailwind-variants                | —                                                           |
| `kbd`             | Display & content  | core, overlays                                                  | —                                                                                              | 3     | —                                | rarely used; parked in others, still pulled in by `tooltip` |
| `label`           | Inputs & forms     | core*, forms*                                                   | —                                                                                              | 1     | bits-ui                          | —                                                           |
| `menubar`         | Overlays           | —                                                               | `icons`, `theme`                                                                               | 18    | bits-ui                          | niche — desktop pattern                                     |
| `native-select`   | Inputs & forms     | —                                                               | `icons`, `theme`                                                                               | 4     | —                                | depends on browser                                          |
| `navigation-menu` | Navigation         | menu*                                                           | `icons`                                                                                        | 9     | bits-ui, tailwind-variants       | —                                                           |
| `pagination`      | Navigation         | core*, data-and-visual*                                         | `button`, `icons`                                                                              | 10    | bits-ui                          | —                                                           |
| `popover`         | Overlays           | core*, overlays*                                                | —                                                                                              | 9     | bits-ui                          | —                                                           |
| `progress`        | Feedback & status  | core*, content-display*                                         | —                                                                                              | 1     | bits-ui                          | —                                                           |
| `radio-group`     | Inputs & forms     | core*, forms*                                                   | `icons`, `theme`                                                                               | 3     | bits-ui                          | —                                                           |
| `range-calendar`  | Inputs & forms     | core*, forms*                                                   | `button`, `icons`                                                                              | 19    | @internationalized/date, bits-ui | —                                                           |
| `resizable`       | Layout & structure | —                                                               | —                                                                                              | 3     | paneforge                        | niche — paned workspaces                                    |
| `scroll-area`     | Layout & structure | layout                                                          | —                                                                                              | 3     | bits-ui                          | —                                                           |
| `select`          | Inputs & forms     | core*, forms*                                                   | `icons`, `separator`, `theme`                                                                  | 13    | bits-ui                          | —                                                           |
| `separator`       | Layout & structure | core*, forms, content-display, layout                           | —                                                                                              | 1     | bits-ui                          | —                                                           |
| `sheet`           | Overlays           | core*, overlays*, layout                                        | `button`, `icons`                                                                              | 11    | bits-ui                          | —                                                           |
| `sidebar`         | Layout & structure | core*, layout*                                                  | `button`, `icons`, `input`, `is-mobile`, `separator`, `sheet`, `skeleton`, `tooltip-primitive` | 26    | bits-ui, tailwind-variants       | —                                                           |
| `skeleton`        | Feedback & status  | core*, data-and-visual*, content-display*, layout               | —                                                                                              | 1     | —                                | —                                                           |
| `slider`          | Inputs & forms     | forms*                                                          | —                                                                                              | 1     | bits-ui                          | —                                                           |
| `sonner`          | Feedback & status  | core*, content-display*                                         | `icons`, `theme`                                                                               | 1     | svelte-sonner                    | —                                                           |
| `spinner`         | Feedback & status  | core*, data-and-visual*, content-display*, overlays, components | `icons`                                                                                        | 1     | —                                | —                                                           |
| `switch`          | Inputs & forms     | core*, forms*                                                   | `theme`                                                                                        | 1     | bits-ui                          | —                                                           |
| `table`           | Display & content  | core*, data-and-visual*                                         | —                                                                                              | 9     | —                                | —                                                           |
| `tabs`            | Navigation         | core*                                                           | —                                                                                              | 5     | bits-ui, tailwind-variants       | —                                                           |
| `textarea`        | Inputs & forms     | core*, forms*                                                   | `theme`                                                                                        | 1     | —                                | —                                                           |
| `toggle`          | Inputs & forms     | forms*                                                          | `theme`                                                                                        | 1     | bits-ui, tailwind-variants       | —                                                           |
| `toggle-group`    | Inputs & forms     | forms*                                                          | `toggle`                                                                                       | 3     | bits-ui, tailwind-variants       | —                                                           |
| `tooltip`         | Overlays           | core, overlays, layout                                          | —                                                                                              | 6     | bits-ui                          | —                                                           |

Reading the table: `sidebar` is the largest item at 26 files; `chart`, `resizable`, `carousel`, `drawer` and `sonner` are the only ones bringing a runtime dependency beyond `bits-ui` / `tailwind-variants` / icons. `skeleton` and `spinner` are direct members of three bundles (`core`, `data-and-visual`, `content-display`) — the most-shared primitives; the form controls are direct in `core` + `forms`. The `theme` item isn't listed — it's a `registry:style`, not a primitive, and all eight bundles pull it (direct only in `core`).

## Layout

```
registry.json                  the manifest — hand-maintained, one item per entry
src/lib/registry/ui/           primitives   → $UI$      (single file stays flat: ui/button.svelte)
src/lib/registry/ui/others/    workspace-only parking for niche primitives — stripped by
                               scripts/normalize-import.mjs, consumer paths unaffected
src/lib/registry/components/   composed     → $COMPONENTS$
src/lib/registry/hooks/                     → $HOOKS$
src/lib/registry/lib/                       → $LIB$   (icons.ts is the single icon import surface)
src/lib/preview/               local-only preview harness, never shipped
src/routes/preview/            /preview (primitives), /preview/component (composed)
src/routes/inventory/          /inventory — table generated from registry.json
static/r/styles/luma/          build output (committed) — nova/ is the same build, second path
```

`ui/` has one rule: **the path under it is the consumer path**. `ui/others/` is the single exception — a workspace-only folder for rarely used primitives (the unbundled niche set plus `kbd`, which only arrives through `tooltip`), so the source tree stays readable without changing what anyone installs. Moving something in or out of it is a pure file move: item targets are pinned explicitly, and `normalize-import` removes the segment from the built JSON.

## Conventions

- **Imports across an item boundary are aliased** (`$lib/registry/ui/button.svelte`); siblings inside one item are relative (`./dialog-overlay.svelte`). Only the aliased roots get rewritten into `$UI$`/`$UTILS$`/… — a relative cross-item import would ship broken.
- **One file ⇒ flat target.** `ui/button.svelte` installs as `ui/button.svelte`. Two or more files ⇒ the builder keeps a folder (`dialog/dialog-content.svelte`) and a barrel.
- **Workspace-only folders** live under `ui/` (`ui/others/`) and are stripped at build time by `scripts/normalize-import.mjs`. Its `WORKSPACE_ONLY` set holds folder names, not paths — nested parking needs each level listed (`others/experimental` → `{ "others", "experimental" }`), because a name only matches directly after a placeholder, never mid-path.
- **A composed component takes the plain name; its primitive becomes `<name>-primitive`** (`alert` + `alert-primitive`) with targets pinned to the original folder, so `$UI$/alert/alert.svelte` keeps resolving.
- **Icons come from `lib/icons.ts`.** Components import them as `$LIB$/icons.js`, so switching icon libraries is a one-file edit instead of 57. Any item that renders an icon declares `local:icons`.
- **`local:` for every intra-registry dependency.** Bare names would resolve against whatever registry the consumer has configured.
- **Status colours come from the `theme` item.** `-error`, `-success`, `-info`, `-warning` utilities only exist once it's installed, so any item using them declares `local:theme`.
- `destructive` is renamed to **`error`** throughout. The base theme's `--destructive` is untouched.

## Development

```bash
pnpm dev                  # preview routes need this
pnpm check                # svelte-check
pnpm build:registry       # regenerates styles/luma and styles/nova
pnpm build:site           # static site (adapter-static) into build/
```

- `/preview` — every primitive, with demos for those that have one. `/preview/<name>` for a single one.
- `/preview/component` — the composed layer.
- `src/lib/preview/index.ts` holds the demo map; add a file under `demos/` or `components/`, register it there.

## Publishing

The registry JSON is served straight from `static/` — raw GitHub works with no deploy. The preview pages need a build, and that's `build:site`:

- `@sveltejs/adapter-static` with `fallback: "404.html"` (replaces `adapter-auto`, which cannot target Pages)
- `export const prerender = true` in `src/routes/+layout.ts`
- `entries` exported by each `preview/**/[name]/+page.ts`, so all 60 detail pages are prerendered
- no `paths.base`: SvelteKit 3 emits relative asset/link URLs, so the output works from a project path (`/<repo>/`) or a domain root

`.github/workflows/pages.yml` rebuilds the registry, builds the site and deploys `build/` on every push to `main`. Enable it once under Settings → Pages → Source: **GitHub Actions**. Pages will then serve:

```
https://<you>.github.io/<repo>/preview
https://<you>.github.io/<repo>/r/styles/luma/index.json
```

The registry URL is unaffected by the preview site — `raw.githubusercontent.com` keeps working, and the Pages copy is an alternative base (`https://<you>.github.io/<repo>/r`).

## Adding things

**A primitive** — copy the source into `src/lib/registry/ui/<name>/` (or `<name>.svelte` if single-file), then add an item:

```json
{
    "name": "<name>",
    "type": "registry:ui",
    "registryDependencies": [],
    "files": [{ "path": "src/lib/registry/ui/<name>/<file>", "type": "registry:file" }]
}
```

**A composed component** — file in `src/lib/registry/components/<name>.svelte`, item `type: "registry:component"`, deps `local:<name>-primitive` plus whatever it composes. Add a preview demo and register it in `componentDemos` + `allComponents`.

**A bundle** — `type: "registry:style"`, `files: []`, `registryDependencies: ["local:a", "local:b"]`.

Either way: `pnpm build:registry`, then install it into a scratch project before trusting it.

## Known limitations

- **`$lib` is re-added by hand.** SvelteKit 3 removed it in favour of `#lib`; `vite.config.ts` restores the alias and `tsconfig.json` mirrors it in `paths`. Removing either breaks the CLI's alias validation or the app.
- **The build never prunes.** Renaming an item leaves the old JSON behind in the output directory — delete it or rebuild into a clean dir.
- **One style only.** The output is built twice — `styles/luma` and `styles/nova` — because a missing or unknown `style` value is normalised to `nova` by the CLI before it builds the URL. Both paths serve identical luma-based content; any other style value (`vega`, `maia`, …) 404s.
- **No name-based installs**, per the `local:` note above.
- `registry.json` still carries placeholder `name`/`homepage` values.

## Credits

Primitive source is vendored from [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) (MIT), restyled and re-tokenised for this registry.
