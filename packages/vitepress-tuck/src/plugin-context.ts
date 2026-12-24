import type { PluginInfo, PluginOptionsRegistry, VitepressPlugin } from './types.js'
import { AsyncLocalStorage } from 'node:async_hooks'

interface PluginRecord {
  readonly name: string
  readonly enforce?: VitepressPlugin['enforce']
  readonly options: unknown
}

/**
 * Immutable snapshot of the user plugins registered by one `defineConfig` call.
 *
 * 单次 `defineConfig` 调用所注册用户插件的不可变快照。
 */
export interface PluginRegistry {
  /**
   * Ordered plugin records (sorted by `enforce`).
   *
   * 按 `enforce` 排序后的插件记录。
   */
  readonly records: readonly PluginRecord[]
  /**
   * Lookup table keyed by plugin name.
   *
   * 以插件名称为键的查找表。
   */
  readonly map: ReadonlyMap<string, PluginRecord>
}

const registryStorage = new AsyncLocalStorage<PluginRegistry>()
let activeRegistry: PluginRegistry | undefined

/**
 * Creates a registry snapshot from the sorted user plugins.
 *
 * 根据排序后的用户插件创建注册表快照。
 *
 * @param plugins - User plugins / 用户插件
 * @returns Immutable plugin registry / 不可变插件注册表
 */
export function createPluginRegistry(plugins: readonly VitepressPlugin[]): PluginRegistry {
  const records = Object.freeze(
    plugins.map(({ name, enforce, options }) => Object.freeze({ name, enforce, options })),
  )
  return {
    records,
    map: new Map(records.map(record => [record.name, record])),
  }
}

/**
 * Sets the global fallback registry used when no async-local context is active.
 *
 * 设置全局兜底注册表，在没有异步本地上下文时使用。
 *
 * @param registry - Registry snapshot to activate / 要激活的注册表快照
 */
export function activatePluginRegistry(registry: PluginRegistry): void {
  activeRegistry = registry
}

/**
 * Runs a plugin hook with the given registry bound as the active context.
 *
 * 在绑定的注册表上下文中执行插件钩子。
 *
 * @param registry - Registry snapshot / 注册表快照
 * @param fn - Hook implementation / 钩子实现
 * @returns Wrapped function / 包装后的函数
 */
export function bindPluginContext<Args extends unknown[], Result>(
  registry: PluginRegistry,
  fn: (...args: Args) => Result,
): (...args: Args) => Result {
  return function (this: unknown, ...args: Args): Result {
    return registryStorage.run(registry, () => Reflect.apply(fn, this, args) as Result)
  }
}

/**
 * Returns the read-only list of plugins registered by the active `defineConfig`
 * call.
 *
 * The returned snapshot includes only user plugins, sorted by `enforce`.
 *
 * 返回当前生效的 `defineConfig` 调用所注册插件的只读列表。
 *
 * 返回的快照仅包含按 `enforce` 排序后的用户插件。
 *
 * @returns Read-only plugin metadata list / 只读插件元信息列表
 */
export function getPlugins(): readonly PluginInfo[] {
  const registry = registryStorage.getStore() ?? activeRegistry
  return registry ? registry.records : []
}

/**
 * Checks whether a plugin with the given name is registered.
 *
 * 判断指定名称的插件是否已注册。
 *
 * @param name - Plugin name / 插件名称
 * @returns `true` when the plugin is registered / 插件已注册时返回 `true`
 */
export function hasPlugin(name: string): boolean {
  const registry = registryStorage.getStore() ?? activeRegistry
  return registry?.map.has(name) ?? false
}

/**
 * Reads the options shared by another plugin.
 *
 * Plugin packages can augment `PluginOptionsRegistry` to get automatic type
 * inference for their plugin name; otherwise pass the options type explicitly.
 * Returns `undefined` when the plugin is not registered or has no options.
 *
 * 读取其他插件共享的 options。
 *
 * 插件包可以通过扩展 `PluginOptionsRegistry` 让插件名称自动获得类型推断；
 * 否则请显式传入 options 类型。插件未注册或没有 options 时返回 `undefined`。
 *
 * @param name - Plugin name / 插件名称
 * @returns Shared plugin options / 插件共享的 options
 * @example
 * ```ts
 * const options = getPluginOptions('vitepress-plugin-mermaid-tuck')
 * const custom = getPluginOptions<MyOptions>('vitepress-plugin-custom')
 * ```
 */
export function getPluginOptions<K extends keyof PluginOptionsRegistry>(
  name: K,
): PluginOptionsRegistry[K] | undefined
export function getPluginOptions<T = unknown>(name: string): T | undefined
export function getPluginOptions(name: string): unknown {
  const registry = registryStorage.getStore() ?? activeRegistry
  return registry?.map.get(name)?.options
}
