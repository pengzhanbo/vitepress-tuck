/**
 * Options for the file tree plugin.
 *
 * 文件树插件配置项。
 */
export interface FileTreePluginOptions {
  /**
   * Icon style
   * - 'default': Only use the default file/folder icons
   * - 'colorful': Use colored icons, and use different icons based on the file name
   *
   * 图标样式
   * - 'default': 仅使用默认的文件/文件夹图标
   * - 'colorful': 使用彩色图标，根据文件名称使用不同的图标
   *
   * @default 'default'
   */
  icon?: 'default' | 'colorful'
  /**
   * Whether to use the expanded icon
   * - When using the default icon, the default value is `true`
   * - When using the colored icon, the default value is `false`
   *
   * 是否使用展开图标
   * - 使用默认图标时，默认值为 `true`
   * - 使用彩色图标时，默认值为 `false`
   */
  expandedIcon?: boolean
}

/**
 * File tree node structure.
 *
 * 文件树节点结构。
 *
 * Represents a single entry in the file tree. A node can be either a file or
 * a folder, with optional metadata such as inline comments, focus highlight,
 * expansion state, and diff markers used for before/after comparisons.
 *
 * @example
 * ```ts
 * const node: FileTreeNode = {
 *   filename: 'src',
 *   type: 'folder',
 *   level: 0,
 *   children: [
 *     { filename: 'index.ts', type: 'file', level: 1, children: [] },
 *   ],
 * }
 * ```
 */
export interface FileTreeNode {
  /** Display name of the file or folder. / 文件或文件夹的显示名称。 */
  filename: string
  /** Optional inline comment rendered next to the filename. / 渲染在文件名旁的可选内联注释。 */
  comment?: string
  /** Whether this node is visually highlighted as focused. / 是否作为聚焦节点高亮显示。 */
  focus?: boolean
  /** Whether a folder node is expanded by default. / 文件夹节点是否默认展开。 */
  expanded?: boolean
  /** Node type, either a folder or a file. / 节点类型，文件夹或文件。 */
  type: 'folder' | 'file'
  /** Diff marker indicating the node was added or removed. / 差异标记，表示节点为新增或删除。 */
  diff?: 'add' | 'remove'
  /** Indentation depth level, starting from 0 at the root's direct children. / 缩进层级，根节点的直接子节点为 0。 */
  level: number
  /** Child nodes, only populated for folder nodes. / 子节点数组，仅文件夹节点会有子节点。 */
  children: FileTreeNode[]
  /** Icon name. / 图标名称 */
  icon?: string
  /** Expanded icon name. / 展开图标名称 */
  expandedIcon?: string
}

/**
 * File tree container attributes.
 *
 * 文件树容器属性。
 *
 * Defines the optional attributes parsed from the `::: file-tree` container
 * syntax, used to configure the outer wrapper of the rendered file tree.
 */
export interface FileTreeAttrs {
  /** Optional title displayed above the file tree. / 显示在文件树上方的可选标题。 */
  title?: string
}
