import type { DatasetKey, Word } from "@/types";

export type SearchScope = "all" | "phrase" | "pep-3" | "primary-school" | "middle-school";

export type MatchReason =
  | "exact"
  | "prefix"
  | "lemma"
  | "fuzzy"
  | "meaning"
  | "unit"
  | "substring"
  | "extra";

export interface HighlightRange {
  start: number;
  end: number;
}

export interface SearchEntry {
  id: string;
  kind: "phrase" | "word";
  scope: Exclude<SearchScope, "all">;
  track?: DatasetKey;
  packId?: string;
  word: string;
  phonetic?: string;
  pos?: string;
  meaning: string;
  unitLabel?: string;
  unitNum?: number;
  exampleEn?: string;
  exampleCn?: string;
  tip?: string;
  tags?: string[];
  badgeZh: string;
  badgeEn: string;
  accentColor?: string;
  targetPath: string;
}

export interface IndexedEntry {
  entry: SearchEntry;
  order: number;
  wordLower: string;
  wordClean: string;
  wordTokens: string[];
  meaningLower: string;
  extraLower: string;
  metaTokens: Set<string>;
  firstChar: string;
  wordLen: number;
}

export interface SearchIndex {
  entries: IndexedEntry[];
  byScope: Record<SearchScope, IndexedEntry[]>;
  exactWordMap: Map<string, IndexedEntry[]>;
  builtInMs: number;
}

export interface SearchHitResult {
  entry: SearchEntry;
  score: number;
  reason: MatchReason;
  matchHint?: string;
  wordHighlights: HighlightRange[];
  meaningHighlights: HighlightRange[];
}

export interface SearchResponse {
  results: SearchHitResult[];
  totalMatched: number;
  scopeCounts: Record<SearchScope, number>;
  tookMs: number;
  normalizedTokens: string[];
}

/**
 * High-frequency K12 irregular English inflections (verbs, plurals, comparatives).
 * Maps inflected form -> one or more candidate base lemmas.
 */
