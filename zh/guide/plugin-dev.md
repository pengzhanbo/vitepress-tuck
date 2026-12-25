---
url: /zh/guide/plugin-dev.md
---
# 插件开发

`vitepress-tuck` 提供了 `definePlugin` 函数来帮助开发者便捷地创建 VitePress 插件。通过 `definePlugin`，你可以将原本需要用户分散配置的 `markdown`、`vite`、`vue` 等选项集中在一个插件函数中。

## 基本结构

一个基于 `vitepress-tuck` 的插件由以下部分组成：

```ts
import { definePlugin } from 'vitepress-tuck'

export default definePlugin((options?: MyPluginOptions) => ({
  name: 'vitepress-plugin-my-plugin',

  // 可选排序：'pre' | 'post'（默认为普通顺序）
  enforce: 'post',

  // 客户端配置：自动注入到 virtual:enhance-app
  client: {
    entry: 'vitepress-plugin-my-plugin/client', // 可选，默认为 `${name}/client`
    styles: ['vitepress-plugin-my-plugin/style.css'],
    imports: [{ from: 'some-package/client', name: 'setup' }],
    enhance: 'enhanceAppWithMyPlugin',
  },

  // 组件解析器：声明插件提供的组件，支持自动按需导入
  componentResolver: ['MyComponent', 'OtherComponent'],

  // Markdown 配置：注册 markdown-it 插件
  markdown: {
    config: (md) => {
      md.use(myMarkdownPlugin, options?.markdownOptions)
    },
  },

  // Vite 配置
  vite: {
    plugins: [myVitePlugin(options?.viteOptions)],
  },

  // 插件额外贡献的 VitePress 配置（在用户配置之前合并）
  config: {
    head: [['meta', { name: 'my-plugin', content: 'enabled' }]],
  },

  // Vite 解析最终配置后的生命周期钩子
  configResolved(viteConfig) { /* ... */ },

  // 其他 VitePress 钩子
  buildEnd: (site) => { /* ... */ },
  transformHead: (ctx) => { /* ... */ },
  transformHtml: (code, id, ctx) => { /* ... */ },
  transformPageData: (pageData, ctx) => { /* ... */ },
  postRender: (context) => { /* ... */ },
}))
```

## 核心概念

### name 与 enforce

每个插件必须有一个非空且唯一的 `name`，用于标识和调试。重复名称会在 `defineConfig` 时抛出错误：

```ts
{
  name: 'vitepress-plugin-my-plugin',
  // 可选：'pre' 在普通插件之前处理，'post' 在普通插件之后处理
  enforce: 'post',
}
```

`enforce` 控制处理顺序，影响钩子顺序、组件解析器顺序以及 `virtual:enhance-app` 的调用顺序。排序是稳定的，相同权重内保持数组顺序。

### client

`client` 配置用于向客户端注入代码。`vitepress-tuck` 会自动将这些代码注入到 `virtual:enhance-app` 虚拟模块中。

#### client.entry

客户端入口的模块标识符，默认为 `${name}/client`，因此包名与插件名可以解耦：

```ts
{
  client: {
    entry: 'actual-package/custom-client',
    enhance: true,
  },
}
```

#### client.styles

副作用样式导入，等价于在 `client.imports` 中写入 `{ from: string }` 项：

```ts
{
  client: {
    styles: ['vitepress-plugin-my-plugin/style.css'],
  },
}
```

#### client.imports

自定义导入。对象项由核心安全生成；字符串项仍为兼容旧用法保留，但已不再推荐，建议使用对象项或 `styles`：

```ts
{
  client: {
    imports: [
      { from: 'vitepress-plugin-my-plugin/style.css' },
      { from: 'some-package/client', name: 'setup' },
      // 兼容旧写法（仍支持）：
      // 'import "vitepress-plugin-my-plugin/style.css"',
    ],
  },
}
```

#### client.enhance

指定插件的客户端增强函数名。该函数会通过生成的异步 `virtual:enhance-app` 模块，在 VitePress 主题的 `enhanceApp(ctx)` 中调用。

