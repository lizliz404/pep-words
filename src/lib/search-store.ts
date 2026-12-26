import { loadDatasetWords } from "@/content";
import { resolveAllPacks } from "@/data/phrase-packs/registry";
import { loadPhraseOverlay } from "@/lib/phrase-packs/overlay-store";
import {
  buildSearchIndex,
  type SearchEntry,
  type SearchIndex,
} from "@/lib/search-engine";
import type { DatasetKey, Word } from "@/types";

const RECENT_SEARCH_KEY = "pep_words_recent_searches_v1";
const MAX_RECENT_SEARCHES = 8;

const TRACK_META: Record<
  DatasetKey,
  { zh: string; en: string; scope: "pep-3" | "primary-school" | "middle-school" }
> = {
  "pep-3-1": { zh: "新三上", en: "PEP 3A", scope: "pep-3" },
  "pep-3-2": { zh: "新三下", en: "PEP 3B", scope: "pep-3" },
  "primary-school": { zh: "小学", en: "Primary", scope: "primary-school" },
  "middle-school": { zh: "初中", en: "Middle", scope: "middle-school" },
};

let cachedVocabEntries: SearchEntry[] | null = null;
let vocabLoadPromise: Promise<SearchEntry[]> | null = null;
let cachedCombinedIndex: SearchIndex | null = null;
let idleScheduled = false;

export function buildPhraseEntries(): SearchEntry[] {
  const packs = resolveAllPacks(loadPhraseOverlay());
  const entries: SearchEntry[] = [];

  for (const pack of packs) {
    for (const card of pack.cards) {
      if (card.hidden) continue;
      entries.push({
        id: `phrase:${pack.id}:${card.id}`,
        kind: "phrase",
        scope: "phrase",
        packId: pack.id,
        word: card.word,
        phonetic: card.ipa,
        meaning: card.zh,
        tip: card.tip,
        tags: card.tags,
        exampleEn: card.examples?.[0]?.en,
        exampleCn: card.examples?.[0]?.zh,
        badgeZh: `短语 · ${pack.headword}`,
        badgeEn: `Phrase · ${pack.headword}`,
        accentColor: pack.accentColor,
        targetPath: `/phrases/${encodeURIComponent(pack.id)}?focus=${encodeURIComponent(card.id)}`,
      });
    }
  }

  return entries;
}

function mapWordToEntry(track: DatasetKey, w: Word): SearchEntry {
  const meta = TRACK_META[track];
  const unitMatch = w.letter?.match(/unit\s*(\d+)/i);
  const unitNum = unitMatch ? Number(unitMatch[1]) : undefined;
  const unitSuffix = unitNum ? ` U${unitNum}` : "";
  const queryPart = unitNum
    ? `?q=${encodeURIComponent(w.word)}&unit=${encodeURIComponent(w.letter)}`
    : `?q=${encodeURIComponent(w.word)}`;

  return {
    id: `${track}:${w.id}`,
    kind: "word",
    scope: meta.scope,
    track,
    word: w.word,
    phonetic: w.phonetic,
    pos: w.pos,
    meaning: w.meaning,
    unitLabel: unitNum ? `U${unitNum}` : undefined,
    unitNum,
    exampleEn: w.exampleEn,
    exampleCn: w.exampleCn,
    badgeZh: `${meta.zh}${unitSuffix}`,
    badgeEn: `${meta.en}${unitSuffix}`,
    targetPath: `/vocab/${track}${queryPart}`,
  };
}

export function loadAllVocabEntries(): Promise<SearchEntry[]> {
  if (cachedVocabEntries) return Promise.resolve(cachedVocabEntries);
  if (vocabLoadPromise) return vocabLoadPromise;

  const tracks: DatasetKey[] = ["pep-3-1", "pep-3-2", "primary-school", "middle-school"];
  vocabLoadPromise = Promise.all(
    tracks.map(async (track) => {
      const words = await loadDatasetWords(track);
      return words.map((w) => mapWordToEntry(track, w));
    }),
  ).then((lists) => {
    cachedVocabEntries = lists.flat();
    cachedCombinedIndex = buildSearchIndex([
      ...buildPhraseEntries(),
      ...cachedVocabEntries,
    ]);
    return cachedVocabEntries;
  });

  return vocabLoadPromise;
}

/**
 * Returns the best available index right now (instant phrase index before vocab finishes,
 * full 4,480+ index once prewarmed).
 */
export function getCurrentSearchIndex(): { index: SearchIndex; ready: boolean } {
  if (cachedCombinedIndex) {
    return { index: cachedCombinedIndex, ready: true };
  }
  return {
    index: buildSearchIndex(buildPhraseEntries()),
    ready: false,
  };
}

/**
 * Prewarm the full 4,480+ word index immediately (on hover/focus) or on browser idle.
 */
export function prewarmSearchIndex(immediate = false): void {
  if (cachedCombinedIndex) return;
  if (immediate) {
    void loadAllVocabEntries();
    return;
  }
  if (idleScheduled || typeof window === "undefined") return;
  idleScheduled = true;

  const run = () => {
    void loadAllVocabEntries();
  };

  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void;
  };
  if (typeof win.requestIdleCallback === "function") {
    win.requestIdleCallback(run, { timeout: 1500 });
  } else {
    globalThis.setTimeout(run, 600);
  }
}

/**
 * Recent search history (localStorage persisted).
 */
export function loadRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCH_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

export function saveRecentSearch(query: string): string[] {
  const q = query.trim();
  if (!q || typeof window === "undefined") return loadRecentSearches();
  const prev = loadRecentSearches().filter((item) => item.toLowerCase() !== q.toLowerCase());
  const next = [q, ...prev].slice(0, MAX_RECENT_SEARCHES);
  try {
    window.localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function removeRecentSearch(query: string): string[] {
  const next = loadRecentSearches().filter((item) => item !== query);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }
  return next;
}

export function clearRecentSearches(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(RECENT_SEARCH_KEY);
  } catch {
    // Ignore
  }
}
