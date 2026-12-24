import type { UserConfig } from 'vitepress'
import { describe, expect, it } from 'vitest'
import { defineConfig, definePlugin, getPluginOptions, getPlugins, hasPlugin } from '../src/index'

function getLifecyclePlugin(config: UserConfig): any {
  return ((config.vite?.plugins ?? []) as any[]).flat(Infinity).filter(Boolean).find(item => item?.name === 'vitepress-tuck:lifecycle')
}

describe('plugin options sharing', () => {
  it('should share options attached by definePlugin', () => {
    interface MyOptions { enabled: boolean }
    const producer = definePlugin((_options?: MyOptions) => ({
      name: 'producer-plugin',
      markdown: { config: () => {} },
    }))

    const options = { enabled: true }
    defineConfig({ plugins: [producer(options)] })

    expect(hasPlugin('producer-plugin')).toBe(true)
    expect(getPluginOptions<MyOptions>('producer-plugin')).toBe(options)

    const plugins = getPlugins()
    expect(plugins).toHaveLength(1)
    expect(plugins[0].name).toBe('producer-plugin')
    expect(plugins[0].options).toBe(options)
  })

  it('should respect explicit options returned by the factory', () => {
    const producer = definePlugin((options?: { count?: number }) => ({
      name: 'normalized-plugin',
      options: { count: options?.count ?? 10 },
    }))

    defineConfig({ plugins: [producer()] })
    expect(getPluginOptions('normalized-plugin')).toEqual({ count: 10 })
  })

  it('should support plugins that declare options without definePlugin', () => {
    defineConfig({
      plugins: [{
        name: 'plain-plugin',
        options: { plain: true },
      }],
    })
    expect(getPluginOptions('plain-plugin')).toEqual({ plain: true })
  })

  it('should distinguish absent plugins from plugins without options', () => {
    const producer = definePlugin(() => ({ name: 'no-options-plugin' }))
    defineConfig({ plugins: [producer()] })

    expect(hasPlugin('no-options-plugin')).toBe(true)
    expect(getPluginOptions('no-options-plugin')).toBeUndefined()
    expect(hasPlugin('missing-plugin')).toBe(false)
    expect(getPluginOptions('missing-plugin')).toBeUndefined()
  })

  it('should return plugins sorted by enforce and exclude builtin plugins', () => {
    const make = (name: string, enforce?: 'pre' | 'post') => definePlugin(() => ({
      name,
      enforce,
      options: { name },
    }))()
    defineConfig({
      plugins: [make('post-plugin', 'post'), make('pre-plugin', 'pre'), make('normal-plugin')],
    })
    expect(getPlugins().map(item => item.name)).toEqual(['pre-plugin', 'normal-plugin', 'post-plugin'])
    expect(hasPlugin('virtual-enhance-app')).toBe(false)
  })

  it('should allow reading other options in markdown.config regardless of plugin order', () => {
    const captured: unknown[] = []
    const producer = definePlugin((_options?: { token: string }) => ({
      name: 'md-producer',
      enforce: 'post',
      markdown: { config: () => {} },
    }))
    const consumer = definePlugin(() => ({
      name: 'md-consumer',
      markdown: {
        config: () => {
          captured.push(getPluginOptions<{ token: string }>('md-producer'))
        },
      },
    }))

    const options = { token: 'abc' }
    const config = defineConfig({
      plugins: [consumer(), producer(options)],
    })
    config.markdown!.config!({} as any)
    expect(captured).toEqual([options])
  })

  it('should allow reading options in async hooks and user hooks', async () => {
    const captured: unknown[] = []
    const producer = definePlugin((options?: { value: number }) => ({
      name: 'hook-producer',
      options,
      transformHead: async () => {
        await Promise.resolve()
        captured.push(getPluginOptions<{ value: number }>('hook-producer'))
        return []
      },
      configResolved: async () => {
        await Promise.resolve()
        captured.push(getPluginOptions<{ value: number }>('hook-producer'))
      },
    }))

    const config = defineConfig({
      plugins: [producer({ value: 1 })],
      transformHead: async () => {
        await Promise.resolve()
        captured.push(getPluginOptions<{ value: number }>('hook-producer'))
        return []
      },
    })

    await config.transformHead!({} as any)
    const lifecycle = getLifecyclePlugin(config)
    expect(lifecycle).toBeDefined()
    await lifecycle.configResolved({ command: 'build' })
    expect(captured).toEqual([{ value: 1 }, { value: 1 }, { value: 1 }])
  })

  it('should bind user hooks to their own config context', async () => {
    const makeConfig = (value: string) => defineConfig({
      plugins: [definePlugin((_options?: { value: string }) => ({
        name: 'shared-plugin',
        transformHtml: async (code: string) => {
          const options = getPluginOptions<{ value: string }>('shared-plugin')
          return `${code}-${options?.value}`
        },
      }))({ value })],
      transformHtml: async (code: string) => {
        const options = getPluginOptions<{ value: string }>('shared-plugin')
        return `${code}-user-${options?.value}`
      },
    })

    const first = makeConfig('first')
    const second = makeConfig('second')

    expect(await first.transformHtml!('html', 'id', {} as any)).toBe('html-first-user-first')
    expect(await second.transformHtml!('html', 'id', {} as any)).toBe('html-second-user-second')
  })

  it('should isolate plugin hook context across defineConfig calls', async () => {
    const captured: unknown[] = []
    const makePlugin = (value: string) => definePlugin((_options?: { value: string }) => ({
      name: 'isolated-plugin',
      markdown: {
        config: () => {
          captured.push(getPluginOptions<{ value: string }>('isolated-plugin'))
        },
      },
      transformHtml: async (code: string) => `${code}-${getPluginOptions<{ value: string }>('isolated-plugin')?.value}`,
      configResolved: () => {
        captured.push(getPluginOptions<{ value: string }>('isolated-plugin'))
      },
    }))({ value })

    const firstPlugin = makePlugin('first')
    const secondPlugin = makePlugin('second')

    const first = defineConfig({ plugins: [firstPlugin] })
    const second = defineConfig({ plugins: [secondPlugin] })

    expect(await first.transformHtml!('html', 'id', {} as any)).toBe('html-first')
    expect(await second.transformHtml!('html', 'id', {} as any)).toBe('html-second')

    first.markdown!.config!({} as any)
    expect(captured).toEqual([{ value: 'first' }])

    await getLifecyclePlugin(first).configResolved({ command: 'build' })
    expect(captured).toEqual([{ value: 'first' }, { value: 'first' }])
  })

  it('should fall back to the latest defineConfig registry outside hook context', () => {
    const producer = definePlugin((options?: { value: string }) => ({
      name: 'fallback-plugin',
      options,
    }))

    defineConfig({ plugins: [producer({ value: 'first' })] })
    expect(getPluginOptions('fallback-plugin')).toEqual({ value: 'first' })

    defineConfig({ plugins: [producer({ value: 'second' })] })
    expect(getPluginOptions('fallback-plugin')).toEqual({ value: 'second' })
  })

  it('should not leak plugin options into the returned VitePress config', () => {
    const producer = definePlugin((options?: { secret: string }) => ({
      name: 'leak-check-plugin',
      options,
    }))
    const config = defineConfig({
      plugins: [producer({ secret: 'value' })],
      title: 'Test',
    })
    expect(config).not.toHaveProperty('options')
    expect(config).not.toHaveProperty('plugins')
    expect(config.title).toBe('Test')
  })
})
