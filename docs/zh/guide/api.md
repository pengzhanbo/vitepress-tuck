# API 参考

<NpmBadge name="vitepress-tuck" />

## vitepress-tuck

### defineConfig

`defineConfig` 是 `vitepress-tuck` 的核心函数，用于替代 VitePress 的 `defineConfig`。

```ts
import { defineConfig } from 'vitepress-tuck'

function defineConfig<ThemeConfig = DefaultTheme.Config>(
  config: UserConfig<NoInfer<ThemeConfig>> & TuckConfig,
): UserConfig<NoInfer<ThemeConfig>>
```

#### 参数

| 参数     | 类型                      | 说明                                |
| -------- | ------------------------- | ----------------------------------- |
| `config` | `UserConfig & TuckConfig` | VitePress 原始配置 + `plugins` 选项 |

`TuckConfig` 定义：

```ts
interface TuckConfig {
  /**
   * vitepress 插件列表
   */
  plugins?: VitepressPlugin[]

  /**
   * unplugin-vue-components 插件选项
   * 设置为 `false` 可关闭自动组件注入
   *
   * @see - https://github.com/unplugin/unplugin-vue-components
   */
  components?: ComponentsOptions | false
}
```

#### 返回值

返回合并后的完整 VitePress 配置对象 `UserConfig`，且不会修改传入的插件对象或配置对象。

#### 工作原理

1. 校验插件名称（非空且唯一），并按其 `enforce`（`pre` → 普通 → `post`）稳定排序
2. 遍历 `plugins` 数组，收集 `client` 描述、`componentResolver`、生命周期钩子和配置片段，且不修改原始插件与用户配置对象
3. 按插件顺序合并每个插件的 `markdown`、`vite`、`vue` 以及可选的 `config` 贡献，最后合并用户顶层配置（重叠的标量字段以用户配置为准）
4. 收集已定义的钩子（`buildEnd`、`transformHead`、`transformHtml`、`transformPageData`、`postRender`），并按策略合并：
   - `markdown.config` / `markdown.preConfig`：由 VitePress 的 `mergeConfig` 按插件顺序链式合并，用户配置在最后
   - `buildEnd`：插件钩子并发执行，随后执行用户钩子
   - `transformHead`：插件钩子并发执行并按插件顺序拼接结果，随后执行用户钩子
   - `transformHtml`、`transformPageData`、`postRender`：按插件顺序串行链式执行，最后执行用户钩子
   - 仅当至少一个插件提供某个钩子时才会包装该钩子
5. 将插件中的 `client` 配置注入到内置的 `virtual:enhance-app` 虚拟模块，`client.entry` 默认为 `${name}/client`
6. 在需要时将插件中的 `componentResolver` 收集到内置的 `unplugin-vue-components` 解析器列表
7. 当存在 `configResolved` 时，通过内置生命周期 Vite 插件执行插件的 `configResolved` 钩子

---

### definePlugin

用于定义 VitePress 插件。除了类型推断外，它还会将传入工厂函数的参数自动附加到返回插件的 `options` 字段上，供其他插件通过 `getPluginOptions` 读取；若工厂显式返回 `options` 字段，则以显式值为准。

```ts
import { definePlugin } from 'vitepress-tuck'

function definePlugin<T>(
  plugin: (option?: T) => VitepressPlugin<T>,
): (option?: T) => VitepressPlugin<T>
```

#### 参数

| 参数     | 类型                                | 说明                                       |
| -------- | ----------------------------------- | ------------------------------------------ |
| `plugin` | `(option?: T) => VitepressPlugin<T>` | 插件工厂函数，接收可选配置项，返回插件对象 |

---

### VitepressPlugin

插件对象的类型定义：

```ts
type ClientImport = string | { from: string; name?: string }

interface VitepressPlugin<Options = unknown> extends Pick<
  UserConfig,
  'markdown' | 'vite' | 'vue' | 'buildEnd' | 'transformHead' | 'transformHtml' | 'transformPageData' | 'postRender'
> {
  /**
   * 插件名称（必填，非空且唯一）
   */
  name: string

  /**
   * 传给插件工厂的选项，供其他插件读取共享。
   * 通常由 definePlugin 自动附加；显式设置时以显式值为准。
   * 按引用共享，应视为只读。
   */
  options?: Options

  /**
   * 插件处理顺序：'pre' | 'post'（默认普通顺序）
   */
  enforce?: 'pre' | 'post'

  /**
   * 客户端配置，用于自动注入到 virtual:enhance-app
   */
  client?: {
    /**
     * 客户端入口模块标识符，默认为 `${name}/client`
     */
    entry?: string

    /**
     * 自定义导入。字符串项为兼容旧用法的原始代码；
     * 对象项由框架安全生成导入语句。
     */
    imports?: ClientImport[]

    /**
     * 副作用样式导入（等价于 `imports` 中的 `{ from }` 项）
     */
    styles?: string[]

    /**
     * 客户端增强函数名。
     * - 未设置: 不注入 enhanceApp 函数
     * - true: 默认函数名为 `enhanceApp`
     * - 字符串: 指定函数名
     */
    enhance?: string | boolean
  }

  /**
   * 组件解析器，用于 unplugin-vue-components 自动按需导入。
   * 字符串项会从插件客户端入口解析。
   */
  componentResolver?: ComponentResolver | string[] | (string | ComponentResolver)[]

  /**
   * 插件额外贡献的 VitePress 配置。
   * 在用户配置之前合并；由 vitepress-tuck 自身处理的特殊字段被排除。
   */
  config?: Partial<Omit<
    UserConfig,
    'markdown' | 'vite' | 'vue' | 'buildEnd' | 'transformHead' | 'transformHtml' | 'transformPageData' | 'postRender' | 'extends'
  >>

  /**
   * 在 Vite 解析完最终配置后调用一次。
   */
  configResolved?: (config: ViteResolvedConfig) => Awaitable<void>
}
```

