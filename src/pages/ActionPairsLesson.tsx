import { NAVIGATION_ROUTES, activeNavClass, inactiveNavClass, routeIconMap } from "@/App";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  GridIcon,
  LayersIcon,
  LogoIcon,
  EyeIcon,
  PlusIcon,
  PrinterIcon,
  VolumeIcon,
  WrenchIcon,
} from "@/components/Icons";
import { NewPackModal, PhraseCardModal } from "@/components/PhrasePackEditorModal";
import PrintableFlashcards from "@/components/PrintableFlashcards";
import ShareButton from "@/components/ShareButton";
import MochiCardArt from "@/components/MochiCardArt";
import type {
  PhraseCardData,
  PhrasePack,
  PhrasePackOverlay,
  ResolvedPhraseCard,
  ResolvedPhrasePack,
} from "@/data/phrase-packs/types";
import { getDefaultPackId, resolveAllPacks } from "@/data/phrase-packs/registry";
import { getDictionary, getStoredLocale } from "@/i18n";
import { playWordAudio } from "@/lib/audio";
import type { FlashcardItem } from "@/lib/custom-decks";
import {
  addCard,
  addCustomPack,
  countOverlayChanges,
  createPhraseId,
  downloadOverlayJson,
  loadPhraseOverlay,
  moveCardInOrder,
  parseOverlayJson,
  patchCard,
  removeOrSoftDeleteCard,
  revertAll,
  revertCard,
  revertPack,
  savePhraseOverlay,
  toggleHideCard,
} from "@/lib/phrase-packs/overlay-store";
import { secondaryButtonClass, speakerButtonClass } from "@/pages/VocabularyLearner";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type LessonMode = "grid" | "cards";

interface ActionPairsLessonProps {
  /** Optional pack ID extracted from route path (e.g. /phrases/:packId). */
  routePackId?: string;
  /** Optional query params from unified router (supports ?focus= deep-link updates). */
  queryParams?: URLSearchParams;
  /** When embedded inside unified App shell, omit duplicate top header. */
  embedded?: boolean;
  /** Optional locale passed from unified App shell. */
  locale?: import("@/types").Locale;
  /** Client-side pack selection handler from unified router. */
  onSelectPack?: (packId: string) => void;
  /** Client-side navigation back to /phrases hub. */
  onBackToHub?: () => void;
}

function readInitialPackId(packs: ResolvedPhrasePack[], routePackId?: string): string {
  const fallback = packs[0]?.id ?? getDefaultPackId();
  if (routePackId) {
    const match = packs.find((p) => p.id.toLowerCase() === routePackId.toLowerCase());
    if (match) return match.id;
  }
  if (typeof window !== "undefined") {
    const raw = new URLSearchParams(window.location.search).get("set");
    if (raw) {
      const match = packs.find((p) => p.id.toLowerCase() === raw.toLowerCase());
      if (match) return match.id;
    }
  }
  return fallback;
}

function syncPackUrl(nextPackId: string, defaultPackId: string) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  const path = url.pathname.replace(/\/+$/, "");
  if (path === "/phrases" || path.startsWith("/phrases/")) {
    url.pathname = `/phrases/${encodeURIComponent(nextPackId)}`;
    url.searchParams.delete("set");
  } else {
    if (nextPackId === defaultPackId) {
      url.searchParams.delete("set");
    } else {
      url.searchParams.set("set", nextPackId);
    }
  }
  url.searchParams.delete("focus");
  window.history.replaceState({}, "", url.toString());
}

