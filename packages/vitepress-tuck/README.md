# vitepress-tuck

Enhance vitepress configuration and provide plugin development capabilities.

> [!NOTE]
> vitepress itself does not provide complete plugin development capabilities.
> Some existing slightly complex plugins often need to be configured in both the `markdown` and `vite` sections of the configuration file.
> The process of integrating plugins in vitepress for users is scattered and difficult to maintain.
>
> `tuck` provides vitepress with simple, flexible, and low-barrier plugin development capabilities:
>
> - Developers can directly develop plugins using `definePlugin`;
> - Users only need to add plugins in the `plugins` configuration.

## Install

```bash
# npm
npm install vitepress vitepress-tuck

# pnpm
pnpm add vitepress vitepress-tuck

# yarn
yarn add vitepress vitepress-tuck
```

## Using tuck in vitepress

Replace `defineConfig` from `vitepress` with `defineConfig` from `vitepress-tuck`

```ts
// .vitepress/config.ts
import { defineConfig } from 'vitepress-tuck'

export default defineConfig({
  plugins: [
    // Add plugins here
  ],
  // Other vitepress configuration items
})
```

In the client configuration file, import `virtual:enhance-app` to automatically inject the plugin's client code:

```ts
// .vitepress/theme/index.ts
import type { Theme } from 'vitepress'
import enhanceApp from 'virtual:enhance-app'
import DefaultTheme from 'vitepress/theme'

export default {
  extends: DefaultTheme,
  async enhanceApp(ctx) {
    await enhanceApp(ctx)
  },
} satisfies Theme
```

> The generated `enhanceApp` is async and runs plugin enhancements sequentially. Always await or return it inside your theme's `enhanceApp` so every plugin finishes before the app mounts.

## Plugin Development

Develop plugins using `definePlugin`.

```ts
// Plugin development
import { definePlugin } from 'vitepress-tuck'

export default definePlugin((options?: MyPluginOptions) => ({
  name: 'vitepress-plugin-my-plugin',
  // Optional ordering: 'pre' | 'post' (defaults to normal)
  enforce: 'post',
  // Client configuration of the plugin, used to inject into the client config file
  client: {
    entry: 'vitepress-plugin-my-plugin/client', // Optional, defaults to `${name}/client`
    styles: ['vitepress-plugin-my-plugin/style.css'], // Side-effect style imports
    imports: [{ from: 'some-package/client', name: 'setup' }], // Legacy raw strings are still supported
    enhance: 'enhanceAppWithMyPlugin', // Named export of the client enhancement function
  },
  markdown: {
    config: (md) => {
      // Configure markdown plugin here
      md.use(myMarkdownPlugin, options?.markdownOptions)
    }
  },
  vite: {
    // Configure vite here
    plugins: [myVitePlugin(options?.viteOptions)]
  },
  // Additional VitePress config contributed by the plugin (merged before user config)
  config: {
    head: [['meta', { name: 'my-plugin', content: 'enabled' }]],
  },
  // Called after Vite resolves the final config
  configResolved(viteConfig) {},
  // Other vitepress related hooks
  buildEnd: () => {},
  transformHead: () => {},
  transformHtml: () => {},
  transformPageData: () => {},
  postRender: () => {},
}))
```

The plugin `name` must be a non-empty and unique string across all plugins. `client.entry` defaults to `${name}/client`, so the package name and plugin name can stay decoupled.

When a plugin needs to provide components or other client code:

Use the `client` field in the `exports` of `package.json` to export client code:

```json
{
  "exports": {
    ".": "./node/index.js",
    "./client": "./client/index.js"
  }
}
```

In `./client/index.js`, export a named function with the same name as `client.enhance`:

```ts
// client/index.js
export function enhanceAppWithMyPlugin({ app }: EnhanceAppContext) {
  // Add plugin's client code here
  app.component('MyComponent', MyComponent)
}
```

`vitepress-tuck` will check the `client` configuration and automatically inject the code into `virtual:enhance-app`.

When a plugin provides Vue components that should be auto-imported, declare them via the `componentResolver` field.
The simplest form is an array of component names — they will be resolved from the plugin client entry
(`client.entry`, or `<plugin-name>/client` by default):

```ts
import { definePlugin } from 'vitepress-tuck'

export default definePlugin(() => ({
  name: 'vitepress-plugin-my-plugin',
  // Components listed here are auto-imported from 'vitepress-plugin-my-plugin/client'
  componentResolver: ['MyComponent', 'OtherComponent'],
  // ...other config
}))
```

For more advanced use cases, you can also pass a custom `ComponentResolver` object from `unplugin-vue-components`:

```ts
import type { ComponentResolver } from 'unplugin-vue-components'
import { definePlugin } from 'vitepress-tuck'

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
  // ...other config
}))
```

## Auto Components

`vitepress-tuck` integrates [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) as
a built-in plugin, enabling automatic on-demand component importing for `.vue` and `.md` files.
You no longer need to manually import and register components.

The built-in plugin is only injected when you provide `components` options or at least one plugin declares
`componentResolver`. By default it does not scan user directories (`dirs: []`), only resolving components declared
by plugins, and generates type declarations at `node_modules/.vite/components.d.ts`. Set `components: false` to
disable automatic component injection entirely:

```ts
// .vitepress/config.ts
import { defineConfig } from 'vitepress-tuck'

export default defineConfig({
  components: {
    // Any unplugin-vue-components options, e.g.:
    dirs: ['src/components'],
    directoryAsNamespace: true,
    // dts: false, // Disable type declarations
  },
  plugins: [],
})
```

When a plugin provides Vue components, it can declare them via the `componentResolver` field so that they
are automatically resolved by `unplugin-vue-components` — see [Plugin Development](#plugin-development).

## Built-in Plugins and Version Support

- `virtual:enhance-app` — always included; generates the client enhancement module from plugin `client` descriptors.
- `auto-components` — injected on demand as described above; can be disabled with `components: false`.
- `vitepress-tuck:lifecycle` — injected only when plugins declare `configResolved`.

This package and its plugin ecosystem target VitePress `^2.0.0-alpha.21` (see the workspace catalog for the exact peer range).

## Migration Notes

- **`virtual:enhance-app` is async**: always `await` or `return` it from the theme's `enhanceApp(ctx)`.
- **Plugin names are validated**: `name` must be non-empty and unique across all plugins (including built-ins); duplicates throw during `defineConfig`.
- **Client imports**: raw `client.imports` strings are still supported, but prefer object entries (`{ from, name? }`) or `client.styles`.
- **Client entry**: `client.entry` defaults to `${name}/client`; set it explicitly when the plugin name differs from the package name.
- **SSR noExternal**: core no longer hardcodes `vitepress-plugin-toolkit` in `ssr.noExternal`; plugins whose client entry imports `vitepress-plugin-toolkit/client` must declare their own package in `vite.ssr.noExternal`.
- **Auto components**: `auto-components` is now injected only when `components` options are provided or a plugin declares `componentResolver`. Its default `dirs` is now `[]`; pass `dirs` explicitly if you relied on scanning user directories. Use `components: false` to disable it.
- **Hooks**: hooks are only wrapped when a plugin provides them; user hooks always run last. `markdown.config` / `markdown.preConfig` are chained sequentially in plugin order. `transformHead` receives the full VitePress context object.
