import {
  ArrowRightIcon,
  ClockIcon,
  FileTextIcon,
  LayersIcon,
  SearchIcon,
} from "@/components/Icons";
import MochiCardArt from "@/components/MochiCardArt";
import { resolveAllPacks } from "@/data/phrase-packs/registry";
import { getLearningSummaryStats, loadRecentLearning } from "@/lib/learning-progress";
import { loadPhraseOverlay } from "@/lib/phrase-packs/overlay-store";
import { prewarmSearchIndex } from "@/lib/search-store";
import type { DatasetKey, Locale } from "@/types";
import { useEffect, useMemo, useState } from "react";

interface HomePageProps {
  locale: Locale;
  onNavigate: (path: string) => void;
  onOpenSearch: (initialQuery?: string) => void;
}

const VOCAB_TRACKS: Array<{
  num: string;
  key: DatasetKey;
  titleZh: string;
  titleEn: string;
  badgeZh: string;
  badgeEn: string;
  count: string;
  descZh: string;
  descEn: string;
}> = [
  {
    num: "01",
    key: "pep-3-1",
    titleZh: "新版三上（2024）",
    titleEn: "PEP Grade 3A (2024)",
    badgeZh: "按单元编排",
    badgeEn: "By Unit",
    count: "Unit 1–6",
    descZh: "2024 新教材，按单元编排，附单元例句与朗读",
    descEn: "2024 edition by unit, with audio and sentences",
  },
  {
    num: "02",
    key: "pep-3-2",
    titleZh: "新版三下（2025）",
    titleEn: "PEP Grade 3B (2025)",
    badgeZh: "按单元编排",
    badgeEn: "By Unit",
    count: "Unit 1–6",
    descZh: "2025 新教材，按单元编排，附单元例句与朗读",
    descEn: "2025 edition by unit, with audio and sentences",
  },
  {
    num: "03",
    key: "primary-school",
    titleZh: "小学全册词库",
    titleEn: "Primary School (3–6)",
    badgeZh: "3–6 年级",
    badgeEn: "Grades 3–6",
    count: "1,331 词",
    descZh: "小学 3–6 年级完整词表，按字母检索与收藏",
    descEn: "Complete Grades 3–6 wordlist with A–Z index",
  },
  {
    num: "04",
    key: "middle-school",
    titleZh: "初中全册词库",
    titleEn: "Middle School (7–9)",
    badgeZh: "7–9 年级",
    badgeEn: "Grades 7–9",
    count: "2,895 词",
    descZh: "初中 7–9 年级课标词表，含音标、释义与自测",
    descEn: "Grades 7–9 curriculum wordlist with IPA and quiz",
  },
];

const PACK_SHOWCASE_META: Record<
  string,
  { styleZh: string; styleEn: string; previewCardId: string; k12Zh: string; k12En: string }
> = {
  look: {
    styleZh: "器物拟态插画 · 关于「看」",
    styleEn: "Object-creature sketches · look",
    previewCardId: "look-at",
    k12Zh: "小学 7 · 初中 5",
    k12En: "Primary 7 · Middle 5",
  },
  take: {
    styleZh: "日常动作插画 · 关于「拿与带」",
    styleEn: "Everyday motion sketches · take",
    previewCardId: "take-off",
    k12Zh: "小学 5 · 初中 7",
    k12En: "Primary 5 · Middle 7",
  },
  get: {
    styleZh: "盲盒手办插画 · 关于「到达与变化」",
    styleEn: "Art-toy figurine series · get",
    previewCardId: "get-up",
    k12Zh: "小学 4 · 初中 4 · 拓展 4",
    k12En: "Primary 4 · Middle 4 · Daily 4",
  },
};

const QUICK_CHIPS: Array<{ query: string; hintZh?: string; hintEn?: string }> = [
  { query: "went", hintZh: "→ go", hintEn: "→ go" },
  { query: "libary", hintZh: "容错", hintEn: "typo" },
  { query: "三上 U2", hintZh: "单元", hintEn: "unit" },
  { query: "get over" },
  { query: "look after" },
  { query: "起床" },
];

const PLACEHOLDER_ROTATION_ZH = [
  "搜 library、get over，或中文「起床」…",
  "输变形词也能还原：went → go、libraries → library…",
  "拼错也能出：试试 libary、beutiful…",
  "按年级单元直搜：三上 U2、三下 U5、初中…",
];

const PLACEHOLDER_ROTATION_EN = [
  "Search library, get over, or Chinese meanings…",
  "Inflections supported: went → go, libraries → library…",
  "Typo-tolerant: try libary or beutiful…",
  "Jump by grade or unit: PEP 3A U2, Primary, Middle…",
];

