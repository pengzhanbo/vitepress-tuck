import type { Options } from 'unplugin-vue-components'
import Components from 'unplugin-vue-components/vite'
import { definePlugin } from '../define-plugin.js'

/**
 * Built-in plugin wrapping `unplugin-vue-components` for component auto-import.
 *
 * By default it avoids scanning user directories (`dirs: []`) so plugin-provided
 * component resolvers remain opt-in and neutral unless the user configures
 * directories explicitly.
 *
 * 包装 `unplugin-vue-components` 的内置插件，用于组件自动导入。
 *
 * 默认不扫描用户目录（`dirs: []`），避免在用户未显式配置时改变原生行为，
 * 仅按插件提供的组件解析器按需解析。
 */
export const autoComponentsPlugin = definePlugin((options?: Options) => ({
  name: 'auto-components',
  vite: { plugins: [
    Components({
      dts: 'node_modules/.vite/components.d.ts',
      dirs: [],
      include: [/\.vue$/, /\.vue\?vue/, /\.vue\.[tj]sx?\?vue/, /\.md$/, /\.md\?import/],
      ...options,
    }),
  ] },
}))
