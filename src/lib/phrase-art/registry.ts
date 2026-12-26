/**
 * Decoupled SVG art lookup registry.
 * Pure phrase data lives in src/data/phrase-packs/; procedural SVG builders live here.
 * Cards without a registered SVG builder gracefully render a typographic fallback card.
 */

import { MOCHI_LOOK_ART_BUILDERS } from "@/lib/mochi-look-cards";
import { MOCHI_TAKE_ART_BUILDERS } from "@/lib/mochi-take-cards";
import { SUMI_GET_ART_BUILDERS } from "@/lib/sumi-get-cards";
import type { PhraseCardData } from "@/data/phrase-packs/types";

export type PhraseSvgBuilder = (prefix: string) => string;

export const PHRASE_ART_BUILDERS: Readonly<Record<string, PhraseSvgBuilder>> = {
  ...MOCHI_LOOK_ART_BUILDERS,
  ...MOCHI_TAKE_ART_BUILDERS,
  ...SUMI_GET_ART_BUILDERS,
};

export function resolveArtId(card: Pick<PhraseCardData, "id" | "art">): string | undefined {
  if (card.art?.kind === "typographic") return undefined;
  if (card.art?.kind === "mochi-svg") return card.art.artId;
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
