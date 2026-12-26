import {
  ArrowRightIcon,
  BookIcon,
  ClockIcon,
  FileTextIcon,
  GraduationCapIcon,
  LayersIcon,
  SearchIcon,
  SparklesIcon,
} from "@/components/Icons";
import MochiCardArt from "@/components/MochiCardArt";
import { resolveAllPacks } from "@/data/phrase-packs/registry";
import { getLearningSummaryStats, loadRecentLearning } from "@/lib/learning-progress";
import { loadPhraseOverlay } from "@/lib/phrase-packs/overlay-store";
import type { DatasetKey, Locale } from "@/types";
import { useMemo } from "react";

interface HomePageProps {
  locale: Locale;
  onNavigate: (path: string) => void;
  onOpenSearch: (initialQuery?: string) => void;
}

const VOCAB_TRACKS: Array<{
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
    key: "pep-3-1",
    titleZh: "新版三上（2024）",
    titleEn: "PEP Grade 3A (2024)",
    badgeZh: "按单元同步",
    badgeEn: "By Unit",
    count: "Unit 1–6",
    descZh: "人教版 2024 秋季新教材，配单元核心句与朗读",
    descEn: "2024 PEP 3A textbook with unit key sentences & audio",
  },
  {
    key: "pep-3-2",
    titleZh: "新版三下（2025）",
    titleEn: "PEP Grade 3B (2025)",
    badgeZh: "按单元同步",
    badgeEn: "By Unit",
    count: "Unit 1–6",
    descZh: "人教版 2025 春季新教材，听读、翻卡、测验一体化",
    descEn: "2025 PEP 3B textbook with audio, flashcards & quiz",
  },
  {
    key: "primary-school",
    titleZh: "小学全册词库",
    titleEn: "Primary School (3–6)",
    badgeZh: "3–6 年级",
    badgeEn: "Grades 3–6",
    count: "1,331 词",
    descZh: "人教版 PEP 小学完整核心词汇，A–Z 检索与生词本",
    descEn: "Complete PEP primary vocabulary with A–Z filter & favorites",
  },
  {
    key: "middle-school",
    titleZh: "初中全册词库",
    titleEn: "Middle School (7–9)",
    badgeZh: "7–9 年级",
    badgeEn: "Grades 7–9",
    count: "2,895 词",
    descZh: "初中课标高频词库，配音标、词性、释义与自测",
    descEn: "Middle school core vocabulary with IPA, POS & quizzes",
  },
];

const PACK_SHOWCASE_META: Record<
  string,
  { styleZh: string; styleEn: string; previewCardId: string; k12Zh: string; k12En: string }
> = {
  look: {
    styleZh: "拟态插画 · 12 独立器物剪影",
    styleEn: "Illustrated · 12 bespoke silhouettes",
    previewCardId: "look-at",
    k12Zh: "小学 7 · 初中 5",
    k12En: "Primary 7 · Middle 5",
  },
  take: {
    styleZh: "动作微动画 · 12 高频拿取场景",
    styleEn: "Motion SVG · 12 everyday actions",
    previewCardId: "take-off",
    k12Zh: "小学 5 · 初中 7",
    k12En: "Primary 5 · Middle 7",
  },
  get: {
    styleZh: "盲盒人形潮玩手办 · 12 限定造型",
    styleEn: "Blind-Box Art Toy · 12 figurines",
    previewCardId: "get-up",
    k12Zh: "小学 4 · 初中 4 · 拓展 4",
    k12En: "K12 + Daily Overlap",
  },
};

const QUICK_CHIPS = ["get over", "look after", "take off", "library", "起床"];

