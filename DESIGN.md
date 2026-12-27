# PEP Words — Design System & Editorial Craft (DESIGN.md)

> **Design Identity**: *Warm Editorial Paper* — an unhurried, paper-like bilingual dictionary and illustrated phrase monograph.  
> **North Star**: Breathing room over box-in-box clutter; bookish typography over SaaS dashboards; calm clarity over cram-school hard selling.

Related architecture docs: [`IA.md`](./IA.md) · [`USER_JOURNEY.md`](./USER_JOURNEY.md) · [`AGENTS.md`](./AGENTS.md)

---

## 1. Core Spatial Principle: Restrained Cards & Hairline Breathing Room（克制用卡与发丝线呼吸感）

We do **not** reject cards or soft drop shadows—well-crafted cards with warm layered shadows are great design when used selectively. What we reject is SaaS "carditis" (trapping every section in heavy box-inside-box clutter):

1. **The Warm Paper Canvas IS the primary surface** (`#f4efe6`).
   - Page Heroes (`HomePage`, `PhrasesHubPage`, `VocabularyLearner`) sit **directly on the paper canvas** with generous vertical air (`pt-6..14`, `pb-12..16`) and a single `1px` hairline rule (`var(--rule)`) below. No giant rounded Hero wrapper card.
   - Resume strips and metadata live inline along hairline dividers—never nested inside secondary boxes.
2. **Navigation & Indexes use Magazine Table-of-Contents Rules**.
   - The 4 PEP Graded Wordlists, Full Wordlist Reference, Custom Studio entry, and dictionary word list rows are laid out as **open grids and lists separated by `1px` hairline rules (`rgba(31, 27, 22, 0.11)`)**, tabular index numbers (`01–04`), and restrained hover ink shifts.
3. **Micro-Elevated Paper Cards + Soft Warm Shadows for Focal Points & Physical Exhibits**.
   - Elevated warm-white paper surfaces (`#fdfbf7` / `#fbf8f2`) paired with **soft, multi-layered warm shadows** (`rgba(92, 74, 54, 0.14–0.22)`) and subtle hover lift (`-1.5px`) are intentionally used where the eye and hand should land first:
     - **Primary interactive focal points**: the Home Hero direct inline search input and its soft-elevated paper results panel (plus the calm secondary-page search overlay).
     - **Physical exhibits**: illustrated phrase cards & gallery previews (`look`, `take`, `get`) and interactive flip flashcards (`VocabularyLearner` card mode).
   - Keep the ratio crisp: 1–2 elevated focal cards per viewport surrounded by open hairline breathing room, never a wall of identical shadowed boxes.

---

## 2. Bilingual Typography Architecture（中英文字体与音标系统）

### 2.1 Font Pairing & Roles

| Role | CSS Variable | Primary Stack | Weights | Why This Pairing |
|---|---|---|---|---|
| **Display & Headwords** | `--font-display` | `"Newsreader", "Noto Serif SC", Georgia, "Songti SC", serif` | 400–600 (Latin optical `opsz 6..72`, italic 400) / 500–700 (CJK) | `Newsreader` is an optical-size editorial serif with warm bookish poise; `Noto Serif SC` matches its stroke contrast and warm weight without looking brittle. Used for `h1–h3`, English dictionary headwords, and italic index numerals. |
| **UI & Reading Body** | `--font-sans` | `"Inter", "Noto Sans SC", -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif` | 400, 500, 600 | Clean humanist-neutral sans with balanced Chinese center-of-gravity (中宫) and crisp punctuation. Eliminates the jagged, cramped Songti body text that previously hurt legibility at 13–16px. |
| **IPA Phonetics** | `--font-ipa` | `"Noto Sans", "Inter", "Lucida Sans Unicode", sans-serif` | 400, 500 | Verified `latin-ext` `U+0100–02BA` + `U+02BD–02FF` coverage includes 100% of English IPA symbols (`ə ʊ ɪ ʌ æ ɔ ɜ ŋ θ ð ʃ ʒ ˈ ˌ ː`). Never use `font-mono` for IPA. |
| **Code / Snippets** | `--font-mono` | `ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace` | 400, 500 | Strictly for technical snippets only—never scatter keycaps across student-facing UI. |

### 2.2 Mainland China + Global Delivery Strategy