#### 支持的 VitePress 配置项

| 属性                | 类型                              | 说明                                                                  |
| ------------------- | --------------------------------- | --------------------------------------------------------------------- |
| `markdown`          | `UserConfig['markdown']`          | Markdown 相关配置，常用于 `markdown.config` 注册 markdown-it 插件     |
| `vite`              | `UserConfig['vite']`              | Vite 配置，用于注册 Vite 插件和优化配置                               |
| `vue`               | `UserConfig['vue']`               | Vue 应用级别的配置                                                    |
| `config`            | `Partial<UserConfig>`             | 插件额外贡献的 VitePress 配置，在用户配置之前合并                     |
| `buildEnd`          | `UserConfig['buildEnd']`          | 构建完成钩子（插件并发执行，用户钩子最后执行）                        |
| `transformHead`     | `UserConfig['transformHead']`     | 转换 HTML 头部钩子（插件并发并按顺序合并结果，用户钩子最后执行）      |
| `transformHtml`     | `UserConfig['transformHtml']`     | 转换 HTML 钩子（顺序链式执行，用户钩子最后执行）                      |
| `transformPageData` | `UserConfig['transformPageData']` | 转换页面数据钩子（顺序链式执行，用户钩子最后执行）                    |
| `postRender`        | `UserConfig['postRender']`        | 页面渲染后钩子（顺序链式执行，用户钩子最后执行）                      |
| `configResolved`    | `(config: ViteResolvedConfig) => Awaitable<void>` | Vite 解析最终配置后的生命周期钩子                     |
| `options`           | `Options`                         | 插件共享的 options，默认由 `definePlugin` 自动附加                     |

---

### getPluginOptions

读取其他插件共享的 options。只能在钩子或 `defineConfig` 之后调用；未注册或未提供 options 时返回 `undefined`。

```ts
import { getPluginOptions } from 'vitepress-tuck'

function getPluginOptions<K extends keyof PluginOptionsRegistry>(
  name: K,
): PluginOptionsRegistry[K] | undefined
function getPluginOptions<T = unknown>(name: string): T | undefined
```

#### 参数

| 参数   | 类型     | 说明                                         |
| ------ | -------- | -------------------------------------------- |
| `name` | `string` | 目标插件名称，或通过声明合并注册的插件名键 |

#### 声明合并

插件包可以扩展 `PluginOptionsRegistry`，使调用方无需显式传入泛型参数：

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

判断指定名称的插件是否已注册（用于区分“插件不存在”和“插件存在但未传 options”）。

```ts
import { hasPlugin } from 'vitepress-tuck'

function hasPlugin(name: string): boolean
```

---

### getPlugins

返回当前生效的 `defineConfig` 所注册的用户插件只读列表（按 `enforce` 排序，不包含内置插件）。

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

`virtual:enhance-app` 是一个虚拟模块，由 `vitepress-tuck` 内置提供。它自动收集所有插件的 `client` 配置并生成对应的代码。

使用时在主题入口中导入，并等待或返回它：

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

生成的模块是异步的，会按插件顺序依次执行插件的增强函数。主题的 `enhanceApp` 必须等待或返回它，确保所有插件在应用挂载前完成初始化。

TypeScript 类型支持需要添加类型引用：

```json [tsconfig.json]
{
  "compilerOptions": {
    "types": ["vitepress-tuck/client-types"]
  }
}
```

---

### 内置插件：auto-components

`vitepress-tuck` 内置集成了 [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) 插件，提供自动按需组件导入能力。

#### 默认行为

- 仅当传入 `components` 选项或至少一个插件声明 `componentResolver` 时注入
- 默认不扫描用户目录（`dirs: []`）；插件的 `componentResolver` 会与用户选项合并
- 类型声明文件生成到 `node_modules/.vite/components.d.ts`（可通过 `components.dts` 配置）
- 传入 `components: false` 可完全关闭自动组件注入

#### 自定义配置

通过 `defineConfig` 的 `components` 选项可以自定义 `unplugin-vue-components` 的行为：

```ts
import { defineConfig } from 'vitepress-tuck'

export default defineConfig({
  components: {
    // 自定义扫描目录
    dirs: ['src/components'],
    // 目录作为命名空间
    directoryAsNamespace: true,
    // dts: false, // 关闭类型声明生成
    // 其他 unplugin-vue-components 选项...
  },
  plugins: [],
})
```

::: tip
插件的 `componentResolver` 声明会与用户在 `components` 中的配置合并。插件开发者只需在插件中声明 `componentResolver`，用户即可直接在 Markdown 或 Vue 文件中使用对应组件，无需手动 import。
:::
