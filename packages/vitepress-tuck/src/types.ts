import type { Awaitable } from '@pengzhanbo/utils'
import type { ComponentResolver, Options as ComponentsOptions } from 'unplugin-vue-components'
import type { Plugin, UserConfig } from 'vitepress'

type ConfigResolvedHook = NonNullable<Plugin['configResolved']>
type ConfigResolvedHandler = ConfigResolvedHook extends infer Hook
  ? Hook extends (...args: infer Args) => unknown
    ? (...args: Args) => unknown
    : Hook extends { handler: (...args: infer Args) => unknown }
      ? (...args: Args) => unknown
      : never
  : never

/**
 * Vite config passed to a plugin's `configResolved` hook.
 *
 * 传给插件 `configResolved` 钩子的 Vite 解析后配置。
 */
export type ViteResolvedConfig = Parameters<ConfigResolvedHandler>[0]

/**
 * A client-side import entry consumed by `virtual:enhance-app`.
 *
 * Strings are kept as raw import statements for backward compatibility.
 * Objects are generated safely by vitepress-tuck.
 *
 * 由 `virtual:enhance-app` 消费的客户端导入项。
 *
 * 字符串形式作为原始 import 语句保留以兼容旧用法；
 * 对象形式由 vitepress-tuck 安全生成导入语句。
 */
export type ClientImport = string | {
  /**
   * Module specifier to import from.
   *
   * 要导入的模块标识符。
   */
  from: string
  /**
   * Optional named export to import.
   *
   * 可选的具名导出名称。
   */
  name?: string
}

/**
 * Represents a VitePress plugin in the vitepress-tuck ecosystem.
 *
 * A plugin extends a subset of VitePress's `UserConfig` fields (markdown, vite,
 * vue, and lifecycle hooks) and adds a `name` plus an optional `client`
 * descriptor for automatic client-side injection via the
 * `virtual:enhance-app` virtual module.
 *
 * 表示 vitepress-tuck 生态中的 VitePress 插件。
 *
 * 插件扩展了 VitePress `UserConfig` 的部分字段（markdown、vite、vue 及生命周期
 * 钩子），并新增 `name` 与可选的 `client` 描述符，用于通过
 * `virtual:enhance-app` 虚拟模块自动注入客户端代码。
 *
 * @example
 * ```ts
 * export const myPlugin = definePlugin((options?: MyOptions) => ({
 *   name: 'vitepress-plugin-my',
 *   markdown: { config: (md) => md.use(myMarkdownPlugin) },
 *   client: { enhance: true },
 * }))
 * ```
 */
export interface VitepressPlugin<Options = unknown> extends Pick<
  UserConfig,
  'markdown' | 'vite' | 'vue' | 'buildEnd' | 'transformHead' | 'transformHtml' | 'transformPageData' | 'postRender'
