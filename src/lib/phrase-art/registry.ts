/**
 * Decoupled SVG art lookup registry.
 * Pure phrase data lives in src/data/phrase-packs/; procedural SVG builders live here.
 * Cards without a registered SVG builder gracefully render a typographic fallback card.
 */

import { XIAXUE_LOOK_ART_BUILDERS } from "@/lib/xiaxue-look-cards";
import { XIAXUE_TAKE_ART_BUILDERS } from "@/lib/xiaxue-take-cards";
import type { PhraseCardData } from "@/data/phrase-packs/types";

export type PhraseSvgBuilder = (prefix: string) => string;

export const PHRASE_ART_BUILDERS: Readonly<Record<string, PhraseSvgBuilder>> = {
  ...XIAXUE_LOOK_ART_BUILDERS,
  ...XIAXUE_TAKE_ART_BUILDERS,
};

export function resolveArtId(card: Pick<PhraseCardData, "id" | "art">): string | undefined {
  if (card.art?.kind === "typographic") return undefined;
  if (card.art?.kind === "xiaxue-svg") return card.art.artId;
  return card.id;
}

export function getPhraseArtBuilder(
  card: Pick<PhraseCardData, "id" | "art">,
): PhraseSvgBuilder | undefined {
  const artId = resolveArtId(card);
  if (!artId) return undefined;
  return PHRASE_ART_BUILDERS[artId];
}

export function hasPhraseArt(card: Pick<PhraseCardData, "id" | "art">): boolean {
  return getPhraseArtBuilder(card) !== undefined;
}

export function getRegisteredArtIds(): string[] {
  return Object.keys(PHRASE_ART_BUILDERS);
}
