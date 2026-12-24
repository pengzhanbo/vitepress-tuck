import type { Plugin } from 'vitepress'
import { getIconsCSS } from '@iconify/utils'
import { attempt } from '@pengzhanbo/utils'
import { getFileIconCache } from './cache.js'

let pluginInstance: Plugin | undefined

/**
 * Creates a Vite plugin that serves the virtual `virtual:file-tree.css`
 * module containing CSS for all collected file icons.
 *
 * 创建用于提供虚拟模块 `virtual:file-tree.css` 的 Vite 插件，
 * 该模块包含已收集的所有文件图标样式。
 *
 * Resolves the optional `@iconify-json/vscode-icons` dependency; when missing,
 * an error is logged and a no-op plugin is returned. The returned plugin
 * instance is cached and shared across calls so plugins that depend on file
 * icons reuse the same Vite plugin instead of registering duplicates.
 *
 * 解析可选依赖 `@iconify-json/vscode-icons`；缺失时输出错误日志并返回空操作插件。
 * 返回的插件实例会被缓存并在调用间共享，使依赖文件图标的插件复用同一个 Vite 插件，
 * 避免重复注册。
 *
 * @returns A shared Vite plugin / 共享的 Vite 插件实例
 */
export function fileTreeVitePlugin(): Plugin {
  if (pluginInstance)
    return pluginInstance

  const moduleId = 'virtual:file-tree.css'
  const resolveId = `\0${moduleId}`

  const [err, resolved] = attempt(() => import.meta.resolve('@iconify-json/vscode-icons'))
  const isExists = err ? false : !!resolved
  if (!isExists) {
    console.error('[vitepress-plugin-file-tree] vscode-icons not found, please install it first')
    pluginInstance = { name: 'vitepress-plugin-file-tree' }
    return pluginInstance
  }

  pluginInstance = {
    name: 'vitepress-plugin-file-tree',

    resolveId(id) {
      if (id === moduleId)
        return resolveId
    },
    async load(id) {
      if (id === resolveId) {
        const cache = getFileIconCache()
        if (!cache)
          return ':root {}'
        const { icons } = await import('@iconify-json/vscode-icons')
        return getIconsCSS(icons, [...cache], {
          commonSelector: '.file-icon',
          iconSelector: '.file-icon-{name}',
          mode: 'background',
          varName: 'icon',
        })
      }
    },
  }
  return pluginInstance
}