const IRREGULAR_LEMMAS: Record<string, string[]> = {
  // Verbs (be / have / do / modals)
  am: ["be"],
  is: ["be"],
  are: ["be"],
  was: ["be"],
  were: ["be"],
  been: ["be"],
  being: ["be"],
  has: ["have"],
  had: ["have"],
  having: ["have"],
  does: ["do"],
  did: ["do"],
  done: ["do"],
  // Core irregular verbs
  went: ["go"],
  gone: ["go"],
  goes: ["go"],
  took: ["take"],
  taken: ["take"],
  got: ["get"],
  gotten: ["get"],
  saw: ["see"],
  seen: ["see"],
  ate: ["eat"],
  eaten: ["eat"],
  came: ["come"],
  gave: ["give"],
  given: ["give"],
  made: ["make"],
  said: ["say"],
  knew: ["know"],
  known: ["know"],
  thought: ["think"],
  found: ["find"],
  told: ["tell"],
  became: ["become"],
  left: ["leave"],
  felt: ["feel"],
  brought: ["bring"],
  began: ["begin"],
  begun: ["begin"],
  kept: ["keep"],
  held: ["hold"],
  wrote: ["write"],
  written: ["write"],
  stood: ["stand"],
  heard: ["hear"],
  met: ["meet"],
  ran: ["run"],
  paid: ["pay"],
  sat: ["sit"],
  spoke: ["speak"],
  spoken: ["speak"],
  lay: ["lie"],
  lain: ["lie"],
  led: ["lead"],
  grew: ["grow"],
  grown: ["grow"],
  lost: ["lose"],
  fell: ["fall"],
  fallen: ["fall"],
  sent: ["send"],
  built: ["build"],
  understood: ["understand"],
  drew: ["draw"],
  drawn: ["draw"],
  broke: ["break"],
  broken: ["break"],
  spent: ["spend"],
  rose: ["rise"],
  risen: ["rise"],
  drove: ["drive"],
  driven: ["drive"],
  bought: ["buy"],
  wore: ["wear"],
  worn: ["wear"],
  chose: ["choose"],
  chosen: ["choose"],
  flew: ["fly"],
  flown: ["fly"],
  forgot: ["forget"],
  forgotten: ["forget"],
  sang: ["sing"],
  sung: ["sing"],
  swam: ["swim"],
  swum: ["swim"],
  drank: ["drink"],
  drunk: ["drink"],
  slept: ["sleep"],
  caught: ["catch"],
  taught: ["teach"],
  fought: ["fight"],
  won: ["win"],
  rode: ["ride"],
  ridden: ["ride"],
  threw: ["throw"],
  thrown: ["throw"],
  blew: ["blow"],
  blown: ["blow"],
  woke: ["wake"],
  woken: ["wake"],
  stole: ["steal"],
  stolen: ["steal"],
  hid: ["hide"],
  hidden: ["hide"],
  bit: ["bite"],
  bitten: ["bite"],
  shook: ["shake"],
  shaken: ["shake"],
  froze: ["freeze"],
  frozen: ["freeze"],
  sold: ["sell"],
  meant: ["mean"],
  dealt: ["deal"],
  dug: ["dig"],
  hung: ["hang"],
  lit: ["light"],
  shot: ["shoot"],
  shone: ["shine"],
  swept: ["sweep"],
  lent: ["lend"],
  bent: ["bend"],
  fed: ["feed"],
  smelt: ["smell"],
  spelt: ["spell"],
  burnt: ["burn"],
  learnt: ["learn"],
  dreamt: ["dream"],
  forgave: ["forgive"],
  forgiven: ["forgive"],
  beaten: ["beat"],
  shown: ["show"],
  torn: ["tear"],
  sworn: ["swear"],
  born: ["bear"],
  borne: ["bear"],
  // Irregular plurals
  children: ["child"],
  men: ["man"],
  women: ["woman"],
  people: ["person"],
  mice: ["mouse"],
  teeth: ["tooth"],
  feet: ["foot"],
  geese: ["goose"],
  oxen: ["ox"],
  leaves: ["leaf"],
  knives: ["knife"],
  wives: ["wife"],
  lives: ["life"],
  wolves: ["wolf"],
  shelves: ["shelf"],
  halves: ["half"],
  thieves: ["thief"],
  loaves: ["loaf"],
  scarves: ["scarf"],
  tomatoes: ["tomato"],
  potatoes: ["potato"],
  heroes: ["hero"],
  // Irregular comparatives & superlatives
  better: ["good", "well"],
  best: ["good", "well"],
  worse: ["bad", "ill"],
  worst: ["bad", "ill"],
  more: ["much", "many"],
  most: ["much", "many"],
  less: ["little"],
  least: ["little"],
  farther: ["far"],
  farthest: ["far"],
  further: ["far"],
  furthest: ["far"],
  elder: ["old"],
  eldest: ["old"],
};

const UNIT_CN_NUMS: Record<number, string[]> = {
  1: ["一", "第一单元", "1单元", "一单元"],
  2: ["二", "第二单元", "2单元", "二单元"],
  3: ["三", "第三单元", "3单元", "三单元"],
  4: ["四", "第四单元", "4单元", "四单元"],
  5: ["五", "第五单元", "5单元", "五单元"],
  6: ["六", "第六单元", "6单元", "六单元"],
};

function isAsciiWord(s: string): boolean {
  return /^[a-z]+$/.test(s);
}

function cleanWord(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^[^a-z0-9一-鿿]+|[^a-z0-9一-鿿]+$/g, "");
}

