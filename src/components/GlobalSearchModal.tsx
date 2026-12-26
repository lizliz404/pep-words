import {
  ArrowRightIcon,
  ClockIcon,
  CloseIcon,
  SearchIcon,
  SparklesIcon,
  VolumeIcon,
} from "@/components/Icons";
import { playWordAudio } from "@/lib/audio";
import {
  searchEntries,
  type HighlightRange,
  type SearchHitResult,
  type SearchIndex,
  type SearchScope,
} from "@/lib/search-engine";
import {
  clearRecentSearches,
  getCurrentSearchIndex,
  loadAllVocabEntries,
  loadRecentSearches,
  removeRecentSearch,
  saveRecentSearch,
} from "@/lib/search-store";
import type { Locale } from "@/types";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface GlobalSearchModalProps {
  open: boolean;
  initialQuery?: string;
  locale: Locale;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

const SCOPE_TABS: Array<{ id: SearchScope; zh: string; en: string }> = [
  { id: "all", zh: "全部", en: "All" },
  { id: "phrase", zh: "短语卡", en: "Phrases" },
  { id: "pep-3", zh: "新三上/三下", en: "PEP 3A/3B" },
  { id: "primary-school", zh: "小学", en: "Primary" },
  { id: "middle-school", zh: "初中", en: "Middle" },
];

const QUICK_EXAMPLES: Array<{ query: string; noteZh: string; noteEn: string }> = [
  { query: "went", noteZh: "变形还原", noteEn: "lemma" },
  { query: "libary", noteZh: "拼写容错", noteEn: "typo" },
  { query: "三上 U2", noteZh: "单元直搜", noteEn: "unit" },
  { query: "get over", noteZh: "短语课", noteEn: "phrase" },
  { query: "look after", noteZh: "短语课", noteEn: "phrase" },
  { query: "起床", noteZh: "中文反查", noteEn: "meaning" },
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
        className="rounded-[3px] bg-[#ead5b7]/75 px-0.5 text-[var(--ink-primary)]"
      >
        {p.text}
      </mark>
    ) : (
      <span key={i}>{p.text}</span>
    ),
  );
}

