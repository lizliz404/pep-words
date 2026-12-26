/**
 * Central declarative phrase-pack registry.
 *
 * Adding a new git-tracked verb pack is a 2-file, 1-line change:
 *   1. Create src/data/phrase-packs/packs/<verb>.ts
 *   2. Import and add it to BASELINE_PHRASE_PACKS below.
 * Zero changes to display/lesson UI components are required.
 */

import { LOOK_PHRASE_PACK } from "./packs/look.ts";
import { TAKE_PHRASE_PACK } from "./packs/take.ts";
import { GET_PHRASE_PACK } from "./packs/get.ts";
import type {
  PhraseCardData,
  PhrasePack,
  PhrasePackOverlay,
  PhraseValidationIssue,
  ResolvedPhraseCard,
  ResolvedPhrasePack,
} from "./types.ts";

export const BASELINE_PHRASE_PACKS: readonly PhrasePack[] = [
  LOOK_PHRASE_PACK,
  TAKE_PHRASE_PACK,
  GET_PHRASE_PACK,
].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

const BASELINE_PACK_MAP = new Map<string, PhrasePack>(
  BASELINE_PHRASE_PACKS.map((pack) => [pack.id, pack]),
);

const PACK_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function getBaselinePacks(): readonly PhrasePack[] {
  return BASELINE_PHRASE_PACKS;
}

export function getBaselinePack(packId: string | null | undefined): PhrasePack | undefined {
  if (!packId) return undefined;
  return BASELINE_PACK_MAP.get(packId.toLowerCase());
}

export function getDefaultPackId(): string {
  return BASELINE_PHRASE_PACKS[0]?.id ?? "";
}

export function createEmptyOverlay(): PhrasePackOverlay {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    packs: {},
    customPacks: [],
  };
}

function applyCardOrder<T extends { id: string }>(cards: T[], explicitOrder?: string[]): T[] {
  if (!explicitOrder || explicitOrder.length === 0) return cards;
  const orderIndex = new Map(explicitOrder.map((id, idx) => [id, idx]));
  return [...cards].sort((a, b) => {
    const ai = orderIndex.get(a.id);
    const bi = orderIndex.get(b.id);
    if (ai !== undefined && bi !== undefined) return ai - bi;
    if (ai !== undefined) return -1;
    if (bi !== undefined) return 1;
    return 0;
  });
}

function mergeCard(
  base: PhraseCardData,
  source: "baseline" | "custom",
  patch?: Partial<Omit<PhraseCardData, "id">>,
  isDeleted = false,
): ResolvedPhraseCard {
  const hasPatch = Boolean(patch && Object.keys(patch).length > 0);
  const merged: PhraseCardData = hasPatch ? { ...base, ...patch, id: base.id } : base;
  return {
    ...merged,
    source: source === "custom" ? "custom" : hasPatch ? "edited" : "baseline",
    isHidden: Boolean(merged.hidden),
    hasPatch,
    isDeleted,
  };
}

export function resolvePack(
  basePack: PhrasePack,
  overlay?: PhrasePackOverlay | null,
  packSource: "baseline" | "custom" = "baseline",
): ResolvedPhrasePack {
  const packPatch = overlay?.packs?.[basePack.id];
  const deletedSet = new Set(packPatch?.deletedCardIds ?? []);
  const cardPatches = packPatch?.cardPatches ?? {};
  const addedCards = packPatch?.addedCards ?? [];

  const resolvedBaseline = basePack.cards.map((card) =>
    mergeCard(card, packSource, cardPatches[card.id], deletedSet.has(card.id)),
  );
  const resolvedAdded = addedCards.map((card) =>
    mergeCard(card, "custom", cardPatches[card.id], deletedSet.has(card.id)),
  );

  const orderedAll = applyCardOrder([...resolvedBaseline, ...resolvedAdded], packPatch?.cardOrder);
  const visibleCards = orderedAll.filter((c) => !c.isDeleted && !c.isHidden);

  const modifiedCardCount = orderedAll.filter((c) => c.source === "edited" || c.isDeleted).length;
  const addedCardCount = resolvedAdded.filter((c) => !c.isDeleted).length;
  const hiddenCardCount = orderedAll.filter((c) => !c.isDeleted && c.isHidden).length;
  const hasMetaPatch = Boolean(packPatch?.meta && Object.keys(packPatch.meta).length > 0);
  const hasOrderOverride = Boolean(packPatch?.cardOrder && packPatch.cardOrder.length > 0);
  const hasNoteOverride = Boolean(packPatch?.recognitionNote);
  const hasOverrides =
    packSource === "custom" ||
    modifiedCardCount > 0 ||
    addedCardCount > 0 ||
    hasMetaPatch ||
    hasOrderOverride ||
    hasNoteOverride ||
    Boolean(packPatch?.hidden);

  return {
    id: basePack.id,
    headword: packPatch?.meta?.headword ?? basePack.headword,
    tabZh: packPatch?.meta?.tabZh ?? basePack.tabZh,
    tabEn: packPatch?.meta?.tabEn ?? basePack.tabEn,
    subtitleZh: packPatch?.meta?.subtitleZh ?? basePack.subtitleZh,
    subtitleEn: packPatch?.meta?.subtitleEn ?? basePack.subtitleEn,
    ariaListLabel: packPatch?.meta?.ariaListLabel ?? basePack.ariaListLabel,
    printTitleZh: packPatch?.meta?.printTitleZh ?? basePack.printTitleZh,
    printTitleEn: packPatch?.meta?.printTitleEn ?? basePack.printTitleEn,
    accentColor: packPatch?.meta?.accentColor ?? basePack.accentColor,
    order: packPatch?.order ?? basePack.order,
    cards: visibleCards,
    allCards: orderedAll,
    recognitionNote: packPatch?.recognitionNote ?? basePack.recognitionNote,
    source: packSource === "custom" ? "custom" : hasOverrides ? "edited" : "baseline",
    isPackHidden: Boolean(packPatch?.hidden),
    modifiedCardCount,
    addedCardCount,
    hiddenCardCount,
    hasOverrides,
  };
}

