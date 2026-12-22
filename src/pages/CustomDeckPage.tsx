import {
  ChevronLeftIcon,
  ChevronRightIcon,
  LayersIcon,
  PlusIcon,
  PrinterIcon,
  QuizIcon,
  TrashIcon,
  VolumeIcon,
} from "@/components/Icons";
import PrintableFlashcards from "@/components/PrintableFlashcards";
import QuizMode from "@/components/QuizMode";
import ShareButton from "@/components/ShareButton";
import { useQuiz } from "@/hooks/useQuiz";
import { getDictionary } from "@/i18n";
import { playWordAudio } from "@/lib/audio";
import {
  SAMPLE_QUIZLET_TEXT,
  buildCustomDeckShareUrl,
  decodeDeckFromParam,
  deleteCustomDeck,
  flashcardToWord,
  loadSavedDecks,
  parsePastedCards,
  saveCustomDeck,
  type CardSeparator,
  type CustomDeck,
  type TermSeparator,
} from "@/lib/custom-decks";
import { primaryButtonClass, secondaryButtonClass, speakerButtonClass } from "@/pages/VocabularyLearner";
import type { Locale, QuizResult } from "@/types";
import { useEffect, useMemo, useRef, useState } from "react";

interface CustomDeckPageProps {
  locale: Locale;
  sharedDeckParam?: string | null;
}

type DeckView = "create" | "study" | "quiz";

