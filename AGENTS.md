# Repository Guidelines

## Project Overview

`vitepress-tuck` is a pnpm monorepo providing a plugin framework and plugin ecosystem for VitePress. All published packages are ESM and versioned in lockstep: **26 packages total** — core `vitepress-tuck`, `vitepress-plugin-toolkit`, and 24 `vitepress-plugin-*` packages.

- **Core** (`packages/vitepress-tuck`): enhanced `defineConfig` with a `plugins` field; merges markdown/Vite/VitePress hooks and config; injects client code through virtual modules; exposes a plugin context registry.
- **Toolkit** (`packages/plugin-toolkit`, npm `vitepress-plugin-toolkit`): shared markdown-it, Vite, VitePress, and Vue client utilities.
- **Plugins** (`packages/plugin-*`): markdown-it containers/embeds, Vue components, and Vite integrations (full list under Key Directories).
- **Docs** (`docs/`): bilingual VitePress site that dogfoods every plugin. `docs/en/` and `docs/zh/` must stay in parity.

Notable shapes: `plugin-plot` renders spoiler/hidden text (`!!text!!`) despite the name; `plugin-watermark` is theme-level `setupWatermark()`, not a `VitepressPlugin`; `plugin-code-tree` depends on `plugin-file-tree`; `plugin-stackblitz` uses `zod` and exports `./schema.json`. Bump root and package versions together only.

## Architecture & Data Flow

### Plugin contract

Every plugin is a factory returning a `VitepressPlugin` (`packages/vitepress-tuck/src/types.ts`):

| Field | Contract |
| --- | --- |
| `name` | Required, non-empty, unique; also the default client module specifier (`${name}/client`) |
| `options` | Factory options attached by `definePlugin`; shared read-only with other plugins via `getPluginOptions` |
| `enforce` | `'pre'` or `'post'` ordering; stable sort preserves input order within a group |
| `markdown`, `vite`, `vue` | VitePress config fragments merged into the final config |
| `buildEnd`, `transformHead`, `transformHtml`, `transformPageData`, `postRender` | VitePress hooks wrapped with plugin hooks (see below) |
| `client` | `{ entry?, imports?, styles?, enhance? }` consumed by `virtual:enhance-app`. `enhance: true` calls named export `enhanceApp`; a string names the export; unset/`false` injects nothing. `styles` is shorthand for side-effect imports. Structured imports generate safe `import` lines; raw strings are emitted verbatim |
| `componentResolver` | String component names and/or `unplugin-vue-components` resolvers; strings resolve from `client.entry` (default `${name}/client`) |
| `config` | Extra `UserConfig` merged before user config. Restricted keys (`markdown`, `vite`, `vue`, hooks, `components`, `plugins`, `extends`) are stripped at runtime |
| `configResolved` | `(viteResolvedConfig) => Awaitable<void>`; receives Vite's resolved config (not VitePress `SiteConfig`), run sequentially |

`TuckConfig` adds `plugins?: VitepressPlugin[]` and `components?: ComponentsOptions | false` (passed to `unplugin-vue-components`; `false` disables auto-components and all plugin resolvers).

```ts
// packages/plugin-mark/src/node/plugin.ts — minimal reference plugin
export const mark = definePlugin((options?: MarkOptions) => ({
  name: 'vitepress-plugin-mark',
  markdown: { config: (md) => md.use(markdownPlugin, options) },
  ...
}))
```

`definePlugin` attaches the factory argument as `options` when the returned object does not declare it, without mutating the returned plugin.

### `defineConfig` flow

`packages/vitepress-tuck/src/define-config.ts`:

1. Stably sorts user plugins by `enforce` (`pre` → normal → `post`) and validates non-empty, unique names.
2. Creates an AsyncLocalStorage plugin registry of **user plugins only**; adds `getPlugins`, `hasPlugin`, `getPluginOptions` to returned config and also supports `getPlugins()` globally after `defineConfig`.
3. Processes each plugin without mutating inputs: collects client entries/imports/styles/enhances, component resolvers, and lifecycle hooks; wraps `markdown.config`/`markdown.preConfig`; merges `markdown`, `vite`, `vue`, and stripped `plugin.config` via VitePress `mergeConfig` in sorted plugin order.
4. Appends built-in plugins conditional on collected data (`src/builtin-plugins/`):
   - **`virtual:enhance-app`** — always included.
   - **`auto-components`** — included when `components` is not `false` and either user `components` options are set or any plugin declares `componentResolver`. Uses `unplugin-vue-components`, defaults `dirs: []`, dts `node_modules/.vite/components.d.ts`.
   - **`vitepress-tuck:lifecycle`** — included when at least one plugin declares `configResolved`.
5. Merges the user's top-level `UserConfig` last (user scalars win) and wraps user hooks so they run after plugin hooks.
6. Deduplicates top-level `vite.plugins` by object identity only (distinct objects with the same `name` remain), merges hooks, and returns a plain VitePress `UserConfig` without `plugins`/`components`.

Input plugins and config are never mutated. User plugin names may not collide with built-in names currently included.

### Hook merge semantics

`packages/vitepress-tuck/src/hooks.ts`; a hook is wrapped only if at least one plugin implements it.

| Hook | Semantics |
| --- | --- |
| `buildEnd` | Plugin hooks run concurrently (`Promise.all`), then the user hook |
| `transformHead` | Plugin hooks run concurrently; truthy head arrays concatenate in plugin order; user hook runs last with original args and its result is appended |
| `transformHtml` | Sequential in plugin order; each receives the previous code; user last |
| `transformPageData` | Sequential; each result shallow-merges into `pageData` before the next; user last |
| `postRender` | Sequential; each receives the previous context (fallback when undefined); user last |
| `markdown.config` / `preConfig` | Chained by `mergeConfig` in plugin order, user last |
| `configResolved` | Plugin-only Vite lifecycle builtin: sequential sorted order; failures throw `[vitepress-tuck] configResolved failed for plugin "<name>"` with `cause` |

### Client injection and virtual modules

- `virtual:enhance-app` (`builtin-plugins/virtual-enhance-app.ts`) generates an async default export importing each plugin's client entry/styles and awaiting each enhance function in plugin order. **The theme must consume it**: `import enhanceApp from 'virtual:enhance-app'` and `await enhanceApp(ctx)` (or return it). See `docs/.vitepress/theme/index.ts` and `packages/vitepress-tuck/client-types.d.ts`.
- Enhance errors are **not** wrapped; only `configResolved` errors are wrapped.
- Markdown rules emit `<VPComponent ... />` tags; `componentResolver` lets `unplugin-vue-components` auto-import them from the plugin client entry. Plugins needing side-effect setup use `client.enhance` (e.g. `plugin-code-collapse` uses `enhance: 'enhanceAppWithCollapsedLines'`).
- Virtual module convention: public id `virtual:<name>` resolves to `\0virtual:<name>`; `load` returns generated JS/content. Client ambient types go in `src/client/env.d.ts` (or `client-types.d.ts` for core). Existing modules: `virtual:vitepress-mermaid`, `virtual:vitepress-plantuml`, `virtual:vitepress-field`, `virtual:tuck-icons.css`, `virtual:file-tree.css`.
- Styling paths: default `inlineStyle: true` adds `import "../style.css"` to the browser client bundle; `client.styles`/`client.imports` inject imports via `virtual:enhance-app`; toolkit CSS is explicit via `vitepress-plugin-toolkit/styles/*` (toolkit uses `inlineStyle: false`).
- SSR: plugins whose client entry imports `vitepress-plugin-toolkit/client` must list their own package in `vite.ssr.noExternal`; core no longer hardcodes toolkit. Use dynamic imports with `/* webpackChunkName: "..." */` and `inBrowser` guards for heavy browser dependencies.

### Markdown data flow and toolkit