* 设置为 `true` 时，默认函数名为 `enhanceApp`
* 设置为字符串时，函数名为该字符串

```ts
{
  client: {
    enhance: 'enhanceAppWithMyPlugin',
  },
}
```

对应的，在插件的客户端入口文件中导出同名函数：

```ts
// client/index.ts
import type { EnhanceAppContext } from 'vitepress'

export function enhanceAppWithMyPlugin({ app }: EnhanceAppContext) {
  // 注册组件、指令等
  app.component('MyComponent', MyComponent)
}
```

生成的模块会按插件顺序依次等待每个增强函数。用户必须在主题入口中等待或返回 `enhanceApp(ctx)`，确保所有插件在应用挂载前完成初始化。

### componentResolver

`componentResolver` 用于声明插件提供的 Vue 组件，使其能被内置的 `unplugin-vue-components` 自动按需导入。用户在 Markdown 或 Vue 文件中直接使用组件名即可，无需手动 import。

#### 字符串数组形式

最简单的形式是传入组件名数组，这些组件会从插件客户端入口（`client.entry`，默认为 `<插件名>/client`）自动解析：

```ts
{
  name: 'vitepress-plugin-my-plugin',
  componentResolver: ['MyComponent', 'OtherComponent'],
}
```

对应的，在插件的客户端入口中导出这些组件：

```ts
// client/index.ts
import MyComponent from './components/MyComponent.vue'
import OtherComponent from './components/OtherComponent.vue'

export { MyComponent, OtherComponent }
```

#### 自定义 ComponentResolver

对于更复杂的解析逻辑，可以传入来自 `unplugin-vue-components` 的 `ComponentResolver` 对象：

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
当插件同时设置了 `client.enhance` 用于注册组件和 `componentResolver` 时，推荐使用 `componentResolver` 来实现按需导入，这样可以减少不必要的组件打包。
:::

### markdown

配置 markdown-it 插件，用于扩展 Markdown 语法：

```ts
{
  markdown: {
    config: (md) => {
      // 注册自定义容器
      md.use(containerPlugin)
      // 注册行内规则
      md.inline.ruler.before('emphasis', 'my_rule', myRule)
    },
  }
}
```

`markdown.config` 与 `markdown.preConfig` 会按插件顺序、用户配置在后的方式顺序合并，保持 markdown-it 的注册顺序。

### vite

配置 Vite 插件和优化选项：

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

如果插件的客户端入口引用了 `vitepress-plugin-toolkit/client` 的组件，请声明自身包为 `ssr.noExternal`
（vitepress-tuck 不再为所有站点硬编码 toolkit）：

```ts
{
  vite: {
    ssr: {
      noExternal: ['my-plugin-package'],
    },
  },
}
```

### 配置贡献

插件可以通过 `config` 贡献额外的 VitePress 配置。贡献按插件顺序合并，并位于用户顶层配置之前，因此重叠的标量字段以用户配置为准。由 vitepress-tuck 自身处理的字段（`markdown`、`vite`、`vue`、钩子、`extends`）会被排除：

```ts
{
  config: {
    head: [['meta', { name: 'my-plugin', content: 'enabled' }]],
    themeConfig: { myPlugin: { enabled: true } },
  },
}
```

### 钩子函数

`definePlugin` 支持 VitePress 的各种钩子函数。插件钩子按插件顺序执行，用户自身的钩子始终最后执行：

| 钩子                | 说明           | 执行方式                                                   |
| ------------------- | -------------- | ---------------------------------------------------------- |
| `buildEnd`          | 构建完成时触发 | 插件钩子并发执行，随后执行用户钩子                         |
| `transformHead`     | 转换 HTML 头部 | 插件钩子并发执行并按顺序合并结果，随后执行用户钩子         |
| `transformHtml`     | 转换 HTML 内容 | 顺序链式传递，随后执行用户钩子                             |
| `transformPageData` | 转换页面数据   | 顺序链式传递，随后执行用户钩子                             |
| `postRender`        | 页面渲染后触发 | 顺序链式传递，随后执行用户钩子                             |

