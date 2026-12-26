import { ArrowRightIcon, SparklesIcon } from "@/components/Icons";
import MochiCardArt from "@/components/MochiCardArt";
import { resolveAllPacks } from "@/data/phrase-packs/registry";
import { loadPhraseOverlay } from "@/lib/phrase-packs/overlay-store";
import type { Locale } from "@/types";
import { useMemo } from "react";

interface PhrasesHubPageProps {
  locale: Locale;
  onSelectPack: (packId: string) => void;
}

export default function PhrasesHubPage({ locale, onSelectPack }: PhrasesHubPageProps) {
  const isZh = locale === "zh";
  const packs = useMemo(() => resolveAllPacks(loadPhraseOverlay()), []);

  return (
    <div className="space-y-8 pb-8">
      <section className="rounded-[2rem] border border-[#d6cbbb] bg-[#faf5ec]/92 p-6 shadow-[0_20px_50px_-40px_rgba(49,42,34,0.35)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#526a7f]">
          {isZh ? "高频动词短语视觉课" : "Visual Phrasal Verb Series"}
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold text-[#241f1a] sm:text-3xl">
          {isZh ? "用一个画面，吃透一组最高频动词短语" : "Master high-frequency phrasal verbs through visual scenes"}
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-7 text-[#665b50]">
          {isZh
            ? "精选 K12 课标与日常英语重叠度最高的核心动词（look / take / get）。每张卡配独立纯代码动效插画、朗读发音、记忆口诀，支持翻卡自测、URL 分享和 A4 双面打印。"
            : "Curated around the highest-overlap K12 & everyday verbs (look, take, get). Every card features bespoke pure-code animated art, audio, flip self-testing, URL sharing, and A4 duplex printing."}
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6">
        {packs.map((pack) => {
          const visible = pack.cards.filter((c) => !c.hidden);
          const previews = visible.slice(0, 3);
          const primaryCount = visible.filter((c) => c.grade === "primary").length;
          const middleCount = visible.filter((c) => c.grade === "middle").length;
          const extCount = visible.filter((c) => c.grade === "extension").length;

          return (
            <article
              key={pack.id}
              className="overflow-hidden rounded-[2rem] border border-[#d6cbbb] bg-[#fbf7f0] shadow-[0_20px_50px_-40px_rgba(49,42,34,0.36)] transition hover:border-[#9c5d30]/55"
            >
              <div className="flex flex-col gap-5 p-6 sm:p-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-semibold text-[#241f1a] sm:text-2xl">
                        {isZh ? pack.tabZh : pack.tabEn}
                      </h2>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#312a22] px-2.5 py-0.5 text-[11px] font-semibold text-[#f8f2e7]">
                        <SparklesIcon className="h-3 w-3" />
                        {visible.length} {isZh ? "卡" : "cards"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#6c6258]">
                      {isZh ? pack.subtitleZh : pack.subtitleEn}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#6c6258]">
                      {primaryCount > 0 && (
                        <span className="rounded-full bg-[#e8f0e6] px-2.5 py-0.5 text-[#3b5e36]">
                          {isZh ? `小学课标 ${primaryCount}` : `Primary ${primaryCount}`}
                        </span>
                      )}
                      {middleCount > 0 && (
                        <span className="rounded-full bg-[#e4ecf4] px-2.5 py-0.5 text-[#355675]">
                          {isZh ? `初中课标 ${middleCount}` : `Middle ${middleCount}`}
                        </span>
                      )}
                      {extCount > 0 && (
                        <span className="rounded-full bg-[#f3e9dc] px-2.5 py-0.5 text-[#7d5530]">
                          {isZh ? `日常拓展 ${extCount}` : `Daily +${extCount}`}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPack(pack.id)}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#312a22] px-5 py-2.5 text-sm font-semibold text-[#f8f2e7] transition hover:bg-[#1f1a15]"
                  >
                    <span>{isZh ? "进入学习" : "Open lesson"}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>

                {/* Live 3-card SVG preview strip */}
                <div className="grid grid-cols-3 gap-3">
                  {previews.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => onSelectPack(pack.id)}
                      className="group overflow-hidden rounded-2xl border border-[#e5dccd] bg-[#f5efe5] text-left transition hover:border-[#9c5d30]/50"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <MochiCardArt card={card} className="h-full w-full transition duration-300 group-hover:scale-[1.03]" />
                      </div>
                      <div className="flex items-baseline justify-between gap-2 bg-[#fbf7f0] px-3 py-2">
                        <span className="truncate text-xs font-semibold text-[#241f1a] sm:text-sm">
                          {card.word}
                        </span>
                        <span className="hidden truncate text-[11px] text-[#7a6d5e] sm:inline">
                          {card.zh}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