- Markdown rules use `createContainerPlugin` (`::: name`), `createContainerSyntaxPlugin` (raw-content containers), and `createEmbedRuleBlock` (`@[type info](source)`) from `packages/plugin-toolkit/src/node/markdown/`. Inline rules use `@mdit/plugin-inline-rule` or `md.inline.ruler`.
- Markdown-to-component attribute bridge: `resolveAttrs` camelCases keys and parses booleans/quotes; `stringifyAttrs` kebab-cases keys, returns a leading space, emits bare booleans, and `:prop` bindings for dynamic values.
- `packages/plugin-toolkit/src/node/` also provides `getVitepressConfig()` (reads `globalThis.VITEPRESS_CONFIG`, throws `VITEPRESS_CONFIG is not initialized`), `createLocales`, `getLocaleWithPath`, `resolveRouteLink`, `cleanMarkdownEnv`, `createMatcher`, and `iconPlugin` (emits `virtual:tuck-icons.css`; module-level icon accumulation).
- Toolkit client (`packages/plugin-toolkit/src/client/`): `VPCopyButton`, `VPLoading`, `VPTabSwitch`, `FadeInExpandTransition`, composables `useSize` / `useZoomAndDrag`, environment detection, and shared URL/size helpers.
- Shared utilities come from `@pengzhanbo/utils`; colored logging uses `ansis`/`createLogger`. Plugins prefer graceful fallbacks (e.g. PlantUML fallback assets, warning on missing optional codecs/icon packages) over throwing.

## Key Directories

| Path | Purpose |
| --- | --- |
| `packages/vitepress-tuck/` | Core. Entry is `src/index.ts` (no `src/node/`); exports `defineConfig`, `definePlugin`, core types, plugin context, and `client-types.d.ts` |
| `packages/plugin-toolkit/` | Shared node helpers and client components/composables/styles (`vitepress-plugin-toolkit`) |
| `packages/plugin-*/` | 24 publishable plugins; typical `src/node/` (factory, markdown rules, Vite integration, types), `src/client/` (`VP*.vue`, `style.css`, `index.ts`, optional `env.d.ts`), and `__test__/` |
| `docs/` | Bilingual VitePress site: `en/`, `zh/`, `.vitepress/config.ts`, locale configs `config.ts` + `zh/config.ts`, `.vitepress/plugins/index.ts`, `.vitepress/theme/`, `snippets/`, `public/` |
| `scripts/` | `tsdown.ts` (shared build factory), `strip-comments.ts`, `mirror-sync.mjs` |
| `packages/*/__test__/` | Vitest specs plus per-package `fixtures/` |
| `.github/workflows/` | `test.yaml`, `lint.yaml`, `release.yaml`, `docs-deploy.yaml` |

Packages: `vitepress-tuck`; `plugin-toolkit`; plugins `abbr`, `annotation`, `caniuse`, `code-collapse`, `code-tree`, `codepen`, `collapse`, `field`, `file-tree`, `icons`, `jsfiddle`, `mark`, `mermaid-tuck`, `npm-to`, `obsidian`, `pdf`, `plantuml`, `plot`, `qrcode`, `repo-card`, `stackblitz`, `steps`, `video`, `watermark`.

Package-shape exceptions: `vitepress-tuck`, `plugin-npm-to`, and `plugin-obsidian` build `src/index.ts` (`mode: 'only-node'`); `plugin-icons` and `plugin-steps` use `mode: 'only-node-deep'` with CSS-only/no client entry; `plugin-watermark` has a custom browser-only `tsdown.config.ts`.

## Development Commands

| Task | Command |
| --- | --- |
| Install | `pnpm install` |
| Build all packages | `pnpm build` (alias `pnpm build:package` = `pnpm -r --stream build`) |
| Build one package | `pnpm -F vitepress-plugin-qrcode build` |
| Watch one package | `pnpm -F vitepress-plugin-qrcode dev` (`tsdown -w`; `vitepress-tuck` has no `dev` script) |
| Full test run | `pnpm test` (forces `TZ=Etc/UTC`; single run in CI, watch locally; no `--run`) |
| One test file | `pnpm exec vitest --run packages/plugin-qrcode/__test__/qrcode.spec.ts` (add `--coverage.enabled=false` for speed) |
| Lint | `pnpm lint` (`eslint .` + `stylelint '**/*.{css,vue}'`) |
| Auto-fix formatting | `pnpm lint:fix` |
| Docs dev / build / preview | `pnpm docs:dev` / `pnpm docs:build` / `pnpm docs:preview` (build packages first) |
| Release check | `pnpm release:check` (lint + build only; does not run tests) |
| Release bump / publish / mirror sync | `pnpm release:version` / `pnpm release:publish` / `pnpm release:sync` |
| Full release | `pnpm release` (`release:check` then `release:version`) |