- **CDN**: Served via `https://fonts.loli.net/css2` (backed by `gstatic.loli.net` WOFF2 edge nodes) with `<link rel="preconnect">` in `index.html`.
- **Why not raw `fonts.googleapis.com`?** Blocked or severely throttled in mainland China, causing silent fallback to harsh system SimSun/Songti. `fonts.loli.net` delivers the exact Google Fonts CSS2 `unicode-range` split WOFF2 subsets reliably in both China and overseas networks with `font-display: swap`.
- **Rendering hygiene**: `-webkit-font-smoothing: antialiased`, `text-rendering: optimizeLegibility`, `font-feature-settings: "cv02", "cv03", "cv04", "cv11"`, `font-variant-numeric: tabular-nums` for counts/indices. Zero `text-shadow` faux-bold hacks.

### 2.3 Type Scale & Breathing Rhythm

| Level | Size (Mobile → Desktop) | Line-Height | Tracking | Spacing Rhythm |
|---|---|---|---|---|
| **Hero H1** | `32px → 48px` (`2rem → 3rem`) | `1.24 → 1.18` | `-0.02em` | `mt-5` after eyebrow, `mb-5` before lead |
| **Section H2** | `24px → 32px` (`1.5rem → 2rem`) | `1.28` | `-0.015em` | `mt-2` after eyebrow |
| **Card / Index H3** | `18px → 20px` | `1.35` | `-0.01em` | `mt-3.5` after index number |
| **Body / Definitions** | `15px → 17px` | `1.78 – 1.85` | `0.005em` | Paragraph gap `18–20px` |
| **Secondary / Meta** | `13px → 14px` | `1.70 – 1.78` | `0` | Generous breathing space around hairlines |
| **Eyebrow Label** | `11px` | `1.4` | `0.22em` (uppercase) | Slate accent `var(--accent-slate)` |

---

## 3. Color & Surface Tokens

```css
--paper-canvas:  #f4efe6; /* Luminous warm rag paper — primary page ground */
--paper-surface: #fbf8f2; /* Elevated exhibit surface — phrase frames, flashcards, inputs */
--paper-subtle:  #ebe4d7; /* Quiet tag / subtle hover fill */

--ink-primary:   #1f1b16; /* Deep warm charcoal ink (AAA contrast on canvas) */
--ink-secondary: #5c5349; /* Calm reading body & descriptions */
--ink-muted:     #84796d; /* Captions, counts, IPA phonetics, timestamps */

--accent-copper: #9a5a2e; /* Warm terracotta/copper — hover focus, index numerals, progress */
--accent-slate:  #4a6275; /* Cool mineral slate — eyebrows, secondary links, icons */

--rule:          rgba(31, 27, 22, 0.11); /* Standard 1px editorial hairline divider */
--rule-strong:   rgba(31, 27, 22, 0.20); /* Interactive input & active border */
```

---

## 4. Layout Grid, Margins & Responsive Ergonomics

- **Container**: Centered `max-width: 1120px` (`1.25rem` horizontal padding on mobile `390px`, `2rem` on tablet, `2.25rem` on desktop `1440px`).
- **Vertical Section Rhythm**: `64px` (`space-y-16`) on mobile, `96px` (`sm:space-y-24`) on desktop. No two sections ever collide.
- **Sticky Editorial Header**: `64px` height (`h-16`), `bg-[#f4efe6]/90 backdrop-blur-md`, bottom `1px` hairline rule. Desktop active nav uses a crisp `1.5px` ink bottom underline instead of heavy dark pills.
- **Mobile (`390px`)**: Clean top bar (Brand + Search + Locale) paired with a fixed 5-Tab bottom navigation bar (`首页 · 词库 · 短语 · 原文 · 工坊`), with `pb-20` bottom clearance so content never hides under the tab bar.

---

## 5. Ultra-Light Icon System（极轻线性图标）

- **Single Source of Truth**: `src/components/Icons.tsx` — 100% pure inline React SVGs with **zero third-party icon dependencies**.
- **Audit Cleanup**: Removed 4 unnecessary icon build/bundle dependencies from `package.json` and `vite.config.ts`:
  - `@iconify-json/heroicons`
  - `unplugin-icons`
  - `@svgr/core`
  - `@svgr/plugin-jsx`
- **Iconoir-Grade Visual Specification**:
  - Canvas: exact `viewBox="0 0 24 24"`
  - Stroke: uniform `strokeWidth={1.35}`, `strokeLinecap="round"`, `strokeLinejoin="round"`, `fill="none"`
  - Geometry: minimal primitives (1–3 paths per icon); `PlayIcon` uses a hollow linear triangle rather than a heavy filled block; only `HeartFilledIcon` uses solid fill for active favorite state.
- **Logo Exception**: The canonical PEP Words mark lives exclusively at `public/pep-words-logo.svg` and is rendered via `<LogoIcon />` (`<img>`), never inlined.

