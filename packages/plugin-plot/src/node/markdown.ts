/**
 * !!这里的文本将被黑幕隐藏，通过点击或者 hover 才可重现!!
 *
 * !!The text here will be hidden by a spoiler, and can only be revealed by clicking or hovering!!
 */

import type { PluginWithOptions } from 'markdown-it'
import type { PlotOptions } from './types.js'
import { inlineRule } from '@mdit/plugin-inline-rule'

/**
 * Plot markdown-it plugin - Hide text with a spoiler effect.
 *
 * 黑幕 markdown-it 插件 - 使用黑幕效果隐藏文本。
 *
 * Registers an inline rule that parses `!!hidden text!!` syntax and emits
 * `plot_inline_open` / `plot_inline_close` tokens wrapping a text token.
 * The rule is inserted before the `emphasis` rule to avoid conflicts.
 *
 * 注册一个内联规则，解析 `!!隐藏文本!!` 语法，并生成
 * `plot_inline_open` / `plot_inline_close` 包裹文本 token 的结构。
 * 该规则插入到 `emphasis` 规则之前以避免冲突。
 *
 * @param md - Markdown-it instance to extend / 要扩展的 Markdown-it 实例
 * @param options - Plugin options / 插件选项
 * @example
 * ```ts
 * import MarkdownIt from 'markdown-it'
 * import { plotMarkdownPlugin } from 'vitepress-plugin-plot/node'
 *
 * const md = new MarkdownIt()
 * md.use(plotMarkdownPlugin, { trigger: 'click', effect: 'blur' })
 *
 * md.render('!!secret!!')
 * // => <p><Plot trigger="click" effect="blur">secret</Plot></p>
 * ```
 */
export const plotMarkdownPlugin: PluginWithOptions<PlotOptions> = (md, options = {}) => {
  const { trigger, effect } = options
  const attrs: [string, string][] = []
  if (trigger)
    attrs.push(['trigger', trigger])
  if (effect)
    attrs.push(['effect', effect])

  inlineRule(md, {
    marker: '!',
    tag: 'VPPlot',
    token: 'plot_inline',
    nested: true,
    double: true,
    placement: 'before-emphasis',
    attrs,
  })
}
