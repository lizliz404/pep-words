import { VolumeIcon } from "@/components/Icons";
import type {
  HighlightRange,
  MatchReason,
  SearchHitResult,
  SearchScope,
} from "@/lib/search-engine";
import type { Locale } from "@/types";
import type { RefObject } from "react";

export const FRIENDLY_SCOPE_TABS: Array<{ id: SearchScope; zh: string; en: string }> = [
  { id: "all", zh: "全部", en: "All" },
  { id: "phrase", zh: "短语", en: "Phrases" },
  { id: "pep-3", zh: "新三年级", en: "PEP 3" },
  { id: "primary-school", zh: "小学", en: "Primary" },
  { id: "middle-school", zh: "初中", en: "Middle" },
];

export const SIMPLE_EXAMPLES: Array<{ query: string; labelZh?: string; labelEn?: string }> = [
  { query: "library" },
  { query: "get over" },
  { query: "起床", labelEn: "get up" },
];

function renderHighlighted(text: string, ranges: HighlightRange[]) {
  if (!ranges.length) return text;
  const parts: Array<{ text: string; hit: boolean }> = [];
  let cursor = 0;
  for (const r of ranges) {
    if (r.start > cursor) {
      parts.push({ text: text.slice(cursor, r.start), hit: false });
    }
    parts.push({ text: text.slice(r.start, r.end), hit: true });
    cursor = r.end;
  }
  if (cursor < text.length) {
    parts.push({ text: text.slice(cursor), hit: false });
  }
  return parts.map((p, i) =>
    p.hit ? (
      <mark
        key={i}
        className="rounded-[3px] bg-[#ead5b7]/80 px-0.5 text-[var(--ink-primary)]"
      >
        {p.text}
      </mark>
    ) : (
      <span key={i}>{p.text}</span>
    ),
  );
}

function getGentleRelationLabel(reason: MatchReason, isZh: boolean): string | null {
  if (reason === "lemma") return isZh ? "原形" : "base form";
  if (reason === "fuzzy") return isZh ? "相近拼写" : "similar";
  return null;
}

interface SearchResultsListProps {
  locale: Locale;
  query: string;
  hasQuery: boolean;
  indexReady: boolean;
  scope: SearchScope;
  onScopeChange: (next: SearchScope) => void;
  results: SearchHitResult[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  speakingId: string | null;
  onSelect: (hit: SearchHitResult) => void;
  onSpeak: (hit: SearchHitResult) => void;
  listboxId: string;
  optionIdPrefix: string;
  itemRefs: RefObject<Array<HTMLDivElement | null>>;
  showScopeBar?: boolean;
  emptyHeading?: string;
}

export default function SearchResultsList({
  locale,
  query,
  hasQuery,
  indexReady,
  scope,
  onScopeChange,
  results,
  activeIndex,
  onActiveIndexChange,
  speakingId,
  onSelect,
  onSpeak,
  listboxId,
  optionIdPrefix,
  itemRefs,
  showScopeBar = true,
}: SearchResultsListProps) {
  const isZh = locale === "zh";

  return (
    <div>
      {showScopeBar && hasQuery && (
        <div
          className="flex items-center gap-1 overflow-x-auto border-b border-[var(--rule)] px-3 py-2 sm:px-4"
          role="tablist"
          aria-label={isZh ? "筛选范围" : "Filter scope"}
        >
          {FRIENDLY_SCOPE_TABS.map((tab) => {
            const active = scope === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onScopeChange(tab.id)}
                className={
                  active
                    ? "shrink-0 rounded-full bg-[#2b241d] px-3 py-1 text-[13px] font-medium text-[#fdfbf7] transition-colors"
                    : "shrink-0 rounded-full px-3 py-1 text-[13px] font-normal text-[var(--ink-secondary)] transition-colors hover:bg-[#efe7da] hover:text-[var(--ink-primary)]"
                }
              >
                {isZh ? tab.zh : tab.en}
              </button>
            );
          })}
        </div>
      )}

