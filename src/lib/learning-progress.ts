import type { DatasetKey } from "@/types";
import { loadSavedDecks } from "./custom-decks";

export interface RecentLearningEntry {
  path: string;
  labelZh: string;
  labelEn: string;
  kind: "vocab" | "phrases" | "reading" | "studio";
  updatedAt: number;
}

const RECENT_KEY = "pep_words_recent_learning_v1";
const FAVORITES_KEY_PREFIX = "pep_vocab_favorites_v2";
const DATASETS: DatasetKey[] = ["pep-3-1", "pep-3-2", "primary-school", "middle-school"];

export function recordRecentLearning(entry: Omit<RecentLearningEntry, "updatedAt">) {
  if (typeof window === "undefined") return;
  try {
    const payload: RecentLearningEntry = {
      ...entry,
      updatedAt: Date.now(),
    };
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadRecentLearning(): RecentLearningEntry | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RecentLearningEntry;
    if (!parsed || typeof parsed.path !== "string") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getLearningSummaryStats(): {
  totalFavorites: number;
  favoritesByTrack: Record<DatasetKey, number>;
  customDeckCount: number;
} {
  const favoritesByTrack: Record<DatasetKey, number> = {
    "pep-3-1": 0,
    "pep-3-2": 0,
    "primary-school": 0,
    "middle-school": 0,
  };

  if (typeof window === "undefined") {
    return { totalFavorites: 0, favoritesByTrack, customDeckCount: 0 };
  }

  let totalFavorites = 0;
  for (const ds of DATASETS) {
    try {
      const raw = window.localStorage.getItem(`${FAVORITES_KEY_PREFIX}:${ds}`);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          favoritesByTrack[ds] = arr.length;
          totalFavorites += arr.length;
        }
      }
    } catch {
      // Ignore malformed localStorage
    }
  }

  const customDeckCount = loadSavedDecks().length;
  return { totalFavorites, favoritesByTrack, customDeckCount };
}
