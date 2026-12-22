import { NAVIGATION_ROUTES, activeNavClass, inactiveNavClass, routeIconMap } from "@/App";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  GridIcon,
  LayersIcon,
  LogoIcon,
  PrinterIcon,
} from "@/components/Icons";
import PrintableFlashcards from "@/components/PrintableFlashcards";
import ShareButton from "@/components/ShareButton";
import HeroiconsEye from "~icons/heroicons/eye";
import HeroiconsSpeakerWave from "~icons/heroicons/speaker-wave";
import { getDictionary, getStoredLocale } from "@/i18n";
import { playWordAudio } from "@/lib/audio";
import type { FlashcardItem } from "@/lib/custom-decks";
import { drawVerbFrame, loadLookVerbs, type LookVerb } from "@/lib/look-motion";
import { secondaryButtonClass, speakerButtonClass } from "@/pages/VocabularyLearner";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type LessonMode = "grid" | "cards";

const LOOK_UPON_CARD: FlashcardItem = {
  id: "look-upon",
  word: "look upon",
  phonetic: "/lʊk əˈpɒn/",
  meaning: "把…看作，认为（正式用语）",
  exampleEn: "I look upon him as a friend.",
  exampleCn: "我把他看作朋友。",
};

export default function ActionPairsLesson() {
  const locale = getStoredLocale();
  const isZh = locale === "zh";
  const dictionary = getDictionary(locale);

  const [verbs, setVerbs] = useState<LookVerb[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [mode, setMode] = useState<LessonMode>(() => {
    if (typeof window === "undefined") return "grid";
    return new URLSearchParams(window.location.search).get("mode") === "cards" ? "cards" : "grid";
  });
  const [focusId, setFocusId] = useState<string | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showPrint, setShowPrint] = useState(false);

  const cardCanvasesRef = useRef<Array<HTMLCanvasElement | null>>([]);
  const flipCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;
    loadLookVerbs()
      .then((loaded) => {
        if (!alive) return;
        setVerbs(loaded);
        const focusParam = new URLSearchParams(window.location.search).get("focus");
        if (focusParam) {
          const matchIdx = loaded.findIndex(
            (v) => v.word.toLowerCase() === focusParam.toLowerCase(),
          );
          if (matchIdx >= 0) {
            setFocusId(`verb-${matchIdx}`);
            setCardIndex(matchIdx);
          }
        }
      })
      .catch(() => {
        if (alive) setLoadFailed(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  // Animate grid canvases OR active flip card canvas
  useEffect(() => {
    if (!verbs) return;
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const elapsed = (now - start) / 1000;
      if (mode === "grid") {
        verbs.forEach((verb, index) => {
          const canvas = cardCanvasesRef.current[index];
          if (!canvas) return;
          const duration = verb.duration || 2.1;
          const t = (elapsed / duration + index * 0.13) % 1;
          drawVerbFrame(canvas, verb, t);
        });
      } else {
        const activeVerb = verbs[cardIndex];
        const canvas = flipCanvasRef.current;
        if (activeVerb && canvas) {
          const duration = activeVerb.duration || 2.1;
          const t = (elapsed / duration) % 1;
          drawVerbFrame(canvas, activeVerb, t);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [verbs, mode, cardIndex, isFlipped]);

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

  const moveCard = useCallback(
    (dir: "prev" | "next") => {
      if (!verbs) return;
      setCardIndex((idx) =>
        dir === "prev" ? Math.max(0, idx - 1) : Math.min(verbs.length - 1, idx + 1),
      );
      setIsFlipped(false);
    },
    [verbs],
  );

  // Keyboard shortcuts in flip-card mode
  useEffect(() => {
    if (mode !== "cards" || !verbs || showPrint) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveCard("prev");
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveCard("next");
      } else if (event.key === " ") {
        event.preventDefault();
        setIsFlipped((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, verbs, showPrint, moveCard]);

  const toggleFocus = useCallback((id: string) => {
    setFocusId((current) => (current === id ? null : id));
  }, []);

  const printableCards: FlashcardItem[] = useMemo(() => {
    if (!verbs) return [];
    const list: FlashcardItem[] = verbs.map((verb, idx) => ({
      id: `look-${idx + 1}`,
      word: verb.word,
      phonetic: verb.ipa,
      meaning: verb.zh || "",
      exampleEn: verb.tip || verb.scene,
    }));
    list.push(LOOK_UPON_CARD);
    return list;
  }, [verbs]);

  const getShareUrl = () => {
    const url = new URL(window.location.href);
    url.search = "";
    if (mode === "cards") {
      url.searchParams.set("mode", "cards");
    } else if (focusId && verbs) {
      const idx = Number(focusId.replace("verb-", ""));
      if (!Number.isNaN(idx) && verbs[idx]) {
        url.searchParams.set("focus", verbs[idx].word);
      }
    }
    return url.toString();
  };

  const activeVerb = verbs?.[cardIndex] ?? null;

  return (
    <div className="min-h-screen">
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
              className="-mx-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                  <HeroiconsEye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>{isZh ? "短语小课堂" : "Phrases"}</span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main className="container py-7 sm:py-9">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700/90">
              PEP Words
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-[#241f1a] sm:text-3xl">
              {isZh ? "短语小课堂" : "Phrase Studio"}
            </h1>
            <p className="mt-1 text-sm font-semibold text-[#6c6258]">
              {isZh ? "look · 看的短语（12 张动态卡）" : "look · 12 Animated Phrase Cards"}
            </p>
            <p className="mt-1.5 text-sm leading-6 text-[#6c6258]">
              {mode === "grid"
                ? isZh
                  ? "点一张卡聚焦单独看，或切到翻卡模式自测、一键分享与双面打印。"
                  : "Tap any card to focus, or switch to flip cards to test, share, or print."
                : isZh
                  ? "看动画猜短语，轻点或按空格翻看释义与记忆口诀。"
                  : "Watch the animation, then tap or press Space to reveal meaning."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center rounded-xl bg-[#e8dfd1] p-1">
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
              disabled={!verbs}
              onClick={() => setShowPrint(true)}
              className={secondaryButtonClass}
            >
              <PrinterIcon className="h-[18px] w-[18px]" />
              <span>{isZh ? "打印双面卡" : "Print"}</span>
            </button>
          </div>
        </div>

        {loadFailed ? (
          <section className="rounded-[1.5rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 p-6 text-sm leading-7 text-[#6c6258]">
            {isZh ? "动画暂时加载失败，请刷新页面再试。" : "Failed to load animations. Please refresh."}
          </section>
        ) : mode === "cards" && activeVerb && verbs ? (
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
              <canvas
                ref={flipCanvasRef}
                className="block aspect-[4/3] w-full bg-[#fffdf5]"
                aria-hidden="true"
              />
              <div className="border-t border-[#ece2d2] px-6 py-6 text-center">
                {!isFlipped ? (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a7f72]">
                      {isZh ? "正面 · 轻点或按空格翻看释义" : "FRONT · Tap or Space to flip"}
                    </p>
                    <p className="text-3xl font-semibold text-[#241f1a]">{activeVerb.word}</p>
                    {activeVerb.ipa ? (
                      <p className="text-sm text-[#8a7f72]">{activeVerb.ipa}</p>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700/80">
                      {activeVerb.word} · {activeVerb.ipa}
                    </p>
                    <p className="text-2xl font-semibold text-[#241f1a]">{activeVerb.zh}</p>
                    {activeVerb.tip ? (
                      <p className="mx-auto max-w-md text-sm leading-6 text-[#6c6258]">
                        {activeVerb.tip}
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
                  onClick={() => playWordAudio(activeVerb.word)}
                  className={speakerButtonClass}
                  aria-label={isZh ? `朗读 ${activeVerb.word}` : `Pronounce ${activeVerb.word}`}
                >
                  <HeroiconsSpeakerWave className="h-5 w-5" />
                </button>
                <span className="text-sm font-medium tabular-nums text-[#6c6258]">
                  {cardIndex + 1} / {verbs.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => moveCard("next")}
                disabled={cardIndex === verbs.length - 1}
                className={secondaryButtonClass + " disabled:opacity-40"}
              >
                <span>{isZh ? "下一张" : "Next"}</span>
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="text-center text-xs text-[#8a7f72]">
              {isZh ? "快捷键：空格翻卡 · ← → 切卡 · 手机左右滑切卡" : "Shortcuts: Space to flip · ← → or swipe to navigate"}
            </p>
          </section>
        ) : (
          <>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3" aria-label="look 短语列表">
              {(verbs ?? Array.from({ length: 12 }, () => null)).map((verb, index) => (
                <li
                  key={`${verb?.word ?? "loading"}-${index}`}
                  data-focus-card={focusId === `verb-${index}` ? "focused" : undefined}
                  className={`overflow-hidden rounded-[1.25rem] bg-[#f8f2e7]/92 transition ${
                    focusId === `verb-${index}`
                      ? "relative z-10 scale-[1.02] border-2 border-[#312a22] shadow-[0_28px_56px_-24px_rgba(49,42,34,0.6)]"
                      : "border border-[#d6cbbb] shadow-[0_18px_42px_-36px_rgba(49,42,34,0.4)]"
                  } ${focusId !== null && focusId !== `verb-${index}` ? "opacity-35 saturate-50" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFocus(`verb-${index}`)}
                    disabled={!verb}
                    aria-pressed={focusId === `verb-${index}`}
                    className="block w-full cursor-pointer disabled:cursor-wait"
                    aria-label={verb ? `${focusId === `verb-${index}` ? "取消聚焦" : "聚焦看"} ${verb.word}` : "加载中"}
                  >
                    <canvas
                      ref={(node) => {
                        cardCanvasesRef.current[index] = node;
                      }}
                      className="block aspect-[4/3] w-full bg-[#fffdf5]"
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={`px-3 py-3 sm:px-4 ${verb ? "cursor-pointer" : ""}`}
                    onClick={verb ? () => toggleFocus(`verb-${index}`) : undefined}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-base font-semibold leading-6 text-[#241f1a] sm:text-lg">
                          {verb?.word ?? "…"}
                        </p>
                        {verb?.ipa ? (
                          <p className="text-xs leading-5 text-[#8a7f72]">{verb.ipa}</p>
                        ) : null}
                        {verb?.zh ? (
                          <p className="mt-0.5 text-sm leading-6 text-[#6c6258]">{verb.zh}</p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        disabled={!verb}
                        onClick={(event) => {
                          event.stopPropagation();
                          if (verb) playWordAudio(verb.word);
                        }}
                        className={`${speakerButtonClass} shrink-0 disabled:opacity-40`}
                        aria-label={verb ? `朗读 ${verb.word}` : "朗读"}
                      >
                        <HeroiconsSpeakerWave className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Balanced compact reference note below the 3x4 grid */}
            <aside className="mt-5 flex flex-col gap-2 rounded-[1.25rem] border border-dashed border-[#c3b5a0] bg-[#f3eadc]/65 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a7f72]">
                  {isZh ? "拓展辨认（中小学词表未收，了解即可）" : "Recognition note (formal)"}
                </p>
                <p className="mt-1 text-sm text-[#241f1a]">
                  <span className="font-semibold">look upon</span>{" "}
                  <span className="text-xs text-[#8a7f72]">/lʊk əˈpɒn/</span>
                  <span className="mx-2 text-[#b8a893]">·</span>
                  <span className="text-[#5e5449]">把…看作</span>
                  <span className="ml-2 text-xs text-[#7c7164]">
                    I look upon him as a friend. (我把他看作朋友。)
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => playWordAudio("look upon")}
                className={`${speakerButtonClass} shrink-0 self-start sm:self-center`}
                aria-label="朗读 look upon"
              >
                <HeroiconsSpeakerWave className="h-5 w-5" />
              </button>
            </aside>
          </>
        )}
      </main>

      {showPrint && printableCards.length > 0 ? (
        <PrintableFlashcards
          title={isZh ? "Look 短语小课堂（13 词）" : "Look Phrase Family (13)"}
          cards={printableCards}
          locale={locale}
          onClose={() => setShowPrint(false)}
        />
      ) : null}
    </div>
  );
}
