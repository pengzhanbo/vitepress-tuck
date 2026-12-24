import type { ComponentResolver, Options as ComponentsOptions } from 'unplugin-vue-components'
import type { DefaultTheme, UserConfig } from 'vitepress'
import type { PluginLifecycleItem } from './builtin-plugins/plugin-lifecycle.js'
import type { EnhanceItem } from './builtin-plugins/virtual-enhance-app.js'
import type { PluginRegistry } from './plugin-context.js'
import type { ClientImport, TuckConfig, VitepressPlugin } from './types.js'
import { isString } from '@pengzhanbo/utils'
import { mergeConfig } from 'vitepress'
import { builtinPlugins } from './builtin-plugins/index.js'
import { createHooks, mergePluginHooks } from './hooks.js'
import { activatePluginRegistry, bindPluginContext, createPluginRegistry } from './plugin-context.js'
import { assertPluginNames, dedupeVitePlugins, normalizeClientImports, normalizeComponentResolver, resolveClientEntry, sortPlugins } from './utils.js'

const RESTRICTED_CONFIG_KEYS = new Set([
  'markdown',
  'vite',
  'vue',
  'components',
  'plugins',
  'extends',
  'buildEnd',
  'transformHead',
  'transformHtml',
  'transformPageData',
  'postRender',
])

/**
 * Binds the active plugin registry context to the user's VitePress hooks and
 * markdown hooks without mutating the input config object.
 *
 * 将当前插件注册表上下文绑定到用户的 VitePress 钩子与 markdown 钩子上，
 * 且不修改传入的配置对象。
 *
 * @param userConfig - User VitePress config / 用户 VitePress 配置
 * @param registry - Plugin registry snapshot / 插件注册表快照
 * @returns A new config with bound hooks / 绑定了钩子的新配置
 */
function bindUserHooks<ThemeConfig>(
  userConfig: UserConfig<ThemeConfig>,
  registry: PluginRegistry,
): UserConfig<ThemeConfig> {
  const bound: UserConfig<ThemeConfig> = { ...userConfig }

  if (typeof userConfig.buildEnd === 'function')
    bound.buildEnd = bindPluginContext(registry, userConfig.buildEnd)
  if (typeof userConfig.transformHead === 'function')
    bound.transformHead = bindPluginContext(registry, userConfig.transformHead)
  if (typeof userConfig.transformHtml === 'function')
    bound.transformHtml = bindPluginContext(registry, userConfig.transformHtml)
  if (typeof userConfig.transformPageData === 'function')
    bound.transformPageData = bindPluginContext(registry, userConfig.transformPageData)
  if (typeof userConfig.postRender === 'function')
    bound.postRender = bindPluginContext(registry, userConfig.postRender)

  if (userConfig.markdown) {
    bound.markdown = { ...userConfig.markdown }
    if (typeof userConfig.markdown.config === 'function')
      bound.markdown.config = bindPluginContext(registry, userConfig.markdown.config)
    if (typeof userConfig.markdown.preConfig === 'function')
      bound.markdown.preConfig = bindPluginContext(registry, userConfig.markdown.preConfig)
  }

  return bound
}

/**
 * Defines a VitePress configuration with plugin lifecycle management.
 *
 * This is the core function of vitepress-tuck. It accepts a standard VitePress
 * `UserConfig` extended with a `plugins` field, then processes every plugin to
 * extract client config, lifecycle hooks, and configuration fragments without
 * mutating the input plugin or config objects.
 *
 * Plugin processing order:
 * - Plugins are stably sorted by `enforce` (`pre`, normal, `post`).
 * - Built-in plugins are appended after user plugins.
 * - Plugin `config` contributions are merged in plugin order before the user's
 *   top-level config, so user config takes precedence for overlapping scalars.
 *
 * Hook merging strategy:
 * - **Parallel/concurrent**: `buildEnd` and plugin `transformHead` hooks run
 *   via `Promise.all`; the user hook runs after plugin hooks finish.
 * - **Sequential/chained**: `transformHtml`, `transformPageData` and
 *   `postRender` run in plugin order, with each hook receiving the previous
 *   hook's result; the user hook runs last.
 * - **`markdown.config`**: merged by VitePress's `mergeConfig` in plugin order
 *   before the user's markdown config, preserving markdown-it registration order.
 *
 * The returned config is a standard VitePress `UserConfig`, fully compatible
 * with native VitePress.
 *
 * 定义带插件生命周期管理的 VitePress 配置。
 *
 * 这是 vitepress-tuck 的核心函数。它接收一个扩展了 `plugins` 字段的标准
 * VitePress `UserConfig`，然后处理每个插件，提取客户端配置、生命周期钩子和配置片段，
 * 且不会修改传入的插件对象或配置对象。
 *
 * 插件处理顺序：
 * - 插件按 `enforce`（`pre`、普通、`post`）稳定排序；
 * - 内置插件追加在用户插件之后；
 * - 插件的 `config` 贡献按插件顺序合并，并位于用户顶层配置之前，
 *   因此重叠的标量字段以用户配置为准。
 *
 * 钩子合并策略：
 * - **并发类**：`buildEnd` 与插件 `transformHead` 通过 `Promise.all` 并发执行，
 *   用户钩子在插件钩子完成后执行；
 * - **顺序链式类**：`transformHtml`、`transformPageData`、`postRender` 按插件顺序执行，
 *   每个钩子接收上一个的结果，用户钩子最后执行；
 * - **`markdown.config`**：交由 VitePress 的 `mergeConfig` 按插件顺序、用户配置在后的
 *   方式链式合并，保持 markdown-it 的注册顺序。
 *
 * 返回值为标准 VitePress `UserConfig`，完全兼容原生 VitePress。
 *
 * @param config - VitePress user config with an optional `plugins` field / 带可选 `plugins` 字段的 VitePress 用户配置
 * @returns A standard VitePress `UserConfig` with plugin hooks merged in / 合并了插件钩子的标准 VitePress `UserConfig`
 * @example
 * ```ts
 * import { defineConfig } from 'vitepress-tuck'
 * import { qrcode } from 'vitepress-plugin-qrcode'
 *
 * export default defineConfig({
 *   plugins: [qrcode()],
 *   title: 'My Site',
 *   // standard VitePress options...
 * })
 * ```
 */
