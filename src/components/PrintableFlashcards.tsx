import { CloseIcon, PrinterIcon } from "@/components/Icons";
import type { FlashcardItem } from "@/lib/custom-decks";
import type { Locale } from "@/types";
import { useEffect, useMemo, useState } from "react";

interface PrintableFlashcardsProps {
  title: string;
  cards: FlashcardItem[];
  locale?: Locale;
  onClose: () => void;
}

const CARDS_PER_SHEET = 8;

/**
 * Splits cards into 8-card sheets.
 * Front order: [0, 1, 2, 3, 4, 5, 6, 7] (2 cols x 4 rows)
 * Back order (mirrored for long-edge duplex flip): [1, 0, 3, 2, 5, 4, 7, 6]
 */
function buildPrintSheets(cards: FlashcardItem[]) {
  const sheets: Array<{
    sheetIndex: number;
    fronts: Array<{ card: FlashcardItem | null; index: number }>;
    backs: Array<{ card: FlashcardItem | null; index: number }>;
  }> = [];

  for (let start = 0; start < cards.length; start += CARDS_PER_SHEET) {
    const slice = Array.from({ length: CARDS_PER_SHEET }, (_, offset) => {
      const idx = start + offset;
      return { card: cards[idx] ?? null, index: idx };
    });
    const backs = [
      slice[1], slice[0],
      slice[3], slice[2],
      slice[5], slice[4],
      slice[7], slice[6],
    ];
    sheets.push({
      sheetIndex: sheets.length + 1,
      fronts: slice,
      backs,
    });
  }
  return sheets;
}

export default function PrintableFlashcards({
  title,
  cards,
  locale = "zh",
  onClose,
}: PrintableFlashcardsProps) {
  const [doubleSided, setDoubleSided] = useState(true);
  const [showExamples, setShowExamples] = useState(true);

  const sheets = useMemo(() => buildPrintSheets(cards), [cards]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const isZh = locale === "zh";

  return (
    <div
      className="print-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#241f1a]/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isZh ? "打印双面闪卡" : "Print Double-Sided Flashcards"}
    >
      <div
        className="print-modal-shell flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.75rem] border border-[#d6cbbb] bg-[#f8f2e7] shadow-[0_32px_80px_-32px_rgba(36,31,26,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Screen-only header */}
        <div className="print-hide flex items-start justify-between gap-4 border-b border-[#e5dac7] px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700/90">
              {isZh ? "A4 双面闪卡排版" : "A4 Double-Sided Print"}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-[#241f1a]">
              {title}
            </h2>
            <p className="mt-1 text-xs leading-5 text-[#6c6258]">
              {isZh
                ? `共 ${cards.length} 张卡 · ${sheets.length} 张 A4 纸（每页 2×4 共 8 张，背面自动镜像对齐，打印时选「长边翻转」）`
                : `${cards.length} cards · ${sheets.length} A4 sheets (8 cards/sheet, backs mirrored for long-edge duplex)`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d6cbbb] bg-[#fffaf0] text-[#6c6258] transition hover:text-[#241f1a]"
            aria-label={isZh ? "关闭" : "Close"}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Screen-only controls */}
        <div className="print-hide flex flex-wrap items-center justify-between gap-3 border-b border-[#e5dac7] bg-[#f3eadc]/65 px-6 py-3">
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#4a4138]">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={doubleSided}
                onChange={(e) => setDoubleSided(e.target.checked)}
                className="h-4 w-4 rounded border-[#b8a893] accent-[#312a22]"
              />
              <span>{isZh ? "双面镜像对齐（含背面页）" : "Double-sided mirrored backs"}</span>
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={showExamples}
                onChange={(e) => setShowExamples(e.target.checked)}
                className="h-4 w-4 rounded border-[#b8a893] accent-[#312a22]"
              />
              <span>{isZh ? "背面附例句" : "Include examples on back"}</span>
            </label>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-[#312a22] px-5 py-2 text-sm font-semibold text-[#f8f2e7] transition hover:bg-[#1f1a15]"
          >
            <PrinterIcon className="h-4 w-4" />
            <span>{isZh ? "立即打印 / 存为 PDF" : "Print / Save PDF"}</span>
          </button>
        </div>

        {/* Preview + actual printable sheets */}
        <div className="print-deck-root flex-1 overflow-y-auto bg-[#ebe2d2] p-5">
          {sheets.map((sheet) => (
            <div key={sheet.sheetIndex} className="print-sheet-pair space-y-4">
              {/* FRONT SHEET */}
              <section className="print-sheet mx-auto max-w-[680px] rounded-xl bg-white p-4 shadow-sm">
                <div className="print-hide mb-2 flex items-center justify-between text-[11px] font-medium text-[#7b6f62]">
                  <span>
                    {isZh
                      ? `第 ${sheet.sheetIndex} 张 A4 · 正面（英文 + 音标）`
                      : `Sheet ${sheet.sheetIndex} · Front (Term)`}
                  </span>
                  <span>1–8</span>
                </div>
                <div className="print-grid grid grid-cols-2">
                  {sheet.fronts.map((slot, slotIdx) => (
                    <div key={`f-${slotIdx}`} className="print-card">
                      {slot.card ? (
                        <>
                          <div className="print-card-meta">
                            <span>{title}</span>
                            <span>
                              {slot.index + 1}/{cards.length}
                            </span>
                          </div>
                          <div className="print-card-body">
                            <p className="print-card-word">{slot.card.word}</p>
                            {slot.card.phonetic ? (
                              <p className="print-card-phonetic">{slot.card.phonetic}</p>
                            ) : null}
                          </div>
                          <div className="print-card-foot">
                            {isZh ? "正面" : "FRONT"}
                          </div>
                        </>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>

              {/* BACK SHEET (mirrored horizontally for long-edge duplex) */}
              {doubleSided ? (
                <section className="print-sheet mx-auto max-w-[680px] rounded-xl bg-white p-4 shadow-sm">
                  <div className="print-hide mb-2 flex items-center justify-between text-[11px] font-medium text-[#7b6f62]">
                    <span>
                      {isZh
                        ? `第 ${sheet.sheetIndex} 张 A4 · 背面（已左右镜像，翻页后精准对位）`
                        : `Sheet ${sheet.sheetIndex} · Back (Mirrored)`}
                    </span>
                    <span>2-1 / 4-3 / 6-5 / 8-7</span>
                  </div>
                  <div className="print-grid grid grid-cols-2">
                    {sheet.backs.map((slot, slotIdx) => (
                      <div key={`b-${slotIdx}`} className="print-card print-card-back">
                        {slot.card ? (
                          <>
                            <div className="print-card-meta">
                              <span>{slot.card.pos || ""}</span>
                              <span>
                                {slot.index + 1}/{cards.length}
                              </span>
                            </div>
                            <div className="print-card-body">
                              <p className="print-card-meaning">{slot.card.meaning}</p>
                              {showExamples && slot.card.exampleEn ? (
                                <p className="print-card-example">{slot.card.exampleEn}</p>
                              ) : null}
                              {showExamples && slot.card.exampleCn ? (
                                <p className="print-card-example-cn">{slot.card.exampleCn}</p>
                              ) : null}
                            </div>
                            <div className="print-card-foot">
                              {isZh ? "背面" : "BACK"}
                            </div>
                          </>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