function splitWordTokens(raw: string): string[] {
  return raw
    .toLowerCase()
    .split(/[s/().,;!?'"-]+/)
    .filter(Boolean);
}

/**
 * Return candidate base forms (excluding the token itself) for an English word.
 */
export function lemmatizeEnglish(token: string): string[] {
  const t = token.toLowerCase();
  if (t.length < 2 || !isAsciiWord(t)) return [];

  const out = new Set<string>();
  const irregular = IRREGULAR_LEMMAS[t];
  if (irregular) {
    for (const base of irregular) out.add(base);
  }

  // -ies -> -y (studies -> study, libraries -> library)
  if (t.length > 4 && t.endsWith("ies")) {
    out.add(t.slice(0, -3) + "y");
  }
  // -ied -> -y (studied -> study, tried -> try)
  if (t.length > 4 && t.endsWith("ied")) {
    out.add(t.slice(0, -3) + "y");
  }
  // -ier / -iest -> -y (happier -> happy, busiest -> busy)
  if (t.length > 4 && t.endsWith("ier")) {
    out.add(t.slice(0, -3) + "y");
  }
  if (t.length > 5 && t.endsWith("iest")) {
    out.add(t.slice(0, -4) + "y");
  }
  // -ves -> -f / -fe
  if (t.length > 4 && t.endsWith("ves")) {
    out.add(t.slice(0, -3) + "f");
    out.add(t.slice(0, -3) + "fe");
  }
  // -es -> "" (boxes -> box, watches -> watch)
  if (t.length > 3 && t.endsWith("es")) {
    out.add(t.slice(0, -2));
    out.add(t.slice(0, -1));
  }
  // -s -> "" (apples -> apple, runs -> run)
  if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss")) {
    out.add(t.slice(0, -1));
  }
  // -ing -> "", +e, undouble consonant (running -> run, making -> make, playing -> play)
  if (t.length > 5 && t.endsWith("ing")) {
    const stem = t.slice(0, -3);
    out.add(stem);
    out.add(stem + "e");
    if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      out.add(stem.slice(0, -1));
    }
    if (stem.endsWith("y")) {
      out.add(stem.slice(0, -1) + "ie");
    }
  }
  // -ed -> "", +e, undouble consonant (stopped -> stop, liked -> like, played -> play)
  if (t.length > 4 && t.endsWith("ed")) {
    const stem = t.slice(0, -2);
    out.add(stem);
    out.add(stem + "e");
    if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      out.add(stem.slice(0, -1));
    }
  }
  // -er / -est -> "", +e, undouble (bigger -> big, nicer -> nice, faster -> fast)
  if (t.length > 4 && t.endsWith("er")) {
    const stem = t.slice(0, -2);
    out.add(stem);
    out.add(stem + "e");
    if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      out.add(stem.slice(0, -1));
    }
  }
  if (t.length > 5 && t.endsWith("est")) {
    const stem = t.slice(0, -3);
    out.add(stem);
    out.add(stem + "e");
    if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      out.add(stem.slice(0, -1));
    }
  }
  // -ily -> -y, -ly -> "" (happily -> happy, quickly -> quick)
  if (t.length > 5 && t.endsWith("ily")) {
    out.add(t.slice(0, -3) + "y");
  } else if (t.length > 4 && t.endsWith("ly")) {
    out.add(t.slice(0, -2));
  }

  out.delete(t);
  return Array.from(out);
}

/**
 * Optimal String Alignment (Damerau-Levenshtein) distance with fast early-exit bound.
 * Returns maxDist + 1 if distance exceeds maxDist.
 */
const _dlBuf0 = new Uint8Array(64);
const _dlBuf1 = new Uint8Array(64);
const _dlBuf2 = new Uint8Array(64);

export function boundedDamerauDistance(a: string, b: string, maxDist: number): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > maxDist) return maxDist + 1;
  if (a === b) return 0;
  if (m === 0) return n <= maxDist ? n : maxDist + 1;
  if (n === 0) return m <= maxDist ? m : maxDist + 1;

  // Reuse module-level scratch buffers for short words to eliminate per-call allocations
  let prev2 = n < 64 ? _dlBuf0 : new Uint8Array(n + 1);
  let prev = n < 64 ? _dlBuf1 : new Uint8Array(n + 1);
  let curr = n < 64 ? _dlBuf2 : new Uint8Array(n + 1);

  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    const ai = a.charCodeAt(i - 1);

    for (let j = 1; j <= n; j++) {
      const cost = ai === b.charCodeAt(j - 1) ? 0 : 1;
      let val = prev[j] + 1; // deletion
      const ins = curr[j - 1] + 1; // insertion
      if (ins < val) val = ins;
      const sub = prev[j - 1] + cost; // substitution
      if (sub < val) val = sub;

      // Adjacent transposition
      if (
        i > 1 &&
        j > 1 &&
        ai === b.charCodeAt(j - 2) &&
        a.charCodeAt(i - 2) === b.charCodeAt(j - 1)
      ) {
        const trans = prev2[j - 2] + 1;
        if (trans < val) val = trans;
      }

      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }

    if (rowMin > maxDist) return maxDist + 1;

    const tmp = prev2;
    prev2 = prev;
    prev = curr;
    curr = tmp;
  }

  return prev[n] <= maxDist ? prev[n] : maxDist + 1;
}

