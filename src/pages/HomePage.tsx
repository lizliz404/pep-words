import AppLink from "@/components/AppLink";
import HomeInlineSearch from "@/components/HomeInlineSearch";
import { ArrowRightIcon, FileTextIcon, LayersIcon } from "@/components/Icons";
import MochiCardArt from "@/components/MochiCardArt";
import { resolveAllPacks } from "@/data/phrase-packs/registry";
import { loadPhraseOverlay } from "@/lib/phrase-packs/overlay-store";
import type { AppRoute } from "@/lib/router";
import type { DatasetKey } from "@/types";
import { useMemo } from "react";

interface HomePageProps {
  onNavigate: (path: string) => void;
  onPrefetch?: (section: AppRoute["section"]) => void;
}

const VOCAB_TRACKS: Array<{
  num: string;
  key: DatasetKey;
  title: string;
  badge: string;
  count: string;
  desc: string;
}> = [
  {
    num: "01",
    key: "pep-3-1",
    title: "新版三上",
    badge: "2024 新教材",
    count: "Unit 1–6",
    desc: "按单元编排，附单元例句与朗读",
  },
  {
    num: "02",
    key: "pep-3-2",
    title: "新版三下",
    badge: "2025 新教材",
    count: "Unit 1–6",
    desc: "按单元编排，附单元例句与朗读",
  },
  {
    num: "03",
    key: "primary-school",
    title: "小学全册词库",
    badge: "3–6 年级",
    count: "1,331 词",
    desc: "按字母检索，支持收藏、翻卡与打印",
  },
  {
    num: "04",
    key: "middle-school",
    title: "初中全册词库",
    badge: "7–9 年级",
    count: "2,895 词",
    desc: "含音标、释义与自测，支持打印",
  },
];

const PACK_SHOWCASE_META: Record<
  string,
  { style: string; previewCardId: string; k12: string }
> = {
  look: {
    style: "关于「看」",
    previewCardId: "look-at",
    k12: "小学 7 · 初中 5",
  },
  take: {
    style: "关于「拿与带」",
    previewCardId: "take-off",
    k12: "小学 5 · 初中 7",
  },
  get: {
    style: "关于「到达与状态转换」",
    previewCardId: "get-up",
    k12: "小学 4 · 初中 4 · 拓展 4",
  },
};

