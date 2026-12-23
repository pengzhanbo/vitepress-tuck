# API Reference

<NpmBadge name="vitepress-tuck" />

## vitepress-tuck

### defineConfig

`defineConfig` is the core function of `vitepress-tuck`, used as a replacement for VitePress's `defineConfig`.

```ts
import { defineConfig } from 'vitepress-tuck'

function defineConfig<ThemeConfig = DefaultTheme.Config>(
  config: UserConfig<NoInfer<ThemeConfig>> & TuckConfig,
): UserConfig<NoInfer<ThemeConfig>>
```

#### Parameters

| Parameter | Type                      | Description                                  |
| --------- | ------------------------- | -------------------------------------------- |
| `config`  | `UserConfig & TuckConfig` | VitePress original config + `plugins` option |

`TuckConfig` definition:

```ts
interface TuckConfig {
  /**
   * vitepress plugin list
   */
  plugins?: VitepressPlugin[]

  /**
   * Options for the unplugin-vue-components plugin.
   * Set to `false` to disable automatic component injection.
   *
   * @see - https://github.com/unplugin/unplugin-vue-components
   */
  components?: ComponentsOptions | false
}
```

#### Return Value

Returns the merged and complete VitePress `UserConfig` object without mutating the input plugin or config objects.

#### How It Works

1. Validates plugin names (non-empty and unique) and stably sorts plugins by `enforce` (`pre` → normal → `post`).
2. Iterates through the `plugins` array, collecting `client` descriptors, `componentResolver` entries, lifecycle hooks, and configuration fragments. Plugin objects and user config objects are never mutated.
3. Merges each plugin's `markdown`, `vite`, `vue`, and optional `config` contributions in plugin order, then merges the user's top-level configuration last (user config wins for overlapping scalar fields).
4. Collects defined hooks (`buildEnd`, `transformHead`, `transformHtml`, `transformPageData`, `postRender`) and merges them according to their strategies:
   - `markdown.config` / `markdown.preConfig`: chained sequentially by VitePress's `mergeConfig` in plugin order, with user config last
   - `buildEnd`: plugin hooks run concurrently, then the user hook runs last
   - `transformHead`: plugin hooks run concurrently with results concatenated in plugin order, then the user hook runs last
   - `transformHtml`, `transformPageData`, `postRender`: sequential and chained in plugin order, with the user hook last
   - Hooks are only wrapped when at least one plugin provides that hook.
5. Injects the `client` configuration from plugins into the built-in `virtual:enhance-app` virtual module. `client.entry` defaults to `${name}/client`.
6. Collects `componentResolver` declarations into the built-in `unplugin-vue-components` resolver list when needed.
7. Runs plugin `configResolved` hooks (when any) through the built-in lifecycle Vite plugin.

---

### definePlugin

Used to define VitePress plugins. Besides type inference, it automatically attaches the argument passed to the
factory function to the returned plugin's `options` field so other plugins can read it via `getPluginOptions`. If
the factory explicitly returns an `options` field, the explicit value is preserved.

```ts
import { definePlugin } from 'vitepress-tuck'

function definePlugin<T>(
  plugin: (option?: T) => VitepressPlugin<T>,
): (option?: T) => VitepressPlugin<T>
```

#### Parameters

| Parameter | Type                                 | Description                                                                 |
| --------- | ------------------------------------ | --------------------------------------------------------------------------- |
| `plugin`  | `(option?: T) => VitepressPlugin<T>` | Plugin factory function, receives optional options, returns a plugin object |

---

### VitepressPlugin

Type definition for plugin objects:

```ts
type ClientImport = string | { from: string; name?: string }

interface VitepressPlugin<Options = unknown> extends Pick<
  UserConfig,
  'markdown' | 'vite' | 'vue' | 'buildEnd' | 'transformHead' | 'transformHtml' | 'transformPageData' | 'postRender'
> {
  /**
   * Plugin name (required, non-empty and unique)
   */
  name: string

  /**
   * Options passed to the plugin factory, shared with other plugins.
   * Usually attached automatically by definePlugin; an explicit value takes precedence.
   * Shared by reference and should be treated as read-only.
   */
  options?: Options

  /**
   * Plugin processing order: 'pre' | 'post' (default: normal)
   */
  enforce?: 'pre' | 'post'

  /**
   * Client configuration, automatically injected into virtual:enhance-app
   */
  client?: {
    /**
     * Client entry module specifier. Defaults to `${name}/client`.
     */
    entry?: string

    /**
     * Custom imports. Raw strings are supported for compatibility;
     * object entries are generated safely.
     */
    imports?: ClientImport[]

    /**
     * Side-effect style imports (shorthand for `{ from }` entries in `imports`).
     */
    styles?: string[]

    /**
     * Client-side enhance function name.
     * - Not set: no enhanceApp function is injected
     * - true: default function name is `enhanceApp`
     * - string: the specified function name
     */
    enhance?: string | boolean
  }

  /**
   * Component resolvers for unplugin-vue-components auto-import.
   * String entries resolve from the plugin client entry.
   */
  componentResolver?: ComponentResolver | string[] | (string | ComponentResolver)[]

  /**
   * Additional VitePress config contributed by the plugin.
   * Merged before user config; special fields handled by vitepress-tuck are excluded.
   */
  config?: Partial<Omit<
    UserConfig,
    'markdown' | 'vite' | 'vue' | 'buildEnd' | 'transformHead' | 'transformHtml' | 'transformPageData' | 'postRender' | 'extends'
  >>

  /**
   * Called once after Vite resolves the final config.
   */
  configResolved?: (config: ViteResolvedConfig) => Awaitable<void>
}
```

