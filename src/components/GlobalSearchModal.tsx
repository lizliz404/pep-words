import {
  ArrowRightIcon,
  CloseIcon,
  SearchIcon,
  SparklesIcon,
  VolumeIcon,
} from "@/components/Icons";
import { loadDatasetWords } from "@/content";
import { resolveAllPacks } from "@/data/phrase-packs/registry";
import { playWordAudio } from "@/lib/audio";
import { loadPhraseOverlay } from "@/lib/phrase-packs/overlay-store";
import type { DatasetKey, Locale, Word } from "@/types";
import { useEffect, useMemo, useRef, useState } from "react";

interface GlobalSearchModalProps {
  open: boolean;
  initialQuery?: string;
  locale: Locale;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

interface SearchHit {
  id: string;
  kind: "phrase" | "word";
  word: string;
  phonetic?: string;
  meaning: string;
  badgeZh: string;
  badgeEn: string;
  targetPath: string;
}

const TRACK_META: Record<DatasetKey, { zh: string; en: string }> = {
  "pep-3-1": { zh: "新版三上", en: "PEP 3A" },
  "pep-3-2": { zh: "新版三下", en: "PEP 3B" },
  "primary-school": { zh: "小学全册", en: "Primary" },
  "middle-school": { zh: "初中全册", en: "Middle" },
};

const QUICK_SUGGESTIONS = ["get over", "look after", "take off", "apple", "library", "起床"];

let cachedVocabHits: SearchHit[] | null = null;
let loadingVocabPromise: Promise<SearchHit[]> | null = null;

function loadAllVocabSearchIndex(): Promise<SearchHit[]> {
  if (cachedVocabHits) return Promise.resolve(cachedVocabHits);
  if (loadingVocabPromise) return loadingVocabPromise;

  const tracks: DatasetKey[] = ["pep-3-1", "pep-3-2", "primary-school", "middle-school"];
  loadingVocabPromise = Promise.all(
    tracks.map(async (track) => {
      const words: Word[] = await loadDatasetWords(track);
      const meta = TRACK_META[track];
      return words.map<SearchHit>((w) => ({
        id: `${track}:${w.id}`,
        kind: "word",
        word: w.word,
        phonetic: w.phonetic,
        meaning: w.meaning,
        badgeZh: meta.zh,
        badgeEn: meta.en,
        targetPath: `/vocab/${track}?q=${encodeURIComponent(w.word)}`,
      }));
    }),
  ).then((lists) => {
    cachedVocabHits = lists.flat();
    return cachedVocabHits;
  });

  return loadingVocabPromise;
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
  const [vocabIndex, setVocabIndex] = useState<SearchHit[]>(() => cachedVocabHits ?? []);
  const [loadingVocab, setLoadingVocab] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const phraseHits = useMemo<SearchHit[]>(() => {
    const packs = resolveAllPacks(loadPhraseOverlay());
    const items: SearchHit[] = [];
    for (const pack of packs) {
      for (const card of pack.cards) {
        if (card.hidden) continue;
        items.push({
          id: `phrase:${pack.id}:${card.id}`,
          kind: "phrase",
          word: card.word,
          phonetic: card.ipa,
          meaning: card.zh,
          badgeZh: `短语课 · ${pack.headword}`,
          badgeEn: `Phrase · ${pack.headword}`,
          targetPath: `/phrases/${encodeURIComponent(pack.id)}?focus=${encodeURIComponent(card.id)}`,
        });
      }
    }
    return items;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setQuery(initialQuery);
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);

    if (!cachedVocabHits) {
      setLoadingVocab(true);
      loadAllVocabSearchIndex()
        .then((hits) => setVocabIndex(hits))
        .catch(() => {})
        .finally(() => setLoadingVocab(false));
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, initialQuery, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return phraseHits.slice(0, 8);

    const scoreHit = (hit: SearchHit): number => {
      const w = hit.word.toLowerCase();
      const m = hit.meaning.toLowerCase();
      if (w === q) return 100;
      if (w.startsWith(q)) return 80 + (hit.kind === "phrase" ? 10 : 0);
      if (w.includes(q)) return 60 + (hit.kind === "phrase" ? 8 : 0);
      if (m.includes(q)) return 45 + (hit.kind === "phrase" ? 6 : 0);
      return 0;
    };

    const scored: Array<{ hit: SearchHit; score: number }> = [];
    const seen = new Set<string>();

    for (const hit of [...phraseHits, ...vocabIndex]) {
      const s = scoreHit(hit);
      if (s <= 0) continue;
      const dedupeKey = `${hit.kind}:${hit.word.toLowerCase()}:${hit.badgeZh}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);
      scored.push({ hit, score: s });
    }

    scored.sort((a, b) => b.score - a.score || a.hit.word.length - b.hit.word.length);
    return scored.slice(0, 20).map((x) => x.hit);
  }, [query, phraseHits, vocabIndex]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isZh ? "全局查词" : "Global Search"}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#241f1a]/40 px-4 pt-[10vh] backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-[#d6cbbb] bg-[#fbf7f0] shadow-[0_32px_90px_-30px_rgba(36,31,26,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#e5dccd] px-5 py-4">
          <SearchIcon className="h-5 w-5 text-[#7a6d5e]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isZh
                ? "搜索 4,200+ 教材单词或高频短语（如 get over / library / 起床）…"
                : "Search 4,200+ words or phrases (e.g. get over, library)…"
            }
            className="w-full bg-transparent text-base text-[#241f1a] placeholder:text-[#9c8f80] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-full px-2 py-1 text-xs font-medium text-[#7a6d5e] hover:bg-[#efe7da]"
            >
              {isZh ? "清空" : "Clear"}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={isZh ? "关闭" : "Close"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#6c6258] hover:bg-[#efe7da] hover:text-[#241f1a]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-3">
          {!query.trim() && (
            <div className="mb-3 px-2">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a7d6d]">
                {isZh ? "热门速查" : "Quick try"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-[#dfd5c6] bg-[#f4ede1] px-3 py-1 text-xs font-medium text-[#4a4138] transition hover:border-[#9c5d30]/50 hover:bg-[#fbf7f0]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#7a6d5e]">
              {loadingVocab
                ? isZh
                  ? "正在加载全量教材词库索引…"
                  : "Loading full textbook index…"
                : isZh
                  ? `未找到与「${query}」匹配的单词或短语`
                  : `No results for "${query}"`}
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((hit) => (
                <li key={hit.id}>
                  <div className="group flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 transition hover:bg-[#f2eadc]">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onNavigate(hit.targetPath);
                      }}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          hit.kind === "phrase"
                            ? "bg-[#312a22] text-[#f8f2e7]"
                            : "bg-[#e9e0d1] text-[#52483e]"
                        }`}
                      >
                        {hit.kind === "phrase" && <SparklesIcon className="h-3 w-3" />}
                        {isZh ? hit.badgeZh : hit.badgeEn}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="truncate text-[15px] font-semibold text-[#241f1a]">
                            {hit.word}
                          </span>
                          {hit.phonetic && (
                            <span className="hidden truncate text-xs text-[#8a7d6d] sm:inline">
                              {hit.phonetic}
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-[#665b50]">{hit.meaning}</p>
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => playWordAudio(hit.word)}
                        aria-label={isZh ? `朗读 ${hit.word}` : `Pronounce ${hit.word}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-[#6c6258] transition hover:border-[#d6cbbb] hover:bg-[#fbf7f0] hover:text-[#241f1a]"
                      >
                        <VolumeIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigate(hit.targetPath);
                        }}
                        aria-label={isZh ? "前往学习" : "Open"}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#8a7d6d] transition group-hover:text-[#241f1a]"
                      >
                        <ArrowRightIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#e5dccd] bg-[#f5efe4] px-5 py-2.5 text-[11px] text-[#7a6d5e]">
          <span>
            {isZh
              ? "覆盖新版三上/三下、小学 1,331 词、初中 2,895 词与高频短语课"
              : "Covers PEP 3A/3B, Primary 1,331, Middle 2,895 & Phrase Lessons"}
          </span>
          <span className="hidden sm:inline">ESC {isZh ? "关闭" : "close"}</span>
        </div>
      </div>
    </div>
  );
}