- No root `dev` or `typecheck` script; no package defines `test` or `lint`. Tests run from the root.
- Package `exports` point at `dist/`. Tests import a package's source directly but workspace dependencies resolve to `dist/`, so run `pnpm build:package` after changing `vitepress-tuck`, `plugin-toolkit`, or `plugin-file-tree` before running tests. Docs also consume built `dist/` output.
- `pnpm docs:clean` currently fails because `docs/package.json` has no `docs:clean` script.
- `docs:dev`/`docs:build` need packages built; CI sets `NODE_OPTIONS=--max_old_space_size=8192` for package builds and tests.
- Watch mode skips post-build comment stripping.

## Code Conventions & Common Patterns

- **ESM only**: `"type": "module"`. Relative imports in TS use explicit `.js` (`./plugin.js`); type-only imports use `import type`; `verbatimModuleSyntax: true`; strict TS with `noUnusedLocals`. ESLint enforces `typescript.erasableOnly: true` — **no enums, namespaces, or parameter properties**. Prefer `import process from 'node:process'` for Node globals.
- **Bilingual JSDoc**: exported functions/interfaces should have English + 简体中文 descriptions. JSDoc survives in `.d.ts`; runtime `.js` comments are stripped at build.
- **Naming**: package `vitepress-plugin-<name>`, plugin `name` matches package name; components are `src/client/VP<Name>.vue` exporting `VP<Name>` (PascalCase); CSS classes use `.vp-*` with VitePress `--vp-*` variables; composables use `use*`. `index.ts` files typically use `export * from './...js'`.
- **Plugin layout**: `src/node/index.ts` (or root `src/index.ts`) default-exports the plugin and re-exports its factory, markdown plugin, and types; `src/client/index.ts` exports components plus optional `enhanceAppWith<Name>` for native VitePress use. Keep client components free of Node imports.
- **Client wiring** (use either or both):
  - `componentResolver: ['VPFoo']` — auto-import components from the client entry via `unplugin-vue-components`.
  - `client: { styles: [...], imports: [...], enhance: 'enhanceAppWithFoo' }` — injected/awaited through `virtual:enhance-app`.
  - `vite.ssr.noExternal` for any plugin client importing `vitepress-plugin-toolkit/client`.
