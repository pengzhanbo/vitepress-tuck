import type { ComponentResolver } from 'unplugin-vue-components'
import type { ClientImport, VitepressPlugin } from './types.js'
import { isString, partition, toArray } from '@pengzhanbo/utils'

const importNameRE = /^[a-z_$][\w$]*$/i

/**
 * Returns the numeric weight used to sort plugins by `enforce`.
 *
 * 返回用于按 `enforce` 排序插件的数值权重。
 *
 * @param enforce - Plugin enforce value / 插件 enforce 值
 * @returns Sort weight / 排序权重
 */
function getEnforceWeight(enforce: VitepressPlugin['enforce']): number {
  if (enforce === 'pre')
    return 0
  if (enforce === 'post')
    return 2
  return 1
}

/**
 * Stably sorts plugins by their `enforce` field.
 *
 * `pre` plugins come first, normal plugins in the middle, and `post` plugins
 * last. Plugins with the same weight keep their original relative order.
 *
 * 按 `enforce` 字段稳定排序插件。
 *
 * `pre` 插件在前，普通插件居中，`post` 插件在后；权重相同的插件保持原有顺序。
 *
 * @param plugins - Plugins to sort / 待排序插件
 * @returns A new sorted plugin array / 排序后的新插件数组
 */
export function sortPlugins(plugins: VitepressPlugin[]): VitepressPlugin[] {
  return plugins
    .map((plugin, index) => ({ plugin, index }))
    .sort((a, b) => {
      const diff = getEnforceWeight(a.plugin.enforce) - getEnforceWeight(b.plugin.enforce)
      return diff || a.index - b.index
    })
    .map(({ plugin }) => plugin)
}

/**
 * Validates that every plugin has a non-empty, unique name.
 *
 * 校验每个插件都具有非空且唯一的名称。
 *
 * @param plugins - Plugins to validate / 待校验插件
 */
export function assertPluginNames(plugins: VitepressPlugin[]): void {
  const seen = new Set<string>()
  for (const plugin of plugins) {
    if (!isString(plugin.name) || !plugin.name.trim())
      throw new Error('[vitepress-tuck] Plugin name must be a non-empty string.')

    if (seen.has(plugin.name))
      throw new Error(`[vitepress-tuck] Duplicate plugin name: "${plugin.name}". Each plugin must have a unique name.`)

    seen.add(plugin.name)
  }
}

/**
 * Resolves the client entry module specifier of a plugin.
 *
 * Uses `client.entry` when provided and falls back to `${name}/client`.
 *
 * 解析插件的客户端入口模块标识符。
 *
 * 优先使用 `client.entry`，缺省回退为 `${name}/client`。
 *
 * @param pluginName - Plugin name / 插件名称
 * @param client - Plugin client descriptor / 插件客户端描述
 * @returns Client entry module specifier / 客户端入口模块标识符
 */
export function resolveClientEntry(pluginName: string, client?: VitepressPlugin['client']): string {
  const entry = client?.entry ?? `${pluginName}/client`
  if (!isString(entry) || !entry.trim())
    throw new Error(`[vitepress-tuck] Plugin "${pluginName}" has an invalid client.entry.`)

  return entry.trim()
}

/**
 * Normalizes a plugin's `componentResolver` field into `ComponentResolver[]`.
 *
 * String entries are grouped into a resolver that imports components from the
 * plugin's client entry. Custom resolver objects are preserved.
 *
 * 将插件的 `componentResolver` 字段规范化为 `ComponentResolver[]`。
 *
 * 字符串项会合并为一个解析器，从插件客户端入口导入组件；自定义解析器对象保持不变。
 *
 * @param clientEntry - Resolved client entry module specifier / 已解析的客户端入口模块标识符
 * @param componentResolver - Plugin component resolver declaration / 插件组件解析器声明
 * @returns Normalized resolvers / 规范化后的解析器数组
 */
export function normalizeComponentResolver(
  clientEntry: string,
  componentResolver: NonNullable<VitepressPlugin['componentResolver']>,
): ComponentResolver[] {
  const [components, resolvers] = partition([...toArray(componentResolver)], isString) as [string[], ComponentResolver[]]

  if (components.length) {
    resolvers.push({
      type: 'component',
      resolve: componentName => components.includes(componentName)
        ? { name: componentName, from: clientEntry }
        : undefined,
    })
  }

  return resolvers
}

/**
 * Removes duplicate Vite plugin references while preserving order.
 *
 * 移除重复的 Vite 插件对象引用并保留原有顺序。
 *
 * Only identical object references are deduplicated; distinct plugin objects
 * sharing the same `name` are preserved, and nested arrays are left untouched.
 *
 * 仅对完全相同的对象引用去重；`name` 相同但引用不同的插件对象会被保留，
 * 嵌套数组不做处理。
 *
 * @param plugins - Vite plugin options / Vite 插件选项数组
 * @returns A new array without duplicate plugin references / 去重后的新数组
 */
export function dedupeVitePlugins<T>(plugins: T[]): T[] {
  const seen = new Set<unknown>()
  return plugins.filter((plugin) => {
    if (!plugin || typeof plugin !== 'object' || Array.isArray(plugin))
      return true
    if (seen.has(plugin))
      return false
    seen.add(plugin)
    return true
  })
}

/**
 * Normalizes and validates client imports and styles from a plugin.
 *
 * Raw string imports are kept verbatim for backward compatibility. Object
 * entries and `styles` entries are validated and returned in normalized form.
 * Duplicate entries within the same plugin are removed while preserving order.
 *
 * 规范化并校验插件声明的客户端导入与样式。
 *
 * 原始字符串导入保持不变以兼容旧行为；对象项与 `styles` 项会被校验并返回规范化形式。
 * 同一插件内的重复项会被去重并保持顺序。
 *
 * @param pluginName - Plugin name used in error messages / 用于错误信息的插件名称
 * @param imports - Structured or raw import declarations / 结构化或原始导入声明
 * @param styles - Side-effect style module specifiers / 副作用样式模块标识符
 * @returns Normalized client imports / 规范化后的客户端导入
 */
export function normalizeClientImports(
  pluginName: string,
  imports?: ClientImport[],
  styles?: string[],
): ClientImport[] {
  const result: ClientImport[] = []
  const seen = new Set<string>()

  const add = (item: ClientImport) => {
    if (isString(item)) {
      const value = item.trim()
      if (!value)
        throw new Error(`[vitepress-tuck] Plugin "${pluginName}" has an empty entry in client.imports.`)

      const key = `raw:${value}`
      if (!seen.has(key)) {
        seen.add(key)
        result.push(value)
      }
      return
    }

    if (!item || !isString(item.from) || !item.from.trim())
      throw new Error(`[vitepress-tuck] Plugin "${pluginName}" has a client.imports entry without a valid "from".`)

    if (item.name != null && (!isString(item.name) || !importNameRE.test(item.name)))
      throw new Error(`[vitepress-tuck] Plugin "${pluginName}" has an invalid import name "${item.name}" in client.imports.`)

    const from = item.from.trim()
    const key = `module:${from}:${item.name ?? ''}`
    if (!seen.has(key)) {
      seen.add(key)
      result.push(item.name ? { from, name: item.name } : { from })
    }
  }

  imports?.forEach(add)

  styles?.forEach((style) => {
    if (!isString(style) || !style.trim())
      throw new Error(`[vitepress-tuck] Plugin "${pluginName}" has an empty entry in client.styles.`)

    add({ from: style })
  })

  return result
}
