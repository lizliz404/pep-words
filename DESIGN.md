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

## 认知减负与首页 Footer（2026-12-27 终极收口）

- **不重复品牌眉标**：顶栏已有 `PEP Words`，首页与所有子页面正文不再出现 `PEP WORDS` / `PEP Words · 词表与短语册` 小眉标；词库页去掉 `PEP 初中` / `PEP 小学` 徽标与「浏览、筛选并练习……」式说明书句；原文页去掉重复徽标与「直接浏览整理后的 Markdown 原文。」；工坊页去掉「免登录 · 粘贴即用 · 链接分享 · 双面打印」眉标。
- **首页**：删除「从这里开始 / 上次读到」+「已收藏 X 词」整条；hero 搜索框之后直接以分隔线与 64px 段距过渡到「常用动词短语」。
- **短语小课堂**：动词切换器只显示纯英文 `look` / `take` / `get`（首页短语卡与短语总览标题同步）；切换器下只保留一句 `关于「到达与状态转换」 · 12 张`，删除操作说明句；删除「分享链接」按钮（地址栏即链接）。
- **统一工具条**：视图切换、打印、管理统一为 36px 高、全圆角、同一发丝边框 `#d6cbbb` 与同一纸面白 `#fbf7f0`、13px 字；当前视图用深墨填充区分，管理收为 36px 图标按钮（`aria-label`/`title` 保留），390px 下保持单行。
- **短语卡朗读按钮**：视觉 32×32px、15px 细线喇叭、透明底 + 淡边，`before:-inset-1.5` 扩展到 44px 触控区。
- **顶栏搜索**：非首页只显示纯搜索图标，40×40px 点击区，`aria-label="搜索词条"`、`title="搜索词条"`；首页仍隐藏。
- **首页 Footer（参考 brainrush.run 底部小集合）**：brainrush.run 底部是一句自述 + `Website — lizliz.xyz` / `X — @lizliz404` 的紧凑清单。本站只取这种「标签 — 链接」的克制写法：四组站内真实 `<a href>` 链接（词表 / 短语 / 原文 / 索引），下一行 `Website — lizliz.xyz`，`rel="noopener"`，不加 `nofollow`。手机与桌面都显示，位于底部导航之上。