- **Vite**: use `optimizeDeps.include` for optional browser deps, `ssr.noExternal` for ESM packages, and `enforce: 'post'` for the toolkit icon plugin.
- **Errors**: core throws `[vitepress-tuck]`-prefixed errors for invalid/duplicate names and invalid client descriptors; lifecycle wraps with plugin name and `cause`; `getVitepressConfig()` throws before VitePress initialization. Plugins generally validate options loosely and fall back gracefully; only `plugin-stackblitz` uses `zod` (for `stackblitz.config.*`).
- **State and context**: options are shared by reference and treated as read-only. `getPlugins`/`hasPlugin`/`getPluginOptions` are scoped via `AsyncLocalStorage`; call them inside plugin hooks or after `defineConfig`. Avoid module-level mutable state (the toolkit `iconPlugin` is a known exception).
- **Async patterns**: respect the parallel vs sequential hook contract; client enhance functions are awaited; dynamically import heavy browser-only dependencies; guard browser globals with `inBrowser`. Use `attempt`/`attemptAsync` from `@pengzhanbo/utils` for fallbacks.
- **Formatting**: no Prettier. ESLint/Stylelint autofix is the formatter (`formatOnSave` is off; use fix-all code actions or `pnpm lint:fix`). Style: 2 spaces, LF, UTF-8, final newline, single quotes, no semicolons, trailing commas. Markdown lint config exists but is not wired into scripts/CI.
- **Dependencies**: use catalog references (`catalog:prod` runtime, `catalog:dev` tooling/types, `catalog:peer` optional peers) and `workspace:*` for internal packages. Add new versions to `pnpm-workspace.yaml` catalogs, not raw semver. Existing peer convention: `vitepress: catalog:prod`, `vue: ^3.5.0`. Type packages needed by emitted `.d.ts` (e.g. `@types/markdown-it`) live in `dependencies` as `catalog:dev`.
- **Per-package build config**: `tsdown.config.ts` calls `build(...)` from `../../scripts/tsdown`. Default `normal` emits node + SSR client + browser client; `{ mode: 'only-node' }` entry `src/index.ts` → `dist/index.js`; `{ mode: 'only-node-deep' }` entry `src/node/index.ts` → `dist/node/index.js`. `inlineStyle: false` disables the browser CSS banner; `styleAssets` adds extra virtual imports (e.g. `virtual:tuck-icons.css` for mermaid/plantuml).
- **Adding a plugin / doc page**:
  1. Create `packages/plugin-<name>/` with `package.json` (lockstep version, ESM exports, scripts `dev`/`build`/`tsdown`), `tsdown.config.ts`, `src/node/index.ts`, optional `src/client/`, and `__test__/`.
  2. Add `"vitepress-plugin-<name>": "workspace:*"` to `docs/package.json`; register the plugin in `docs/.vitepress/plugins/index.ts` (or wire theme-only features in `docs/.vitepress/theme/index.ts`, as with watermark).
  3. Add `docs/en/plugins/<name>.md` and `docs/zh/plugins/<name>.md` in parity; update sidebars in `docs/config.ts` (English, served at `/`, base `/plugins/`) and `docs/zh/config.ts` (`/zh/plugins/`).
  4. Docs pages start with `# Title` and `<NpmBadge name="pkg" />`; plugin pages include a `::: npm-to` installation block, `vitepress-tuck` mode and native mode usage, and a readmore link. Update `README.md` / `README.zh-CN.md` entries.
  5. English sources live under `docs/en/` but are published at `/` via `rewrites`; Chinese lives under `docs/zh/` at `/zh/`. Parity is manual — no script or test enforces it.

## Important Files

| File | Why it matters |
| --- | --- |
| `packages/vitepress-tuck/src/define-config.ts` | Core plugin ordering, config merging, builtin registration |
| `packages/vitepress-tuck/src/types.ts` | `VitepressPlugin`, `TuckConfig`, hook and context contracts |
| `packages/vitepress-tuck/src/hooks.ts` | Parallel vs sequential hook merge semantics |
| `packages/vitepress-tuck/src/utils.ts` | Plugin sorting, name validation, client import/resolver normalization |
| `packages/vitepress-tuck/src/define-plugin.ts` | Options sharing via `definePlugin` |
| `packages/vitepress-tuck/src/plugin-context.ts` | AsyncLocalStorage registry (`getPlugins`, `hasPlugin`, `getPluginOptions`) |
| `packages/vitepress-tuck/src/builtin-plugins/virtual-enhance-app.ts` | `virtual:enhance-app` codegen |
| `packages/vitepress-tuck/src/builtin-plugins/auto-components.ts` | `unplugin-vue-components` integration |
| `packages/vitepress-tuck/src/builtin-plugins/plugin-lifecycle.ts` | `configResolved` lifecycle bridge |
| `packages/vitepress-tuck/client-types.d.ts` | Ambient types for `virtual:enhance-app` |
| `packages/plugin-toolkit/src/node/markdown/container.ts` / `embed.ts` | Container and embed rule helpers |
| `packages/plugin-toolkit/src/node/vite-plugins/iconPlugin.ts` | `virtual:tuck-icons.css` icon CSS plugin |
| `packages/plugin-toolkit/src/node/vitepress/get-vitepress-config.ts` / `create-locales.ts` | VitePress global config coupling |
| `packages/plugin-mark/src/node/plugin.ts` | Minimal reference plugin |
| `scripts/tsdown.ts` / `strip-comments.ts` | Shared 3-target build; post-build JS/d.ts cleanup |
| `scripts/mirror-sync.mjs` | npmmirror sync for every `packages/*` manifest |
| `vitest.config.ts` | Include/exclude globs and default-on v8 coverage |
| `eslint.config.mjs` / `stylelint.config.mjs` | Flat-config lint presets and repo overrides |
| `tsconfig.json` / `docs/tsconfig.json` | Single root TS config; docs override adds client types and generated components dts |
| `pnpm-workspace.yaml` | Workspace settings, catalogs, overrides, `allowBuilds` |
| `docs/.vitepress/config.ts`, `docs/config.ts`, `docs/zh/config.ts` | Site config, root/en locale config, zh locale config |
| `docs/.vitepress/plugins/index.ts` | Registers 23 workspace plugins (watermark is wired in theme) |
| `docs/.vitepress/theme/index.ts` | Awaits `virtual:enhance-app`, registers CopyOrDownload button, `setupWatermark` |
| `docs/.vitepress/theme/components/NpmBadge.vue` | Auto-imported docs badge component |
| `.github/workflows/test.yaml`, `lint.yaml`, `release.yaml`, `docs-deploy.yaml` | CI, release, and docs deployment |
| `taze.config.mjs` / `renovate.json` | Dependency update config; taze excludes `typescript` and `markdown-it` |

