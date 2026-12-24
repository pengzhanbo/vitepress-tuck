import MarkdownIt from 'markdown-it'
import { getFileIconCache } from 'vitepress-plugin-file-tree'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { codeTreeMarkdownPlugin } from '../src/node/markdown.js'

beforeEach(() => {
  ;(globalThis as Record<string, unknown>).VITEPRESS_CONFIG = { root: '', srcDir: '' }
})

afterEach(() => {
  delete (globalThis as Record<string, unknown>).VITEPRESS_CONFIG
})

describe('codeTreeMarkdownPlugin colorful icons', () => {
  it('默认不输出图标属性', () => {
    const md = new MarkdownIt()
    md.use(codeTreeMarkdownPlugin)
    const result = md.render('::: code-tree\n\n```ts [src/index.ts]\nconst a = 1\n```\n\n:::')
    expect(result).not.toContain('icon=')
    expect(result).not.toContain('expanded-icon=')
  })

  it('colorful 模式按路径输出图标并收集到缓存', () => {
    const md = new MarkdownIt()
    md.use(codeTreeMarkdownPlugin, { icon: 'colorful', expandedIcon: true })
    const result = md.render('::: code-tree\n\n```ts [src/index.ts]\nconst a = 1\n```\n\n:::')

    expect(result).toContain('icon="folder-type-src"')
    expect(result).toContain('expanded-icon="folder-type-src-opened"')
    expect(result).toContain('icon="file-type-typescript"')

    const cache = getFileIconCache()
    expect(cache).toBeInstanceOf(Set)
    expect([...cache!]).toEqual(expect.arrayContaining([
      'folder-type-src',
      'folder-type-src-opened',
      'file-type-typescript',
    ]))
  })
})