      <div className="max-h-[min(58vh,440px)] overflow-y-auto overscroll-contain px-2 py-2 sm:px-2.5">
        {!indexReady && hasQuery && (
          <p className="px-3 py-2 text-[13px] text-[var(--ink-muted)]">
            {isZh ? "正在加载完整词库…" : "Loading full wordlist…"}
          </p>
        )}

        {results.length === 0 ? (
          <div className="px-4 py-9 text-center">
            <p className="text-[15px] font-medium text-[var(--ink-primary)]">
              {isZh ? `没有找到「${query.trim()}」` : `No results for "${query.trim()}"`}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-muted)]">
              {scope !== "all" ? (
                <>
                  {isZh ? "当前分类下没有找到，" : "Nothing in this category. "}
                  <button
                    type="button"
                    onClick={() => onScopeChange("all")}
                    className="font-medium text-[var(--accent-copper)] underline underline-offset-4 hover:text-[var(--ink-primary)]"
                  >
                    {isZh ? "点此查看全部" : "View all"}
                  </button>
                </>
              ) : isZh ? (
                "可以换一个英文单词或中文意思试试。"
              ) : (
                "Try another English word or Chinese meaning."
              )}
            </p>
          </div>
        ) : (
          <div
            id={listboxId}
            role="listbox"
            aria-label={isZh ? "查词结果" : "Search results"}
            className="divide-y divide-[rgba(31,27,22,0.06)]"
          >
            {results.map((hit, idx) => {
              const isActive = idx === activeIndex;
              const isSpeaking = speakingId === hit.entry.id;
              const relationLabel = getGentleRelationLabel(hit.reason, isZh);
              const baseBadge = isZh ? hit.entry.badgeZh : hit.entry.badgeEn;
              const sourceText =
                hit.entry.unitLabel && !baseBadge.includes(hit.entry.unitLabel)
                  ? `${baseBadge} · ${hit.entry.unitLabel}`
                  : baseBadge;

              return (
                <div
                  key={hit.entry.id}
                  id={`${optionIdPrefix}-${idx}`}
                  ref={(el) => {
                    if (itemRefs.current) {
                      itemRefs.current[idx] = el;
                    }
                  }}
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => onActiveIndexChange(idx)}
                  className={
                    isActive
                      ? "flex items-center gap-2 rounded-xl bg-[#f3ece0]/95 px-2.5 py-2 transition-colors sm:px-3.5 sm:py-2.5"
                      : "flex items-center gap-2 rounded-xl px-2.5 py-2 transition-colors hover:bg-[#f6f0e6]/80 sm:px-3.5 sm:py-2.5"
                  }
                >
                  <button
                    type="button"
                    onClick={() => onSelect(hit)}
                    className="min-w-0 flex-1 py-0.5 text-left focus:outline-none"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-editorial text-[18px] font-semibold leading-snug text-[var(--ink-primary)] sm:text-[19px]">
                        {renderHighlighted(hit.entry.word, hit.wordHighlights)}
                      </span>
                      {hit.entry.phonetic && (
                        <span className="font-ipa text-[13px] text-[var(--ink-muted)]">
                          {hit.entry.phonetic}
                        </span>
                      )}
                      {relationLabel && (
                        <span className="text-[12px] text-[var(--accent-copper)]">
                          {relationLabel}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[14px] leading-[1.6] text-[var(--ink-secondary)] sm:text-[15px]">
                      {renderHighlighted(hit.entry.meaning, hit.meaningHighlights)}
                    </p>
                    <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
                      {sourceText}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSpeak(hit)}
                    aria-label={isZh ? `朗读 ${hit.entry.word}` : `Pronounce ${hit.entry.word}`}
                    title={isZh ? "点击朗读" : "Pronounce"}
                    className={
                      isSpeaking
                        ? "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8dac5] text-[var(--accent-copper)] transition-colors"
                        : "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f4ede2]/75 text-[var(--ink-secondary)] transition-colors hover:bg-[#eae1d3] hover:text-[var(--ink-primary)] active:bg-[#e3d7c6]"
                    }
                  >
                    <VolumeIcon className="h-[19px] w-[19px]" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
