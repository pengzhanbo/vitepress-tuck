# Plugin Development

<NpmBadge name="vitepress-tuck" />

`vitepress-tuck` provides the `definePlugin` function to help developers easily create VitePress plugins.
With `definePlugin`, you can centralize options like `markdown`, `vite`, and `vue` — which would
otherwise require scattered configuration by users — into a single plugin function.

## Basic Structure

A plugin based on `vitepress-tuck` consists of the following parts:

```ts
import { definePlugin } from 'vitepress-tuck'

export default definePlugin((options?: MyPluginOptions) => ({
  name: 'vitepress-plugin-my-plugin',

  // Optional ordering: 'pre' | 'post' (default: normal)
  enforce: 'post',

  // Client configuration: auto-injected into virtual:enhance-app
  client: {
    entry: 'vitepress-plugin-my-plugin/client', // Optional, defaults to `${name}/client`
    styles: ['vitepress-plugin-my-plugin/style.css'],
    imports: [{ from: 'some-package/client', name: 'setup' }],
    enhance: 'enhanceAppWithMyPlugin',
  },

  // Component resolver: declare plugin components for auto on-demand import
  componentResolver: ['MyComponent', 'OtherComponent'],

  // Markdown configuration: register markdown-it plugins
  markdown: {
    config: (md) => {
      md.use(myMarkdownPlugin, options?.markdownOptions)
    },
  },

  // Vite configuration
  vite: {
    plugins: [myVitePlugin(options?.viteOptions)],
  },

  // Additional VitePress config contributed by the plugin (merged before user config)
  config: {
    head: [['meta', { name: 'my-plugin', content: 'enabled' }]],
  },

  // Called after Vite resolves the final config
  configResolved(viteConfig) { /* ... */ },

  // Other VitePress hooks
  buildEnd: (site) => { /* ... */ },
  transformHead: (ctx) => { /* ... */ },
  transformHtml: (code, id, ctx) => { /* ... */ },
  transformPageData: (pageData, ctx) => { /* ... */ },
  postRender: (context) => { /* ... */ },
}))
```

## Core Concepts

### name & enforce

Each plugin must have a non-empty, unique `name` for identification and debugging. Duplicate names throw during
`defineConfig`:

```ts
{
  name: 'vitepress-plugin-my-plugin',
  // Optional: 'pre' runs before normal plugins, 'post' runs after them
  enforce: 'post',
}
```

`enforce` controls processing order, which affects hook order, component resolver order, and
`virtual:enhance-app` call order. The sort is stable, so array order is preserved within the same weight.

### client

The `client` configuration is used to inject code into the client side. `vitepress-tuck` automatically
injects this code into the `virtual:enhance-app` virtual module.

#### client.entry

Module specifier of the client entry. Defaults to `${name}/client`, so the package name and plugin name can be
decoupled:

```ts
{
  client: {
    entry: 'actual-package/custom-client',
    enhance: true,
  },
}
```

#### client.styles

Side-effect style imports, shorthand for `{ from: string }` entries in `client.imports`:

```ts
{
  client: {
    styles: ['vitepress-plugin-my-plugin/style.css'],
  },
}
```

#### client.imports

Custom imports. Object entries are generated safely by the core; raw strings are still supported for backward
compatibility but are deprecated in favor of object entries and `styles`:

```ts
{
  client: {
    imports: [
      { from: 'vitepress-plugin-my-plugin/style.css' },
      { from: 'some-package/client', name: 'setup' },
      // Legacy raw string syntax (still supported):
      // 'import "vitepress-plugin-my-plugin/style.css"',
    ],
  },
}
```

#### client.enhance

Specifies the client-side enhance function name. This function is called inside the VitePress theme's
`enhanceApp(ctx)` via the generated async `virtual:enhance-app` module.

- When set to `true`, the default function name is `enhanceApp`
- When set to a string, that string is the function name

```ts
{
  client: {
    enhance: 'enhanceAppWithMyPlugin',
  },
}
```

Correspondingly, export a function with the same name in the plugin's client entry file:

```ts
// client/index.ts
import type { EnhanceAppContext } from 'vitepress'

export function enhanceAppWithMyPlugin({ app }: EnhanceAppContext) {
  // Register components, directives, etc.
  app.component('MyComponent', MyComponent)
}
```

