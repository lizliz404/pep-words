/**
 * Non-destructive localStorage overlay store for phrase packs.
 * Git-tracked baseline packs stay immutable; all edits, additions, hides,
 * soft-deletes, reorderings, and custom packs live in this reversible patch layer.
 */

import {
  BASELINE_PHRASE_PACKS,
  createEmptyOverlay,
  getBaselinePack,
  validatePhrasePacks,
} from "@/data/phrase-packs/registry";
import type {
  PhraseCardData,
  PhraseCardPatch,
  PhrasePack,
  PhrasePackOverlay,
  PhrasePackPatch,
} from "@/data/phrase-packs/types";

export const PHRASE_OVERLAY_STORAGE_KEY = "pep-words-phrase-overlay-v1";

function stamp(overlay: PhrasePackOverlay): PhrasePackOverlay {
  return {
    ...overlay,
    version: 1,
    updatedAt: new Date().toISOString(),
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeCardId(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function createPhraseId(packId: string, word: string, existingIds: Set<string>): string {
  const slug = sanitizeCardId(word) || "phrase";
  const base = `${packId}-${slug}`;
  if (!existingIds.has(base)) return base;
  let counter = 2;
  while (existingIds.has(`${base}-${counter}`)) counter += 1;
  return `${base}-${counter}`;
}

export function loadPhraseOverlay(): PhrasePackOverlay {
  if (typeof window === "undefined") return createEmptyOverlay();
  try {
    const raw = window.localStorage.getItem(PHRASE_OVERLAY_STORAGE_KEY);
    if (!raw) return createEmptyOverlay();
    const parsed = JSON.parse(raw) as unknown;
    const result = validateOverlayObject(parsed);
    return result.ok ? result.overlay : createEmptyOverlay();
  } catch {
    return createEmptyOverlay();
  }
}

export function savePhraseOverlay(overlay: PhrasePackOverlay): void {
  if (typeof window === "undefined") return;
  try {
    const isEmpty =
      Object.keys(overlay.packs).length === 0 &&
      (!overlay.customPacks || overlay.customPacks.length === 0);
    if (isEmpty) {
      window.localStorage.removeItem(PHRASE_OVERLAY_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(PHRASE_OVERLAY_STORAGE_KEY, JSON.stringify(overlay));
  } catch {
    // Ignore storage quota or private-browsing errors cleanly.
  }
}

export function countOverlayChanges(overlay: PhrasePackOverlay): number {
  const packPatchCount = Object.keys(overlay.packs).length;
  const customPackCount = overlay.customPacks?.length ?? 0;
  return packPatchCount + customPackCount;
}

function cleanupPackPatch(patch: PhrasePackPatch): PhrasePackPatch | null {
  const next: PhrasePackPatch = {};
  if (patch.meta && Object.keys(patch.meta).length > 0) next.meta = patch.meta;
  if (patch.hidden) next.hidden = true;
  if (patch.order !== undefined) next.order = patch.order;
  if (patch.cardOrder && patch.cardOrder.length > 0) next.cardOrder = patch.cardOrder;
  if (patch.cardPatches && Object.keys(patch.cardPatches).length > 0) {
    next.cardPatches = patch.cardPatches;
  }
  if (patch.addedCards && patch.addedCards.length > 0) next.addedCards = patch.addedCards;
  if (patch.deletedCardIds && patch.deletedCardIds.length > 0) {
    next.deletedCardIds = patch.deletedCardIds;
  }
  if (patch.recognitionNote) next.recognitionNote = patch.recognitionNote;
  return Object.keys(next).length > 0 ? next : null;
}

function withPackPatch(
  overlay: PhrasePackOverlay,
  packId: string,
  updater: (current: PhrasePackPatch) => PhrasePackPatch | null,
): PhrasePackOverlay {
  const current = overlay.packs[packId] ?? {};
  const nextPatch = updater(current);
  const nextPacks = { ...overlay.packs };
  if (nextPatch) {
    const cleaned = cleanupPackPatch(nextPatch);
    if (cleaned) nextPacks[packId] = cleaned;
    else delete nextPacks[packId];
  } else {
    delete nextPacks[packId];
  }
  return stamp({ ...overlay, packs: nextPacks });
}

export function patchCard(
  overlay: PhrasePackOverlay,
  packId: string,
  cardId: string,
  patch: PhraseCardPatch,
): PhrasePackOverlay {
  const baselinePack =
    getBaselinePack(packId) ?? overlay.customPacks?.find((p) => p.id === packId);
  const baseCard = baselinePack?.cards.find((c) => c.id === cardId);

  return withPackPatch(overlay, packId, (current) => {
    const addedCards = current.addedCards ?? [];
    const addedIdx = addedCards.findIndex((c) => c.id === cardId);
    if (addedIdx >= 0) {
      const nextAdded = [...addedCards];
      nextAdded[addedIdx] = { ...nextAdded[addedIdx], ...patch, id: cardId };
      return { ...current, addedCards: nextAdded };
    }

    const prevCardPatch = current.cardPatches?.[cardId] ?? {};
    const mergedPatch: PhraseCardPatch = { ...prevCardPatch, ...patch };

    // Drop patch keys that match the baseline value again so reverts stay clean.
    if (baseCard) {
      for (const key of Object.keys(mergedPatch) as (keyof PhraseCardPatch)[]) {
        if (JSON.stringify(mergedPatch[key]) === JSON.stringify(baseCard[key])) {
          delete mergedPatch[key];
        }
      }
    }

    const nextCardPatches = { ...(current.cardPatches ?? {}) };
    if (Object.keys(mergedPatch).length > 0) {
      nextCardPatches[cardId] = mergedPatch;
    } else {
      delete nextCardPatches[cardId];
    }

    return { ...current, cardPatches: nextCardPatches };
  });
}

export function addCard(
  overlay: PhrasePackOverlay,
  packId: string,
  card: PhraseCardData,
): PhrasePackOverlay {
  return withPackPatch(overlay, packId, (current) => {
    const addedCards = [...(current.addedCards ?? []), card];
    return { ...current, addedCards };
  });
}

export function toggleHideCard(
  overlay: PhrasePackOverlay,
  packId: string,
  cardId: string,
  nextHidden: boolean,
): PhrasePackOverlay {
  return patchCard(overlay, packId, cardId, { hidden: nextHidden });
}

export function removeOrSoftDeleteCard(
  overlay: PhrasePackOverlay,
  packId: string,
  cardId: string,
): PhrasePackOverlay {
  return withPackPatch(overlay, packId, (current) => {
    const addedCards = current.addedCards ?? [];
    if (addedCards.some((c) => c.id === cardId)) {
      return {
        ...current,
        addedCards: addedCards.filter((c) => c.id !== cardId),
        cardOrder: current.cardOrder?.filter((id) => id !== cardId),
      };
    }

    const deletedSet = new Set(current.deletedCardIds ?? []);
    deletedSet.add(cardId);
    return { ...current, deletedCardIds: Array.from(deletedSet) };
  });
}

export function moveCardInOrder(
  overlay: PhrasePackOverlay,
  packId: string,
  orderedCardIds: string[],
  cardId: string,
  direction: "up" | "down",
): PhrasePackOverlay {
  const idx = orderedCardIds.indexOf(cardId);
  if (idx < 0) return overlay;
  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= orderedCardIds.length) return overlay;

  const nextOrder = [...orderedCardIds];
  [nextOrder[idx], nextOrder[swapIdx]] = [nextOrder[swapIdx], nextOrder[idx]];

  return withPackPatch(overlay, packId, (current) => ({
    ...current,
    cardOrder: nextOrder,
  }));
}

export function revertCard(
  overlay: PhrasePackOverlay,
  packId: string,
  cardId: string,
): PhrasePackOverlay {
  return withPackPatch(overlay, packId, (current) => {
    const nextCardPatches = { ...(current.cardPatches ?? {}) };
    delete nextCardPatches[cardId];
    const nextDeleted = (current.deletedCardIds ?? []).filter((id) => id !== cardId);
    return {
      ...current,
      cardPatches: nextCardPatches,
      deletedCardIds: nextDeleted,
    };
  });
}

export function revertPack(overlay: PhrasePackOverlay, packId: string): PhrasePackOverlay {
  const nextPacks = { ...overlay.packs };
  delete nextPacks[packId];
  const nextCustomPacks = (overlay.customPacks ?? []).filter((p) => p.id !== packId);
  return stamp({ ...overlay, packs: nextPacks, customPacks: nextCustomPacks });
}

export function addCustomPack(overlay: PhrasePackOverlay, pack: PhrasePack): PhrasePackOverlay {
  const existing = (overlay.customPacks ?? []).filter((p) => p.id !== pack.id);
  return stamp({
    ...overlay,
    customPacks: [...existing, pack],
  });
}

export function revertAll(): PhrasePackOverlay {
  return createEmptyOverlay();
}

export function serializeOverlayJson(overlay: PhrasePackOverlay): string {
  return JSON.stringify(overlay, null, 2);
}

export function downloadOverlayJson(overlay: PhrasePackOverlay): void {
  if (typeof window === "undefined") return;
  const content = serializeOverlayJson(overlay);
  const blob = new Blob([content], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `pep-words-phrases-overlay-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function validateOverlayObject(
  input: unknown,
): { ok: true; overlay: PhrasePackOverlay } | { ok: false; error: string } {
  if (!isPlainObject(input)) {
    return { ok: false, error: "JSON root must be an object." };
  }
  if (input.version !== 1) {
    return { ok: false, error: `Unsupported overlay version: ${String(input.version)}. Expected 1.` };
  }
  if (!isPlainObject(input.packs)) {
    return { ok: false, error: "Overlay field 'packs' must be an object." };
  }
  const customPacks: PhrasePack[] = Array.isArray(input.customPacks)
    ? (input.customPacks as PhrasePack[])
    : [];

  if (customPacks.length > 0) {
    const issues = validatePhrasePacks([...BASELINE_PHRASE_PACKS, ...customPacks]).filter(
      (i) => i.severity === "error",
    );
    if (issues.length > 0) {
      return { ok: false, error: issues[0].message };
    }
  }

  return {
    ok: true,
    overlay: {
      version: 1,
      updatedAt:
        typeof input.updatedAt === "string" ? input.updatedAt : new Date().toISOString(),
      packs: input.packs as Record<string, PhrasePackPatch>,
      customPacks,
    },
  };
}

export function parseOverlayJson(
  raw: string,
): { ok: true; overlay: PhrasePackOverlay } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as unknown;
    return validateOverlayObject(parsed);
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? `Invalid JSON: ${err.message}` : "Invalid JSON.",
    };
  }
}
