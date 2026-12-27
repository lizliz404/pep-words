/**
 * Single source of truth for PEP Words interactive controls.
 * Every route imports from here so pills, switchers, and audio buttons never drift.
 */

/** Top-level segmented switcher (Vocab tracks, Phrase packs, Reading stages). */
export const segmentedWrapClass =
  "inline-flex max-w-full flex-nowrap items-center gap-0.5 overflow-x-auto rounded-full border border-[#d6cbbb] bg-[#efe5d5]/85 p-[3px] no-scrollbar";

export const segmentedActiveClass =
  "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#312a22] px-3.5 text-[13px] font-semibold text-[#f8f2e7] shadow-xs transition sm:px-4";

export const segmentedInactiveClass =
  "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium text-[#6c6258] transition hover:text-[#241f1a] sm:px-4";

/** Unified 36px action-bar pill buttons. */
export const primaryPillClass =
  "inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#312a22] px-4 text-[13px] font-semibold text-[#f8f2e7] transition hover:bg-[#241f1a] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40";

export const secondaryPillClass =
  "inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#d6cbbb] bg-[#fbf7f0] px-3.5 text-[13px] font-medium text-[#4a4138] transition hover:border-[#b8a893] hover:text-[#241f1a] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40";

/** Unified 36px view switcher (List/Cards, Grid/Flip Cards). */
export const viewSwitchWrapClass =
  "inline-flex h-9 shrink-0 items-center gap-0.5 rounded-full border border-[#d6cbbb] bg-[#fbf7f0] p-[3px]";

export const viewSwitchActiveClass =
  "inline-flex h-[28px] shrink-0 items-center gap-1.5 rounded-full bg-[#312a22] px-3.5 text-[13px] font-medium text-[#f8f2e7] transition";

export const viewSwitchInactiveClass =
  "inline-flex h-[28px] shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium text-[#6c6258] transition hover:text-[#312a22]";

/** Unified 32px quiet icon/audio button with 44px invisible touch hit-area. */
export const quietIconButtonClass =
  "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e3d8c6] bg-transparent text-[#8a7c6b] transition-colors before:absolute before:-inset-1.5 before:content-[''] hover:border-[#c9b99f] hover:bg-[#f1e8d8] hover:text-[#312a22]";