The generated module awaits each plugin enhancement sequentially. Users
must await or return `enhanceApp(ctx)` in their theme entry so all plugins finish before the app mounts.

### componentResolver

The `componentResolver` declares the Vue components a plugin provides, enabling automatic on-demand import via
the built-in `unplugin-vue-components`. Users can use component names directly in Markdown or Vue files without manual imports.

#### String Array Form

The simplest form is an array of component names — they are resolved from the plugin client entry
(`client.entry` or `<plugin-name>/client` by default):

```ts
{
  name: 'vitepress-plugin-my-plugin',
  componentResolver: ['MyComponent', 'OtherComponent'],
}
```

Correspondingly, export these components in the plugin's client entry:

```ts
// client/index.ts
import MyComponent from './components/MyComponent.vue'
import OtherComponent from './components/OtherComponent.vue'

export { MyComponent, OtherComponent }
```

#### Custom ComponentResolver

For more complex resolution logic, pass a `ComponentResolver` object from `unplugin-vue-components`:

```ts
import type { ComponentResolver } from 'unplugin-vue-components'

const myResolver: ComponentResolver = {
  type: 'component',
  resolve: (name) => {
    if (name.startsWith('My')) {
      return { name, from: 'vitepress-plugin-my-plugin/client' }
    }
  },
}

export default definePlugin(() => ({
  name: 'vitepress-plugin-my-plugin',
  componentResolver: myResolver,
}))
```

::: tip
When a plugin uses both `client.enhance` for component registration and `componentResolver`,
prefer `componentResolver` for on-demand importing to reduce unnecessary component bundling.
:::

### markdown

Configure markdown-it plugins to extend Markdown syntax:

```ts
{
  markdown: {
    config: (md) => {
      // Register custom containers
      md.use(containerPlugin)
      // Register inline rules
      md.inline.ruler.before('emphasis', 'my_rule', myRule)
    },
  }
}
```

`markdown.config` and `markdown.preConfig` are merged sequentially in plugin order, with the user's markdown config
last, preserving markdown-it registration order.

### vite

Configure Vite plugins and optimization options:

```ts
{
  vite: {
    plugins: [myVitePlugin()],
    ssr: {
      noExternal: ['my-plugin-package'],
    },
  }
}
```

If your plugin's client entry imports components from `vitepress-plugin-toolkit/client`, declare your own package in
`ssr.noExternal` (vitepress-tuck no longer hardcodes toolkit for every site):

```ts
{
  vite: {
    ssr: {
      noExternal: ['my-plugin-package'],
    },
  },
}
```

### config contribution

Plugins can contribute additional VitePress config via `config`. Contributions are merged in plugin order before
the user's top-level config, so user config wins for overlapping scalar fields. Fields handled by vitepress-tuck
itself (`markdown`, `vite`, `vue`, hooks, `extends`) are excluded:

```ts
{
  config: {
    head: [['meta', { name: 'my-plugin', content: 'enabled' }]],
    themeConfig: { myPlugin: { enabled: true } },
  },
}
```

### Hooks

`definePlugin` supports VitePress lifecycle hooks. Plugin hooks run in plugin order, and the user's own hook
always runs last:

| Hook                | Description                    | Execution                                                      |
| ------------------- | ------------------------------ | -------------------------------------------------------------- |
| `buildEnd`          | Triggered on build completion  | Plugin hooks concurrent, then user hook                        |
| `transformHead`     | Transforms HTML head           | Plugin hooks concurrent with results merged in order, then user hook |
| `transformHtml`     | Transforms HTML content        | Sequential, chained, then user hook                            |
| `transformPageData` | Transforms page data           | Sequential, chained, then user hook                            |
| `postRender`        | Triggered after page rendering | Sequential, chained, then user hook                            |

Hooks are only wrapped when at least one plugin provides that hook.

### configResolved

`configResolved` runs once after Vite resolves the final config. Hooks run sequentially in plugin order and errors
are wrapped with the plugin name:

```ts
{
  configResolved(viteConfig) {
    // viteConfig is the resolved Vite config (not VitePress's resolved site config)
  },
}
```

### Sharing options between plugins

`definePlugin` automatically attaches the argument passed to the factory function to the plugin object as `options`,
so other plugins can read it via `getPluginOptions`. All plugin factories run before `defineConfig` is called, so
reading is independent of plugin array order and `enforce`:

```ts
import { definePlugin, getPluginOptions, hasPlugin } from 'vitepress-tuck'

// Producer: the passed options are shared automatically
export const producer = definePlugin((options?: MyOptions) => ({
  name: 'vitepress-plugin-producer',
  markdown: { config: (md) => { /* ... */ } },
}))

// Consumer: read inside hooks or lifecycle callbacks
export const consumer = definePlugin(() => ({
  name: 'vitepress-plugin-consumer',
  markdown: {
    config(md) {
      if (!hasPlugin('vitepress-plugin-producer'))
        return
      const options = getPluginOptions<MyOptions>('vitepress-plugin-producer')
      // ...
    },
  },
}))
```

To share normalized options with defaults, return an explicit `options` field from the plugin object; explicit
values take precedence. Plugins not using `definePlugin` can opt in by providing the `options` field manually:

```ts
export const normalized = definePlugin((options?: MyOptions) => {
  const resolved = { ...defaultOptions, ...options }
  return {
    name: 'vitepress-plugin-normalized',
    options: resolved,
    markdown: { config: (md) => md.use(myMarkdownPlugin, resolved) },
  }
})
```

Plugin packages can augment `PluginOptionsRegistry` via declaration merging so callers get automatic type inference
without passing a generic argument:

```ts
declare module 'vitepress-tuck' {
  interface PluginOptionsRegistry {
    'vitepress-plugin-producer': MyOptions
  }
}

const options = getPluginOptions('vitepress-plugin-producer') // inferred as MyOptions | undefined
```

Notes:

- Options can only be read inside hooks or after `defineConfig`; plugin factories run before `defineConfig`, so they
  cannot read other plugins' options during construction;
- Sharing is Node-side only. Client code cannot read options directly and should receive the needed data through a
  virtual module;
- Options are shared by reference and should be treated as read-only;
- When `defineConfig` is called multiple times in one process, plugin and user hooks are isolated via async context;
  nested Vite plugin hooks that cannot be wrapped fall back to the most recent `defineConfig` registry;
- Built-in plugins are not shared; `getPlugins()` returns only user plugins sorted by `enforce`.

## Client Code Organization

When a plugin needs to provide client-side code (e.g., Vue components), the recommended directory structure is:

::: file-tree title="my-plugin"

- my-plugin
  - src
    - client
      - components
        - MyComponent.vue
      - index.ts # Export enhanceApp function
    - node
      - myPlugin.ts # Plugin core logic
      - index.ts # Plugin entry, using definePlugin
  - package.json
  - tsconfig.json

:::

Configure `exports` in `package.json` to export client code separately:

```json
{
  "exports": {
    ".": {
      "types": "./dist/node/index.d.ts",
      "default": "./dist/node/index.js"
    },
    "./client": {
      "browser": "./dist/client/browser/index.js",
      "default": "./dist/client/ssr/index.js"
    }
  }
}
```

## Recommended: vitepress-plugin-toolkit

`vitepress-plugin-toolkit` provides a rich set of utility functions to assist plugin development, including:

- `createContainerPlugin` — Create markdown-it custom containers
- `createContainerSyntaxPlugin` — Create custom syntax containers
- `createEmbedRuleBlock` — Create embed syntax blocks
- `resolveAttrs` / `stringifyAttrs` — Attribute parsing and serialization
- `createLogger` — Logging utility
- `createLocales` — Internationalization support
- `useSize` — Responsive size calculation

See the [Toolkit API documentation](./toolkit) for details.

## Complete Example

Here is a simple step plugin built with `definePlugin`:

```ts [node/index.ts]
import { definePlugin } from 'vitepress-tuck'
import { createContainerPlugin } from 'vitepress-plugin-toolkit'

export const stepsPlugin = (md) => {
  createContainerPlugin(md, 'steps', {
    before: () => '<div class="vp-steps">',
  })
}

export default definePlugin(() => ({
  name: 'vitepress-plugin-steps',
  client: {
    styles: ['vitepress-plugin-steps/style.css'],
  },
  markdown: {
    config: (md) => {
      md.use(stepsPlugin)
    },
  },
}))
```

Users simply need to:

```ts [.vitepress/config.ts]
import { defineConfig } from 'vitepress-tuck'
import steps from 'vitepress-plugin-steps'

export default defineConfig({
  plugins: [steps()],
})
```