> {
  /**
   * Unique name of the plugin, also used as the default client module specifier.
   *
   * 插件的唯一名称，同时作为默认的客户端模块标识符。
   */
  name: string
  /**
   * Options passed to the plugin factory, shared with other plugins.
   *
   * `definePlugin` attaches the factory argument automatically when the
   * returned plugin does not declare `options` explicitly. A plugin may set
   * this field manually to expose normalized/resolved options or to opt in
   * without using `definePlugin`.
   *
   * Options are shared by reference and should be treated as read-only.
   *
   * 传给插件工厂函数的选项，供其他插件读取共享。
   *
   * 当返回的插件对象未显式声明 `options` 时，`definePlugin` 会自动附加工厂参数。
   * 插件也可以手动设置该字段，以共享归一化/解析后的选项，或不使用 `definePlugin`
   * 时显式参与共享。
   *
   * 选项按引用共享，应视为只读。
   */
  options?: Options
  /**
   * Execution order of the plugin relative to other plugins.
   *
   * `pre` plugins are processed before normal plugins, `post` plugins after.
   * The default order is `normal`.
   *
   * 插件相对于其他插件的执行顺序。
   *
   * `pre` 插件在普通插件之前处理，`post` 插件在普通插件之后处理，
   * 默认顺序为 `normal`。
   */
  enforce?: 'pre' | 'post'
  /**
   * Client-side injection descriptor consumed by the `virtual:enhance-app` module.
   *
   * When set, the built-in virtual plugin generates
   * `import enhanceApp from 'virtual:enhance-app'` and invokes it inside
   * `.vitepress/theme/index.ts` via `await enhanceApp(ctx)`, so plugin consumers
   * do not need to wire up client code manually.
   *
   * 客户端注入描述符，由 `virtual:enhance-app` 模块消费。
   *
   * 设置后，内置虚拟插件会生成 `import enhanceApp from 'virtual:enhance-app'`，
   * 并在 `.vitepress/theme/index.ts` 中通过 `await enhanceApp(ctx)` 调用，
   * 完成插件客户端代码的自动注入，插件使用者无需手动添加。
   */
  client?: {
    /**
     * Module specifier of the client entry.
     *
     * Defaults to `${name}/client`.
     *
     * 客户端入口的模块标识符。
     *
     * 默认为 `${name}/client`。
     */
    entry?: string
    /**
     * Custom import statements injected into the generated client module.
     *
     * String entries are emitted verbatim for backward compatibility.
     * Object entries are generated safely by vitepress-tuck.
     *
     * 向生成的客户端模块注入自定义导入。
     *
     * 字符串项会按原始代码输出以兼容旧行为；
     * 对象项由 vitepress-tuck 安全生成导入语句。
     *
     * @example
     * Import a CSS file / 导入 CSS 文件
     * ```ts
     * {
     *   imports: [{ from: 'vitepress-plugin-xxx/styles/index.css' }],
     * }
     * ```
     */
    imports?: ClientImport[]
    /**
     * Side-effect style imports injected into the generated client module.
     *
     * Shorthand for `{ from: style }` entries in `imports`.
     *
     * 注入到生成客户端模块中的副作用样式导入。
     *
     * 等价于在 `imports` 中写入 `{ from: style }` 的简写。
     *
     * @example
     * ```ts
     * {
     *   styles: ['vitepress-plugin-xxx/style.css'],
     * }
     * ```
     */
    styles?: string[]
    /**
     * Name of the named `enhanceApp` function exported from the client entry.
     * This function is invoked as `await enhanceApp(ctx)` inside
     * `vitepress/theme/index.ts`.
     *
     * 插件客户端入口中导出的具名 `enhanceApp` 函数名。
     * 该函数会在 `vitepress/theme/index.ts` 中通过 `await enhanceApp(ctx)` 调用。
     *
     * - When unset, no `enhanceApp` function is injected / 未设置时，默认不注入 enhanceApp 函数
     * - When `true`, the function name defaults to `enhanceApp` / 设置为 `true` 时，默认函数名为 `enhanceApp`
     * - When a string, that string is used as the function name / 设置为字符串时，函数名为该字符串
     *
     * @example
     * ```ts
     * {
     *   enhance: 'enhanceAppWithXXX',
     * }
     * ```
     */
    enhance?: string | boolean
  }

  /**
   * Component resolvers to be used by `unplugin-vue-components` plugin.
   *
   * String entries resolve from the plugin client entry
   * (`client.entry` or `${name}/client`).
   *
   * 用于 `unplugin-vue-components` 插件的组件解析器。
   *
   * 字符串项会从插件客户端入口（`client.entry` 或 `${name}/client`）解析。
   */
  componentResolver?: ComponentResolver | string[] | (string | ComponentResolver)[]

  /**
   * Additional VitePress config contributed by the plugin.
   *
   * Contributions are merged in plugin order before the user's top-level config,
   * so user configuration takes precedence for overlapping scalar fields.
   * Fields handled by vitepress-tuck itself (markdown, vite, vue, hooks and
   * extends) are intentionally excluded.
   *
   * 插件额外贡献的 VitePress 配置。
   *
   * 按插件顺序合并，并位于用户顶层配置之前，因此重叠的标量字段以用户配置为准。
   * 由 vitepress-tuck 自身处理的字段（markdown、vite、vue、钩子及 extends）被排除。
   */
  config?: Partial<Omit<
    UserConfig,
    'markdown' | 'vite' | 'vue' | 'buildEnd' | 'transformHead' | 'transformHtml' | 'transformPageData' | 'postRender' | 'extends'
  >>

  /**
   * Called once Vite has resolved the final config.
   *
   * This lifecycle hook receives Vite's resolved config, not VitePress's
   * resolved site config. Hooks run sequentially in plugin order and errors are
   * wrapped with the plugin name.
   *
   * 在 Vite 解析完最终配置后调用一次。
   *
   * 该生命周期钩子接收的是 Vite 解析后的配置，而不是 VitePress 解析后的站点配置。
   * 钩子按插件顺序串行执行，错误会附带插件名称。
   */
  configResolved?: (config: ViteResolvedConfig) => Awaitable<void>
}

