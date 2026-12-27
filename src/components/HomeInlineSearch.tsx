import { CloseIcon, SearchIcon } from "@/components/Icons";
import SearchResultsList from "@/components/SearchResultsList";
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


const FALLBACK_EN = [
  "library",
  "morning",
  "get over",
  "look after",
  "friend",
  "school",
  "sun",
  "beautiful",
  "apple",
  "family",
  "garden",
  "weather",
  "get up",
];
const FALLBACK_ZH = [
  "图书馆",
  "早晨",
  "起床",
  "照顾",
  "朋友",
  "学校",
  "太阳",
  "苹果",
  "家庭",
  "花园",
  "天气",
  "克服",
];
const STATIC_PLACEHOLDER = "library";

function pickOne(pool: string[], avoid: string): string {
  if (pool.length === 0) return avoid;
  if (pool.length === 1) return pool[0];
  let next = pool[Math.floor(Math.random() * pool.length)];
  let guard = 0;
  while (next === avoid && guard < 8) {
    next = pool[Math.floor(Math.random() * pool.length)];
    guard += 1;
  }
  return next;
}

function collectPlaceholderPools(index: SearchIndex, ready: boolean): { en: string[]; zh: string[] } {
  if (!ready) return { en: FALLBACK_EN, zh: FALLBACK_ZH };
  const words = new Set<string>();
  const meanings: string[] = [];
  for (const item of index.entries) {
    words.add(item.entry.word.trim().toLowerCase());
    meanings.push(item.entry.meaning);
  }
  const en = FALLBACK_EN.filter((word) => words.has(word.toLowerCase()));
  const zh = FALLBACK_ZH.filter((gloss) => meanings.some((meaning) => meaning.includes(gloss)));
  return {
    en: en.length > 0 ? en : FALLBACK_EN,
    zh: zh.length > 0 ? zh : FALLBACK_ZH,
  };
}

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
  const [placeholder, setPlaceholder] = useState(STATIC_PLACEHOLDER);
  const [placeholderTick, setPlaceholderTick] = useState(0);
  const [inputFocused, setInputFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const placeholderLangRef = useRef<"en" | "zh">("en");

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


  // Keep placeholder pool in sync once the idle-prewarmed index is ready.
  useEffect(() => {
    if (indexState.ready) return;
    let cancelled = false;
    const sync = () => {
      const snapshot = getCurrentSearchIndex();
      if (!cancelled && snapshot.ready) setIndexState(snapshot);
    };
    void loadAllVocabEntries().then(() => {
      if (!cancelled) setIndexState(getCurrentSearchIndex());
    }).catch(() => {});
    const timer = window.setInterval(sync, 500);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [indexState.ready]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Quiet dictionary-page placeholder: alternate a real English word/phrase and a real Chinese meaning.
  useEffect(() => {
    if (reducedMotion) {
      setPlaceholder(STATIC_PLACEHOLDER);
      return;
    }
    if (inputFocused || query.length > 0) return;

    let timer = 0;
    const schedule = () => {
      const delay = 2800 + Math.floor(Math.random() * 401);
      timer = window.setTimeout(() => {
        const input = inputRef.current;
        if (input && (document.activeElement === input || input.value.length > 0)) {
          schedule();
          return;
        }
        const snapshot = getCurrentSearchIndex();
        const pools = collectPlaceholderPools(snapshot.index, snapshot.ready);
        const nextLang = placeholderLangRef.current === "en" ? "zh" : "en";
        placeholderLangRef.current = nextLang;
        setPlaceholder((current) => pickOne(nextLang === "en" ? pools.en : pools.zh, current));
        setPlaceholderTick((tick) => tick + 1);
        schedule();
      }, delay);
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [inputFocused, query, reducedMotion]);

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

  return (
    <div ref={containerRef} className="relative mt-8 max-w-2xl">
      {/* Direct, Calm Floating Warm-Paper Input */}
      <div className="flex items-center gap-3 rounded-2xl border border-[rgba(31,27,22,0.14)] bg-[#fdfbf7] px-4 py-3 shadow-[0_2px_6px_rgba(31,27,22,0.04),0_14px_30px_-16px_rgba(92,74,54,0.16)] transition-all duration-200 focus-within:border-[var(--accent-copper)]/65 focus-within:shadow-[0_4px_12px_rgba(31,27,22,0.06),0_20px_40px_-16px_rgba(154,90,46,0.20)] hover:border-[rgba(31,27,22,0.24)] sm:px-5 sm:py-3.5">
        <SearchIcon className="h-[19px] w-[19px] shrink-0 text-[var(--ink-muted)]" />
        <div className="relative min-w-0 flex-1">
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
            setInputFocused(true);
            prewarmSearchIndex(true);
            ensureIndexReady();
            if (query.trim().length > 0) {
              setIsOpen(true);
            }
          }}
          onBlur={() => setInputFocused(false)}
          onMouseEnter={() => prewarmSearchIndex(true)}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            ensureIndexReady();
            setIsOpen(val.trim().length > 0);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder=""
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-[16px] leading-normal text-[var(--ink-primary)] focus:outline-none"
        />
        {query.length === 0 && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 flex items-center overflow-hidden text-[16px] text-[var(--ink-muted)]"
          >
            <span
              key={placeholderTick}
              className={reducedMotion ? undefined : "home-placeholder-turn"}
            >
              {placeholder}
            </span>
          </span>
        )}
        </div>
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

    </div>
  );
}
