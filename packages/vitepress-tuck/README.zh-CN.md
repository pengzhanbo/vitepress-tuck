# vitepress-tuck

增强 vitepress 配置，并提供插件开发能力。

> [!NOTE]
> vitepress 本身并没有提供完备的插件开发能力，现有的一些稍微复杂的插件往往需要同时在配置文件的 `markdown` 和 `vite` 中进行配置，用户在 vitepress 中接入插件的过程比较散乱，难以维护。
>
> `tuck` 为 vitepress 提供了简单灵活，低门槛的插件开发能力：
>
> - 开发者可直接通过 `definePlugin` 开发插件；
> - 用户仅需要在 `plugins` 配置中添加插件。

## Install

```bash
# npm
npm install vitepress vitepress-tuck
# pnpm
pnpm add vitepress vitepress-tuck
# yarn
yarn add vitepress vitepress-tuck
```

## 在 vitepress 中使用 tuck

使用 `vitepress-tuck` 的 `defineConfig` 代替 `vitepress` 的 `defineConfig`

```ts
// .vitepress/config.ts
import { defineConfig } from 'vitepress-tuck'

export default defineConfig({
  plugins: [
    // 在这里添加插件
  ],
  // 其他 vitepress 配置项
})
```

在 客户端配置文件中，引入 `virtual:enhance-app` 自动注入插件的客户端代码：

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

> 生成的 `enhanceApp` 是异步函数，会按顺序执行各插件的增强逻辑。请务必在主题的 `enhanceApp` 中等待或返回它，确保所有插件在应用挂载前完成初始化。

## 插件开发

使用 `definePlugin` 开发插件。

```ts
// 插件开发
import { definePlugin } from 'vitepress-tuck'

export default definePlugin((options?: MyPluginOptions) => ({
  name: 'vitepress-plugin-my-plugin',
  // 可选排序：'pre' | 'post'（默认为普通顺序）
  enforce: 'post',
  // 插件的客户端配置，用于注入到客户端配置文件中
  client: {
    entry: 'vitepress-plugin-my-plugin/client', // 可选，默认为 `${name}/client`
    styles: ['vitepress-plugin-my-plugin/style.css'], // 副作用样式导入
    imports: [{ from: 'some-package/client', name: 'setup' }], // 结构化导入，仍兼容旧的原始字符串
    enhance: 'enhanceAppWithMyPlugin', // 客户端增强函数的具名导出
  },
  markdown: {
    config: (md) => {
      // 在这里配置 markdown 插件
      md.use(myMarkdownPlugin, options?.markdownOptions)
    }
  },
  vite: {
    // 在这里配置 vite
    plugins: [myVitePlugin(options?.viteOptions)]
  },
  // 插件额外贡献的 VitePress 配置（在用户配置之前合并）
  config: {
    head: [['meta', { name: 'my-plugin', content: 'enabled' }]],
  },
  // Vite 解析完最终配置后调用
  configResolved(viteConfig) {},
  // 其他 vitepress 的相关钩子
  buildEnd: () => {},
  transformHead: () => {},
  transformHtml: () => {},
  transformPageData: () => {},
  postRender: () => {},
}))
```

插件的 `name` 必须是非空且在所有插件中唯一的字符串。`client.entry` 默认为 `${name}/client`，因此包名与插件名可以解耦。

当插件需要提供组件或其他客户端代码时：

在 `package.json` 的 `exports` 中使用 `client` 字段导出客户端代码：

```json
{
  "exports": {
    ".": "./node/index.js",
    "./client": "./client/index.js"
  }
}
```

在 `./client/index.js` 中，导出一个与 `client.enhance` 同名的具名函数：

```ts
// client/index.js
export function enhanceAppWithMyPlugin({ app }: EnhanceAppContext) {
  // 在这里添加插件的客户端代码
  app.component('MyComponent', MyComponent)
}
```

`vitepress-tuck` 会检查 `client` 配置，将代码自动注入到 `virtual:enhance-app` 中。

当插件提供需要自动导入的 Vue 组件时，可通过 `componentResolver` 字段声明。最简单的形式是组件名数组，这些组件会从插件客户端入口（`client.entry`，默认为 `<插件名>/client`）自动解析：

```ts
import { definePlugin } from 'vitepress-tuck'

export default definePlugin(() => ({
  name: 'vitepress-plugin-my-plugin',
  // 此处列出的组件会从 'vitepress-plugin-my-plugin/client' 自动导入
  componentResolver: ['MyComponent', 'OtherComponent'],
  // ...其他配置
}))
```

对于更复杂的场景，也可以传入来自 `unplugin-vue-components` 的自定义 `ComponentResolver` 对象：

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
  // ...其他配置
}))
```

## 自动组件导入

`vitepress-tuck` 内置集成了 [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) 插件，
为 `.vue` 和 `.md` 文件提供自动按需组件导入能力，无需手动 import 和注册组件。

只有在传入 `components` 选项或至少一个插件声明 `componentResolver` 时才会注入内置插件。默认不会扫描用户目录
（`dirs: []`），仅解析插件声明的组件，并在 `node_modules/.vite/components.d.ts` 生成类型声明。传入
`components: false` 可完全关闭自动组件注入：

```ts
// .vitepress/config.ts
import { defineConfig } from 'vitepress-tuck'

export default defineConfig({
  components: {
    // 任意 unplugin-vue-components 选项，例如：
    dirs: ['src/components'],
    directoryAsNamespace: true,
    // dts: false, // 关闭类型声明生成
  },
  plugins: [],
})
```

当插件提供 Vue 组件时，可通过 `componentResolver` 字段声明，以便由 `unplugin-vue-components` 自动解析 —— 详见[插件开发](#插件开发)。

## 内置插件与版本支持

- `virtual:enhance-app` —— 始终内置，根据插件的 `client` 描述生成客户端增强模块；
- `auto-components` —— 如上文按需注入，可通过 `components: false` 关闭；
- `vitepress-tuck:lifecycle` —— 仅当插件声明 `configResolved` 时注入。

本包及插件生态面向 VitePress `^2.0.0-alpha.21`（精确 peer 范围见 workspace catalog）。

## 升级说明

- **`virtual:enhance-app` 是异步的**：请在主题的 `enhanceApp(ctx)` 中始终 `await` 或 `return` 它；
- **插件名称校验**：`name` 必须非空且在所有插件（含内置插件）中唯一，重复会在 `defineConfig` 时抛出错误；
- **客户端导入**：仍兼容原始 `client.imports` 字符串，但推荐使用对象项（`{ from, name? }`）或 `client.styles`；
- **客户端入口**：`client.entry` 默认为 `${name}/client`，当插件名与包名不一致时请显式指定；
- **SSR noExternal**：核心不再硬编码 `vitepress-plugin-toolkit`，客户端入口引用 `vitepress-plugin-toolkit/client` 的插件需自行在 `vite.ssr.noExternal` 中声明自身包名；
- **自动组件**：`auto-components` 仅在传入 `components` 选项或插件声明 `componentResolver` 时注入，默认 `dirs` 为 `[]`；若依赖扫描用户目录请显式传 `dirs`，传 `components: false` 可完全关闭；
- **钩子**：仅当插件提供钩子时才包装，用户钩子始终最后执行；`markdown.config` / `markdown.preConfig` 按插件顺序、用户配置在后的方式链式合并；`transformHead` 接收完整的 VitePress 上下文对象。
