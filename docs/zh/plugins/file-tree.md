# File Tree

<NpmBadge name="vitepress-plugin-file-tree" />

文件树展示插件，用于在 Markdown 中渲染文件目录结构。

## 安装

::: npm-to

```sh
npm install vitepress-plugin-file-tree
```

:::

## 使用

### vitepress-tuck 模式 <Badge type="tip">推荐</Badge>

```ts [.vitepress/config.ts]
import { defineConfig } from 'vitepress-tuck'
import fileTree from 'vitepress-plugin-file-tree'

export default defineConfig({
  plugins: [fileTree()],
})
```

[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}

### 传统模式

```ts [.vitepress/config.ts]
import { defineConfig } from 'vitepress'
import { fileTreeMarkdownPlugin } from 'vitepress-plugin-file-tree'

export default defineConfig({
  markdown: {
    config: (md) => {
      md.use(fileTreeMarkdownPlugin)
    },
  },
})
```

```ts [.vitepress/theme/index.ts]
import type { Theme } from 'vitepress'
import { enhanceAppWithFileTree } from 'vitepress-plugin-file-tree/client'
import DefaultTheme from 'vitepress/theme'

export default {
  extends: DefaultTheme,
  enhanceApp(ctx) {
    enhanceAppWithFileTree(ctx)
  },
} satisfies Theme
```

#### 传统模式启用彩色图标

在传统模式下使用 `icon: 'colorful'` 时，需要手动注册 `fileTreeVitePlugin()` 提供的 Vite 插件，并导入 `virtual:file-tree.css` 虚拟样式模块。

```ts [.vitepress/config.ts]
import { defineConfig } from 'vitepress'
import { fileTreeMarkdownPlugin, fileTreeVitePlugin } from 'vitepress-plugin-file-tree'

export default defineConfig({
  markdown: {
    config: (md) => {
      md.use(fileTreeMarkdownPlugin, { icon: 'colorful' })
    },
  },
  vite: {
    plugins: [fileTreeVitePlugin()],
  },
})
```

```ts [.vitepress/theme/index.ts]
import 'virtual:file-tree.css'
import type { Theme } from 'vitepress'
import { enhanceAppWithFileTree } from 'vitepress-plugin-file-tree/client'
import DefaultTheme from 'vitepress/theme'

export default {
  extends: DefaultTheme,
  enhanceApp(ctx) {
    enhanceAppWithFileTree(ctx)
  },
} satisfies Theme
```

同时在传统模式下使用 `vitepress-plugin-file-tree` 和 `vitepress-plugin-code-tree` 时，只需注册一次 `fileTreeVitePlugin()` 并导入一次 `virtual:file-tree.css`；仅使用其中一个插件时，直接从该插件包中导入 `fileTreeVitePlugin` 即可。

## 配置

```ts [.vitepress/config.ts]
import { defineConfig } from 'vitepress-tuck'
import fileTree from 'vitepress-plugin-file-tree'

export default defineConfig({
  plugins: [
    fileTree({
      icon: 'colorful',
      expandedIcon: true,
    }),
  ],
})
```

### 选项

| 选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `icon` | `'default' \| 'colorful'` | `'default'` | 图标样式。`colorful` 会根据文件或文件夹名称选择对应的彩色图标。 |
| `expandedIcon` | `boolean` | `default` 时为 `true`，`colorful` 时为 `false` | 是否为展开的文件夹使用不同的图标。 |

使用 `icon: 'colorful'` 时，需要安装可选依赖：

```sh
npm install -D @iconify-json/vscode-icons
```

## 语法

### 容器语法

使用 `::: file-tree` 容器，通过缩进表示文件层级：

```md
::: file-tree title="项目结构"

- src/
  - components/
    - Button.vue
    - Nav.vue
  - index.ts
- package.json
- tsconfig.json

:::
```

### 围栏代码语法

你也可以使用 `tree` 或 `file-tree` 作为语言标识符的围栏代码块，
内容采用 `tree` 命令行工具的输出格式（使用 Unicode 制表符）：

````md
```tree
.
├── src/
│   ├── components/
│   │   ├── Button.vue
│   │   └── Nav.vue
│   └── index.ts
├── package.json
└── tsconfig.json
```
````

当你已有 `tree` 命令的输出内容时，可以直接粘贴到 Markdown 中而无需重新格式化，非常方便。

### 节点标注

两种语法均支持以下节点标注：

| 语法            | 说明                 |
| --------------- | -------------------- |
| `**文件名**`    | 高亮聚焦该文件       |
| `-- 文件名`     | 标记为删除           |
| `++ 文件名`     | 标记为新增           |
| `文件名 # 注释` | 添加注释             |
| `folder/`       | 标记为文件夹, 并折叠 |
| `…`             | 省略标记             |

容器语法示例（含标注）：

```md
::: file-tree title="变更的文件"

- src/
  - -- old-file.ts
  - ++ new-file.ts
  - **main.ts** # 核心入口
  - …

:::
```

围栏代码语法示例（含标注）：

````md
```tree
.
├── src/
│   ├── -- old-file.ts
│   ├── ++ new-file.ts
│   └── **main.ts** # 核心入口
└── …
```
````

## 示例

```md
::: file-tree

- docs
  - .vitepress
    - ++ config.ts
  - -- page1.md
  - index.md
- theme  # 一个 **主题** 目录
  - client
    - components
      - **Navbar.vue**
    - composables
      - useNavbar.ts
    - styles
      - navbar.css
    - config.ts
  - node/
- package.json
- pnpm-lock.yaml
- .gitignore
- README.md
- …
:::
```

::: file-tree

- docs
  - .vitepress
    - ++ config.ts
  - -- page1.md
  - index.md
- theme  # 一个 **主题** 目录
  - client
    - components
      - **Navbar.vue**
    - composables
      - useNavbar.ts
    - styles
      - navbar.css
    - config.ts
  - node/
- package.json
- pnpm-lock.yaml
- .gitignore
- README.md
- …
:::
