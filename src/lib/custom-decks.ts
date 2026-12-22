import type { RouteKey, Word } from "@/types";

export interface FlashcardItem {
  id: string;
  word: string;
  phonetic?: string;
  pos?: string;
  meaning: string;
  exampleEn?: string;
  exampleCn?: string;
}

export interface CustomDeck {
  id: string;
  title: string;
  cards: FlashcardItem[];
  createdAt: number;
}

export type TermSeparator = "auto" | "tab" | "comma" | "dash" | "colon" | "equals";
export type CardSeparator = "auto" | "newline" | "semicolon";

export interface ParseResult {
  cards: FlashcardItem[];
  detectedTermSep: Exclude<TermSeparator, "auto">;
  skippedLines: number;
}

const STORAGE_KEY = "pep-words-custom-decks-v1";
const MAX_CARDS = 500;

function splitCards(raw: string, cardSep: CardSeparator): string[] {
  const normalized = raw.replace(/\r\n?/g, "\n").trim();
  if (!normalized) return [];
  if (cardSep === "semicolon") {
    return normalized
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  if (cardSep === "auto" && !normalized.includes("\n") && normalized.includes(";")) {
    return normalized
      .split(";")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return normalized
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function detectTermSep(lines: string[]): Exclude<TermSeparator, "auto"> {
  const sample = lines.slice(0, 20);
  const scores: Record<Exclude<TermSeparator, "auto">, number> = {
    tab: 0,
    dash: 0,
    colon: 0,
    equals: 0,
    comma: 0,
  };
  for (const line of sample) {
    if (line.includes("\t")) scores.tab += 3;
    if (/\s+[-–—]\s+/.test(line)) scores.dash += 2;
    if (/[:：]/.test(line)) scores.colon += 1.5;
    if (line.includes("=")) scores.equals += 1.5;
    if (/[,，]/.test(line)) scores.comma += 1;
  }
  let best: Exclude<TermSeparator, "auto"> = "tab";
  let bestScore = 0;
  (Object.keys(scores) as Array<Exclude<TermSeparator, "auto">>).forEach((key) => {
    if (scores[key] > bestScore) {
      best = key;
      bestScore = scores[key];
    }
  });
  return best;
}

function splitLine(
  line: string,
  sep: Exclude<TermSeparator, "auto">,
): [string, string, string?] | null {
  let parts: string[] = [];
  if (sep === "tab") {
    parts = line.split("\t");
  } else if (sep === "dash") {
    const match = line.match(/^(.+?)\s+[-–—]\s+(.+)$/);
    if (match) parts = [match[1], match[2]];
  } else if (sep === "colon") {
    const idx = line.search(/[:：]/);
    if (idx > 0) parts = [line.slice(0, idx), line.slice(idx + 1)];
  } else if (sep === "equals") {
    const idx = line.indexOf("=");
    if (idx > 0) parts = [line.slice(0, idx), line.slice(idx + 1)];
  } else if (sep === "comma") {
    const idx = line.search(/[,，]/);
    if (idx > 0) parts = [line.slice(0, idx), line.slice(idx + 1)];
  }
  const term = (parts[0] ?? "").trim();
  const def = (parts[1] ?? "").trim();
  const extra = (parts[2] ?? "").trim() || undefined;
  if (!term || !def) return null;
  return [term, def, extra];
}

export function parsePastedCards(
  raw: string,
  termSep: TermSeparator = "auto",
  cardSep: CardSeparator = "auto",
): ParseResult {
  const lines = splitCards(raw, cardSep);
  if (lines.length === 0) {
    return { cards: [], detectedTermSep: "tab", skippedLines: 0 };
  }
  const effectiveSep = termSep === "auto" ? detectTermSep(lines) : termSep;
  const cards: FlashcardItem[] = [];
  let skippedLines = 0;

  for (let i = 0; i < lines.length && cards.length < MAX_CARDS; i++) {
    const parsed = splitLine(lines[i], effectiveSep);
    if (!parsed) {
      skippedLines++;
      continue;
    }
    const [word, meaning, extra] = parsed;
    const isPhonetic = extra && /^\/.*\/$|^\[.*\]$/.test(extra);
    cards.push({
      id: `c-${cards.length + 1}`,
      word,
      meaning,
      phonetic: isPhonetic ? extra : undefined,
      exampleEn: !isPhonetic ? extra : undefined,
    });
  }

  return { cards, detectedTermSep: effectiveSep, skippedLines };
}

export function wordToFlashcard(word: Word): FlashcardItem {
  return {
    id: word.id,
    word: word.word,
    phonetic: word.phonetic,
    pos: word.pos,
    meaning: word.meaning,
    exampleEn: word.exampleEn,
    exampleCn: word.exampleCn,
  };
}

export function flashcardToWord(card: FlashcardItem): Word {
  return {
    id: card.id,
    word: card.word,
    phonetic: card.phonetic ?? "",
    pos: card.pos ?? "",
    meaning: card.meaning,
    letter: (card.word[0] ?? "A").toUpperCase(),
    exampleEn: card.exampleEn,
    exampleCn: card.exampleCn,
  };
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((encoded.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

interface CompactDeckPayload {
  t: string;
  c: Array<[string, string] | [string, string, string]>;
}

export function encodeDeckToParam(title: string, cards: FlashcardItem[]): string {
  const payload: CompactDeckPayload = {
    t: title.slice(0, 80),
    c: cards.slice(0, 120).map((card) =>
      card.phonetic
        ? [card.word, card.meaning, card.phonetic]
        : card.exampleEn
          ? [card.word, card.meaning, card.exampleEn]
          : [card.word, card.meaning],
    ),
  };
  return toBase64Url(JSON.stringify(payload));
}

export function decodeDeckFromParam(param: string): CustomDeck | null {
  try {
    const raw = fromBase64Url(param);
    const parsed = JSON.parse(raw) as CompactDeckPayload;
    if (!parsed || typeof parsed.t !== "string" || !Array.isArray(parsed.c)) return null;
    const cards: FlashcardItem[] = parsed.c
      .filter((row) => Array.isArray(row) && typeof row[0] === "string" && typeof row[1] === "string")
      .map((row, idx) => {
        const extra = typeof row[2] === "string" ? row[2] : undefined;
        const isPhonetic = extra && /^\/.*\/$|^\[.*\]$/.test(extra);
        return {
          id: `shared-${idx + 1}`,
          word: row[0].trim(),
          meaning: row[1].trim(),
          phonetic: isPhonetic ? extra : undefined,
          exampleEn: !isPhonetic ? extra : undefined,
        };
      })
      .filter((c) => c.word && c.meaning);
    if (cards.length === 0) return null;
    return {
      id: `shared-${Date.now()}`,
      title: parsed.t.trim() || "共享闪卡组",
      cards,
      createdAt: Date.now(),
    };
  } catch {
    return null;
  }
}

export function loadSavedDecks(): CustomDeck[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomDeck(deck: CustomDeck): CustomDeck[] {
  const existing = loadSavedDecks().filter((d) => d.id !== deck.id);
  const next = [deck, ...existing].slice(0, 30);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
  return next;
}

export function deleteCustomDeck(deckId: string): CustomDeck[] {
  const next = loadSavedDecks().filter((d) => d.id !== deckId);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function buildRouteShareUrl(
  route: RouteKey,
  params?: Record<string, string | undefined>,
): string {
  if (typeof window === "undefined") return "";
  const origin = window.location.origin;
  const search = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v) search.set(k, v);
    });
  }
  const qs = search.toString();
  return `${origin}/#/${route}${qs ? `?${qs}` : ""}`;
}

export function buildCustomDeckShareUrl(deck: Pick<CustomDeck, "title" | "cards">): string {
  const encoded = encodeDeckToParam(deck.title, deck.cards);
  return buildRouteShareUrl("custom", { deck: encoded });
}

export const SAMPLE_QUIZLET_TEXT = [
  "look at\t看向；瞧\t/lʊk æt/",
  "look for\t寻找\t/lʊk fɔː/",
  "look up\t查阅；抬头看\t/lʊk ʌp/",
  "look after\t照顾；照料\t/lʊk ˈɑːftə/",
  "look like\t看起来像\t/lʊk laɪk/",
  "look out\t小心！当心！\t/lʊk aʊt/",
  "look through\t翻看；浏览\t/lʊk θruː/",
  "look forward to\t期待；盼望\t/lʊk ˈfɔːwəd tuː/",
].join("\n");