export function defineConfig<ThemeConfig = DefaultTheme.Config>(
  config: UserConfig<NoInfer<ThemeConfig>> & TuckConfig,
): UserConfig<NoInfer<ThemeConfig>> {
  const hooks = createHooks()
  const { plugins = [], components, ...userConfig } = config

  let mergedConfig = {} as UserConfig<NoInfer<ThemeConfig>>
  const imports: ClientImport[] = []
  const enhances: EnhanceItem[] = []
  const componentResolvers: ComponentResolver[] = []
  const lifecycleHooks: PluginLifecycleItem[] = []

  const userPlugins = sortPlugins(plugins)
  assertPluginNames(userPlugins)
  const pluginRegistry = createPluginRegistry(userPlugins)
  activatePluginRegistry(pluginRegistry)

  /**
   * Processes one plugin, collecting client descriptors, hooks, resolvers and
   * config fragments into the shared accumulators.
   *
   * 处理单个插件，将客户端描述、钩子、解析器和配置片段收集到共享累加器中。
   *
   * @param plugin - Plugin to process / 待处理插件
   */
  const processPlugin = (plugin: VitepressPlugin) => {
    const {
      name,
      client,
      componentResolver,
      buildEnd,
      transformHead,
      transformHtml,
      transformPageData,
      postRender,
      config: pluginConfig,
      markdown,
      vite,
      vue,
      configResolved,
    } = plugin

    const clientEntry = resolveClientEntry(name, client)

    if (client) {
      if (client.imports?.length || client.styles?.length) {
        imports.push(...normalizeClientImports(name, client.imports, client.styles))
      }

      if (client.enhance) {
        enhances.push({
          moduleName: name,
          entry: clientEntry,
          exportName: isString(client.enhance) ? client.enhance : 'enhanceApp',
          pluginName: name,
        })
      }
    }

    if (componentResolver) {
      componentResolvers.push(...normalizeComponentResolver(clientEntry, componentResolver))
    }

    if (buildEnd)
      hooks.buildEnd.push(bindPluginContext(pluginRegistry, buildEnd))
    if (transformHead)
      hooks.transformHead.push(bindPluginContext(pluginRegistry, transformHead))
    if (transformHtml)
      hooks.transformHtml.push(bindPluginContext(pluginRegistry, transformHtml))
    if (transformPageData)
      hooks.transformPageData.push(bindPluginContext(pluginRegistry, transformPageData))
    if (postRender)
      hooks.postRender.push(bindPluginContext(pluginRegistry, postRender))

    if (configResolved)
      lifecycleHooks.push({ name, hook: bindPluginContext(pluginRegistry, configResolved) })

    const customConfig: Partial<UserConfig> = {}
    if (markdown) {
      const boundMarkdown: NonNullable<UserConfig['markdown']> = { ...markdown }
      if (typeof markdown.config === 'function')
        boundMarkdown.config = bindPluginContext(pluginRegistry, markdown.config)
      if (typeof markdown.preConfig === 'function')
        boundMarkdown.preConfig = bindPluginContext(pluginRegistry, markdown.preConfig)
      customConfig.markdown = boundMarkdown
    }
    if (vite)
      customConfig.vite = { ...vite }
    if (vue)
      customConfig.vue = { ...vue }

    if (Object.keys(customConfig).length)
      mergedConfig = mergeConfig(mergedConfig, customConfig)

    if (pluginConfig) {
      const contribution: Record<string, unknown> = { ...pluginConfig }
      for (const key of RESTRICTED_CONFIG_KEYS)
        delete contribution[key]

      if (Object.keys(contribution).length)
        mergedConfig = mergeConfig(mergedConfig, contribution as Partial<UserConfig>)
    }
  }

  userPlugins.forEach(processPlugin)

  const componentsOptions: ComponentsOptions | undefined = components === false
    ? undefined
    : (components !== undefined || componentResolvers.length > 0)
        ? {
            ...(components ?? {}),
            resolvers: [...(components?.resolvers ?? []), ...componentResolvers],
          }
        : undefined

  const builtinList = builtinPlugins({
    enhanceApp: { imports, enhances },
    components: componentsOptions,
    lifecycle: lifecycleHooks,
  })

  assertPluginNames([...userPlugins, ...builtinList])
  builtinList.forEach(processPlugin)

  mergedConfig = mergeConfig(mergedConfig, bindUserHooks(userConfig, pluginRegistry)) as UserConfig<NoInfer<ThemeConfig>>

  if (mergedConfig.vite?.plugins)
    mergedConfig.vite = { ...mergedConfig.vite, plugins: dedupeVitePlugins(mergedConfig.vite.plugins) }

  mergePluginHooks(hooks, mergedConfig)

  return mergedConfig satisfies UserConfig<NoInfer<ThemeConfig>>
}