export default function ActionPairsLesson({
  routePackId,
  queryParams,
  embedded = false,
  locale: localeProp,
  onSelectPack,
  onBackToHub,
}: ActionPairsLessonProps) {
  const locale = localeProp ?? getStoredLocale();
  const isZh = true;
  const dictionary = getDictionary(locale);

  const [overlay, setOverlay] = useState<PhrasePackOverlay>(() => loadPhraseOverlay());
  const packs = useMemo(() => resolveAllPacks(overlay), [overlay]);
  const defaultPackId = packs[0]?.id ?? getDefaultPackId();

  const [activePackId, setActivePackId] = useState<string>(() =>
    readInitialPackId(packs, routePackId),
  );
  const activePack = useMemo(
    () => packs.find((p) => p.id === activePackId) ?? packs[0],
    [activePackId, packs],
  );

  // Sync activePackId when routePackId prop changes via client-side router.
  useEffect(() => {
    if (routePackId) {
      const match = packs.find((p) => p.id.toLowerCase() === routePackId.toLowerCase());
      if (match && match.id !== activePackId) {
        setActivePackId(match.id);
      }
    }
  }, [routePackId, packs]);

  // Keep activePackId valid if a custom pack is reverted or removed.
  useEffect(() => {
    if (activePack && activePack.id !== activePackId) {
      setActivePackId(activePack.id);
    }
  }, [activePack, activePackId]);

  const [manageMode, setManageMode] = useState(false);
  const [showHidden, setShowHidden] = useState(true);
  const [editorState, setEditorState] = useState<
    | { kind: "closed" }
    | { kind: "add-card" }
    | { kind: "edit-card"; card: ResolvedPhraseCard }
    | { kind: "add-pack" }
  >({ kind: "closed" });
  const [notice, setNotice] = useState<string | null>(null);

  const importInputRef = useRef<HTMLInputElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const visibleCards = useMemo(() => {
    if (!activePack) return [];
    if (manageMode && showHidden) {
      return activePack.allCards;
    }
    return activePack.cards;
  }, [activePack, manageMode, showHidden]);

  const [mode, setMode] = useState<LessonMode>(() => {
    if (typeof window === "undefined") return "grid";
    return new URLSearchParams(window.location.search).get("mode") === "cards" ? "cards" : "grid";
  });

  const [focusId, setFocusId] = useState<string | null>(() => {
    if (typeof window === "undefined" || !activePack) return null;
    const focusParam = new URLSearchParams(window.location.search).get("focus");
    if (!focusParam) return null;
    const match = activePack.cards.find(
      (c) => c.word.toLowerCase() === focusParam.toLowerCase() || c.id === focusParam,
    );
    return match ? match.id : null;
  });

  const [cardIndex, setCardIndex] = useState(() => {
    if (typeof window === "undefined" || !activePack) return 0;
    const focusParam = new URLSearchParams(window.location.search).get("focus");
    if (!focusParam) return 0;
    const matchIdx = activePack.cards.findIndex(
      (c) => c.word.toLowerCase() === focusParam.toLowerCase() || c.id === focusParam,
    );
    return matchIdx >= 0 ? matchIdx : 0;
  });
  const [isFlipped, setIsFlipped] = useState(false);
  const [showPrint, setShowPrint] = useState(false);

  const commitOverlay = useCallback((next: PhrasePackOverlay, message?: string) => {
    setOverlay(next);
    savePhraseOverlay(next);
    if (message) {
      setNotice(message);
    }
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!activePack) return;
    if (cardIndex >= activePack.cards.length) {
      setCardIndex(Math.max(0, activePack.cards.length - 1));
    }
  }, [activePack, cardIndex]);

  const handleSelectPack = useCallback(
    (nextId: string) => {
      setActivePackId(nextId);
      setFocusId(null);
      setCardIndex(0);
      setIsFlipped(false);
      syncPackUrl(nextId, defaultPackId);
    },
    [defaultPackId],
  );

  // Sync focus card when navigating via global search while already mounted on /phrases/:pack
  const queryFocusParam = queryParams?.get("focus") ?? null;
  useEffect(() => {
    if (!queryFocusParam || !activePack) return;
    const matchIdx = activePack.cards.findIndex(
      (c) =>
        c.word.toLowerCase() === queryFocusParam.toLowerCase() ||
        c.id === queryFocusParam,
    );
    if (matchIdx >= 0) {
      setFocusId(activePack.cards[matchIdx].id);
      setCardIndex(matchIdx);
    }
  }, [queryFocusParam, activePack]);

  useEffect(() => {
    if (focusId === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFocusId(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest("[data-focus-card]")) {
        setFocusId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [focusId]);

  const studyCards = activePack?.cards ?? [];

  const moveCard = useCallback(
    (dir: "prev" | "next") => {
      setCardIndex((idx) =>
        dir === "prev" ? Math.max(0, idx - 1) : Math.min(Math.max(0, studyCards.length - 1), idx + 1),
      );
      setIsFlipped(false);
    },
    [studyCards.length],
  );

  useEffect(() => {
    if (mode !== "cards" || showPrint || editorState.kind !== "closed") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        moveCard("prev");
      } else if (event.key === "ArrowRight") {
        moveCard("next");
      } else if (event.key === " ") {
        event.preventDefault();
        setIsFlipped((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, showPrint, editorState.kind, moveCard]);

  const toggleFocus = useCallback((id: string) => {
    setFocusId((current) => (current === id ? null : id));
  }, []);

  const printableCards: FlashcardItem[] = useMemo(() => {
    if (!activePack) return [];
    const list: FlashcardItem[] = activePack.cards.map((card) => ({
      id: card.id,
      word: card.word,
      phonetic: card.ipa,
      meaning: card.zh || "",
      exampleEn: card.tip || card.scene,
    }));
    if (activePack.recognitionNote) {
      const note = activePack.recognitionNote.card;
      list.push({
        id: note.id,
        word: note.word,
        phonetic: note.phonetic,
        meaning: note.meaning,
        exampleEn: note.exampleEn,
        exampleCn: note.exampleCn,
      });
    }
    return list;
  }, [activePack]);

  const getShareUrl = () => {
    const url = new URL(window.location.href);
    const path = url.pathname.replace(/\/+$/, "");
    url.search = "";
    if (activePack && path !== "/phrases" && !path.startsWith("/phrases/")) {
      if (activePack.id !== defaultPackId) {
        url.searchParams.set("set", activePack.id);
      }
    }
    if (mode === "cards") {
      url.searchParams.set("mode", "cards");
    } else if (focusId && activePack) {
      const matched = activePack.cards.find((c) => c.id === focusId);
      if (matched) {
        url.searchParams.set("focus", matched.word);
      }
    }
    return url.toString();
  };

  const handleSaveCard = useCallback(
    (cardInput: Omit<PhraseCardData, "id">, existingId?: string) => {
      if (!activePack) return;
      if (existingId) {
        const next = patchCard(overlay, activePack.id, existingId, cardInput);
        commitOverlay(next, isZh ? `已保存「${cardInput.word}」的本地修改` : `Saved local edit for "${cardInput.word}"`);
      } else {
        const existingIds = new Set(packs.flatMap((p) => p.allCards.map((c) => c.id)));
        const id = createPhraseId(activePack.id, cardInput.word, existingIds);
        const next = addCard(overlay, activePack.id, { ...cardInput, id });
        commitOverlay(next, isZh ? `已新增「${cardInput.word}」` : `Added "${cardInput.word}"`);
      }
      setEditorState({ kind: "closed" });
    },
    [activePack, commitOverlay, isZh, overlay, packs],
  );

  const handleRevertCard = useCallback(
    (cardId: string) => {
      if (!activePack) return;
      const next = revertCard(overlay, activePack.id, cardId);
      commitOverlay(next, isZh ? "已还原该卡片到默认版本" : "Card reverted to baseline");
      setEditorState({ kind: "closed" });
    },
    [activePack, commitOverlay, isZh, overlay],
  );

  const handleToggleHide = useCallback(
    (cardId: string, nextHidden: boolean) => {
      if (!activePack) return;
      const next = toggleHideCard(overlay, activePack.id, cardId, nextHidden);
      commitOverlay(
        next,
        nextHidden
          ? isZh
            ? "已隐藏该卡片（可随时恢复）"
            : "Card hidden (reversible)"
          : isZh
            ? "已重新显示该卡片"
            : "Card visible again",
      );
      setEditorState({ kind: "closed" });
    },
    [activePack, commitOverlay, isZh, overlay],
  );

  const handleDeleteOrRemove = useCallback(
    (cardId: string) => {
      if (!activePack) return;
      const next = removeOrSoftDeleteCard(overlay, activePack.id, cardId);
      commitOverlay(next, isZh ? "已移除该卡片（默认卡可随时还原）" : "Card removed");
      setEditorState({ kind: "closed" });
    },
    [activePack, commitOverlay, isZh, overlay],
  );

  const handleMoveOrder = useCallback(
    (cardId: string, dir: "up" | "down") => {
      if (!activePack) return;
      const orderedIds = visibleCards.map((c) => c.id);
      const next = moveCardInOrder(overlay, activePack.id, orderedIds, cardId, dir);
      commitOverlay(next, isZh ? "已调整卡片顺序" : "Card reordered");
    },
    [activePack, commitOverlay, isZh, overlay, visibleCards],
  );

  const handleRevertPack = useCallback(() => {
    if (!activePack) return;
    const next = revertPack(overlay, activePack.id);
    commitOverlay(next, isZh ? `已将「${activePack.headword}」全部还原为默认` : `Reverted "${activePack.headword}"`);
  }, [activePack, commitOverlay, isZh, overlay]);

  const handleRevertAll = useCallback(() => {
    commitOverlay(revertAll(), isZh ? "已清空所有本地覆写，恢复默认词包" : "All overrides cleared");
  }, [commitOverlay, isZh]);

  const handleCreatePack = useCallback(
    (pack: PhrasePack) => {
      const next = addCustomPack(overlay, pack);
      commitOverlay(next, isZh ? `已创建短语包「${pack.tabZh}」` : `Created pack "${pack.id}"`);
      setActivePackId(pack.id);
      syncPackUrl(pack.id, defaultPackId);
      setEditorState({ kind: "closed" });
      setManageMode(true);
    },
    [commitOverlay, defaultPackId, isZh, overlay],
  );

  const handleImportFile = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      try {
        const text = await file.text();
        const result = parseOverlayJson(text);
        if (!result.ok) {
          setNotice(isZh ? `导入失败：${result.error}` : `Import failed: ${result.error}`);
          return;
        }
        commitOverlay(result.overlay, isZh ? "已导入本地覆写配置" : "Imported overlay JSON");
      } catch {
        setNotice(isZh ? "读取文件失败" : "Failed to read file");
      }
    },
    [commitOverlay, isZh],
  );

  const totalOverlayChanges = countOverlayChanges(overlay);
  const activeCard = studyCards[cardIndex] ?? studyCards[0];
  const noteInfo = activePack?.recognitionNote;

  if (!activePack) {
    return (
      <main className="container py-12">
        <p className="text-sm text-[#6c6258]">{isZh ? "暂无可用短语包。" : "No phrase packs registered."}</p>
      </main>
    );
  }

  return (
    <div className={embedded ? "" : "min-h-screen"}>
      {!embedded && (
      <header className="pt-6 sm:pt-8">
        <div className="container">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-3xl min-w-0">
                <a href="/" className="flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[20px] border border-[#d6cbbb] bg-[#f8f2e7]/92 text-[#526a7f] shadow-[0_18px_40px_-30px_rgba(49,42,34,0.32)]">
                    <LogoIcon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#526a7f]">
                      PEP Words
                    </p>
                    <p className="mt-1 text-lg font-semibold text-[#2a241f]">
                      {dictionary.site.title}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <nav
              aria-label="PEP Words sections"
              className="-mx-1 overflow-x-auto px-1 no-scrollbar"
            >
              <div className="inline-flex min-w-full items-center gap-1 rounded-[1.35rem] border border-[#d6cbbb] bg-[#efe4d3]/72 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.58),0_18px_42px_-36px_rgba(49,42,34,0.34)] sm:min-w-0">
                {NAVIGATION_ROUTES.map((routeKey) => {
                  const Icon = routeIconMap[routeKey];
                  return (
                    <a key={routeKey} href={`/#/${routeKey}`} className={inactiveNavClass}>
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span>{dictionary.nav[routeKey]}</span>
                    </a>
                  );
                })}
                <a href="/lesson-look" className={activeNavClass}>
                  <EyeIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>{isZh ? "短语小课堂" : "Phrases"}</span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>
      )}

      <main className={embedded ? "pb-8" : "container py-7 sm:py-9"}>
        {embedded && onBackToHub && (
          <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#7a6d5e]">
            <button
              type="button"
              onClick={onBackToHub}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition hover:bg-[#efe7da] hover:text-[#241f1a]"
            >
              <ChevronLeftIcon className="h-3.5 w-3.5" />
              <span>{isZh ? "全部短语课" : "All phrase packs"}</span>
            </button>
            <span>/</span>
            <span className="font-semibold text-[#312a22]">{isZh ? activePack.tabZh : activePack.tabEn}</span>
          </div>
        )}
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700/90">
              PEP Words
            </p>
            <h1 className="font-editorial mt-2 text-[1.65rem] font-semibold leading-[1.35] text-[#241f1a] sm:text-3xl">
              {isZh ? "短语小课堂" : "Phrase Studio"}
            </h1>

            <div
              role="tablist"
              aria-label={isZh ? "选择动词家族" : "Choose verb family"}
              className="mt-3 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#d6cbbb] bg-[#efe4d3]/80 p-1"
            >
              {packs.map((pack) => {
                const isActive = pack.id === activePack.id;
                return (
                  <button
                    key={pack.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectPack(pack.id)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? "bg-[#312a22] text-[#f8f2e7] shadow-sm"
                        : "text-[#6c6258] hover:text-[#312a22]"
                    }`}
                  >
                    <span>{isZh ? pack.tabZh : pack.tabEn}</span>
                    {pack.hasOverrides ? (
                      <span
                        className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-amber-400 align-middle"
                        aria-label={isZh ? "含本地修改" : "Modified locally"}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <p className="mt-2.5 text-sm font-semibold text-[#6c6258]">
              {isZh ? activePack.subtitleZh : activePack.subtitleEn}
              {activePack.hasOverrides ? (
                <span className="ml-2 inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                  {isZh
                    ? `已修改 ${activePack.modifiedCardCount} · 新增 ${activePack.addedCardCount}`
                    : `${activePack.modifiedCardCount} edited · ${activePack.addedCardCount} added`}
                </span>
              ) : null}
            </p>
            <p className="mt-2.5 text-[15px] leading-[1.82] text-[#6c6258] sm:text-sm">
              {mode === "grid"
                ? isZh
                  ? "点一张卡聚焦单独看，或切到翻卡模式自测、一键分享与双面打印。"
                  : "Tap any card to focus, or switch to flip cards to test, share, or print."
                : isZh
                  ? "看动画猜短语，轻点或按空格翻看释义与记忆口诀。"
                  : "Watch the animation, then tap or press Space to reveal meaning."}
            </p>
          </div>

          <div className="-mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-0.5 no-scrollbar sm:mx-0 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:px-0">
            <div className="inline-flex shrink-0 items-center rounded-xl bg-[#e8dfd1] p-1">
              <button
                type="button"
                onClick={() => setMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  mode === "grid"
                    ? "bg-[#f8f2e7] text-[#312a22] shadow-sm"
                    : "text-[#6c6258] hover:text-[#312a22]"
                }`}
              >
                <GridIcon className="h-4 w-4" />
                <span>{isZh ? "动画网格" : "Grid"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("cards");
                  setIsFlipped(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  mode === "cards"
                    ? "bg-[#f8f2e7] text-[#312a22] shadow-sm"
                    : "text-[#6c6258] hover:text-[#312a22]"
                }`}
              >
                <LayersIcon className="h-4 w-4" />
                <span>{isZh ? "翻卡复习" : "Flip Cards"}</span>
              </button>
            </div>

            <ShareButton
              getUrl={getShareUrl}
              label={isZh ? "分享链接" : "Share"}
              copiedLabel={isZh ? "已复制链接" : "Copied"}
              className={secondaryButtonClass}
            />

            <button
              type="button"
              onClick={() => setShowPrint(true)}
              className={secondaryButtonClass}
            >
              <PrinterIcon className="h-[18px] w-[18px]" />
              <span>{isZh ? "打印双面卡" : "Print"}</span>
            </button>

            <button
              type="button"
              onClick={() => setManageMode((v) => !v)}
              aria-pressed={manageMode}
              className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                manageMode
                  ? "border-[#312a22] bg-[#312a22] text-[#f8f2e7]"
                  : "border-[#d6cbbb] bg-[#f8f2e7]/92 text-[#312a22] hover:bg-[#f3eadc]"
              }`}
            >
              <WrenchIcon className="h-4 w-4" />
              <span>{manageMode ? (isZh ? "完成编辑" : "Done") : isZh ? "管理" : "Edit"}</span>
            </button>
          </div>
        </div>

        {notice ? (
          <div
            role="status"
            className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-2.5 text-xs font-semibold text-emerald-900 sm:text-sm"
          >
            {notice}
          </div>
        ) : null}

        {manageMode ? (
          <section
            aria-label={isZh ? "词包本地管理" : "Phrase pack management"}
            className="mb-5 flex flex-wrap items-center gap-2 rounded-[1.25rem] border border-[#c3b5a0] bg-[#f3eadc]/90 px-4 py-3"
          >
            <button
              type="button"
              onClick={() => setEditorState({ kind: "add-card" })}
              className="inline-flex min-h-9 items-center gap-1 rounded-full bg-[#312a22] px-3.5 py-1.5 text-xs font-semibold text-[#f8f2e7] transition hover:bg-[#241f1a]"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              <span>{isZh ? "新增短语" : "Add phrase"}</span>
            </button>

            <button
              type="button"
              onClick={() => setEditorState({ kind: "add-pack" })}
              className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#d6cbbb] bg-[#fffdf8] px-3.5 py-1.5 text-xs font-semibold text-[#312a22] transition hover:bg-[#efe4d3]"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              <span>{isZh ? "新建词包" : "New pack"}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHidden((v) => !v)}
              aria-pressed={showHidden}
              className="inline-flex min-h-9 items-center rounded-full border border-[#d6cbbb] bg-[#fffdf8] px-3.5 py-1.5 text-xs font-semibold text-[#5f564d] transition hover:text-[#241f1a]"
            >
              {showHidden
                ? isZh
                  ? "显示隐藏/已删"
                  : "Showing hidden"
                : isZh
                  ? "仅看启用中"
                  : "Active only"}
            </button>

            <button
              type="button"
              onClick={() => downloadOverlayJson(overlay)}
              className="inline-flex min-h-9 items-center rounded-full border border-[#d6cbbb] bg-[#fffdf8] px-3.5 py-1.5 text-xs font-semibold text-[#5f564d] transition hover:text-[#241f1a]"
            >
              {isZh ? "导出 JSON" : "Export JSON"}
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex min-h-9 items-center rounded-full border border-[#d6cbbb] bg-[#fffdf8] px-3.5 py-1.5 text-xs font-semibold text-[#5f564d] transition hover:text-[#241f1a]"
            >
              {isZh ? "导入 JSON" : "Import JSON"}
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />

            {activePack.hasOverrides ? (
              <button
                type="button"
                onClick={handleRevertPack}
                className="inline-flex min-h-9 items-center rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-900 transition hover:bg-amber-100"
              >
                {isZh ? `↺ 还原「${activePack.headword}」` : `↺ Reset "${activePack.headword}"`}
              </button>
            ) : null}

            {totalOverlayChanges > 1 ? (
              <button
                type="button"
                onClick={handleRevertAll}
                className="inline-flex min-h-9 items-center rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-800 transition hover:bg-rose-100"
              >
                {isZh ? "↺ 还原全部词包" : "↺ Reset all"}
              </button>
            ) : null}

            <span className="ml-auto text-[11px] font-medium text-[#7c7164]">
              {isZh
                ? `可见 ${activePack.cards.length} / 总计 ${activePack.allCards.length}`
                : `${activePack.cards.length} visible / ${activePack.allCards.length} total`}
            </span>
          </section>
        ) : null}

        {mode === "cards" && activeCard ? (
          <section className="mx-auto max-w-2xl space-y-5">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsFlipped((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsFlipped((v) => !v);
                }
              }}
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                const startX = touchStartXRef.current;
                const endX = e.changedTouches[0]?.clientX ?? null;
                touchStartXRef.current = null;
                if (startX === null || endX === null) return;
                const dx = endX - startX;
                if (Math.abs(dx) > 48) {
                  moveCard(dx < 0 ? "next" : "prev");
                }
              }}
              className="overflow-hidden rounded-[2rem] border border-[#d6cbbb] bg-[#fffdf8] shadow-[0_28px_60px_-42px_rgba(49,42,34,0.48)] transition select-none hover:border-[#b8a893]"
            >
              <MochiCardArt
                card={activeCard}
                accentColor={activePack.accentColor}
                className="bg-[#fffdf5]"
              />
              <div className="border-t border-[#ece2d2] px-6 py-6 text-center">
                {!isFlipped ? (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a7f72]">
                      {isZh ? "正面 · 轻点或按空格翻看释义" : "FRONT · Tap or Space to flip"}
                    </p>
                    <p className="text-3xl font-semibold text-[#241f1a]">{activeCard.word}</p>
                    {activeCard.ipa ? (
                      <p className="text-sm text-[#8a7f72]">{activeCard.ipa}</p>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700/80">
                      {activeCard.word} · {activeCard.ipa}
                    </p>
                    <p className="text-2xl font-semibold text-[#241f1a]">{activeCard.zh}</p>
                    {activeCard.tip ? (
                      <p className="mx-auto max-w-md text-sm leading-6 text-[#6c6258]">
                        {activeCard.tip}
                      </p>
                    ) : null}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => moveCard("prev")}
                disabled={cardIndex === 0}
                className={secondaryButtonClass + " disabled:opacity-40"}
              >
                <ChevronLeftIcon className="h-4 w-4" />
                <span>{isZh ? "上一张" : "Prev"}</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => playWordAudio(activeCard.word)}
                  className={speakerButtonClass}
                  aria-label={isZh ? `朗读 ${activeCard.word}` : `Pronounce ${activeCard.word}`}
                >
                  <VolumeIcon className="h-5 w-5" />
                </button>
                <span className="text-sm font-medium tabular-nums text-[#6c6258]">
                  {cardIndex + 1} / {studyCards.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => moveCard("next")}
                disabled={cardIndex === studyCards.length - 1}
                className={secondaryButtonClass + " disabled:opacity-40"}
              >
                <span>{isZh ? "下一张" : "Next"}</span>
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="text-center text-xs text-[#8a7f72]">
              {isZh
                ? "快捷键：空格翻卡 · ← → 切卡 · 手机左右滑切卡"
                : "Shortcuts: Space to flip · ← → or swipe to navigate"}
            </p>
          </section>
        ) : (
          <>
            {visibleCards.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-[#c3b5a0] bg-[#f8f2e7]/80 px-6 py-10 text-center">
                <p className="text-sm font-semibold text-[#5f564d]">
                  {isZh
                    ? "这个词包还没有可见短语，点「管理 → 新增短语」开始添加。"
                    : "No visible phrases in this pack yet. Use Edit → Add phrase."}
                </p>
              </div>
            ) : (
              <ul
                className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3"
                aria-label={activePack.ariaListLabel}
              >
                {visibleCards.map((card, index) => {
                  const isFocused = focusId === card.id;
                  const isDimmed = card.isHidden || card.isDeleted;
                  return (
                    <li
                      key={card.id}
                      data-focus-card={isFocused ? "focused" : undefined}
                      className={`overflow-hidden rounded-[1.25rem] bg-[#f8f2e7]/92 transition ${
                        isFocused
                          ? "relative z-10 scale-[1.02] border-2 border-[#312a22] shadow-[0_28px_56px_-24px_rgba(49,42,34,0.6)]"
                          : isDimmed
                            ? "border border-dashed border-[#b8a893] opacity-55"
                            : "border border-[#d6cbbb] shadow-[0_18px_42px_-36px_rgba(49,42,34,0.4)]"
                      } ${focusId !== null && !isFocused ? "opacity-35 saturate-50" : ""}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleFocus(card.id)}
                        aria-pressed={isFocused}
                        className="block w-full cursor-pointer"
                        aria-label={`${isFocused ? "取消聚焦" : "聚焦看"} ${card.word}`}
                      >
                        <MochiCardArt
                          card={card}
                          accentColor={activePack.accentColor}
                          className="bg-[#fffdf5]"
                        />
                      </button>
                      <div
                        className="cursor-pointer px-3 py-3 sm:px-4"
                        onClick={() => toggleFocus(card.id)}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-base font-semibold leading-6 text-[#241f1a] sm:text-lg">
                              {card.word}
                              {card.source === "edited" ? (
                                <span className="ml-1.5 inline-flex items-center rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900 align-middle">
                                  {isZh ? "已改" : "edited"}
                                </span>
                              ) : card.source === "custom" ? (
                                <span className="ml-1.5 inline-flex items-center rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-semibold text-sky-900 align-middle">
                                  {isZh ? "新增" : "new"}
                                </span>
                              ) : null}
                              {card.isDeleted ? (
                                <span className="ml-1.5 inline-flex items-center rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-800 align-middle">
                                  {isZh ? "已移除" : "removed"}
                                </span>
                              ) : card.isHidden ? (
                                <span className="ml-1.5 inline-flex items-center rounded bg-[#e8dfd1] px-1.5 py-0.5 text-[10px] font-semibold text-[#5f564d] align-middle">
                                  {isZh ? "隐藏" : "hidden"}
                                </span>
                              ) : null}
                            </p>
                            {card.ipa ? (
                              <p className="text-xs leading-5 text-[#8a7f72]">{card.ipa}</p>
                            ) : null}
                            {card.zh ? (
                              <p className="mt-0.5 text-sm leading-6 text-[#6c6258]">{card.zh}</p>
                            ) : null}
                          </div>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              playWordAudio(card.word);
                            }}
                            className={`${speakerButtonClass} shrink-0`}
                            aria-label={`朗读 ${card.word}`}
                          >
                            <VolumeIcon className="h-5 w-5" />
                          </button>
                        </div>

                        {manageMode ? (
                          <div
                            className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-[#e8dfd1] pt-2.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => setEditorState({ kind: "edit-card", card })}
                              className="rounded-full border border-[#d6cbbb] bg-[#fffdf8] px-2.5 py-1 text-[11px] font-semibold text-[#312a22] hover:bg-[#efe4d3]"
                            >
                              {isZh ? "编辑" : "Edit"}
                            </button>
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => handleMoveOrder(card.id, "up")}
                              aria-label={isZh ? `上移 ${card.word}` : `Move ${card.word} up`}
                              className="rounded-full border border-[#d6cbbb] bg-[#fffdf8] px-2 py-1 text-[11px] font-semibold text-[#5f564d] disabled:opacity-35"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              disabled={index === visibleCards.length - 1}
                              onClick={() => handleMoveOrder(card.id, "down")}
                              aria-label={isZh ? `下移 ${card.word}` : `Move ${card.word} down`}
                              className="rounded-full border border-[#d6cbbb] bg-[#fffdf8] px-2 py-1 text-[11px] font-semibold text-[#5f564d] disabled:opacity-35"
                            >
                              ↓
                            </button>
                            {card.hasPatch || card.isDeleted ? (
                              <button
                                type="button"
                                onClick={() => handleRevertCard(card.id)}
                                className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100"
                              >
                                {isZh ? "↺ 还原" : "↺ Revert"}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleToggleHide(card.id, !card.isHidden)}
                                className="rounded-full border border-[#d6cbbb] bg-[#fffdf8] px-2.5 py-1 text-[11px] font-semibold text-[#5f564d] hover:bg-[#efe4d3]"
                              >
                                {card.isHidden ? (isZh ? "显示" : "Show") : isZh ? "隐藏" : "Hide"}
                              </button>
                            )}
                          </div>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {noteInfo ? (
              <aside className="mt-5 flex flex-col gap-2 rounded-[1.25rem] border border-dashed border-[#c3b5a0] bg-[#f3eadc]/65 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a7f72]">
                    {isZh ? noteInfo.labelZh : noteInfo.labelEn}
                  </p>
                  <p className="mt-1 text-sm text-[#241f1a]">
                    <span className="font-semibold">{noteInfo.card.word}</span>{" "}
                    <span className="text-xs text-[#8a7f72]">{noteInfo.card.phonetic}</span>
                    <span className="mx-2 text-[#b8a893]">·</span>
                    <span className="text-[#5e5449]">{noteInfo.card.meaning}</span>
                    {noteInfo.card.exampleEn ? (
                      <span className="ml-2 text-xs text-[#7c7164]">
                        {noteInfo.card.exampleEn}
                        {noteInfo.card.exampleCn ? ` (${noteInfo.card.exampleCn})` : ""}
                      </span>
                    ) : null}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => playWordAudio(noteInfo.card.word)}
                  className={`${speakerButtonClass} shrink-0 self-start sm:self-center`}
                  aria-label={`朗读 ${noteInfo.card.word}`}
                >
                  <VolumeIcon className="h-5 w-5" />
                </button>
              </aside>
            ) : null}
          </>
        )}
      </main>

      {showPrint && printableCards.length > 0 ? (
        <PrintableFlashcards
          title={isZh ? activePack.printTitleZh : activePack.printTitleEn}
          cards={printableCards}
          locale={locale}
          onClose={() => setShowPrint(false)}
        />
      ) : null}

      {editorState.kind === "add-card" ? (
        <PhraseCardModal
          mode="add"
          packId={activePack.id}
          accentColor={activePack.accentColor}
          isZh={isZh}
          onSave={handleSaveCard}
          onClose={() => setEditorState({ kind: "closed" })}
        />
      ) : null}

      {editorState.kind === "edit-card" ? (
        <PhraseCardModal
          mode="edit"
          packId={activePack.id}
          accentColor={activePack.accentColor}
          initialCard={editorState.card}
          isZh={isZh}
          onSave={handleSaveCard}
          onRevert={handleRevertCard}
          onToggleHide={handleToggleHide}
          onDelete={handleDeleteOrRemove}
          onClose={() => setEditorState({ kind: "closed" })}
        />
      ) : null}

      {editorState.kind === "add-pack" ? (
        <NewPackModal
          existingPackIds={packs.map((p) => p.id)}
          isZh={isZh}
          onCreate={handleCreatePack}
          onClose={() => setEditorState({ kind: "closed" })}
        />
      ) : null}
    </div>
  );
}
