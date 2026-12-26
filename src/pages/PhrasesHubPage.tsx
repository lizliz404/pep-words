import { ArrowRightIcon } from "@/components/Icons";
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
    <div className="pb-12 sm:pb-16">
      {/* Open Editorial Header on Warm Paper Canvas */}
      <section className="border-b border-[var(--rule)] pb-10 pt-4 sm:pb-12 sm:pt-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-slate)]">
          {isZh ? "插画短语册" : "Illustrated Phrases"}
        </p>
        <h1 className="font-editorial mt-3.5 text-3xl font-semibold leading-[1.24] text-[var(--ink-primary)] sm:text-[2.5rem]">
          {isZh ? "用画面记住一组常用动词短语" : "Everyday verb phrases, told in small scenes"}
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.85] text-[var(--ink-secondary)]">
          {isZh
            ? "围绕课本与日常最常碰到的动词（look、take、get），每张卡配一幅小画、朗读与简短记忆提示。"
            : "Centered on verbs that appear in both textbooks and daily speech (look, take, get)—each card pairs a small scene with audio and a short cue."}
        </p>
      </section>

      {/* Open Chapter List — Framed Exhibits Inside Hairline Chapters */}
      <div className="divide-y divide-[var(--rule)]">
        {packs.map((pack, idx) => {
          const visible = pack.cards.filter((c) => !c.hidden);
          const previews = visible.slice(0, 3);
          const primaryCount = visible.filter((c) => c.grade === "primary").length;
          const middleCount = visible.filter((c) => c.grade === "middle").length;
          const extCount = visible.filter((c) => c.grade === "extension").length;

          return (
            <article key={pack.id} className="py-10 sm:py-12">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-editorial tabular-nums text-sm italic text-[var(--accent-copper)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)] sm:text-[1.75rem]">
                        {isZh ? pack.tabZh : pack.tabEn}
                      </h2>
                      <span className="tabular-nums text-xs font-medium text-[var(--ink-muted)]">
                        {visible.length} {isZh ? "张" : "cards"}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-[1.75] text-[var(--ink-secondary)]">
                      {isZh ? pack.subtitleZh : pack.subtitleEn}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
                      {primaryCount > 0 && (
                        <span>{isZh ? `小学课标 ${primaryCount}` : `Primary ${primaryCount}`}</span>
                      )}
                      {middleCount > 0 && (
                        <span>{isZh ? `初中课标 ${middleCount}` : `Middle ${middleCount}`}</span>
                      )}
                      {extCount > 0 && (
                        <span>{isZh ? `日常拓展 ${extCount}` : `Daily +${extCount}`}</span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPack(pack.id)}
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--ink-primary)] bg-[var(--ink-primary)] px-5 py-2.5 text-sm font-medium text-[var(--paper-surface)] transition hover:bg-[#312a22]"
                  >
                    <span>{isZh ? "翻看词卡" : "Open pack"}</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>

                {/* Live 3-card SVG preview strip (physical card exhibits) */}
                <div className="grid grid-cols-3 gap-4 sm:gap-5">
                  {previews.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => onSelectPack(pack.id)}
                      className="group overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--paper-surface)] text-left transition duration-300 hover:-translate-y-0.5 hover:border-[var(--rule-strong)]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--rule)] bg-[#f5efe5]">
                        <MochiCardArt card={card} className="h-full w-full transition duration-500 ease-out group-hover:scale-[1.03]" />
                      </div>
                      <div className="flex items-baseline justify-between gap-2 px-3.5 py-2.5">
                        <span className="font-editorial truncate text-sm font-semibold text-[var(--ink-primary)]">
                          {card.word}
                        </span>
                        <span className="hidden truncate text-xs text-[var(--ink-muted)] sm:inline">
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
