import{t as e}from"./chunks/browser.4qMaWbdF.js";import{i as t}from"./chunks/browser.Dw3d8lRI.js";import{t as n}from"./chunks/NpmBadge.CgweDy26.js";import{Mt as r,Ot as i,Vt as a,gt as o,ht as s,mt as c,n as l,pt as u,ut as d}from"./chunks/framework.C5i1Ofrb.js";var f=JSON.parse(`{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"zh/plugins/code-tree.md","filePath":"zh/plugins/code-tree.md","lastUpdated":1798089218000}`),p={name:`zh/plugins/code-tree.md`},m={id:`vitepress-tuck-模式-推荐`,tabindex:`-1`},h=l(p,[[`render`,function(l,f,p,h,g,_){let v=r(`CopyOrDownloadAsMarkdownButtons`),y=n,b=r(`Badge`),x=t,S=e;return i(),u(`div`,null,[f[38]||=d(`h1`,{id:`code-tree`,tabindex:`-1`},[s(`Code Tree `),d(`a`,{class:`header-anchor`,href:`#code-tree`,"aria-label":`Permalink to “Code Tree”`},`​`)],-1),o(v),o(y,{name:`vitepress-plugin-code-tree`}),f[39]||=c(`<p>代码树插件，用于在 Markdown 中渲染带文件树侧边栏的代码结构，支持文件切换查看。</p><p>该插件依赖于 <a href="./file-tree">文件树</a> 插件提供的文件树侧边栏组件。</p><h2 id="安装" tabindex="-1">安装 <a class="header-anchor" href="#安装" aria-label="Permalink to “安装”">​</a></h2><div class="vp-code-group"><div class="tabs"><input type="radio" name="group-0" id="tab-15-1" checked><label data-title="pnpm" for="tab-15-1">pnpm</label><input type="radio" name="group-0" id="tab-15-2"><label data-title="npm" for="tab-15-2">npm</label><input type="radio" name="group-0" id="tab-15-3"><label data-title="bun" for="tab-15-3">bun</label><input type="radio" name="group-0" id="tab-15-4"><label data-title="deno" for="tab-15-4">deno</label><input type="radio" name="group-0" id="tab-15-5"><label data-title="yarn" for="tab-15-5">yarn</label></div><div class="blocks"><div class="language-sh active" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">bun</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">deno</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">yarn</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div></div></div><h2 id="使用" tabindex="-1">使用 <a class="header-anchor" href="#使用" aria-label="Permalink to “使用”">​</a></h2>`,5),d(`h3`,m,[f[1]||=s(`vitepress-tuck 模式 `,-1),o(b,{type:`tip`},{default:a(()=>[...f[0]||=[s(`推荐`,-1)]]),_:1}),f[2]||=s(` `,-1),f[3]||=d(`a`,{class:`header-anchor`,href:`#vitepress-tuck-模式-推荐`,"aria-label":`Permalink to “vitepress-tuck 模式 推荐”`},`​`,-1)]),f[40]||=c(`<div class="vp-code-block-title"><div class="vp-code-block-title-bar"><span class="vp-code-block-title-text" data-title=".vitepress/config.ts">.vitepress/config.ts</span></div><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { defineConfig } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-tuck&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> codeTree </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-plugin-code-tree&#39;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> default</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> defineConfig</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  plugins: [</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">codeTree</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">()],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">})</span></span></code></pre></div></div><p><a href="./../guide/quick-start" class="readmore">查看 <strong>vitepress-tuck</strong> 了解更多</a></p><h3 id="传统模式" tabindex="-1">传统模式 <a class="header-anchor" href="#传统模式" aria-label="Permalink to “传统模式”">​</a></h3><div class="vp-code-block-title"><div class="vp-code-block-title-bar"><span class="vp-code-block-title-text" data-title=".vitepress/config.ts">.vitepress/config.ts</span></div><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { defineConfig } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { codeTreeMarkdownPlugin } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-plugin-code-tree&#39;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> default</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> defineConfig</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  markdown: {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    config</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: (</span><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">md</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">=&gt;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      md.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(codeTreeMarkdownPlugin)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">})</span></span></code></pre></div></div><div class="vp-code-block-title"><div class="vp-code-block-title-bar"><span class="vp-code-block-title-text" data-title=".vitepress/theme/index.ts">.vitepress/theme/index.ts</span></div><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { Theme } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { enhanceAppWithCodeTree } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-plugin-code-tree/client&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> DefaultTheme </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress/theme&#39;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> default</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  extends: DefaultTheme,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  enhanceApp</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">ctx</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    enhanceAppWithCodeTree</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(ctx)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">} </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">satisfies</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> Theme</span></span></code></pre></div></div><h4 id="传统模式启用彩色图标" tabindex="-1">传统模式启用彩色图标 <a class="header-anchor" href="#传统模式启用彩色图标" aria-label="Permalink to “传统模式启用彩色图标”">​</a></h4><p>在传统模式下使用 <code>icon: &#39;colorful&#39;</code> 时，需要手动注册 <code>fileTreeVitePlugin()</code> 提供的 Vite 插件，并导入 <code>virtual:file-tree.css</code> 虚拟样式模块。</p><div class="vp-code-block-title"><div class="vp-code-block-title-bar"><span class="vp-code-block-title-text" data-title=".vitepress/config.ts">.vitepress/config.ts</span></div><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { defineConfig } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { codeTreeMarkdownPlugin, fileTreeVitePlugin } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-plugin-code-tree&#39;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> default</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> defineConfig</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  markdown: {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    config</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: (</span><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">md</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">=&gt;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      md.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">use</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(codeTreeMarkdownPlugin, { icon: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;colorful&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> })</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  vite: {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    plugins: [</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">fileTreeVitePlugin</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">()],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">})</span></span></code></pre></div></div><div class="vp-code-block-title"><div class="vp-code-block-title-bar"><span class="vp-code-block-title-text" data-title=".vitepress/theme/index.ts">.vitepress/theme/index.ts</span></div><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;virtual:file-tree.css&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> type</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { Theme } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { enhanceAppWithCodeTree } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-plugin-code-tree/client&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> DefaultTheme </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress/theme&#39;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> default</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  extends: DefaultTheme,</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">  enhanceApp</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">ctx</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    enhanceAppWithCodeTree</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(ctx)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">} </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">satisfies</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> Theme</span></span></code></pre></div></div><p><code>fileTreeVitePlugin</code> 同时由 <code>vitepress-plugin-code-tree</code> 和 <code>vitepress-plugin-file-tree</code> 导出。同时在传统模式下使用两个插件时，只需注册一次 <code>fileTreeVitePlugin()</code> 并导入一次 <code>virtual:file-tree.css</code>；仅使用其中一个插件时，直接从该插件包中导入 <code>fileTreeVitePlugin</code> 即可。</p><h2 id="语法" tabindex="-1">语法 <a class="header-anchor" href="#语法" aria-label="Permalink to “语法”">​</a></h2><p>插件提供两种语法来渲染代码树：用于内联文件内容的容器语法，以及用于从目录加载文件的嵌入语法。</p><h3 id="容器语法" tabindex="-1">容器语法 <a class="header-anchor" href="#容器语法" aria-label="Permalink to “容器语法”">​</a></h3><p>使用 <code>::: code-tree</code> 容器，内部包含围栏代码块。每个围栏代码块必须通过信息字符串中的 <code>[文件名]</code> 语法声明文件名。</p><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">::: code-tree title=&quot;项目结构&quot;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`ts [index.ts]</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> a</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 1</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`rs [main.rs]</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">fn</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> main</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">() {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    println!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;Hello, world!&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:::</span></span></code></pre></div><h4 id="容器属性" tabindex="-1">容器属性 <a class="header-anchor" href="#容器属性" aria-label="Permalink to “容器属性”">​</a></h4><table tabindex="0"><thead><tr><th>属性</th><th>说明</th><th>默认值</th></tr></thead><tbody><tr><td><code>title</code></td><td>代码树标题</td><td>-</td></tr><tr><td><code>height</code></td><td>代码树容器高度</td><td><code>420px</code></td></tr><tr><td><code>entry</code></td><td>入口文件，默认打开</td><td>-</td></tr><tr><td><code>show-sidebar</code></td><td>是否默认显示侧边栏</td><td><code>false</code></td></tr></tbody></table><h4 id="默认激活文件" tabindex="-1">默认激活文件 <a class="header-anchor" href="#默认激活文件" aria-label="Permalink to “默认激活文件”">​</a></h4><p>在围栏代码块的信息字符串中添加 <code>:active</code> 标记，可以将该文件设为默认激活的文件：</p><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">::: code-tree</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`ts [index.ts] :active</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> a</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 1</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`ts [utils.ts]</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> const</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> noop</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> () </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">=&gt;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {}</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:::</span></span></code></pre></div><h3 id="嵌入语法" tabindex="-1">嵌入语法 <a class="header-anchor" href="#嵌入语法" aria-label="Permalink to “嵌入语法”">​</a></h3><p>使用 <code>@[code-tree](dir)</code> 嵌入一个目录作为代码树。目录中的文件会被自动加载并渲染。</p><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">@[</span><span style="--shiki-light:#032F62;--shiki-light-text-decoration:underline;--shiki-dark:#DBEDFF;--shiki-dark-text-decoration:underline;">code-tree</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">](</span><span style="--shiki-light:#24292E;--shiki-light-text-decoration:underline;--shiki-dark:#E1E4E8;--shiki-dark-text-decoration:underline;">./src</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span></code></pre></div><p><code>dir</code> 支持以下路径前缀：</p><table tabindex="0"><thead><tr><th>前缀</th><th>说明</th></tr></thead><tbody><tr><td><code>@</code></td><td>相对于 VitePress <code>srcDir</code></td></tr><tr><td><code>/</code></td><td>相对于 VitePress 项目根目录</td></tr><tr><td>-</td><td>相对于当前 markdown 文件所在目录</td></tr></tbody></table><h4 id="嵌入属性" tabindex="-1">嵌入属性 <a class="header-anchor" href="#嵌入属性" aria-label="Permalink to “嵌入属性”">​</a></h4><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">@[</span><span style="--shiki-light:#032F62;--shiki-light-text-decoration:underline;--shiki-dark:#DBEDFF;--shiki-dark-text-decoration:underline;">code-tree title=&quot;源码&quot; height=&quot;500px&quot; entry=&quot;index.ts&quot; show-sidebar=true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">](</span><span style="--shiki-light:#24292E;--shiki-light-text-decoration:underline;--shiki-dark:#E1E4E8;--shiki-dark-text-decoration:underline;">./src</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span></code></pre></div><h2 id="配置" tabindex="-1">配置 <a class="header-anchor" href="#配置" aria-label="Permalink to “配置”">​</a></h2><h3 id="codetreepluginoptions" tabindex="-1">CodeTreePluginOptions <a class="header-anchor" href="#codetreepluginoptions" aria-label="Permalink to “CodeTreePluginOptions”">​</a></h3><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">interface</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> CodeTreePluginOptions</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> extends</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> FileTreePluginOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  /**</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * 代码树容器默认高度</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">@default</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">420px</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   */</span></span>
<span class="line"><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">  height</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">?:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> string</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> number</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  /**</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * 忽略文件的 glob 路径模式</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * 在通过嵌入语法从目录加载文件时生效</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * node_modules 和 .DS_Store 始终会被忽略</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">@default</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> []</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   */</span></span>
<span class="line"><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">  ignores</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">?:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> string</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  /**</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * 资源文件加载器</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * 使用 \`@[code-tree](dir)\` 嵌入目录时，用于加载资源文件</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * 自定义加载器会合并到内置加载器之前，因此具有更高优先级</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">@default</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> []</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   */</span></span>
<span class="line"><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">  loaders</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">?:</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> CodeTreeFileLoader</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[]</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div><p><code>CodeTreePluginOptions</code> 还继承了 <code>FileTreePluginOptions</code> 中的以下选项：</p><table tabindex="0"><thead><tr><th>选项</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>icon</code></td><td><code>&#39;default&#39; | &#39;colorful&#39;</code></td><td><code>&#39;default&#39;</code></td><td>图标样式。<code>colorful</code> 会根据文件或文件夹名称选择对应的彩色图标。</td></tr><tr><td><code>expandedIcon</code></td><td><code>boolean</code></td><td><code>default</code> 时为 <code>true</code>，<code>colorful</code> 时为 <code>false</code></td><td>是否为展开的文件夹使用不同的图标。</td></tr></tbody></table><p>使用 <code>icon: &#39;colorful&#39;</code> 时，需要安装可选依赖：</p><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> -D</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> @iconify-json/vscode-icons</span></span></code></pre></div><h3 id="文件加载器" tabindex="-1">文件加载器 <a class="header-anchor" href="#文件加载器" aria-label="Permalink to “文件加载器”">​</a></h3><p>加载器用于嵌入语法加载文件内容。插件内置了常见文件类型的加载器，自定义加载器会合并到内置加载器之前，因此具有更高优先级。</p><p>内置加载器覆盖以下文件类型：</p><ul><li>点文件（<code>.git*</code>、<code>.env*</code>、<code>.*ignore</code>、<code>.npmrc</code>）：以纯文本渲染</li><li><code>.XXXrc</code> 配置文件（如 <code>.eslintrc</code>）：以 JSON 格式渲染</li><li>图片文件：渲染为 <code>&lt;img&gt;</code> 标签，并正确解析 <code>src</code></li><li>Shiki 支持的源文件：渲染为带语法高亮的围栏代码块</li></ul><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> codeTree, { loadCodeContent } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-plugin-code-tree&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { defineConfig } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-tuck&#39;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> default</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> defineConfig</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  plugins: [</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    codeTree</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      height: </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;500px&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      ignores: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;**/*.test.ts&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      loaders: [</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">          filter: [</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;**/*.md&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">],</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">          load</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">: (</span><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">file</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">=&gt;</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> loadCodeContent</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(file, </span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;md&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        },</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    }),</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  ],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">})</span></span></code></pre></div><p><code>filter</code> 字段接受 glob 模式字符串、glob 模式数组，或接收 <code>CodeTreeFile</code> 并返回布尔值的断言函数。</p><h2 id="示例" tabindex="-1">示例 <a class="header-anchor" href="#示例" aria-label="Permalink to “示例”">​</a></h2><h3 id="容器语法-1" tabindex="-1">容器语法 <a class="header-anchor" href="#容器语法-1" aria-label="Permalink to “容器语法”">​</a></h3><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:::code-tree title=&quot;代码树&quot; show-sidebar</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`ts [index.ts]</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> a</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 1</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`rs [main.rs]</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">fn</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> main</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">() {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    println!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;Hello, world!&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:::</span></span></code></pre></div>`,43),o(S,{title:`代码树`,"entry-file":`index.ts`,"show-sidebar":``},{"file-tree":a(()=>[o(x,{filename:`index.ts`,level:1,type:`file`,expanded:``,filepath:`index.ts`,icon:`file-type-typescript`}),o(x,{filename:`main.rs`,level:1,type:`file`,expanded:``,filepath:`main.rs`,icon:`file-type-rust`})]),default:a(()=>[f[4]||=d(`div`,{"data-filepath":`index.ts`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`index.ts`},`index.ts`)]),d(`div`,{class:`language-ts`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`ts`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`const`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},` a`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` =`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},` 1`)])])])])],-1),f[5]||=d(`div`,{"data-filepath":`main.rs`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`main.rs`},`main.rs`)]),d(`div`,{class:`language-rs`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`rs`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`fn`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` main`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`() {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    println!`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"Hello, world!"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`);`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)])])])])],-1)]),_:1}),f[41]||=c(`<h3 id="嵌入语法-1" tabindex="-1">嵌入语法 <a class="header-anchor" href="#嵌入语法-1" aria-label="Permalink to “嵌入语法”">​</a></h3><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">@[</span><span style="--shiki-light:#032F62;--shiki-light-text-decoration:underline;--shiki-dark:#DBEDFF;--shiki-dark-text-decoration:underline;">code-tree title=&quot;代码树&quot; show-sidebar</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">](</span><span style="--shiki-light:#24292E;--shiki-light-text-decoration:underline;--shiki-dark:#E1E4E8;--shiki-dark-text-decoration:underline;">@/zh</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span></code></pre></div>`,2),o(S,{title:`代码树`,"entry-file":`guide/api.md`,"show-sidebar":``},{"file-tree":a(()=>[o(x,{filename:`guide`,level:1,type:`folder`,expanded:``,icon:`default-folder`,"expanded-icon":`default-folder-opened`},{default:a(()=>[o(x,{filename:`api.md`,level:2,type:`file`,expanded:``,filepath:`guide/api.md`,icon:`file-type-markdown`}),o(x,{filename:`plugin-dev.md`,level:2,type:`file`,expanded:``,filepath:`guide/plugin-dev.md`,icon:`file-type-markdown`}),o(x,{filename:`quick-start.md`,level:2,type:`file`,expanded:``,filepath:`guide/quick-start.md`,icon:`file-type-markdown`}),o(x,{filename:`toolkit.md`,level:2,type:`file`,expanded:``,filepath:`guide/toolkit.md`,icon:`file-type-markdown`}),o(x,{filename:`wrap-plugin.md`,level:2,type:`file`,expanded:``,filepath:`guide/wrap-plugin.md`,icon:`file-type-markdown`})]),_:1}),o(x,{filename:`plugins`,level:1,type:`folder`,expanded:``,icon:`folder-type-plugin`,"expanded-icon":`folder-type-plugin-opened`},{default:a(()=>[o(x,{filename:`abbr.md`,level:2,type:`file`,expanded:``,filepath:`plugins/abbr.md`,icon:`file-type-markdown`}),o(x,{filename:`annotation.md`,level:2,type:`file`,expanded:``,filepath:`plugins/annotation.md`,icon:`file-type-markdown`}),o(x,{filename:`caniuse.md`,level:2,type:`file`,expanded:``,filepath:`plugins/caniuse.md`,icon:`file-type-markdown`}),o(x,{filename:`code-collapse.md`,level:2,type:`file`,expanded:``,filepath:`plugins/code-collapse.md`,icon:`file-type-markdown`}),o(x,{filename:`code-tree.md`,level:2,type:`file`,expanded:``,filepath:`plugins/code-tree.md`,icon:`file-type-markdown`}),o(x,{filename:`codepen.md`,level:2,type:`file`,expanded:``,filepath:`plugins/codepen.md`,icon:`file-type-markdown`}),o(x,{filename:`collapse.md`,level:2,type:`file`,expanded:``,filepath:`plugins/collapse.md`,icon:`file-type-markdown`}),o(x,{filename:`field.md`,level:2,type:`file`,expanded:``,filepath:`plugins/field.md`,icon:`file-type-markdown`}),o(x,{filename:`file-tree.md`,level:2,type:`file`,expanded:``,filepath:`plugins/file-tree.md`,icon:`file-type-markdown`}),o(x,{filename:`icons.md`,level:2,type:`file`,expanded:``,filepath:`plugins/icons.md`,icon:`file-type-markdown`}),o(x,{filename:`intro.md`,level:2,type:`file`,expanded:``,filepath:`plugins/intro.md`,icon:`file-type-markdown`}),o(x,{filename:`jsfiddle.md`,level:2,type:`file`,expanded:``,filepath:`plugins/jsfiddle.md`,icon:`file-type-markdown`}),o(x,{filename:`mark.md`,level:2,type:`file`,expanded:``,filepath:`plugins/mark.md`,icon:`file-type-markdown`}),o(x,{filename:`mermaid.md`,level:2,type:`file`,expanded:``,filepath:`plugins/mermaid.md`,icon:`file-type-markdown`}),o(x,{filename:`npm-to.md`,level:2,type:`file`,expanded:``,filepath:`plugins/npm-to.md`,icon:`file-type-markdown`}),o(x,{filename:`obsidian.md`,level:2,type:`file`,expanded:``,filepath:`plugins/obsidian.md`,icon:`file-type-markdown`}),o(x,{filename:`pdf.md`,level:2,type:`file`,expanded:``,filepath:`plugins/pdf.md`,icon:`file-type-markdown`}),o(x,{filename:`plantuml.md`,level:2,type:`file`,expanded:``,filepath:`plugins/plantuml.md`,icon:`file-type-markdown`}),o(x,{filename:`plot.md`,level:2,type:`file`,expanded:``,filepath:`plugins/plot.md`,icon:`file-type-markdown`}),o(x,{filename:`qrcode.md`,level:2,type:`file`,expanded:``,filepath:`plugins/qrcode.md`,icon:`file-type-markdown`}),o(x,{filename:`repo-card.md`,level:2,type:`file`,expanded:``,filepath:`plugins/repo-card.md`,icon:`file-type-markdown`}),o(x,{filename:`stackblitz.md`,level:2,type:`file`,expanded:``,filepath:`plugins/stackblitz.md`,icon:`file-type-markdown`}),o(x,{filename:`steps.md`,level:2,type:`file`,expanded:``,filepath:`plugins/steps.md`,icon:`file-type-markdown`}),o(x,{filename:`video.md`,level:2,type:`file`,expanded:``,filepath:`plugins/video.md`,icon:`file-type-markdown`}),o(x,{filename:`watermark.md`,level:2,type:`file`,expanded:``,filepath:`plugins/watermark.md`,icon:`file-type-markdown`})]),_:1}),o(x,{filename:`config.ts`,level:1,type:`file`,expanded:``,filepath:`config.ts`,icon:`file-type-typescript`}),o(x,{filename:`index.md`,level:1,type:`file`,expanded:``,filepath:`index.md`,icon:`file-type-readme`})]),default:a(()=>[f[6]||=d(`div`,{"data-filepath":`guide/api.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/api.md`},`guide/api.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# API 参考`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-tuck"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## vitepress-tuck`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### defineConfig`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`defineConfig` 是 `vitepress-tuck` 的核心函数，用于替代 VitePress 的 `defineConfig`。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function defineConfig<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`ThemeConfig`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` =`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` DefaultTheme.Config`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  config: UserConfig<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NoInfer`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<ThemeConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>> & TuckConfig,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): UserConfig<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NoInfer`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<ThemeConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 参数`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 参数     | 类型                      | 说明                                |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ------------------------- | ----------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `config` | `UserConfig & TuckConfig` | VitePress 原始配置 + `plugins` 选项 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`TuckConfig` 定义：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface TuckConfig {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * vitepress 插件列表`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins?: VitepressPlugin[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * unplugin-vue-components 插件选项`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   * 设置为 `false` 可关闭自动组件注入")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   *`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @see - https://github.com/unplugin/unplugin-vue-components`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  components?: ComponentsOptions | false`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 返回值`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"返回合并后的完整 VitePress 配置对象 `UserConfig`，且不会修改传入的插件对象或配置对象。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 工作原理`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"1. 校验插件名称（非空且唯一），并按其 `enforce`（`pre` → 普通 → `post`）稳定排序")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"2. 遍历 `plugins` 数组，收集 `client` 描述、`componentResolver`、生命周期钩子和配置片段，且不修改原始插件与用户配置对象")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"3. 按插件顺序合并每个插件的 `markdown`、`vite`、`vue` 以及可选的 `config` 贡献，最后合并用户顶层配置（重叠的标量字段以用户配置为准）")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"4. 收集已定义的钩子（`buildEnd`、`transformHead`、`transformHtml`、`transformPageData`、`postRender`），并按策略合并：")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   - `markdown.config` / `markdown.preConfig`：由 VitePress 的 `mergeConfig` 按插件顺序链式合并，用户配置在最后")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   - `buildEnd`：插件钩子并发执行，随后执行用户钩子")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   - `transformHead`：插件钩子并发执行并按插件顺序拼接结果，随后执行用户钩子")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   - `transformHtml`、`transformPageData`、`postRender`：按插件顺序串行链式执行，最后执行用户钩子")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   - 仅当至少一个插件提供某个钩子时才会包装该钩子`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"5. 将插件中的 `client` 配置注入到内置的 `virtual:enhance-app` 虚拟模块，`client.entry` 默认为 `${name}/client`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"6. 在需要时将插件中的 `componentResolver` 收集到内置的 `unplugin-vue-components` 解析器列表")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"7. 当存在 `configResolved` 时，通过内置生命周期 Vite 插件执行插件的 `configResolved` 钩子")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### definePlugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"用于定义 VitePress 插件。除了类型推断外，它还会将传入工厂函数的参数自动附加到返回插件的 `options` 字段上，供其他插件通过 `getPluginOptions` 读取；若工厂显式返回 `options` 字段，则以显式值为准。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { definePlugin } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function definePlugin<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugin: (option?: T) => VitepressPlugin<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): (option?: T) => VitepressPlugin<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 参数`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 参数     | 类型                                | 说明                                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ----------------------------------- | ------------------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `plugin` | `(option?: T) => VitepressPlugin<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` | 插件工厂函数，接收可选配置项，返回插件对象 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### VitepressPlugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`插件对象的类型定义：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type ClientImport = string | { from: string; name?: string }`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface VitepressPlugin<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Options`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` =`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> extends Pick<`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  UserConfig,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  'markdown' | 'vite' | 'vue' | 'buildEnd' | 'transformHead' | 'transformHtml' | 'transformPageData' | 'postRender'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 插件名称（必填，非空且唯一）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: string`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 传给插件工厂的选项，供其他插件读取共享。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 通常由 definePlugin 自动附加；显式设置时以显式值为准。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 按引用共享，应视为只读。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  options?: Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 插件处理顺序：'pre' | 'post'（默认普通顺序）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enforce?: 'pre' | 'post'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 客户端配置，用于自动注入到 virtual:enhance-app`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client?: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"     * 客户端入口模块标识符，默认为 `${name}/client`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    entry?: string`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * 自定义导入。字符串项为兼容旧用法的原始代码；`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * 对象项由框架安全生成导入语句。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    imports?: ClientImport[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"     * 副作用样式导入（等价于 `imports` 中的 `{ from }` 项）")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    styles?: string[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * 客户端增强函数名。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * - 未设置: 不注入 enhanceApp 函数`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"     * - true: 默认函数名为 `enhanceApp`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * - 字符串: 指定函数名`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhance?: string | boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 组件解析器，用于 unplugin-vue-components 自动按需导入。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 字符串项会从插件客户端入口解析。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  componentResolver?: ComponentResolver | string[] | (string | ComponentResolver)[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 插件额外贡献的 VitePress 配置。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 在用户配置之前合并；由 vitepress-tuck 自身处理的特殊字段被排除。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  config?: Partial<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Omit`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    UserConfig,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`    'markdown'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'vite'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'vue'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'buildEnd'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'transformHead'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'transformHtml'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'transformPageData'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'postRender'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'extends'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  >>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 在 Vite 解析完最终配置后调用一次。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  configResolved?: (config: ViteResolvedConfig) => Awaitable<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`void`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 支持的 VitePress 配置项`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性                | 类型                              | 说明                                                                  |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------------- | --------------------------------- | --------------------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `markdown`          | `UserConfig['markdown']`          | Markdown 相关配置，常用于 `markdown.config` 注册 markdown-it 插件     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `vite`              | `UserConfig['vite']`              | Vite 配置，用于注册 Vite 插件和优化配置                               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `vue`               | `UserConfig['vue']`               | Vue 应用级别的配置                                                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `config`            | `Partial<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`UserConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`             | 插件额外贡献的 VitePress 配置，在用户配置之前合并                     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `buildEnd`          | `UserConfig['buildEnd']`          | 构建完成钩子（插件并发执行，用户钩子最后执行）                        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformHead`     | `UserConfig['transformHead']`     | 转换 HTML 头部钩子（插件并发并按顺序合并结果，用户钩子最后执行）      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformHtml`     | `UserConfig['transformHtml']`     | 转换 HTML 钩子（顺序链式执行，用户钩子最后执行）                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformPageData` | `UserConfig['transformPageData']` | 转换页面数据钩子（顺序链式执行，用户钩子最后执行）                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `postRender`        | `UserConfig['postRender']`        | 页面渲染后钩子（顺序链式执行，用户钩子最后执行）                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `configResolved`    | `(config: ViteResolvedConfig) => Awaitable<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`void`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` | Vite 解析最终配置后的生命周期钩子                     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `options`           | `Options`                         | 插件共享的 options，默认由 `definePlugin` 自动附加                     |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### getPluginOptions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"读取其他插件共享的 options。只能在钩子或 `defineConfig` 之后调用；未注册或未提供 options 时返回 `undefined`。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { getPluginOptions } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function getPluginOptions<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`K`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` keyof`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` PluginOptionsRegistry`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: K,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): PluginOptionsRegistry[K] | undefined`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function getPluginOptions<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` =`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>(name: string): T | undefined`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 参数`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 参数   | 类型     | 说明                                         |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------ | -------- | -------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `name` | `string` | 目标插件名称，或通过声明合并注册的插件名键 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 声明合并`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"插件包可以扩展 `PluginOptionsRegistry`，使调用方无需显式传入泛型参数：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`declare module 'vitepress-tuck' {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  interface PluginOptionsRegistry {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    'vitepress-plugin-my-plugin': MyPluginOptions`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const options = getPluginOptions('vitepress-plugin-my-plugin')`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### hasPlugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`判断指定名称的插件是否已注册（用于区分“插件不存在”和“插件存在但未传 options”）。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { hasPlugin } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function hasPlugin(name: string): boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### getPlugins`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"返回当前生效的 `defineConfig` 所注册的用户插件只读列表（按 `enforce` 排序，不包含内置插件）。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { getPlugins } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function getPlugins(): readonly PluginInfo[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface PluginInfo<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Options`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` =`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  readonly name: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  readonly enforce?: 'pre' | 'post'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  readonly options: Options | undefined`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### virtual:enhance-app`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`virtual:enhance-app` 是一个虚拟模块，由 `vitepress-tuck` 内置提供。它自动收集所有插件的 `client` 配置并生成对应的代码。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`使用时在主题入口中导入，并等待或返回它：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import enhanceApp from 'virtual:enhance-app'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  async enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    await enhanceApp(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"生成的模块是异步的，会按插件顺序依次执行插件的增强函数。主题的 `enhanceApp` 必须等待或返回它，确保所有插件在应用挂载前完成初始化。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`TypeScript 类型支持需要添加类型引用：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```json [tsconfig.json]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "compilerOptions": {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    "types": ["vitepress-tuck/client-types"]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 内置插件：auto-components`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-tuck` 内置集成了 [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) 插件，提供自动按需组件导入能力。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 默认行为`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 仅当传入 `components` 选项或至少一个插件声明 `componentResolver` 时注入")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 默认不扫描用户目录（`dirs: []`）；插件的 `componentResolver` 会与用户选项合并")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 类型声明文件生成到 `node_modules/.vite/components.d.ts`（可通过 `components.dts` 配置）")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 传入 `components: false` 可完全关闭自动组件注入")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 自定义配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"通过 `defineConfig` 的 `components` 选项可以自定义 `unplugin-vue-components` 的行为：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  components: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // 自定义扫描目录`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    dirs: ['src/components'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // 目录作为命名空间`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    directoryAsNamespace: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // dts: false,`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` // 关闭类型声明生成`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // 其他 unplugin-vue-components 选项...`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: tip`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"插件的 `componentResolver` 声明会与用户在 `components` 中的配置合并。插件开发者只需在插件中声明 `componentResolver`，用户即可直接在 Markdown 或 Vue 文件中使用对应组件，无需手动 import。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)])])])])],-1),f[7]||=d(`div`,{"data-filepath":`guide/plugin-dev.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/plugin-dev.md`},`guide/plugin-dev.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# 插件开发`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-tuck"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-tuck` 提供了 `definePlugin` 函数来帮助开发者便捷地创建 VitePress 插件。通过 `definePlugin`，你可以将原本需要用户分散配置的 `markdown`、`vite`、`vue` 等选项集中在一个插件函数中。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 基本结构`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"一个基于 `vitepress-tuck` 的插件由以下部分组成：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { definePlugin } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default definePlugin((options?: MyPluginOptions) => ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-my-plugin',`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // 可选排序：'pre' | 'post'（默认为普通顺序）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enforce: 'post',`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // 客户端配置：自动注入到 virtual:enhance-app`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"    entry: 'vitepress-plugin-my-plugin/client', // 可选，默认为 `${name}/client`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    styles: ['vitepress-plugin-my-plugin/style.css'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    imports: [{ from: 'some-package/client', name: 'setup' }],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhance: 'enhanceAppWithMyPlugin',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // 组件解析器：声明插件提供的组件，支持自动按需导入`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  componentResolver: ['MyComponent', 'OtherComponent'],`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Markdown 配置：注册 markdown-it 插件`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(myMarkdownPlugin, options?.markdownOptions)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Vite 配置`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [myVitePlugin(options?.viteOptions)],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // 插件额外贡献的 VitePress 配置（在用户配置之前合并）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  config: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    head: [['meta', { name: 'my-plugin', content: 'enabled' }]],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Vite 解析最终配置后的生命周期钩子`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  configResolved(viteConfig) { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // 其他 VitePress 钩子`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  buildEnd: (site) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  transformHead: (ctx) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  transformHtml: (code, id, ctx) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  transformPageData: (pageData, ctx) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  postRender: (context) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 核心概念`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### name 与 enforce`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"每个插件必须有一个非空且唯一的 `name`，用于标识和调试。重复名称会在 `defineConfig` 时抛出错误：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-my-plugin',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // 可选：'pre' 在普通插件之前处理，'post' 在普通插件之后处理`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enforce: 'post',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`enforce` 控制处理顺序，影响钩子顺序、组件解析器顺序以及 `virtual:enhance-app` 的调用顺序。排序是稳定的，相同权重内保持数组顺序。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### client`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`client` 配置用于向客户端注入代码。`vitepress-tuck` 会自动将这些代码注入到 `virtual:enhance-app` 虚拟模块中。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### client.entry`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"客户端入口的模块标识符，默认为 `${name}/client`，因此包名与插件名可以解耦：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    entry: 'actual-package/custom-client',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhance: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### client.styles`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"副作用样式导入，等价于在 `client.imports` 中写入 `{ from: string }` 项：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    styles: ['vitepress-plugin-my-plugin/style.css'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### client.imports`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"自定义导入。对象项由核心安全生成；字符串项仍为兼容旧用法保留，但已不再推荐，建议使用对象项或 `styles`：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    imports: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      { from: 'vitepress-plugin-my-plugin/style.css' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      { from: 'some-package/client', name: 'setup' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // 兼容旧写法（仍支持）：`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // 'import "vitepress-plugin-my-plugin/style.css"',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### client.enhance`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"指定插件的客户端增强函数名。该函数会通过生成的异步 `virtual:enhance-app` 模块，在 VitePress 主题的 `enhanceApp(ctx)` 中调用。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 设置为 `true` 时，默认函数名为 `enhanceApp`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 设置为字符串时，函数名为该字符串`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhance: 'enhanceAppWithMyPlugin',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`对应的，在插件的客户端入口文件中导出同名函数：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// client/index.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { EnhanceAppContext } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export function enhanceAppWithMyPlugin({ app }: EnhanceAppContext) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // 注册组件、指令等`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  app.component('MyComponent', MyComponent)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"生成的模块会按插件顺序依次等待每个增强函数。用户必须在主题入口中等待或返回 `enhanceApp(ctx)`，确保所有插件在应用挂载前完成初始化。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### componentResolver`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`componentResolver` 用于声明插件提供的 Vue 组件，使其能被内置的 `unplugin-vue-components` 自动按需导入。用户在 Markdown 或 Vue 文件中直接使用组件名即可，无需手动 import。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 字符串数组形式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"最简单的形式是传入组件名数组，这些组件会从插件客户端入口（`client.entry`，默认为 `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`插件名`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">/client`）自动解析：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-my-plugin',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  componentResolver: ['MyComponent', 'OtherComponent'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`对应的，在插件的客户端入口中导出这些组件：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// client/index.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import MyComponent from './components/MyComponent.vue'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import OtherComponent from './components/OtherComponent.vue'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export { MyComponent, OtherComponent }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 自定义 ComponentResolver`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"对于更复杂的解析逻辑，可以传入来自 `unplugin-vue-components` 的 `ComponentResolver` 对象：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { ComponentResolver } from 'unplugin-vue-components'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const myResolver: ComponentResolver = {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  type: 'component',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  resolve: (name) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    if (name.startsWith('My')) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      return { name, from: 'vitepress-plugin-my-plugin/client' }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default definePlugin(() => ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-my-plugin',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  componentResolver: myResolver,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: tip`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"当插件同时设置了 `client.enhance` 用于注册组件和 `componentResolver` 时，推荐使用 `componentResolver` 来实现按需导入，这样可以减少不必要的组件打包。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### markdown`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`配置 markdown-it 插件，用于扩展 Markdown 语法：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // 注册自定义容器`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(containerPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // 注册行内规则`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.inline.ruler.before('emphasis', 'my_rule', myRule)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`markdown.config` 与 `markdown.preConfig` 会按插件顺序、用户配置在后的方式顺序合并，保持 markdown-it 的注册顺序。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vite`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`配置 Vite 插件和优化选项：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [myVitePlugin()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ssr: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      noExternal: ['my-plugin-package'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"如果插件的客户端入口引用了 `vitepress-plugin-toolkit/client` 的组件，请声明自身包为 `ssr.noExternal`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`（vitepress-tuck 不再为所有站点硬编码 toolkit）：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ssr: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      noExternal: ['my-plugin-package'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 配置贡献`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"插件可以通过 `config` 贡献额外的 VitePress 配置。贡献按插件顺序合并，并位于用户顶层配置之前，因此重叠的标量字段以用户配置为准。由 vitepress-tuck 自身处理的字段（`markdown`、`vite`、`vue`、钩子、`extends`）会被排除：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  config: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    head: [['meta', { name: 'my-plugin', content: 'enabled' }]],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    themeConfig: { myPlugin: { enabled: true } },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 钩子函数`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`definePlugin` 支持 VitePress 的各种钩子函数。插件钩子按插件顺序执行，用户自身的钩子始终最后执行：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 钩子                | 说明           | 执行方式                                                   |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------------- | -------------- | ---------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `buildEnd`          | 构建完成时触发 | 插件钩子并发执行，随后执行用户钩子                         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformHead`     | 转换 HTML 头部 | 插件钩子并发执行并按顺序合并结果，随后执行用户钩子         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformHtml`     | 转换 HTML 内容 | 顺序链式传递，随后执行用户钩子                             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformPageData` | 转换页面数据   | 顺序链式传递，随后执行用户钩子                             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `postRender`        | 页面渲染后触发 | 顺序链式传递，随后执行用户钩子                             |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`仅当至少一个插件提供某个钩子时才会包装该钩子。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### configResolved`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`configResolved` 在 Vite 解析完最终配置后调用一次。钩子按插件顺序串行执行，错误会附带插件名称：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  configResolved(viteConfig) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // viteConfig 是 Vite 解析后的配置（不是 VitePress 解析后的站点配置）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 插件间共享 options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`definePlugin` 会自动将传入工厂函数的参数附加到插件对象的 `options` 字段上，供其他插件通过 `getPluginOptions` 读取。所有插件工厂在 `defineConfig` 调用前已执行完毕，因此读取不受 `plugins` 数组顺序与 `enforce` 影响：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { definePlugin, getPluginOptions, hasPlugin } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// 生产者：传入的 options 会自动共享`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export const producer = definePlugin((options?: MyOptions) => ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-producer',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: { config: (md) => { /* ... */ } },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// 消费者：在钩子或生命周期中读取`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export const consumer = definePlugin(() => ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-consumer',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config(md) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      if (!hasPlugin('vitepress-plugin-producer'))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        return`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      const options = getPluginOptions<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`MyOptions`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>('vitepress-plugin-producer')`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // ...`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"若需要共享带默认值的归一化选项，可在返回的插件对象中显式声明 `options`，显式值会优先生效；不使用 `definePlugin` 的插件手动提供 `options` 字段即可参与共享：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export const normalized = definePlugin((options?: MyOptions) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  const resolved = { ...defaultOptions, ...options }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  return {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    name: 'vitepress-plugin-normalized',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    options: resolved,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    markdown: { config: (md) => md.use(myMarkdownPlugin, resolved) },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"插件包可以通过声明合并扩展 `PluginOptionsRegistry`，让调用方无需显式传入泛型参数：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`declare module 'vitepress-tuck' {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  interface PluginOptionsRegistry {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    'vitepress-plugin-producer': MyOptions`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const options = getPluginOptions('vitepress-plugin-producer') // 自动推导为 MyOptions | undefined`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`注意事项：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 只能在钩子或 `defineConfig` 之后读取。插件工厂函数执行时 `defineConfig` 尚未运行，无法获取其他插件的 options；")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 共享仅限 Node 侧，客户端代码无法直接读取，需要通过虚拟模块序列化所需数据；`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- options 按引用共享，应视为只读；`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 同一进程多次调用 `defineConfig` 时，插件与用户钩子通过异步上下文隔离读取各自配置；未受包装的嵌套 Vite 插件钩子会回退到最近一次 `defineConfig` 的注册表；")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 内置插件不参与共享，`getPlugins()` 仅返回按 `enforce` 排序后的用户插件。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 客户端代码组织`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`当插件需要提供客户端代码（如 Vue 组件）时，推荐以下目录结构：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: file-tree title="my-plugin"`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- my-plugin`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - src`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - client`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - components`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        - MyComponent.vue`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - index.ts # 导出 enhanceApp 函数`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - node`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - myPlugin.ts # 插件核心逻辑`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - index.ts # 插件入口，使用 definePlugin`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - package.json`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - tsconfig.json`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"在 `package.json` 中配置 `exports`，将客户端代码单独导出：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```json")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "exports": {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ".": {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      "types": "./dist/node/index.d.ts",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      "default": "./dist/node/index.js"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    "./client": {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      "browser": "./dist/client/browser/index.js",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      "default": "./dist/client/ssr/index.js"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 推荐使用 vitepress-plugin-toolkit`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-plugin-toolkit` 提供了丰富的工具函数来辅助插件开发，包括：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createContainerPlugin` - 创建 markdown-it 自定义容器")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createContainerSyntaxPlugin` - 创建自定义语法容器")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createEmbedRuleBlock` - 创建嵌入语法块")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `resolveAttrs` / `stringifyAttrs` - 属性解析和序列化")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createLogger` - 日志工具")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createLocales` - 国际化支持")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `useSize` - 响应式尺寸计算")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`详细 API 请参考 [Toolkit API 文档](./toolkit)。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 完整示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"以下是一个基于 `definePlugin` 开发的简单步骤插件：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [node/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { definePlugin } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { createContainerPlugin } from 'vitepress-plugin-toolkit'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export const stepsPlugin = (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createContainerPlugin(md, 'steps', {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    before: () => '<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`div`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` class`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vp-steps"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default definePlugin(() => ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-steps',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    styles: ['vitepress-plugin-steps/style.css'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(stepsPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`用户使用时只需：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import steps from 'vitepress-plugin-steps'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [steps()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[8]||=d(`div`,{"data-filepath":`guide/quick-start.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/quick-start.md`},`guide/quick-start.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark has-diff`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# 快速开始`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## 什么是 vitepress-tuck？`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 为 VitePress 提供了简单灵活、低门槛的插件开发与接入能力。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`它通过包装 VitePress 的 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`defineConfig`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`，提供额外的 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 选项，将插件接入的复杂度转移到插件内部，用户只需在 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 数组中添加插件。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`npm`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` install`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` vitepress`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` vitepress-tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## 在 VitePress 站点中使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: steps`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`-`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},` ### 替换配置文件`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  将 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`.vitepress/config.ts`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 中的 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`defineConfig`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 替换为 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 的 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`defineConfig`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  ```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line diff remove`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`  import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { defineConfig } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`  import { defineConfig } from 'vitepress-tuck' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`  export default defineConfig({`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    plugins: [`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`      // 在这里添加插件`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    // 其他 VitePress 配置项 ...`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`  })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  ```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`-`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},` ### 配置客户端入口`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  在 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`.vitepress/theme/index.ts`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 中引入 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`virtual:enhance-app`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  ```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`  import`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { Theme } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress'`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`  import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` enhanceApp `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'virtual:enhance-app'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`  import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`  export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    async enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`      await enhanceApp(ctx) // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`  } satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  ```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"  `virtual:enhance-app`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 是一个虚拟模块，`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 会自动将插件的客户端代码注入其中，无需手动配置。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  生成的 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`enhanceApp`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 是异步函数，请在主题的 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`enhanceApp`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 中等待或返回它。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`-`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},` ### TypeScript 支持`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  如果项目使用 TypeScript，在 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`tsconfig.json`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 中添加类型引用：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  ```json")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`    "compilerOptions"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`      "types"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: [`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-tuck/client-types"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  ```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## 使用插件`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`插件使用非常简单，只需在 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 中导入并调用即可：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { defineConfig } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` steps `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-plugin-steps'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` mermaid `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-plugin-mermaid-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` defineConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    steps`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    mermaid`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`      // 可以传入插件配置项`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`每个插件的配置项请参考对应的插件文档。`)])])])])],-1),f[9]||=d(`div`,{"data-filepath":`guide/toolkit.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/toolkit.md`},`guide/toolkit.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Toolkit API`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-toolkit"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-plugin-toolkit` 是 VitePress 插件开发工具包，提供了丰富的工具函数来辅助插件开发。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`安装：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-toolkit`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Node 端 API`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"从 `vitepress-plugin-toolkit` 导入：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createContainerPlugin,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createContainerSyntaxPlugin,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createEmbedRuleBlock,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  resolveAttrs,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  resolveAttr,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  stringifyAttrs,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createLogger,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createLocales,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  getVitepressConfig,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  getLocaleWithPath,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  resolveRouteLink,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  parseRect,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  slugify,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  treatAsHtml,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} from 'vitepress-plugin-toolkit'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### createContainerPlugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"创建 markdown-it 自定义容器插件。用于处理 `::: type` 语法，内容会被 markdown-it 正常解析。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createContainerPlugin(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  md: MarkdownIt,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  type: string,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  options?: ContainerOptions,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): void`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**ContainerOptions：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface ContainerOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 渲染容器起始标签时的回调`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  before?: (info: string, tokens: Token[], index: number, options: Options, env: any) => string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 渲染容器结束标签时的回调`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  after?: (info: string, tokens: Token[], index: number, options: Options, env: any) => string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**使用示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { createContainerPlugin } from 'vitepress-plugin-toolkit'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function myPlugin(md) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createContainerPlugin(md, 'steps', {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    before: () => '<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`div`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` class`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vp-steps"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### createContainerSyntaxPlugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"创建自定义语法容器插件。与 `createContainerPlugin` 不同，内容不会被 markdown-it 解析，需要自行处理。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createContainerSyntaxPlugin(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  md: MarkdownIt,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  type: string,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  render?: RenderRule,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): void`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"容器内的原始内容通过 `token.content` 获取，元数据通过 `token.meta` 获取。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**使用示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { createContainerSyntaxPlugin } from 'vitepress-plugin-toolkit'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function myPlugin(md) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createContainerSyntaxPlugin(md, 'file-tree', (tokens, index) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    const { content, meta } = tokens[index]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"    return `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`div`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` class`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"file-tree"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">${content}</"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`div`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### createEmbedRuleBlock`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"创建嵌入规则块，用于处理 `@[type info](source)` 语法。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createEmbedRuleBlock<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Meta`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` Record`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` any`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  md: MarkdownIt,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  options: EmbedRuleBlockOptions<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Meta`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): void`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**EmbedRuleBlockOptions：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface EmbedRuleBlockOptions<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Meta`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` Record`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` any`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>> {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** 嵌入类型，如 'pdf'、'qrcode' */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  type: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** Token 名称，默认与 type 相同 */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** 插入到哪个规则之前，默认 'code' */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  beforeName?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** 规则选项 */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ruleOptions?: RuleOptions`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  /** 解析 `@[type info](source)` 中的 `info` 和 `source`，转换为元数据对象 */")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  meta: (info: string, source: string) => Meta`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** 从元数据生成内容 */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  content?: (meta: Meta, env: MarkdownEnv) => string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** 渲染函数 */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  render?: (tokens: Token[], index: number, env: MarkdownEnv) => string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**使用示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { createEmbedRuleBlock, resolveAttrs } from 'vitepress-plugin-toolkit'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function myPlugin(md) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createEmbedRuleBlock(md, {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    type: 'pdf',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    meta: (info, source) => ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      attrs: info,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      src: source,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    content: (meta) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"      return `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`VPPdf`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` src`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},'"${meta.src}"'),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}}," ${meta.attrs}"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}}," />`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### resolveAttrs`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`将属性字符串解析为对象。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function resolveAttrs<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` Record`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` any`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> = Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` any`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>>(info: string): T`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`resolveAttrs('width="100%" height="400" dark')`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// => { width: '100%', height: '400', dark: true }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### resolveAttr`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`从信息字符串中解析单个属性值。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function resolveAttr(info: string, key: string): string | undefined`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### stringifyAttrs`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`将属性对象序列化为 HTML 属性字符串。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function stringifyAttrs<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` object`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` = `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`object`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  attrs: T,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  withUndefinedOrNull?: boolean,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  forceStringify?: (keyof T)[],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`stringifyAttrs({ width: '100%', height: 400, dark: true })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// => ' width="100%" :height="400" dark'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### createLogger`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`创建日志记录器实例。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createLogger(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  prefix: string,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  defaultLevel?: LogLevel,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): Logger`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**LogLevel：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type LogLevel = 'info' | 'warn' | 'error' | 'debug' | 'silent'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const logger = createLogger('my-plugin', 'info')`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`logger.info('插件已加载')       // [my-plugin] 插件已加载`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`logger.warn('可能存在问题')     // [my-plugin] 可能存在问题`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`logger.error('发生了错误')     // [my-plugin] 发生了错误`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`logger.debug('调试信息', true)  // [my-plugin] 调试信息`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### createLocales`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`创建多语言配置，自动匹配 VitePress 的语言设置。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createLocales<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`LocaleData`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` Record`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  builtinLocales: BuiltinLocales<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`LocaleData`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  userLocales?: Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` LocaleData`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` LocaleData`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const locales = createLocales(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    [['en', 'en-US'], { chart: 'Chart', source: 'Source' }],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    [['zh', 'zh-CN'], { chart: '图表', source: '源码' }],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  userLocales,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### getVitepressConfig`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`获取当前的 VitePress 站点配置。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function getVitepressConfig(): SiteConfig`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### getLocaleWithPath`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`根据文件路径获取语言信息。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function getLocaleWithPath(path: string): { lang: string, locale: string }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### resolveRouteLink`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`将相对路径转换为 VitePress 的路由链接。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function resolveRouteLink(url: string, env: MarkdownEnv): string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### parseRect`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`解析尺寸字符串，如果传入数字则自动添加单位。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function parseRect(str: string, unit?: string): string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`parseRect('400')     // => '400px'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`parseRect('50%')     // => '50%'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`parseRect('10', 'rem') // => '10rem'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### slugify`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`将字符串转换为 URL 友好的 slug 格式。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function slugify(str: string): string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### treatAsHtml`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`判断文件名是否应作为 HTML 处理（非已知资源扩展名即为 HTML）。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function treatAsHtml(filename: string): boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Client 端 API`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"从 `vitepress-plugin-toolkit/client` 导入：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  VPCopyButton,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  VPLoading,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  useSize,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  isiPhone,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  isWindows,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  isiPad,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  isIOS,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  isMacOS,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  isMobile,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  isSafari,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} from 'vitepress-plugin-toolkit/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### VPCopyButton`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`复制按钮组件。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```vue")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`VPCopyButton`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` :`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`text`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`code`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### VPLoading`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`加载状态组件。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```vue")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`VPLoading`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### useSize`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`响应式尺寸计算 composable。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function useSize<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` HTMLElement`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  el: TemplateRef<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  options: ToRefs<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`SizeOptions`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extraHeight?: MaybeRef<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`number`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  width: Ref<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  height: Ref<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  resize: () => void`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**SizeOptions：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface SizeOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  width?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  height?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ratio?: number | string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 设备检测工具`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 函数          | 说明                     |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------- | ------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isIPhone()`  | 检测是否为 iPhone        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isIPad()`    | 检测是否为 iPad          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isIOS()`     | 检测是否为 iOS 设备      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isMacOS()`   | 检测是否为 macOS         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isWindows()` | 检测是否为 Windows       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isMobile()`  | 检测是否为移动设备       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isSafari()`  | 检测是否为 Safari 浏览器 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Shared 工具`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"从 `vitepress-plugin-toolkit` 或 `vitepress-plugin-toolkit/client` 均可导入：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { isExternal, isLinkWithProtocol } from 'vitepress-plugin-toolkit'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### isExternal`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`判断链接是否为外部链接。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function isExternal(path: string): boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### isLinkWithProtocol`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`判断链接是否包含协议前缀。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function isLinkWithProtocol(link: string): boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## CSS 过渡动画`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-plugin-toolkit` 提供了预定义的 CSS 过渡动画，可在插件中导入：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```css")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/fade-in.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/fade-in-up.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/fade-in-down.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/fade-in-left.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/fade-in-right.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/slide-in-up.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/slide-in-down.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/slide-in-left.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/slide-in-right.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/fade-in-scale-up.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/fade-in-width-expand.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@import 'vitepress-plugin-toolkit/styles/transition/fade-in-height-expand.css';`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[10]||=d(`div`,{"data-filepath":`guide/wrap-plugin.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/wrap-plugin.md`},`guide/wrap-plugin.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# 包装现有插件`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`如果你的 VitePress 站点已经在使用一些插件，或者你有一个尚未封装为 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 模式的插件，你可以轻松地将其包装为兼容的插件形式。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## 为什么需要包装？`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`传统的 VitePress 插件通常需要用户在配置文件中多处配置：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`// 传统的接入方式 —— 配置散落在多处`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { defineConfig } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { someMarkdownPlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'some-plugin'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` defineConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    config`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: (`),d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`md`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`) `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`use`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(someMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`someVitePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`通过包装为 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 插件，用户只需在 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 数组中添加，所有配置由插件内部处理。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## 包装方法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`### 使用 definePlugin 包装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`对于任何已有的插件逻辑，使用 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`definePlugin`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 进行包装：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { definePlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { someMarkdownPlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'some-plugin'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { someVitePlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'some-plugin/vite'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` definePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`((`),d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`options`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`?:`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` MyOptions`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`) `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'vitepress-plugin-some-plugin'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    config`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: (`),d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`md`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`) `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`use`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(someMarkdownPlugin, options)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`someVitePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(options)],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`### 包装仅有 markdown 配置的插件`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`如果插件只涉及 markdown-it 扩展，包装非常简单：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { definePlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` definePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(() `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'vitepress-plugin-my-plugin'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    config`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: (`),d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`md`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`) `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`use`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(myMarkdownItPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`### 包装仅有 vite 配置的插件`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`如果插件只需要 Vite 配置：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { definePlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` myVitePlugin `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vite-plugin-my'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` definePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`((`),d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`options`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`?:`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` MyOptions`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`) `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'vitepress-plugin-my-plugin'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`myVitePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(options)],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`### 包装需要客户端注入的插件`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`如果插件需要在客户端注入组件或样式，需要配置 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`client`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 选项：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { definePlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` definePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(() `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'vitepress-plugin-my-plugin'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},"    // 可选客户端入口，默认为 `${name}/client`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    // entry: 'my-plugin/client',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    styles: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`      // 注入样式`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`      'my-plugin/style.css'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhance: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'enhanceAppWithMyPlugin'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    config`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: (`),d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`md`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`) `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`use`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(myMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ssr: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`      // 确保服务端渲染时能正确打包`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      noExternal: [`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'my-plugin'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`并在客户端入口文件中导出 enhance 函数：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`// client/index.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { EnhanceAppContext } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` MyComponent `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` './components/MyComponent.vue'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` function`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` enhanceAppWithMyPlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`({ `),d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`app`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` }`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`:`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` EnhanceAppContext`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  app.`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`component`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'MyComponent'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, MyComponent)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## 实际案例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`以下是将 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-plugin-group-icons`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 包装为 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 插件的示例：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { groupIconMdPlugin, groupIconVitePlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-plugin-group-icons'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { definePlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` definePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(() `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'vitepress-plugin-group-icons'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    styles: [`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'virtual:group-icons.css'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    config`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: (`),d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`md`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`) `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`use`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(groupIconMdPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`      groupIconVitePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ssr: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      noExternal: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`        'vitepress-plugin-group-icons'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## 保持兼容性`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`包装后的插件仍然可以独立使用（不依赖 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`）。只需在插件的 README 中同时提供两种使用方式：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`// 方式一：vitepress-tuck 模式（推荐）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { defineConfig } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` myPlugin `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'my-plugin'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` defineConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`myPlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`// 方式二：传统 VitePress 模式`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { defineConfig } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { myPlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'my-plugin/raw'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` defineConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    config`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: (`),d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`md`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`) `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`use`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(myPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[11]||=d(`div`,{"data-filepath":`plugins/abbr.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/abbr.md`},`plugins/abbr.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark has-diff`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# 缩写词`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-abbr"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`缩写词插件，为 Markdown 中的缩写词添加可交互的提示框，鼠标悬停或聚焦时显示其完整描述。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"基于 [`markdown-it-abbr`](https://github.com/markdown-it/markdown-it-abbr) 分叉并修改。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-abbr`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import abbr from 'vitepress-plugin-abbr'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [abbr()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { abbrMarkdownPlugin } from 'vitepress-plugin-abbr' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(abbrMarkdownPlugin, {`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        HTML: 'HyperText Markup Language',`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        W3C: 'World Wide Web Consortium',`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`在主题中注册组件：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithAbbr } from 'vitepress-plugin-abbr/client' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithAbbr(ctx) // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `*[缩写]: 完整描述` 语法定义缩写词，定义后该缩写词在文档中出现的所有位置都会被自动识别并渲染为带有提示框的文本。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`HTML 规范由 W3C 维护。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World Wide Web Consortium`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`HTML 规范由 W3C 维护。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World Wide Web Consortium`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 描述支持内联 Markdown`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`缩写词的完整描述支持内联 Markdown 语法，例如加粗、斜体、链接和代码等。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**HTML** 规范由 W3C 维护。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World [Wide Web](https://www.w3.org/) Consortium`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**HTML** 规范由 W3C 维护。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World [Wide Web](https://www.w3.org/) Consortium`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 全局缩写词`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`除了在每个 Markdown 文件中内联定义缩写词外，还可以通过插件选项配置全局缩写词预设。当全局定义与内联定义存在相同的缩写词时，内联定义优先。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import abbr from 'vitepress-plugin-abbr'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    abbr({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      HTML: 'HyperText Markup Language',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      W3C: 'World Wide Web Consortium',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"配置后，所有页面中出现的 `HTML` 和 `W3C` 都会自动渲染为缩写词，无需在每个文件中重复定义。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`鼠标移动或聚焦到下方缩写词上，查看完整描述：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`HTML W3C API CSS`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World Wide Web Consortium`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[API]: Application Programming Interface`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[CSS]: Cascading Style Sheets`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`HTML W3C API CSS`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World Wide Web Consortium`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[API]: Application Programming Interface`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[CSS]: Cascading Style Sheets`)])])])])],-1),f[12]||=d(`div`,{"data-filepath":`plugins/annotation.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/annotation.md`},`plugins/annotation.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark has-diff`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# 注释`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-annotation"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`注释插件，为 Markdown 中的内容添加可交互的注释标记，点击标记后弹出浮层显示注释内容。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`注释内容支持完整的块级 Markdown 语法，同一标签可多次定义，所有定义会作为独立条目展示在浮层中。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-annotation`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import annotation from 'vitepress-plugin-annotation'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [annotation()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { annotationMarkdownPlugin } from 'vitepress-plugin-annotation' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(annotationMarkdownPlugin, {`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        HTML: 'HyperText Markup Language',`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`在主题中注册组件：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithAnnotation } from 'vitepress-plugin-annotation/client' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithAnnotation(ctx) // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `[+标签]: 注释内容` 语法定义注释，然后在文档中使用 `[+标签]` 引用。引用会渲染为一个小的可交互标记，点击后弹出浮层显示注释内容。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`中国古代 **四大名著** [+名著] 家喻户晓。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著]: **《三国演义》** — 以三国时期为背景的历史小说。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`中国古代 **四大名著** [+名著1] 家喻户晓。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著1]: **《三国演义》** — 以三国时期为背景的历史小说。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 注释内容支持块级 Markdown`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`注释内容支持完整的块级 Markdown 语法，包括标题、段落、列表、代码块等。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`该框架基于 [+vue] 构建。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+vue]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ## Vue`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  渐进式 JavaScript 框架，用于构建用户界面。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - 响应式数据绑定`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - 组件化架构`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - [了解更多](https://vuejs.org/)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 多行定义`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`注释定义可以跨多行。续行必须至少缩进两个空格。缩进块内的空行会作为注释内容的一部分被保留。非缩进的内容行（如下一个定义或新段落）会终止多行定义。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`这个概念在 [+detail] 中有详细说明。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+detail]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  这是注释的第一段。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  这是第二段，中间隔了一个空行，`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  但仍然是同一个注释的一部分。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`这一行没有缩进，注释定义到此结束。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 多次定义同一标签`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`同一标签可以多次定义。所有定义会被收集并作为独立条目展示在浮层中，适合为同一引用提供多条相关信息。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`JavaScript 有多个版本 [+js]。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+js]: **ES2015 (ES6)** — 引入了类、模块、箭头函数等。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+js]: **ES2020** — 新增了可选链、空值合并运算符、BigInt 等。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`JavaScript 有多个版本 [+js]。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+js]: **ES2015 (ES6)** — 引入了类、模块、箭头函数等。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+js]: **ES2020** — 新增了可选链、空值合并运算符、BigInt 等。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 全局注释`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`除了在每个 Markdown 文件中内联定义注释外，还可以通过插件选项配置全局注释预设。这对于需要在所有页面中一致注释的术语很有用。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import annotation from 'vitepress-plugin-annotation'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    annotation({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      HTML: 'HyperText Markup Language',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      CSS: ['Cascading Style Sheets', '一种用于描述文档表现的样式表语言。'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`每个全局注释值可以是字符串或字符串数组。当提供数组时，每个元素成为浮层中的一个独立条目，就像同一标签的多个内联定义一样。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`点击下方注释标记，查看完整内容：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`中国古代 **四大名著** [+名著] 家喻户晓。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **《三国演义》：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  以三国时期的历史为背景，描写了魏、蜀、吴三国之间的政治、军事斗争。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **《西游记》：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  讲述了唐僧师徒四人西天取经的故事，充满了神话色彩和奇幻冒险。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **《红楼梦》：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  以贾、史、王、薛四大家族的兴衰为背景，描写了贾宝玉、林黛玉等人的爱情悲剧。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **《水浒传》：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  描写了北宋末年以宋江为首的 108 位好汉在梁山泊聚义的故事。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`中国古代 **四大名著** [+名著] 家喻户晓。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **《三国演义》：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  以三国时期的历史为背景，描写了魏、蜀、吴三国之间的政治、军事斗争。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **《西游记》：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  讲述了唐僧师徒四人西天取经的故事，充满了神话色彩和奇幻冒险。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **《红楼梦》：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  以贾、史、王、薛四大家族的兴衰为背景，描写了贾宝玉、林黛玉等人的爱情悲剧。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+名著]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **《水浒传》：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  描写了北宋末年以宋江为首的 108 位好汉在梁山泊聚义的故事。`)])])])])],-1),f[13]||=d(`div`,{"data-filepath":`plugins/caniuse.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/caniuse.md`},`plugins/caniuse.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Can I Use`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-caniuse"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`嵌入 [caniuse.com](https://caniuse.com/) 的浏览器兼容性数据，在页面中展示 CSS/JS 特性的浏览器支持情况。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-caniuse`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import caniuse from 'vitepress-plugin-caniuse'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [caniuse()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { caniuseMarkdownPlugin } from 'vitepress-plugin-caniuse' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(caniuseMarkdownPlugin) // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithCaniuse } from 'vitepress-plugin-caniuse/client' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithCaniuse(ctx) // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `@[caniuse]()` 嵌入浏览器兼容性数据：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](feature_name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Baseline 模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`使用 baseline 模式显示特性支持概览：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](feature_name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 自定义版本范围`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"通过 `{}` 指定版本范围：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse{-2,4}](feature_name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline{-3,2}](feature_name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `{past, future}`: past 表示回溯的版本数，future 表示前瞻的版本数")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 默认值为 `{2, 1}`，即回溯 2 个版本，前瞻 1 个版本")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 获取 特性名称`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"在 [caniuse.com](https://caniuse.com/) 中搜索需要展示的特性，点击卡片左侧的 `#` ，即可在浏览器地址栏中获得特性名称。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: details 不知道哪个部分为特性名称？`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"**以 css `grid` 为例**")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"在 caniuse.com 中搜索 `grid`，然后点击第一个卡片的 `#` ，浏览器地址栏地址变更为 `https://caniuse.com/css-grid`。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"则特性名称为 `css-grid`。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`在此处进行验证： <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`https://caniuse.com/?search=grid`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### 显示 `fetch` 特性的浏览器支持情况")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](css-matches-pseudo)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](zstd)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](mdn-api_audiodata_copyto)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](mdn-api_backgroundfetchregistration_abort)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](mdn-api_document_write)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](mdn-api_entrysync)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](css-matches-pseudo)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](zstd)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](mdn-api_audiodata_copyto)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](mdn-api_backgroundfetchregistration_abort)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](mdn-api_document_write)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](mdn-api_entrysync)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### 显示 `fetch` 特性的 baseline")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](css-matches-pseudo)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](zstd)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](mdn-api_audiodata_copyto)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](mdn-api_backgroundfetchregistration_abort)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](mdn-api_document_write)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](mdn-api_entrysync)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](it-unknown-feature)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](css-matches-pseudo)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](zstd)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](mdn-api_audiodata_copyto)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](mdn-api_backgroundfetchregistration_abort)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](mdn-api_document_write)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](mdn-api_entrysync)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](it-unknown-feature)`)])])])])],-1),f[14]||=d(`div`,{"data-filepath":`plugins/code-collapse.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/code-collapse.md`},`plugins/code-collapse.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Code Collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-code-collapse"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`代码块折叠插件，当代码块超过指定行数时自动折叠，提升页面阅读体验。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-code-collapse`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import collapsedLines from 'vitepress-plugin-code-collapse'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    collapsedLines(),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { collapsedLinesMarkdownPlugin } from 'vitepress-plugin-code-collapse'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(collapsedLinesMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithCollapsedLines } from 'vitepress-plugin-code-collapse/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithCollapsedLines(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 全局折叠`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"当在配置中设置 `options` 为数字时，或者为 `true`（默认为 15 行）时，所有超过该行数的代码块都会自动折叠。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 单个代码块折叠`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"可以在代码块的 info 字符串中使用 `:collapsed-lines={N}` 语法单独控制：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts :collapsed-lines")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// 使用默认值折叠（15行）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts :collapsed-lines=10")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// 从第10行开始折叠`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`/**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 折叠行数配置`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   * - `true`: 超过 15 行时折叠")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   * - `number`: 超过指定行数时折叠")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   * - `false`: 不全局启用，允许单代码块控制 （默认值）")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   * - `'disable'`: 完全禁用插")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default 'false'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type options = boolean | number | 'disable'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts :collapsed-lines=10")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a1 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a2 = 2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a3 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a4 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a5 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a6 = 2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a7 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a8 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a9 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a10 = 2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a11 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a12 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts :line-numbers=1 :collapsed-lines=10")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a1 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a2 = 2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a3 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a4 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a5 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a6 = 2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a7 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a8 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a9 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a10 = 2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a11 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a12 = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[15]||=d(`div`,{"data-filepath":`plugins/code-tree.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/code-tree.md`},`plugins/code-tree.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Code Tree`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-code-tree"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`代码树插件，用于在 Markdown 中渲染带文件树侧边栏的代码结构，支持文件切换查看。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`该插件依赖于 [文件树](./file-tree.md) 插件提供的文件树侧边栏组件。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-code-tree`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import codeTree from 'vitepress-plugin-code-tree'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [codeTree()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { codeTreeMarkdownPlugin } from 'vitepress-plugin-code-tree'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(codeTreeMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithCodeTree } from 'vitepress-plugin-code-tree/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithCodeTree(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 传统模式启用彩色图标`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"在传统模式下使用 `icon: 'colorful'` 时，需要手动注册 `fileTreeVitePlugin()` 提供的 Vite 插件，并导入 `virtual:file-tree.css` 虚拟样式模块。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { codeTreeMarkdownPlugin, fileTreeVitePlugin } from 'vitepress-plugin-code-tree'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(codeTreeMarkdownPlugin, { icon: 'colorful' })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [fileTreeVitePlugin()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import 'virtual:file-tree.css'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithCodeTree } from 'vitepress-plugin-code-tree/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithCodeTree(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`fileTreeVitePlugin` 同时由 `vitepress-plugin-code-tree` 和 `vitepress-plugin-file-tree` 导出。同时在传统模式下使用两个插件时，只需注册一次 `fileTreeVitePlugin()` 并导入一次 `virtual:file-tree.css`；仅使用其中一个插件时，直接从该插件包中导入 `fileTreeVitePlugin` 即可。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`插件提供两种语法来渲染代码树：用于内联文件内容的容器语法，以及用于从目录加载文件的嵌入语法。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 容器语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `::: code-tree` 容器，内部包含围栏代码块。每个围栏代码块必须通过信息字符串中的 `[文件名]` 语法声明文件名。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: code-tree title="项目结构"`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```rs [main.rs]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`fn main() {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    println!("Hello, world!");`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 容器属性`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性           | 说明               | 默认值  |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------------- | ------------------ | ------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`        | 代码树标题         | -       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`       | 代码树容器高度     | `420px` |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `entry`        | 入口文件，默认打开 | -       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `show-sidebar` | 是否默认显示侧边栏 | `false` |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 默认激活文件`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"在围栏代码块的信息字符串中添加 `:active` 标记，可以将该文件设为默认激活的文件：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: code-tree`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [index.ts] :active")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [utils.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export const noop = () => {}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 嵌入语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `@[code-tree](dir)` 嵌入一个目录作为代码树。目录中的文件会被自动加载并渲染。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree](./src)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`dir` 支持以下路径前缀：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 前缀 | 说明                             |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---- | -------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@`  | 相对于 VitePress `srcDir`        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `/`  | 相对于 VitePress 项目根目录      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -    | 相对于当前 markdown 文件所在目录 |`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 嵌入属性`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree title="源码" height="500px" entry="index.ts" show-sidebar=true](./src)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### CodeTreePluginOptions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface CodeTreePluginOptions extends FileTreePluginOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 代码树容器默认高度`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default '420px'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  height?: string | number`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 忽略文件的 glob 路径模式`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 在通过嵌入语法从目录加载文件时生效`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * node_modules 和 .DS_Store 始终会被忽略`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default []`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ignores?: string[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 资源文件加载器`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   * 使用 `@[code-tree](dir)` 嵌入目录时，用于加载资源文件")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 自定义加载器会合并到内置加载器之前，因此具有更高优先级`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default []`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  loaders?: CodeTreeFileLoader[]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`CodeTreePluginOptions` 还继承了 `FileTreePluginOptions` 中的以下选项：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 选项 | 类型 | 默认值 | 说明 |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --- | --- | --- | --- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `icon` | `'default' \\| 'colorful'` | `'default'` | 图标样式。`colorful` 会根据文件或文件夹名称选择对应的彩色图标。 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `expandedIcon` | `boolean` | `default` 时为 `true`，`colorful` 时为 `false` | 是否为展开的文件夹使用不同的图标。 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `icon: 'colorful'` 时，需要安装可选依赖：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install -D @iconify-json/vscode-icons`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 文件加载器`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`加载器用于嵌入语法加载文件内容。插件内置了常见文件类型的加载器，自定义加载器会合并到内置加载器之前，因此具有更高优先级。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`内置加载器覆盖以下文件类型：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 点文件（`.git*`、`.env*`、`.*ignore`、`.npmrc`）：以纯文本渲染")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `.XXXrc` 配置文件（如 `.eslintrc`）：以 JSON 格式渲染")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 图片文件：渲染为 `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`img`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` 标签，并正确解析 `src`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Shiki 支持的源文件：渲染为带语法高亮的围栏代码块`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import codeTree, { loadCodeContent } from 'vitepress-plugin-code-tree'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    codeTree({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      height: '500px',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      ignores: ['**/*.test.ts'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      loaders: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          filter: ['**/*.md'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          load: (file) => loadCodeContent(file, 'md'),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`filter` 字段接受 glob 模式字符串、glob 模式数组，或接收 `CodeTreeFile` 并返回布尔值的断言函数。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 容器语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::code-tree title="代码树" show-sidebar`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```rs [main.rs]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`fn main() {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    println!("Hello, world!");`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::code-tree title="代码树" show-sidebar`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const a = 1`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```rs [main.rs]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`fn main() {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    println!("Hello, world!");`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 嵌入语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree title="代码树" show-sidebar](@/zh)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree title="代码树" show-sidebar](@/zh)`)])])])])],-1),f[16]||=d(`div`,{"data-filepath":`plugins/codepen.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/codepen.md`},`plugins/codepen.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# CodePen`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-codepen"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`将 [CodePen](https://codepen.io/) 项目嵌入到 VitePress 页面中。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-codepen`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import codepen from 'vitepress-plugin-codepen'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [codepen()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { codepenPlugin } from 'vitepress-plugin-codepen'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(codepenPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithCodepen } from 'vitepress-plugin-codepen/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithCodepen(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 基本用法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[codepen](user/slash)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 带配置的用法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[codepen preview editable title="示例" height="400px" tab="css,result" theme="dark"](leimapapa/RwOZQOW)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 属性说明`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性       | 类型      | 默认值     | 说明                         |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------- | ---------- | ---------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`    | `string`  | -          | 标题                         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `user`     | `string`  | -          | CodePen 用户名（从链接解析） |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `slash`    | `string`  | -          | Pen 标识符（从链接解析）     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `tab`      | `string`  | `'result'` | 默认显示的标签页             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `theme`    | `string`  | -          | 主题                         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `preview`  | `boolean` | `false`    | 预览模式                     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `editable` | `boolean` | `false`    | 可编辑模式                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`    | `string`  | `'100%'`   | 宽度                         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`   | `string`  | -          | 高度                         |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[codepen](leimapapa/RwOZQOW)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[codepen](leimapapa/RwOZQOW)`)])])])])],-1),f[17]||=d(`div`,{"data-filepath":`plugins/collapse.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/collapse.md`},`plugins/collapse.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-collapse"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`折叠面板容器插件，用于在 Markdown 中创建可折叠的内容区块，支持手风琴模式、卡片样式和单项展开控制。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-collapse`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import collapse from 'vitepress-plugin-collapse'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [collapse()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { collapseMarkdownPlugin } from 'vitepress-plugin-collapse'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(collapseMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithCollapse } from 'vitepress-plugin-collapse/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithCollapse(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `::: collapse` 容器配合列表来创建可折叠区块。每个列表项为一个折叠面板：")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`第一行为标题，后续缩进内容为面板正文。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 基础用法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 标题 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 标题 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 标题 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 标题 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 手风琴模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"添加 `accordion` 启用手风琴模式 —— 同时只能展开一项，展开新项会自动收起其他项。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"配合 `expand` 可在没有显式 `:+` 标记时默认展开第一项。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse accordion expand`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 问题 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  问题 1 的回答`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 问题 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  问题 2 的回答`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse accordion expand`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 问题 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  问题 1 的回答`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 问题 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  问题 2 的回答`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 卡片样式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"添加 `card` 以带边框、圆角的卡片样式渲染容器，可与 `accordion` 组合使用。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse accordion card`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 问题 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  问题 1 的回答`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 问题 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  问题 2 的回答`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse accordion card`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 问题 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  问题 1 的回答`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 问题 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  问题 2 的回答`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 问题 3`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  问题 3 的回答`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 单项展开标记`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"在标题前添加 `:+` 展开该项，或 `:-` 收起该项。手风琴模式下只有第一个 `:+` 标记生效；")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"未添加标记的项将遵循容器的 `expand` 属性。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- :+ 默认展开`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- :- 默认收起`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 无标记，遵循容器 expand 属性`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- :+ 默认展开`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- :- 默认收起`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 无标记，遵循容器 expand 属性`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 容器属性`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性        | 类型      | 说明                               |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ----------- | --------- | ---------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `accordion` | `boolean` | 启用手风琴模式（同时只能展开一项） |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `card`      | `boolean` | 使用卡片样式（带边框和圆角）       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `expand`    | `boolean` | 默认展开状态                       |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 标记说明`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 标记 | 说明                                 |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---- | ------------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `:+` | 展开该项（手风琴模式下仅第一个生效） |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `:-` | 收起该项                             |")])])])])],-1),f[18]||=d(`div`,{"data-filepath":`plugins/field.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/field.md`},`plugins/field.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Field`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-field"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`字段容器插件，用于在 Markdown 中渲染结构化的 API 字段/属性文档，支持 JSDoc 风格标签注解与字段分组。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import field from 'vitepress-plugin-field'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [field()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { fieldMarkdownPlugin, fieldVitePlugin } from 'vitepress-plugin-field'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(fieldMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [fieldVitePlugin(/* options */)],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithField } from 'vitepress-plugin-field/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithField(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `::: field` 容器记录字段/属性：容器起始行 `::: field` 之后的文本即为字段名称，")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`容器正文则使用 JSDoc 风格标签描述字段元数据，其余非标签行会作为字段描述。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 基础字段`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field count`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`用户总数。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field count`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`用户总数。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 标签一览`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 标签            | 取值              | 描述                                             |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --------------- | ----------------- | ------------------------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@name`         | 字符串            | 覆盖字段名称（默认使用容器 `info` 中的名称）     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@type`         | 字符串            | 字段类型注解                                     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@typeLink`     | 字符串            | 类型引用链接，渲染为可点击链接                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@default`      | 字符串            | 字段默认值                                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@required`     | 布尔标记          | 标记为必填字段                                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@deprecated`   | 布尔标记/字符串   | 标记为已弃用，可附带弃用版本或日期               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@experimental` | 布尔标记/字符串   | 标记为实验性，可附带引入版本或日期               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@description`  | 字符串            | 显式描述文本，任何非标签行也会被纳入描述         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@enum`         | 字符串            | 候选值，使用竖线分隔，可多行追加                 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@since`        | 字符串            | 起始版本，仅保留第一个出现的值                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@unit`         | 字符串            | 单位注解                                         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@format`       | 字符串            | 格式注解                                         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@constraint`   | 字符串            | 约束注解                                         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@optional`     | —                 | 已废弃，不再被解析（默认即为可选状态）           |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@name` — 覆盖字段名称")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"默认使用容器起始行 `info` 作为字段名称，使用 `@name` 可以覆盖它：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field rawName`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@name userName`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`用户的唯一标识名称。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field rawName`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@name userName`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`用户的唯一标识名称。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@type` 与 `@typeLink` — 类型与类型引用链接")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`@type` 声明字段类型，`@typeLink` 为类型提供引用链接：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field options`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@typeLink /zh/plugins/field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`字段配置项。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field options`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@typeLink /zh/plugins/field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`字段配置项。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@default` — 默认值")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field createdAt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default Date.now()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`创建时间。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field createdAt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default Date.now()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`创建时间。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@required` — 必填字段")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"布尔标记，其后的取值会被忽略（`@required yes` 等价于 `@required`）：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field id`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`唯一标识符。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field id`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`唯一标识符。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@deprecated` — 已弃用")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`单独使用即为布尔标记；附带取值时表示弃用版本或日期：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field legacy`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@deprecated`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`此字段已弃用。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field oldField`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@deprecated v2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"此字段已在 v2.0 弃用，请使用 `newField` 替代。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field legacy`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@deprecated`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`此字段已弃用。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field oldField`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@deprecated v2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"此字段已在 v2.0 弃用，请使用 `newField` 替代。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@experimental` — 实验性")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"与 `@deprecated` 类似，单独使用即为布尔标记，也可附带引入版本或日期：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field stream`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@experimental v3.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`实验性能力，接口可能发生变化。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field stream`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@experimental v3.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`实验性能力，接口可能发生变化。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@description` — 显式描述")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"显式声明描述文本；非标签行同样会作为描述内容，并可与 `@description` 混用：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field count`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@description 用户总数。此字段表示当前系统中的活跃用户数量。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field count`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@description 用户总数。此字段表示当前系统中的活跃用户数量。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@enum` — 候选值")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `|` 分隔多个候选值，值两端的空白会被裁剪，引号会保留：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field status`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default active`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enum active | inactive | pending`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"多个 `@enum` 行会追加到同一组候选项中：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field level`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enum 1 | 2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enum 3`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field status`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default active`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enum active | inactive | pending`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field level`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enum 1 | 2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enum 3`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@since` — 起始版本")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`只保留第一个出现的值：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field pageSize`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@since 1.2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`分页大小。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field pageSize`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@since 1.2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`分页大小。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@unit`、`@format` 与 `@constraint` — 单位、格式与约束")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field timeout`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 3000`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@unit ms`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@constraint 1..60000`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`超时时间。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@format YYYY-MM-DD`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`日期。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field timeout`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 3000`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@unit ms`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@constraint 1..60000`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`超时时间。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@format YYYY-MM-DD`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`日期。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 组合使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`多个标签可以自由组合：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field pageSize`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@typeLink /zh/plugins/field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 20`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@unit 条`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@constraint 1..100`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@since 1.2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@experimental v2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`分页查询时每页返回的记录数。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field pageSize`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@typeLink /zh/plugins/field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 20`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@unit 条`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@constraint 1..100`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@since 1.2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@experimental v2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`分页查询时每页返回的记录数。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 字段分组`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `::: field-group` 容器将相关字段组合在一起：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::: field-group`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field id`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`唯一标识符。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field name`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`显示名称。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field createdAt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default Date.now()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`创建时间。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::: field-group`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field id`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`唯一标识符。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field name`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`显示名称。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field createdAt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default Date.now()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`创建时间。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 解析规则`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 标签需独占一行并以 `@` 开头，一行只解析一个标签；不以 `@` 开头的内容视为描述文本。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 标签名大小写不敏感，`@Type` 与 `@type` 等价。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 标签值两端的反引号会被移除，`` @type `String` `` 等价于 `@type String`。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 标签未提供取值时会被忽略（`@required`、`@deprecated` 等布尔标记除外）。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 标量标签重复出现时以最后一个为准（如 `@name`、`@type`、`@default`）；`@enum` 会追加取值；`@since` 只保留第一个。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 未知标签（如 `@author`）整行会作为描述文本，不会中断当前描述段落。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 空行不会中断描述段落，会保留为描述中的换行分隔。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 同一页面中同名字段会自动生成唯一锚点：`field-<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`、`field-<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">-1`、`field-<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">-2` …。")])])])])],-1),f[19]||=d(`div`,{"data-filepath":`plugins/file-tree.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/file-tree.md`},`plugins/file-tree.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# File Tree`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-file-tree"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`文件树展示插件，用于在 Markdown 中渲染文件目录结构。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-file-tree`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import fileTree from 'vitepress-plugin-file-tree'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [fileTree()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { fileTreeMarkdownPlugin } from 'vitepress-plugin-file-tree'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(fileTreeMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithFileTree } from 'vitepress-plugin-file-tree/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithFileTree(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 传统模式启用彩色图标`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"在传统模式下使用 `icon: 'colorful'` 时，需要手动注册 `fileTreeVitePlugin()` 提供的 Vite 插件，并导入 `virtual:file-tree.css` 虚拟样式模块。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { fileTreeMarkdownPlugin, fileTreeVitePlugin } from 'vitepress-plugin-file-tree'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(fileTreeMarkdownPlugin, { icon: 'colorful' })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [fileTreeVitePlugin()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import 'virtual:file-tree.css'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithFileTree } from 'vitepress-plugin-file-tree/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithFileTree(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"同时在传统模式下使用 `vitepress-plugin-file-tree` 和 `vitepress-plugin-code-tree` 时，只需注册一次 `fileTreeVitePlugin()` 并导入一次 `virtual:file-tree.css`；仅使用其中一个插件时，直接从该插件包中导入 `fileTreeVitePlugin` 即可。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import fileTree from 'vitepress-plugin-file-tree'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    fileTree({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      icon: 'colorful',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      expandedIcon: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 选项`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 选项 | 类型 | 默认值 | 说明 |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --- | --- | --- | --- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `icon` | `'default' \\| 'colorful'` | `'default'` | 图标样式。`colorful` 会根据文件或文件夹名称选择对应的彩色图标。 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `expandedIcon` | `boolean` | `default` 时为 `true`，`colorful` 时为 `false` | 是否为展开的文件夹使用不同的图标。 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `icon: 'colorful'` 时，需要安装可选依赖：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install -D @iconify-json/vscode-icons`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 容器语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `::: file-tree` 容器，通过缩进表示文件层级：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: file-tree title="项目结构"`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- src/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - components/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - Button.vue`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - Nav.vue`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - index.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- package.json`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- tsconfig.json`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 围栏代码语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"你也可以使用 `tree` 或 `file-tree` 作为语言标识符的围栏代码块，")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"内容采用 `tree` 命令行工具的输出格式（使用 Unicode 制表符）：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```tree")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`├── src/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   ├── components/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   │   ├── Button.vue`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   │   └── Nav.vue`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   └── index.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`├── package.json`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`└── tsconfig.json`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"当你已有 `tree` 命令的输出内容时，可以直接粘贴到 Markdown 中而无需重新格式化，非常方便。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 节点标注`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`两种语法均支持以下节点标注：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 语法            | 说明                 |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --------------- | -------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `**文件名**`    | 高亮聚焦该文件       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `-- 文件名`     | 标记为删除           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `++ 文件名`     | 标记为新增           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `文件名 # 注释` | 添加注释             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `folder/`       | 标记为文件夹, 并折叠 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `…`             | 省略标记             |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`容器语法示例（含标注）：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: file-tree title="变更的文件"`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- src/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - -- old-file.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - ++ new-file.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - **main.ts** # 核心入口`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - …`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`围栏代码语法示例（含标注）：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```tree")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`├── src/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   ├── -- old-file.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   ├── ++ new-file.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   └── **main.ts** # 核心入口`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`└── …`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: file-tree`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- docs`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - .vitepress`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - ++ config.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - -- page1.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - index.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- theme  # 一个 **主题** 目录`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - client`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - components`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - **Navbar.vue**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - composables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - useNavbar.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - styles`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - navbar.css`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - config.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - node/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- package.json`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- pnpm-lock.yaml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- .gitignore`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- README.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- …`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: file-tree`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- docs`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - .vitepress`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - ++ config.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - -- page1.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - index.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- theme  # 一个 **主题** 目录`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - client`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - components`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - **Navbar.vue**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - composables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - useNavbar.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - styles`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - navbar.css`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - config.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - node/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- package.json`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- pnpm-lock.yaml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- .gitignore`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- README.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- …`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)])])])])],-1),f[20]||=d(`div`,{"data-filepath":`plugins/icons.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/icons.md`},`plugins/icons.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# 图标`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-icons"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"图标插件，使用简洁的 `::name::` 语法，在 Markdown 中内联使用来自 [Iconify](https://iconify.design/)、")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[iconfont](https://www.iconfont.cn/) 或 [FontAwesome](https://fontawesome.com/) 的图标。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-icons`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> 使用 Iconify 时，还需安装 [`@iconify/json`](https://www.npmjs.com/package/@iconify/json) 或按需安装对应的图标集。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import icons from 'vitepress-plugin-icons'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [icons()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!WARNING]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> 由于插件配置复杂度较高，仅推荐在 `vitepress-tuck` 模式下使用。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `::` 分隔符内联插入图标，完整语法如下：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::name =size /color::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `name` — 图标名称，格式因提供商而异（见下方说明）。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `=size` — 可选，图标大小。支持 `=宽x高`（如 `=1.2emx1.5em`）或单个 `=宽`（如 `=1.2em`，同时作用于宽高）。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `/color` — 可选，图标颜色，如 `/red` 或 `/#ff0000`。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"也可以在内容前添加提供商名称（`iconify`/`iconfont`/`fontawesome`）来为单个图标覆盖默认提供商，并为 FontAwesome 追加额外样式属性。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Iconify`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"图标名称使用 `图标集:图标` 格式，如 `tdesign:logo-github-filled`。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled =36px::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled /#f00::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled =36px /#f00::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::skill-icons:vscode-dark =36px::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled =36px::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled /#f00::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled =36px /#f00::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::skill-icons:vscode-dark =36px::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### iconfont`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"图标名称使用纯名称（不带 `icon-` 前缀），如 `hot` 会解析为 `icon-hot`。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::hot::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::hot =24px::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::hot =24px /#f00::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::iconfont hot =24px /#f00::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::iconfont hot::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::iconfont hot =24px::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::iconfont hot =24px /#f00::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::iconfont hot =24px /#f00::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### FontAwesome`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"图标名称使用纯名称，如 `circle-user`。`border`、`beat`、`rotate-90`、`2xl` 等额外属性追加在名称之后，并转换为 `fa-*` 类名。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::circle-user::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::circle-user =1.2em /#fff::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user border::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user rotate-90::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user beat::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user 2xl beat::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user 2xl::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user rotate-90::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user beat::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user border::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::fontawesome circle-user 2xl beat::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"插件接受单个提供商配置、配置数组，或不传参数（默认使用 Iconify）。配置多个提供商时，通过 `default: true` 标记 `::name::` 语法使用的默认提供商。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 通用选项`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 选项       | 类型                                       | 默认值      | 说明               |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | ------------------------------------------ | ----------- | ------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `provider` | `'iconify' \\| 'iconfont' \\| 'fontawesome'` | `'iconify'` | 图标提供商         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `default`  | `boolean`                                  | `false`     | 是否作为默认提供商 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `color`    | `string`                                   | `''`        | 默认图标颜色       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `size`     | `string \\| number`                         | `'1.2em'`   | 默认图标大小       |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Iconify`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"继承 [`unplugin-icons`](https://github.com/unplugin/unplugin-icons) 与 [`unplugin-icons/resolver`](https://github.com/unplugin/unplugin-icons#resolver) 的配置项。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`icons({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  provider: 'iconify',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  default: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  size: '1.2em',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // unplugin-icons 选项`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  scale: 1,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  customCollections: { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### iconfont`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 选项     | 类型                               | 默认值    | 说明              |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ---------------------------------- | --------- | ----------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `prefix` | `string`                           | `'icon-'` | 图标类名前缀      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `assets` | `IconAssetLink \\| IconAssetLink[]` | -         | iconfont 资源链接 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`icons({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  provider: 'iconfont',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  default: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  prefix: 'icon-',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  assets: '//at.alicdn.com/w/font_xxx.css',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### FontAwesome`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 选项     | 类型                                                  | 默认值          | 说明                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ----------------------------------------------------- | --------------- | -------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `prefix` | `LiteralUnion<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`FontAwesomePrefix`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`                     | `'fas'`         | 默认图标前缀               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `assets` | `Arrayable<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`FontAwesomeAssetBuiltIn`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` \\|`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` IconAssetLink`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` | `'fontawesome'` | 内置资源名或自定义资源链接 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`assets` 选项接受：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `'fontawesome'` — 从 jsDelivr CDN 注入 solid、regular 和 base 套件。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `'fontawesome-with-brands'` — 仅从 jsDelivr CDN 注入 brands 套件。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 自定义的 `.css` 或 `.js` 资源链接。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`icons({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  provider: 'fontawesome',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  default: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  prefix: 'fas',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  assets: 'fontawesome',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`prefix` 支持以下别名：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 前缀    | 别名  | 对应类名                            |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------- | ----- | ----------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fas`   | `s`   | `fa-solid fa-name`                  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `far`   | `r`   | `fa-regular fa-name`                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fal`   | `l`   | `fa-light fa-name`                  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fat`   | `t`   | `fa-thin fa-name`                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fads`  | `ds`  | `fa-duotone fa-solid fa-name`       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fass`  | `ss`  | `fa-sharp fa-solid fa-name`         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fasr`  | `sr`  | `fa-sharp fa-regular fa-name`       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fasl`  | `sl`  | `fa-sharp fa-light fa-name`         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fast`  | `st`  | `fa-sharp fa-thin fa-name`          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fasds` | `sds` | `fa-sharp-duotone fa-solid fa-name` |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fab`   | `b`   | `fa-brands fa-name`                 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"也可以在图标名称中使用 `prefix:name` 格式为单个图标指定前缀，如 `fab:github`。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 多提供商组合`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`icons([`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  { provider: 'iconify' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  { provider: 'iconfont', default: true, assets: '//at.alicdn.com/w/font_xxx.css' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  { provider: 'fontawesome', assets: 'fontawesome' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`])`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"上述配置中，`::name::` 默认使用 iconfont，`::iconify name::` 和 `::fontawesome name::` 则显式选择其他提供商。")])])])])],-1),f[21]||=d(`div`,{"data-filepath":`plugins/intro.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/intro.md`},`plugins/intro.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# 插件总览`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 生态提供了丰富的插件，涵盖 Markdown 语法扩展、内容嵌入、代码增强等场景。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`所有插件均支持两种使用方式：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`1.`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#E1E4E8`,"--shiki-dark-font-weight":`bold`}},` **vitepress-tuck 模式（推荐）**`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`：通过 `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` 配置一键接入`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`2.`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#E1E4E8`,"--shiki-dark-font-weight":`bold`}},` **传统模式**`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`：手动在 VitePress 配置中接入`)])])])])],-1),f[22]||=d(`div`,{"data-filepath":`plugins/jsfiddle.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/jsfiddle.md`},`plugins/jsfiddle.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# JSFiddle`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-jsfiddle"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`将 [JSFiddle](https://jsfiddle.net/) 项目嵌入到 VitePress 页面中。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-jsfiddle`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import jsfiddle from 'vitepress-plugin-jsfiddle'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [jsfiddle()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { jsfiddleMarkdownPlugin } from 'vitepress-plugin-jsfiddle'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(jsfiddleMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithJsFiddle } from 'vitepress-plugin-jsfiddle/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithJsFiddle(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 基本用法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[jsfiddle](user/id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 带配置的用法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[jsfiddle title="JS Fiddle" theme="dark" tab="js,css,html,result" height="400px"](pengzhanbo/1xbwz2p9)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 属性说明`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性     | 类型               | 默认值                 | 说明                                   |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ------------------ | ---------------------- | -------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`  | `string`           | `'JS Fiddle'`          | 标题                                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `theme`  | `string`           | -                      | 主题（如 `dark`）                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `tab`    | `string`           | `'js,css,html,result'` | 显示的标签页（用逗号分隔，会去除空格） |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`  | `string`           | `'100%'`               | 宽度                                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height` | `string`           | -                      | 高度                                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `ratio`  | `number \\| string` | -                      | 宽高比                                 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[jsfiddle](pengzhanbo/1xbwz2p9)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[jsfiddle](pengzhanbo/1xbwz2p9)`)])])])])],-1),f[23]||=d(`div`,{"data-filepath":`plugins/mark.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/mark.md`},`plugins/mark.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# 马克笔`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-mark"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"马克笔插件，为 Markdown 添加 `==高亮==` 语法支持，渲染为带滚动触发动画的高亮文本，支持多种颜色变体。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-mark`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import mark from 'vitepress-plugin-mark'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [mark()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { markdownPlugin } from 'vitepress-plugin-mark' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(markdownPlugin) // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`在主题中注册组件并引入样式：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithMark } from 'vitepress-plugin-mark/client' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithMark(ctx) // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `==` 包裹内联内容，将其渲染为高亮的 `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`mark`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` 元素。当元素滚动进入视口时，")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`会播放一次从左向右填充的高亮动画，使马克笔文本具有生动的强调效果。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==马克笔== 文本`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==马克笔== 文本`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`标记内部支持完整的内联 Markdown 语法（加粗、斜体、链接、代码等）：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"==**加粗**==、==*斜体*==、==[链接](https://example.com)==、==`代码`==")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"==**加粗**==、==*斜体*==、==[链接](https://example.com)==、==`代码`==")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 颜色变体`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`通过在标记后追加 [attrs 属性语法](https://vitepress.dev/guide/markdown#attribute) 指定不同的高亮颜色。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`变体名与 VitePress 容器类型对应，并自动适配暗色模式。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==默认==`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==note=={.note}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==info=={.info}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==tip=={.tip}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==warning=={.warning}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==caution=={.caution}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==important=={.important}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==默认==`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==note=={.note}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==info=={.info}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==tip=={.tip}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==warning=={.warning}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==caution=={.caution}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==important=={.important}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 变体说明`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 变体         | 说明                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------ | -------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| _(默认)_     | 黄色高亮                   |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.note`      | 青色高亮                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.info`      | 中性灰色高亮               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.tip`       | 绿色高亮                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.warning`   | 金色/琥珀色高亮            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.caution`   | 粉色高亮（别名 `.danger`） |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.important` | 淡紫色高亮                 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 自定义`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`通过覆盖以下 CSS 变量自定义高亮外观，在你的主题样式中覆盖：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```css")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:root {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  --vp-mark-linear-color: #f0a;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 变量                     | 说明                       | 默认值                               |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------------------ | -------------------------- | ------------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-text`         | 文本颜色                   | `currentcolor`                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-bg`           | 背景颜色                   | `transparent`                        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-linear-color` | 高亮填充颜色               | `#ff0`                               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-bg-image`     | 用于填充的背景图像（渐变） | `linear-gradient(to right, ...)`     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-bg-shift`     | 背景的垂直位置偏移         | `0.55lh`                             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-animation`    | 动画简写                   | `mark-highlight 1.25s 0.5s forwards` |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`还可以通过自定义 css 类名，扩展高亮颜色变体：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```css")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`mark.custom {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  --vp-mark-linear-color: #f0a;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==自定义变体=={.custom}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==自定义变体=={.custom}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`style`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`mark`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`.custom`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`  --vp-mark-linear-color`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`#f0a`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`style`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)])])])])],-1),f[24]||=d(`div`,{"data-filepath":`plugins/mermaid.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/mermaid.md`},`plugins/mermaid.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Mermaid`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-mermaid-tuck"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Mermaid 图表插件，支持在 Markdown 中渲染 Mermaid 图表。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-mermaid-tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import mermaid from 'vitepress-plugin-mermaid-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    mermaid(),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { mermaidMarkdownPlugin, mermaidVitePlugin } from 'vitepress-plugin-mermaid-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [mermaidVitePlugin({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      options: { theme: 'default' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    })],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(mermaidMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithMermaid } from 'vitepress-plugin-mermaid-tuck/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithMermaid(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `mermaid` 语言标记的代码块：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```mermaid")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`flowchart LR`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Start --> Stop`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```mermaid")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`sequenceDiagram`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Alice->>John: Hello John, how are you?`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  John-->>Alice: Great!`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Alice->>John: See you later!`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### MermaidPluginOptions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface MermaidPluginOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Mermaid 配置项（排除 startOnLoad 和 themeVariables）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  options?: Omit<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`MermaidConfig,`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'startOnLoad'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'themeVariables'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> & {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    themeVariables?: MermaidThemeVariables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 多语言配置`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  locales?: Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` MermaidLocaleData`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### MermaidThemeVariables`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`支持对 Mermaid 各类图表的主题变量进行自定义，涵盖：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 基础变量（背景色、文字颜色、线条颜色等）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- C4、Class、ER 图变量`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Flowchart 变量`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Gantt 图变量`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Git 图变量`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Journey 图变量`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Pie 图变量`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Requirement 图变量`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- State 图变量`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Sequence 图变量`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### MermaidLocaleData`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface MermaidLocaleData {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  chart?: string       // 默认 'Chart'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  source?: string      // 默认 'Source'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  fullscreen?: string  // 默认 'Fullscreen'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  download?: string    // 默认 'Download'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 内置语言`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`插件内置了以下语言的支持：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- English (en, en-US)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 简体中文 (zh, zh-CN)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 日本語 (ja)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 한국어 (ko)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Español (es)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Français (fr)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Русский (ru)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Deutsch (de)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Português (pt)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```mermaid")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`title: Flowchart`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`flowchart TB`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    c1-->a2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    subgraph one`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    a1-->a2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    end`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    subgraph two`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    b1-->b2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    end`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    subgraph three`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    c1-->c2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    end`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    one --> two`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    three --> two`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    two --> c2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```mermaid")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`title: Sequence Diagram`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`sequenceDiagram`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Alice ->> Bob: Hello Bob, how are you?`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Bob-->>John: How about you John?`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Bob--x Alice: I am good thanks!`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Bob-x John: I am good thanks!`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Note right of John: Bob thinks a long<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`br`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`/>long time, so long<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`br`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`/>that the text does<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`br`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`/>not fit on a row.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Bob-->Alice: Checking with John...`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Alice->John: Yes... John, how are you?`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```mermaid")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`title: Animal Example`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`classDiagram`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  note "From Duck till Zebra"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Animal <|-- Duck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  note for Duck "can fly<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`br`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>can swim<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`br`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>can dive<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`br`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>can help in debugging"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Animal <|-- Fish`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Animal <|-- Zebra`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Animal : +int age`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Animal : +String gender`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Animal: +isMammal()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Animal: +mate()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  class Duck{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    +String beakColor`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    +swim()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    +quack()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  class Fish{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    -int sizeInFeet`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    -canEat()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  class Zebra{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    +bool is_wild`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    +run()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```mermaid")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`gantt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  dateFormat  YYYY-MM-DD`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  title       Adding GANTT diagram functionality to mermaid`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  excludes    weekends`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},'  %% (`excludes` accepts specific dates in YYYY-MM-DD format, days of the week ("sunday") or "weekends", but not the word "weekdays".)')]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  section A section`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Completed task            :done,    des1, 2014-01-06,2014-01-08`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Active task               :active,  des2, 2014-01-09, 3d`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Future task               :         des3, after des2, 5d`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Future task2              :         des4, after des3, 5d`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  section Critical tasks`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Completed task in the critical line :crit, done, 2014-01-06,24h`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Implement parser                    :crit, done, after des1, 2d`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Create tests for parser             :crit, active, 3d`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Future task in critical line        :crit, 5d`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Create tests for renderer           :2d`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Add to mermaid                      :1d`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  section Documentation`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Describe gantt syntax               :active, a1, after des1, 3d`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Add gantt diagram to demo page      :after a1  , 20h`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Add another diagram to demo page    :doc1, after a1  , 48h`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  section Last section`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Describe gantt syntax               :after doc1, 3d`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Add gantt diagram to demo page      :20h`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Add another diagram to demo page    :48h`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[25]||=d(`div`,{"data-filepath":`plugins/npm-to.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/npm-to.md`},`plugins/npm-to.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Npm To`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-npm-to"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`将 npm 命令自动转换为其他包管理器（pnpm、yarn、bun、deno）的对应命令。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-npm-to`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import npmTo from 'vitepress-plugin-npm-to'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    npmTo(['npm', 'pnpm', 'yarn']),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { npmToPlugin } from 'vitepress-plugin-npm-to'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(npmToPlugin, ['npm', 'pnpm', 'yarn'])`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `::: npm-to` 容器包裹 npm 命令，插件会自动转换为多标签代码组：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-steps`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`渲染后会显示为多个标签页，每个标签页展示对应包管理器的安装命令：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **npm**: `npm install vitepress-plugin-steps`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **pnpm**: `pnpm add vitepress-plugin-steps`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **yarn**: `yarn add vitepress-plugin-steps`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 支持的命令类型`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`插件支持以下 npm 命令的自动转换：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 命令                    | 示例                  | 支持                           |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ----------------------- | --------------------- | ------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm install` / `npm i` | `npm install react`   | 转换为各包管理器的 add 命令    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm install` (无参数)  | `npm install`         | 转换为纯安装命令               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm uninstall`         | `npm uninstall react` | 转换为各包管理器的 remove 命令 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm run`               | `npm run build`       | 转换为各包管理器的 run 命令    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm create`            | `npm create vite`     | 转换为各包管理器的 create 命令 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm init`              | `npm init -y`         | 转换为各包管理器的 init 命令   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npx`                   | `npx eslint .`        | 转换为各包管理器的等效命令     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm ci`                | `npm ci`              | 转换为各包管理器的 ci 命令     |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 自定义标签`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"可以通过 `tabs` 属性指定要显示的标签：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to tabs="npm,pnpm"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-steps`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type NpmToPluginOptions =`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  | NpmToPackageManager[]   // 如 ['npm', 'pnpm', 'yarn']`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  | {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      tabs?: NpmToPackageManager[]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type NpmToPackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun' | 'deno'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 默认显示 `npm`、`pnpm`、`yarn` 三个标签")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 支持 `bun` 和 `deno` 的转换")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-steps`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-steps`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)])])])])],-1),f[26]||=d(`div`,{"data-filepath":`plugins/obsidian.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/obsidian.md`},`plugins/obsidian.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Obsidian`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-obsidian"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`提供 Obsidian 风格 Markdown 语法支持，包括 Wiki 链接、Callout 标注、嵌入文件和注释语法。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-obsidian`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import obsidian from 'vitepress-plugin-obsidian'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    obsidian({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // 可选项，全部默认为 true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      callout: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      comment: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      embedLink: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      wikiLink: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { obsidianMarkdownPlugin } from 'vitepress-plugin-obsidian'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(obsidianMarkdownPlugin, {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        callout: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        comment: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        embedLink: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        wikiLink: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Wiki 链接`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Wiki 链接是 Obsidian 中用于链接到其他笔记的语法。使用双括号 `[[]]` 包裹内容来创建内部链接。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[文件名]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[文件名#标题]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[文件名#标题#子标题]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[文件名|别名]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[文件名#标题|别名]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[https://example.com|外部链接]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 文件名搜索规则`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`当使用 Wiki 链接时，文件名会按照以下规则进行搜索匹配：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**匹配优先级：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`1. **完整路径** - 精确匹配文件路径`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`2. **模糊匹配** - 匹配路径结尾的文件名，优先匹配最短路径`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**路径解析规则：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **相对路径**（以 `.` 开头）：相对于当前文件所在目录解析")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **绝对路径**（不以 `.` 开头）：在整个文档树中搜索，优先匹配最短路径")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **目录形式**（以 `/` 结尾）：匹配该目录下的 `index.md`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`假设文档结构如下：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```txt")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`docs/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`├── index.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`├── guide/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   ├── index.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   └── markdown/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│       └── obsidian.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"在 `docs/guide/markdown/obsidian.md` 中：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 语法           | 匹配结果                                                 |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------------- | -------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `[[obsidian]]` | 匹配 `docs/guide/markdown/obsidian.md`（通过文件名检索） |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `[[./]]`       | 匹配 `docs/guide/markdown/index.md`（相对路径）          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `[[../]]`      | 匹配 `docs/guide/README.md`（上级目录）                  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `[[guide/]]`   | 匹配 `docs/guide/README.md`（目录形式）                  |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**外部链接：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输入：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[https://example.com|外部链接]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输出：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[https://example.com|外部链接]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**内部锚点链接：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输入：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[npm-to]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- 通过文件名检索 -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[#Wiki 链接]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- 当前页面使用 heading -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[file-tree#配置]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- 通过文件名检索，并链接到 heading -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输出：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[npm-to]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[#Wiki 链接]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[file-tree#配置]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian 官方 - **Wiki Links**](https://obsidian.md/zh/help/links){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 嵌入内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`嵌入语法允许你将其他文件资源插入到当前页面中。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[文件名]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[文件名#标题]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[文件名#标题#子标题]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`文件名搜索规则与 [Wiki 链接](#文件名搜索规则) 相同。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"::: info 以 `/` 开头或 无路径前缀如 `./` 形式的，从 `public` 目录中加载资源")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 图片嵌入`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**语法：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[图片]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[图片|宽度]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[图片|宽度x高度]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"支持格式：`jpg`、`jpeg`、`png`、`gif`、`avif`、`webp`、`svg`、`bmp`、`ico`、`tiff`、`apng`、`jfif`、`pjpeg`、`pjp`、`xbm`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[tuck-logo.svg]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[tuck-logo.svg|125]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### PDF 嵌入`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!NOTE]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> PDF 嵌入需要添加 [vitepress-plugin-pdf](./pdf.md) 插件才能正常工作。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**语法：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[文档.pdf]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[文档.pdf#page=1]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- #page=1 表示第一页 -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[文档.pdf#page=1#height=300]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- #page=页码 #height=高度 -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"支持格式：`pdf`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**示例：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[https://plume.pengzhanbo.cn/files/sample-1.pdf]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[https://plume.pengzhanbo.cn/files/sample-1.pdf]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 音频嵌入`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**语法：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[音频文件]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"支持格式：`mp3`、`flac`、`wav`、`ogg`、`opus`、`webm`、`acc`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 视频嵌入`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!NOTE]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 视频嵌入需要添加 [vitepress-plugin-video](./video.md) 插件才能正常工作。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**语法：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[视频文件]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[视频文件#height=400]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- 设置视频高度 -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"支持格式：`mp4`、`webm`、`mov` 等")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 内容片段嵌入`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"通过 `#标题` 可以嵌入指定标题下的内容片段：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输入：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[我的笔记]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[我的笔记#标题一]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[我的笔记#标题一#子标题]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian 官方 - 插入文件](https://obsidian.md/zh/help/embeds){.readmore}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian 官方 - 文件格式](https://obsidian.md/zh/help/file-formats){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Callout`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Callout 是一种用于突出显示重要信息的语法，类似于 Vitepress 的 `::: note` 提示框语法。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!note]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 内容`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**可选标题：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!tip] 自定义标题`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 内容`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 类型`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Callout 支持以下类型，别名会自动映射到对应的主要类型：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 类型        | 别名                                                                | 说明             |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ----------- | ------------------------------------------------------------------- | ---------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `note`      | `quote`, `cite`                                                     | 笔记、引用       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `tip`       | `hint` ,`check`, `done`,`success`                                   | 技巧、提示       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `info`      | `todo`                                                              | 信息、待办       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `warning`   | `question`, `help`, `faq`                                           | 警告、问题、帮助 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `caution`   | `attention`, `failure`, `fail`, `missing`, `danger`, `error`, `bug` | 注意、失败、危险 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `important` | `example`                                                           | 重要、示例       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `details`   | `abstract`, `summary`, `tldr`                                       | 详情、摘要       |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**基础用法：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输入：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!NOTE]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 这是一个笔记提示框。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输出：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!NOTE]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 这是一个笔记提示框。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**带标题：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输入：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!TIP] 实用技巧`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> 使用 `pnpm` 可以显著加快依赖安装速度。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输出：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!TIP] 实用技巧`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> 使用 `pnpm` 可以显著加快依赖安装速度。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**多种类型：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输入：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!success]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 操作成功完成！`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!warning]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 这是一个警告信息。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!caution]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 请谨慎操作，此操作不可撤销。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输出：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!success]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 操作成功完成！`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!warning]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 这是一个警告信息。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!caution]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 请谨慎操作，此操作不可撤销。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Details 类型：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`details` 类型会渲染为 HTML `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`details`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` 元素，支持折叠展开：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输入：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!details]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 点我展开更多内容`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 这是一段隐藏的内容。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输出：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!details]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 点我展开更多内容`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> 这是一段隐藏的内容。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian 官方 - Callout](https://obsidian.md/zh/help/callouts){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 注释`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `%%` 包裹的内容会被当作注释，不会渲染到页面中。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**行内注释：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`这是一个 %%行内注释%% 示例。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**块级注释：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`这是一个块级注释。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`可以跨越多行。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**行内注释：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输入：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`这是一个 %%行内注释%% 示例。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输出：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`这是一个 %%行内注释%% 示例。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**块级注释：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输入：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`注释之前的内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`这是一个块级注释。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`可以跨越多行。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`注释之后的内容`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**输出：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`注释之前的内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`这是一个块级注释。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`可以跨越多行。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian 官方 - 注释](https://obsidian.md/zh/help/syntax#%E6%B3%A8%E9%87%8A){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 注意事项`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 这些插件提供的是 **兼容性支持**，并非完全实现 Obsidian 的全部功能`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 部分 Obsidian 特有的功能（如内部链接的图谱视图、双向链接等）不在支持范围内`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 嵌入内容时，被嵌入的页面也会参与主题的构建过程`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- PDF 嵌入需要添加 [vitepress-plugin-pdf](./pdf.md) 插件才能正常工作`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 视频嵌入需要添加 [vitepress-plugin-video](./video.md) 插件才能正常工作`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- 以 `/` 开头或使用 `./` 形式的嵌入资源会从 `public` 目录加载")])])])])],-1),f[27]||=d(`div`,{"data-filepath":`plugins/pdf.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/pdf.md`},`plugins/pdf.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# PDF`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-pdf"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`PDF 文件嵌入插件，在页面中嵌入 PDF 查看器。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-pdf`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import pdf from 'vitepress-plugin-pdf'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [pdf()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { pdfMarkdownPlugin } from 'vitepress-plugin-pdf'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(pdfMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithPDF } from 'vitepress-plugin-pdf/client' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithPDF(ctx) // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `@[pdf]()` 嵌入 PDF：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf](https://example.com/sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf](./sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 指定页码`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf page="3"](https://example.com/sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf p="3"](https://example.com/sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 配置选项`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf no-toolbar width="100%" height="600px" zoom="100"](https://example.com/sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 属性说明`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性         | 类型               | 默认值   | 说明       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------ | ------------------ | -------- | ---------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`      | `string`           | `'100%'` | 宽度       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`     | `string`           | -        | 高度       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `ratio`      | `number \\| string` | -        | 宽高比     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `zoom`       | `number`           | `50`     | 缩放比例   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `no-toolbar` | `boolean`          | `false`  | 隐藏工具栏 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf](https://plume.pengzhanbo.cn/files/sample-1.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf](https://plume.pengzhanbo.cn/files/sample-1.pdf)`)])])])])],-1),f[28]||=d(`div`,{"data-filepath":`plugins/plantuml.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/plantuml.md`},`plugins/plantuml.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# PlantUML`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-plantuml"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`PlantUML 图表插件，支持在 Markdown 中渲染 PlantUML 图表。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-plantuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import plantuml from 'vitepress-plugin-plantuml'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plantuml(),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { plantumlMarkdownPlugin, plantumlVitePlugin } from 'vitepress-plugin-plantuml'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [plantumlVitePlugin()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(plantumlMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    languageAlias: { plantuml: 'txt' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithPlantuml } from 'vitepress-plugin-plantuml/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithPlantuml(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `plantuml` 语言标记的代码块：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```plantuml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@startuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Alice -> Bob: 认证请求`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Bob --> Alice: 认证响应`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enduml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 输出格式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"插件支持 `svg`（默认）和 `png` 两种输出格式。可在代码块中指定：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```plantuml png")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@startuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`class Example {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  +attribute: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  +method(): void`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enduml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`或全局配置默认格式：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`plantuml({ format: 'png' }) // 默认为 'svg'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### PlantumlPluginOptions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface PlantumlPluginOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 输出格式，可选 'svg' | 'png'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default 'svg'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  format?: PlantumlFormat`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * PlantUML 服务器 URL`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default 'https://www.plantuml.com/plantuml'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  serverURL?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 功能特性`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **明暗主题适配** — 自动生成明暗两套图表，跟随 VitePress 主题切换`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **图表 / 源码切换** — 在渲染结果和 PlantUML 源码之间切换查看`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **全屏查看** — 点击全屏按钮以浮层方式查看图表`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **图片下载** — 一键下载当前图表为图片文件`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **多语言支持** — 内置中、英、日、韩、西、法、俄、德、葡九种语言`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **SVG 优化** — 输出 SVG 时自动通过 SVGO 优化，移除冗余样式和背景层`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **构建缓存** — 渲染结果缓存到磁盘，加速增量构建`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 内置语言`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`插件内置了以下语言的支持：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- English (en, en-US)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 简体中文 (zh, zh-CN)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 日本語 (ja)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 한국어 (ko)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Español (es)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Français (fr)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Русский (ru)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Deutsch (de)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Português (pt)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 时序图`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```plantuml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@startuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Alice -> Bob: Authentication Request`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Bob --> Alice: Authentication Response`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Alice -> Bob: Another authentication Request`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Alice <-- Bob: Another authentication Response`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enduml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 用例图`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```plantuml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@startuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`left to right direction`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`actor "顾客" as customer`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`actor "收银员" as cashier`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`rectangle 收银系统 {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  customer -- (结账)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (结账) -- cashier`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (结账) .> (打印小票) : include`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (结账) .> (支付) : include`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (支付) .> (现金支付)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (支付) .> (扫码支付)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enduml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 类图`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```plantuml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@startuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`class Vehicle`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`class Car`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`class Bike`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Vehicle <|-- Car`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Vehicle <|-- Bike`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`class Engine`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`class Wheel`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Car *-- Engine`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Car *-- Wheel`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enduml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 活动图`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```plantuml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@startuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`start`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:用户登录;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`if (验证通过？) then (是)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  :进入首页;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  if (有新消息？) then (是)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    :显示消息提醒;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  else (否)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    :继续浏览;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  endif`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`else (否)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  :显示错误提示;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  :返回登录页;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`endif`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`stop`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enduml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[29]||=d(`div`,{"data-filepath":`plugins/plot.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/plot.md`},`plugins/plot.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Plot`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-plot"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`隐文遮罩插件，通过点击或悬停来显示隐藏的文本内容。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-plot`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import plot from 'vitepress-plugin-plot'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plot({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      trigger: 'hover',  // 'hover' | 'click'，默认 'hover'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      effect: 'mask',    // 'mask' | 'blur'，默认 'mask'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { plotMarkdownPlugin } from 'vitepress-plugin-plot'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(plotMarkdownPlugin, {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        trigger: 'hover',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        effect: 'mask',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// .vitepress/theme/index.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithPlot } from 'vitepress-plugin-plot/client' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithPlot(ctx) // [!code ++]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `!!` 包裹隐藏文本：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`答案是 !!plot!!`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `classname` 设置交互行为：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`!!plot!!{.click .blur}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"支持以下 `classname`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `.click / .hover`：点击显示 / 鼠标悬停显示")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `.blur / .mask`：模糊效果 / 遮罩效果")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface PlotOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 触发方式`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * - 'hover': 鼠标悬停显示`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * - 'click': 点击显示`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default 'hover'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  trigger?: 'hover' | 'click'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 隐藏效果`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * - 'mask': 遮罩效果（默认）`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * - 'blur': 模糊效果`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default 'mask'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  effect?: 'mask' | 'blur'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`鲁迅说过：“!!我没说这段话!!”`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`鲁迅说过：“!!我没说这段话!!”`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`书山有路勤为径，!!学海无涯苦作舟!!{.click .blur}。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`书山有路勤为径，!!学海无涯苦作舟!!{.click .blur}。`)])])])])],-1),f[30]||=d(`div`,{"data-filepath":`plugins/qrcode.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/qrcode.md`},`plugins/qrcode.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# QRCode`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-qrcode"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`二维码生成插件，将文本或链接生成二维码。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-qrcode`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import qrcode from 'vitepress-plugin-qrcode'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [qrcode()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { qrcodeMarkdownPlugin } from 'vitepress-plugin-qrcode'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(qrcodeMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithQrcode } from 'vitepress-plugin-qrcode/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithQrcode(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 嵌入块语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](https://www.baidu.com)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](任意文本)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](./caniuse.md)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 带样式的卡片模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode card title="扫码访问"](https://www.baidu.com)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 容器语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`适合使用于长文本的情况`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: qrcode title="扫码访问"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`https://www.baidu.com`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 属性说明`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性       | 类型      | 说明                          |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------- | ----------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `card`     | `boolean` | 以卡片模式展示                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`    | `string`  | 卡片标题                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `logo`     | `string`  | 二维码 logo, link 格式, 可选  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `logoSize` | `number`  | logo 大小占比, 可选, 默认 0.2 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`    | `number`  | 二维码宽度, 可选              |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](https://www.baidu.com)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](https://www.baidu.com)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**站内链接，自动添加 logo：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](./file-tree.md)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](./file-tree.md)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**使用卡片模式：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode card title="扫码访问 文件树插件"](./file-tree.md)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode card title="扫码访问 文件树插件"](./file-tree.md)`)])])])])],-1),f[31]||=d(`div`,{"data-filepath":`plugins/repo-card.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/repo-card.md`},`plugins/repo-card.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Repo Card`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-repo-card"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`仓库信息卡片插件，在你的 Markdown 中展示 GitHub/Gitee 仓库的详细信息卡片，支持 embed 内嵌语法和容器多卡片网格布局。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-repo-card`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import repoCard from 'vitepress-plugin-repo-card'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [repoCard()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { repoCardMarkdownPlugin } from 'vitepress-plugin-repo-card'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(repoCardMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithRepoCard } from 'vitepress-plugin-repo-card/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithRepoCard(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 嵌入语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `@[repo]()` 语法嵌入单个仓库信息卡片。不指定 `register` 时默认使用 GitHub。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo](owner/name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](owner/name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo gitee](owner/name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 显示完整仓库名`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `fullname` 参数显示 `owner/name` 完整路径。对于组织仓库，会自动显示完整名称。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo fullname github](pengzhanbo/vitepress-tuck)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 容器语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `::: repo` 容器将多个仓库卡片以响应式网格布局展示。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: repo`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](vuejs/vitepress)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](vuejs/core)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 单个仓库卡片`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**GitHub 仓库：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](vuejs/vitepress)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](vuejs/vitepress)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Gitee 仓库：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo gitee](openharmony/kernel_liteos_a)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo gitee](openharmony/kernel_liteos_a)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**显示完整名称：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo fullname](pengzhanbo/vitepress-tuck)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo fullname](pengzhanbo/vitepress-tuck)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 多卡片网格布局`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: repo`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo fullname](pengzhanbo/vitepress-tuck)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo](pengzhanbo/vite-plugin-mock-dev-server)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo](pengzhanbo/utils)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo](pengzhanbo/vuepress-theme-plume)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: repo`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo fullname](pengzhanbo/vitepress-tuck)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo](pengzhanbo/vite-plugin-mock-dev-server)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo](pengzhanbo/utils)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo](pengzhanbo/vuepress-theme-plume)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 卡片信息`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`每个仓库卡片会展示以下信息：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 字段     | 说明                         |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ---------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| 仓库名   | 仓库名称或 `owner/name` 全名 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 可见性   | Public / Private 标签        |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 归档状态 | 已归档时显示警告标记         |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 描述     | 仓库描述文本                 |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 主要语言 | 主要编程语言及对应颜色标记   |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| Star 数  | 格式化展示（如 `1.2k`）      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| Fork 数  | 格式化展示（如 `1.2k`）      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 许可证   | 许可证名称（如有）           |`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 组件用法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"你也可以直接使用 `VPRepoCard` 组件：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```vue")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`script`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` setup`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` lang`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"ts"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { VPRepoCard } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-plugin-repo-card/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`script`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`VPRepoCard`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` repo`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vuejs/vitepress"`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` register`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"github"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`VPRepoCard`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` repo`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"owner/name"`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` register`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"gitee"`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` fullname`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Props`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性       | 类型                  | 默认值     | 说明                        |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------------------- | ---------- | --------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `repo`     | `string`              | (必填)     | `owner/name` 格式的仓库标识 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `register` | `'github' \\| 'gitee'` | `'github'` | 仓库平台                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fullname` | `boolean`             | -          | 显示 `owner/name` 完整名称  |")])])])])],-1),f[32]||=d(`div`,{"data-filepath":`plugins/stackblitz.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/stackblitz.md`},`plugins/stackblitz.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# StackBlitz`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-stackblitz"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`将 [StackBlitz](https://stackblitz.com/) 项目嵌入到 VitePress 页面中。支持通过 StackBlitz ID、GitHub 仓库或本地项目文件来嵌入在线编辑器，也可以显示为按钮在新标签页中打开。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-stackblitz`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import stackblitz from 'vitepress-plugin-stackblitz'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [stackblitz()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { stackblitzMarkdownPlugin } from 'vitepress-plugin-stackblitz'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(stackblitzMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithStackBlitz } from 'vitepress-plugin-stackblitz/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithStackBlitz(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`插件提供两种语法来嵌入 StackBlitz 项目：用于引用外部项目的嵌入语法，以及将项目文件直接内联在 Markdown 中的容器语法。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 从 StackBlitz ID 嵌入`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 从 GitHub 仓库嵌入`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz github](user/repo)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 嵌入本地项目`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"在项目目录中放置 `stackblitz.config.json`（或 `.yaml`、`.yml`）配置文件，然后使用 `local` 属性：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz local](path/to/your/project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`path` 支持以下路径前缀：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 前缀 | 说明                             |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---- | -------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@`  | 相对于 VitePress `srcDir`        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `/`  | 相对于 VitePress 项目根目录      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -    | 相对于当前 markdown 文件所在目录 |`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`查看 [本地项目配置](#本地项目配置) 了解更多。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 按钮模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`显示为按钮，点击后在新标签页中打开项目：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz button](stackblitz-id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"也可以结合 `github` 使用：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz github button](user/repo)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 容器语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`将项目文件直接内联在 Markdown 中，适合简单项目的快速书写和演示：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: stackblitz title="Project" description="Project description" template="javascript"`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yml [config]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`title: Project`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`template: javascript`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`description: Project description`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```json [package.json]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "name": "project",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "version": "1.0.0"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```js [index.js]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`console.log('Hello StackBlitz!');`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```html [index.html]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<!`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`DOCTYPE`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` html`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`html`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` lang`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"en"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`body`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`h1`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Hello StackBlitz!</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`h1`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`script`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` src`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"./index.js"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`></`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`script`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`body`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`html`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 属性说明`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 嵌入 / 打开选项`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`适用于嵌入语法和按钮模式：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性               | 类型                                 | 默认值      | 说明                              |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------------ | ------------------------------------ | ----------- | --------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `theme`            | `'dark' \\| 'light' \\| 'default'`     | 自动        | 主题，自动跟随 VitePress 暗色模式 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `view`             | `'default' \\| 'preview' \\| 'editor'` | `'default'` | 初始视图模式                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`           | `number`                             | `400`       | 嵌入高度（仅嵌入模式）            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`            | `number`                             | -           | 嵌入宽度（仅嵌入模式）            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},'| `clickToLoad`      | `boolean`                            | `false`     | 显示"点击运行"提示                |')]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `openFile`         | `string \\| string[]`                 | -           | 默认打开的文件                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `hideExplorer`     | `boolean`                            | `false`     | 隐藏文件浏览器                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `hideDevTools`     | `boolean`                            | `false`     | 隐藏开发者工具                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `showSidebar`      | `boolean`                            | `false`     | 显示侧边栏                        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `terminalHeight`   | `number` (0-100)                     | -           | 终端高度百分比                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `devToolsHeight`   | `number` (0-100)                     | -           | 开发者工具高度百分比              |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `newWindow`        | `boolean`                            | `false`     | 在新标签页中打开                  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `forceEmbedLayout` | `boolean`                            | `false`     | 强制嵌入布局（已弃用）            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `origin`           | `string`                             | -           | StackBlitz EE 实例地址            |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 项目选项`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`仅用于本地项目嵌入模式和容器语法：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性           | 类型                                                                                                            | 默认值 | 说明                         |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------------- | --------------------------------------------------------------------------------------------------------------- | ------ | ---------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`        | `string`                                                                                                        | -      | 项目标题（必填）             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `description`  | `string`                                                                                                        | -      | 项目描述（必填）             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `template`     | `'angular-cli' \\| 'create-react-app' \\| 'html' \\| 'javascript' \\| 'typescript' \\| 'polymer' \\| 'vue' \\| 'node'` | -      | 项目模板（必填）             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `dependencies` | `Record<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` string`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`                                                                                        | -      | npm 依赖                     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `files`        | `Record<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` string`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`                                                                                        | -      | 项目文件（本地模式自动加载） |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### 构建设置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"通过 `settings` 前缀属性设置，仅用于本地项目嵌入模式和容器语法：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 属性                   | 类型                              | 默认值   | 说明                 |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------------------- | --------------------------------- | -------- | -------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `settingsTrigger`      | `'auto' \\| 'save' \\| 'keystroke'` | `'auto'` | 编译触发时机         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `settingsAction`       | `'hmr' \\| 'refresh'`              | `'hmr'`  | 编译更新方式         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `settingsClearConsole` | `boolean`                         | `true`   | 编译后是否清除控制台 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz local title="Demo" description="A demo" template="html" settingsTrigger="save" settingsAction="refresh"](path/to/project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 本地项目配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `@[stackblitz local](path)` 嵌入本地项目时，插件会自动：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"1. 加载指定目录下的所有文件（排除 `node_modules`）")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"2. 按顺序查找 `stackblitz.config.json`、`stackblitz.config.yaml`、`stackblitz.config.yml` 配置文件")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`3. 将配置文件中的选项与加载的文件合并`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"示例 `stackblitz.config.json`：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```json")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "$schema": "https://unpkg.com/vitepress-plugin-stackblitz/schema.json",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "title": "Project",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "description": "Project description",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "template": "javascript",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "dependencies": {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    "lodash": "^4.17.0"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "settings": {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    "trigger": "save"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!TIP]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> 使用 `$schema` 字段可以在编辑器中获得配置文件的智能提示和校验支持。")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> ```json")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>   "$schema": "https://unpkg.com/vitepress-plugin-stackblitz/schema.json"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> ```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### StackBlitz ID 嵌入`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 按钮模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz button](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz button](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 容器语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: stackblitz button`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yml [config]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`title: Project`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`template: javascript`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`description: Project description`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```json [package.json]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "name": "project",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "version": "1.0.0",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "description": "Project description",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "main": "index.js",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "keywords": ["project"],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "author": "Project Author",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "license": "MIT"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```js [index.js]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`console.log('Hello StackBlitz!');`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```html [index.html]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<!`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`DOCTYPE`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` html`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`html`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` lang`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"en"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`head`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`meta`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` charset`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"UTF-8"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`meta`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"viewport"`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` content`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"width=device-width, initial-scale=1.0"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`title`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Project</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`title`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`head`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`body`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`h1`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Hello StackBlitz!</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`h1`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`script`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` src`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"./index.js"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`></`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`script`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`body`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`html`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: stackblitz button`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yml [config]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`title: Project`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`template: javascript`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`description: Project description`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```json [package.json]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "name": "project",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "version": "1.0.0",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "description": "Project description",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "main": "index.js",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "keywords": ["project"],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "author": "Project Author",`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "license": "MIT"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```js [index.js]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`console.log('Hello StackBlitz!');`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```html [index.html]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<!`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`DOCTYPE`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` html`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`html`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` lang`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"en"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`head`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`meta`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` charset`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"UTF-8"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`meta`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"viewport"`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` content`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"width=device-width, initial-scale=1.0"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`title`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Project</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`title`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`head`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`body`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`h1`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Hello StackBlitz!</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`h1`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`script`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` src`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"./index.js"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`></`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`script`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`body`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`html`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 本地项目嵌入`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree title="本地项目目录" entry="stackblitz.config.json"](@/snippets/stack)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz local](@/snippets/stack)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz local](@/snippets/stack)`)])])])])],-1),f[33]||=d(`div`,{"data-filepath":`plugins/steps.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/steps.md`},`plugins/steps.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Steps`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-steps"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`步骤容器插件，用于在 Markdown 中创建步骤引导内容。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-steps`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import steps from 'vitepress-plugin-steps'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [steps()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { stepsMarkdownPlugin } from 'vitepress-plugin-steps'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(stepsMarkdownPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`同时在主题中引入样式：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import 'vitepress-plugin-steps/style.css'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"使用 `::: steps` 容器包裹步骤内容，每个步骤以无序/有序列表项开头：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: steps`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 第一步`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  第一步的描述内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 第二步`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  第二步的描述内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 第三步`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  第三步的描述内容，支持标题语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**渲染结果：**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: steps`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 第一步`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  第一步的描述内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 第二步`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  第二步的描述内容`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- 第三步`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  第三步的描述内容，支持标题语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)])])])])],-1),f[34]||=d(`div`,{"data-filepath":`plugins/video.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/video.md`},`plugins/video.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Video`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-video"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`视频嵌入插件，支持 Bilibili、YouTube、AcFun 和 ArtPlayer。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-video`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck 模式 <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>推荐</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import video from 'vitepress-plugin-video'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    video({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // 可选项，全部默认为 true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      artplayer: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      youtube: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      bilibili: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      acfun: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[查看 **vitepress-tuck** 了解更多](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 传统模式`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { videoMarkdownPlugin } from 'vitepress-plugin-video'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(videoMarkdownPlugin, {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        artplayer: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        youtube: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        bilibili: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        acfun: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { enhanceAppWithVideo } from 'vitepress-plugin-video/client'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enhanceApp(ctx) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhanceAppWithVideo(ctx)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 语法`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Bilibili`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`嵌入 Bilibili 视频`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[bilibili](bvid)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[bilibili](aid cid)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[bilibili p2 autoplay time=30](bvid)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 配置项      | 类型               | 描述                           |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ----------- | ------------------ | ------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `p{number}` | -                  | 视频分 P 号                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `autoplay`  | `boolean`          | 自动播放                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `time`      | `number \\| string` | 开始时间，秒数或 HH:MM:SS 格式 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### YouTube`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`嵌入 YouTube 视频`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[youtube](video_id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[youtube autoplay loop start=10 end=120](video_id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 配置项     | 类型      | 描述           |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------- | -------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `autoplay` | `boolean` | 自动播放       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `loop`     | `boolean` | 循环播放       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `start`    | `number`  | 开始时间，秒数 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `end`      | `number`  | 结束时间，秒数 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### AcFun`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`嵌入 AcFun 视频`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[acfun](ac_id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### ArtPlayer`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`使用 ArtPlayer 播放器嵌入本地或远程视频：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[artPlayer](/videos/demo.mp4)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[artPlayer muted autoplay poster="/cover.jpg" width="800px"](/videos/demo.mp4)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 配置项     | 类型      | 默认值   | 描述              |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------- | -------- | ----------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `autoplay` | `boolean` | `false`  | 自动播放          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `muted`    | `boolean` | `false`  | 静音              |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `loop`     | `boolean` | `false`  | 循环播放          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `volume`   | `number`  | `0.75`   | 音量等级          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `poster`   | `string`  | -        | 封面图片 URL      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `autoMini` | `boolean` | `false`  | 自 mini模式       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},'| `width`    | `string`  | `"100%"` | 播放器宽度        |')]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`   | `string`  | -        | 播放器高度        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},'| `ratio`    | `string`  | -        | 比例，例如 "16:9" |')]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"支持 `mp4`, `mp3`, `webm`, `ogg`, `mkv`, `mov` 格式。")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"如果您的视频格式为 `'mpd'`, `'dash'`, 还需要再手动安装 `dashjs` ：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm i dashjs`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"如果您的视频格式为 `'m3u8'`, `'hls'`, 还需要再手动安装 `hls.js` ：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm i hls.js`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"如果您的视频格式为 `'ts'`, `'flv'`, 还需要再手动安装 `mpegts.js` ：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm i mpegts.js`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface VideoPluginOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 启用 ArtPlayer 播放器`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  artplayer?: boolean`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 启用 YouTube 视频嵌入`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  youtube?: boolean`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 启用 Bilibili 视频嵌入`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  bilibili?: boolean`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * 启用 AcFun 视频嵌入`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  acfun?: boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 示例`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Bilibili`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[bilibili](BV1EZ42187Hg)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[bilibili](BV1EZ42187Hg)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### YouTube`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[youtube](0JJPfz5dg20)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[youtube](0JJPfz5dg20)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### AcFun`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[acfun](ac47431669)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[acfun](ac47431669)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### ArtPlayer`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[artPlayer](https://artplayer.org/assets/sample/video.mp4)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[artPlayer](https://artplayer.org/assets/sample/video.mp4)`)])])])])],-1),f[35]||=d(`div`,{"data-filepath":`plugins/watermark.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/watermark.md`},`plugins/watermark.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`watermark`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# 水印`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-watermark"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`给站点添加水印的插件，纯客户端实现，无需 Node 侧配置。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 安装`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-watermark`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 使用`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"此插件仅提供客户端 `setupWatermark` 函数，需要在主题 `setup` 函数中调用配置水印：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { setupWatermark } from 'vitepress-plugin-watermark'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  setup() {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    setupWatermark({ /* 配置水印 */ })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 配置`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`setupWatermark` 接受一个可选的配置对象：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`setupWatermark({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enabled: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  content: '我的水印',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  fontColor: '#76747f',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  globalAlpha: 0.165,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  width: 200,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  height: 200,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  rotate: -22,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  fontSize: '16px',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  fontFamily: 'sans-serif',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| 选项                | 类型                                           | 默认值                                     | 说明                           |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------------- | ---------------------------------------------- | ------------------------------------------ | ------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `enabled`           | `boolean \\| ((pageData: PageData) => boolean)` | `true`                                     | 是否启用水印，支持函数动态判断 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `content`           | `string`                                       | 站点标题                                   | 水印文本内容                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontColor`         | `string`                                       | `'#76747f'`                                | 字体颜色                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `globalAlpha`       | `number`                                       | `0.165`（普通模式）/ `0.005`（盲水印模式） | 透明度                         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `mode`              | `'default' \\| 'blind'`                         | `'default'`                                | 水印模式，`'blind'` 为盲水印   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`             | `number`                                       | —                                          | 单个水印区域宽度               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`            | `number`                                       | —                                          | 单个水印区域高度               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `rotate`            | `number`                                       | —                                          | 旋转角度                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontSize`          | `string`                                       | —                                          | 字体大小                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontFamily`        | `string`                                       | —                                          | 字体                           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontStyle`         | `string`                                       | —                                          | 字体样式                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontWeight`        | `string`                                       | —                                          | 字体粗细                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `image`             | `string`                                       | —                                          | 图片水印 URL                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `layout`            | `'default' \\| 'grid'`                          | —                                          | 布局模式                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `zIndex`            | `number`                                       | —                                          | CSS 层级                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `mutationObserve`   | `boolean`                                      | —                                          | 启用 DOM 变化监听保护          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `monitorProtection` | `boolean`                                      | —                                          | 启用监控保护                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `movable`           | `boolean`                                      | —                                          | 允许拖拽移动水印               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `parent`            | `Element \\| string`                            | —                                          | 挂载的父元素                   |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`更多配置项请参阅 [watermark-js-plus](https://github.com/zhensherlock/watermark-js-plus) 文档。`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## 单页水印`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`通过页面的 frontmatter 控制单个页面的水印行为：`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 启用水印`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yaml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`watermark: true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 自定义文本`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yaml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`watermark: 机密文件`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 完全自定义`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yaml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`watermark:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  content: 草稿`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  fontColor: '#ff0000'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  globalAlpha: 0.3`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  rotate: 30`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 禁用特定页面`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yaml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`watermark: false`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### 动态启用水印`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"通过 `enabled` 函数基于页面路径动态控制：")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`setupWatermark({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enabled: (pageData) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // 仅在 guide/ 目录下的页面启用水印`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    return pageData.relativePath.startsWith('guide/')`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[36]||=d(`div`,{"data-filepath":`config.ts`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`config.ts`},`config.ts`)]),d(`div`,{class:`language-ts`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`ts`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { defineAdditionalConfig } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` defineAdditionalConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  lang: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'zh-CN'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  themeConfig: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    nav: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'指南'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'/zh/guide/quick-start'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, activeMatch: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'/zh/guide/'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'插件'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'/zh/plugins/intro'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, activeMatch: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'/zh/plugins/'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    sidebar: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`      '/zh/guide/'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: { base: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'/zh/guide/'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, items: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'快速开始'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'quick-start'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'插件开发'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'plugin-dev'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'包装现有插件'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'wrap-plugin'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'Core API'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'api'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'Toolkit API'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'toolkit'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      ] },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`      '/zh/plugins/'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: { base: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'/zh/plugins/'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, items: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'概述'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'intro'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'语法扩展'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, collapsed: `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`false`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, items: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'缩写词'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'abbr'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'内容注释'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'annotation'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'Mark'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'mark'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'隐秘文本'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'plot'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'图标'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'icons'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'Obsidian 兼容'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'obsidian'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        ] },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'内容容器'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, collapsed: `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`false`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, items: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'步骤'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'steps'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'字段'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'field'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'折叠内容'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'collapse'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        ] },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'图表'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, collapsed: `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`false`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, items: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'Mermaid'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'mermaid'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'PlantUML'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'plantuml'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        ] },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'代码增强'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, collapsed: `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`false`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, items: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'代码块折叠'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'code-collapse'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'文件树'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'file-tree'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'代码树'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'code-tree'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'Npm To'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'npm-to'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'Can I Use'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'caniuse'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'Repo Card'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'repo-card'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'CodePen'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'codepen'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'JSFiddle'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'jsfiddle'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'Stackblitz'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'stackblitz'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        ] },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'资源嵌入'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, collapsed: `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`false`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, items: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'视频'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'video'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'PDF'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'pdf'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'QRCode'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'qrcode'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        ] },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'工具'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, collapsed: `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`false`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, items: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          { text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'水印'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, link: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'watermark'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        ] },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      ] },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    search: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      options: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        translations: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          button: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`            buttonText: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'搜索'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`            buttonAriaLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'搜索'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          modal: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`            displayDetails: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'显示详细列表'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`            resetButtonTitle: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'清除查询条件'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`            backButtonTitle: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'返回'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`            noResultsText: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'没有找到相关结果'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`            footer: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`              selectText: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'选择'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`              selectKeyAriaLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'键入'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`              navigateText: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'导航'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`              navigateUpKeyAriaLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'向上'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`              navigateDownKeyAriaLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'向下'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`              closeText: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'关闭'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`              closeKeyAriaLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'退出'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`            },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`          },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    editLink: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      pattern: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'https://github.com/pengzhanbo/vitepress-tuck/edit/main/docs/:path'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'在 Github 编辑此页'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    footer: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      message: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'基于 MIT 许可发布'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      copyright: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},"`版权所有 © 2022-${"),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`new`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` Date`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`().`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`getFullYear`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`()`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},"} pengzhanbo`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    docFooter: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      prev: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'上一页'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      next: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'下一页'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    outline: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      label: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'页面导航'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      level: [`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`2`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`, `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`3`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    lastUpdated: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      text: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'最后更新于'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    notFound: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      title: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'页面未找到'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      quote:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`        '但如果你不改变方向，并且继续寻找，你可能最终会到达你所前往的地方。'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      linkLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'前往首页'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      linkText: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'带我回首页'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    langMenuLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'多语言'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    returnToTopLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'回到顶部'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    sidebarMenuLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'菜单'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    darkModeSwitchLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'主题'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    lightModeSwitchTitle: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'切换到浅色模式'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    darkModeSwitchTitle: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'切换到深色模式'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    skipToContentLabel: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'跳转到内容'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)])])])])],-1),f[37]||=d(`div`,{"data-filepath":`index.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`index.md`},`index.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`layout`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`home`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`title`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`VitePress Tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`hero`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`  name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`VitePress Tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`  text`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`增强 vitepress 配置，提供插件能力。`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`  actions`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - `),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`text`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`开始使用`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`      link`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`/zh/guide/quick-start`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - `),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`text`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`Github`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`      link`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`https://github.com/pengzhanbo/vitepress-tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`      theme`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`alt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`  image`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`    src`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`/tuck-logo.svg`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`    alt`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`VitePress Tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)])])])])],-1)]),_:1})])}]]);export{f as __pageData,h as default};