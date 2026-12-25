import{t as e}from"./chunks/browser.4qMaWbdF.js";import{i as t}from"./chunks/browser.Dw3d8lRI.js";import{t as n}from"./chunks/NpmBadge.CgweDy26.js";import{Mt as r,Ot as i,Vt as a,gt as o,ht as s,mt as c,n as l,pt as u,ut as d}from"./chunks/framework.C5i1Ofrb.js";var f=JSON.parse(`{"title":"","description":"","frontmatter":{},"headers":[],"relativePath":"plugins/code-tree.md","filePath":"en/plugins/code-tree.md","lastUpdated":1798089218000}`),p={name:`plugins/code-tree.md`},m={id:`vitepress-tuck-mode-recommended`,tabindex:`-1`},h=l(p,[[`render`,function(l,f,p,h,g,_){let v=r(`CopyOrDownloadAsMarkdownButtons`),y=n,b=r(`Badge`),x=t,S=e;return i(),u(`div`,null,[f[37]||=d(`h1`,{id:`code-tree`,tabindex:`-1`},[s(`Code Tree `),d(`a`,{class:`header-anchor`,href:`#code-tree`,"aria-label":`Permalink to “Code Tree”`},`​`)],-1),o(v),o(y,{name:`vitepress-plugin-code-tree`}),f[38]||=c(`<p>Code tree plugin for rendering code structures with a file tree sidebar in Markdown, supporting file switching.</p><p>This plugin depends on the <a href="./file-tree">File Tree</a> plugin for the file tree sidebar components.</p><h2 id="installation" tabindex="-1">Installation <a class="header-anchor" href="#installation" aria-label="Permalink to “Installation”">​</a></h2><div class="vp-code-group"><div class="tabs"><input type="radio" name="group-0" id="tab-15-1" checked><label data-title="pnpm" for="tab-15-1">pnpm</label><input type="radio" name="group-0" id="tab-15-2"><label data-title="npm" for="tab-15-2">npm</label><input type="radio" name="group-0" id="tab-15-3"><label data-title="bun" for="tab-15-3">bun</label><input type="radio" name="group-0" id="tab-15-4"><label data-title="deno" for="tab-15-4">deno</label><input type="radio" name="group-0" id="tab-15-5"><label data-title="yarn" for="tab-15-5">yarn</label></div><div class="blocks"><div class="language-sh active" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">pnpm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">bun</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">deno</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">yarn</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> add</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> vitepress-plugin-code-tree</span></span></code></pre></div></div></div><h2 id="usage" tabindex="-1">Usage <a class="header-anchor" href="#usage" aria-label="Permalink to “Usage”">​</a></h2>`,5),d(`h3`,m,[f[1]||=s(`vitepress-tuck Mode `,-1),o(b,{type:`tip`},{default:a(()=>[...f[0]||=[s(`Recommended`,-1)]]),_:1}),f[2]||=s(` `,-1),f[3]||=d(`a`,{class:`header-anchor`,href:`#vitepress-tuck-mode-recommended`,"aria-label":`Permalink to “vitepress-tuck Mode Recommended”`},`​`,-1)]),f[39]||=c(`<div class="vp-code-block-title"><div class="vp-code-block-title-bar"><span class="vp-code-block-title-text" data-title=".vitepress/config.ts">.vitepress/config.ts</span></div><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { defineConfig } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-tuck&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> codeTree </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-plugin-code-tree&#39;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> default</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> defineConfig</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  plugins: [</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">codeTree</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">()],</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">})</span></span></code></pre></div></div><p><a href="./../guide/quick-start" class="readmore">Learn more about <strong>vitepress-tuck</strong></a></p><h3 id="native-mode" tabindex="-1">Native Mode <a class="header-anchor" href="#native-mode" aria-label="Permalink to “Native Mode”">​</a></h3><div class="vp-code-block-title"><div class="vp-code-block-title-bar"><span class="vp-code-block-title-text" data-title=".vitepress/config.ts">.vitepress/config.ts</span></div><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { defineConfig } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress&#39;</span></span>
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
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">} </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">satisfies</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> Theme</span></span></code></pre></div></div><h4 id="colorful-icons-in-native-mode" tabindex="-1">Colorful Icons in Native Mode <a class="header-anchor" href="#colorful-icons-in-native-mode" aria-label="Permalink to “Colorful Icons in Native Mode”">​</a></h4><p>When using <code>icon: &#39;colorful&#39;</code> in native mode, you need to register <code>fileTreeVitePlugin()</code> and import the <code>virtual:file-tree.css</code> module manually.</p><div class="vp-code-block-title"><div class="vp-code-block-title-bar"><span class="vp-code-block-title-text" data-title=".vitepress/config.ts">.vitepress/config.ts</span></div><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { defineConfig } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress&#39;</span></span>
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
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">} </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">satisfies</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> Theme</span></span></code></pre></div></div><p><code>fileTreeVitePlugin</code> is exported by both <code>vitepress-plugin-code-tree</code> and <code>vitepress-plugin-file-tree</code>. If you use both plugins in native mode, register <code>fileTreeVitePlugin()</code> and import <code>virtual:file-tree.css</code> only once. When using only one of the plugins, import <code>fileTreeVitePlugin</code> from that plugin package.</p><h2 id="syntax" tabindex="-1">Syntax <a class="header-anchor" href="#syntax" aria-label="Permalink to “Syntax”">​</a></h2><p>The plugin provides two syntaxes to render a code tree: a container syntax for inline file content, and an embed syntax to load files from a directory.</p><h3 id="container-syntax" tabindex="-1">Container Syntax <a class="header-anchor" href="#container-syntax" aria-label="Permalink to “Container Syntax”">​</a></h3><p>Use the <code>::: code-tree</code> container with fenced code blocks inside. Each fence must declare a filename via the <code>[filename]</code> syntax in its info string.</p><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">::: code-tree title=&quot;Project Structure&quot;</span></span>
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
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:::</span></span></code></pre></div><h4 id="container-attributes" tabindex="-1">Container Attributes <a class="header-anchor" href="#container-attributes" aria-label="Permalink to “Container Attributes”">​</a></h4><table tabindex="0"><thead><tr><th>Attribute</th><th>Description</th><th>Default</th></tr></thead><tbody><tr><td><code>title</code></td><td>Code tree title</td><td>-</td></tr><tr><td><code>height</code></td><td>Code tree container height</td><td><code>420px</code></td></tr><tr><td><code>entry</code></td><td>Entry file, opened by default</td><td>-</td></tr><tr><td><code>show-sidebar</code></td><td>Show sidebar by default</td><td><code>false</code></td></tr></tbody></table><h4 id="active-file" tabindex="-1">Active File <a class="header-anchor" href="#active-file" aria-label="Permalink to “Active File”">​</a></h4><p>Add <code>:active</code> to a fence&#39;s info string to mark it as the default active file:</p><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">::: code-tree</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`ts [index.ts] :active</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> a</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 1</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`ts [utils.ts]</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">export</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> const</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> noop</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> () </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">=&gt;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {}</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:::</span></span></code></pre></div><h3 id="embed-syntax" tabindex="-1">Embed Syntax <a class="header-anchor" href="#embed-syntax" aria-label="Permalink to “Embed Syntax”">​</a></h3><p>Use <code>@[code-tree](dir)</code> to embed a directory as a code tree. Files in the directory are loaded and rendered automatically.</p><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">@[</span><span style="--shiki-light:#032F62;--shiki-light-text-decoration:underline;--shiki-dark:#DBEDFF;--shiki-dark-text-decoration:underline;">code-tree</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">](</span><span style="--shiki-light:#24292E;--shiki-light-text-decoration:underline;--shiki-dark:#E1E4E8;--shiki-dark-text-decoration:underline;">./src</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span></code></pre></div><p>The <code>dir</code> supports the following prefixes:</p><table tabindex="0"><thead><tr><th>Prefix</th><th>Description</th></tr></thead><tbody><tr><td><code>@</code></td><td>Relative to VitePress <code>srcDir</code></td></tr><tr><td><code>/</code></td><td>Relative to VitePress project root</td></tr><tr><td>-</td><td>Relative to the current markdown file&#39;s directory</td></tr></tbody></table><h4 id="embed-attributes" tabindex="-1">Embed Attributes <a class="header-anchor" href="#embed-attributes" aria-label="Permalink to “Embed Attributes”">​</a></h4><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">@[</span><span style="--shiki-light:#032F62;--shiki-light-text-decoration:underline;--shiki-dark:#DBEDFF;--shiki-dark-text-decoration:underline;">code-tree title=&quot;Source&quot; height=&quot;500px&quot; entry=&quot;index.ts&quot; show-sidebar=true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">](</span><span style="--shiki-light:#24292E;--shiki-light-text-decoration:underline;--shiki-dark:#E1E4E8;--shiki-dark-text-decoration:underline;">./src</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span></code></pre></div><h2 id="configuration" tabindex="-1">Configuration <a class="header-anchor" href="#configuration" aria-label="Permalink to “Configuration”">​</a></h2><h3 id="codetreepluginoptions" tabindex="-1">CodeTreePluginOptions <a class="header-anchor" href="#codetreepluginoptions" aria-label="Permalink to “CodeTreePluginOptions”">​</a></h3><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">interface</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> CodeTreePluginOptions</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> extends</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> FileTreePluginOptions</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  /**</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * Default code tree container height</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">@default</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">420px</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   */</span></span>
<span class="line"><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">  height</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">?:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> string</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> |</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> number</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  /**</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * Glob patterns to ignore files</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * Applied when loading files from a directory via the embed syntax</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * node_modules and .DS_Store are always ignored</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">@default</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> []</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   */</span></span>
<span class="line"><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">  ignores</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">?:</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> string</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[]</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">  /**</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * File loaders</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * Used to load resource files when embedding a directory with \`@[code-tree](dir)\`</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * Custom loaders are merged before the built-in ones, so they take precedence</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   * </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">@default</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> []</span></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">   */</span></span>
<span class="line"><span style="--shiki-light:#c13617;--shiki-dark:#FFAB70;">  loaders</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">?:</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> CodeTreeFileLoader</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">[]</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div><p><code>CodeTreePluginOptions</code> also inherits the following options from <code>FileTreePluginOptions</code>:</p><table tabindex="0"><thead><tr><th>Option</th><th>Type</th><th>Default</th><th>Description</th></tr></thead><tbody><tr><td><code>icon</code></td><td><code>&#39;default&#39; | &#39;colorful&#39;</code></td><td><code>&#39;default&#39;</code></td><td>Icon style. <code>colorful</code> chooses a distinct icon based on the file or folder name.</td></tr><tr><td><code>expandedIcon</code></td><td><code>boolean</code></td><td><code>true</code> for <code>default</code>, <code>false</code> for <code>colorful</code></td><td>Whether to use a different icon for expanded folders.</td></tr></tbody></table><p>To use <code>icon: &#39;colorful&#39;</code>, install the optional peer dependency:</p><div class="language-sh" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> -D</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> @iconify-json/vscode-icons</span></span></code></pre></div><h3 id="file-loaders" tabindex="-1">File Loaders <a class="header-anchor" href="#file-loaders" aria-label="Permalink to “File Loaders”">​</a></h3><p>Loaders are used by the embed syntax to load file content. The plugin ships with built-in loaders for common file types, and custom loaders are merged before the built-in ones, so they take precedence.</p><p>Built-in loaders cover the following file types:</p><ul><li>Dot files (<code>.git*</code>, <code>.env*</code>, <code>.*ignore</code>, <code>.npmrc</code>): Rendered as plain text</li><li><code>.XXXrc</code> config files (e.g. <code>.eslintrc</code>): Rendered as JSON</li><li>Image files: Rendered as <code>&lt;img&gt;</code> tags with proper <code>src</code> resolution</li><li>Source files supported by Shiki: Rendered as fenced code blocks with syntax highlighting</li></ul><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> codeTree, { loadCodeContent } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;vitepress-plugin-code-tree&#39;</span></span>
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
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">})</span></span></code></pre></div><p>The <code>filter</code> field accepts a glob pattern string, an array of glob patterns, or a predicate function that receives a <code>CodeTreeFile</code> and returns a boolean.</p><h2 id="example" tabindex="-1">Example <a class="header-anchor" href="#example" aria-label="Permalink to “Example”">​</a></h2><h3 id="container-syntax-1" tabindex="-1">Container Syntax <a class="header-anchor" href="#container-syntax-1" aria-label="Permalink to “Container Syntax”">​</a></h3><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:::code-tree title=&quot;Code Tree&quot; show-sidebar</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`ts [index.ts]</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> a</span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 1</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`rs [main.rs]</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">fn</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> main</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">() {</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">    println!</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&quot;Hello, world!&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">\`\`\`</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">:::</span></span></code></pre></div>`,43),o(S,{title:`Code Tree`,"entry-file":`index.ts`,"show-sidebar":``},{"file-tree":a(()=>[o(x,{filename:`index.ts`,level:1,type:`file`,expanded:``,filepath:`index.ts`,icon:`file-type-typescript`}),o(x,{filename:`main.rs`,level:1,type:`file`,expanded:``,filepath:`main.rs`,icon:`file-type-rust`})]),default:a(()=>[f[4]||=d(`div`,{"data-filepath":`index.ts`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`index.ts`},`index.ts`)]),d(`div`,{class:`language-ts`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`ts`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`const`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},` a`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` =`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},` 1`)])])])])],-1),f[5]||=d(`div`,{"data-filepath":`main.rs`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`main.rs`},`main.rs`)]),d(`div`,{class:`language-rs`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`rs`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`fn`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` main`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`() {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    println!`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"Hello, world!"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`);`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)])])])])],-1)]),_:1}),f[40]||=c(`<h3 id="embed-syntax-1" tabindex="-1">Embed Syntax <a class="header-anchor" href="#embed-syntax-1" aria-label="Permalink to “Embed Syntax”">​</a></h3><div class="language-md" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">md</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">@[</span><span style="--shiki-light:#032F62;--shiki-light-text-decoration:underline;--shiki-dark:#DBEDFF;--shiki-dark-text-decoration:underline;">code-tree title=&quot;Code Tree&quot; show-sidebar</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">](</span><span style="--shiki-light:#24292E;--shiki-light-text-decoration:underline;--shiki-dark:#E1E4E8;--shiki-dark-text-decoration:underline;">@/en</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span></code></pre></div>`,2),o(S,{title:`Code Tree`,"entry-file":`guide/api.md`,"show-sidebar":``},{"file-tree":a(()=>[o(x,{filename:`guide`,level:1,type:`folder`,expanded:``,icon:`default-folder`,"expanded-icon":`default-folder-opened`},{default:a(()=>[o(x,{filename:`api.md`,level:2,type:`file`,expanded:``,filepath:`guide/api.md`,icon:`file-type-markdown`}),o(x,{filename:`plugin-dev.md`,level:2,type:`file`,expanded:``,filepath:`guide/plugin-dev.md`,icon:`file-type-markdown`}),o(x,{filename:`quick-start.md`,level:2,type:`file`,expanded:``,filepath:`guide/quick-start.md`,icon:`file-type-markdown`}),o(x,{filename:`toolkit.md`,level:2,type:`file`,expanded:``,filepath:`guide/toolkit.md`,icon:`file-type-markdown`}),o(x,{filename:`wrap-plugin.md`,level:2,type:`file`,expanded:``,filepath:`guide/wrap-plugin.md`,icon:`file-type-markdown`})]),_:1}),o(x,{filename:`plugins`,level:1,type:`folder`,expanded:``,icon:`folder-type-plugin`,"expanded-icon":`folder-type-plugin-opened`},{default:a(()=>[o(x,{filename:`abbr.md`,level:2,type:`file`,expanded:``,filepath:`plugins/abbr.md`,icon:`file-type-markdown`}),o(x,{filename:`annotation.md`,level:2,type:`file`,expanded:``,filepath:`plugins/annotation.md`,icon:`file-type-markdown`}),o(x,{filename:`caniuse.md`,level:2,type:`file`,expanded:``,filepath:`plugins/caniuse.md`,icon:`file-type-markdown`}),o(x,{filename:`code-collapse.md`,level:2,type:`file`,expanded:``,filepath:`plugins/code-collapse.md`,icon:`file-type-markdown`}),o(x,{filename:`code-tree.md`,level:2,type:`file`,expanded:``,filepath:`plugins/code-tree.md`,icon:`file-type-markdown`}),o(x,{filename:`codepen.md`,level:2,type:`file`,expanded:``,filepath:`plugins/codepen.md`,icon:`file-type-markdown`}),o(x,{filename:`collapse.md`,level:2,type:`file`,expanded:``,filepath:`plugins/collapse.md`,icon:`file-type-markdown`}),o(x,{filename:`field.md`,level:2,type:`file`,expanded:``,filepath:`plugins/field.md`,icon:`file-type-markdown`}),o(x,{filename:`file-tree.md`,level:2,type:`file`,expanded:``,filepath:`plugins/file-tree.md`,icon:`file-type-markdown`}),o(x,{filename:`icons.md`,level:2,type:`file`,expanded:``,filepath:`plugins/icons.md`,icon:`file-type-markdown`}),o(x,{filename:`intro.md`,level:2,type:`file`,expanded:``,filepath:`plugins/intro.md`,icon:`file-type-markdown`}),o(x,{filename:`jsfiddle.md`,level:2,type:`file`,expanded:``,filepath:`plugins/jsfiddle.md`,icon:`file-type-markdown`}),o(x,{filename:`mark.md`,level:2,type:`file`,expanded:``,filepath:`plugins/mark.md`,icon:`file-type-markdown`}),o(x,{filename:`mermaid.md`,level:2,type:`file`,expanded:``,filepath:`plugins/mermaid.md`,icon:`file-type-markdown`}),o(x,{filename:`npm-to.md`,level:2,type:`file`,expanded:``,filepath:`plugins/npm-to.md`,icon:`file-type-markdown`}),o(x,{filename:`obsidian.md`,level:2,type:`file`,expanded:``,filepath:`plugins/obsidian.md`,icon:`file-type-markdown`}),o(x,{filename:`pdf.md`,level:2,type:`file`,expanded:``,filepath:`plugins/pdf.md`,icon:`file-type-markdown`}),o(x,{filename:`plantuml.md`,level:2,type:`file`,expanded:``,filepath:`plugins/plantuml.md`,icon:`file-type-markdown`}),o(x,{filename:`plot.md`,level:2,type:`file`,expanded:``,filepath:`plugins/plot.md`,icon:`file-type-markdown`}),o(x,{filename:`qrcode.md`,level:2,type:`file`,expanded:``,filepath:`plugins/qrcode.md`,icon:`file-type-markdown`}),o(x,{filename:`repo-card.md`,level:2,type:`file`,expanded:``,filepath:`plugins/repo-card.md`,icon:`file-type-markdown`}),o(x,{filename:`stackblitz.md`,level:2,type:`file`,expanded:``,filepath:`plugins/stackblitz.md`,icon:`file-type-markdown`}),o(x,{filename:`steps.md`,level:2,type:`file`,expanded:``,filepath:`plugins/steps.md`,icon:`file-type-markdown`}),o(x,{filename:`video.md`,level:2,type:`file`,expanded:``,filepath:`plugins/video.md`,icon:`file-type-markdown`}),o(x,{filename:`watermark.md`,level:2,type:`file`,expanded:``,filepath:`plugins/watermark.md`,icon:`file-type-markdown`})]),_:1}),o(x,{filename:`index.md`,level:1,type:`file`,expanded:``,filepath:`index.md`,icon:`file-type-readme`})]),default:a(()=>[f[6]||=d(`div`,{"data-filepath":`guide/api.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/api.md`},`guide/api.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# API Reference`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-tuck"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## vitepress-tuck`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### defineConfig`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`defineConfig` is the core function of `vitepress-tuck`, used as a replacement for VitePress's `defineConfig`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function defineConfig<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`ThemeConfig`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` =`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` DefaultTheme.Config`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  config: UserConfig<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NoInfer`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<ThemeConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>> & TuckConfig,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): UserConfig<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NoInfer`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<ThemeConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Parameters`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Parameter | Type                      | Description                                  |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --------- | ------------------------- | -------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `config`  | `UserConfig & TuckConfig` | VitePress original config + `plugins` option |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`TuckConfig` definition:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface TuckConfig {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * vitepress plugin list`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins?: VitepressPlugin[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Options for the unplugin-vue-components plugin.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   * Set to `false` to disable automatic component injection.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   *`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @see - https://github.com/unplugin/unplugin-vue-components`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  components?: ComponentsOptions | false`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Return Value`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Returns the merged and complete VitePress `UserConfig` object without mutating the input plugin or config objects.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### How It Works`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"1. Validates plugin names (non-empty and unique) and stably sorts plugins by `enforce` (`pre` → normal → `post`).")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"2. Iterates through the `plugins` array, collecting `client` descriptors, `componentResolver` entries, lifecycle hooks, and configuration fragments. Plugin objects and user config objects are never mutated.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"3. Merges each plugin's `markdown`, `vite`, `vue`, and optional `config` contributions in plugin order, then merges the user's top-level configuration last (user config wins for overlapping scalar fields).")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"4. Collects defined hooks (`buildEnd`, `transformHead`, `transformHtml`, `transformPageData`, `postRender`) and merges them according to their strategies:")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   - `markdown.config` / `markdown.preConfig`: chained sequentially by VitePress's `mergeConfig` in plugin order, with user config last")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   - `buildEnd`: plugin hooks run concurrently, then the user hook runs last")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   - `transformHead`: plugin hooks run concurrently with results concatenated in plugin order, then the user hook runs last")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   - `transformHtml`, `transformPageData`, `postRender`: sequential and chained in plugin order, with the user hook last")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   - Hooks are only wrapped when at least one plugin provides that hook.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"5. Injects the `client` configuration from plugins into the built-in `virtual:enhance-app` virtual module. `client.entry` defaults to `${name}/client`.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"6. Collects `componentResolver` declarations into the built-in `unplugin-vue-components` resolver list when needed.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"7. Runs plugin `configResolved` hooks (when any) through the built-in lifecycle Vite plugin.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### definePlugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Used to define VitePress plugins. Besides type inference, it automatically attaches the argument passed to the`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"factory function to the returned plugin's `options` field so other plugins can read it via `getPluginOptions`. If")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"the factory explicitly returns an `options` field, the explicit value is preserved.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { definePlugin } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function definePlugin<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugin: (option?: T) => VitepressPlugin<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): (option?: T) => VitepressPlugin<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Parameters`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Parameter | Type                                 | Description                                                                 |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --------- | ------------------------------------ | --------------------------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `plugin`  | `(option?: T) => VitepressPlugin<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` | Plugin factory function, receives optional options, returns a plugin object |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### VitepressPlugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Type definition for plugin objects:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type ClientImport = string | { from: string; name?: string }`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface VitepressPlugin<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Options`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` =`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> extends Pick<`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  UserConfig,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  'markdown' | 'vite' | 'vue' | 'buildEnd' | 'transformHead' | 'transformHtml' | 'transformPageData' | 'postRender'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Plugin name (required, non-empty and unique)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: string`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Options passed to the plugin factory, shared with other plugins.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Usually attached automatically by definePlugin; an explicit value takes precedence.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Shared by reference and should be treated as read-only.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  options?: Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Plugin processing order: 'pre' | 'post' (default: normal)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enforce?: 'pre' | 'post'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Client configuration, automatically injected into virtual:enhance-app`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client?: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"     * Client entry module specifier. Defaults to `${name}/client`.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    entry?: string`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * Custom imports. Raw strings are supported for compatibility;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * object entries are generated safely.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    imports?: ClientImport[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"     * Side-effect style imports (shorthand for `{ from }` entries in `imports`).")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    styles?: string[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * Client-side enhance function name.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * - Not set: no enhanceApp function is injected`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"     * - true: default function name is `enhanceApp`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     * - string: the specified function name`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`     */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhance?: string | boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Component resolvers for unplugin-vue-components auto-import.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * String entries resolve from the plugin client entry.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  componentResolver?: ComponentResolver | string[] | (string | ComponentResolver)[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Additional VitePress config contributed by the plugin.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Merged before user config; special fields handled by vitepress-tuck are excluded.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  config?: Partial<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Omit`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`    UserConfig,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`    'markdown'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'vite'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'vue'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'buildEnd'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'transformHead'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'transformHtml'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'transformPageData'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'postRender'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'extends'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  >>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Called once after Vite resolves the final config.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  configResolved?: (config: ViteResolvedConfig) => Awaitable<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`void`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Supported VitePress Configuration Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Property            | Type                              | Description                                                                                          |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `markdown`          | `UserConfig['markdown']`          | Markdown-related configuration, commonly used with `markdown.config` to register markdown-it plugins |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `vite`              | `UserConfig['vite']`              | Vite configuration, for registering Vite plugins and optimization options                            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `vue`               | `UserConfig['vue']`               | Vue application-level configuration                                                                  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `config`            | `Partial<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`UserConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`             | Additional VitePress config contributed by the plugin, merged before user config                     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `buildEnd`          | `UserConfig['buildEnd']`          | Build completion hook (plugins concurrent, user hook last)                                           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformHead`     | `UserConfig['transformHead']`     | HTML head transform hook (plugins concurrent + merged in order, user hook last)                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformHtml`     | `UserConfig['transformHtml']`     | HTML content transform hook (sequential, chained, user hook last)                                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformPageData` | `UserConfig['transformPageData']` | Page data transform hook (sequential, chained, user hook last)                                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `postRender`        | `UserConfig['postRender']`        | Post-render hook (sequential, chained, user hook last)                                               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `configResolved`    | `(config: ViteResolvedConfig) => Awaitable<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`void`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` | Lifecycle hook after Vite resolves the final config                                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `options`           | `Options`                         | Plugin options shared with other plugins, attached automatically by `definePlugin`                     |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### getPluginOptions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Reads options shared by another plugin. Only available inside hooks or after `defineConfig`; returns `undefined`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`when the plugin is not registered or has no options.`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Parameters`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Parameter | Type     | Description                                                           |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --------- | -------- | --------------------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `name`    | `string` | Target plugin name, or a plugin name key registered via declaration merging |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Declaration Merging`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Plugin packages can augment `PluginOptionsRegistry` so callers do not need to pass a generic argument:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Checks whether a plugin with the given name is registered. Useful to distinguish "plugin absent" from "plugin`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`present without options".`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Returns a read-only list of user plugins registered by the active `defineConfig` call (sorted by `enforce`,")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`excluding built-in plugins).`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`virtual:enhance-app` is a virtual module provided by `vitepress-tuck`.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"It automatically collects all plugins' `client` configurations and generates the corresponding code.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Import it in the theme entry and await or return it:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The generated module is async, runs plugin enhancements sequentially in plugin order.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The theme's `enhanceApp` must await or return it so all plugins finish before the app mounts.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`TypeScript support requires adding the type reference:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Built-in Plugin: auto-components`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-tuck` integrates [`unplugin-vue-components`](https://github.com/unplugin/unplugin-vue-components) as")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`a built-in plugin, providing automatic on-demand component importing.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Default Behavior`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Injected only when `components` options are provided or at least one plugin declares `componentResolver`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Does not scan user directories by default (`dirs: []`); plugin `componentResolver` declarations are merged with user options")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Generates type declarations at `node_modules/.vite/components.d.ts` (configurable via `components.dts`)")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Set `components: false` to disable automatic component injection entirely")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Custom Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Customize `unplugin-vue-components` behavior via the `components` option in `defineConfig`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  components: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // Custom scan directories`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    dirs: ['src/components'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // Use directory as namespace`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    directoryAsNamespace: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // dts: false,`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` // Disable type declarations`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // Other unplugin-vue-components options...`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: tip`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Plugin `componentResolver` declarations are merged with the user's `components` configuration.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Plugin developers only need to declare `componentResolver` in their plugin,")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`and users can use the corresponding components directly in Markdown or Vue files without manual imports.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)])])])])],-1),f[7]||=d(`div`,{"data-filepath":`guide/plugin-dev.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/plugin-dev.md`},`guide/plugin-dev.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Plugin Development`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-tuck"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-tuck` provides the `definePlugin` function to help developers easily create VitePress plugins.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"With `definePlugin`, you can centralize options like `markdown`, `vite`, and `vue` — which would")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`otherwise require scattered configuration by users — into a single plugin function.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Basic Structure`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"A plugin based on `vitepress-tuck` consists of the following parts:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { definePlugin } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default definePlugin((options?: MyPluginOptions) => ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-my-plugin',`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Optional ordering: 'pre' | 'post' (default: normal)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enforce: 'post',`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Client configuration: auto-injected into virtual:enhance-app`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"    entry: 'vitepress-plugin-my-plugin/client', // Optional, defaults to `${name}/client`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    styles: ['vitepress-plugin-my-plugin/style.css'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    imports: [{ from: 'some-package/client', name: 'setup' }],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhance: 'enhanceAppWithMyPlugin',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Component resolver: declare plugin components for auto on-demand import`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  componentResolver: ['MyComponent', 'OtherComponent'],`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Markdown configuration: register markdown-it plugins`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(myMarkdownPlugin, options?.markdownOptions)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Vite configuration`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  vite: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plugins: [myVitePlugin(options?.viteOptions)],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Additional VitePress config contributed by the plugin (merged before user config)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  config: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    head: [['meta', { name: 'my-plugin', content: 'enabled' }]],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Called after Vite resolves the final config`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  configResolved(viteConfig) { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Other VitePress hooks`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  buildEnd: (site) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  transformHead: (ctx) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  transformHtml: (code, id, ctx) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  transformPageData: (pageData, ctx) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  postRender: (context) => { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Core Concepts`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### name & enforce`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Each plugin must have a non-empty, unique `name` for identification and debugging. Duplicate names throw during")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`defineConfig`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-my-plugin',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Optional: 'pre' runs before normal plugins, 'post' runs after them`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enforce: 'post',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`enforce` controls processing order, which affects hook order, component resolver order, and")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`virtual:enhance-app` call order. The sort is stable, so array order is preserved within the same weight.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### client`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The `client` configuration is used to inject code into the client side. `vitepress-tuck` automatically")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"injects this code into the `virtual:enhance-app` virtual module.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### client.entry`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Module specifier of the client entry. Defaults to `${name}/client`, so the package name and plugin name can be")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`decoupled:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Side-effect style imports, shorthand for `{ from: string }` entries in `client.imports`:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Custom imports. Object entries are generated safely by the core; raw strings are still supported for backward`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"compatibility but are deprecated in favor of object entries and `styles`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    imports: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      { from: 'vitepress-plugin-my-plugin/style.css' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      { from: 'some-package/client', name: 'setup' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // Legacy raw string syntax (still supported):`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // 'import "vitepress-plugin-my-plugin/style.css"',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### client.enhance`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Specifies the client-side enhance function name. This function is called inside the VitePress theme's`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`enhanceApp(ctx)` via the generated async `virtual:enhance-app` module.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- When set to `true`, the default function name is `enhanceApp`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- When set to a string, that string is the function name`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    enhance: 'enhanceAppWithMyPlugin',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Correspondingly, export a function with the same name in the plugin's client entry file:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// client/index.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { EnhanceAppContext } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export function enhanceAppWithMyPlugin({ app }: EnhanceAppContext) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // Register components, directives, etc.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  app.component('MyComponent', MyComponent)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The generated module awaits each plugin enhancement sequentially. Users`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"must await or return `enhanceApp(ctx)` in their theme entry so all plugins finish before the app mounts.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### componentResolver`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The `componentResolver` declares the Vue components a plugin provides, enabling automatic on-demand import via")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"the built-in `unplugin-vue-components`. Users can use component names directly in Markdown or Vue files without manual imports.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### String Array Form`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The simplest form is an array of component names — they are resolved from the plugin client entry`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"(`client.entry` or `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`plugin-name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">/client` by default):")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-my-plugin',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  componentResolver: ['MyComponent', 'OtherComponent'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Correspondingly, export these components in the plugin's client entry:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// client/index.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import MyComponent from './components/MyComponent.vue'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import OtherComponent from './components/OtherComponent.vue'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export { MyComponent, OtherComponent }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Custom ComponentResolver`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"For more complex resolution logic, pass a `ComponentResolver` object from `unplugin-vue-components`:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"When a plugin uses both `client.enhance` for component registration and `componentResolver`,")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"prefer `componentResolver` for on-demand importing to reduce unnecessary component bundling.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### markdown`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Configure markdown-it plugins to extend Markdown syntax:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    config: (md) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // Register custom containers`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.use(containerPlugin)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // Register inline rules`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      md.inline.ruler.before('emphasis', 'my_rule', myRule)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`markdown.config` and `markdown.preConfig` are merged sequentially in plugin order, with the user's markdown config")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`last, preserving markdown-it registration order.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vite`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Configure Vite plugins and optimization options:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"If your plugin's client entry imports components from `vitepress-plugin-toolkit/client`, declare your own package in")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`ssr.noExternal` (vitepress-tuck no longer hardcodes toolkit for every site):")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### config contribution`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Plugins can contribute additional VitePress config via `config`. Contributions are merged in plugin order before")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`the user's top-level config, so user config wins for overlapping scalar fields. Fields handled by vitepress-tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"itself (`markdown`, `vite`, `vue`, hooks, `extends`) are excluded:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Hooks`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`definePlugin` supports VitePress lifecycle hooks. Plugin hooks run in plugin order, and the user's own hook")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`always runs last:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Hook                | Description                    | Execution                                                      |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------------- | ------------------------------ | -------------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `buildEnd`          | Triggered on build completion  | Plugin hooks concurrent, then user hook                        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformHead`     | Transforms HTML head           | Plugin hooks concurrent with results merged in order, then user hook |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformHtml`     | Transforms HTML content        | Sequential, chained, then user hook                            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `transformPageData` | Transforms page data           | Sequential, chained, then user hook                            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `postRender`        | Triggered after page rendering | Sequential, chained, then user hook                            |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Hooks are only wrapped when at least one plugin provides that hook.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### configResolved`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`configResolved` runs once after Vite resolves the final config. Hooks run sequentially in plugin order and errors")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`are wrapped with the plugin name:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  configResolved(viteConfig) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // viteConfig is the resolved Vite config (not VitePress's resolved site config)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Sharing options between plugins`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`definePlugin` automatically attaches the argument passed to the factory function to the plugin object as `options`,")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"so other plugins can read it via `getPluginOptions`. All plugin factories run before `defineConfig` is called, so")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"reading is independent of plugin array order and `enforce`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { definePlugin, getPluginOptions, hasPlugin } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// Producer: the passed options are shared automatically`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export const producer = definePlugin((options?: MyOptions) => ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: 'vitepress-plugin-producer',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  markdown: { config: (md) => { /* ... */ } },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// Consumer: read inside hooks or lifecycle callbacks`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"To share normalized options with defaults, return an explicit `options` field from the plugin object; explicit")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"values take precedence. Plugins not using `definePlugin` can opt in by providing the `options` field manually:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Plugin packages can augment `PluginOptionsRegistry` via declaration merging so callers get automatic type inference")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`without passing a generic argument:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`declare module 'vitepress-tuck' {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  interface PluginOptionsRegistry {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    'vitepress-plugin-producer': MyOptions`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const options = getPluginOptions('vitepress-plugin-producer') // inferred as MyOptions | undefined`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Notes:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Options can only be read inside hooks or after `defineConfig`; plugin factories run before `defineConfig`, so they")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  cannot read other plugins' options during construction;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Sharing is Node-side only. Client code cannot read options directly and should receive the needed data through a`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  virtual module;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Options are shared by reference and should be treated as read-only;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- When `defineConfig` is called multiple times in one process, plugin and user hooks are isolated via async context;")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  nested Vite plugin hooks that cannot be wrapped fall back to the most recent `defineConfig` registry;")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Built-in plugins are not shared; `getPlugins()` returns only user plugins sorted by `enforce`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Client Code Organization`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`When a plugin needs to provide client-side code (e.g., Vue components), the recommended directory structure is:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: file-tree title="my-plugin"`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- my-plugin`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - src`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - client`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - components`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`        - MyComponent.vue`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - index.ts # Export enhanceApp function`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - node`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - myPlugin.ts # Plugin core logic`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      - index.ts # Plugin entry, using definePlugin`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - package.json`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - tsconfig.json`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Configure `exports` in `package.json` to export client code separately:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Recommended: vitepress-plugin-toolkit`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-plugin-toolkit` provides a rich set of utility functions to assist plugin development, including:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createContainerPlugin` — Create markdown-it custom containers")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createContainerSyntaxPlugin` — Create custom syntax containers")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createEmbedRuleBlock` — Create embed syntax blocks")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `resolveAttrs` / `stringifyAttrs` — Attribute parsing and serialization")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createLogger` — Logging utility")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `createLocales` — Internationalization support")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `useSize` — Responsive size calculation")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`See the [Toolkit API documentation](./toolkit) for details.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Complete Example`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Here is a simple step plugin built with `definePlugin`:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Users simply need to:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import steps from 'vitepress-plugin-steps'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [steps()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[8]||=d(`div`,{"data-filepath":`guide/quick-start.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/quick-start.md`},`guide/quick-start.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark has-diff`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Quick Start`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## What is vitepress-tuck?`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` provides simple, flexible, and low-barrier plugin development and integration capabilities`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`for VitePress. It wraps VitePress's `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`defineConfig`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` to provide an additional `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` option, shifting the`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`complexity of plugin integration into the plugins themselves, so users only need to add plugins to the `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` array.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`npm`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` install`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` vitepress`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` vitepress-tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## Using in a VitePress Site`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: steps`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`-`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},` ### Replace the Configuration File`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Replace `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`defineConfig`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` in `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`.vitepress/config.ts`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` with `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`'s `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`defineConfig`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  ```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line diff remove`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`  import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { defineConfig } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`  import { defineConfig } from 'vitepress-tuck' // [!code ++]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`  export default defineConfig({`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    plugins: [`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`      // Add plugins here`)]),s(`
`),d(`span`,{class:`line diff add`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    // Other VitePress config options ...`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`  })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  ```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`-`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},` ### Configure the Client Entry`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Import `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`virtual:enhance-app`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` in `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`.vitepress/theme/index.ts`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"  `virtual:enhance-app`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` is a virtual module. `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` automatically injects plugin client code into it — no manual configuration required.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  The generated `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`enhanceApp`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` is async, so make sure to await or return it inside the theme's `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`enhanceApp`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`-`),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},` ### TypeScript Support`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  If your project uses TypeScript, add the type reference in `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`tsconfig.json`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## Using Plugins`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Using plugins is simple — just import and invoke them in the `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` array:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`      // Plugin options can be passed here`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Refer to each plugin's documentation for its configuration options.`)])])])])],-1),f[9]||=d(`div`,{"data-filepath":`guide/toolkit.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/toolkit.md`},`guide/toolkit.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Toolkit API`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-toolkit"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-plugin-toolkit` is a VitePress plugin development toolkit that provides a rich set of utility functions to assist plugin development.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Installation:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-toolkit`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Node-side API`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Import from `vitepress-plugin-toolkit`:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Create a markdown-it custom container plugin. Used for processing `::: type` syntax, where content is parsed normally by markdown-it.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createContainerPlugin(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  md: MarkdownIt,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  type: string,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  options?: ContainerOptions,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): void`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**ContainerOptions:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface ContainerOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Callback for rendering container opening tag`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  before?: (info: string, tokens: Token[], index: number, options: Options, env: any) => string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Callback for rendering container closing tag`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  after?: (info: string, tokens: Token[], index: number, options: Options, env: any) => string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Usage Example:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Create a custom syntax container plugin. Unlike `createContainerPlugin`, the content is not parsed by markdown-it and must be handled manually.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createContainerSyntaxPlugin(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  md: MarkdownIt,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  type: string,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  render?: RenderRule,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): void`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Raw content inside the container is accessible via `token.content`, and metadata via `token.meta`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Usage Example:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Create an embed rule block for handling `@[type ...](args)` syntax.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createEmbedRuleBlock<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Meta`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` Record`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` any`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  md: MarkdownIt,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  options: EmbedRuleBlockOptions<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Meta`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): void`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**EmbedRuleBlockOptions:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface EmbedRuleBlockOptions<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Meta`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` Record`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` any`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>> {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** Embed type, e.g. 'pdf', 'qrcode' */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  type: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** Token name, defaults to type */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** Name of the rule to insert before, default 'code' */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  beforeName?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** Rule options */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ruleOptions?: RuleOptions`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  /** Parse the `info` and `source` in `@[type info](source)` and convert them into a metadata object. */")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  meta: (info: string, source: string) => Meta`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** Generate content from metadata */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  content?: (meta: Meta, env: MarkdownEnv) => string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /** Render function */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  render?: (tokens: Token[], index: number, env: MarkdownEnv) => string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Usage Example:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { createEmbedRuleBlock } from 'vitepress-plugin-toolkit'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function myPlugin(md) {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  createEmbedRuleBlock(md, {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    type: 'pdf',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    meta: (info, source) => ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      attrs: info,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      src: source,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    content: (meta, env) => {`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Parse an attribute string into an object.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function resolveAttrs<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` Record`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` any`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> = Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` any`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>>(info: string): T`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Example:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Parse a single attribute value from an info string.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function resolveAttr(info: string, key: string): string | undefined`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### stringifyAttrs`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Serialize an attributes object into an HTML attribute string.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function stringifyAttrs<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`T`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` object`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` = `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`object`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  attrs: T,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  withUndefinedOrNull?: boolean,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  forceStringify?: (keyof T)[],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Example:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Create a logger instance.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createLogger(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  prefix: string,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  defaultLevel?: LogLevel,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): Logger`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**LogLevel:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type LogLevel = 'info' | 'warn' | 'error' | 'debug' | 'silent'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Example:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`const logger = createLogger('my-plugin', 'info')`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`logger.info('Plugin loaded')       // [my-plugin] Plugin loaded`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`logger.warn('Potential issue')     // [my-plugin] Potential issue`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`logger.error('An error occurred')  // [my-plugin] An error occurred`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`logger.debug('Debug info', true)   // [my-plugin] Debug info`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### createLocales`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Create multi-language configuration, automatically matching VitePress's language settings.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function createLocales<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`LocaleData`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` extends`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` Record`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},`<string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>>(`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  builtinLocales: BuiltinLocales<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`LocaleData`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  userLocales?: Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` LocaleData`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`): Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` LocaleData`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Example:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Get the current VitePress site configuration.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function getVitepressConfig(): SiteConfig`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### getLocaleWithPath`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Get language information based on a file path.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function getLocaleWithPath(path: string): { lang: string, locale: string }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### resolveRouteLink`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Convert a relative path to a VitePress route link.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function resolveRouteLink(url: string, env: MarkdownEnv): string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### parseRect`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Parse a size string, automatically appending a unit if a number is passed.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function parseRect(str: string, unit?: string): string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Example:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Convert a string to a URL-friendly slug format.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function slugify(str: string): string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### treatAsHtml`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Determine whether a filename should be treated as HTML (non-known-resource extensions are treated as HTML).`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function treatAsHtml(filename: string): boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Client-side API`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Import from `vitepress-plugin-toolkit/client`:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Copy button component.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```vue")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`VPCopyButton`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` :`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`text`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`code`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### VPLoading`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Loading state component.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```vue")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`VPLoading`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`template`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### useSize`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Responsive size calculation composable.`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**SizeOptions:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface SizeOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  width?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  height?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ratio?: number | string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Device Detection Utilities`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Function | Description |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ----------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isIPhone()` | Check if iPhone |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isIPad()` | Check if iPad |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isIOS()` | Check if iOS device |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isMacOS()` | Check if macOS |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isWindows()` | Check if Windows |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isMobile()` | Check if mobile device |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `isSafari()` | Check if Safari browser |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Shared Utilities`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Can be imported from either `vitepress-plugin-toolkit` or `vitepress-plugin-toolkit/client`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { isExternal, isLinkWithProtocol } from 'vitepress-plugin-toolkit'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### isExternal`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Check if a link is an external link.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function isExternal(path: string): boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### isLinkWithProtocol`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Check if a link contains a protocol prefix.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`function isLinkWithProtocol(link: string): boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## CSS Transition Animations`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`vitepress-plugin-toolkit` provides predefined CSS transition animations that can be imported in plugins:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[10]||=d(`div`,{"data-filepath":`guide/wrap-plugin.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`guide/wrap-plugin.md`},`guide/wrap-plugin.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Wrapping Existing Plugins`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`If your VitePress site is already using plugins, or you have a plugin that hasn't been packaged`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`for `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` mode, you can easily wrap it into a compatible form.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## Why Wrap?`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Traditional VitePress plugins often require users to configure multiple locations:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`// Traditional approach — configuration scattered across multiple places`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`By wrapping into a `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` plugin, users only need to add it to the `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` array — all`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`configuration is handled internally by the plugin.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## Wrapping Methods`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`### Wrapping with definePlugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`For any existing plugin logic, use `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`definePlugin`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` to wrap it:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`### Wrapping a Markdown-Only Plugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`If the plugin only involves a markdown-it extension, wrapping is very simple:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`### Wrapping a Vite-Only Plugin`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`If the plugin only needs Vite configuration:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`### Wrapping a Plugin That Requires Client Injection`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`If the plugin needs to inject components or styles on the client side, configure the `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`client`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` option:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { definePlugin } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` definePlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`(() `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`=>`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` ({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  name: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'vitepress-plugin-my-plugin'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  client: {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},"    // Optional client entry; defaults to `${name}/client`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`    // entry: 'my-plugin/client',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    styles: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`      // Inject styles`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`      // Ensure correct bundling during SSR`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      noExternal: [`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`'my-plugin'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}))`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`And export the enhance function in the client entry file:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## Real-World Example`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Here's how to wrap `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-plugin-group-icons`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` into a `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` plugin:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`## Maintaining Compatibility`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Wrapped plugins can still be used independently (without `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`). Simply provide both usage modes in the plugin's README:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`// Method 1: vitepress-tuck mode (recommended)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` { defineConfig } `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`import`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` myPlugin `),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`from`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},` 'my-plugin'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},`export`),d(`span`,{style:{"--shiki-light":`#c62739`,"--shiki-dark":`#F97583`}},` default`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` defineConfig`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`myPlugin`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`()],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`// Method 2: Native VitePress mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[11]||=d(`div`,{"data-filepath":`plugins/abbr.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/abbr.md`},`plugins/abbr.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark has-diff`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Abbr`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-abbr"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Abbreviation plugin that adds an interactive tooltip to abbreviations in Markdown, displaying the full description on hover or focus.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Forked and modified from [`markdown-it-abbr`](https://github.com/markdown-it/markdown-it-abbr).")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-abbr`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Register the component in the theme:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Define an abbreviation using the `*[ABBR]: Full description` syntax. Once defined,")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`every occurrence of the abbreviation throughout the document is automatically recognized`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`and rendered with an interactive tooltip.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The HTML specification is maintained by the W3C.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World Wide Web Consortium`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The HTML specification is maintained by the W3C.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World Wide Web Consortium`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Inline Markdown in Descriptions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The full description of an abbreviation supports inline Markdown syntax, such as bold, italic, links, and code.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The **HTML** specification is maintained by the W3C.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World [Wide Web](https://www.w3.org/) Consortium`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The **HTML** specification is maintained by the W3C.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[HTML]: HyperText Markup Language`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[W3C]: World [Wide Web](https://www.w3.org/) Consortium`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Global Abbreviations`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Instead of defining abbreviations inline in each Markdown file, you can provide a global preset of abbreviations`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`through the plugin options. When both a global definition and an inline definition exist for the same abbreviation,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`the inline definition takes precedence.`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"With this configuration, every occurrence of `HTML` and `W3C` across all pages will be rendered as")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`abbreviations automatically, without needing to define them in each file.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Hover over or focus the abbreviations below to see their full descriptions:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`*[CSS]: Cascading Style Sheets`)])])])])],-1),f[12]||=d(`div`,{"data-filepath":`plugins/annotation.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/annotation.md`},`plugins/annotation.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark has-diff`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Annotation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-annotation"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Annotation plugin that adds interactive annotation markers to Markdown content.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Clicking a marker reveals a popover displaying the annotation content.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Annotation content supports full block-level Markdown syntax.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`A single label can be defined multiple times — all definitions are collected and displayed as separate items in the popover.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-annotation`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Register the component in the theme:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Define an annotation using the `[+label]: annotation content` syntax, then reference it anywhere in your document")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"with `[+label]`. The reference is rendered as a small interactive marker that, on click,")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`reveals a popover displaying the annotation content.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The **four great classical novels** [+novels] of Chinese literature are widely known.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels]: **Romance of the Three Kingdoms** — a historical novel set in the Three Kingdoms period.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The **four great classical novels** [+novels1] of Chinese literature are widely known.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels1]: **Romance of the Three Kingdoms** — a historical novel set in the Three Kingdoms period.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Block-level Markdown in Annotations`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Annotation content supports full block-level Markdown syntax, including headings, paragraphs, lists, code blocks, and more.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The framework is built on [+vue].`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+vue]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ## Vue`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  A progressive framework for building user interfaces.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - Reactive data binding`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - Component-based architecture`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - [Learn more](https://vuejs.org/)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Multi-line Definitions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Annotation definitions can span multiple lines. Continuation lines must be indented by at least two spaces.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Empty lines within the indented block are preserved as part of the annotation content.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`A non-indented content line (such as the next definition or a new paragraph) terminates the multi-line definition.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This concept is explained in [+detail].`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+detail]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  This is the first paragraph of the annotation.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  This is the second paragraph, separated by an empty line`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  but still part of the same annotation.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This line is not indented, so the annotation definition ends here.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Multiple Definitions per Label`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`A single label can be defined multiple times. All definitions are collected and displayed as separate items`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`in the popover, allowing you to provide multiple pieces of related information for the same reference.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`JavaScript has multiple versions [+js].`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+js]: **ES2015 (ES6)** — Introduced classes, modules, arrow functions, and more.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+js]: **ES2020** — Added optional chaining, nullish coalescing, and BigInt.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`JavaScript has multiple versions [+js].`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+js]: **ES2015 (ES6)** — Introduced classes, modules, arrow functions, and more.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+js]: **ES2020** — Added optional chaining, nullish coalescing, and BigInt.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Global Annotations`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Instead of defining annotations inline in each Markdown file, you can provide a global preset of annotations through the plugin options. This is useful for terms that should be annotated consistently across all pages.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import annotation from 'vitepress-plugin-annotation'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    annotation({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      HTML: 'HyperText Markup Language',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      CSS: ['Cascading Style Sheets', 'A style sheet language used for describing the presentation of a document.'],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Each global annotation value can be a string or an array of strings. When an array is provided, each element becomes a separate item in the popover, just like multiple inline definitions for the same label.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Click the annotation markers below to see the full content:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The **four great classical novels** [+novels] of Chinese literature are widely known.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **Romance of the Three Kingdoms**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Set against the backdrop of the Three Kingdoms period, it depicts the political and military struggles among Wei, Shu, and Wu.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **Journey to the West**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Tells the story of the Tang Monk and his three disciples on their journey to obtain Buddhist scriptures, filled with mythology and fantastical adventures.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **Dream of the Red Chamber**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Set against the rise and fall of the four great families — Jia, Shi, Wang, and Xue — it depicts the love tragedy of Jia Baoyu and Lin Daiyu.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **Water Margin**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Depicts the story of 108 outlaws led by Song Jiang who gathered at Mount Liang during the late Northern Song dynasty.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The **four great classical novels** [+novels] of Chinese literature are widely known.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **Romance of the Three Kingdoms**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Set against the backdrop of the Three Kingdoms period, it depicts the political and military struggles among Wei, Shu, and Wu.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **Journey to the West**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Tells the story of the Tang Monk and his three disciples on their journey to obtain Buddhist scriptures, filled with mythology and fantastical adventures.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **Dream of the Red Chamber**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Set against the rise and fall of the four great families — Jia, Shi, Wang, and Xue — it depicts the love tragedy of Jia Baoyu and Lin Daiyu.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[+novels]:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  **Water Margin**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Depicts the story of 108 outlaws led by Song Jiang who gathered at Mount Liang during the late Northern Song dynasty.`)])])])])],-1),f[13]||=d(`div`,{"data-filepath":`plugins/caniuse.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/caniuse.md`},`plugins/caniuse.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Can I Use`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-caniuse"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Embed browser compatibility data from [caniuse.com](https://caniuse.com/), displaying browser support for CSS/JS features on the page.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-caniuse`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use `@[caniuse]()` to embed browser compatibility data:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](feature_name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Baseline Mode`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Use baseline mode to display a feature support overview:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](feature_name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Custom Version Range`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use `{}` to specify a version range:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse{-2,4}](feature_name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline{-3,2}](feature_name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `{past, future}`: past is the number of versions to look back, future is the number to look ahead")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Default is `{5, 2}` — 5 versions back,  2 versions forward")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Getting Feature Names`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Search for the feature you want to display on [caniuse.com](https://caniuse.com/),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"click the `#` on the left side of the card, and you'll get the feature name in the browser's address bar.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: details Not sure which part is the feature name?`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"**Take CSS `grid` as an example**")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Search for `grid` on caniuse.com, then click the `#` on the first card. The address bar will change to `https://caniuse.com/css-grid`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The feature name is `css-grid`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Verify here: <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`https://caniuse.com/?search=grid`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### Display browser support for the `fetch` feature")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](fetch)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse](fetch)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### Display baseline for the `fetch` feature")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](fetch)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[caniuse baseline](fetch)`)])])])])],-1),f[14]||=d(`div`,{"data-filepath":`plugins/code-collapse.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/code-collapse.md`},`plugins/code-collapse.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Code Collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-code-collapse"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Code block folding plugin that automatically collapses code blocks exceeding a specified number of lines, improving page readability.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-code-collapse`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Global Folding`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"When `options` is set to a number, or `true` (defaults to 15 lines), all code blocks exceeding that line count will be automatically folded.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Per-Block Folding`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `:collapsed-lines={N}` syntax in the code block's info string to control individual blocks:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts :collapsed-lines")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// Folds using the default value (15 lines)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts :collapsed-lines=10")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`// Folds starting from line 10`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`/**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` * Collapsed lines configuration`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}}," * - `true`: Fold when exceeding 15 lines")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}}," * - `number`: Fold when exceeding the specified line count")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}}," * - `false`: No global folding, allows per-block control (default)")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}}," * - `'disable'`: Fully disable the plugin")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` * @default 'false'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type options = boolean | number | 'disable'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Example`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Code tree plugin for rendering code structures with a file tree sidebar in Markdown, supporting file switching.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This plugin depends on the [File Tree](./file-tree.md) plugin for the file tree sidebar components.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-code-tree`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Colorful Icons in Native Mode`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"When using `icon: 'colorful'` in native mode, you need to register `fileTreeVitePlugin()` and import the `virtual:file-tree.css` module manually.")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`fileTreeVitePlugin` is exported by both `vitepress-plugin-code-tree` and `vitepress-plugin-file-tree`. If you use both plugins in native mode, register `fileTreeVitePlugin()` and import `virtual:file-tree.css` only once. When using only one of the plugins, import `fileTreeVitePlugin` from that plugin package.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The plugin provides two syntaxes to render a code tree: a container syntax for inline file content,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`and an embed syntax to load files from a directory.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Container Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `::: code-tree` container with fenced code blocks inside.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Each fence must declare a filename via the `[filename]` syntax in its info string.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: code-tree title="Project Structure"`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Container Attributes`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Attribute      | Description                   | Default |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------------- | ----------------------------- | ------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`        | Code tree title               | -       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`       | Code tree container height    | `420px` |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `entry`        | Entry file, opened by default | -       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `show-sidebar` | Show sidebar by default       | `false` |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Active File`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Add `:active` to a fence's info string to mark it as the default active file:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Embed Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use `@[code-tree](dir)` to embed a directory as a code tree. Files in the directory are loaded and rendered automatically.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree](./src)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The `dir` supports the following prefixes:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Prefix | Description                                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------ | ------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@`    | Relative to VitePress `srcDir`                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `/`    | Relative to VitePress project root                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -      | Relative to the current markdown file's directory |`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Embed Attributes`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree title="Source" height="500px" entry="index.ts" show-sidebar=true](./src)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### CodeTreePluginOptions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface CodeTreePluginOptions extends FileTreePluginOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Default code tree container height`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default '420px'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  height?: string | number`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Glob patterns to ignore files`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Applied when loading files from a directory via the embed syntax`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * node_modules and .DS_Store are always ignored`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default []`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ignores?: string[]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * File loaders`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"   * Used to load resource files when embedding a directory with `@[code-tree](dir)`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Custom loaders are merged before the built-in ones, so they take precedence`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default []`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  loaders?: CodeTreeFileLoader[]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`CodeTreePluginOptions` also inherits the following options from `FileTreePluginOptions`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Option | Type | Default | Description |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --- | --- | --- | --- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `icon` | `'default' \\| 'colorful'` | `'default'` | Icon style. `colorful` chooses a distinct icon based on the file or folder name. |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `expandedIcon` | `boolean` | `true` for `default`, `false` for `colorful` | Whether to use a different icon for expanded folders. |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"To use `icon: 'colorful'`, install the optional peer dependency:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install -D @iconify-json/vscode-icons`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### File Loaders`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Loaders are used by the embed syntax to load file content. The plugin ships with built-in loaders for common file types,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`and custom loaders are merged before the built-in ones, so they take precedence.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Built-in loaders cover the following file types:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Dot files (`.git*`, `.env*`, `.*ignore`, `.npmrc`): Rendered as plain text")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `.XXXrc` config files (e.g. `.eslintrc`): Rendered as JSON")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Image files: Rendered as `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`img`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` tags with proper `src` resolution")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Source files supported by Shiki: Rendered as fenced code blocks with syntax highlighting`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The `filter` field accepts a glob pattern string, an array of glob patterns,")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"or a predicate function that receives a `CodeTreeFile` and returns a boolean.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Example`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Container Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::code-tree title="Code Tree" show-sidebar`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::code-tree title="Code Tree" show-sidebar`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Embed Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree title="Code Tree" show-sidebar](@/en)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree title="Code Tree" show-sidebar](@/en)`)])])])])],-1),f[16]||=d(`div`,{"data-filepath":`plugins/codepen.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/codepen.md`},`plugins/codepen.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# CodePen`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-codepen"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Embed [CodePen](https://codepen.io/) projects into VitePress pages.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-codepen`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Basic Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[codepen](user/slash)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### With Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[codepen preview editable title="Example" height="400px" tab="css,result" theme="dark"](leimapapa/RwOZQOW)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Attribute Reference`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Attribute  | Type      | Default    | Description                         |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------- | ---------- | ----------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`    | `string`  | -          | Title                               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `user`     | `string`  | -          | CodePen username (parsed from link) |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `slash`    | `string`  | -          | Pen identifier (parsed from link)   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `tab`      | `string`  | `'result'` | Default tab to display              |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `theme`    | `string`  | -          | Theme                               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `preview`  | `boolean` | `false`    | Preview mode                        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `editable` | `boolean` | `false`    | Editable mode                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`    | `string`  | `'100%'`   | Width                               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`   | `string`  | -          | Height                              |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Example`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[codepen](leimapapa/RwOZQOW)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[codepen](leimapapa/RwOZQOW)`)])])])])],-1),f[17]||=d(`div`,{"data-filepath":`plugins/collapse.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/collapse.md`},`plugins/collapse.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-collapse"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Collapse container plugin for creating collapsible content sections in Markdown, with support for accordion mode,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`card style, and per-item expand control.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-collapse`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `::: collapse` container with a list to create collapsible sections. Each")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`list item becomes a collapse panel: the first line is the title, and the`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`following indented content is the panel body.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Basic`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Title 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Title 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Title 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Title 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Accordion`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Add `accordion` to enable accordion mode — only one item can be expanded at a")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"time; expanding a new item collapses all others. Use `expand` to expand the")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"first item by default when no explicit `:+` flag is set.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse accordion expand`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Question 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Answer 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Question 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Answer 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse accordion expand`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Question 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Answer 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Question 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Answer 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Card Style`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Add `card` to render the container with a bordered, rounded card style. It can")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"be combined with `accordion`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse accordion card`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Question 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Answer 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Question 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Answer 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse accordion card`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Question 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Answer 1`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Question 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Answer 2`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Question 3`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Answer 3`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Per-item Expand Flag`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Prefix a title with `:+` to expand an item, or `:-` to collapse it. In accordion")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"mode, only the first `:+` flag takes effect. Items without a flag follow the")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"container's `expand` attribute.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- :+ Expanded by default`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- :- Collapsed by default`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- No flag, follows container expand attribute`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: collapse`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- :+ Expanded by default`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- :- Collapsed by default`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- No flag, follows container expand attribute`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Content`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Container Attributes`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Attribute   | Type      | Description                                              |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ----------- | --------- | -------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `accordion` | `boolean` | Enable accordion mode (only one item expanded at a time) |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `card`      | `boolean` | Render with card style (bordered and rounded)            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `expand`    | `boolean` | Default expanded state                                   |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Item Flags`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Flag | Description                                                  |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---- | ------------------------------------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `:+` | Expand this item (only the first one wins in accordion mode) |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `:-` | Collapse this item                                           |")])])])])],-1),f[18]||=d(`div`,{"data-filepath":`plugins/field.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/field.md`},`plugins/field.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Field`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-field"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Field container plugin for rendering structured API fields and properties documentation in Markdown,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`with support for JSDoc-style tag annotations and field grouping.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `::: field` container to document fields and properties: the text after `::: field`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`on the opening line is the field name, while the container body uses JSDoc-style tags to`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`describe field metadata. Any non-tag line is treated as the field description.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Basic Field`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field count`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Total number of users.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field count`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Total number of users.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Tag Reference`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Tag             | Value         | Description                                                          |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --------------- | ------------- | -------------------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@name`         | string        | Override the field name (defaults to the name from `info`)           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@type`         | string        | Field type annotation                                                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@typeLink`     | string        | Type reference link, rendered as a clickable link                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@default`      | string        | Default value for the field                                          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@required`     | flag          | Mark the field as required                                           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@deprecated`   | flag / string | Mark the field as deprecated, optionally with a version or date      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@experimental` | flag / string | Mark the field as experimental, optionally with a version or date    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@description`  | string        | Explicit description text; any non-tag line also becomes description |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@enum`         | string        | Candidate values separated by `\\|`, appended across lines            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@since`        | string        | Version the field was introduced in; only the first value is kept    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@unit`         | string        | Unit annotation                                                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@format`       | string        | Format annotation                                                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@constraint`   | string        | Constraint annotation                                                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@optional`     | —             | Deprecated, no longer parsed (fields are optional by default)        |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@name` — Override the Field Name")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The `info` on the opening line is used as the field name by default; `@name` overrides it:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field rawName`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@name userName`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Unique identifier for the user.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field rawName`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@name userName`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Unique identifier for the user.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@type` and `@typeLink` — Type and Type Reference Link")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`@type` declares the field type, and `@typeLink` provides a reference link for it:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field options`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@typeLink /plugins/field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Configuration options.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field options`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` unknown`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@typeLink /plugins/field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Configuration options.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@default` — Default Value")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field createdAt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default Date.now()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Creation timestamp.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field createdAt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default Date.now()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Creation timestamp.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@required` — Required Field")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"A boolean flag; any value after it is ignored (`@required yes` is equivalent to `@required`):")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field id`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Unique identifier.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field id`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Unique identifier.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@deprecated` — Deprecated Field")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Used alone it is a boolean flag; with a value it describes the version or date of deprecation:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field legacy`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@deprecated`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This field is deprecated.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field oldField`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@deprecated v2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Deprecated in v2.0, please use `newField` instead.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field legacy`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@deprecated`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This field is deprecated.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field oldField`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@deprecated v2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Deprecated in v2.0, please use `newField` instead.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@experimental` — Experimental Field")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Similar to `@deprecated`: it is a boolean flag when used alone, and may carry the version or")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`date it was introduced in:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field stream`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@experimental v3.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Experimental capability; the API may change.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field stream`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@experimental v3.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Experimental capability; the API may change.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@description` — Explicit Description")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Declare the description text explicitly; non-tag lines are also treated as description and`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"can be mixed with `@description`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field count`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@description Total number of users. This field represents the count of active users in the system.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field count`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@description Total number of users. This field represents the count of active users in the system.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@enum` — Candidate Values")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Separate candidate values with `|`; surrounding whitespace is trimmed and quotes are preserved:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field status`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default active`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enum active | inactive | pending`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Multiple `@enum` lines are appended to the same set of candidates:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field level`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enum 1 | 2`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enum 3`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@since` — Version Introduced")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Only the first value is kept:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field pageSize`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@since 1.2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Page size.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field pageSize`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@since 1.2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Page size.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"### `@unit`, `@format` and `@constraint` — Unit, Format and Constraint")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field timeout`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 3000`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@unit ms`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@constraint 1..60000`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Timeout in milliseconds.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@format YYYY-MM-DD`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Date string.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field timeout`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 3000`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@unit ms`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@constraint 1..60000`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Timeout in milliseconds.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@format YYYY-MM-DD`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Date string.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Combined Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Tags can be freely combined:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field pageSize`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@typeLink /plugins/field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 20`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@unit items`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@constraint 1..100`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@since 1.2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@experimental v2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Number of records returned per page when paginating.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field pageSize`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@typeLink /plugins/field`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default 20`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@unit items`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@constraint 1..100`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@since 1.2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@experimental v2.0`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Number of records returned per page when paginating.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Field Group`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `::: field-group` container to group related fields together:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::: field-group`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field id`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Unique identifier.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field name`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Display name.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field createdAt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default Date.now()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Creation timestamp.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::: field-group`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field id`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Number`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@required`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Unique identifier.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field name`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type String`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Display name.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: field createdAt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@type Date`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@default Date.now()`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Creation timestamp.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Parsing Rules`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- A tag must occupy its own line and start with `@`; only one tag is parsed per line. Lines that")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  do not start with `@` are treated as description text.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Tag names are case-insensitive: `@Type` is equivalent to `@type`.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Surrounding backticks are removed from tag values: `` @type `String` `` is equivalent to `@type String`.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Tags without a value are ignored (except boolean flags such as `@required` and `@deprecated`).")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- When a scalar tag is repeated the last value wins (e.g. `@name`, `@type`, `@default`); `@enum`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  appends values; `@since` keeps only the first.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Unknown tags (e.g. `@author`) are kept as description text and do not interrupt the current")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  description paragraph.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Blank lines do not interrupt a description paragraph; they are preserved as line breaks in`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  the description.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Fields with the same name on the same page get unique anchors automatically:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"  `field-<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`, `field-<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">-1`, `field-<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">-2`…")])])])])],-1),f[19]||=d(`div`,{"data-filepath":`plugins/file-tree.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/file-tree.md`},`plugins/file-tree.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# File Tree`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-file-tree"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`File tree display plugin for rendering file directory structures in Markdown.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-file-tree`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Colorful Icons in Native Mode`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"When using `icon: 'colorful'` in native mode, you need to register `fileTreeVitePlugin()` and import the `virtual:file-tree.css` module manually.")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"If you use both `vitepress-plugin-file-tree` and `vitepress-plugin-code-tree` in native mode, register `fileTreeVitePlugin()` and import `virtual:file-tree.css` only once. When using only one of the plugins, import `fileTreeVitePlugin` from that plugin package.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Option | Type | Default | Description |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --- | --- | --- | --- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `icon` | `'default' \\| 'colorful'` | `'default'` | Icon style. `colorful` chooses a distinct icon based on the file or folder name. |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `expandedIcon` | `boolean` | `true` for `default`, `false` for `colorful` | Whether to use a different icon for expanded folders. |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"To use `icon: 'colorful'`, install the optional peer dependency:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install -D @iconify-json/vscode-icons`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Container Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `::: file-tree` container to represent file hierarchy via indentation:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: file-tree title="Project Structure"`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Fenced Code Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Alternatively, use a fenced code block with the `tree` or `file-tree` language identifier.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The content follows the output format of the `tree` command-line tool (using Unicode")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`box-drawing characters):`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"This is especially useful when you already have a `tree` command output and want to")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`paste it directly into your Markdown without reformatting.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Node Annotations`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Both syntaxes support the following node annotations:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Syntax               | Description                          |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------------------- | ------------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `**filename**`       | Highlight/focus the file             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `-- filename`        | Mark as removed                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `++ filename`        | Mark as added                        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `filename # comment` | Add a comment                        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `folder/`            | Mark as folder, collapsed by default |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `…`                  | Ellipsis marker                      |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Container example with annotations:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: file-tree title="Changed Files"`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- src/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - -- old-file.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - ++ new-file.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - **main.ts** # Core entry`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - …`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Fenced code example with annotations:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```tree")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`├── src/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   ├── -- old-file.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   ├── ++ new-file.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`│   └── **main.ts** # Core entry`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`└── …`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Example`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: file-tree`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- docs`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - .vitepress`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - ++ config.ts`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - -- page1.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  - index.md`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- theme  # A **theme** directory`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- theme  # A **theme** directory`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)])])])])],-1),f[20]||=d(`div`,{"data-filepath":`plugins/icons.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/icons.md`},`plugins/icons.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Icons`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-icons"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Icons plugin that uses a simple `::name::` syntax to inline icons from [Iconify](https://iconify.design/), [iconfont](https://www.iconfont.cn/), or [FontAwesome](https://fontawesome.com/) in Markdown.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-icons`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> When using Iconify, you also need to install [`@iconify/json`](https://www.npmjs.com/package/@iconify/json) or the specific icon collections you need.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!WARNING]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> Due to the high complexity of plugin configuration, it is only recommended for use in `vitepress-tuck` mode.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use `::` delimiters to insert an icon inline. The full syntax is:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::name =size /color::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `name` — Icon name. The format depends on the provider (see below).")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `=size` — Optional. Icon size. Supports `=widthxheight` (e.g. `=1.2emx1.5em`) or a single `=width` (e.g. `=1.2em`) which applies to both width and height.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `/color` — Optional. Icon color, e.g. `/red` or `/#ff0000`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"You can also prefix the content with a provider name (`iconify`/`iconfont`/`fontawesome`) to override the default provider for a single icon, and append extra attributes for FontAwesome.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Iconify`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Icon names use the `collection:icon` format, e.g. `tdesign:logo-github-filled`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled =36px::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled /#f00::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::tdesign:logo-github-filled =36px /#f00::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::skill-icons:vscode-dark =36px::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Icon names use the plain name (without the `icon-` prefix), e.g. `hot` resolves to `icon-hot`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::hot::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::hot =24px::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::hot =24px /#f00::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::iconfont hot =24px /#f00::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Icon names use the plain name, e.g. `circle-user`. Extra attributes like `border`, `beat`, `rotate-90`, `2xl` are appended after the name and converted to `fa-*` classes.")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The plugin accepts a single provider option, an array of provider options, or no options (defaults to Iconify). When multiple providers are configured, mark one with `default: true` to set the default provider used by the `::name::` syntax.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Common Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Option    | Type                                       | Default     | Description                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --------- | ------------------------------------------ | ----------- | --------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `provider`| `'iconify' \\| 'iconfont' \\| 'fontawesome'` | `'iconify'` | Icon provider                     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `default` | `boolean`                                  | `false`     | Use as the default provider       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `color`   | `string`                                   | `''`        | Default icon color                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `size`    | `string \\| number`                         | `'1.2em'`   | Default icon size                 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Iconify`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Extends [`unplugin-icons`](https://github.com/unplugin/unplugin-icons) options and [`unplugin-icons/resolver`](https://github.com/unplugin/unplugin-icons#resolver) options.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`icons({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  provider: 'iconify',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  default: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  size: '1.2em',`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  // unplugin-icons options`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  scale: 1,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  customCollections: { /* ... */ },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### iconfont`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Option   | Type                               | Default   | Description                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ---------------------------------- | --------- | --------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `prefix` | `string`                           | `'icon-'` | Class name prefix for icons       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `assets` | `IconAssetLink \\| IconAssetLink[]` | -         | iconfont CSS/JS resource URLs     |")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Option   | Type                                                  | Default         | Description                                          |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ----------------------------------------------------- | --------------- | ---------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `prefix` | `LiteralUnion<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`FontAwesomePrefix`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`                     | `'fas'`         | Default icon prefix                                  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `assets` | `Arrayable<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`FontAwesomeAssetBuiltIn`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` \\|`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` IconAssetLink`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` | `'fontawesome'` | Built-in asset name or custom URL                    |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The `assets` option accepts:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `'fontawesome'` — Injects the solid, regular, and base kits from the jsDelivr CDN.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `'fontawesome-with-brands'` — Injects only the brands kit from the jsDelivr CDN.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- A custom `.css` or `.js` URL.")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The `prefix` option supports the following aliases:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Prefix   | Alias   | Resulting Classes                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------- | ------- | --------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fas`    | `s`     | `fa-solid fa-name`                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `far`    | `r`     | `fa-regular fa-name`                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fal`    | `l`     | `fa-light fa-name`                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fat`    | `t`     | `fa-thin fa-name`                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fads`   | `ds`    | `fa-duotone fa-solid fa-name`           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fass`   | `ss`    | `fa-sharp fa-solid fa-name`             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fasr`   | `sr`    | `fa-sharp fa-regular fa-name`           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fasl`   | `sl`    | `fa-sharp fa-light fa-name`             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fast`   | `st`    | `fa-sharp fa-thin fa-name`              |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fasds`  | `sds`   | `fa-sharp-duotone fa-solid fa-name`     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fab`    | `b`     | `fa-brands fa-name`                     |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"You can also use the `prefix:name` format in the icon name to specify a prefix for a single icon, e.g. `fab:github`.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Multiple Providers`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`icons([`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  { provider: 'iconify' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  { provider: 'iconfont', default: true, assets: '//at.alicdn.com/w/font_xxx.css' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  { provider: 'fontawesome', assets: 'fontawesome' },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`])`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"With the configuration above, `::name::` uses iconfont by default, while `::iconify name::` and `::fontawesome name::` explicitly select the other providers.")])])])])],-1),f[21]||=d(`div`,{"data-filepath":`plugins/intro.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/intro.md`},`plugins/intro.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Plugin Overview`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`vitepress-tuck`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` ecosystem provides a rich set of plugins covering Markdown syntax extensions,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`content embedding, code enhancement, and more.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`All plugins support two usage modes:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`1.`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#E1E4E8`,"--shiki-dark-font-weight":`bold`}},` **vitepress-tuck mode (recommended)**`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: One-click integration via the `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},"`plugins`"),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` option`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`2.`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#E1E4E8`,"--shiki-dark-font-weight":`bold`}},` **Native mode**`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: Manual configuration in VitePress`)])])])])],-1),f[22]||=d(`div`,{"data-filepath":`plugins/jsfiddle.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/jsfiddle.md`},`plugins/jsfiddle.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# JSFiddle`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-jsfiddle"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Embed [JSFiddle](https://jsfiddle.net/) projects into VitePress pages.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-jsfiddle`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Basic Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[jsfiddle](user/id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### With Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[jsfiddle title="JS Fiddle" theme="dark" tab="js,css,html,result" height="400px"](pengzhanbo/1xbwz2p9)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Attribute Reference`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Attribute | Type               | Default                | Description                                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| --------- | ------------------ | ---------------------- | ------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`   | `string`           | `'JS Fiddle'`          | Title                                             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `theme`   | `string`           | -                      | Theme (e.g. `dark`)                               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `tab`     | `string`           | `'js,css,html,result'` | Tabs to display (comma-separated, spaces removed) |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`   | `string`           | `'100%'`               | Width                                             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`  | `string`           | -                      | Height                                            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `ratio`   | `number \\| string` | -                      | Aspect ratio                                      |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Example`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[jsfiddle](pengzhanbo/1xbwz2p9)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[jsfiddle](pengzhanbo/1xbwz2p9)`)])])])])],-1),f[23]||=d(`div`,{"data-filepath":`plugins/mark.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/mark.md`},`plugins/mark.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Mark`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-mark"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Mark plugin that adds `==highlight==` syntax support to Markdown,")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`rendering highlighted text with a scroll-triggered animation and multiple color variants.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-mark`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Register the component in the theme and import the styles:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Wrap inline content with `==` to render it as a highlighted `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`mark`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` element. When the element")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`scrolls into the viewport, a fill-from-left highlight animation plays once, giving the marked text`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`a vivid emphasis effect.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==Marked== text`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==Marked== text`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Inline content inside the markers fully supports Markdown syntax (bold, italic, links, code, etc.):`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"==**bold**==, ==*italic*==, ==[link](https://example.com)==, ==`code`==")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"==**bold**==, ==*italic*==, ==[link to](https://example.com)==, ==`code`==")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Color Variants`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Specify different highlight colors by appending an [attrs syntax](https://vitepress.dev/guide/markdown#attribute)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`to the marker. Variant names correspond to VitePress container types and automatically adapt to dark mode.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==Default==`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==note=={.note}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==info=={.info}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==tip=={.tip}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==warning=={.warning}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==caution=={.caution}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==important=={.important}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==Default==`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Variant Reference`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Variant      | Description                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------ | --------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| _(default)_  | Yellow highlight                  |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.note`      | Cyan highlight                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.info`      | Neutral gray highlight            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.tip`       | Green highlight                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.warning`   | Gold/amber highlight              |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.caution`   | Pink highlight (alias: `.danger`) |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `.important` | Lavender/purple highlight         |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Customization`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Customize the highlight appearance by overriding the following CSS variables in your theme styles:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```css")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:root {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  --vp-mark-linear-color: #f0a;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Variable                 | Description                                   | Default                              |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------------------ | --------------------------------------------- | ------------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-text`         | Text color                                    | `currentcolor`                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-bg`           | Background color                              | `transparent`                        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-linear-color` | Highlight fill color                          | `#ff0`                               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-bg-image`     | Background image used for the fill (gradient) | `linear-gradient(to right, ...)`     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-bg-shift`     | Vertical position shift of the background     | `0.55lh`                             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `--vp-mark-animation`    | Animation shorthand                           | `mark-highlight 1.25s 0.5s forwards` |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`You can also extend highlight color variants by customizing CSS class names:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```css")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`mark.custom {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  --vp-mark-linear-color: #f0a;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==Custom variant=={.custom}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Rendered result:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`==Custom variant=={.custom}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`style`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`mark`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},`.custom`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#c13617`,"--shiki-dark":`#FFAB70`}},`  --vp-mark-linear-color`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`}},`#f0a`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`style`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)])])])])],-1),f[24]||=d(`div`,{"data-filepath":`plugins/mermaid.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/mermaid.md`},`plugins/mermaid.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Mermaid`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-mermaid-tuck"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Mermaid diagram plugin, supporting Mermaid chart rendering in Markdown.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-mermaid-tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use code blocks with the `mermaid` language tag:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### MermaidPluginOptions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface MermaidPluginOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Mermaid configuration (excluding startOnLoad and themeVariables)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  options?: Omit<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`MermaidConfig,`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'startOnLoad'`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` |`),d(`span`,{style:{"--shiki-light":`#B31D28`,"--shiki-light-font-style":`italic`,"--shiki-dark":`#FDAEB7`,"--shiki-dark-font-style":`italic`}},` 'themeVariables'`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> & {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    themeVariables?: MermaidThemeVariables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  }`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Locale configuration`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  locales?: Record<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` MermaidLocaleData`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### MermaidThemeVariables`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Supports custom theme variables for various Mermaid diagram types, covering:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Basic variables (background, text color, line color, etc.)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- C4, Class, ER diagram variables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Flowchart variables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Gantt chart variables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Git graph variables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Journey diagram variables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Pie chart variables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Requirement diagram variables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- State diagram variables`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Sequence diagram variables`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### MermaidLocaleData`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface MermaidLocaleData {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  chart?: string       // Default 'Chart'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  source?: string      // Default 'Source'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  fullscreen?: string  // Default 'Fullscreen'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  download?: string    // Default 'Download'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Built-in Languages`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The plugin includes built-in support for the following languages:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Examples`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Automatically converts npm commands to equivalent commands for other package managers (pnpm, yarn, bun, deno).`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-npm-to`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `::: npm-to` container to wrap npm commands. The plugin automatically converts them into multi-tab code groups:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-steps`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`After rendering, it displays as multiple tabs, each showing the corresponding package manager's install command:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **npm**: `npm install vitepress-plugin-steps`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **pnpm**: `pnpm add vitepress-plugin-steps`")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **yarn**: `yarn add vitepress-plugin-steps`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Supported Command Types`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The plugin supports automatic conversion of the following npm commands:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Command                 | Example               | Support                                   |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ----------------------- | --------------------- | ----------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm install` / `npm i` | `npm install react`   | Converts to each manager's add command    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm install` (no args) | `npm install`         | Converts to pure install command          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm uninstall`         | `npm uninstall react` | Converts to each manager's remove command |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm run`               | `npm run build`       | Converts to each manager's run command    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm create`            | `npm create vite`     | Converts to each manager's create command |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm init`              | `npm init -y`         | Converts to each manager's init command   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npx`                   | `npx eslint .`        | Converts to each manager's equivalent     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `npm ci`                | `npm ci`              | Converts to each manager's ci command     |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Custom Tabs`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"You can specify which tabs to display using the `tabs` attribute:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to tabs="npm,pnpm"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-steps`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type NpmToPluginOptions =`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  | NpmToPackageManager[]   // e.g. ['npm', 'pnpm', 'yarn']`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  | {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      tabs?: NpmToPackageManager[]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`type NpmToPackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun' | 'deno'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Displays `npm`, `pnpm`, `yarn` tabs by default")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Supports `bun` and `deno` conversion")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Example`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Provides Obsidian-style Markdown syntax support, including Wiki links, Callout annotations, embedded files, and comment syntax.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-obsidian`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import obsidian from 'vitepress-plugin-obsidian'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    obsidian({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // All optional, default to true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      callout: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      comment: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      embedLink: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      wikiLink: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Wiki Links`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Wiki links are Obsidian's syntax for linking to other notes. Use double brackets `[[ ]]` to create internal links.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[filename]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[filename#heading]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[filename#heading#subheading]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[filename|alias]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[filename#heading|alias]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[https://example.com|external link]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### File Name Search Rules`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`When using Wiki links, file names are matched according to the following search rules:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Matching Priority:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`1. **Full Path** — exact match of the file path`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`2. **Fuzzy Match** — match by filename at the end of the path, preferring the shortest path`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Path Resolution Rules:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **Relative paths** (starting with `.`): resolved relative to the current file's directory")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **Absolute paths** (not starting with `.`): searched across the entire document tree, preferring the shortest match")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- **Directory form** (ending with `/`): matches the `index.md` in that directory")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Example:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Given the following document structure:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"In `docs/guide/markdown/obsidian.md`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Syntax         | Match Result                                                    |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------------- | --------------------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `[[obsidian]]` | matches `docs/guide/markdown/obsidian.md` (via filename search) |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `[[./]]`       | matches `docs/guide/markdown/index.md` (relative path)          |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `[[../]]`      | matches `docs/guide/README.md` (parent directory)               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `[[guide/]]`   | matches `docs/guide/README.md` (directory form)                 |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**External Link:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Input:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[https://example.com|external link]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Output:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[https://example.com|external link]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Internal Anchor Links:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Input:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[npm-to]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- via filename search -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[#Wiki Links]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- current page heading -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[file-tree#Configuration]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- via filename search, link to heading -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Output:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[npm-to]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[#Wiki Links]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[[file-tree#Configuration]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian Official - **Wiki Links**](https://help.obsidian.md/links){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Embedded Content`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Embed syntax allows you to insert content from other files into the current page.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[filename]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[filename#heading]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[filename#heading#subheading]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`File name search rules are the same as [Wiki Links](#file-name-search-rules).`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"::: info Paths starting with `/` or without a `./` prefix load resources from the `public` directory")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Image Embedding`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Syntax:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[image]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[image|width]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[image|widthxheight]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Supported formats: `jpg`, `jpeg`, `png`, `gif`, `avif`, `webp`, `svg`, `bmp`, `ico`, `tiff`, `apng`, `jfif`, `pjpeg`, `pjp`, `xbm`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Example:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[tuck-logo.svg]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[tuck-logo.svg|125]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### PDF Embedding`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!NOTE]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> PDF embedding requires the [vitepress-plugin-pdf](./pdf.md) plugin to work properly.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Syntax:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[document.pdf]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[document.pdf#page=1]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- #page=1 for first page -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[document.pdf#page=1#height=300]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- #page=page #height=height -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Supported formats: `pdf`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Example:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[https://plume.pengzhanbo.cn/files/sample-1.pdf]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[https://plume.pengzhanbo.cn/files/sample-1.pdf]]`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Audio Embedding`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Syntax:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[audio file]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Supported formats: `mp3`, `flac`, `wav`, `ogg`, `opus`, `webm`, `acc`")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Video Embedding`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!NOTE]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> Video embedding requires the [vitepress-plugin-video](./video.md) plugin to work properly.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Syntax:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[video file]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[video file#height=400]]  `),d(`span`,{style:{"--shiki-light":`#62687b`,"--shiki-dark":`#818e99`}},`<!-- Set video height -->`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Supported formats: `mp4`, `webm`, `mov`, etc.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Content Fragment Embedding`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use `#heading` to embed content fragments under specific headings:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Input:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[my-note]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[my-note#heading-one]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`![[my-note#heading-one#subheading]]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian Official - Embed Files](https://help.obsidian.md/embeds){.readmore}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian Official - File Formats](https://help.obsidian.md/file-formats){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Callout`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Callout is a syntax for highlighting important information, similar to VitePress's `::: note` alert syntax.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!note]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> Content`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Optional Title:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!tip] Custom Title`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> Content`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Types`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Callout supports the following types, with aliases automatically mapping to the corresponding main type:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Type        | Aliases                                                             | Description                |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ----------- | ------------------------------------------------------------------- | -------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `note`      | `quote`, `cite`                                                     | Notes, quotes              |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `tip`       | `hint`, `check`, `done`, `success`                                  | Tips, hints                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `info`      | `todo`                                                              | Info, todos                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `warning`   | `question`, `help`, `faq`                                           | Warnings, questions, help  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `caution`   | `attention`, `failure`, `fail`, `missing`, `danger`, `error`, `bug` | Cautions, failures, danger |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `important` | `example`                                                           | Important, examples        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `details`   | `abstract`, `summary`, `tldr`                                       | Details, summaries         |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Basic Usage:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Input:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!NOTE]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> This is a note callout.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Output:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!NOTE]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> This is a note callout.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**With Title:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Input:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!TIP] Useful Tip`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> Using `pnpm` can significantly speed up dependency installation.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Output:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!TIP] Useful Tip`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> Using `pnpm` can significantly speed up dependency installation.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Multiple Types:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Input:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!success]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> Operation completed successfully!`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!warning]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> This is a warning message.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!caution]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> Proceed with caution, this operation is irreversible.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Output:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!success]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> Operation completed successfully!`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!warning]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> This is a warning message.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!caution]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> Proceed with caution, this operation is irreversible.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Details Type:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The `details` type renders as an HTML `<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`details`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">` element, supporting expand/collapse:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Input:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!details]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> Click to expand more content`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> This is hidden content.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Output:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> [!details]`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> Click to expand more content`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> This is hidden content.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian Official - Callouts](https://help.obsidian.md/callouts){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Comments`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Content wrapped with `%%` is treated as a comment and will not be rendered on the page.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Inline Comments:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This is an %%inline comment%% example.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Block Comments:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This is a block comment.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`It can span multiple lines.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Inline Comment:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Input:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This is an %%inline comment%% example.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Output:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This is an %%inline comment%% example.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Block Comment:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Input:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Content before the comment`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This is a block comment.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`It can span multiple lines.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Content after the comment`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Output:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Content before the comment`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`This is a block comment.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`%%`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`It can span multiple lines.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Obsidian Official - Comments](https://help.obsidian.md/syntax#comments){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Notes`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- These plugins provide **compatibility support**, not a full implementation of all Obsidian features`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Some Obsidian-specific features (such as graph view for internal links, backlinks, etc.) are not supported`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- When embedding content, the embedded page also participates in the theme's build process`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- PDF embedding requires the [vitepress-plugin-pdf](./pdf.md) plugin to work properly`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Video embedding requires the [vitepress-plugin-video](./video.md) plugin to work properly`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- Embedded resources starting with `/` or using `./` form will be loaded from the `public` directory")])])])])],-1),f[27]||=d(`div`,{"data-filepath":`plugins/pdf.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/pdf.md`},`plugins/pdf.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# PDF`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-pdf"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`PDF file embedding plugin for displaying a PDF viewer in the page.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-pdf`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Embed a PDF using `@[pdf]()`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf](https://example.com/sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf](./sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Specifying a Page`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf page="3"](https://example.com/sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf p="3"](https://example.com/sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Configuration Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf no-toolbar width="100%" height="600px" zoom="100"](https://example.com/sample.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Attribute Reference`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Attribute    | Type               | Default  | Description  |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------ | ------------------ | -------- | ------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`      | `string`           | `'100%'` | Width        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`     | `string`           | -        | Height       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `ratio`      | `number \\| string` | -        | Aspect ratio |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `zoom`       | `number`           | `50`     | Zoom level   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `no-toolbar` | `boolean`          | `false`  | Hide toolbar |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Example`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf](https://plume.pengzhanbo.cn/files/sample-1.pdf)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[pdf](https://plume.pengzhanbo.cn/files/sample-1.pdf)`)])])])])],-1),f[28]||=d(`div`,{"data-filepath":`plugins/plantuml.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/plantuml.md`},`plugins/plantuml.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# PlantUML`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-plantuml"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`PlantUML diagram plugin, supporting PlantUML chart rendering in Markdown.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-plantuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use code blocks with the `plantuml` language tag:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```plantuml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@startuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Alice -> Bob: Authentication Request`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Bob --> Alice: Authentication Response`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enduml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"````")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Output Format`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"The plugin supports `svg` (default) and `png` output formats. You can specify the format per diagram:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Or set a global default:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`plantuml({ format: 'png' }) // default is 'svg'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### PlantumlPluginOptions`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface PlantumlPluginOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Output format, 'svg' | 'png'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default 'svg'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  format?: PlantumlFormat`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * PlantUML server URL`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default 'https://www.plantuml.com/plantuml'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  serverURL?: string`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Features`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **Dark / Light mode** — Automatically generates both dark and light diagram variants, following the VitePress theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **Chart / Source tabs** — Toggle between the rendered diagram and its PlantUML source code`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **Fullscreen mode** — Click the fullscreen button to view the diagram in an overlay`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **Download** — Download the current diagram as an image file`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **Multi-language** — Built-in support for English, Chinese, Japanese, Korean, Spanish, French, Russian, German, and Portuguese`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **SVG optimization** — SVGs are automatically optimized via SVGO, removing redundant styles and background layers`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- **Build caching** — Rendered diagrams are cached to disk for faster incremental builds`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Built-in Languages`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The plugin includes built-in support for the following languages:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Sequence Diagram`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Use Case Diagram`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```plantuml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@startuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`left to right direction`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`actor "Customer" as customer`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`actor "Cashier" as cashier`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`rectangle "POS System" {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  customer -- (Checkout)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (Checkout) -- cashier`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (Checkout) .> (Print Receipt) : include`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (Checkout) .> (Payment) : include`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (Payment) .> (Cash Payment)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  (Payment) .> (Scan to Pay)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enduml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Class Diagram`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Activity Diagram`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```plantuml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@startuml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`start`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:User Login;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`if (Authenticated?) then (yes)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  :Enter Dashboard;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  if (New Messages?) then (yes)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    :Show Notification;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  else (no)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    :Continue Browsing;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  endif`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`else (no)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  :Show Error;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  :Return to Login;`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`endif`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`stop`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@enduml`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[29]||=d(`div`,{"data-filepath":`plugins/plot.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/plot.md`},`plugins/plot.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Plot`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-plot"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Hidden text plugin that reveals concealed text content on click or hover.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-plot`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import plot from 'vitepress-plugin-plot'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    plot({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      trigger: 'hover',  // 'hover' | 'click', default 'hover'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      effect: 'mask',    // 'mask' | 'blur', default 'mask'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Wrap hidden text with `!!`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The answer is !!plot!!`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use `classname` to set interaction behavior:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`!!plot!!{.click .blur}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Supported `classname` values:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `.click` / `.hover`: Reveal on click / Reveal on hover")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"- `.blur` / `.mask`: Blur effect / Mask effect")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface PlotOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Trigger method`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * - 'hover': Reveal on hover`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * - 'click': Reveal on click`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default 'hover'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  trigger?: 'hover' | 'click'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Hide effect`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * - 'mask': Mask effect (default)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * - 'blur': Blur effect`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default 'mask'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  effect?: 'mask' | 'blur'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Lu Xun once said: "!!I never said that!!"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Lu Xun once said: "!!I never said that!!"`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`There is no royal road to learning, !!but hard work pays off!!{.click .blur}.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`There is no royal road to learning, !!but hard work pays off!!{.click .blur}.`)])])])])],-1),f[30]||=d(`div`,{"data-filepath":`plugins/qrcode.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/qrcode.md`},`plugins/qrcode.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# QRCode`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-qrcode"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`QR code generation plugin, generating QR codes from text or links.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-qrcode`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Embed Block Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](https://www.baidu.com)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](arbitrary text)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](./caniuse.md)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Styled Card Mode`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode card title="Scan to visit"](https://www.baidu.com)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Container Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Suitable for long text:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: qrcode title="Scan to visit"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`https://www.baidu.com`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Attribute Reference`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Attribute  | Type      | Description                            |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------- | -------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `card`     | `boolean` | Display in card mode                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`    | `string`  | Card title                             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `logo`     | `string`  | QR code logo, link format, optional    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `logoSize` | `number`  | Logo size ratio, optional, default 0.2 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`    | `number`  | QR code width, optional                |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](https://www.baidu.com)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](https://www.baidu.com)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Internal links auto-add logo:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](./file-tree.md)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode](./file-tree.md)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Using card mode:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode card title="Scan to visit File Tree Plugin"](./file-tree.md)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[qrcode card title="Scan to visit File Tree Plugin"](./file-tree.md)`)])])])])],-1),f[31]||=d(`div`,{"data-filepath":`plugins/repo-card.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/repo-card.md`},`plugins/repo-card.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Repo Card`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-repo-card"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`A repository information card plugin that displays detailed GitHub/Gitee repository`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`cards in your Markdown. Supports embed syntax for individual cards and container`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`syntax for multi-card grid layouts.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-repo-card`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Embed Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `@[repo]()` syntax to embed individual repository cards. Defaults to GitHub")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"if `register` is omitted.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo](owner/name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](owner/name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo gitee](owner/name)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Display Full Name`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `fullname` parameter to show the `owner/name` full path. For")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`organization-owned repositories, the full name is displayed automatically.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo fullname github](pengzhanbo/vitepress-tuck)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Container Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `::: repo` container to display multiple repository cards in a responsive")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`grid layout.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: repo`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](vuejs/vitepress)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](vuejs/core)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Examples`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Single Repository Card`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**GitHub repository:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](vuejs/vitepress)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo github](vuejs/vitepress)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Gitee repository:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo gitee](openharmony/kernel_liteos_a)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo gitee](openharmony/kernel_liteos_a)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Display full name:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo fullname](pengzhanbo/vitepress-tuck)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[repo fullname](pengzhanbo/vitepress-tuck)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Multi-Card Grid Layout`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Card Information`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Each repository card displays the following:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Field       | Description                          |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ----------- | ------------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| Name        | Repository name or `owner/name` full |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Visibility  | Public / Private badge               |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Archived    | Warning badge if archived            |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Description | Repository description text          |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Language    | Primary language with color dot      |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| Stars       | Formatted count (e.g. `1.2k`)        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| Forks       | Formatted count (e.g. `1.2k`)        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| License     | License name (if available)          |`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Component Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"You can also use the `VPRepoCard` component directly:")]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Prop       | Type                  | Default    | Description                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------------------- | ---------- | --------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `repo`     | `string`              | (required) | Repository in `owner/name` format |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `register` | `'github' \\| 'gitee'` | `'github'` | Repository platform               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fullname` | `boolean`             | -          | Display full name (`owner/name`)  |")])])])])],-1),f[32]||=d(`div`,{"data-filepath":`plugins/stackblitz.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/stackblitz.md`},`plugins/stackblitz.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# StackBlitz`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-stackblitz"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Embed [StackBlitz](https://stackblitz.com/) projects into VitePress pages.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Supports embedding online editors via StackBlitz ID, GitHub repository, or local project files.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Can also display as a button to open in a new tab.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-stackblitz`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`The plugin provides two syntaxes for embedding StackBlitz projects:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`embed syntax for referencing external projects, and container syntax for writing project`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`files directly inline within Markdown.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Embed by StackBlitz ID`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Embed by GitHub Repository`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz github](user/repo)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Embed Local Project`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Place a `stackblitz.config.json` (or `.yaml`, `.yml`) configuration file in your project directory, then use the `local` attribute:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz local](path/to/your/project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`path` supports the following prefixes:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Prefix | Description                                       |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------ | ------------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `@`    | Relative to VitePress `srcDir`                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `/`    | Relative to VitePress project root                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -      | Relative to the current markdown file's directory |`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`See [Local Project Configuration](#local-project-configuration) for more details.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Button Mode`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Display as a button that opens the project in a new tab:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz button](stackblitz-id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`It can also be combined with GitHub:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz github button](user/repo)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Container Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Write project files directly inline within Markdown, ideal for quickly demonstrating simple projects:`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Attribute Reference`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Embed / Open Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Applicable to both embed syntax and button mode:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Attribute          | Type                                 | Default     | Description                                   |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------------------ | ------------------------------------ | ----------- | --------------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `theme`            | `'dark' \\| 'light' \\| 'default'`     | auto        | Color theme, auto follows VitePress dark mode |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `view`             | `'default' \\| 'preview' \\| 'editor'` | `'default'` | Initial UI view                               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`           | `number`                             | `400`       | Embed height (embed mode only)                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width`            | `number`                             | -           | Embed width (embed mode only)                 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},'| `clickToLoad`      | `boolean`                            | `false`     | Show "click to run" dialog                    |')]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `openFile`         | `string \\| string[]`                 | -           | File(s) to open on load                       |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `hideExplorer`     | `boolean`                            | `false`     | Hide the file explorer                        |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `hideDevTools`     | `boolean`                            | `false`     | Hide the dev tools console                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `showSidebar`      | `boolean`                            | `false`     | Show sidebar as open on load                  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `terminalHeight`   | `number` (0-100)                     | -           | Terminal height percentage                    |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `devToolsHeight`   | `number` (0-100)                     | -           | Dev tools height percentage                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `newWindow`        | `boolean`                            | `false`     | Open project in a new tab                     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `forceEmbedLayout` | `boolean`                            | `false`     | Force embed layout (deprecated)               |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `origin`           | `string`                             | -           | StackBlitz EE instance URL                    |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Project Options`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Only applicable to local project embed mode and container syntax:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Attribute      | Type                                                                                                            | Default | Description                                |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| -------------- | --------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------ |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `title`        | `string`                                                                                                        | -       | Project title (required)                   |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `description`  | `string`                                                                                                        | -       | Project description (required)             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `template`     | `'angular-cli' \\| 'create-react-app' \\| 'html' \\| 'javascript' \\| 'typescript' \\| 'polymer' \\| 'vue' \\| 'node'` | -       | Project template (required)                |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `dependencies` | `Record<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` string`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`                                                                                        | -       | npm dependencies                           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `files`        | `Record<"),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`string,`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` string`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},">`                                                                                        | -       | Project files (auto-loaded for local mode) |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`#### Build Settings`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Set via `settings`-prefixed attributes, only applicable to local project embed mode and container syntax:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Attribute              | Type                              | Default  | Description                     |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------------------- | --------------------------------- | -------- | ------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `settingsTrigger`      | `'auto' \\| 'save' \\| 'keystroke'` | `'auto'` | Compilation trigger timing      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `settingsAction`       | `'hmr' \\| 'refresh'`              | `'hmr'`  | How to inject compiled changes  |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `settingsClearConsole` | `boolean`                         | `true`   | Clear console after compilation |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz local title="Demo" description="A demo" template="html" settingsTrigger="save" settingsAction="refresh"](path/to/project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Local Project Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"When using `@[stackblitz local](path)` to embed a local project, the plugin automatically:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"1. Loads all files from the specified directory (excluding `node_modules`)")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"2. Searches for `stackblitz.config.json`, `stackblitz.config.yaml`, `stackblitz.config.yml` in order")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`3. Merges the configuration file options with the loaded files`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Example `stackblitz.config.json`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```json")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`{`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  "$schema": "../../node_modules/vitepress-plugin-stackblitz/schema.json",`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> Including the `$schema` field provides intelligent autocompletion and validation for configuration files in your editor.")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> ```json")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>   "$schema": "https://unpkg.com/vitepress-plugin-stackblitz/schema.json"`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`> }`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"> ```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Example`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### StackBlitz ID Embed`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Button Mode`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz button](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz button](sdk-github-project)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Container Syntax`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Local Project Embed`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[code-tree title="Local Project Directory" entry="stackblitz.config.json"](@/snippets/stack)`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz local](@/snippets/stack)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[stackblitz local](@/snippets/stack)`)])])])])],-1),f[33]||=d(`div`,{"data-filepath":`plugins/steps.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/steps.md`},`plugins/steps.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Steps`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-steps"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Step container plugin for creating step-by-step guided content in Markdown.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-steps`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Also import the styles in the theme:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import 'vitepress-plugin-steps/style.css'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use the `::: steps` container to wrap step content, with each step starting from an unordered/ordered list item:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: steps`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Step One`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Description for step one`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Step Two`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Description for step two`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Step Three`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Description for step three, supports heading syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`**Rendered Result:**`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: steps`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Step One`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Description for step one`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Step Two`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Description for step two`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`- Step Three`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  Description for step three, supports heading syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)])])])])],-1),f[34]||=d(`div`,{"data-filepath":`plugins/video.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`plugins/video.md`},`plugins/video.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Video`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-video"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Multi-platform video embedding plugin, supporting Bilibili, YouTube, AcFun, and ArtPlayer.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-video`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### vitepress-tuck Mode <`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` type`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"tip"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>Recommended</`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`Badge`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`>`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/config.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { defineConfig } from 'vitepress-tuck'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import video from 'vitepress-plugin-video'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default defineConfig({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  plugins: [`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    video({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      // All optional, default to true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      artplayer: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      youtube: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      bilibili: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`      acfun: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    }),`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  ],`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`[Learn more about **vitepress-tuck**](../guide/quick-start.md){.readmore}`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Native Mode`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Syntax`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Bilibili`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Embed Bilibili videos:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[bilibili](bvid)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[bilibili](aid cid)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[bilibili p2 autoplay time=30](bvid)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Option      | Type               | Description                            |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ----------- | ------------------ | -------------------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `p{number}` | -                  | Video part number                      |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `autoplay`  | `boolean`          | Auto play                              |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `time`      | `number \\| string` | Start time, seconds or HH:MM:SS format |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### YouTube`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Embed YouTube videos:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[youtube](video_id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[youtube autoplay loop start=10 end=120](video_id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Option     | Type      | Description           |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------- | --------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `autoplay` | `boolean` | Auto play             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `loop`     | `boolean` | Loop playback         |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `start`    | `number`  | Start time in seconds |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `end`      | `number`  | End time in seconds   |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### AcFun`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Embed AcFun videos:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[acfun](ac_id)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### ArtPlayer`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Use ArtPlayer to embed local or remote videos:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```md")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[artPlayer](/videos/demo.mp4)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`@[artPlayer muted autoplay poster="/cover.jpg" width="800px"](/videos/demo.mp4)`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Option     | Type      | Default  | Description               |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ---------- | --------- | -------- | ------------------------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `autoplay` | `boolean` | `false`  | Auto play                 |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `muted`    | `boolean` | `false`  | Muted                     |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `loop`     | `boolean` | `false`  | Loop playback             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `volume`   | `number`  | `0.75`   | Volume level              |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `poster`   | `string`  | -        | Cover image URL           |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `autoMini` | `boolean` | `false`  | Auto mini mode            |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},'| `width`    | `string`  | `"100%"` | Player width              |')]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height`   | `string`  | -        | Player height             |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},'| `ratio`    | `string`  | -        | Aspect ratio, e.g. "16:9" |')]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Supports `mp4`, `mp3`, `webm`, `ogg`, `mkv`, `mov` formats.")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"If your video is in `mpd` or `dash` format, you'll also need to install `dashjs`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm i dashjs`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"If your video is in `m3u8` or `hls` format, you'll also need to install `hls.js`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm i hls.js`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"If your video is in `ts` or `flv` format, you'll also need to install `mpegts.js`:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm i mpegts.js`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`interface VideoPluginOptions {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Enable ArtPlayer`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  artplayer?: boolean`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Enable YouTube video embedding`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  youtube?: boolean`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Enable Bilibili video embedding`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  bilibili?: boolean`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  /**`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * Enable AcFun video embedding`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   * @default true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`   */`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  acfun?: boolean`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`}`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Examples`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#005CC5`,"--shiki-light-font-weight":`bold`,"--shiki-dark":`#79B8FF`,"--shiki-dark-font-weight":`bold`}},`# Watermark`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`<`),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`NpmBadge`),d(`span`,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`}},` name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`=`),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`"vitepress-plugin-watermark"`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},` />`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Add watermark to your site. Pure client-side implementation, no node-side configuration required.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Installation`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`::: npm-to`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```sh")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`npm install vitepress-plugin-watermark`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:::`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Usage`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"This plugin only provides the client-side `setupWatermark` function,")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"which needs to be called in the theme's `setup` function to configure the watermark:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts [.vitepress/theme/index.ts]")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import type { Theme } from 'vitepress'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import DefaultTheme from 'vitepress/theme'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`import { setupWatermark } from 'vitepress-plugin-watermark'`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`export default {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  extends: DefaultTheme,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  setup() {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    setupWatermark({ /* Configure watermark here */ })`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`} satisfies Theme`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Configuration`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"`setupWatermark` accepts an optional configuration object:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`setupWatermark({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enabled: true,`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  content: 'My Watermark',`)]),s(`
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
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| Option | Type | Default | Description |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`| ------ | ---- | ------- | ----------- |`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `enabled` | `boolean \\| ((pageData: PageData) => boolean)` | `true` | Enable watermark; supports a function for dynamic control |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `content` | `string` | Site title | Watermark text content |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontColor` | `string` | `'#76747f'` | Font color |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `globalAlpha` | `number` | `0.165` (normal) / `0.005` (blind mode) | Opacity |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `mode` | `'default' \\| 'blind'` | `'default'` | Watermark mode: `'blind'` for blind watermark |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `width` | `number` | — | Width of each watermark cell |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `height` | `number` | — | Height of each watermark cell |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `rotate` | `number` | — | Rotation angle in degrees |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontSize` | `string` | — | Font size |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontFamily` | `string` | — | Font family |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontStyle` | `string` | — | Font style |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `fontWeight` | `string` | — | Font weight |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `image` | `string` | — | Image watermark URL |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `layout` | `'default' \\| 'grid'` | — | Layout mode |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `zIndex` | `number` | — | CSS z-index |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `mutationObserve` | `boolean` | — | Enable DOM mutation observer protection |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `monitorProtection` | `boolean` | — | Enable monitoring protection |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `movable` | `boolean` | — | Allow dragging the watermark |")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"| `parent` | `Element \\| string` | — | Mount target element |")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`For more options, see the [watermark-js-plus](https://github.com/zhensherlock/watermark-js-plus) documentation.`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`## Per-Page Watermark`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`Control watermark on individual pages via frontmatter:`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Enable Watermark`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yaml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`watermark: true`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Custom Text`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yaml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`watermark: CONFIDENTIAL`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Full Customization`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yaml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`watermark:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  content: DRAFT`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  fontColor: '#ff0000'`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  globalAlpha: 0.3`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  rotate: 30`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Disable on Specific Pages`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```yaml")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`watermark: false`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`### Dynamic Enable via Function`)]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"Use an `enabled` function to dynamically control watermark based on the page path:")]),s(`
`),d(`span`,{class:`line`}),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```ts")]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`setupWatermark({`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  enabled: (pageData) => {`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    // Only enable on pages under guide/`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    return pageData.relativePath.startsWith('guide/')`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`  },`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`})`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},"```")])])])])],-1),f[36]||=d(`div`,{"data-filepath":`index.md`,class:`vp-code-block-title`},[d(`div`,{class:`vp-code-block-title-bar`},[d(`span`,{class:`vp-code-block-title-text`,"data-title":`index.md`},`index.md`)]),d(`div`,{class:`language-md`,dir:`ltr`},[d(`button`,{title:`Copy code`,"data-copied":`Copied`,class:`copy`}),d(`span`,{class:`lang`},`md`),d(`pre`,{class:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabindex:`0`,dir:`ltr`},[d(`code`,null,[d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`layout`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`home`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`title`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`VitePress Tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`hero`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`  name`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`VitePress Tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`  text`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`Enhance vitepress configuration, provide plugins capability.`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`  actions`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - `),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`text`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`Get Started`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`      link`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`/guide/quick-start`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`    - `),d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`text`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`Github`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`      link`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`https://github.com/pengzhanbo/vitepress-tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`      theme`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`alt`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`  image`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`:`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`    src`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`/tuck-logo.svg`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#11782a`,"--shiki-dark":`#85E89D`}},`    alt`),d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`: `),d(`span`,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`}},`VitePress Tuck`)]),s(`
`),d(`span`,{class:`line`},[d(`span`,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`}},`---`)])])])])],-1)]),_:1})])}]]);export{f as __pageData,h as default};