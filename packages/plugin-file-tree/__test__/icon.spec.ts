import MarkdownIt from 'markdown-it'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { findFileIcon, getFileIconCache } from '../src/node/cache.js'
import { fileTreeMarkdownPlugin } from '../src/node/markdown.js'
import { fileTreeVitePlugin } from '../src/node/vite.js'

interface VirtualPluginHooks {
  resolveId?: (id: string) => string | undefined
  load?: (id: string) => Promise<string | undefined>
}

let currentConfig: Record<string, unknown>

beforeEach(() => {
  currentConfig = { root: '', srcDir: '' }
  ;(globalThis as Record<string, unknown>).VITEPRESS_CONFIG = currentConfig
})

afterEach(() => {
  delete (globalThis as Record<string, unknown>).VITEPRESS_CONFIG
})

// =============================================================================
// findFileIcon
// =============================================================================
describe('findFileIcon', () => {
  it('解析文件图标并移除 iconify 前缀', () => {
    const icon = findFileIcon('index.ts', 'file')
    expect(icon?.icon).toBe('file-type-typescript')
    expect(icon?.expandedIcon).toBeUndefined()
  })

  it('解析文件夹图标及展开图标', () => {
    const icon = findFileIcon('src', 'folder')
    expect(icon?.icon).toBe('folder-type-src')
    expect(icon?.expandedIcon).toBe('folder-type-src-opened')
  })

  it('未匹配时回退默认图标', () => {
    expect(findFileIcon('unknown.xyz', 'file')).toMatchObject({ icon: 'default-file' })
    expect(findFileIcon('unknown-folder', 'folder')).toMatchObject({
      icon: 'default-folder',
      expandedIcon: 'default-folder-opened',
    })
  })
})

// =============================================================================
// getFileIconCache
// =============================================================================
describe('getFileIconCache', () => {
  it('同一站点配置返回同一个缓存集合', () => {
    const first = getFileIconCache()
    const second = getFileIconCache()
    expect(first).toBe(second)
  })

  it('不同站点配置使用不同的缓存集合', () => {
    const first = getFileIconCache()
    ;(globalThis as Record<string, unknown>).VITEPRESS_CONFIG = { root: '', srcDir: '/other' }
    const second = getFileIconCache()
    expect(first).not.toBe(second)
  })
})

// =============================================================================
// fileTreeMarkdownPlugin 彩色图标
// =============================================================================
describe('fileTreeMarkdownPlugin colorful icons', () => {
  it('默认不输出图标属性', () => {
    const md = new MarkdownIt()
    md.use(fileTreeMarkdownPlugin)
    const result = md.render('::: file-tree\n- src/\n  - index.ts\n- README.md\n:::')
    expect(result).not.toContain('icon=')
    expect(result).not.toContain('expanded-icon=')
  })

  it('colorful 模式按文件名输出图标并收集到缓存', () => {
    const md = new MarkdownIt()
    md.use(fileTreeMarkdownPlugin, { icon: 'colorful' })
    const result = md.render('::: file-tree\n- src/\n  - index.ts\n- README.md\n:::')

    expect(result).toContain('icon="folder-type-src"')
    expect(result).toContain('icon="file-type-typescript"')
    expect(result).toContain('icon="file-type-readme"')
    expect(result).not.toContain('expanded-icon=')

    const cache = getFileIconCache()
    expect(cache).toBeInstanceOf(Set)
    expect([...cache!]).toEqual(expect.arrayContaining([
      'folder-type-src',
      'file-type-typescript',
      'file-type-readme',
    ]))
  })

  it('colorful 模式启用 expandedIcon 时输出展开图标并收集到缓存', () => {
    const md = new MarkdownIt()
    md.use(fileTreeMarkdownPlugin, { icon: 'colorful', expandedIcon: true })
    const result = md.render('::: file-tree\n- src/\n  - index.ts\n:::')

    expect(result).toContain('icon="folder-type-src"')
    expect(result).toContain('expanded-icon="folder-type-src-opened"')

    const cache = getFileIconCache()
    expect(cache!.has('folder-type-src-opened')).toBe(true)
  })
})

// =============================================================================
// fileTreeVitePlugin
// =============================================================================
describe('fileTreeVitePlugin', () => {
  it('多次调用返回同一个插件实例', () => {
    expect(fileTreeVitePlugin()).toBe(fileTreeVitePlugin())
  })

  it('解析 virtual:file-tree.css 并按缓存生成图标样式', async () => {
    const md = new MarkdownIt()
    md.use(fileTreeMarkdownPlugin, { icon: 'colorful', expandedIcon: true })
    md.render('::: file-tree\n- src/\n  - index.ts\n:::')

    const hooks = fileTreeVitePlugin() as unknown as VirtualPluginHooks
    const resolved = hooks.resolveId?.('virtual:file-tree.css')
    expect(resolved).toBe('\0virtual:file-tree.css')

    const css = await hooks.load!(resolved!)
    expect(css).toContain('.file-icon {')
    expect(css).toContain('.file-icon-file-type-typescript')
    expect(css).toContain('.file-icon-folder-type-src')
    expect(css).toContain('.file-icon-folder-type-src-opened')
    expect(css).toContain('--icon: url(')
  })

  it('忽略无关模块 id', async () => {
    const hooks = fileTreeVitePlugin() as unknown as VirtualPluginHooks
    expect(hooks.resolveId?.('virtual:other.css')).toBeUndefined()
    expect(await hooks.load!('\0virtual:other.css')).toBeUndefined()
  })

  it('未收集图标时仍返回基础样式', async () => {
    const hooks = fileTreeVitePlugin() as unknown as VirtualPluginHooks
    const css = await hooks.load!('\0virtual:file-tree.css')
    expect(css).toContain('.file-icon {')
    expect(css).not.toContain('.file-icon-file-type-')
  })
})