function maxFuzzyDistance(len: number): number {
  if (len < 4) return 0;
  if (len <= 6) return 1;
  return 2;
}

function buildMetaTokens(entry: SearchEntry): Set<string> {
  const set = new Set<string>();
  const add = (s: string) => set.add(s.toLowerCase());

  if (entry.kind === "phrase") {
    add("短语");
    add("短语课");
    add("短语卡");
    add("phrase");
    add("phrases");
    if (entry.packId) add(entry.packId);
  }

  if (entry.track === "pep-3-1") {
    for (const alias of ["三上", "新三上", "新版三上", "三年级上", "三年级上册", "3a", "pep3a", "pep-3-1", "小学"]) {
      add(alias);
    }
  } else if (entry.track === "pep-3-2") {
    for (const alias of ["三下", "新三下", "新版三下", "三年级下", "三年级下册", "3b", "pep3b", "pep-3-2", "小学"]) {
      add(alias);
    }
  } else if (entry.track === "primary-school") {
    for (const alias of ["小学", "小学全册", "primary", "3-6", "3-6年级"]) {
      add(alias);
    }
  } else if (entry.track === "middle-school") {
    for (const alias of ["初中", "初中全册", "middle", "7-9", "7-9年级"]) {
      add(alias);
    }
  }

  if (entry.unitNum && entry.unitNum >= 1 && entry.unitNum <= 12) {
    add(`u${entry.unitNum}`);
    add(`unit${entry.unitNum}`);
    const cn = UNIT_CN_NUMS[entry.unitNum];
    if (cn) {
      for (const alias of cn) add(alias);
    }
  }

  if (entry.pos) {
    for (const p of entry.pos.toLowerCase().split(/[\s./,;]+/)) {
      if (p) add(p);
    }
  }

  return set;
}

export function buildSearchIndex(entries: SearchEntry[]): SearchIndex {
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  const indexed: IndexedEntry[] = new Array(entries.length);
  const byScope: Record<SearchScope, IndexedEntry[]> = {
    all: [],
    phrase: [],
    "pep-3": [],
    "primary-school": [],
    "middle-school": [],
  };
  const exactWordMap = new Map<string, IndexedEntry[]>();

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const wordLower = entry.word.toLowerCase();
    const wordClean = cleanWord(entry.word);
    const wordTokens = splitWordTokens(entry.word);
    const meaningLower = entry.meaning.toLowerCase();
    const extraParts = [
      entry.exampleEn ?? "",
      entry.exampleCn ?? "",
      entry.tip ?? "",
      entry.pos ?? "",
      ...(entry.tags ?? []),
    ];
    const extraLower = extraParts.join(" ").toLowerCase();

    const item: IndexedEntry = {
      entry,
      order: i,
      wordLower,
      wordClean,
      wordTokens,
      meaningLower,
      extraLower,
      metaTokens: buildMetaTokens(entry),
      firstChar: wordClean[0] ?? "",
      wordLen: wordClean.length,
    };

    indexed[i] = item;
    byScope.all.push(item);
    byScope[entry.scope].push(item);

    const existing = exactWordMap.get(wordClean);
    if (existing) {
      existing.push(item);
    } else {
      exactWordMap.set(wordClean, [item]);
    }
  }

  const t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
  return {
    entries: indexed,
    byScope,
    exactWordMap,
    builtInMs: Math.round((t1 - t0) * 100) / 100,
  };
}

/**
 * Smart query tokenizer:
 * - Normalizes "Unit 2" / "unit2" -> "u2"
 * - Splits glued grade+unit forms like "三上U2" -> ["三上", "u2"]
 */
export function tokenizeQuery(raw: string): string[] {
  const normalized = raw
    .trim()
    .toLowerCase()
    .replace(/unit\s*(\d+)/gi, " u$1 ")
    .replace(/([\u4e00-\u9fff])(u\d+)/gi, "$1 $2")
    .replace(/(u\d+)([\u4e00-\u9fff])/gi, "$1 $2");

  return normalized.split(/\s+/).filter(Boolean);
}