## Runtime/Tooling Preferences

- **Package manager**: pnpm `12.30.1` pinned via root `packageManager`; lockfile v9. Use `pnpm -F <name>` for package-scoped commands. There is no `engines` field, so Node versions are not enforced by manifests — CI pins Node `26.15.1`. Published Node output targets `node20.19.0`; browser/SSR output targets `baseline-widely-available`.
- **Workspace settings** (all in `pnpm-workspace.yaml`, no `.npmrc`): `catalogMode: prefer`, `shamefullyHoist: true`, `shellEmulator: true` (use `cross-env` for env vars), `strictPeerDependencies: false`, `ignoreWorkspaceRootCheck: true`, `allowBuilds` limited to `esbuild` and `simple-git-hooks`, `trustPolicy: no-downgrade` with exclusions. Adding a dependency with install scripts requires updating `allowBuilds`.
- **Build**: tsdown `^0.23.11` invoked as `tsdown --config-loader unrun`; `unrun` is the required config loader. ESM-only output, `.d.ts` always emitted (Vue dts via `vue-tsc`; CSS support via `@tsdown/css`, both tsdown peers). Post-build `onSuccess` strips JS comments (except comments containing `webpackChunkName:`) and `//#region` markers from `.d.ts`; full JSDoc stays in `.d.ts`. `oxc-minify`, `cpx2`, and `rimraf` are currently unreferenced.
- **TypeScript**: single root `tsconfig.json` (strict, `target: esnext`, `moduleResolution: bundler`, `jsx: preserve`, `verbatimModuleSyntax`, `skipLibCheck`); no per-package tsconfigs. No typecheck script — d.ts is produced during builds. `docs/tsconfig.json` is the only override.
- **Lint/format**: ESLint 10 flat config via `@pengzhanbo/eslint-config-vue` (`pnpm: true`, `typescript.erasableOnly: true`, Vue a11y on with two mouse/keyboard rules disabled; ignores `**/*.md` and `**/__test__/fixtures/**`). Stylelint 18 via `@pengzhanbo/stylelint-config`; `.stylelintignore` covers `node_modules`, `.cache`, `dist`. No Prettier; `.editorconfig` sets 2-space, LF, UTF-8, final newline; VS Code uses manual fix-all actions.
- **Git hooks**: `simple-git-hooks` + `nano-staged` pre-commit runs `eslint --fix` on all files, `stylelint --fix` on `*.{css,vue}`, and `cross-env TZ=Etc/UTC vitest related --run` on JS/TS changes.
- **Release**: lockstep versioning via `bumpp` (`release:version` bumps root + `packages/*`, writes angular changelog, commits `build: publish v%s`, tags `v*`, pushes). Pushing a `v*` tag triggers `release.yaml`, which runs test + lint, builds, publishes all packages (`pnpm release:publish --tag latest`) with provenance, runs `release:sync` (npmmirror), publishes GitHub release notes via `changelogithub`, and deploys docs. `release:check` is only lint + build.
- **Docs deploy**: GitHub Pages `gh-pages`, output `docs/.vitepress/dist`, checkout `fetch-depth: 0` (needed for `lastUpdated`), no `base` path. Docs theme uses `defineConfig` from `vitepress-tuck`, awaits `virtual:enhance-app`, and has `setupWatermark({ enabled: false })` with per-page `watermark: true` opt-in.