export default function HomePage({ locale, onNavigate, onOpenSearch }: HomePageProps) {
  const isZh = locale === "zh";
  const packs = useMemo(() => resolveAllPacks(loadPhraseOverlay()), []);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [searchHovered, setSearchHovered] = useState(false);

  const placeholders = isZh ? PLACEHOLDER_ROTATION_ZH : PLACEHOLDER_ROTATION_EN;

  useEffect(() => {
    if (searchHovered) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % placeholders.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [searchHovered, placeholders.length]);
  const recent = useMemo(() => loadRecentLearning(), []);
  const stats = useMemo(() => getLearningSummaryStats(), []);

  const totalPhraseCards = useMemo(
    () => packs.reduce((sum, p) => sum + p.cards.filter((c) => !c.hidden).length, 0),
    [packs],
  );

  return (
    <div className="space-y-16 pb-12 sm:space-y-24 sm:pb-16">
      {/* 1. Open Editorial Hero — Directly on the Warm Paper Canvas (Zero Box-in-Box) */}
      <section className="border-b border-[var(--rule)] pb-12 pt-6 sm:pb-16 sm:pt-12">
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-slate)]">
            {isZh ? "PEP Words · 词表与短语册" : "PEP Words · Vocabulary & Phrases"}
          </p>

          <h1 className="font-editorial mt-5 text-[2rem] font-semibold leading-[1.24] tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[3rem] sm:leading-[1.18]">
            {isZh
              ? "课本词表与日常短语，查词、听读、印成纸卡"
              : "PEP wordlists and everyday phrases, for screen or paper."}
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-[1.85] text-[var(--ink-secondary)] sm:text-[17px]">
            {isZh
              ? "收录人教版小学与初中 4,200 余词，以及 look、take、get 等插画短语。直接搜词，或从下方开始。"
              : "4,200+ primary and middle school words alongside illustrated verb phrases. Search below, or pick a shelf."}
          </p>

          {/* Lively Floating Warm-Paper Search Bar (Focused Elevation) */}
          <div className="mt-9 max-w-2xl">
            <button
              type="button"
              onClick={() => onOpenSearch("")}
              onMouseEnter={() => {
                setSearchHovered(true);
                prewarmSearchIndex(true);
              }}
              onMouseLeave={() => setSearchHovered(false)}
              onFocus={() => prewarmSearchIndex(true)}
              className="group relative flex w-full items-center justify-between gap-3 rounded-2xl border border-[rgba(31,27,22,0.14)] bg-[#fdfbf7] px-3.5 py-3 text-left shadow-[0_2px_4px_rgba(31,27,22,0.04),0_14px_32px_-16px_rgba(92,74,54,0.18)] transition-all duration-200 hover:-translate-y-[1.5px] hover:border-[var(--accent-copper)]/60 hover:shadow-[0_4px_10px_rgba(31,27,22,0.06),0_20px_40px_-16px_rgba(154,90,46,0.22)] active:translate-y-0 sm:px-4 sm:py-3.5"
            >
              <span className="flex min-w-0 flex-1 items-center gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3ece0] text-[var(--accent-copper)] transition-colors duration-200 group-hover:bg-[#ecdcc6]">
                  <SearchIcon className="h-[18px] w-[18px]" />
                </span>
                <span className="relative flex min-w-0 flex-1 flex-col">
                  <span
                    key={placeholderIdx}
                    className="animate-fade-in truncate text-[14px] font-normal text-[var(--ink-secondary)] transition-colors group-hover:text-[var(--ink-primary)] sm:text-[15px]"
                  >
                    {placeholders[placeholderIdx]}
                  </span>
                </span>
              </span>

              <span className="flex shrink-0 items-center gap-2">
                <span className="hidden text-[11px] tabular-nums text-[var(--ink-muted)] sm:inline">
                  {isZh ? "4,480+ 词" : "4,480+"}
                </span>
                <kbd className="hidden shrink-0 rounded-lg border border-[rgba(31,27,22,0.16)] border-b-[2px] bg-[#f6f1e8] px-2 py-1 font-mono text-[11px] font-medium leading-none text-[var(--ink-secondary)] shadow-[0_1px_0_rgba(31,27,22,0.05)] transition-colors group-hover:border-[var(--accent-copper)]/40 group-hover:text-[var(--ink-primary)] sm:inline-block">
                  ⌘K
                </kbd>
              </span>
            </button>

            <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="mr-1 text-[var(--ink-muted)]">{isZh ? "试试查" : "Try"}</span>
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip.query}
                  type="button"
                  onMouseEnter={() => prewarmSearchIndex(true)}
                  onClick={() => onOpenSearch(chip.query)}
                  className="group/chip inline-flex items-center gap-1 rounded-full border border-[var(--rule)] bg-[#fbf8f2]/90 px-2.5 py-1 text-[var(--ink-secondary)] shadow-[0_1px_2px_rgba(31,27,22,0.03)] transition-all duration-150 hover:-translate-y-[0.5px] hover:border-[var(--accent-copper)]/55 hover:bg-[#fdfbf7] hover:text-[var(--ink-primary)] hover:shadow-[0_4px_10px_-4px_rgba(92,74,54,0.16)]"
                >
                  <span className="font-medium">{chip.query}</span>
                  {(chip.hintZh || chip.hintEn) && (
                    <span className="text-[10px] text-[var(--ink-muted)] transition-colors group-hover/chip:text-[var(--accent-copper)]">
                      {isZh ? chip.hintZh : chip.hintEn}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Inline Hairline Resume Strip — No Nested Card */}
          <div className="mt-10 flex flex-col gap-3 border-t border-[var(--rule)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <ClockIcon className="h-4 w-4 shrink-0 text-[var(--accent-copper)]" />
              <span className="shrink-0 text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]">
                {recent ? (isZh ? "上次读到" : "Continue") : isZh ? "从这里开始" : "Start here"}
              </span>
              <span className="text-[var(--rule-strong)]">·</span>
              <span className="truncate text-sm font-medium text-[var(--ink-primary)]">
                {recent
                  ? isZh
                    ? recent.labelZh
                    : recent.labelEn
                  : isZh
                    ? "短语册 · get（12 张潮玩插画卡）"
                    : "Phrase book · get (12 cards)"}
              </span>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-4 text-xs">
              <span className="tabular-nums text-[var(--ink-muted)]">
                {isZh ? `已收藏 ${stats.totalFavorites} 词` : `${stats.totalFavorites} saved`}
              </span>
              {stats.customDeckCount > 0 && (
                <span className="tabular-nums text-[var(--ink-muted)]">
                  {isZh ? `自建 ${stats.customDeckCount} 组` : `${stats.customDeckCount} decks`}
                </span>
              )}
              <button
                type="button"
                onClick={() => onNavigate(recent ? recent.path : "/phrases/get")}
                className="group inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)] underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-copper)] hover:decoration-[var(--accent-copper)]"
              >
                <span>{recent ? (isZh ? "继续" : "Resume") : isZh ? "打开" : "Open"}</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pillar 1: Illustrated Phrase Books (Physical Exhibit Gallery Frames) */}
      <section aria-labelledby="home-phrases-heading" className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-slate)]">
              {isZh ? "插画短语册" : "Illustrated Phrases"}
            </p>
            <h2
              id="home-phrases-heading"
              className="font-editorial mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-[2rem]"
            >
              {isZh ? `常用动词短语（${totalPhraseCards} 张）` : `Everyday Verb Phrases (${totalPhraseCards})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("/phrases")}
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            <span>{isZh ? "全部短语" : "All packs"}</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {packs.map((pack) => {
            const visibleCards = pack.cards.filter((c) => !c.hidden);
            const meta = PACK_SHOWCASE_META[pack.id];
            const previewCard =
              visibleCards.find((c) => c.id === meta?.previewCardId) ?? visibleCards[0];
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => onNavigate(`/phrases/${encodeURIComponent(pack.id)}`)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--paper-surface)] text-left transition duration-300 hover:-translate-y-0.5 hover:border-[var(--rule-strong)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--rule)] bg-[#f5efe5]">
                  {previewCard && (
                    <MochiCardArt
                      card={previewCard}
                      className="h-full w-full transition duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="tabular-nums absolute left-3.5 top-3.5 rounded-full border border-[var(--rule)] bg-[var(--paper-surface)]/90 px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-primary)] backdrop-blur-xs">
                    {visibleCards.length} {isZh ? "张" : "cards"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                        {isZh ? pack.tabZh : pack.tabEn}
                      </h3>
                      <ArrowRightIcon className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink-primary)]" />
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[var(--ink-secondary)]">
                      {meta ? (isZh ? meta.styleZh : meta.styleEn) : isZh ? pack.subtitleZh : pack.subtitleEn}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--rule)] pt-3.5 text-xs text-[var(--ink-muted)]">
                    <span>{meta ? (isZh ? meta.k12Zh : meta.k12En) : ""}</span>
                    <span className="font-medium text-[var(--ink-secondary)] transition-colors group-hover:text-[var(--accent-copper)]">
                      {isZh ? "翻看词卡" : "Open"}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Pillar 2: PEP Graded Wordlists — Magazine Table-of-Contents Open Index (Zero Cards) */}
      <section aria-labelledby="home-vocab-heading" className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-slate)]">
              {isZh ? "人教版教材" : "PEP Textbooks"}
            </p>
            <h2
              id="home-vocab-heading"
              className="font-editorial mt-2 text-2xl font-semibold text-[var(--ink-primary)] sm:text-[2rem]"
            >
              {isZh ? "分级词表" : "Graded Wordlists"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("/vocab/pep-3-1")}
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            <span>{isZh ? "进入词库" : "Open vocab"}</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 border-t border-[var(--rule)] sm:grid-cols-2 lg:grid-cols-4">
          {VOCAB_TRACKS.map((track) => {
            const favCount = stats.favoritesByTrack[track.key] ?? 0;
            return (
              <button
                key={track.key}
                type="button"
                onClick={() => onNavigate(`/vocab/${track.key}`)}
                className="group flex flex-col justify-between border-b border-[var(--rule)] py-7 text-left transition-colors hover:bg-[var(--paper-surface)]/55 sm:px-5 lg:border-r lg:last:border-r-0 lg:first:pl-0 lg:last:pr-0"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-editorial tabular-nums text-sm italic text-[var(--accent-copper)]">
                      {track.num}
                    </span>
                    <span className="tabular-nums font-medium text-[var(--ink-muted)]">
                      {track.count}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-3.5 text-lg font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-copper)]">
                    {isZh ? track.titleZh : track.titleEn}
                  </h3>
                  <p className="mt-2.5 text-pretty text-[13.5px] leading-[1.78] text-[var(--ink-secondary)]">
                    {isZh ? track.descZh : track.descEn}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs text-[var(--ink-muted)]">
                  <span>
                    {favCount > 0
                      ? isZh
                        ? `已收藏 ${favCount} 词`
                        : `${favCount} saved`
                      : isZh
                        ? track.badgeZh
                        : track.badgeEn}
                  </span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:text-[var(--ink-primary)]" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Pillar 3: Full Wordlist Reference & Custom Flashcard Studio — Open Editorial Index */}
      <section
        aria-label={isZh ? "原文与工坊" : "Reference and Studio"}
        className="grid grid-cols-1 border-t border-[var(--rule)] md:grid-cols-2 md:divide-x md:divide-[var(--rule)]"
      >
        <button
          type="button"
          onClick={() => onNavigate("/reading/primary-school")}
          className="group flex items-start justify-between gap-6 border-b border-[var(--rule)] py-9 text-left transition-colors hover:bg-[var(--paper-surface)]/45 md:border-b-0 md:pr-10"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-[var(--accent-slate)]">
              <FileTextIcon className="h-[18px] w-[18px]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
                {isZh ? "原文速查" : "Reference"}
              </span>
            </div>
            <h3 className="font-editorial text-xl font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-copper)]">
              {isZh ? "完整词表原文" : "Full Wordlist Reference"}
            </h3>
            <p className="max-w-md text-sm leading-[1.82] text-[var(--ink-secondary)]">
              {isZh
                ? "小学 3–6 年级与初中 A–Z 完整词表，适合一屏通读与核对。"
                : "Grades 3–6 and middle school A–Z wordlists in one clean sheet."}
            </p>
          </div>
          <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--ink-primary)]" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate("/studio")}
          className="group flex items-start justify-between gap-6 py-9 text-left transition-colors hover:bg-[var(--paper-surface)]/45 md:pl-10"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-[var(--accent-slate)]">
              <LayersIcon className="h-[18px] w-[18px]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
                {isZh ? "闪卡工坊" : "Studio"}
              </span>
            </div>
            <h3 className="font-editorial text-xl font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-copper)]">
              {isZh ? "自建闪卡与打印" : "Custom Cards & Print"}
            </h3>
            <p className="max-w-md text-sm leading-[1.82] text-[var(--ink-secondary)]">
              {isZh
                ? "粘贴词表或 Quizlet 清单，整理成发音闪卡、分享链接与 A4 双面打印稿。"
                : "Paste any word list or Quizlet export to study, share by link, or print A4 duplex cards."}
            </p>
          </div>
          <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--ink-primary)]" />
        </button>
      </section>
    </div>
  );
}
