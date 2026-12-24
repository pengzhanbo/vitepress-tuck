import type { DefaultTheme, HeadConfig, UserConfig } from 'vitepress'
import type { VitepressPluginHooks } from './types.js'

/**
 * Creates an empty collection of plugin lifecycle hooks.
 *
 * 创建空的插件生命周期钩子集合。
 *
 * @returns Empty hook arrays / 空的钩子数组
 */
export function createHooks(): VitepressPluginHooks {
  return {
    buildEnd: [],
    transformHead: [],
    transformHtml: [],
    transformPageData: [],
    postRender: [],
  }
}

/**
 * Merges plugin hooks into a VitePress config.
 *
 * Hook execution semantics:
 * - `buildEnd`: plugin hooks run in parallel, then the user hook runs last.
 * - `transformHead`: plugin hooks run in parallel, results are concatenated in
 *   plugin order, then the user hook runs last and its result is appended.
 * - `transformHtml` / `transformPageData` / `postRender`: hooks run
 *   sequentially in plugin order, each receiving the previous result, then the
 *   user hook runs last.
 *
 * Only hook arrays with at least one plugin hook are wrapped; if no plugin
 * provides a hook, the user's hook is left untouched.
 *
 * 将插件钩子合并到 VitePress 配置中。
 *
 * 钩子执行语义：
 * - `buildEnd`：插件钩子并发执行，全部完成后执行用户钩子；
 * - `transformHead`：插件钩子并发执行并按插件顺序拼接结果，随后执行用户钩子并追加结果；
 * - `transformHtml` / `transformPageData` / `postRender`：按插件顺序串行执行，
 *   每个钩子接收上一步结果，最后执行用户钩子。
 *
 * 仅当某个钩子数组至少包含一个插件钩子时才会包装；没有插件钩子时保持用户钩子原样。
 *
 * @param hooks - Collected plugin hooks / 收集到的插件钩子
 * @param config - Config object to merge hooks into / 待合并钩子的配置对象
 */
export function mergePluginHooks<ThemeConfig = DefaultTheme.Config>(
  hooks: VitepressPluginHooks,
  config: UserConfig<ThemeConfig>,
) {
  // buildEnd：插件并发执行，完成后执行用户钩子
  if (hooks.buildEnd.length) {
    const userHook = config.buildEnd
    config.buildEnd = async (...args: Parameters<NonNullable<UserConfig<ThemeConfig>['buildEnd']>>) => {
      await Promise.all(hooks.buildEnd.map(hook => hook(...args)))
      await userHook?.(...args)
    }
  }

  // transformHead：插件并发执行并按插件顺序拼接结果，最后执行用户钩子
  if (hooks.transformHead.length) {
    const userHook = config.transformHead
    config.transformHead = async (...args: Parameters<NonNullable<UserConfig<ThemeConfig>['transformHead']>>) => {
      const pluginResults = await Promise.all(hooks.transformHead.map(hook => hook(...args)))
      const headConfigs: HeadConfig[] = []
      for (const result of pluginResults) {
        if (result)
          headConfigs.push(...result)
      }
      const userResult = await userHook?.(...args)
      if (userResult)
        headConfigs.push(...userResult)
      return headConfigs
    }
  }

  // transformHtml：按顺序执行，上个执行结果作为下一个的参数
  if (hooks.transformHtml.length) {
    const userHook = config.transformHtml
    config.transformHtml = async (...args: Parameters<NonNullable<UserConfig<ThemeConfig>['transformHtml']>>) => {
      let [code, ...rest] = args
      for (const hook of hooks.transformHtml) {
        code = await hook(code, ...rest) ?? code
      }
      return await userHook?.(code, ...rest) ?? code
    }
  }

  // transformPageData：按顺序执行，上个结果浅合并到 pageData 后传给下一个
  if (hooks.transformPageData.length) {
    const userHook = config.transformPageData
    config.transformPageData = async (
      ...args: Parameters<NonNullable<UserConfig<ThemeConfig>['transformPageData']>>
    ) => {
      let [pageData, ...rest] = args
      for (const hook of hooks.transformPageData) {
        const result = await hook(pageData, ...rest)
        if (result)
          pageData = { ...pageData, ...result }
      }
      const result = await userHook?.(pageData, ...rest)
      return result ? { ...pageData, ...result } : pageData
    }
  }

  // postRender：按顺序执行，上个返回的上下文传给下一个
  if (hooks.postRender.length) {
    const userHook = config.postRender
    config.postRender = async (...args: Parameters<NonNullable<UserConfig<ThemeConfig>['postRender']>>) => {
      let [context, ...rest] = args
      for (const hook of hooks.postRender) {
        const result = await hook(context, ...rest)
        context = result ?? context
      }
      const result = await userHook?.(context, ...rest)
      return result ?? context
    }
  }
}
