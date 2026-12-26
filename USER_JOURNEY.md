# PEP Words — User Journeys (USER_JOURNEY.md)

> Related docs: [`DESIGN.md`](./DESIGN.md) · [`IA.md`](./IA.md) · [`AGENTS.md`](./AGENTS.md)

> Single Source of Truth for the core learning, lookup, and printing user journeys across students, parents, and teachers.

## 1. Core Design Principle

PEP Words is a **zero-login, ad-free, local-first** study tool. Every journey must reach value in **1–2 clicks** with zero onboarding walls, zero account prompts, and instant audio/print feedback.

## 2. Primary User Journeys

### Journey A: Instant Lookup & Pronunciation (Parent / Student doing homework)
1. Land on **Home (`/`)** or press **`⌘K`** from any page.
2. Type an English word, Chinese meaning, or phrasal verb (e.g. `get over`, `library`, `起床`).
3. **GlobalSearchModal** immediately ranks matches across all 36+ visual phrase cards and 4,200+ PEP textbook words.
4. Tap the **Speaker icon** to hear native pronunciation right inside the modal, OR click the result to jump directly into:
   - `/phrases/:pack?focus=:cardId` (for phrasal verbs), or
   - `/vocab/:track?q=:word` (for textbook words, pre-filtered to that exact entry).

### Journey B: Visual Phrasal Verb Mastery (K12 × Everyday Overlap)
1. Enter **短语课 (`/phrases`)** from Home showcase or Topbar/Bottom TabBar.
2. Compare packs at a glance (`look`, `take`, `get`) with live SVG previews and K12 coverage tags (`小学课标` / `初中课标` / `日常拓展`).
3. Open a pack (e.g. `/phrases/get`) → study the 12 bespoke animated blind-box art-toy cards in **动画网格** mode, tapping any card to focus and play audio.
4. Switch to **翻卡复习** (Flip Cards) for active recall (Space/tap to reveal IPA, Chinese meaning, and mnemonic tip).
5. Tap **分享链接** to copy a zero-login URL for classmates/kids, or **打印双面卡** to generate an A4 duplex print sheet.

### Journey C: Synchronized Textbook Study & Self-Testing (K12 Student)
1. Enter **词库 (`/vocab/pep-3-1`)** and use the segmented track switcher (`新版三上` · `新版三下` · `小学全册` · `初中全册`).
2. Filter by unit (`Unit 1–6`) or letter (`A–Z`), tap words for audio & example sentences, and heart difficult words into the local **生词本** (`pep_vocab_favorites_v2:<track>`).
3. Switch seamlessly between **列表** → **闪卡** → **生词本** → **测验** (multiple-choice quiz) without losing filters.
4. Return later to **Home (`/`)**: the **继续上次学习** strip restores the exact track and shows accumulated saved words.

### Journey D: Custom Dictation Deck & A4 Duplex Printing (Parent / Teacher)
1. Open **闪卡工坊 (`/studio`)**.
2. Paste a Quizlet set, teacher dictation list, or tab/comma-separated pairs.
3. Preview generated audio flashcards, test via flip/quiz mode, share via compressed URL (`/studio?deck=...`), or print A4 duplex cards directly from the browser.

### Journey E: Organic Search Landing (SEO Visitor)
1. Visitor lands from Google/Bing on any of the **535 static SEO pages** under `/seo/primary-school/word/...` or `/seo/middle-school/word/...`.
2. Reads the word, IPA, POS, and meaning immediately (zero JS required).
3. Clicks **"打开 PEP Words 练习"** (`/#/primary-school` or `/#/middle-school`) → automatically routed into `/vocab/primary-school` or `/vocab/middle-school` via `resolveLocation` with zero broken links.
