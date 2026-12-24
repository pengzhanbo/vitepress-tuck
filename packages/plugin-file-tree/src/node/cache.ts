import type { SiteConfig } from 'vitepress'
import { findFileIcon as rawFindFileIcon } from 'find-file-icon'
import { getVitepressConfig } from 'vitepress-plugin-toolkit'

/**
 * File icon names collected during markdown rendering for a site config.
 *
 * 在 markdown 渲染期间为某个站点配置收集的文件图标名称集合。
 */
export type FileIconCacheItem = Set<string>

/**
 * File icon cache keyed by resolved VitePress site config.
 *
 * 以解析后的 VitePress 站点配置为键的文件图标缓存。
 */
export const cache = new WeakMap<SiteConfig, FileIconCacheItem>()

/**
 * Get file icon cache for current vitepress config
 *
 * 获取当前 vitepress 配置的文件图标缓存
 *
 * @returns file icon cache / 文件图标缓存
 */
export function getFileIconCache(): FileIconCacheItem | null {
  const key = getVitepressConfig()

  if (!cache.has(key))
    cache.set(key, new Set())

  return cache.get(key)!
}

/**
 * Find file icon by filename and type
 *
 * 查找文件图标，根据文件名和类型
 *
 * @param filename - filename to find icon for / 要查找图标的文件名
 * @param type - file or folder / 文件或文件夹
 * @returns icon name and expanded icon name / 图标名称和展开图标名称
 */
export function findFileIcon(filename: string, type: 'file' | 'folder'): { icon: string, expandedIcon?: string } | undefined {
  const icon = rawFindFileIcon(filename, type)
  if (!icon)
    return
  const name = icon.name.replace('vscode-icons:', '')
  return { icon: name, expandedIcon: type === 'folder' ? `${name}-opened` : undefined }
}
