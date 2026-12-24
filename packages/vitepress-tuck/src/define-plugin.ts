import type { VitepressPlugin } from './types.js'

/**
 * Defines a VitePress plugin with type inference.
 *
 * Wraps the plugin factory so that the argument passed to it is attached to
 * the returned plugin object as `options`, making it available to other
 * plugins via `getPluginOptions`. When the factory explicitly returns an
 * `options` field, it is preserved as-is.
 *
 * The original plugin object is never mutated; a shallow copy is returned when
 * `options` needs to be attached.
 *
 * 定义 VitePress 插件，提供类型推断。
 *
 * 包装插件工厂，将传入的参数作为 `options` 附加到返回的插件对象上，
 * 使其他插件可以通过 `getPluginOptions` 读取。若工厂显式返回了 `options` 字段，
 * 则保持原样。
 *
 * 不会修改原插件对象；需要附加 `options` 时返回浅拷贝。
 *
 * @param plugin - Plugin factory function returning a `VitepressPlugin` / 返回 `VitepressPlugin` 的插件工厂函数
 * @returns A wrapped plugin factory function / 包装后的插件工厂函数
 * @example
 * ```ts
 * export const myPlugin = definePlugin((options?: MyOptions) => ({
 *   name: 'vitepress-plugin-my',
 *   markdown: { config: (md) => md.use(myMarkdownPlugin) },
 * }))
 *
 * myPlugin({ enabled: true }).options // { enabled: true }
 * ```
 */
export function definePlugin<T>(
  plugin: (options?: T) => VitepressPlugin<T>,
): (options?: T) => VitepressPlugin<T> {
  return (options?: T) => {
    const result = plugin(options)
    return 'options' in result ? result : { ...result, options }
  }
}
