/**
 * Declarative schema for PEP Words phrase packs.
 * Pure data layer: zero React, DOM, localStorage, or SVG builder imports
 * so packs can be loaded, validated, and audited in both Vite and Node.
 */

export type PhraseGrade = "primary" | "middle" | "extension";

export interface PhraseExample {
  en: string;
  zh?: string;
}

export type PhraseArtSpec =
  | {
      kind: "xiaxue-svg";
      /** Lookup key in src/lib/phrase-art/registry.ts */
      artId: string;
    }
  | {
      kind: "typographic";
      accent?: string;
      badge?: string;
    };

export interface PhraseCardData {
  /** Stable unique ID across all packs (e.g., "look-at", "take-off-plane"). */
  id: string;
  /** Target English phrase (e.g., "look at"). */
  word: string;
  /** IPA transcription. */
  ipa: string;
  /** Concise Chinese meaning. */
  zh: string;
  /** Kid-friendly memory tip shown on flip card back / print card. */
  tip: string;
  /** Scene description for accessibility alt text & audit visibility. */
  scene: string;
  /** Optional example sentences for richer cards. */
  examples?: PhraseExample[];
  /** Curriculum stage inferred from primary_school.json / middle_school.json. */
  grade?: PhraseGrade;
  /** Searchable / filterable metadata tags. */
  tags?: string[];
  /** Declarative art reference (never embeds SVG markup in data). */
  art?: PhraseArtSpec;
  /** Default visibility flag (true hides card without deleting it). */
  hidden?: boolean;
}

export interface PhraseRecognitionNoteCard {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  exampleEn?: string;
  exampleCn?: string;
  grade?: PhraseGrade;
  tags?: string[];
}

export interface PhraseRecognitionNote {
  labelZh: string;
  labelEn: string;
  card: PhraseRecognitionNoteCard;
}

export interface PhrasePackMeta {
  /** URL slug and registry key (lowercase, alphanumeric + hyphen). */
  id: string;
  /** Core anchor verb/word (e.g., "look", "take"). */
  headword: string;
  tabZh: string;
  tabEn: string;
  subtitleZh: string;
  subtitleEn: string;
  ariaListLabel: string;
  printTitleZh: string;
  printTitleEn: string;
  accentColor?: string;
  order?: number;
}

export interface PhrasePack extends PhrasePackMeta {
  cards: PhraseCardData[];
  recognitionNote?: PhraseRecognitionNote;
}

/** Partial patch applied non-destructively on top of a baseline card. */
export type PhraseCardPatch = Partial<Omit<PhraseCardData, "id">>;

export interface PhrasePackPatch {
  meta?: Partial<Omit<PhrasePackMeta, "id">>;
  hidden?: boolean;
  order?: number;
  /** Explicit card ID order; unlisted cards keep baseline order at the end. */
  cardOrder?: string[];
  cardPatches?: Record<string, PhraseCardPatch>;
  addedCards?: PhraseCardData[];
  /** Soft-deleted card IDs (reversible via revertCard / revertPack). */
  deletedCardIds?: string[];
  recognitionNote?: PhraseRecognitionNote;
}

export interface PhrasePackOverlay {
  version: 1;
  updatedAt: string;
  packs: Record<string, PhrasePackPatch>;
  customPacks?: PhrasePack[];
}

export type PhraseEntrySource = "baseline" | "edited" | "custom";

export interface ResolvedPhraseCard extends PhraseCardData {
  source: PhraseEntrySource;
  isHidden: boolean;
  hasPatch: boolean;
  isDeleted: boolean;
}

export interface ResolvedPhrasePack extends PhrasePackMeta {
  /** Visible, non-deleted cards in effective display order. */
  cards: ResolvedPhraseCard[];
  /** All cards including hidden/soft-deleted ones (used in edit/manage mode). */
  allCards: ResolvedPhraseCard[];
  recognitionNote?: PhraseRecognitionNote;
  source: PhraseEntrySource;
  isPackHidden: boolean;
  modifiedCardCount: number;
  addedCardCount: number;
  hiddenCardCount: number;
  hasOverrides: boolean;
}

export interface PhraseValidationIssue {
  severity: "error" | "warning";
  packId: string;
  cardId?: string;
  code:
    | "invalid-pack-id"
    | "missing-field"
    | "duplicate-pack-id"
    | "duplicate-card-id"
    | "duplicate-word-notice"
    | "missing-art-ref"
    | "empty-pack";
  message: string;
}