export default function GlobalSearchModal({
  open,
  initialQuery = "",
  locale,
  onClose,
  onNavigate,
}: GlobalSearchModalProps) {
  const isZh = locale === "zh";
  const [query, setQuery] = useState(initialQuery);
  const [scope, setScope] = useState<SearchScope>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [recentQueries, setRecentQueries] = useState<string[]>([]);
  const [indexState, setIndexState] = useState<{ index: SearchIndex; ready: boolean }>(() =>
    getCurrentSearchIndex(),
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const speakTimerRef = useRef<number | null>(null);

  // Sync on open + ensure full 4,480+ index is loaded
  useEffect(() => {
    if (!open) return;
    setQuery(initialQuery);
    setScope("all");
    setActiveIndex(0);
    setRecentQueries(loadRecentSearches());

    const snapshot = getCurrentSearchIndex();
    setIndexState(snapshot);

    if (!snapshot.ready) {
      let cancelled = false;
      loadAllVocabEntries()
        .then(() => {
          if (!cancelled) {
            setIndexState(getCurrentSearchIndex());
          }
        })
        .catch(() => {});
      return () => {
        cancelled = true;
      };
    }
  }, [open, initialQuery]);

  // Focus input smoothly on open
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 24);
    return () => window.clearTimeout(t);
  }, [open]);

  // Cleanup speaking indicator timer
  useEffect(() => {
    return () => {
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
      }
    };
  }, []);

  const searchResponse = useMemo(() => {
    return searchEntries(indexState.index, query, { scope, limit: 36 });
  }, [indexState.index, query, scope]);

  // Zero-state featured phrase entries (instant, never empty)
  const featuredPhrases = useMemo<SearchHitResult[]>(() => {
    const phraseList = indexState.index.byScope.phrase;
    const pick = [
      "get-up",
      "get-over",
      "look-at",
      "look-after",
      "take-off",
      "take-care",
    ];
    const picked: SearchHitResult[] = [];
    for (const id of pick) {
      const found = phraseList.find((x) => x.entry.id.endsWith(`:${id}`));
      if (found) {
        picked.push({
          entry: found.entry,
          score: 100,
          reason: "exact",
          wordHighlights: [],
          meaningHighlights: [],
        });
      }
    }
    if (picked.length < 6) {
      for (const item of phraseList) {
        if (picked.length >= 6) break;
        if (!picked.some((p) => p.entry.id === item.entry.id)) {
          picked.push({
            entry: item.entry,
            score: 100,
            reason: "exact",
            wordHighlights: [],
            meaningHighlights: [],
          });
        }
      }
    }
    return picked;
  }, [indexState.index]);

  const hasQuery = query.trim().length > 0;
  const displayedResults = hasQuery ? searchResponse.results : featuredPhrases;

  // Keep activeIndex in bounds when results change
  useEffect(() => {
    setActiveIndex(0);
  }, [query, scope]);

  // Auto-scroll active item into view
  useEffect(() => {
    const el = itemRefs.current[activeIndex];
    if (el) {
      el.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  const triggerSpeak = useCallback((hit: SearchHitResult) => {
    playWordAudio(hit.entry.word);
    setSpeakingId(hit.entry.id);
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
    }
    speakTimerRef.current = window.setTimeout(() => {
      setSpeakingId(null);
      speakTimerRef.current = null;
    }, 900);
  }, []);

  const commitNavigate = useCallback(
    (hit: SearchHitResult) => {
      const q = query.trim();
      if (q) {
        setRecentQueries(saveRecentSearch(q));
      } else {
        setRecentQueries(saveRecentSearch(hit.entry.word));
      }
      onNavigate(hit.entry.targetPath);
      onClose();
    },
    [query, onNavigate, onClose],
  );

  // Full keyboard navigation inside modal
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab") {
        e.preventDefault();
        setScope((prev) => {
          const idx = SCOPE_TABS.findIndex((t) => t.id === prev);
          const nextIdx = e.shiftKey
            ? (idx - 1 + SCOPE_TABS.length) % SCOPE_TABS.length
            : (idx + 1) % SCOPE_TABS.length;
          return SCOPE_TABS[nextIdx].id;
        });
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (displayedResults.length > 0) {
          setActiveIndex((prev) => (prev + 1) % displayedResults.length);
        }
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (displayedResults.length > 0) {
          setActiveIndex((prev) => (prev - 1 + displayedResults.length) % displayedResults.length);
        }
        return;
      }

      if (e.key === "Enter") {
        const current = displayedResults[activeIndex];
        if (current) {
          e.preventDefault();
          commitNavigate(current);
        }
        return;
      }

      // Shift+Space or ArrowRight at end of input -> pronounce active item in-place
      if (e.shiftKey && e.code === "Space") {
        const current = displayedResults[activeIndex];
        if (current) {
          e.preventDefault();
          triggerSpeak(current);
        }
        return;
      }

      if (e.key === "ArrowRight") {
        const input = inputRef.current;
        const atEnd =
          !input ||
          (input.selectionStart === input.value.length &&
            input.selectionEnd === input.value.length);
        const current = displayedResults[activeIndex];
        if (atEnd && current) {
          e.preventDefault();
          triggerSpeak(current);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, displayedResults, activeIndex, commitNavigate, triggerSpeak, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isZh ? "全局查词" : "Global Search"}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1f1b16]/35 px-3 pt-[7vh] backdrop-blur-[4px] sm:px-4 sm:pt-[9vh]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[44rem] overflow-hidden rounded-[1.5rem] border border-[rgba(31,27,22,0.14)] bg-[#fbf8f2] shadow-[0_6px_16px_rgba(31,27,22,0.06),0_32px_84px_-24px_rgba(31,27,22,0.34)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Input Row */}
        <div className="flex items-center gap-3 border-b border-[var(--rule)] px-5 py-4">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f1e9dc] text-[var(--accent-copper)]">
            <SearchIcon className="h-[17px] w-[17px]" />
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isZh
                ? "搜单词、变形(went)、错拼(libary)、中文或单元(三上 U2)…"
                : "Search word, inflection (went), typo (libary), meaning, or unit…"
            }
            className="w-full bg-transparent text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--paper-subtle)] hover:text-[var(--ink-primary)]"
            >
              {isZh ? "清空" : "Clear"}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={isZh ? "关闭" : "Close"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[var(--paper-subtle)] hover:text-[var(--ink-primary)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Scope Filter Tabs */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--rule)] bg-[#f6f1e8]/70 px-4 py-2">
          <div className="flex items-center gap-1 overflow-x-auto" role="tablist" aria-label={isZh ? "搜索范围" : "Search scope"}>
            {SCOPE_TABS.map((tab) => {
              const active = scope === tab.id;
              const count = hasQuery ? searchResponse.scopeCounts[tab.id] : null;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setScope(tab.id);
                    inputRef.current?.focus();
                  }}
                  className={
                    active
                      ? "inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1f1b16] px-2.5 py-1 text-xs font-medium text-[#fbf8f2] transition-colors"
                      : "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[#ebe4d7] hover:text-[var(--ink-primary)]"
                  }
                >
                  <span>{isZh ? tab.zh : tab.en}</span>
                  {count !== null && (
                    <span
                      className={
                        active
                          ? "tabular-nums text-[10px] text-[#d8cbb9]"
                          : "tabular-nums text-[10px] text-[var(--ink-muted)]"
                      }
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <span className="hidden shrink-0 items-center gap-1 text-[11px] text-[var(--ink-muted)] sm:inline-flex">
            <kbd className="rounded border border-[var(--rule-strong)] bg-[#fbf8f2] px-1.5 py-0.5 font-mono text-[10px]">
              Tab
            </kbd>
            <span>{isZh ? "切换" : "cycle"}</span>
          </span>
        </div>

        {/* Results / Zero-state Body */}
        <div className="max-h-[56vh] overflow-y-auto px-3 py-3">
          {!hasQuery && (
            <div className="mb-3 space-y-3 px-2">
              {recentQueries.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      <ClockIcon className="h-3.5 w-3.5" />
                      {isZh ? "最近搜过" : "Recent"}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        clearRecentSearches();
                        setRecentQueries([]);
                      }}
                      className="text-[11px] text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-copper)]"
                    >
                      {isZh ? "清除" : "Clear"}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentQueries.map((term) => (
                      <span
                        key={term}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--rule)] bg-[#f6f1e8] pl-2.5 pr-1.5 py-1 text-xs text-[var(--ink-primary)]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setQuery(term);
                            inputRef.current?.focus();
                          }}
                          className="hover:text-[var(--accent-copper)]"
                        >
                          {term}
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? `移除 ${term}` : `Remove ${term}`}
                          onClick={() => setRecentQueries(removeRecentSearch(term))}
                          className="rounded-full p-0.5 text-[var(--ink-muted)] hover:bg-[#e7ded0] hover:text-[var(--ink-primary)]"
                        >
                          <CloseIcon className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {isZh ? "试试这些查法" : "Try these"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_EXAMPLES.map((ex) => (
                    <button
                      key={ex.query}
                      type="button"
                      onClick={() => {
                        setQuery(ex.query);
                        inputRef.current?.focus();
                      }}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[#fbf8f2] px-2.5 py-1 text-xs text-[var(--ink-primary)] shadow-[0_1px_2px_rgba(31,27,22,0.03)] transition-all hover:-translate-y-[0.5px] hover:border-[var(--accent-copper)]/60 hover:bg-[#f6efe4]"
                    >
                      <span className="font-medium">{ex.query}</span>
                      <span className="text-[10px] text-[var(--ink-muted)] group-hover:text-[var(--accent-copper)]">
                        {isZh ? ex.noteZh : ex.noteEn}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!indexState.ready && hasQuery && (
            <p className="px-3 py-2 text-xs text-[var(--ink-muted)]">
              {isZh ? "正在同步 4,400+ 教材词库…" : "Warming 4,400+ textbook words…"}
            </p>
          )}

          {!hasQuery && (
            <p className="mb-1.5 px-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {isZh ? "精选插画短语" : "Featured phrases"}
            </p>
          )}

          {displayedResults.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-[var(--ink-primary)]">
                {isZh ? `没有找到「${query}」` : `No matches for "${query}"`}
              </p>
              <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
                {scope !== "all"
                  ? isZh
                    ? "当前范围下无结果，按 Tab 切回「全部」试试。"
                    : "No matches in this scope. Press Tab to search All."
                  : isZh
                    ? "可以试试输入英文词根、中文释义，或「三上 U2」按单元查找。"
                    : "Try an English root, Chinese meaning, or a unit like 'U2'."}
              </p>
            </div>
          ) : (
            <ul role="listbox" aria-label={isZh ? "搜索结果" : "Search results"} className="space-y-0.5">
              {displayedResults.map((hit, idx) => {
                const isActive = idx === activeIndex;
                const isSpeaking = speakingId === hit.entry.id;
                return (
                  <li key={hit.entry.id} role="option" aria-selected={isActive}>
                    <button
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => commitNavigate(hit)}
                      className={
                        isActive
                          ? "group flex w-full items-center justify-between gap-3 rounded-xl bg-[#f1e9dc]/90 px-3.5 py-2.5 text-left transition-colors"
                          : "group flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#f4ede2]/75"
                      }
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="font-editorial text-[17px] font-semibold leading-snug text-[var(--ink-primary)]">
                            {renderHighlighted(hit.entry.word, hit.wordHighlights)}
                          </span>
                          {hit.entry.phonetic && (
                            <span className="font-ipa text-xs text-[var(--ink-muted)]">
                              {hit.entry.phonetic}
                            </span>
                          )}
                          {hit.entry.pos && (
                            <span className="text-[11px] italic text-[var(--accent-slate)]">
                              {hit.entry.pos}
                            </span>
                          )}
                          {hit.matchHint && (
                            <span className="inline-flex items-center rounded-md bg-[#e8dcc8] px-1.5 py-0.5 text-[10px] font-medium text-[#7c4720]">
                              {hit.matchHint}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                          {renderHighlighted(hit.entry.meaning, hit.meaningHighlights)}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <span
                          className={
                            hit.entry.kind === "phrase"
                              ? "inline-flex items-center gap-1 rounded-full bg-[#efe4d4] px-2.5 py-0.5 text-[11px] font-medium text-[#8a4d22]"
                              : "inline-flex items-center rounded-full border border-[var(--rule)] bg-[#fbf8f2] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]"
                          }
                        >
                          {hit.entry.kind === "phrase" && (
                            <SparklesIcon className="h-3 w-3" />
                          )}
                          {isZh ? hit.entry.badgeZh : hit.entry.badgeEn}
                        </span>

                        <span
                          role="button"
                          tabIndex={-1}
                          aria-label={isZh ? `朗读 ${hit.entry.word}` : `Pronounce ${hit.entry.word}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            triggerSpeak(hit);
                          }}
                          className={
                            isSpeaking
                              ? "inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-copper)] text-[#fbf8f2] transition-colors"
                              : "inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[#e5dac8] hover:text-[var(--ink-primary)]"
                          }
                        >
                          <VolumeIcon className="h-3.5 w-3.5" />
                        </span>

                        <ArrowRightIcon
                          className={
                            isActive
                              ? "h-3.5 w-3.5 text-[var(--accent-copper)] transition-transform translate-x-0.5"
                              : "h-3.5 w-3.5 text-[var(--ink-muted)]/60 transition-transform"
                          }
                        />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Keyboard Hints + Real Speed Readout */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] bg-[#f6f1e8]/80 px-5 py-2.5 text-[11px] text-[var(--ink-muted)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[var(--rule-strong)] bg-[#fbf8f2] px-1 py-0.5 font-mono text-[10px]">
                ↑↓
              </kbd>
              {isZh ? "选择" : "move"}
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[var(--rule-strong)] bg-[#fbf8f2] px-1 py-0.5 font-mono text-[10px]">
                ↵
              </kbd>
              {isZh ? "直达" : "open"}
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[var(--rule-strong)] bg-[#fbf8f2] px-1 py-0.5 font-mono text-[10px]">
                →
              </kbd>
              {isZh ? "就地朗读" : "speak"}
            </span>
            <span className="hidden items-center gap-1 sm:inline-flex">
              <kbd className="rounded border border-[var(--rule-strong)] bg-[#fbf8f2] px-1 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>
              {isZh ? "关闭" : "close"}
            </span>
          </div>

          <div className="tabular-nums text-[11px] text-[var(--ink-muted)]">
            {hasQuery ? (
              <span>
                {isZh
                  ? `找到 ${searchResponse.totalMatched} 条 · ${searchResponse.tookMs.toFixed(1)} ms`
                  : `${searchResponse.totalMatched} hits · ${searchResponse.tookMs.toFixed(1)} ms`}
              </span>
            ) : (
              <span>
                {indexState.ready
                  ? isZh
                    ? `${indexState.index.entries.length.toLocaleString()} 词已就绪`
                    : `${indexState.index.entries.length.toLocaleString()} entries ready`
                  : isZh
                    ? "词库预热中…"
                    : "Warming index…"}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
