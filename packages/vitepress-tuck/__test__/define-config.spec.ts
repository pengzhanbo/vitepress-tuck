import type { ComponentResolver, ComponentResolverObject } from 'unplugin-vue-components'
import type { UserConfig } from 'vitepress'
import { describe, expect, it } from 'vitest'
import { defineConfig, definePlugin } from '../src/index'
import { normalizeClientImports, normalizeComponentResolver } from '../src/utils'

function getVitePlugins(config: UserConfig): any[] {
  return ((config.vite?.plugins ?? []) as any[]).flat(Infinity).filter(Boolean)
}

function getVirtualEnhanceCode(config: UserConfig): string {
  const plugin = getVitePlugins(config).find(item => item?.name === 'virtual-enhance-app')
  expect(plugin).toBeDefined()
  const resolvedId = plugin.resolveId('virtual:enhance-app')
  return plugin.load(resolvedId) as string
}

function hasAutoComponents(config: UserConfig): boolean {
  return getVitePlugins(config).some(item => item?.name === 'unplugin-vue-components')
}

function getLifecyclePlugin(config: UserConfig): any {
  return getVitePlugins(config).find(item => item?.name === 'vitepress-tuck:lifecycle')
}

// ============================================================
// defineConfig: basic behavior
// ============================================================

