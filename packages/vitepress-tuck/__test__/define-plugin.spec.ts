import { describe, expect, it } from 'vitest'
import { definePlugin } from '../src/index'

// ============================================================
// definePlugin
// ============================================================

describe('definePlugin', () => {
  it('should return a wrapped factory function', () => {
    const fn = () => ({ name: 'test-plugin' })
    const defined = definePlugin(fn)
    expect(typeof defined).toBe('function')
    expect(defined().name).toBe('test-plugin')
  })

  it('should attach the factory argument as options', () => {
    const defined = definePlugin((opts?: { foo: string }) => ({
      name: 'test-plugin',
      vite: { ssr: { noExternal: [opts?.foo || 'default'] } },
    }))
    const result = defined({ foo: 'bar' })
    expect(result.name).toBe('test-plugin')
    expect(result.options).toEqual({ foo: 'bar' })
    expect(result.vite).toBeDefined()
  })

  it('should keep explicit options returned by the factory', () => {
    const defined = definePlugin((opts?: { foo: string }) => ({
      name: 'test-plugin',
      options: { foo: opts?.foo ?? 'default' },
    }))
    expect(defined({ foo: 'bar' }).options).toEqual({ foo: 'bar' })
    expect(defined().options).toEqual({ foo: 'default' })
  })

  it('should not mutate the original plugin object', () => {
    const plugin = { name: 'test-plugin' }
    const defined = definePlugin((_opts?: { foo: string }) => plugin as any)
    const result = defined({ foo: 'bar' })
    expect(result).not.toBe(plugin)
    expect(result.options).toEqual({ foo: 'bar' })
    expect(plugin).not.toHaveProperty('options')
  })

  it('should preserve generic type parameter', () => {
    interface MyOptions { foo: string }
    const fn = (opts?: MyOptions) => ({
      name: 'test-plugin',
      vite: { ssr: { noExternal: [opts?.foo || 'default'] } },
    })
    const defined = definePlugin(fn)
    const result = defined({ foo: 'bar' })
    expect(result.name).toBe('test-plugin')
    expect(result.vite).toBeDefined()
  })

  it('should work with no options', () => {
    const fn = () => ({ name: 'no-options-plugin' })
    const defined = definePlugin(fn)
    expect(defined()).toEqual({ name: 'no-options-plugin' })
    expect(defined().options).toBeUndefined()
  })
})