---

## 6. Editorial Copy Voice（克制文案规范）

- **No feature-bargain strips** (never lead the Hero with "免登录 · 无广告").
- **No cram-school promises** (no "学得快、记得住、吃透、秒生成、一键").
- **No leaked internal/dev jargon** (no "纯代码", "SEO 静态词典索引", "Markdown 原文", "K12 × 日常高频重叠" in user-facing UI).
- **Plain nouns + honest verbs**: state what is on the shelf and what you can do with it, then get out of the way.

---

## 7. Visual Illustration Families (Phrase Packs)

Phrase packs are physical exhibits with distinct, non-diluted art directions:
- **`look` & `take`**: Mochi / Xiaxue-inspired illustrated object-creature & motion SVG cards (`src/lib/mochi-engine.ts`). Every card has an independent silhouette—never reuse a generic egg body.
- **`get`**: Blind-box humanoid art-toy figurine SVG cards (`src/lib/sumi-toy-engine.ts`). Matte soft-vinyl shading, translucent resin props, and diorama bases.

---

## 8. Zero-Pressure Direct Search for Students & Teachers（面向师生的零压直搜原则）

PEP Words serves ordinary primary and middle school students and English teachers across China—not power-user developers. Search must feel as natural and unintimidating as opening a paper dictionary:

1. **Inline Direct Search First on Home（首页原位直搜优先）**:
   - The Home Hero search bar is a **real `<input>`** where anyone can type immediately. Results unfold gently in a warm-white paper panel directly beneath the input—**never** hijacking the screen with a dark-curtain modal on click.
   - Inside the idle input: left quiet search icon + a plain rotating placeholder drawn from the real word pool + **empty right side** (only a clean clear `×` button appears after typing).
   - **No hint line under the search box.** Do not put `试试：library · get over · 起床` or any other reminder beneath the input. Leave clean breathing room.
   - **Rotating placeholder from the real lexicon（真实词库抽签式轮换）**: every 2.8–3.2s, gently swap the placeholder between a real English word or phrase (`library`, `get over`, `morning`, `look after`) and a real Chinese meaning (`图书馆`, `起床`, `太阳`, `照顾`). Show the word itself—no `试试搜…` / `比如…` prefix. Pause immediately when the input is focused or already has text. If `prefers-reduced-motion` is on, stay on one plain static word (`library`). The swap may fade in very slightly; never flash.
2. **Hide Geek Shortcuts & Engine Telemetry（隐藏极客快捷键与耗时噪音）**:
   - Never display `⌘K`, `Tab 切换`, `↑↓ 选择 ↵ 直达 → 就地朗读 Esc 关闭`, `4,480+ 词`, or `0.8 ms` latency readouts in user-facing UI.
   - Keyboard shortcuts (`⌘K`, `/`, `↑↓`, `Enter`, `Esc`, `Shift+Space`) still work silently in the background for keyboard users without intimidating everyone else.
3. **Smart Engine Silently Underneath, Calm Surface Above（后台智能，前台克制）**:
   - Keep full <1 ms fuzzy typo tolerance (`libary` → `library`), inflection lemmatization (`went` → `go`), multi-word AND queries, and unit queries (`三上 U2`) 100% active underneath.
   - Surface only quiet, plain-language hints (`原形`, `相近拼写`) rather than technical arrow badges or jargon.
4. **Accessible, High-Contrast, Touch-Friendly Rows（无障碍与多端友好）**:
   - Input uses `16px` font size to prevent mobile Safari auto-zoom; every result row pairs a generous clickable reading area (18–19px serif headword, IPA phonetics, 2-line Chinese meaning, concise grade source) with a dedicated sibling **≥44×44px** pronunciation button and standard `combobox` / `listbox` / `option` ARIA semantics.
5. **One search entry on Home（首页隐藏顶栏搜词，王不见王）**:
   - On `/`, the header must **not** show the top-right `搜词` button on desktop or mobile. The hero already has the large search field; two search entries on the same screen compete.
   - Show the header `搜词` button only on secondary pages that have no hero search (`/vocab/*`, `/phrases/*`, `/reading/*`, `/studio`, and other non-home routes).
6. **Plain home subtitle（首页副标题不说废话）**:
   - Keep one plain sentence, e.g. `收录人教版小学与初中 4,200 余词，可查词、听读、印成纸卡。` Do not list `look、take、get` or add `直接搜词，或从下方开始。`

## 纯中文界面、移动端呼吸感与性能基线（2026-12-27 更新）

