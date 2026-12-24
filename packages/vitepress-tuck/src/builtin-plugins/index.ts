import type { Options as ComponentsOptions } from 'unplugin-vue-components'
import type { VitepressPlugin } from '../types.js'
import type { PluginLifecycleItem } from './plugin-lifecycle.js'
import type { EnhanceOptions } from './virtual-enhance-app.js'
import { autoComponentsPlugin } from './auto-components.js'
import { pluginLifecyclePlugin } from './plugin-lifecycle.js'
import { virtualEnhanceAppPlugin } from './virtual-enhance-app.js'

/**
 * Options for constructing the list of built-in plugins.
 *
 * 构建内置插件列表的选项。
 */
interface BuiltinPluginOptions {
  /**
   * Client-side injection options forwarded to the `virtual:enhance-app` plugin.
   *
   * 转发给 `virtual:enhance-app` 插件的客户端注入选项。
   */
  enhanceApp?: EnhanceOptions

  /**
   * Options for the `unplugin-vue-components` plugin.
   *
   * When omitted, the auto-components plugin is not injected.
   *
   * `unplugin-vue-components` 插件的选项。
   *
   * 省略时不会注入自动组件插件。
   */
  components?: ComponentsOptions

  /**
   * Plugin lifecycle hooks executed during Vite's `configResolved` phase.
   *
   * When empty, the lifecycle built-in plugin is not injected.
   *
   * 在 Vite `configResolved` 阶段执行的插件生命周期钩子。
   *
   * 为空时不会注入生命周期内置插件。
   */
  lifecycle?: PluginLifecycleItem[]
}

/**
 * Returns the list of built-in plugins shipped with vitepress-tuck.
 *
 * The `virtual:enhance-app` Vite plugin is always included. The
 * `auto-components` plugin is only included when component options or plugin
 * resolvers require it, and the lifecycle plugin is only included when at least
 * one plugin declares `configResolved`.
 *
 * 返回 vitepress-tuck 自带的内置插件列表。
 *
 * 始终包含用于客户端代码注入的 `virtual:enhance-app` 插件；仅当需要组件选项或
 * 插件组件解析器时包含 `auto-components`；仅当至少一个插件声明 `configResolved`
 * 时包含生命周期插件。
 *
 * @param options - Options for built-in plugin construction / 内置插件构建选项
 * @returns Array of built-in `VitepressPlugin` instances / 内置 `VitepressPlugin` 实例数组
 */
export function builtinPlugins(options: BuiltinPluginOptions): VitepressPlugin[] {
  const plugins: VitepressPlugin[] = [
    virtualEnhanceAppPlugin(options.enhanceApp),
  ]

  if (options.components)
    plugins.push(autoComponentsPlugin(options.components))

  if (options.lifecycle?.length)
    plugins.push(pluginLifecyclePlugin(options.lifecycle))

  return plugins
}
