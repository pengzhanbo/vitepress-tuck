import type { Awaitable } from '@pengzhanbo/utils'
import type { ViteResolvedConfig } from '../types.js'
import { definePlugin } from '../define-plugin.js'

/**
 * A single plugin lifecycle hook collected for the Vite `configResolved` phase.
 *
 * 收集到 Vite `configResolved` 阶段的单个插件生命周期钩子。
 */
export interface PluginLifecycleItem {
  /**
   * Plugin name used in error messages.
   *
   * 用于错误信息的插件名称。
   */
  name: string
  /**
   * Hook implementation receiving the resolved Vite config.
   *
   * 接收 Vite 解析后配置的钩子实现。
   */
  hook: (config: ViteResolvedConfig) => Awaitable<void>
}

/**
 * Built-in plugin that invokes plugin `configResolved` hooks sequentially after
 * Vite resolves the final configuration.
 *
 * 内置插件，在 Vite 解析完最终配置后按顺序调用插件的 `configResolved` 钩子。
 *
 * @param items - Lifecycle hooks to execute / 待执行的生命周期钩子
 * @returns A built-in `VitepressPlugin` / 内置 `VitepressPlugin`
 */
export const pluginLifecyclePlugin = definePlugin((items: PluginLifecycleItem[] = []) => ({
  name: 'vitepress-tuck:lifecycle',
  vite: {
    plugins: [{
      name: 'vitepress-tuck:lifecycle',
      async configResolved(config) {
        for (const item of items) {
          try {
            await item.hook(config)
          }
          catch (error) {
            throw new Error(`[vitepress-tuck] configResolved failed for plugin "${item.name}"`, { cause: error })
          }
        }
      },
    }],
  },
}))