仅当至少一个插件提供某个钩子时才会包装该钩子。

### configResolved

`configResolved` 在 Vite 解析完最终配置后调用一次。钩子按插件顺序串行执行，错误会附带插件名称：

```ts
{
  configResolved(viteConfig) {
    // viteConfig 是 Vite 解析后的配置（不是 VitePress 解析后的站点配置）
  },
}
```

### 插件间共享 options

`definePlugin` 会自动将传入工厂函数的参数附加到插件对象的 `options` 字段上，供其他插件通过 `getPluginOptions` 读取。所有插件工厂在 `defineConfig` 调用前已执行完毕，因此读取不受 `plugins` 数组顺序与 `enforce` 影响：

```ts
import { definePlugin, getPluginOptions, hasPlugin } from 'vitepress-tuck'

// 生产者：传入的 options 会自动共享
export const producer = definePlugin((options?: MyOptions) => ({
  name: 'vitepress-plugin-producer',
  markdown: { config: (md) => { /* ... */ } },
}))

// 消费者：在钩子或生命周期中读取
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

若需要共享带默认值的归一化选项，可在返回的插件对象中显式声明 `options`，显式值会优先生效；不使用 `definePlugin` 的插件手动提供 `options` 字段即可参与共享：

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

插件包可以通过声明合并扩展 `PluginOptionsRegistry`，让调用方无需显式传入泛型参数：

```ts
declare module 'vitepress-tuck' {
  interface PluginOptionsRegistry {
    'vitepress-plugin-producer': MyOptions
  }
}

const options = getPluginOptions('vitepress-plugin-producer') // 自动推导为 MyOptions | undefined
```

注意事项：

* 只能在钩子或 `defineConfig` 之后读取。插件工厂函数执行时 `defineConfig` 尚未运行，无法获取其他插件的 options；
* 共享仅限 Node 侧，客户端代码无法直接读取，需要通过虚拟模块序列化所需数据；
* options 按引用共享，应视为只读；
* 同一进程多次调用 `defineConfig` 时，插件与用户钩子通过异步上下文隔离读取各自配置；未受包装的嵌套 Vite 插件钩子会回退到最近一次 `defineConfig` 的注册表；
* 内置插件不参与共享，`getPlugins()` 仅返回按 `enforce` 排序后的用户插件。

## 客户端代码组织

当插件需要提供客户端代码（如 Vue 组件）时，推荐以下目录结构：

::: file-tree title="my-plugin"

* my-plugin
  * src
    * client
      * components
        * MyComponent.vue
      * index.ts # 导出 enhanceApp 函数
    * node
      * myPlugin.ts # 插件核心逻辑
      * index.ts # 插件入口，使用 definePlugin
  * package.json
  * tsconfig.json

:::

在 `package.json` 中配置 `exports`，将客户端代码单独导出：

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

## 推荐使用 vitepress-plugin-toolkit

`vitepress-plugin-toolkit` 提供了丰富的工具函数来辅助插件开发，包括：

* `createContainerPlugin` - 创建 markdown-it 自定义容器
* `createContainerSyntaxPlugin` - 创建自定义语法容器
* `createEmbedRuleBlock` - 创建嵌入语法块
* `resolveAttrs` / `stringifyAttrs` - 属性解析和序列化
* `createLogger` - 日志工具
* `createLocales` - 国际化支持
* `useSize` - 响应式尺寸计算

详细 API 请参考 [Toolkit API 文档](./toolkit)。

## 完整示例

以下是一个基于 `definePlugin` 开发的简单步骤插件：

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

用户使用时只需：

```ts [.vitepress/config.ts]
import { defineConfig } from 'vitepress-tuck'
import steps from 'vitepress-plugin-steps'

export default defineConfig({
  plugins: [steps()],
})
```
