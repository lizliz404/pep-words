#!/usr/bin/env node
/**
 * Observability & schema validator for PEP Words phrase packs.
 * Usage:
 *   node scripts/audit-phrase-packs.mjs
 *   node scripts/audit-phrase-packs.mjs --json
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BASELINE_PHRASE_PACKS, validatePhrasePacks } from "../src/data/phrase-packs/registry.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function loadWordSet(relPath) {
  const fullPath = path.join(ROOT, relPath);
  const raw = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  return new Set(
    raw
      .map((entry) => (typeof entry?.word === "string" ? entry.word.trim().toLowerCase() : ""))
      .filter(Boolean),
  );
}

/**
 * Scan src/lib/mochi-*-cards.ts for registered MOCHI_*_ART_BUILDERS keys
 * so the audit stays decoupled from SVG/browser imports and auto-discovers new art files.
 */
function discoverRegisteredArtIds() {
  const libDir = path.join(ROOT, "src/lib");
  const artIds = new Set();
  for (const file of fs.readdirSync(libDir)) {
    if (!/^(?:mochi|sumi)-.*-cards\.ts$/.test(file)) continue;
    const content = fs.readFileSync(path.join(libDir, file), "utf8");
    const blockMatch = content.match(
      /export const (?:MOCHI|SUMI)_[A-Z0-9_]+_ART_BUILDERS\s*:\s*(?:Readonly<)?Record<[\s\S]*?>>?\s*=\s*\{([\s\S]*?)\};/,
    );
    if (!blockMatch) continue;
    for (const match of blockMatch[1].matchAll(/"([^"]+)"\s*:/g)) {
      artIds.add(match[1]);
    }
  }
  return artIds;
}

function classifyK12(word, primarySet, middleSet) {
  const norm = word.trim().toLowerCase();
  const inPrimary = primarySet.has(norm);
  const inMiddle = middleSet.has(norm);
  return {
    inPrimary,
    inMiddle,
    bucket:
      inPrimary && inMiddle
        ? "both"
        : inPrimary
          ? "primary-only"
          : inMiddle
            ? "middle-only"
            : "extension-only",
  };
}

const asJson = process.argv.includes("--json");
const primarySet = loadWordSet("src/data/primary_school.json");
const middleSet = loadWordSet("src/data/middle_school.json");
const knownArtIds = discoverRegisteredArtIds();
const issues = validatePhrasePacks(BASELINE_PHRASE_PACKS, knownArtIds);

const packReports = BASELINE_PHRASE_PACKS.map((pack) => {
  const artMatched = pack.cards.filter((card) => {
    const artId =
      card.art?.kind === "mochi-svg"
        ? card.art.artId
        : card.art?.kind === "typographic"
          ? null
          : card.id;
    return artId !== null && knownArtIds.has(artId);
  }).length;

  const k12 = {
    primary: 0,
    middle: 0,
    both: 0,
    extensionOnly: 0,
  };

  const cardDetails = pack.cards.map((card) => {
    const c = classifyK12(card.word, primarySet, middleSet);
    if (c.inPrimary) k12.primary += 1;
    if (c.inMiddle) k12.middle += 1;
    if (c.inPrimary && c.inMiddle) k12.both += 1;
    if (c.bucket === "extension-only") k12.extensionOnly += 1;
    const artId =
      card.art?.kind === "mochi-svg"
        ? card.art.artId
        : card.art?.kind === "typographic"
          ? null
          : card.id;
    return {
      id: card.id,
      word: card.word,
      grade: card.grade ?? "unspecified",
      k12: c.bucket,
      hasCustomSvg: artId !== null && knownArtIds.has(artId),
    };
  });

  const noteK12 = pack.recognitionNote
    ? classifyK12(pack.recognitionNote.card.word, primarySet, middleSet)
    : null;

  return {
    id: pack.id,
    headword: pack.headword,
    cardCount: pack.cards.length,
    recognitionNote: pack.recognitionNote
      ? {
          id: pack.recognitionNote.card.id,
          word: pack.recognitionNote.card.word,
          k12: noteK12.bucket,
        }
      : null,
    artCoverage: {
      customSvg: artMatched,
      total: pack.cards.length,
      percent: pack.cards.length === 0 ? 0 : Math.round((artMatched / pack.cards.length) * 100),
    },
    k12Overlap: k12,
    cards: cardDetails,
  };
});

const totals = packReports.reduce(
  (acc, r) => ({
    packs: acc.packs + 1,
    cards: acc.cards + r.cardCount,
    notes: acc.notes + (r.recognitionNote ? 1 : 0),
    customSvg: acc.customSvg + r.artCoverage.customSvg,
    primary: acc.primary + r.k12Overlap.primary,
    middle: acc.middle + r.k12Overlap.middle,
    extensionOnly: acc.extensionOnly + r.k12Overlap.extensionOnly,
  }),
  { packs: 0, cards: 0, notes: 0, customSvg: 0, primary: 0, middle: 0, extensionOnly: 0 },
);

const errors = issues.filter((i) => i.severity === "error");
const warnings = issues.filter((i) => i.severity === "warning");

const report = {
  totals: {
    ...totals,
    registeredArtBuilders: knownArtIds.size,
    artCoveragePercent:
      totals.cards === 0 ? 0 : Math.round((totals.customSvg / totals.cards) * 100),
    errors: errors.length,
    warnings: warnings.length,
  },
  packs: packReports,
  issues,
};

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log("=== PEP Words Phrase Pack Audit ===");
  console.log(
    `Packs: ${totals.packs} | Cards: ${totals.cards} | Recognition notes: ${totals.notes} | SVG art: ${totals.customSvg}/${totals.cards} (${report.totals.artCoveragePercent}%)`,
  );
  console.log(
    `K12 overlap (cards): primary=${totals.primary} | middle=${totals.middle} | extension-only=${totals.extensionOnly}`,
  );
  console.log("");

  for (const pack of packReports) {
    console.log(
      `[${pack.id}] headword="${pack.headword}" cards=${pack.cardCount} art=${pack.artCoverage.customSvg}/${pack.artCoverage.total} (${pack.artCoverage.percent}%) k12(P=${pack.k12Overlap.primary}, M=${pack.k12Overlap.middle}, ext=${pack.k12Overlap.extensionOnly})`,
    );
    if (pack.recognitionNote) {
      console.log(
        `  note: ${pack.recognitionNote.word} (${pack.recognitionNote.id}) [${pack.recognitionNote.k12}]`,
      );
    }
    const missingArt = pack.cards.filter((c) => !c.hasCustomSvg);
    if (missingArt.length > 0) {
      console.log(
        `  fallback-art cards: ${missingArt.map((c) => c.id).join(", ")}`,
      );
    }
  }

  console.log("");
  if (issues.length === 0) {
    console.log("Validation: 0 errors, 0 warnings");
  } else {
    console.log(`Validation: ${errors.length} error(s), ${warnings.length} warning(s)`);
    for (const issue of issues) {
      const icon = issue.severity === "error" ? "ERROR" : "WARN ";
      console.log(`  [${icon}] ${issue.packId}${issue.cardId ? `/${issue.cardId}` : ""}: ${issue.message}`);
    }
  }
}

if (errors.length > 0) {
  process.exit(1);
}
