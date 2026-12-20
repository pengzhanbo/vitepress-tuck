declare module 'virtual:enhance-app' {

  import type { EnhanceAppContext } from 'vitepress/client'

  /**
   * Enhances the VitePress app with all registered plugin client modules.
   *
   * The theme's `enhanceApp` must await or return this promise so every plugin
   * enhancement runs before the app mounts.
   *
   * 使用所有已注册插件的客户端模块增强 VitePress 应用。
   *
   * 主题中的 `enhanceApp` 必须等待或返回该 Promise，确保所有插件增强在应用挂载前执行。
   */
  const enhanceApp: (ctx: EnhanceAppContext) => Promise<void>
  export default enhanceApp
}
