import AppLink from "@/components/AppLink";
import { ArrowRightIcon } from "@/components/Icons";
import MochiCardArt from "@/components/MochiCardArt";
import { resolveAllPacks } from "@/data/phrase-packs/registry";
import { loadPhraseOverlay } from "@/lib/phrase-packs/overlay-store";
import { primaryPillClass } from "@/lib/ui-classes";
import { useMemo } from "react";

const PACK_SENSE_ZH: Record<string, string> = {
  look: "关于「看」",
  take: "关于「拿与带」",
  get: "关于「到达与状态转换」",
};

interface PhrasesHubPageProps {
  onNavigate: (path: string) => void;
}

export default function PhrasesHubPage({ onNavigate }: PhrasesHubPageProps) {
  const packs = useMemo(() => resolveAllPacks(loadPhraseOverlay()), []);
  const totalCards = useMemo(
    () => packs.reduce((sum, p) => sum + p.cards.filter((c) => !c.hidden).length, 0),
    [packs],
  );

  return (
    <div className="pb-12 sm:pb-16">
      {/* Open Editorial Header on Warm Paper Canvas */}
      <section className="border-b border-[var(--rule)] pb-8 pt-2 sm:pb-10 sm:pt-6">
        <h1 className="font-editorial text-[1.7rem] font-semibold leading-[1.35] text-[var(--ink-primary)] sm:text-4xl">
          常用动词短语
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-[1.85] text-[var(--ink-secondary)]">
          look、take、get 三组共 {totalCards} 张插画短语卡，配朗读与记忆提示。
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
          const packHref = `/phrases/${encodeURIComponent(pack.id)}`;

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
                        {pack.headword}
                      </h2>
                      <span className="tabular-nums text-xs font-medium text-[var(--ink-muted)]">
                        {visible.length} 张
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-[1.8] text-[var(--ink-secondary)]">
                      {PACK_SENSE_ZH[pack.id] ?? pack.subtitleZh}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
                      {primaryCount > 0 && <span>小学课标 {primaryCount}</span>}
                      {middleCount > 0 && <span>初中课标 {middleCount}</span>}
                      {extCount > 0 && <span>日常拓展 {extCount}</span>}
                    </div>
                  </div>

                  <AppLink
                    to={packHref}
                    onNavigate={onNavigate}
                    className={`${primaryPillClass} group self-start sm:self-auto`}
                  >
                    <span>进入词包</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </AppLink>
                </div>

                {/* Live 3-card SVG preview strip */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {previews.map((card) => (
                    <AppLink
                      key={card.id}
                      to={`${packHref}?focus=${encodeURIComponent(card.id)}`}
                      onNavigate={onNavigate}
                      className="group overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--paper-surface)] text-left transition duration-300 hover:-translate-y-0.5 hover:border-[var(--rule-strong)]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--rule)] bg-[#f5efe5]">
                        <MochiCardArt
                          card={card}
                          className="h-full w-full transition duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex items-baseline justify-between gap-2 px-4 py-3">
                        <span className="font-editorial truncate text-sm font-semibold text-[var(--ink-primary)]">
                          {card.word}
                        </span>
                        <span className="truncate text-xs text-[var(--ink-muted)]">
                          {card.zh}
                        </span>
                      </div>
                    </AppLink>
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
