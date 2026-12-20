import type { ComponentResolver } from 'unplugin-vue-components'
import { describe, expect, it } from 'vitest'
import { autoComponentsPlugin } from '../src/builtin-plugins/auto-components'
import { builtinPlugins } from '../src/builtin-plugins/index'
import { pluginLifecyclePlugin } from '../src/builtin-plugins/plugin-lifecycle'
import { virtualEnhanceApp, virtualEnhanceAppPlugin } from '../src/builtin-plugins/virtual-enhance-app'
import { normalizeClientImports, normalizeComponentResolver } from '../src/utils'

// ============================================================
// virtualEnhanceApp
// ============================================================

describe('virtualEnhanceApp', () => {
  it('should resolve virtual:enhance-app module id', () => {
    const plugin = virtualEnhanceApp({})
    const resolved = (plugin.resolveId as any)('virtual:enhance-app')
    expect(resolved).toBe('\0virtual:enhance-app')
  })

  it('should not resolve unknown module id', () => {
    const plugin = virtualEnhanceApp({})
    const resolved = (plugin.resolveId as any)('other-module')
    expect(resolved).toBeUndefined()
  })

  it('should return undefined when loading non-matching id', () => {
    const plugin = virtualEnhanceApp({})
    const result = (plugin.load as any)('some-other-id')
    expect(result).toBeUndefined()
  })

  it('should return undefined when no id matches (load without resolveId)', () => {
    const plugin = virtualEnhanceApp({})
    const result = (plugin.load as any)('\0virtual:other-module')
    expect(result).toBeUndefined()
  })

  it('should generate module with only raw string imports', () => {
    const options = {
      imports: ['import "style.css"'],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code).toContain('import "style.css"')
    expect(code).toContain('export default async function enhanceApp(ctx)')
  })

  it('should generate imports for structured entries', () => {
    const options = {
      imports: [
        { from: 'some-package/style.css' },
        { from: 'some-package/client', name: 'setup' },
      ],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code).toContain('import "some-package/style.css"')
    expect(code).toContain('import { setup } from "some-package/client"')
  })

  it('should deduplicate imports while preserving order', () => {
    const options = {
      imports: [
        { from: 'style-a.css' },
        { from: 'style-a.css' },
        { from: 'pkg', name: 'setup' },
        { from: 'pkg', name: 'setup' },
        'import "raw.css"',
        'import "raw.css"',
      ],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code.match(/import "style-a\.css"/g)).toHaveLength(1)
    expect(code.match(/import \{ setup \} from "pkg"/g)).toHaveLength(1)
    expect(code.match(/import "raw\.css"/g)).toHaveLength(1)
    expect(code.indexOf('style-a.css')).toBeLessThan(code.indexOf('import { setup }'))
    expect(code.indexOf('import { setup }')).toBeLessThan(code.indexOf('raw.css'))
  })

  it('should generate module with enhances (imports, comments and guarded calls)', () => {
    const options = {
      enhances: [
        { moduleName: 'test-plugin', exportName: 'enhanceApp' },
      ],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code).toContain('// plugin: test-plugin')
    expect(code).toContain('import { enhanceApp as enhanceApp$')
    expect(code).toContain('from "test-plugin/client"')
    expect(code).toContain('await enhanceApp$0(ctx)')
  })

  it('should generate module with custom entry and pluginName', () => {
    const options = {
      enhances: [
        { moduleName: 'test-plugin', exportName: 'setup', entry: 'custom-package/client', pluginName: 'test-plugin' },
      ],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code).toContain('// plugin: test-plugin')
    expect(code).toContain('from "custom-package/client"')
    expect(code).toContain('await setup$0(ctx)')
  })

  it('should generate module with multiple enhances and unique aliases', () => {
    const options = {
      enhances: [
        { moduleName: 'plugin-a', exportName: 'setup' },
        { moduleName: 'plugin-b', exportName: 'enhanceApp' },
      ],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code).toContain('// plugin: plugin-a')
    expect(code).toContain('// plugin: plugin-b')
    expect(code).toContain('from "plugin-a/client"')
    expect(code).toContain('from "plugin-b/client"')
  })

  it('should generate module with both imports and enhances', () => {
    const options = {
      imports: [
        { from: 'style-a.css' },
        { from: 'style-b.css' },
      ],
      enhances: [
        { moduleName: 'plugin-c', exportName: 'enhanceApp' },
      ],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code).toContain('import "style-a.css"')
    expect(code).toContain('import "style-b.css"')
    expect(code).toContain('from "plugin-c/client"')
    expect(code).toContain('export default async function enhanceApp(ctx)')
  })

  it('should generate valid module with empty options', () => {
    const plugin = virtualEnhanceApp({})
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code).toContain('export default async function enhanceApp(ctx)')
  })

  it('should use unique aliases for each enhance to avoid conflicts', () => {
    const options = {
      enhances: [
        { moduleName: 'plugin-x', exportName: 'enhanceApp' },
        { moduleName: 'plugin-y', exportName: 'enhanceApp' },
      ],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    const aliases = code.match(/enhanceApp\$\d+/g)
    expect(aliases).not.toBeNull()
    // Each alias appears in import, call and none other; 2 unique aliases for 2 enhances
    expect(new Set(aliases).size).toBe(2)
  })

  it('should deduplicate identical enhances', () => {
    const options = {
      enhances: [
        { moduleName: 'plugin-x', exportName: 'enhanceApp' },
        { moduleName: 'plugin-x', exportName: 'enhanceApp' },
      ],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code.match(/from "plugin-x\/client"/g)).toHaveLength(1)
  })

  it('should ignore invalid structured imports without a from field', () => {
    const options = {
      imports: [{ from: '' } as any],
    }
    const plugin = virtualEnhanceApp(options)
    const resolvedId = (plugin.resolveId as any)('virtual:enhance-app')
    const code = (plugin.load as any)(resolvedId) as string

    expect(code).not.toContain('from ""')
    expect(code).toContain('export default async function enhanceApp(ctx)')
  })
})

