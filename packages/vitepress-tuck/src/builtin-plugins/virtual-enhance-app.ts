import type { Plugin } from 'vitepress'
import type { ClientImport } from '../types.js'
import { definePlugin } from '../define-plugin.js'

/**
 * Describes a single `enhanceApp` function to be injected into the virtual module.
 *
 * 描述要注入虚拟模块的单个 `enhanceApp` 函数。
 */
export interface EnhanceItem {
  /**
   * Plugin name. Defaults to being used as the module specifier (`<name>/client`)
   * when `entry` is not provided.
   *
   * 插件名称。未提供 `entry` 时默认用作模块标识符（`<name>/client`）。
   */
  moduleName: string
  /**
   * Name of the named export to import from the client entry.
   *
   * 从客户端入口导入的具名导出名称。
   */
  exportName: string
  /**
   * Module specifier of the client entry. Defaults to `${moduleName}/client`.
   *
   * 客户端入口的模块标识符，默认为 `${moduleName}/client`。
   */
  entry?: string
  /**
   * Plugin name used in generated comments and error messages.
   *
   * 用于生成注释和错误信息的插件名称。
   */
  pluginName?: string
}

/**
 * Options for generating the `virtual:enhance-app` virtual module.
 *
 * 生成 `virtual:enhance-app` 虚拟模块的选项。
 */
export interface EnhanceOptions {
  /**
   * Custom imports to include in the generated module.
   *
   * 生成模块中包含的自定义导入。
   */
  imports?: ClientImport[]
  /**
   * List of `enhanceApp` functions to import and invoke in the generated module.
   *
   * 生成模块中要导入并调用的 `enhanceApp` 函数列表。
   */
  enhances?: EnhanceItem[]
}

/**
 * Generates a single import line from a normalized client import.
 *
 * 根据规范化后的客户端导入生成单行 import 语句。
 *
 * @param item - Client import item / 客户端导入项
 * @returns Generated import line / 生成的 import 语句
 */
function createImportLine(item: ClientImport): string {
  if (typeof item === 'string')
    return item.trim()

  const from = JSON.stringify(item.from)
  if (item.name)
    return `import { ${item.name} } from ${from}`

  return `import ${from}`
}

/**
 * Creates a Vite virtual module plugin that generates the
 * `virtual:enhance-app` module on the fly.
 *
 * The generated module imports every plugin's client entry and chains their
 * `enhanceApp(ctx)` calls inside a single default export. Users must await or
 * return the default export inside `.vitepress/theme/index.ts`.
 *
 * 创建 Vite 虚拟模块插件，动态生成 `virtual:enhance-app` 模块。
 *
 * 生成的模块导入每个插件的客户端入口，并在单个默认导出中顺序调用它们的
 * `enhanceApp(ctx)`。用户需要在 `.vitepress/theme/index.ts` 中等待或返回该默认导出。
 *
 * @param options - Options describing imports and enhance functions / 描述导入与 enhance 函数的选项
 * @returns A Vite `Plugin` instance / Vite `Plugin` 实例
 * @example
 * `Generated module (conceptual)`:
 * ```ts
 * // plugin: vitepress-plugin-foo
 * import { enhanceApp as enhanceApp$0 } from "vitepress-plugin-foo/client"
 * export default async function enhanceApp(ctx) {
 *   try {
 *     await enhanceApp$0(ctx)
 *   } catch (error) {
 *     throw new Error("[vitepress-tuck] enhanceApp failed for plugin \"vitepress-plugin-foo\"", { cause: error })
 *   }
 * }
 * ```
 */
export function virtualEnhanceApp(options: EnhanceOptions): Plugin {
  const moduleId = 'virtual:enhance-app'
  const resolveId = `\0${moduleId}`
  return {
    name: 'virtual-enhance-app',
    resolveId(id) {
      if (id === moduleId)
        return resolveId
    },
    load(id) {
      if (id === resolveId) {
        const { imports = [], enhances = [] } = options
        const importLines: string[] = []

        const addImport = (line: string) => {
          if (importLines.includes(line))
            return
          importLines.push(line)
        }

        for (const item of imports) {
          if (typeof item === 'string') {
            const line = createImportLine(item)
            if (line)
              addImport(line)
          }
          else if (item?.from) {
            addImport(createImportLine(item))
          }
        }

        const enhanceCode: string[] = []
        const seenEnhances = new Set<string>()
        let uuid = 0

        for (const { moduleName, exportName, entry, pluginName } of enhances) {
          const resolvedPluginName = pluginName ?? moduleName
          const key = JSON.stringify([entry ?? moduleName, exportName, resolvedPluginName])
          if (seenEnhances.has(key))
            continue
          seenEnhances.add(key)

          const alias = `${exportName}$${uuid++}`
          const specifier = JSON.stringify(entry ?? `${moduleName}/client`)
          importLines.push(`// plugin: ${resolvedPluginName}`)
          importLines.push(`import { ${exportName} as ${alias} } from ${specifier}`)
          enhanceCode.push(`    await ${alias}(ctx)`)
        }

        const prefix = importLines.length ? `${importLines.join('\n')}\n\n` : ''
        const body = enhanceCode.length ? `\n${enhanceCode.join('\n')}\n` : ''
        return `${prefix}export default async function enhanceApp(ctx) {${body}}\n`
      }
    },
  }
}

/**
 * Plugin factory wrapping `virtualEnhanceApp` as a vitepress-tuck plugin.
 *
 * 将 `virtualEnhanceApp` 包装为 vitepress-tuck 插件的工厂函数。
 *
 * @param options - Options forwarded to `virtualEnhanceApp` / 转发给 `virtualEnhanceApp` 的选项
 * @returns A `VitepressPlugin` that registers the virtual module / 注册虚拟模块的 `VitepressPlugin`
 */
export const virtualEnhanceAppPlugin = definePlugin((options?: EnhanceOptions) => ({
  name: 'virtual-enhance-app',
  vite: { plugins: [virtualEnhanceApp(options || {})] },
}))
