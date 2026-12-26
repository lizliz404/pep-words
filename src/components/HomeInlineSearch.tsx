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
  getCurrentSearchIndex,
  loadAllVocabEntries,
  prewarmSearchIndex,
  saveRecentSearch,
} from "@/lib/search-store";
import type { Locale } from "@/types";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

interface HomeInlineSearchProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

export default function HomeInlineSearch({ locale, onNavigate }: HomeInlineSearchProps) {
  const isZh = locale === "zh";
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<SearchScope>("all");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [indexState, setIndexState] = useState<{ index: SearchIndex; ready: boolean }>(() =>
    getCurrentSearchIndex(),
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const speakTimerRef = useRef<number | null>(null);

  const listboxId = useId();
  const optionIdPrefix = useId();

  const ensureIndexReady = useCallback(() => {
    const snapshot = getCurrentSearchIndex();
    setIndexState(snapshot);
    if (!snapshot.ready) {
      loadAllVocabEntries()
        .then(() => {
          setIndexState(getCurrentSearchIndex());
        })
        .catch(() => {});
    }
  }, []);

  // Listen for quiet "/" or Cmd+K focus request when on Home page
  useEffect(() => {
    const onFocusHomeSearch = () => {
      ensureIndexReady();
      inputRef.current?.focus();
      inputRef.current?.select();
    };
    window.addEventListener("pep-focus-home-search", onFocusHomeSearch);
    return () => window.removeEventListener("pep-focus-home-search", onFocusHomeSearch);
  }, [ensureIndexReady]);

  // Close inline panel gently when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [isOpen]);

  // Cleanup audio highlight timer
  useEffect(() => {
    return () => {
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
      }
    };
  }, []);

  const hasQuery = query.trim().length > 0;
  const showPanel = isOpen && hasQuery;

  const searchResponse = useMemo(() => {
    if (!hasQuery) return null;
    return searchEntries(indexState.index, query, { scope, limit: 30 });
  }, [indexState.index, query, scope, hasQuery]);

  const results = searchResponse?.results ?? [];

  useEffect(() => {
    setActiveIndex(0);
  }, [query, scope]);

  useEffect(() => {
    if (!showPanel) return;
    const el = itemRefs.current[activeIndex];
    if (el) {
      el.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, showPanel]);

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
      const trimmed = query.trim();
      if (trimmed) {
        saveRecentSearch(trimmed);
      }
      setIsOpen(false);
      onNavigate(hit.entry.targetPath);
    },
    [query, onNavigate],
  );

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      if (showPanel) {
        e.preventDefault();
        setIsOpen(false);
      } else if (query) {
        e.preventDefault();
        setQuery("");
      }
      return;
    }

    if (!showPanel || results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      return;
    }

    if (e.key === "Enter") {
      const current = results[activeIndex];
      if (current) {
        e.preventDefault();
        commitNavigate(current);
      }
      return;
    }

    if (e.shiftKey && e.code === "Space") {
      const current = results[activeIndex];
      if (current) {
        e.preventDefault();
        triggerSpeak(current);
      }
    }
  };

  const applyExample = (exampleText: string) => {
    ensureIndexReady();
    setQuery(exampleText);
    setScope("all");
    setIsOpen(true);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative mt-8 max-w-2xl">
      {/* Direct, Calm Floating Warm-Paper Input */}
      <div className="flex items-center gap-3 rounded-2xl border border-[rgba(31,27,22,0.14)] bg-[#fdfbf7] px-4 py-3 shadow-[0_2px_6px_rgba(31,27,22,0.04),0_14px_30px_-16px_rgba(92,74,54,0.16)] transition-all duration-200 focus-within:border-[var(--accent-copper)]/65 focus-within:shadow-[0_4px_12px_rgba(31,27,22,0.06),0_20px_40px_-16px_rgba(154,90,46,0.20)] hover:border-[rgba(31,27,22,0.24)] sm:px-5 sm:py-3.5">
        <SearchIcon className="h-[19px] w-[19px] shrink-0 text-[var(--ink-muted)]" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            showPanel && results.length > 0 ? `${optionIdPrefix}-${activeIndex}` : undefined
          }
          aria-label={isZh ? "查单词或中文意思" : "Search English words or Chinese meanings"}
          value={query}
          onFocus={() => {
            prewarmSearchIndex(true);
            ensureIndexReady();
            if (query.trim().length > 0) {
              setIsOpen(true);
            }
          }}
          onMouseEnter={() => prewarmSearchIndex(true)}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            ensureIndexReady();
            setIsOpen(val.trim().length > 0);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder={
            isZh
              ? "查单词或中文，如 library、起床"
              : "Search a word or meaning, e.g. library, get up"
          }
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-[16px] leading-normal text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            aria-label={isZh ? "清空输入" : "Clear search"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[#efe7da] hover:text-[var(--ink-primary)]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Inline Soft-Elevated Paper Results Panel (No Dark Backdrop) */}
      {showPanel && (
        <div className="mt-2.5 overflow-hidden rounded-2xl border border-[rgba(31,27,22,0.13)] bg-[#fdfbf7] shadow-[0_6px_18px_-4px_rgba(31,27,22,0.07),0_22px_48px_-20px_rgba(92,74,54,0.22)]">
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
            results={results}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
            speakingId={speakingId}
            onSelect={commitNavigate}
            onSpeak={triggerSpeak}
            listboxId={listboxId}
            optionIdPrefix={optionIdPrefix}
            itemRefs={itemRefs}
          />
        </div>
      )}

      {/* Ultra-Light Plain-Text Examples (Zero Capsules, Zero Jargon) */}
      {!showPanel && (
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 pl-1 text-[13px] text-[var(--ink-muted)]">
          <span>{isZh ? "试试：" : "Try:"}</span>
          {SIMPLE_EXAMPLES.map((item, idx) => {
            const text = isZh ? (item.labelZh ?? item.query) : (item.labelEn ?? item.query);
            return (
              <span key={item.query} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true" className="text-[var(--rule-strong)]">·</span>}
                <button
                  type="button"
                  onMouseEnter={() => prewarmSearchIndex(true)}
                  onClick={() => applyExample(text)}
                  className="text-[var(--ink-secondary)] underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--accent-copper)] hover:decoration-[var(--accent-copper)]/60"
                >
                  {text}
                </button>
              </span>
            );
          })}
        </p>
      )}
    </div>
  );
}