export default function HomePage({ onNavigate, onPrefetch }: HomePageProps) {
  const packs = useMemo(() => resolveAllPacks(loadPhraseOverlay()), []);

  const totalPhraseCards = useMemo(
    () => packs.reduce((sum, p) => sum + p.cards.filter((c) => !c.hidden).length, 0),
    [packs],
  );

  return (
    <div className="space-y-16 pb-10 sm:space-y-24 sm:pb-16">
      {/* 1. Open Editorial Hero — Directly on the Warm Paper Canvas */}
      <section className="border-b border-[var(--rule)] pb-14 pt-6 sm:pb-16 sm:pt-12">
        <div className="max-w-3xl">
          <h1 className="font-editorial text-[1.6rem] font-semibold leading-[1.48] tracking-[-0.015em] text-[var(--ink-primary)] text-balance sm:text-[2.85rem] sm:leading-[1.2]">
            课本词表与日常短语，查词、听读、印成纸卡
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] leading-[1.88] text-[var(--ink-secondary)] sm:text-[17px] sm:leading-[1.85]">
            人教版小学 3–6 年级与初中 7–9 年级，共 4,200 余词与 {totalPhraseCards} 组插画短语。
          </p>

          {/* Direct Inline Warm-Paper Search */}
          <HomeInlineSearch onNavigate={onNavigate} />
        </div>
      </section>

      {/* 2. Pillar 1: Illustrated Phrase Books */}
      <section aria-labelledby="home-phrases-heading" className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="home-phrases-heading"
            className="font-editorial text-[1.45rem] font-semibold leading-[1.35] text-[var(--ink-primary)] sm:text-[2rem]"
          >
            常用动词短语（{totalPhraseCards} 张）
          </h2>
          <AppLink
            to="/phrases"
            onNavigate={onNavigate}
            onPointerEnter={() => onPrefetch?.("phrases")}
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            <span>全部短语</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </AppLink>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {packs.map((pack) => {
            const visibleCards = pack.cards.filter((c) => !c.hidden);
            const meta = PACK_SHOWCASE_META[pack.id];
            const previewCard =
              visibleCards.find((c) => c.id === meta?.previewCardId) ?? visibleCards[0];
            return (
              <AppLink
                key={pack.id}
                to={`/phrases/${encodeURIComponent(pack.id)}`}
                onNavigate={onNavigate}
                onPointerEnter={() => onPrefetch?.("phrases")}
                onTouchStart={() => onPrefetch?.("phrases")}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--paper-surface)] text-left shadow-[0_8px_24px_-18px_rgba(31,27,22,0.18)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--rule-strong)] hover:shadow-[0_14px_32px_-20px_rgba(31,27,22,0.24)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[var(--rule)] bg-[#f5efe5]">
                  {previewCard ? (
                    <MochiCardArt
                      card={previewCard}
                      eager={false}
                      className="h-full w-full transition duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : null}
                  <span className="absolute right-3.5 top-3.5 rounded-full bg-[#faf6ee]/92 px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)] backdrop-blur-xs">
                    {visibleCards.length} 张
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-6 py-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-[1.25rem] font-semibold leading-[1.35] text-[var(--ink-primary)]">
                        {pack.headword}
                      </h3>
                      <ArrowRightIcon className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink-primary)]" />
                    </div>
                    <p className="mt-3 text-[14px] leading-[1.82] text-[var(--ink-secondary)]">
                      {meta ? meta.style : pack.subtitleZh}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--rule)] pt-4 text-[13px] text-[var(--ink-muted)]">
                    <span>{meta ? meta.k12 : ""}</span>
                  </div>
                </div>
              </AppLink>
            );
          })}
        </div>
      </section>

      {/* 3. Pillar 2: PEP Graded Wordlists */}
      <section aria-labelledby="home-vocab-heading" className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="home-vocab-heading"
            className="font-editorial text-[1.45rem] font-semibold leading-[1.35] text-[var(--ink-primary)] sm:text-[2rem]"
          >
            分级词表（4 套）
          </h2>
          <span className="hidden text-xs tabular-nums text-[var(--ink-muted)] sm:inline">
            4,200+ 词
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--rule)] border-y border-[var(--rule)] md:grid-cols-2 md:divide-y-0">
          {VOCAB_TRACKS.map((track, idx) => (
            <AppLink
              key={track.key}
              to={`/vocab/${track.key}`}
              onNavigate={onNavigate}
              onPointerEnter={() => onPrefetch?.("vocab")}
              onTouchStart={() => onPrefetch?.("vocab")}
              className={`group flex flex-col justify-between py-7 text-left transition-colors hover:bg-[var(--paper-surface)]/45 sm:py-8 ${
                idx % 2 === 0 ? "md:pr-10" : "md:border-l md:border-[var(--rule)] md:pl-10"
              } ${idx >= 2 ? "md:border-t md:border-[var(--rule)]" : ""}`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-editorial text-sm font-medium tabular-nums text-[var(--ink-muted)]">
                    {track.num}
                  </span>
                  <span className="text-xs font-medium text-[var(--accent-slate)]">
                    {track.badge}
                  </span>
                </div>
                <h3 className="font-editorial mt-3 text-[1.25rem] font-semibold leading-[1.35] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-copper)] sm:text-[1.35rem]">
                  {track.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.85] text-[var(--ink-secondary)]">
                  {track.desc}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between text-[13px]">
                <span className="tabular-nums text-[var(--ink-muted)]">{track.count}</span>
                <ArrowRightIcon className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink-primary)]" />
              </div>
            </AppLink>
          ))}
        </div>
      </section>

      {/* 4. Secondary Utilities: Original Wordlists & Custom Flashcard Studio */}
      <section
        aria-label="延伸工具"
        className="grid grid-cols-1 divide-y divide-[var(--rule)] border-y border-[var(--rule)] md:grid-cols-2 md:divide-x md:divide-y-0"
      >
        <AppLink
          to="/reading/primary-school"
          onNavigate={onNavigate}
          onPointerEnter={() => onPrefetch?.("reading")}
          onTouchStart={() => onPrefetch?.("reading")}
          className="group flex items-start justify-between gap-6 py-8 text-left transition-colors hover:bg-[var(--paper-surface)]/45 sm:py-9 md:pr-10"
        >
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <FileTextIcon className="h-[18px] w-[18px] shrink-0 text-[var(--accent-slate)]" />
              <h3 className="font-editorial text-[1.25rem] font-semibold leading-[1.35] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-copper)]">
                词表原文速查
              </h3>
            </div>
            <p className="max-w-md text-[15px] leading-[1.85] text-[var(--ink-secondary)]">
              小学 3–6 年级与初中 A–Z 完整词表，一屏通读与核对。
            </p>
          </div>
          <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--ink-primary)]" />
        </AppLink>

        <AppLink
          to="/studio"
          onNavigate={onNavigate}
          onPointerEnter={() => onPrefetch?.("studio")}
          onTouchStart={() => onPrefetch?.("studio")}
          className="group flex items-start justify-between gap-6 py-8 text-left transition-colors hover:bg-[var(--paper-surface)]/45 sm:py-9 md:pl-10"
        >
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <LayersIcon className="h-[18px] w-[18px] shrink-0 text-[var(--accent-slate)]" />
              <h3 className="font-editorial text-[1.25rem] font-semibold leading-[1.35] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-copper)]">
                自建闪卡与打印
              </h3>
            </div>
            <p className="max-w-md text-[15px] leading-[1.85] text-[var(--ink-secondary)]">
              粘贴词表或 Quizlet 清单，生成发音闪卡与 A4 双面打印稿。
            </p>
          </div>
          <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--ink-primary)]" />
        </AppLink>
      </section>

      {/* Site footer: author's personal site (brainrush.run style) */}
      <footer className="pt-2 text-[13px] leading-[1.9] text-[var(--ink-muted)]">
        <p>
          Website —{" "}
          <a
            href="https://lizliz.xyz/"
            rel="noopener"
            className="text-[var(--ink-secondary)] underline decoration-[var(--rule-strong)] underline-offset-4 transition-colors hover:text-[var(--ink-primary)]"
          >
            lizliz.xyz
          </a>
        </p>
      </footer>
    </div>
  );
}