// ============================================================
// virtualEnhanceAppPlugin
// ============================================================

describe('virtualEnhanceAppPlugin', () => {
  it('should fallback to empty options when called without arguments', () => {
    const plugin = virtualEnhanceAppPlugin()

    expect(plugin.name).toBe('virtual-enhance-app')
    expect(plugin.vite?.plugins).toHaveLength(1)
  })

  it('should forward options to the vite plugin', () => {
    const plugin = virtualEnhanceAppPlugin({ enhances: [{ moduleName: 'plugin-x', exportName: 'enhanceApp' }] })
    const vitePlugin = plugin.vite!.plugins![0] as any
    const code = vitePlugin.load(vitePlugin.resolveId('virtual:enhance-app')) as string

    expect(code).toContain('plugin-x/client')
  })
})

// ============================================================
// autoComponentsPlugin
// ============================================================

describe('autoComponentsPlugin', () => {
  it('should create a plugin returning auto-components configuration', () => {
    const result = autoComponentsPlugin()

    expect(result.name).toBe('auto-components')
    expect(result.vite?.plugins).toBeDefined()
    expect(result.vite?.plugins).toHaveLength(1)
  })

  it('should accept custom options', () => {
    const result = autoComponentsPlugin({
      dts: 'my-types/components.d.ts',
    })

    expect(result.name).toBe('auto-components')
    expect(result.vite?.plugins).toBeDefined()
  })

  it('should accept undefined options', () => {
    const result = autoComponentsPlugin()

    expect(result).toBeDefined()
  })

  it('should expose api from unplugin-vue-components', () => {
    const result = autoComponentsPlugin()
    const vitePlugin = result.vite!.plugins![0] as any
    expect(vitePlugin.name).toBe('unplugin-vue-components')
  })
})

// ============================================================
// pluginLifecyclePlugin
// ============================================================