describe('defineConfig', () => {
  it('should return a valid config with no plugins', () => {
    const config = defineConfig({
      title: 'My Site',
      description: 'Test',
    })
    expect(config.title).toBe('My Site')
    expect(config.description).toBe('Test')
  })

  it('should not wrap any hooks when no plugins provide hooks', () => {
    const config = defineConfig({ title: 'Test' })
    expect(config.buildEnd).toBeUndefined()
    expect(config.transformHead).toBeUndefined()
    expect(config.transformHtml).toBeUndefined()
    expect(config.transformPageData).toBeUndefined()
    expect(config.postRender).toBeUndefined()
    expect(config.markdown?.config).toBeUndefined()
  })

  it('should preserve user hook behavior when plugins provide no hooks', async () => {
    const userBuildEnd = async () => {}
    const userTransformHtml = async (code: string) => code
    const config = defineConfig({
      plugins: [definePlugin(() => ({ name: 'no-hooks' }))()],
      buildEnd: userBuildEnd,
      transformHtml: userTransformHtml,
    })

    expect(config.buildEnd).toBeDefined()
    expect(config.transformHtml).toBeDefined()
    await expect(config.buildEnd!({} as any)).resolves.toBeUndefined()
    expect(await config.transformHtml!('html', 'id', {} as any)).toBe('html')
  })

  it('should merge plugin vite configuration', () => {
    const plugin = definePlugin(() => ({
      name: 'test-vite-plugin',
      vite: {
        ssr: { noExternal: ['my-lib'] },
      },
    }))

    const config = defineConfig({
      plugins: [plugin()],
    })

    expect(config.vite).toBeDefined()
    expect(config.vite?.ssr?.noExternal).toContain('my-lib')
  })

  it('should merge vite configuration from multiple plugins and user config', () => {
    const plugin1 = definePlugin(() => ({
      name: 'plugin-1',
      vite: { ssr: { noExternal: ['lib-a'] } },
    }))
    const plugin2 = definePlugin(() => ({
      name: 'plugin-2',
      vite: { ssr: { noExternal: ['lib-b'] } },
    }))

    const config = defineConfig({
      plugins: [plugin1(), plugin2()],
      vite: { ssr: { noExternal: ['user-lib'] } },
    })

    expect(config.vite?.ssr?.noExternal).toEqual(
      expect.arrayContaining(['lib-a', 'lib-b', 'user-lib']),
    )
  })

  it('should dedupe duplicate vite plugin references across plugins and user config', () => {
    const shared = { name: 'shared-vite-plugin' }
    const plugin1 = definePlugin(() => ({
      name: 'plugin-1',
      vite: { plugins: [shared as any] },
    }))
    const plugin2 = definePlugin(() => ({
      name: 'plugin-2',
      vite: { plugins: [shared as any] },
    }))

    const config = defineConfig({
      plugins: [plugin1(), plugin2()],
      vite: { plugins: [shared as any] },
    })

    const plugins = getVitePlugins(config)
    expect(plugins.filter(item => item.name === 'shared-vite-plugin')).toHaveLength(1)
    expect(plugins.find(item => item.name === 'shared-vite-plugin')).toBe(shared)
  })

  it('should keep distinct vite plugins with the same name', () => {
    const first = { name: 'same-name-vite-plugin' }
    const second = { name: 'same-name-vite-plugin' }
    const plugin1 = definePlugin(() => ({
      name: 'plugin-1',
      vite: { plugins: [first as any] },
    }))
    const plugin2 = definePlugin(() => ({
      name: 'plugin-2',
      vite: { plugins: [second as any] },
    }))

    const config = defineConfig({ plugins: [plugin1(), plugin2()] })

    const plugins = getVitePlugins(config)
    expect(plugins.filter(item => item.name === 'same-name-vite-plugin')).toHaveLength(2)
  })

  it('should merge plugin markdown configuration without extracting config', () => {
    const plugin = definePlugin(() => ({
      name: 'test-md-plugin',
      markdown: {
        config: (_md: any) => {},
        lineNumbers: true,
      },
    }))

    const config = defineConfig({
      plugins: [plugin()],
    })

    expect(config.markdown?.lineNumbers).toBe(true)
    expect(typeof config.markdown?.config).toBe('function')
  })

  it('should execute markdown.config hooks sequentially: plugins then user', async () => {
    const order: string[] = []
    const pluginA = definePlugin(() => ({
      name: 'md-a',
      markdown: {
        config: async () => {
          await new Promise(resolve => setTimeout(resolve, 10))
          order.push('a')
        },
      },
    }))
    const pluginB = definePlugin(() => ({
      name: 'md-b',
      markdown: {
        config: async () => {
          await Promise.resolve()
          order.push('b')
        },
      },
    }))

    const config = defineConfig({
      plugins: [pluginB(), pluginA()],
      markdown: {
        config: async () => {
          order.push('user')
        },
      },
    })

    const md = {} as any
    await config.markdown!.config!(md)
    expect(order).toEqual(['b', 'a', 'user'])
  })

  it('should preserve markdown preConfig ordering across plugins and user', async () => {
    const order: string[] = []
    const plugin = definePlugin(() => ({
      name: 'md-pre-plugin',
      markdown: {
        preConfig: async () => { order.push('plugin') },
      },
    }))
    const config = defineConfig({
      plugins: [plugin()],
      markdown: {
        preConfig: async () => { order.push('user') },
      },
    })

    await config.markdown!.preConfig!({} as any)
    expect(order).toEqual(['plugin', 'user'])
  })

  it('should collect hooks from plugins and preserve hook types', () => {
    const pluginA = definePlugin(() => ({
      name: 'plugin-a',
      buildEnd: async () => {},
      transformHtml: async (code: string) => code,
    }))
    const pluginB = definePlugin(() => ({
      name: 'plugin-b',
      transformHead: async () => [['link', { rel: 'stylesheet', href: '/style.css' }] as any],
      postRender: async (ctx: any) => ctx,
    }))
    const pluginC = definePlugin(() => ({
      name: 'plugin-c',
      transformPageData: async (data: any) => data,
    }))

    const config = defineConfig({
      plugins: [pluginA(), pluginB(), pluginC()],
    })

    expect(config.buildEnd).toBeDefined()
    expect(config.transformHtml).toBeDefined()
    expect(config.transformHead).toBeDefined()
    expect(config.postRender).toBeDefined()
    expect(config.transformPageData).toBeDefined()
  })

  it('should merge user vue config with plugin vue config', () => {
    const plugin = definePlugin(() => ({
      name: 'test-vue-plugin',
      vue: {
        template: {
          compilerOptions: { isCustomElement: (tag: string) => tag.startsWith('x-') },
        },
      },
    }))
    const config = defineConfig({
      plugins: [plugin()],
      vue: {
        template: {
          compilerOptions: { whitespace: 'preserve' as const },
        },
      },
    })

    expect(config.vue).toBeDefined()
  })

  // ---- hook chaining ----

  it('should chain transformHtml hooks in plugin order with user last', async () => {
    const order: string[] = []
    const plugin1 = definePlugin(() => ({
      name: 'test-html-1',
      transformHtml: async (code: string) => {
        order.push('plugin1')
        return `${code}-1`
      },
    }))
    const plugin2 = definePlugin(() => ({
      name: 'test-html-2',
      transformHtml: async (code: string) => {
        order.push('plugin2')
        return `${code}-2`
      },
    }))
    const config = defineConfig({
      plugins: [plugin1(), plugin2()],
      transformHtml: async (code: string) => {
        order.push('user')
        return `${code}-user`
      },
    })

    const result = await config.transformHtml!('html', 'index.html', {} as any)
    expect(order).toEqual(['plugin1', 'plugin2', 'user'])
    expect(result).toBe('html-1-2-user')
  })

  it('should chain transformPageData hooks and merge user result', async () => {
    const plugin = definePlugin(() => ({
      name: 'test-page-data',
      transformPageData: async (pageData: any) => ({ ...pageData, plugin: true }),
    }))
    const config = defineConfig({
      plugins: [plugin()],
      transformPageData: async (pageData: any) => ({ ...pageData, user: true }),
    })

    const result: any = await config.transformPageData!({ title: 'Test' } as any, { siteConfig: {} } as any)
    expect(result.plugin).toBe(true)
    expect(result.user).toBe(true)
    expect(result.title).toBe('Test')
  })

  it('should merge transformHead results in plugin order with user last', async () => {
    const pluginA = definePlugin(() => ({
      name: 'head-a',
      transformHead: async () => [['meta', { name: 'a', content: '1' }] as any],
    }))
    const pluginB = definePlugin(() => ({
      name: 'head-b',
      transformHead: async () => [['meta', { name: 'b', content: '2' }] as any],
    }))
    const config = defineConfig({
      plugins: [pluginA(), pluginB()],
      transformHead: async () => [['meta', { name: 'user', content: 'u' }] as any],
    })

    const result: any = await config.transformHead!({} as any)
    expect(result.map((item: any) => item[1]?.name)).toEqual(['a', 'b', 'user'])
  })

  it('should chain postRender hooks and run user last', async () => {
    const order: string[] = []
    const plugin = definePlugin(() => ({
      name: 'test-post-render',
      postRender: async (ctx: any) => {
        order.push('plugin')
        return { ...ctx, plugin: true }
      },
    }))
    const config = defineConfig({
      plugins: [plugin()],
      postRender: async (ctx: any) => {
        order.push('user')
        return { ...ctx, user: true }
      },
    })

    const result: any = await config.postRender!({ content: 'x' } as any)
    expect(order).toEqual(['plugin', 'user'])
    expect(result).toEqual({ content: 'x', plugin: true, user: true })
  })

  // ---- immutability and idempotence ----

  it('should not mutate plugin objects and should be idempotent across calls', async () => {
    const order: string[] = []
    const plugin = definePlugin(() => ({
      name: 'reusable-plugin',
      markdown: {
        config: () => { order.push('plugin') },
        lineNumbers: true,
      },
      componentResolver: ['ReusableComp'],
    }))

    const pluginInstance = plugin()
    const originalMarkdownConfig = pluginInstance.markdown!.config
    const first = defineConfig({
      plugins: [pluginInstance],
      markdown: { config: () => { order.push('user-first') } },
    })
    expect(pluginInstance.markdown!.config).toBe(originalMarkdownConfig)
    expect(pluginInstance.markdown!.lineNumbers).toBe(true)

    const second = defineConfig({ plugins: [pluginInstance] })
    await second.markdown!.config!({} as any)
    expect(order).toEqual(['plugin'])

    await first.markdown!.config!({} as any)
    expect(order).toEqual(['plugin', 'plugin', 'user-first'])
  })

  it('should not mutate plugin markdown object when no user markdown config exists', () => {
    const plugin = definePlugin(() => ({
      name: 'single-markdown-plugin',
      markdown: {
        config: () => {},
        lineNumbers: true,
      },
    }))()
    const originalConfig = plugin.markdown!.config
    defineConfig({ plugins: [plugin] })
    expect(plugin.markdown!.config).toBe(originalConfig)
  })

  it('should handle frozen plugins and frozen config objects', () => {
    const plugin = Object.freeze({
      name: 'frozen-plugin',
      markdown: Object.freeze({
        config: () => {},
        lineNumbers: true,
      }),
      vite: Object.freeze({ ssr: Object.freeze({ noExternal: ['frozen-lib'] }) }),
    })
    const config = Object.freeze({
      title: 'Frozen',
      plugins: Object.freeze([plugin]) as any,
    })
    expect(() => defineConfig(config)).not.toThrow()
  })

  it('should not mutate user components config or resolvers array', () => {
    const resolvers: ComponentResolver[] = []
    const components = { resolvers, dirs: ['src/components'] }
    const plugin = definePlugin(() => ({
      name: 'resolver-plugin',
      componentResolver: ['CompA', 'CompB'],
    }))()

    const config = defineConfig({
      plugins: [plugin],
      components,
    })

    expect(resolvers).toEqual([])
    expect(components.dirs).toEqual(['src/components'])
    expect(hasAutoComponents(config)).toBe(true)
  })

  it('should not leak hooks between configs when reusing plugin instance', async () => {
    const order: string[] = []
    const plugin = definePlugin(() => ({
      name: 'leak-plugin',
      markdown: {
        config: () => { order.push('plugin') },
      },
    }))()

    defineConfig({
      plugins: [plugin],
      markdown: { config: () => { order.push('user-first') } },
    })
    const second = defineConfig({ plugins: [plugin] })
    await second.markdown!.config!({} as any)
    expect(order).toEqual(['plugin'])
  })

  // ---- component resolver / auto components ----

  it('should inject auto-components when a plugin declares componentResolver', () => {
    const plugin = definePlugin(() => ({
      name: 'test-resolver-plugin',
      componentResolver: ['MyComponent', 'OtherComponent'],
    }))
    const config = defineConfig({ plugins: [plugin()] })
    expect(hasAutoComponents(config)).toBe(true)
  })

  it('should not inject auto-components when no plugin uses componentResolver', () => {
    const config = defineConfig({
      plugins: [definePlugin(() => ({ name: 'plain-plugin' }))()],
    })
    expect(hasAutoComponents(config)).toBe(false)
  })

  it('should inject auto-components when user provides components options', () => {
    const config = defineConfig({
      components: { dirs: ['src/components'] },
    })
    expect(hasAutoComponents(config)).toBe(true)
  })

  it('should allow disabling auto-components with components: false', () => {
    const plugin = definePlugin(() => ({
      name: 'disabled-resolver-plugin',
      componentResolver: ['CompA'],
    }))
    const config = defineConfig({
      plugins: [plugin()],
      components: false,
    })
    expect(hasAutoComponents(config)).toBe(false)
  })

  it('should normalize string[] componentResolver using the default client entry', () => {
    const resolvers = normalizeComponentResolver('test-resolver-fn/client', ['CompA', 'CompB'])
    expect(resolvers).toHaveLength(1)
    const resolver = resolvers[0] as ComponentResolverObject
    expect(resolver.type).toBe('component')
    expect((resolver as any).resolve('CompA')).toEqual({ name: 'CompA', from: 'test-resolver-fn/client' })
    expect((resolver as any).resolve('UnknownComponent')).toBeUndefined()
  })

  it('should support custom componentResolver objects', () => {
    const customResolver: ComponentResolver = {
      type: 'component',
      resolve: (name: string) => {
        if (name === 'CustomComp')
          return { name: 'CustomComp', from: 'my-lib' }
      },
    }
    const plugin = definePlugin(() => ({
      name: 'test-resolver-obj-plugin',
      componentResolver: customResolver,
    }))
    const config = defineConfig({ plugins: [plugin()] })
    expect(hasAutoComponents(config)).toBe(true)
  })

  // ---- client injection ----

  it('should generate virtual enhance code with default client entry', () => {
    const plugin = definePlugin(() => ({
      name: 'test-client-plugin',
      client: { enhance: 'enhanceAppWithTest' },
    }))
    const config = defineConfig({ plugins: [plugin()] })
    const code = getVirtualEnhanceCode(config)
    expect(code).toContain('// plugin: test-client-plugin')
    expect(code).toContain('import { enhanceAppWithTest as enhanceAppWithTest$0 } from "test-client-plugin/client"')
    expect(code).toContain('await enhanceAppWithTest$0(ctx)')
  })

  it('should use custom client.entry for enhance and component resolver', () => {
    const plugin = definePlugin(() => ({
      name: 'display-name',
      client: {
        entry: 'actual-package/custom-client',
        enhance: true,
      },
      componentResolver: ['CompA'],
    }))
    const config = defineConfig({ plugins: [plugin()] })
    const code = getVirtualEnhanceCode(config)
    expect(code).toContain('from "actual-package/custom-client"')
    expect(code).toContain('// plugin: display-name')

    const resolvers = normalizeComponentResolver('actual-package/custom-client', ['CompA'])
    expect((resolvers[0] as any).resolve('CompA')).toEqual({ name: 'CompA', from: 'actual-package/custom-client' })
  })

  it('should generate structured imports and styles with legacy raw string support', () => {
    const plugin = definePlugin(() => ({
      name: 'imports-plugin',
      client: {
        imports: [
          'import "legacy.css"',
          { from: 'some-pkg/style.css' },
          { from: 'some-pkg/client', name: 'setup' },
        ],
        styles: ['style-a.css', 'style-a.css'],
      },
    }))
    const config = defineConfig({ plugins: [plugin()] })
    const code = getVirtualEnhanceCode(config)
    expect(code).toContain('import "legacy.css"')
    expect(code).toContain('import "some-pkg/style.css"')
    expect(code).toContain('import { setup } from "some-pkg/client"')
    expect(code.match(/import "style-a\.css"/g)).toHaveLength(1)
  })

  it('should deduplicate imports across plugins', () => {
    const pluginA = definePlugin(() => ({
      name: 'imports-a',
      client: { styles: ['shared.css'] },
    }))
    const pluginB = definePlugin(() => ({
      name: 'imports-b',
      client: { styles: ['shared.css'], imports: [{ from: 'shared.css' }] },
    }))
    const config = defineConfig({ plugins: [pluginA(), pluginB()] })
    const code = getVirtualEnhanceCode(config)
    expect(code.match(/import "shared\.css"/g)).toHaveLength(1)
  })

  it('should throw on empty or duplicate plugin names', () => {
    expect(() => defineConfig({
      plugins: [definePlugin(() => ({ name: '' }))()],
    })).toThrow('Plugin name must be a non-empty string')

    expect(() => defineConfig({
      plugins: [definePlugin(() => ({ name: '   ' }))()],
    })).toThrow('Plugin name must be a non-empty string')

    const plugin = (name: string) => definePlugin(() => ({ name }))()
    expect(() => defineConfig({
      plugins: [plugin('dup'), plugin('dup')],
    })).toThrow('Duplicate plugin name: "dup"')
  })

  it('should reject user plugin names colliding with builtin plugins', () => {
    expect(() => defineConfig({
      plugins: [definePlugin(() => ({ name: 'virtual-enhance-app' }))()],
    })).toThrow('Duplicate plugin name: "virtual-enhance-app"')
  })

  it('should reject invalid client.entry values', () => {
    const plugin = definePlugin(() => ({
      name: 'bad-entry-plugin',
      client: { entry: '   ', enhance: true },
    }))
    expect(() => defineConfig({ plugins: [plugin()] })).toThrow('invalid client.entry')
  })

  // ---- enforce ordering ----

  it('should order plugins by enforce: pre, normal, post', async () => {
    const order: string[] = []
    const make = (name: string, enforce?: 'pre' | 'post') => definePlugin(() => ({
      name,
      enforce,
      transformHtml: async (code: string) => {
        order.push(name)
        return code
      },
    }))()
    const config = defineConfig({
      plugins: [make('post-plugin', 'post'), make('normal-plugin'), make('pre-plugin', 'pre')],
    })
    await config.transformHtml!('html', 'id', {} as any)
    expect(order).toEqual(['pre-plugin', 'normal-plugin', 'post-plugin'])
  })

  it('should order client enhance calls by enforce', () => {
    const make = (name: string, enforce?: 'pre' | 'post') => definePlugin(() => ({
      name,
      enforce,
      client: { enhance: true },
    }))()
    const config = defineConfig({
      plugins: [make('post-plugin', 'post'), make('pre-plugin', 'pre')],
    })
    const code = getVirtualEnhanceCode(config)
    expect(code.indexOf('// plugin: pre-plugin')).toBeLessThan(code.indexOf('// plugin: post-plugin'))
  })

  // ---- config contribution ----

  it('should merge plugin config contributions before user config', () => {
    const plugin = definePlugin(() => ({
      name: 'contribution-plugin',
      config: {
        head: [['meta', { name: 'from-plugin', content: '1' }]],
        themeConfig: { foo: 'plugin', keep: true } as any,
        sitemap: { hostname: 'https://example.com' },
      },
    }))
    const config = defineConfig({
      plugins: [plugin()],
      head: [['meta', { name: 'from-user', content: '1' }]],
      themeConfig: { foo: 'user' } as any,
    })

    expect(config.themeConfig).toEqual({ foo: 'user', keep: true })
    expect(config.head).toHaveLength(2)
    expect(config.sitemap).toEqual({ hostname: 'https://example.com' })
  })

  it('should ignore restricted fields in plugin config contributions', () => {
    const plugin = definePlugin(() => ({
      name: 'restricted-contribution-plugin',
      config: {
        markdown: { lineNumbers: true },
        buildEnd: async () => {},
        title: 'Contributed',
      } as any,
    }))
    const config = defineConfig({
      plugins: [plugin()],
      markdown: { lineNumbers: false },
    })
    expect(config.markdown?.lineNumbers).toBe(false)
    expect(config.buildEnd).toBeUndefined()
    expect(config.title).toBe('Contributed')
  })

  // ---- configResolved lifecycle ----

  it('should run plugin configResolved hooks via lifecycle plugin', async () => {
    const order: string[] = []
    const pluginA = definePlugin(() => ({
      name: 'lifecycle-a',
      configResolved: async () => {
        await new Promise(resolve => setTimeout(resolve, 10))
        order.push('a')
      },
    }))
    const pluginB = definePlugin(() => ({
      name: 'lifecycle-b',
      configResolved: () => {
        order.push('b')
      },
    }))
    const config = defineConfig({
      plugins: [pluginA(), pluginB()],
    })

    const lifecycle = getLifecyclePlugin(config)
    expect(lifecycle).toBeDefined()
    await lifecycle.configResolved({ command: 'build' })
    expect(order).toEqual(['a', 'b'])
  })

  it('should not inject lifecycle plugin when no plugin declares configResolved', () => {
    const config = defineConfig({
      plugins: [definePlugin(() => ({ name: 'no-lifecycle' }))()],
    })
    expect(getLifecyclePlugin(config)).toBeUndefined()
  })

  // ---- client utilities smoke tests ----

  it('should normalize client imports and reject invalid entries', () => {
    expect(normalizeClientImports('p', ['import "a.css"', { from: 'pkg' }], ['b.css'])).toEqual([
      'import "a.css"',
      { from: 'pkg' },
      { from: 'b.css' },
    ])
    expect(() => normalizeClientImports('p', [''])).toThrow('empty entry')
  })

  it('should handle plugins with client imports only and no enhance', () => {
    const plugin = definePlugin(() => ({
      name: 'imports-only-plugin',
      client: {
        imports: ['import "package-a/style.css"', 'import "package-b/style.css"'],
      },
    }))
    const config = defineConfig({ plugins: [plugin()] })
    const code = getVirtualEnhanceCode(config)
    expect(code).toContain('import "package-a/style.css"')
    expect(code).toContain('import "package-b/style.css"')
  })

  it('should preserve user config options alongside plugins', () => {
    const plugin = definePlugin(() => ({
      name: 'test-plugin',
      vite: { ssr: { noExternal: ['lib-a'] } },
    }))
    const config = defineConfig({
      title: 'My Site',
      description: 'My Description',
      plugins: [plugin()],
    })
    expect(config.title).toBe('My Site')
    expect(config.description).toBe('My Description')
  })
})