/**
 * User configuration extension that adds a `plugins` field to VitePress's
 * `UserConfig`.
 *
 * 用户配置扩展，为 VitePress 的 `UserConfig` 新增 `plugins` 字段。
 */
export interface TuckConfig {
  /**
   * List of vitepress-tuck plugins to be processed by `defineConfig`.
   *
   * 由 `defineConfig` 处理的 vitepress-tuck 插件列表。
   */
  plugins?: VitepressPlugin[]

  /**
   * Options for `unplugin-vue-components` plugin.
   *
   * Set to `false` to disable automatic component injection entirely.
   * When omitted, the built-in plugin is only injected if at least one plugin
   * declares `componentResolver`.
   *
   * `unplugin-vue-components` 插件的选项。
   *
   * 设置为 `false` 可完全关闭自动组件注入。
   * 省略时，仅当至少一个插件声明 `componentResolver` 才会注入内置插件。
   *
   * @see - https://github.com/unplugin/unplugin-vue-components
   */
  components?: ComponentsOptions | false
}

/**
 * Registry of plugin options keyed by plugin name.
 *
 * Plugin packages can augment this interface via declaration merging so that
 * `getPluginOptions('vitepress-plugin-xxx')` is typed without a generic
 * argument.
 *
 * 以插件名称为键的插件选项注册表。
 *
 * 插件包可以通过声明合并扩展该接口，使 `getPluginOptions('vitepress-plugin-xxx')`
 * 无需显式传入泛型参数即可获得类型推断。
 *
 * @example
 * ```ts
 * declare module 'vitepress-tuck' {
 *   interface PluginOptionsRegistry {
 *     'vitepress-plugin-mermaid-tuck': MermaidPluginOptions
 *   }
 * }
 * ```
 */
export interface PluginOptionsRegistry {}

/**
 * Read-only metadata describing a registered plugin.
 *
 * 描述已注册插件的只读元信息。
 */
export interface PluginInfo<Options = unknown> {
  /**
   * Plugin name.
   *
   * 插件名称。
   */
  readonly name: string
  /**
   * Plugin execution order.
   *
   * 插件执行顺序。
   */
  readonly enforce?: VitepressPlugin['enforce']
  /**
   * Options shared by the plugin.
   *
   * 插件共享的选项。
   */
  readonly options: Options | undefined
}

/**
 * Internal collection of lifecycle hooks gathered from all plugins.
 *
 * Only defined hooks are collected. Hooks are grouped by their execution
 * strategy: parallel hooks store an array of functions that run concurrently,
 * while sequential hooks store an array of functions that run in order with
 * each receiving the previous result.
 *
 * 从所有插件收集的生命周期钩子集合。
 *
 * 仅收集已定义的钩子。钩子按执行策略分组：并发类钩子存储并发执行的函数数组，
 * 顺序链式类钩子存储按顺序执行的函数数组，每个函数接收上一个的结果。
 */
export interface VitepressPluginHooks {
  /**
   * `buildEnd` hooks, executed in parallel / `buildEnd` 钩子，并发执行
   */
  buildEnd: NonNullable<UserConfig['buildEnd']>[]
  /**
   * `transformHead` hooks, executed in parallel with merged results / `transformHead` 钩子，并发执行并合并结果
   */
  transformHead: NonNullable<UserConfig['transformHead']>[]
  /**
   * `transformHtml` hooks, executed sequentially with chained results / `transformHtml` 钩子，顺序链式执行
   */
  transformHtml: NonNullable<UserConfig['transformHtml']>[]
  /**
   * `transformPageData` hooks, executed sequentially with chained results / `transformPageData` 钩子，顺序链式执行
   */
  transformPageData: NonNullable<UserConfig['transformPageData']>[]
  /**
   * `postRender` hooks, executed sequentially with chained results / `postRender` 钩子，顺序链式执行
   */
  postRender: NonNullable<UserConfig['postRender']>[]
}