interface TokenScore {
  score: number;
  reason: MatchReason;
  hint?: string;
}

function scoreSingleToken(
  item: IndexedEntry,
  token: string,
  tokenLemmas: string[],
  allowFuzzy: boolean,
): TokenScore | null {
  const { wordLower, wordClean, wordTokens, meaningLower, extraLower, metaTokens } = item;

  // 1. Exact headword match
  if (wordLower === token || wordClean === token) {
    return { score: 100, reason: "exact" };
  }

  // 2. Exact word-token match inside a multi-word phrase (e.g. "over" in "get over")
  if (wordTokens.length > 1 && wordTokens.includes(token)) {
    const isFirst = wordTokens[0] === token;
    return { score: isFirst ? 92 : 86, reason: "exact" };
  }

  // 3. Lemma exact match (went -> go, libraries -> library, children -> child)
  if (tokenLemmas.length > 0) {
    for (const lemma of tokenLemmas) {
      if (wordClean === lemma || wordLower === lemma) {
        return { score: 89, reason: "lemma", hint: `← ${token}` };
      }
      if (wordTokens.length > 1 && wordTokens.includes(lemma)) {
        return { score: 81, reason: "lemma", hint: `← ${token}` };
      }
    }
  }

  // 4. Prefix match on headword or any token
  if (wordClean.startsWith(token) || wordLower.startsWith(token)) {
    const ratio = token.length / Math.max(1, wordClean.length);
    return { score: Math.round(78 + ratio * 12), reason: "prefix" };
  }
  for (let i = 1; i < wordTokens.length; i++) {
    if (wordTokens[i].startsWith(token)) {
      return { score: 74, reason: "prefix" };
    }
  }

  // 5. Grade / Unit / Track metadata match (三上, u2, 小学, 初中, 短语)
  if (metaTokens.has(token)) {
    return { score: 76, reason: "unit" };
  }

  // 6. Chinese meaning match
  const mIdx = meaningLower.indexOf(token);
  if (mIdx !== -1) {
    if (meaningLower === token) return { score: 84, reason: "meaning" };
    // Check if matches a complete semicolon/comma-separated sense
    const startsSense =
      mIdx === 0 ||
      /[；;，,、\s（(]/.test(meaningLower[mIdx - 1]);
    return { score: startsSense ? 72 : 62, reason: "meaning" };
  }

  // 7. Substring inside headword (only for tokens >= 2 chars)
  if (token.length >= 2 && wordClean.includes(token)) {
    return { score: 60, reason: "substring" };
  }

  // 8. Fuzzy Damerau-Levenshtein typo tolerance (ASCII tokens >= 4 chars)
  if (allowFuzzy && isAsciiWord(token)) {
    const maxDist = maxFuzzyDistance(token.length);
    if (maxDist > 0) {
      // Check whole clean word first
      if (Math.abs(item.wordLen - token.length) <= maxDist) {
        // Fast check: at least first or second char matches (handles transposition of first two chars)
        if (
          item.firstChar === token[0] ||
          item.firstChar === token[1] ||
          wordClean[1] === token[0]
        ) {
          const dist = boundedDamerauDistance(token, wordClean, maxDist);
          if (dist <= maxDist) {
            const score = dist === 1 ? 68 : 54;
            return { score, reason: "fuzzy", hint: `≈ ${token}` };
          }
        }
      }
      // Also check individual tokens of multi-word entries
      if (wordTokens.length > 1) {
        for (const wt of wordTokens) {
          if (Math.abs(wt.length - token.length) > maxDist) continue;
          if (wt[0] !== token[0] && wt[0] !== token[1] && wt[1] !== token[0]) continue;
          const dist = boundedDamerauDistance(token, wt, maxDist);
          if (dist <= maxDist) {
            const score = dist === 1 ? 63 : 50;
            return { score, reason: "fuzzy", hint: `≈ ${token}` };
          }
        }
      }
    }
  }

  // 9. Example sentence / tip / tags match
  if (token.length >= 2 && extraLower.includes(token)) {
    return { score: 42, reason: "extra" };
  }

  return null;
}

function findRanges(text: string, needles: string[]): HighlightRange[] {
  if (!text || needles.length === 0) return [];
  const lower = text.toLowerCase();
  const raw: HighlightRange[] = [];

  for (const needle of needles) {
    if (!needle || needle.length < 1) continue;
    let pos = 0;
    while (pos < lower.length) {
      const idx = lower.indexOf(needle, pos);
      if (idx === -1) break;
      raw.push({ start: idx, end: idx + needle.length });
      pos = idx + needle.length;
    }
  }

  if (raw.length <= 1) return raw;
  raw.sort((a, b) => a.start - b.start || b.end - a.end);
  const merged: HighlightRange[] = [raw[0]];
  for (let i = 1; i < raw.length; i++) {
    const prev = merged[merged.length - 1];
    const cur = raw[i];
    if (cur.start <= prev.end) {
      if (cur.end > prev.end) prev.end = cur.end;
    } else {
      merged.push(cur);
    }
  }
  return merged;
}

export function searchEntries(
  index: SearchIndex,
  rawQuery: string,
  options?: { scope?: SearchScope; limit?: number },
): SearchResponse {
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  const scope = options?.scope ?? "all";
  const limit = options?.limit ?? 30;
  const trimmed = rawQuery.trim();

  const emptyCounts: Record<SearchScope, number> = {
    all: 0,
    phrase: 0,
    "pep-3": 0,
    "primary-school": 0,
    "middle-school": 0,
  };

  if (!trimmed) {
    const t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
    return {
      results: [],
      totalMatched: 0,
      scopeCounts: emptyCounts,
      tookMs: Math.round((t1 - t0) * 100) / 100,
      normalizedTokens: [],
    };
  }

  const fullLower = trimmed.toLowerCase();
  const tokens = tokenizeQuery(trimmed);
  const tokenLemmas = tokens.map((tok) => lemmatizeEnglish(tok));

  // Build inflected multi-word phrase candidates (e.g. "got over" -> "get over")
  const phraseLemmaCandidates: string[] = [];
  if (tokens.length === 2 && tokenLemmas[0].length > 0) {
    for (const base of tokenLemmas[0]) {
      phraseLemmaCandidates.push(`${base} ${tokens[1]}`);
    }
  }

  const allScored: Array<{
    item: IndexedEntry;
    score: number;
    reason: MatchReason;
    matchHint?: string;
  }> = [];

  const seenPerScope = new Set<string>();
  const scopeCounts: Record<SearchScope, number> = { ...emptyCounts };

  for (let i = 0; i < index.entries.length; i++) {
    const item = index.entries[i];

    let finalScore = 0;
    let primaryReason: MatchReason = "exact";
    let matchHint: string | undefined;

    // Fast full-phrase exact / lemma / prefix match
    if (item.wordLower === fullLower || item.wordClean === fullLower) {
      finalScore = 100;
      primaryReason = "exact";
    } else if (
      phraseLemmaCandidates.length > 0 &&
      phraseLemmaCandidates.includes(item.wordLower)
    ) {
      finalScore = 95;
      primaryReason = "lemma";
      matchHint = `← ${trimmed}`;
    } else if (tokens.length === 1) {
      const ts = scoreSingleToken(item, tokens[0], tokenLemmas[0], true);
      if (!ts) continue;
      finalScore = ts.score;
      primaryReason = ts.reason;
      matchHint = ts.hint;
    } else {
      // Multi-token AND scoring
      let sum = 0;
      let matchedAll = true;
      let bestReason: MatchReason = "unit";
      let bestTokenScore = -1;

      for (let t = 0; t < tokens.length; t++) {
        const ts = scoreSingleToken(item, tokens[t], tokenLemmas[t], true);
        if (!ts) {
          matchedAll = false;
          break;
        }
        sum += ts.score;
        if (ts.score > bestTokenScore) {
          bestTokenScore = ts.score;
          bestReason = ts.reason;
        }
        if (ts.hint && !matchHint) {
          matchHint = ts.hint;
        }
      }

      if (!matchedAll) continue;
      finalScore = Math.round(sum / tokens.length);
      primaryReason = bestReason;

      // Full-query prefix bonus for multi-word phrases (e.g. "get o" -> "get over")
      if (item.wordLower.startsWith(fullLower)) {
        finalScore = Math.min(99, finalScore + 14);
        primaryReason = "prefix";
      }
    }

    // Subtle boost for illustrated phrase cards on ties / high relevance
    if (item.entry.kind === "phrase" && finalScore >= 60) {
      finalScore += 3;
    }

    const dedupeKey = `${item.entry.kind}:${item.wordLower}:${item.entry.badgeZh}`;
    if (seenPerScope.has(dedupeKey)) continue;
    seenPerScope.add(dedupeKey);

    scopeCounts.all++;
    scopeCounts[item.entry.scope]++;

    if (scope === "all" || item.entry.scope === scope) {
      allScored.push({
        item,
        score: finalScore,
        reason: primaryReason,
        matchHint,
      });
    }
  }

  // Sort: higher score first; for unit-only queries preserve curriculum order; otherwise shorter headword first
  const isPureUnitQuery =
    tokens.length > 0 &&
    allScored.length > 0 &&
    allScored.every((x) => x.reason === "unit");

  allScored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (isPureUnitQuery) return a.item.order - b.item.order;
    if (a.item.wordLen !== b.item.wordLen) return a.item.wordLen - b.item.wordLen;
    return a.item.order - b.item.order;
  });

  const sliced = allScored.slice(0, limit);
  const highlightNeedles = [
    ...tokens,
    ...tokenLemmas.flat(),
  ].filter((s) => s.length >= 1);

  const results: SearchHitResult[] = sliced.map(({ item, score, reason, matchHint }) => ({
    entry: item.entry,
    score: Math.min(100, score),
    reason,
    matchHint,
    wordHighlights: findRanges(item.entry.word, highlightNeedles),
    meaningHighlights: findRanges(item.entry.meaning, tokens),
  }));

  const t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
  return {
    results,
    totalMatched: allScored.length,
    scopeCounts,
    tookMs: Math.round((t1 - t0) * 100) / 100,
    normalizedTokens: tokens,
  };
}

