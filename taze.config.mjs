export default {
  /**
   * - typescript@7 尚未提供完整的 API 支持，对于依赖它的上游会导致运行错误
   * - markdown-it@15 在 vitepress 中尚未同步支持，可能存在兼容性问题
   */
  exclude: ['typescript', 'markdown-it'],
  requestTimeout: 30000,
}