export function resolveAllPacks(
  overlay?: PhrasePackOverlay | null,
  options?: { includeHiddenPacks?: boolean },
): ResolvedPhrasePack[] {
  const baseline = BASELINE_PHRASE_PACKS.map((pack) => resolvePack(pack, overlay, "baseline"));
  const custom = (overlay?.customPacks ?? [])
    .filter((pack) => !BASELINE_PACK_MAP.has(pack.id))
    .map((pack) => resolvePack(pack, overlay, "custom"));

  const combined = [...baseline, ...custom].sort(
    (a, b) => (a.order ?? 999) - (b.order ?? 999),
  );
  if (options?.includeHiddenPacks) return combined;
  return combined.filter((pack) => !pack.isPackHidden);
}

/**
 * Pure schema validator shared by audit scripts and JSON import checks.
 */
export function validatePhrasePacks(
  packs: readonly PhrasePack[],
  knownArtIds?: ReadonlySet<string>,
): PhraseValidationIssue[] {
  const issues: PhraseValidationIssue[] = [];
  const seenPackIds = new Set<string>();
  const seenCardIdsGlobal = new Map<string, string>();

  const requiredPackFields: (keyof PhrasePack)[] = [
    "id",
    "headword",
    "tabZh",
    "tabEn",
    "subtitleZh",
    "subtitleEn",
    "ariaListLabel",
    "printTitleZh",
    "printTitleEn",
  ];

  const requiredCardFields: (keyof PhraseCardData)[] = [
    "id",
    "word",
    "ipa",
    "zh",
    "tip",
    "scene",
  ];

  for (const pack of packs) {
    if (!pack.id || !PACK_ID_PATTERN.test(pack.id)) {
      issues.push({
        severity: "error",
        packId: pack.id || "(empty)",
        code: "invalid-pack-id",
        message: `Pack ID "${pack.id}" must be lowercase kebab-case.`,
      });
    }

    if (seenPackIds.has(pack.id)) {
      issues.push({
        severity: "error",
        packId: pack.id,
        code: "duplicate-pack-id",
        message: `Duplicate pack ID "${pack.id}".`,
      });
    }
    seenPackIds.add(pack.id);

    for (const field of requiredPackFields) {
      const value = pack[field];
      if (typeof value !== "string" || value.trim().length === 0) {
        issues.push({
          severity: "error",
          packId: pack.id,
          code: "missing-field",
          message: `Pack "${pack.id}" is missing required field "${field}".`,
        });
      }
    }

    if (!Array.isArray(pack.cards) || pack.cards.length === 0) {
      issues.push({
        severity: "warning",
        packId: pack.id,
        code: "empty-pack",
        message: `Pack "${pack.id}" has no cards.`,
      });
      continue;
    }

    const seenWords = new Map<string, string[]>();

    for (const card of pack.cards) {
      for (const field of requiredCardFields) {
        const value = card[field];
        if (typeof value !== "string" || value.trim().length === 0) {
          issues.push({
            severity: "error",
            packId: pack.id,
            cardId: card.id,
            code: "missing-field",
            message: `Card "${card.id || "(missing id)"}" in "${pack.id}" is missing "${field}".`,
          });
        }
      }

      if (card.id) {
        const existingPack = seenCardIdsGlobal.get(card.id);
        if (existingPack) {
          issues.push({
            severity: "error",
            packId: pack.id,
            cardId: card.id,
            code: "duplicate-card-id",
            message: `Duplicate card ID "${card.id}" (already registered in "${existingPack}").`,
          });
        } else {
          seenCardIdsGlobal.set(card.id, pack.id);
        }
      }

      const normWord = card.word?.trim().toLowerCase();
      if (normWord) {
        const list = seenWords.get(normWord) ?? [];
        list.push(card.id);
        seenWords.set(normWord, list);
      }

      if (knownArtIds && card.art?.kind === "mochi-svg" && !knownArtIds.has(card.art.artId)) {
        issues.push({
          severity: "warning",
          packId: pack.id,
          cardId: card.id,
          code: "missing-art-ref",
          message: `Card "${card.id}" references missing Mochi SVG artId "${card.art.artId}" (will use typographic fallback).`,
        });
      }
    }

    seenWords.forEach((ids, word) => {
      if (ids.length > 1) {
        issues.push({
          severity: "warning",
          packId: pack.id,
          code: "duplicate-word-notice",
          message: `Polysemy / duplicate word "${word}" appears in cards: ${ids.join(", ")}.`,
        });
      }
    });
  }

  return issues;
}