- **纯简体中文界面（不设中英 UI 切换）**：产品面向中国学生与老师学英语，全站界面 100% 统一为简体中文，顶栏不再放置 `EN / 中` 切换按钮；保留英文词条、短语、国际音标 IPA 与双语例句本身。
- **移动端（390×844）呼吸感与行距段距**：
  - 全局容器手机端左右边距 `24px`（`1.5rem`），正文行高 `1.85`、字距 `0.015em`，移动端主标题 H1 采用 `25.6px`（`1.6rem`）配 `1.48` 舒展行高与 `text-balance`；
  - 首页各区块纵向段距保持 `64px`（`space-y-16`），短语卡间距 `28px`，卡内文字区留白 `24px`；
  - 词库页与短语页顶部工具条/字母栏在手机端收口为无滚动条横向单行轻扫，将「开始测试」「收藏」置前，确保首屏即可直接看到词条与插画卡；全局底部预留 `pb-28` 安全区防止底栏遮挡。
- **首屏与切页性能**：
  - 非首屏路由（词库、短语、原文、工坊、搜词弹窗、LegacyBlue）全部 `React.lazy` 按需拆包，三大插画引擎（`mochi-look-cards` / `mochi-take-cards` / `sumi-get-cards`）按动词包动态 `import()`，`audio-manifest.json` 与 `unit-sentences.json` 改为使用或进入对应教材时按需加载；
  - 首页首屏 0 个词库大 JSON 预拉（词库索引仅在用户悬停/聚焦/输入搜索框时按需预热），Web 字体采用 `media="print" onload="this.media='all'"` 非阻塞加载，导航项悬停/触摸时静默预取目标路由 chunk。

## 全站四条硬标准（2026-12-27 一劳永逸收口）

1. **零重复（王不见王）**
   - 任何页面严格只有一个语义 `<h1>`：原文页 `MarkdownDocument` 自动剥离文档首行重复 `#` 标题并将正文余下 `#` 降级为 `<h2>`。
   - 顶栏已有 `PEP Words`（桌面与手机均不挂副标题），正文一律不设品牌眉标与多余小眉标（删掉首页「插画短语册 / 人教版教材 / 教材原文 / 闪卡工坊」等重复层）。
   - 相邻区块禁止双分割线（词库页 A–Z 栏已有 `border-b`，下方词表不再叠 `border-t`）。
   - 首页不重复导航入口，footer 只留 `Website — lizliz.xyz`（`rel="noopener"`，不加 `nofollow`）。

2. **Show, Don't Tell（零说明书废话）**
   - 首页副标题只陈述客观范围（`人教版小学 3–6 年级与初中 7–9 年级，共 4,200 余词与 36 组插画短语。`），绝不复述 H1。
   - 词库页删除开发术语「当前可见」与重复的「已收藏 0」统计，仅在 header 下展示一行朴素词数摘要；「导出收藏」仅在有收藏时出现，不在空态占坑。
   - 删掉全站死掉的 `isZh ? ... : ...` 双语分支与冗余页脚隐私声明。

3. **全站一套统一控件语法（`src/lib/ui-classes.ts` 单一真源）**
   - **顶层分段切换器**（词库 4 套教材 / 短语 `look·take·get` / 原文小学·初中）：统一 `rounded-full` 胶囊 + `#312a22` 深墨选中态；词库 4 册在 390px 手机端隐藏次要词数标签，单屏完整可见无需横滑。
   - **36px 操作胶囊与视图切换器**：词库（`列表 / 卡片`）、短语（`动画网格 / 翻卡复习`）、工坊统一使用 `primaryPillClass` / `secondaryPillClass` / `viewSwitchWrapClass`。
   - **32px 轻线条图标/朗读按钮**（`quietIconButtonClass`）：全站词库列表、词库翻卡、短语卡、收藏夹统一 32×32px 透明圆框 + 15px 图标 + `before:-inset-1.5`（44px 触控区）。
   - **零神秘图标**：短语页首屏工具栏移除无文字小扳手，改为页尾低调清晰文字入口「管理本组词卡」；桌面顶栏移除小扳手反馈按钮，改为安静文字「反馈」。

4. **真实语义 `<a href>` 内链（`src/components/AppLink.tsx`）**
   - 顶栏品牌、桌面主导航、手机底栏、词库/短语/原文分段切换器、首页全部 10 张入口卡与短语总览全部预览卡，均渲染为真实 `<a href="/...">`，左键走 SPA 瞬切，中键/右键/爬虫原生识别，无需人工 footer 链接墙。
   - 772 个静态 SEO 页（`public/seo/`）继续保留克制的分组内链与 `Website — lizliz.xyz` 友链。
