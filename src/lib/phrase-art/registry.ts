/**
 * Decoupled, code-split SVG art lookup registry.
 * Pure phrase data lives in src/data/phrase-packs/; heavy procedural SVG builders
 * are loaded dynamically per verb pack so the initial homepage bundle stays tiny.
 */

import type { PhraseCardData } from "@/data/phrase-packs/types";

export type PhraseSvgBuilder = (prefix: string) => string;

type ArtPackKey = "look" | "take" | "get";

const loadedBuilders: Record<string, PhraseSvgBuilder> = {};
const packLoadPromises: Partial<Record<ArtPackKey, Promise<void>>> = {};

function inferArtPack(artId: string): ArtPackKey | null {
  if (artId.startsWith("look-") || artId === "look") return "look";
  if (artId.startsWith("take-") || artId === "take") return "take";
  if (artId.startsWith("get-") || artId === "get") return "get";
  return null;
}

export function resolveArtId(card: Pick<PhraseCardData, "id" | "art">): string | undefined {
  if (card.art?.kind === "typographic") return undefined;
  if (card.art?.kind === "mochi-svg") return card.art.artId;
  return card.id;
}

export function getCachedPhraseArtBuilder(
  card: Pick<PhraseCardData, "id" | "art">,
): PhraseSvgBuilder | undefined {
  const artId = resolveArtId(card);
  if (!artId) return undefined;
  return loadedBuilders[artId];
}

export function loadArtPack(packKey: ArtPackKey): Promise<void> {
  const existing = packLoadPromises[packKey];
  if (existing) return existing;

  let p: Promise<void>;
  if (packKey === "look") {
    p = import("@/lib/mochi-look-cards").then((mod) => {
      Object.assign(loadedBuilders, mod.MOCHI_LOOK_ART_BUILDERS);
    });
  } else if (packKey === "take") {
    p = import("@/lib/mochi-take-cards").then((mod) => {
      Object.assign(loadedBuilders, mod.MOCHI_TAKE_ART_BUILDERS);
    });
  } else {
    p = import("@/lib/sumi-get-cards").then((mod) => {
      Object.assign(loadedBuilders, mod.SUMI_GET_ART_BUILDERS);
    });
  }

  packLoadPromises[packKey] = p;
  return p;
}

export async function loadPhraseArtBuilder(
  card: Pick<PhraseCardData, "id" | "art">,
): Promise<PhraseSvgBuilder | undefined> {
  const artId = resolveArtId(card);
  if (!artId) return undefined;
  if (loadedBuilders[artId]) return loadedBuilders[artId];

  const packKey = inferArtPack(artId);
  if (packKey) {
    await loadArtPack(packKey);
    return loadedBuilders[artId];
  }

  await Promise.all([loadArtPack("look"), loadArtPack("take"), loadArtPack("get")]);
  return loadedBuilders[artId];
}