#### Supported VitePress Configuration Options

| Property            | Type                              | Description                                                                                          |
| ------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `markdown`          | `UserConfig['markdown']`          | Markdown-related configuration, commonly used with `markdown.config` to register markdown-it plugins |
| `vite`              | `UserConfig['vite']`              | Vite configuration, for registering Vite plugins and optimization options                            |
| `vue`               | `UserConfig['vue']`               | Vue application-level configuration                                                                  |
| `config`            | `Partial<UserConfig>`             | Additional VitePress config contributed by the plugin, merged before user config                     |
| `buildEnd`          | `UserConfig['buildEnd']`          | Build completion hook (plugins concurrent, user hook last)                                           |
| `transformHead`     | `UserConfig['transformHead']`     | HTML head transform hook (plugins concurrent + merged in order, user hook last)                      |
| `transformHtml`     | `UserConfig['transformHtml']`     | HTML content transform hook (sequential, chained, user hook last)                                    |
| `transformPageData` | `UserConfig['transformPageData']` | Page data transform hook (sequential, chained, user hook last)                                       |
| `postRender`        | `UserConfig['postRender']`        | Post-render hook (sequential, chained, user hook last)                                               |
| `configResolved`    | `(config: ViteResolvedConfig) => Awaitable<void>` | Lifecycle hook after Vite resolves the final config                                |
| `options`           | `Options`                         | Plugin options shared with other plugins, attached automatically by `definePlugin`                     |

---

### getPluginOptions

Reads options shared by another plugin. Only available inside hooks or after `defineConfig`; returns `undefined`
when the plugin is not registered or has no options.

```ts
import { getPluginOptions } from 'vitepress-tuck'

function getPluginOptions<K extends keyof PluginOptionsRegistry>(
  name: K,
): PluginOptionsRegistry[K] | undefined
function getPluginOptions<T = unknown>(name: string): T | undefined
```

#### Parameters

| Parameter | Type     | Description                                                           |
| --------- | -------- | --------------------------------------------------------------------- |
| `name`    | `string` | Target plugin name, or a plugin name key registered via declaration merging |

#### Declaration Merging

Plugin packages can augment `PluginOptionsRegistry` so callers do not need to pass a generic argument:

```ts
declare module 'vitepress-tuck' {
  interface PluginOptionsRegistry {
    'vitepress-plugin-my-plugin': MyPluginOptions
  }
}

const options = getPluginOptions('vitepress-plugin-my-plugin')
```

---

### hasPlugin

Checks whether a plugin with the given name is registered. Useful to distinguish "plugin absent" from "plugin
present without options".

```ts
import { hasPlugin } from 'vitepress-tuck'

function hasPlugin(name: string): boolean
```

---

### getPlugins

Returns a read-only list of user plugins registered by the active `defineConfig` call (sorted by `enforce`,
excluding built-in plugins).

```ts
import { getPlugins } from 'vitepress-tuck'

function getPlugins(): readonly PluginInfo[]

interface PluginInfo<Options = unknown> {
  readonly name: string
  readonly enforce?: 'pre' | 'post'
  readonly options: Options | undefined
}
```

---

### virtual:enhance-app

`virtual:enhance-app` is a virtual module provided by `vitepress-tuck`.
It automatically collects all plugins' `client` configurations and generates the corresponding code.

Import it in the theme entry and await or return it:

```ts [.vitepress/theme/index.ts]
import enhanceApp from 'virtual:enhance-app'
import DefaultTheme from 'vitepress/theme'

export default {
  extends: DefaultTheme,
  async enhanceApp(ctx) {
    await enhanceApp(ctx)
  },
}
```

The generated module is async, runs plugin enhancements sequentially in plugin order.
The theme's `enhanceApp` must await or return it so all plugins finish before the app mounts.

TypeScript support requires adding the type reference:

```json [tsconfig.json]
{
  "compilerOptions": {
    "types": ["vitepress-tuck/client-types"]
  }
}
```

---

### Built-in Plugin: auto-components

`vitepress-tuck` integrates [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) as
a built-in plugin, providing automatic on-demand component importing.

#### Default Behavior

- Injected only when `components` options are provided or at least one plugin declares `componentResolver`
- Does not scan user directories by default (`dirs: []`); plugin `componentResolver` declarations are merged with user options
- Generates type declarations at `node_modules/.vite/components.d.ts` (configurable via `components.dts`)
- Set `components: false` to disable automatic component injection entirely

#### Custom Configuration

Customize `unplugin-vue-components` behavior via the `components` option in `defineConfig`:

```ts
import { defineConfig } from 'vitepress-tuck'

export default defineConfig({
  components: {
    // Custom scan directories
    dirs: ['src/components'],
    // Use directory as namespace
    directoryAsNamespace: true,
    // dts: false, // Disable type declarations
    // Other unplugin-vue-components options...
  },
  plugins: [],
})
```

::: tip
Plugin `componentResolver` declarations are merged with the user's `components` configuration.
Plugin developers only need to declare `componentResolver` in their plugin,
and users can use the corresponding components directly in Markdown or Vue files without manual imports.
:::