export default function HomePage({ locale, onNavigate, onOpenSearch }: HomePageProps) {
  const isZh = locale === "zh";
  const packs = useMemo(() => resolveAllPacks(loadPhraseOverlay()), []);
  const recent = useMemo(() => loadRecentLearning(), []);
  const stats = useMemo(() => getLearningSummaryStats(), []);

  const totalPhraseCards = useMemo(
    () => packs.reduce((sum, p) => sum + p.cards.filter((c) => !c.hidden).length, 0),
    [packs],
  );

  return (
    <div className="space-y-10 pb-8 sm:space-y-12">
      {/* 1. Editorial Hero & Instant Command Search */}
      <section className="rounded-[2rem] border border-[#d6cbbb] bg-[#faf5ec]/92 p-6 shadow-[0_24px_60px_-46px_rgba(49,42,34,0.38)] sm:p-9">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d6cbbb] bg-[#f3eadc] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#526a7f]">
              PEP Words
            </span>
            <span className="text-xs font-medium text-[#7a6d5e]">
              {isZh ? "免登录 · 无广告 · 听读 / 翻卡 / 双面打印" : "No login · Ad-free · Audio, Flashcards & Print"}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-[#241f1a] sm:text-4xl">
            {isZh
              ? "把课本单词和高频短语，学得快、记得住、随时能打出来"
              : "Master PEP textbook words & high-frequency phrases with zero clutter"}
          </h1>
          <p className="mt-3 text-sm leading-7 text-[#665b50] sm:text-base">
            {isZh
              ? "覆盖人教版小学/初中 4,200+ 教材词库与视觉动效动词短语课。直接搜词听读，或选一条学习路径开始。"
              : "4,200+ PEP primary & middle school words plus animated visual phrase lessons. Search instantly or pick a track below."}
          </p>

          {/* Inline Instant Global Search Trigger */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => onOpenSearch("")}
              className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-[#cfc2af] bg-[#fffdf9] px-4 py-3.5 text-left shadow-[0_10px_28px_-22px_rgba(49,42,34,0.45)] transition hover:border-[#9c5d30]/60 hover:shadow-[0_14px_34px_-22px_rgba(49,42,34,0.52)] sm:px-5"
            >
              <span className="flex min-w-0 items-center gap-3 text-sm text-[#8a7d6d] group-hover:text-[#4e453b] sm:text-[15px]">
                <SearchIcon className="h-5 w-5 shrink-0 text-[#526a7f]" />
                <span className="truncate">
                  {isZh
                    ? "全局搜词：输入英文、中文释义或短语（如 get over / library）…"
                    : "Search any word, meaning, or phrase (e.g. get over, library)…"}
                </span>
              </span>
              <kbd className="hidden shrink-0 rounded-lg border border-[#dfd5c6] bg-[#f4ede1] px-2 py-1 font-sans text-[11px] font-semibold text-[#6c6258] sm:inline-block">
                ⌘K
              </kbd>
            </button>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs text-[#8a7d6d]">{isZh ? "试试查：" : "Try:"}</span>
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => onOpenSearch(chip)}
                  className="rounded-full border border-[#e0d6c7] bg-[#f4ede1]/80 px-2.5 py-1 text-xs font-medium text-[#52483e] transition hover:border-[#9c5d30]/50 hover:bg-[#fffdf9] hover:text-[#241f1a]"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Resume Learning & Local Progress Strip */}
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#e4dacb] bg-[#f4ede1]/70 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#312a22] text-[#f8f2e7]">
                <ClockIcon className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7a6d5e]">
                  {recent ? (isZh ? "继续上次学习" : "Continue learning") : isZh ? "推荐起步" : "Quick start"}
                </p>
                <p className="truncate text-sm font-semibold text-[#241f1a]">
                  {recent
                    ? isZh
                      ? recent.labelZh
                      : recent.labelEn
                    : isZh
                      ? "高频动词短语课 · get（12 款盲盒手办动态卡）"
                      : "Visual Phrase Lesson · get (12 Art-Toy Cards)"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
              <span className="rounded-full bg-[#fbf7f0] px-2.5 py-1 text-xs font-medium text-[#5f564d]">
                {isZh ? `已收藏 ${stats.totalFavorites} 词` : `${stats.totalFavorites} saved`}
              </span>
              {stats.customDeckCount > 0 && (
                <span className="rounded-full bg-[#fbf7f0] px-2.5 py-1 text-xs font-medium text-[#5f564d]">
                  {isZh ? `自建 ${stats.customDeckCount} 组` : `${stats.customDeckCount} decks`}
                </span>
              )}
              <button
                type="button"
                onClick={() => onNavigate(recent ? recent.path : "/phrases/get")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#312a22] px-4 py-1.5 text-xs font-semibold text-[#f8f2e7] transition hover:bg-[#1e1914]"
              >
                <span>{recent ? (isZh ? "继续" : "Resume") : isZh ? "立即开始" : "Start"}</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pillar 1: High-Frequency Visual Phrase Lessons */}
      <section aria-labelledby="home-phrases-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#526a7f]">
              {isZh ? "核心视觉课 · K12 × 日常高频重叠" : "Visual Phrase Lessons"}
            </p>
            <h2 id="home-phrases-heading" className="mt-1 text-xl font-semibold text-[#241f1a] sm:text-2xl">
              {isZh ? `高频动词短语课（${totalPhraseCards} 张动态卡）` : `High-Frequency Verb Phrases (${totalPhraseCards})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("/phrases")}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#526a7f] transition hover:text-[#241f1a] sm:text-sm"
          >
            <span>{isZh ? "全部短语课" : "All packs"}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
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
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#d6cbbb] bg-[#fbf7f0] text-left shadow-[0_18px_46px_-36px_rgba(49,42,34,0.4)] transition duration-200 hover:-translate-y-1 hover:border-[#9c5d30]/55 hover:shadow-[0_26px_54px_-34px_rgba(49,42,34,0.5)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#e8dfd1] bg-[#f5efe5]">
                  {previewCard && (
                    <MochiCardArt
                      card={previewCard}
                      className="h-full w-full transition duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#312a22]/88 px-2.5 py-1 text-[11px] font-semibold text-[#f8f2e7] backdrop-blur-xs">
                    <SparklesIcon className="h-3 w-3" />
                    {visibleCards.length} {isZh ? "张动态卡" : "cards"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-[#241f1a]">
                        {isZh ? pack.tabZh : pack.tabEn}
                      </h3>
                      <ArrowRightIcon className="h-4 w-4 text-[#8a7d6d] transition group-hover:translate-x-0.5 group-hover:text-[#241f1a]" />
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#7a6d5e]">
                      {meta ? (isZh ? meta.styleZh : meta.styleEn) : isZh ? pack.subtitleZh : pack.subtitleEn}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-1.5">
                    {meta && (
                      <span className="rounded-full border border-[#dfd5c6] bg-[#f4ede1] px-2.5 py-0.5 text-[11px] font-medium text-[#5f564d]">
                        {isZh ? meta.k12Zh : meta.k12En}
                      </span>
                    )}
                    <span className="rounded-full border border-[#dfd5c6] bg-[#fbf7f0] px-2.5 py-0.5 text-[11px] font-medium text-[#6c6258]">
                      {isZh ? "翻卡 · 分享 · 打印" : "Flip · Share · Print"}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Pillar 2: Textbook Synchronized Vocabulary */}
      <section aria-labelledby="home-vocab-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#526a7f]">
              {isZh ? "教材同步词库 · 听读 / 翻卡 / 测验" : "Textbook Vocabulary"}
            </p>
            <h2 id="home-vocab-heading" className="mt-1 text-xl font-semibold text-[#241f1a] sm:text-2xl">
              {isZh ? "人教版 PEP 分级词库" : "PEP Graded Word Lists"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("/vocab/pep-3-1")}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#526a7f] transition hover:text-[#241f1a] sm:text-sm"
          >
            <span>{isZh ? "进入词库" : "Open vocab"}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {VOCAB_TRACKS.map((track) => {
            const favCount = stats.favoritesByTrack[track.key] ?? 0;
            const Icon = track.key === "middle-school" ? GraduationCapIcon : BookIcon;
            return (
              <button
                key={track.key}
                type="button"
                onClick={() => onNavigate(`/vocab/${track.key}`)}
                className="group flex flex-col justify-between rounded-[1.5rem] border border-[#d6cbbb] bg-[#fbf7f0]/95 p-5 text-left shadow-[0_14px_34px_-30px_rgba(49,42,34,0.38)] transition duration-200 hover:-translate-y-0.5 hover:border-[#9c5d30]/55 hover:bg-[#fffdf9]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#dfd5c6] bg-[#f4ede1] text-[#526a7f]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="rounded-full bg-[#efe7da] px-2.5 py-0.5 text-[11px] font-semibold text-[#5f564d]">
                      {track.count}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-semibold text-[#241f1a]">
                    {isZh ? track.titleZh : track.titleEn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#6c6258]">
                    {isZh ? track.descZh : track.descEn}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#ebe3d6] pt-3 text-xs font-medium text-[#7a6d5e]">
                  <span>
                    {favCount > 0
                      ? isZh
                        ? `已收藏 ${favCount} 词`
                        : `${favCount} saved`
                      : isZh
                        ? track.badgeZh
                        : track.badgeEn}
                  </span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:text-[#241f1a]" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Pillar 3: Reading Originals & Flashcard/Print Studio */}
      <section aria-labelledby="home-tools-heading" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => onNavigate("/reading/primary-school")}
          className="group flex items-start justify-between gap-4 rounded-[1.75rem] border border-[#d6cbbb] bg-[#fbf7f0]/95 p-6 text-left shadow-[0_14px_34px_-30px_rgba(49,42,34,0.35)] transition hover:-translate-y-0.5 hover:border-[#9c5d30]/55 hover:bg-[#fffdf9]"
        >
          <div className="space-y-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfd5c6] bg-[#f4ede1] text-[#526a7f]">
              <FileTextIcon className="h-5 w-5" />
            </span>
            <h3 id="home-tools-heading" className="text-lg font-semibold text-[#241f1a]">
              {isZh ? "教材词表原文速查" : "Original Wordlist Documents"}
            </h3>
            <p className="text-xs leading-6 text-[#6c6258] sm:text-sm">
              {isZh
                ? "小学 3–6 年级与初中 A–Z 原始完整词表，一屏通读、对照打印、适合家长与老师核对。"
                : "Full primary (3–6) & middle school (A–Z) Markdown wordlists for quick lookup and reference."}
            </p>
          </div>
          <ArrowRightIcon className="mt-1 h-5 w-5 shrink-0 text-[#8a7d6d] transition group-hover:translate-x-0.5 group-hover:text-[#241f1a]" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate("/studio")}
          className="group flex items-start justify-between gap-4 rounded-[1.75rem] border border-[#d6cbbb] bg-[#fbf7f0]/95 p-6 text-left shadow-[0_14px_34px_-30px_rgba(49,42,34,0.35)] transition hover:-translate-y-0.5 hover:border-[#9c5d30]/55 hover:bg-[#fffdf9]"
        >
          <div className="space-y-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfd5c6] bg-[#f4ede1] text-[#526a7f]">
              <LayersIcon className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold text-[#241f1a]">
              {isZh ? "自建闪卡与 A4 双面打印工坊" : "Flashcard & A4 Duplex Print Studio"}
            </h3>
            <p className="text-xs leading-6 text-[#6c6258] sm:text-sm">
              {isZh
                ? "粘贴 Quizlet / 听写清单秒生成发音闪卡，支持免登录 URL 一键分享给孩子或班级、直接排版 A4 双面打印。"
                : "Paste any word list or Quizlet set to build audio flashcards, share via URL, and print A4 duplex cards."}
            </p>
          </div>
          <ArrowRightIcon className="mt-1 h-5 w-5 shrink-0 text-[#8a7d6d] transition group-hover:translate-x-0.5 group-hover:text-[#241f1a]" />
        </button>
      </section>
    </div>
  );
}
