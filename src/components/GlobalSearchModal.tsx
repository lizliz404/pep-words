import { CloseIcon, SearchIcon } from "@/components/Icons";
import SearchResultsList, { SIMPLE_EXAMPLES } from "@/components/SearchResultsList";
import { playWordAudio } from "@/lib/audio";
import {
  searchEntries,
  type SearchHitResult,
  type SearchIndex,
  type SearchScope,
} from "@/lib/search-engine";
import {
  clearRecentSearches,
  getCurrentSearchIndex,
  loadAllVocabEntries,
  loadRecentSearches,
  saveRecentSearch,
} from "@/lib/search-store";
import type { Locale } from "@/types";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

interface GlobalSearchModalProps {
  open: boolean;
  initialQuery?: string;
  locale: Locale;
  onClose: () => void;
  onNavigate: (path: string) => void;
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
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const speakTimerRef = useRef<number | null>(null);

  const listboxId = useId();
  const optionIdPrefix = useId();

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

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 20);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    return () => {
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
      }
    };
  }, []);

  const hasQuery = query.trim().length > 0;

  const searchResponse = useMemo(() => {
    if (!hasQuery) return null;
    return searchEntries(indexState.index, query, { scope, limit: 30 });
  }, [indexState.index, query, scope, hasQuery]);

  const featuredPhrases = useMemo<SearchHitResult[]>(() => {
    const phraseList = indexState.index.byScope.phrase;
    const pick = ["get-up", "get-over", "look-at", "look-after", "take-off"];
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
    return picked;
  }, [indexState.index]);

  const displayedResults = hasQuery ? (searchResponse?.results ?? []) : featuredPhrases;

  useEffect(() => {
    setActiveIndex(0);
  }, [query, scope]);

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
      }
      onNavigate(hit.entry.targetPath);
      onClose();
    },
    [query, onNavigate, onClose],
  );

  // Silent keyboard navigation for keyboard users (no noisy keycaps in UI)
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "ArrowDown" && displayedResults.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % displayedResults.length);
        return;
      }

      if (e.key === "ArrowUp" && displayedResults.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + displayedResults.length) % displayedResults.length);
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

      if (e.shiftKey && e.code === "Space") {
        const current = displayedResults[activeIndex];
        if (current) {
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
      aria-label={isZh ? "查词" : "Search words"}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1f1b16]/22 px-3 pt-[7vh] backdrop-blur-[2px] sm:px-4 sm:pt-[9vh]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[42rem] overflow-hidden rounded-[1.5rem] border border-[rgba(31,27,22,0.13)] bg-[#fdfbf7] shadow-[0_8px_24px_-6px_rgba(31,27,22,0.08),0_28px_64px_-22px_rgba(31,27,22,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Input Row */}
        <div className="flex items-center gap-3 border-b border-[var(--rule)] px-4 py-3.5 sm:px-5">
          <SearchIcon className="h-[19px] w-[19px] shrink-0 text-[var(--ink-muted)]" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={true}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={
              displayedResults.length > 0 ? `${optionIdPrefix}-${activeIndex}` : undefined
            }
            aria-label={isZh ? "查单词或中文意思" : "Search English words or Chinese meanings"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isZh
                ? "查单词或中文，如 library、起床"
                : "Search a word or meaning, e.g. library, get up"
            }
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-[16px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label={isZh ? "清空输入" : "Clear search"}
              className="shrink-0 rounded-full px-2.5 py-1 text-[13px] text-[var(--ink-muted)] transition-colors hover:bg-[#efe7da] hover:text-[var(--ink-primary)]"
            >
              {isZh ? "清空" : "Clear"}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={isZh ? "关闭查词" : "Close search"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[#efe7da] hover:text-[var(--ink-primary)]"
          >
            <CloseIcon className="h-[18px] w-[18px]" />
          </button>
        </div>

        {/* Calm Zero-State Suggestions */}
        {!hasQuery && (
          <div className="border-b border-[var(--rule)] px-4 py-3 sm:px-5">
            {recentQueries.length > 0 && (
              <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
                <span className="text-[var(--ink-muted)]">
                  {isZh ? "最近查过：" : "Recent:"}
                </span>
                {recentQueries.slice(0, 5).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setQuery(item);
                      inputRef.current?.focus();
                    }}
                    className="text-[var(--ink-secondary)] underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--accent-copper)] hover:decoration-[var(--accent-copper)]/60"
                  >
                    {item}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    clearRecentSearches();
                    setRecentQueries([]);
                  }}
                  className="ml-auto text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                >
                  {isZh ? "清除" : "Clear"}
                </button>
              </div>
            )}

            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[var(--ink-muted)]">
              <span>{isZh ? "试试：" : "Try:"}</span>
              {SIMPLE_EXAMPLES.map((item, idx) => {
                const text = isZh ? (item.labelZh ?? item.query) : (item.labelEn ?? item.query);
                return (
                  <span key={item.query} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true" className="text-[var(--rule-strong)]">·</span>}
                    <button
                      type="button"
                      onClick={() => {
                        setQuery(text);
                        inputRef.current?.focus();
                      }}
                      className="text-[var(--ink-secondary)] underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--accent-copper)] hover:decoration-[var(--accent-copper)]/60"
                    >
                      {text}
                    </button>
                  </span>
                );
              })}
            </p>
          </div>
        )}

        {!hasQuery && (
          <p className="px-5 pt-3 text-[12px] font-medium text-[var(--ink-muted)]">
            {isZh ? "常用短语" : "Common phrases"}
          </p>
        )}

        <SearchResultsList
          locale={locale}
          query={query}
          hasQuery={hasQuery}
          indexReady={indexState.ready}
          scope={scope}
          onScopeChange={(next) => {
            setScope(next);
            inputRef.current?.focus();
          }}
          results={displayedResults}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
          speakingId={speakingId}
          onSelect={commitNavigate}
          onSpeak={triggerSpeak}
          listboxId={listboxId}
          optionIdPrefix={optionIdPrefix}
          itemRefs={itemRefs}
          showScopeBar={hasQuery}
        />
      </div>
    </div>
  );
}