export default function CustomDeckPage({ locale, sharedDeckParam }: CustomDeckPageProps) {
  const isZh = locale === "zh";
  const dictionary = getDictionary(locale);
  const quiz = useQuiz();

  const [savedDecks, setSavedDecks] = useState<CustomDeck[]>(() => loadSavedDecks());
  const [activeDeck, setActiveDeck] = useState<CustomDeck | null>(null);
  const [isSharedDeck, setIsSharedDeck] = useState(false);
  const [view, setView] = useState<DeckView>("create");

  const [title, setTitle] = useState("");
  const [rawText, setRawText] = useState("");
  const [termSep, setTermSep] = useState<TermSeparator>("auto");
  const [cardSep, setCardSep] = useState<CardSeparator>("auto");

  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [showPrint, setShowPrint] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (!sharedDeckParam) return;
    const decoded = decodeDeckFromParam(sharedDeckParam);
    if (decoded) {
      setActiveDeck(decoded);
      setIsSharedDeck(true);
      setCardIndex(0);
      setIsFlipped(false);
      setView("study");
    }
  }, [sharedDeckParam]);

  const parsed = useMemo(
    () => parsePastedCards(rawText, termSep, cardSep),
    [rawText, termSep, cardSep],
  );

  const currentCard = activeDeck?.cards[cardIndex] ?? null;

  const moveCard = (dir: "prev" | "next") => {
    if (!activeDeck) return;
    setCardIndex((idx) => {
      if (dir === "prev") return Math.max(0, idx - 1);
      return Math.min(activeDeck.cards.length - 1, idx + 1);
    });
    setIsFlipped(false);
  };

  useEffect(() => {
    if (view !== "study" || !activeDeck || showPrint) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) {
        return;
      }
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
  }, [view, activeDeck, showPrint]);

  const handleCreateDeck = () => {
    if (parsed.cards.length === 0) return;
    const deck: CustomDeck = {
      id: "deck-" + Date.now(),
      title: title.trim() || (isZh ? "我的自建闪卡" : "My Flashcard Deck"),
      cards: parsed.cards,
      createdAt: Date.now(),
    };
    setSavedDecks(saveCustomDeck(deck));
    setActiveDeck(deck);
    setIsSharedDeck(false);
    setCardIndex(0);
    setIsFlipped(false);
    setView("study");
  };

  const handleSaveSharedCopy = () => {
    if (!activeDeck) return;
    const copy: CustomDeck = {
      ...activeDeck,
      id: "deck-" + Date.now(),
      createdAt: Date.now(),
    };
    setSavedDecks(saveCustomDeck(copy));
    setActiveDeck(copy);
    setIsSharedDeck(false);
  };

  const handleStartQuiz = () => {
    if (!activeDeck || activeDeck.cards.length < 2) return;
    const asWords = activeDeck.cards.map(flashcardToWord);
    quiz.generateQuiz(asWords, Math.min(10, asWords.length));
    setQuizResult(null);
    setView("quiz");
  };

  const handleQuizAnswerSelect = (answer: string) => {
    quiz.answerQuestion(answer);
    const isLast = quiz.currentQuestionIndex === quiz.questions.length - 1;
    window.setTimeout(() => {
      if (isLast) {
        setQuizResult(quiz.submitQuiz());
      } else {
        quiz.nextQuestion();
      }
    }, 320);
  };

  const sepLabelMap: Record<Exclude<TermSeparator, "auto">, string> = {
    tab: isZh ? "Tab（Quizlet 默认）" : "Tab (Quizlet default)",
    dash: isZh ? "横杠 ( - )" : "Dash ( - )",
    colon: isZh ? "冒号 (:)" : "Colon (:)",
    equals: isZh ? "等号 (=)" : "Equals (=)",
    comma: isZh ? "逗号 (,)" : "Comma (,)",
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 p-6 shadow-[0_24px_56px_-44px_rgba(49,42,34,0.42)] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700/90">
              {isZh ? "免登录 · 粘贴即用 · 链接分享 · 双面打印" : "No Login · Paste & Study · Share URL · Double-Sided Print"}
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-[#241f1a] sm:text-3xl">
              {isZh ? "自建闪卡 / 导入 Quizlet" : "Custom Flashcards & Quizlet Import"}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6c6258]">
              {isZh
                ? "直接粘贴 Quizlet 导出文本或任意「词 + 释义」列表，1 秒生成可翻卡、可测验、可 A4 双面打印、可一键发链接给同学或家长的闪卡组。"
                : "Paste exported Quizlet text or any term/definition list to study with flip cards, quiz yourself, print double-sided A4 cards, or share with a link."}
            </p>
          </div>
          {view !== "create" ? (
            <button
              type="button"
              onClick={() => {
                setView("create");
                setQuizResult(null);
              }}
              className={secondaryButtonClass}
            >
              <PlusIcon className="h-[18px] w-[18px]" />
              <span>{isZh ? "新建 / 粘贴卡组" : "New / Paste Deck"}</span>
            </button>
          ) : null}
        </div>
      </section>

      {view === "study" && activeDeck && currentCard ? (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 px-5 py-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-lg font-semibold text-[#241f1a]">
                  {activeDeck.title}
                </h2>
                <span className="rounded-full bg-[#efe4d3] px-2.5 py-0.5 text-xs font-semibold text-[#6c6258]">
                  {activeDeck.cards.length} {isZh ? "张" : "cards"}
                </span>
                {isSharedDeck ? (
                  <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
                    {isZh ? "来自共享链接" : "Shared link"}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isSharedDeck ? (
                <button
                  type="button"
                  onClick={handleSaveSharedCopy}
                  className={secondaryButtonClass}
                >
                  <PlusIcon className="h-[18px] w-[18px]" />
                  <span>{isZh ? "存到我的卡组" : "Save copy"}</span>
                </button>
              ) : null}
              <ShareButton
                getUrl={() => buildCustomDeckShareUrl(activeDeck)}
                label={isZh ? "分享链接" : "Share Link"}
                copiedLabel={isZh ? "已复制链接" : "Link Copied"}
                className={secondaryButtonClass}
              />
              <button
                type="button"
                onClick={() => setShowPrint(true)}
                className={secondaryButtonClass}
              >
                <PrinterIcon className="h-[18px] w-[18px]" />
                <span>{isZh ? "打印双面卡" : "Print Cards"}</span>
              </button>
              {activeDeck.cards.length >= 2 ? (
                <button
                  type="button"
                  onClick={handleStartQuiz}
                  className={primaryButtonClass}
                >
                  <QuizIcon className="h-[18px] w-[18px]" />
                  <span>{isZh ? "开始测验" : "Quiz"}</span>
                </button>
              ) : null}
            </div>
          </div>

          <div className="mx-auto max-w-2xl">
            <div
              role="button"
              tabIndex={0}
              aria-label={isFlipped ? dictionary.learner.returnWord : dictionary.learner.revealMeaning}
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
              className="flex min-h-[290px] cursor-pointer flex-col items-center justify-center rounded-[2rem] border border-[#d6cbbb] bg-[#fffdf8] p-8 text-center shadow-[0_28px_60px_-42px_rgba(49,42,34,0.48)] transition select-none hover:border-[#b8a893] sm:min-h-[330px] sm:p-10"
            >
              {!isFlipped ? (
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a7f72]">
                    {isZh ? "正面 · 轻点或按空格翻看释义" : "FRONT · Tap or Space to flip"}
                  </p>
                  <p className="text-3xl font-semibold tracking-tight text-[#241f1a] sm:text-5xl">
                    {currentCard.word}
                  </p>
                  {currentCard.phonetic ? (
                    <p className="text-base text-[#7c7164]">{currentCard.phonetic}</p>
                  ) : null}
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700/80">
                    {isZh ? "背面 · 释义" : "BACK · Meaning"}
                  </p>
                  <p className="text-2xl font-semibold leading-snug text-[#241f1a] sm:text-3xl">
                    {currentCard.meaning}
                  </p>
                  {currentCard.exampleEn ? (
                    <p className="mt-2 max-w-lg text-sm leading-6 text-[#6c6258]">
                      {currentCard.exampleEn}
                    </p>
                  ) : null}
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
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
                  onClick={() => playWordAudio(currentCard.word)}
                  className={speakerButtonClass}
                  aria-label={isZh ? "朗读 " + currentCard.word : "Pronounce " + currentCard.word}
                >
                  <VolumeIcon className="h-5 w-5" />
                </button>
                <span className="text-sm font-medium tabular-nums text-[#6c6258]">
                  {cardIndex + 1} / {activeDeck.cards.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => moveCard("next")}
                disabled={cardIndex === activeDeck.cards.length - 1}
                className={secondaryButtonClass + " disabled:opacity-40"}
              >
                <span>{isZh ? "下一张" : "Next"}</span>
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-[#8a7f72]">
              {isZh ? "快捷键：空格翻卡 · ← → 切卡 · 手机左右滑切卡" : "Shortcuts: Space to flip · ← → or swipe to navigate"}
            </p>
          </div>
        </section>
      ) : view === "quiz" && activeDeck ? (
        <QuizMode
          currentQuestion={quiz.currentQuestion}
          currentQuestionIndex={quiz.currentQuestionIndex}
          totalQuestions={quiz.questions.length}
          currentAnswer={quiz.currentAnswer}
          isSubmitted={quiz.isSubmitted}
          onAnswerSelect={handleQuizAnswerSelect}
          onPrev={() => quiz.prevQuestion()}
          onExit={() => {
            quiz.exitQuiz();
            setQuizResult(null);
            setView("study");
          }}
          quizResult={quizResult ?? undefined}
          messages={{
            ...dictionary.quiz,
            progress: dictionary.quiz.progress(
              quiz.currentQuestionIndex + 1,
              quiz.questions.length,
            ),
          }}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr]">
          <section className="rounded-[1.75rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 p-6 shadow-[0_24px_56px_-44px_rgba(49,42,34,0.42)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-[#241f1a]">
                {isZh ? "粘贴词表一键成组" : "Paste Terms & Definitions"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setTitle(isZh ? "Look 高频短语 8 词" : "Look Phrases (8)");
                  setRawText(SAMPLE_QUIZLET_TEXT);
                }}
                className="rounded-full border border-[#d6cbbb] bg-[#fffaf0] px-3 py-1 text-xs font-semibold text-[#526a7f] transition hover:border-[#312a22] hover:text-[#241f1a]"
              >
                {isZh ? "填入示例（8 词）" : "Load sample"}
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#5e5449]">
                  {isZh ? "卡组名称" : "Deck Title"}
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={isZh ? "例如：五年级上册 Unit 3 易错词" : "e.g. Grade 5 Unit 3 Review"}
                  className="w-full rounded-xl border border-[#d6cbbb] bg-[#fffdf8] px-3.5 py-2.5 text-sm text-[#241f1a] outline-none transition focus:border-[#312a22]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#5e5449]">
                    {isZh ? "词与释义分隔符" : "Between term & definition"}
                  </label>
                  <select
                    value={termSep}
                    onChange={(e) => setTermSep(e.target.value as TermSeparator)}
                    className="w-full rounded-xl border border-[#d6cbbb] bg-[#fffdf8] px-3 py-2 text-sm text-[#241f1a] outline-none focus:border-[#312a22]"
                  >
                    <option value="auto">{isZh ? "自动识别" : "Auto-detect"}</option>
                    <option value="tab">{isZh ? "Tab（Quizlet 默认）" : "Tab (Quizlet default)"}</option>
                    <option value="dash">{isZh ? "横杠 ( - )" : "Dash ( - )"}</option>
                    <option value="colon">{isZh ? "冒号 ( : / ： )" : "Colon (:)"}</option>
                    <option value="equals">{isZh ? "等号 ( = )" : "Equals (=)"}</option>
                    <option value="comma">{isZh ? "逗号 ( , / ， )" : "Comma (,)"}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#5e5449]">
                    {isZh ? "卡片之间分隔符" : "Between cards"}
                  </label>
                  <select
                    value={cardSep}
                    onChange={(e) => setCardSep(e.target.value as CardSeparator)}
                    className="w-full rounded-xl border border-[#d6cbbb] bg-[#fffdf8] px-3 py-2 text-sm text-[#241f1a] outline-none focus:border-[#312a22]"
                  >
                    <option value="auto">{isZh ? "自动识别（默认换行）" : "Auto (New line)"}</option>
                    <option value="newline">{isZh ? "换行（Quizlet 默认）" : "New line"}</option>
                    <option value="semicolon">{isZh ? "分号 ( ; )" : "Semicolon (;)"}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#5e5449]">
                  {isZh
                    ? "粘贴内容（每行一张卡，支持第 3 列填音标或例句）"
                    : "Paste cards (one per line; optional 3rd column for phonetic/example)"}
                </label>
                <textarea
                  rows={8}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder={
                    isZh
                      ? "直接从 Quizlet 导出复制粘贴，或手动输入：\napple\t苹果\t/ˈæpl/\nlook for\t寻找\nlook after - 照顾"
                      : "Paste from Quizlet Export, or type:\napple\t苹果\nlook for - to search for"
                  }
                  className="w-full rounded-xl border border-[#d6cbbb] bg-[#fffdf8] p-3.5 font-mono text-sm leading-6 text-[#241f1a] outline-none transition focus:border-[#312a22]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#efe4d3]/65 px-4 py-3 text-xs text-[#5e5449]">
                <div>
                  {parsed.cards.length > 0 ? (
                    <span>
                      {isZh
                        ? "已识别 " + parsed.cards.length + " 张闪卡（分隔符：" + sepLabelMap[parsed.detectedTermSep] + "）"
                        : "Detected " + parsed.cards.length + " cards (separator: " + sepLabelMap[parsed.detectedTermSep] + ")"}
                      {parsed.skippedLines > 0
                        ? isZh
                          ? " · 跳过 " + parsed.skippedLines + " 行空/不完整文本"
                          : " · skipped " + parsed.skippedLines + " line(s)"
                        : ""}
                    </span>
                  ) : (
                    <span>
                      {isZh
                        ? "粘贴任意词表后会实时显示识别出的闪卡数（单组最多 500 张）"
                        : "Live card count appears here as you paste (up to 500 cards)"}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  disabled={parsed.cards.length === 0}
                  onClick={handleCreateDeck}
                  className={primaryButtonClass + " disabled:cursor-not-allowed disabled:opacity-40"}
                >
                  <LayersIcon className="h-[18px] w-[18px]" />
                  <span>{isZh ? "生成闪卡组" : "Create Deck"}</span>
                </button>
              </div>
            </div>
          </section>

          <aside className="rounded-[1.75rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 p-6 shadow-[0_24px_56px_-44px_rgba(49,42,34,0.42)]">
            <h2 className="text-lg font-semibold text-[#241f1a]">
              {isZh ? "我的本地卡组" : "Your Saved Decks"}
            </h2>
            <p className="mt-1 text-xs leading-5 text-[#6c6258]">
              {isZh
                ? "保存在当前浏览器本地，免注册即可随时复习、打印或生成分享链接。"
                : "Stored locally in your browser — study, print, or share anytime with no account."}
            </p>

            {savedDecks.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-[#c9bca9] bg-[#fffaf0]/60 p-5 text-center text-xs leading-6 text-[#7c7164]">
                {isZh
                  ? "还没有自建卡组。在左侧粘贴词表，或点「填入示例」立刻体验。"
                  : "No custom decks yet. Paste a list on the left or click Load sample."}
              </div>
            ) : (
              <ul className="mt-4 space-y-3">
                {savedDecks.map((deck) => (
                  <li
                    key={deck.id}
                    className="rounded-2xl border border-[#e0d6c7] bg-[#fffdf8] p-4 transition hover:border-[#b8a893]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveDeck(deck);
                          setIsSharedDeck(false);
                          setCardIndex(0);
                          setIsFlipped(false);
                          setView("study");
                        }}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate font-semibold text-[#241f1a]">{deck.title}</p>
                        <p className="mt-0.5 text-xs text-[#7c7164]">
                          {deck.cards.length} {isZh ? "张闪卡" : "cards"}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSavedDecks(deleteCustomDeck(deck.id))}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#8a7f72] transition hover:bg-rose-50 hover:text-rose-600"
                        aria-label={isZh ? "删除 " + deck.title : "Delete " + deck.title}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      )}

      {showPrint && activeDeck ? (
        <PrintableFlashcards
          title={activeDeck.title}
          cards={activeDeck.cards}
          locale={locale}
          onClose={() => setShowPrint(false)}
        />
      ) : null}
    </div>
  );
}