/**
 * Helper for VocabularyLearner in-page search:
 * Brings lemmatization, typo tolerance, multi-token AND, and unit search to dataset views.
 */
const datasetIndexCache = new WeakMap<Word[], SearchIndex>();

export function filterDatasetWords(
  words: Word[],
  rawQuery: string,
  dataset?: DatasetKey,
): { words: Word[]; hints: Map<string, string> } {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return { words, hints: new Map() };
  }

  let idx = datasetIndexCache.get(words);
  if (!idx) {
    const scope: Exclude<SearchScope, "all"> =
      dataset === "pep-3-1" || dataset === "pep-3-2"
        ? "pep-3"
        : dataset === "middle-school"
          ? "middle-school"
          : "primary-school";

    const entries: SearchEntry[] = words.map((w) => {
      const unitMatch = w.letter?.match(/unit\s*(\d+)/i);
      const unitNum = unitMatch ? Number(unitMatch[1]) : undefined;
      return {
        id: w.id,
        kind: "word",
        scope,
        track: dataset,
        word: w.word,
        phonetic: w.phonetic,
        pos: w.pos,
        meaning: w.meaning,
        unitLabel: unitNum ? `U${unitNum}` : undefined,
        unitNum,
        exampleEn: w.exampleEn,
        exampleCn: w.exampleCn,
        badgeZh: w.letter,
        badgeEn: w.letter,
        targetPath: "",
      };
    });
    idx = buildSearchIndex(entries);
    datasetIndexCache.set(words, idx);
  }

  const wordById = new Map<string, Word>();
  for (const w of words) wordById.set(w.id, w);

  const res = searchEntries(idx, trimmed, { limit: words.length });
  const matchedWords: Word[] = [];
  const hints = new Map<string, string>();

  for (const hit of res.results) {
    const w = wordById.get(hit.entry.id);
    if (w) {
      matchedWords.push(w);
      if (hit.matchHint) {
        hints.set(w.id, hit.matchHint);
      }
    }
  }

  return { words: matchedWords, hints };
}