describe('pluginLifecyclePlugin', () => {
  it('should execute lifecycle hooks sequentially and wrap errors with plugin name', async () => {
    const order: string[] = []
    const plugin = pluginLifecyclePlugin([
      {
        name: 'plugin-a',
        hook: async () => {
          await new Promise(resolve => setTimeout(resolve, 10))
          order.push('a')
        },
      },
      {
        name: 'plugin-b',
        hook: () => {
          order.push('b')
        },
      },
    ])
    const vitePlugin = plugin.vite!.plugins![0] as any
    await vitePlugin.configResolved({ command: 'build' })
    expect(order).toEqual(['a', 'b'])

    const failing = pluginLifecyclePlugin([
      {
        name: 'failing-plugin',
        hook: () => {
          throw new Error('boom')
        },
      },
    ])
    const failingVitePlugin = failing.vite!.plugins![0] as any
    await expect(failingVitePlugin.configResolved({})).rejects.toThrow(
      '[vitepress-tuck] configResolved failed for plugin "failing-plugin"',
    )
  })
})

// ============================================================
// builtinPlugins
// ============================================================

describe('builtinPlugins', () => {
  it('should always include virtual-enhance-app', () => {
    const plugins = builtinPlugins({})
    expect(plugins.map(plugin => plugin.name)).toEqual(['virtual-enhance-app'])
  })

  it('should include auto-components only when components options are provided', () => {
    const plugins = builtinPlugins({ components: {} })
    expect(plugins.map(plugin => plugin.name)).toContain('auto-components')
  })

  it('should include lifecycle plugin only when hooks are provided', () => {
    const withoutHooks = builtinPlugins({})
    expect(withoutHooks.map(plugin => plugin.name)).not.toContain('vitepress-tuck:lifecycle')

    const withHooks = builtinPlugins({
      lifecycle: [{ name: 'p', hook: () => {} }],
    })
    expect(withHooks.map(plugin => plugin.name)).toContain('vitepress-tuck:lifecycle')
  })
})

// ============================================================
// utils: normalizeClientImports / normalizeComponentResolver
// ============================================================

describe('normalizeClientImports', () => {
  it('should keep raw strings and normalize structured imports and styles', () => {
    const result = normalizeClientImports(
      'plugin-x',
      ['import "raw.css"', { from: 'pkg', name: 'setup' }, { from: 'pkg', name: 'setup' }],
      ['style-a.css', 'style-a.css'],
    )

    expect(result).toEqual([
      'import "raw.css"',
      { from: 'pkg', name: 'setup' },
      { from: 'style-a.css' },
    ])
  })

  it('should throw on invalid import entries', () => {
    expect(() => normalizeClientImports('plugin-x', [''])).toThrow('Plugin "plugin-x" has an empty entry in client.imports')
    expect(() => normalizeClientImports('plugin-x', [{ from: '' }])).toThrow('client.imports entry without a valid "from"')
    expect(() => normalizeClientImports('plugin-x', [{ from: 'pkg', name: 'bad-name' }])).toThrow('invalid import name "bad-name"')
    expect(() => normalizeClientImports('plugin-x', undefined, [''])).toThrow('empty entry in client.styles')
  })
})

describe('normalizeComponentResolver', () => {
  it('should group string components into a resolver using the client entry', () => {
    const resolvers = normalizeComponentResolver('custom-entry/client', ['CompA', 'CompB'])
    expect(resolvers).toHaveLength(1)
    const resolver = resolvers[0] as any
    expect(resolver.type).toBe('component')
    expect(resolver.resolve('CompA')).toEqual({ name: 'CompA', from: 'custom-entry/client' })
    expect(resolver.resolve('Unknown')).toBeUndefined()
  })

  it('should preserve custom resolver objects', () => {
    const custom: ComponentResolver = {
      type: 'component',
      resolve: name => name === 'CustomComp' ? { name, from: 'my-lib' } : undefined,
    }
    const resolvers = normalizeComponentResolver('plugin/client', [custom, 'CompA'])
    expect(resolvers).toContain(custom)
    expect(resolvers).toHaveLength(2)
  })
})