## Testing & QA

- **Framework/config**: Vitest `^5.1.2` + `@vitest/coverage-v8`, single root `vitest.config.ts`, node environment, no globals (import `describe`/`expect`/`it`/`vi` from `'vitest'`), no setup files, no snapshots. Specs must live at `packages/*/__test__/*.spec.ts` (`include: ['**/__test__/**/*.spec.[tj]s']`, never `*.test.ts` or co-located in `src/`). 56 spec files across 25 packages; only `plugin-mark` has no `__test__`.
- **Coverage**: enabled by default in config (`coverage.enabled: true`), v8 provider, reporters `text`, `clover`, `json`, **no thresholds**; output in gitignored `coverage/`. Targeted runs also collect coverage unless `--coverage.enabled=false`.
- **Commands**: `pnpm test` (forces `TZ=Etc/UTC`; watch locally, single run in CI; no `--run`); `pnpm exec vitest --run packages/plugin-qrcode/__test__/qrcode.spec.ts` (one file; TZ not forced); `pnpm exec cross-env TZ=Etc/UTC vitest related --run <files>`. Run `pnpm build:package` after changing core/toolkit/file-tree before testing dependent packages.
- **Testing patterns**:
  - markdown-it: `const md = new MarkdownIt(); md.use(plugin, options); expect(md.render('::: x', env)).toContain('<VPXxx')`.
  - VitePress is never run. Fake `globalThis.VITEPRESS_CONFIG` with `{ srcDir, root, ... }` in `beforeAll`/`beforeEach` and delete/restore in `afterAll`/`afterEach` (some specs save the previous value or use `try/finally`).
  - Vite plugin hooks are called directly: `resolveId`/`load` (assert `virtual:x` → `\0virtual:x`, load code), `configResolved`, `configureServer`, `transform.handler`. Lifecycle error assertions expect `[vitepress-tuck] configResolved failed for plugin "<name>"`.
  - Build-only branches depend on module-level `isBuild` (`process.env.NODE_ENV === 'production'`): use `vi.stubEnv('NODE_ENV', 'production')`, `vi.resetModules()`, dynamic `import('../src/...')`, then `vi.unstubAllEnvs()` + `vi.resetModules()` in `finally`/`afterEach`. Same pattern for `VITE_EXTRA_EXTENSIONS`.
  - Silence logger/console spies with `.mockImplementation(() => {})` and restore them; use real timers for ordering assertions. `plugin-watermark` is the only spec mocking modules (`vi.mock` for `vitepress/client` and `watermark-js-plus/es`).
- **Fixtures and filesystem rule (hard constraint)**: scratch files MUST go under `packages/<pkg>/__test__/fixtures/tmp/` (gitignored, cleaned in `afterAll`/`finally`); **never** use `os.tmpdir()`, `/tmp`, or `mkdtemp` outside the project. Static fixtures live in `packages/<pkg>/__test__/fixtures/` and are read with `path.resolve(__dirname, 'fixtures')`. Existing fixture suites: `plugin-code-tree`, `plugin-obsidian`, `plugin-stackblitz`, `plugin-plantuml`. Hidden dotfiles in fixtures are intentional (`plugin-code-tree` `.editorconfig`/`.eslintrc`/`.gitignore`, `plugin-stackblitz` `.gitkeep`/`.gitignore`); do not remove them. ESLint ignores fixtures; Stylelint does not.
- **CI**: `.github/workflows/test.yaml` runs on push/PR to `main` and workflow call: Node `26.15.1`, frozen install, `NODE_OPTIONS=--max_old_space_size=8192 pnpm build:package` then `pnpm test`; uploads coverage to Codecov on `main` only. `lint.yaml` runs `lint:check` + `lint:css`. `release.yaml` gates publishing on test + lint. `docs-deploy.yaml` builds packages and docs on `main`.
