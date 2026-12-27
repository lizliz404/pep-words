import {
  CardsIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GridIcon,
  HeartFilledIcon,
  HeartIcon,
  ListIcon,
  PrinterIcon,
  QuizIcon,
  SearchIcon,
  VolumeIcon,
} from "@/components/Icons";
import FavoritesList from "@/components/FavoritesList";
import { playExampleAudio, playUnitSentence, playWordAudio } from "@/lib/audio";
import PrintableFlashcards from "@/components/PrintableFlashcards";
import QuizMode from "@/components/QuizMode";
import ShareButton from "@/components/ShareButton";
import { buildRouteShareUrl, wordToFlashcard } from "@/lib/custom-decks";
import { filterDatasetWords } from "@/lib/search-engine";
import { useFavorites } from "@/hooks/useFavorites";
import { useQuiz } from "@/hooks/useQuiz";
import type { Dictionary } from "@/i18n";
import type { DatasetKey, Locale, QuizResult, RouteKey, Word } from "@/types";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";

type ViewMode = "list" | "cards" | "favorites" | "quiz";

//  Apple/Linear Style Buttons: Clean, subtle scaling, precise borders
export const primaryButtonClass =
  "inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#312a22] px-4 py-2 text-[13px] font-medium text-[#f8f2e7] transition-all duration-200 hover:bg-[#241f1a] hover:shadow-md active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm";

export const secondaryButtonClass =
  "inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#d6cbbb] bg-[#f8f2e7] px-3.5 py-2 text-[13px] font-medium text-[#4a4138] transition-all duration-200 hover:border-[#b8a893] hover:bg-[#f3eadc] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm";

export const speakerButtonClass =
  "flex h-11 w-11 items-center justify-center rounded-full bg-[#e8dfd1] text-[#6c6258] transition-colors hover:bg-[#d6cbbb] hover:text-[#312a22]";

const activeChipClass =
  "inline-flex items-center justify-center min-w-[2.5rem] h-10 rounded-lg bg-[#312a22] px-4 text-sm font-medium text-[#f8f2e7] shadow-sm transition-all duration-200";

const inactiveChipClass =
  "inline-flex items-center justify-center min-w-[2.5rem] h-10 rounded-lg bg-transparent px-4 text-sm font-medium text-[#6c6258] transition-all duration-200 hover:bg-[#e8dfd1] hover:text-[#312a22]";

interface VocabularyLearnerProps {
  dataset: DatasetKey;
  words: Word[];
  dictionary: Dictionary;
  route?: RouteKey;
  locale?: Locale;
  queryParams?: URLSearchParams;
}

export default function VocabularyLearner({
  dataset,
  words,
  dictionary,
  route,
  locale = "zh",
  queryParams,
}: VocabularyLearnerProps) {
  const datasetInfo = dictionary.datasets[dataset];
  const favorites = useFavorites(dataset);
  const quiz = useQuiz();

  const initialQueryParam = queryParams?.get("q") ?? "";
  const [searchQuery, setSearchQuery] = useState(initialQueryParam);
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const initialLetterParam = queryParams?.get("unit") || queryParams?.get("letter");
  useEffect(() => {
    if (initialQueryParam) setSearchQuery(initialQueryParam);
  }, [initialQueryParam]);
  const initialModeParam = queryParams?.get("mode");
  const [selectedLetter, setSelectedLetter] = useState(() => {
    if (initialLetterParam && words.some((w) => w.letter === initialLetterParam)) {
      return initialLetterParam;
    }
    return words[0]?.letter ?? "A";
  });
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    initialModeParam === "cards" ? "cards" : "list",
  );
  const [showPrint, setShowPrint] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);

  const letters = useMemo(() => {
    return Array.from(new Set(words.map((word) => word.letter))).sort();
  }, [words]);

  const hasUnits = useMemo(() => words.some((word) => word.unitId), [words]);
  const [unitSentencesMap, setUnitSentencesMap] = useState<Record<string, { id: string; en: string; cn: string }[]> | null>(null);

  useEffect(() => {
    if (!hasUnits || unitSentencesMap) return;
    let cancelled = false;
    import("@/data/pep2024/unit-sentences.json")
      .then((mod) => {
        if (!cancelled) {
          setUnitSentencesMap((mod.default ?? mod) as Record<string, { id: string; en: string; cn: string }[]>);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [hasUnits, unitSentencesMap]);

  const letterUnitMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const word of words) {
      if (word.unitId && !map.has(word.letter)) {
        map.set(word.letter, word.unitId);
      }
    }
    return map;
  }, [words]);

  const activeUnitSentences = useMemo(() => {
    if (deferredSearchQuery.trim()) return null;
    const unitId = letterUnitMap.get(selectedLetter);
    if (!unitId) return null;
    return unitSentencesMap?.[unitId] ?? null;
  }, [deferredSearchQuery, letterUnitMap, selectedLetter, unitSentencesMap]);

  useEffect(() => {
    if (initialLetterParam && words.some((w) => w.letter === initialLetterParam)) {
      setSelectedLetter(initialLetterParam);
    }
  }, [initialLetterParam, words]);

  const { filteredWords, matchHints } = useMemo(() => {
    const query = deferredSearchQuery.trim();
    if (query) {
      const res = filterDatasetWords(words, query, dataset);
      return { filteredWords: res.words, matchHints: res.hints };
    }
    return {
      filteredWords: words.filter((word) => word.letter === selectedLetter),
      matchHints: new Map<string, string>(),
    };
  }, [dataset, deferredSearchQuery, selectedLetter, words]);

  useEffect(() => {
    if (!letters.includes(selectedLetter) && letters.length > 0) {
      setSelectedLetter(letters[0]);
    }
  }, [letters, selectedLetter]);

  useEffect(() => {
    if (currentCardIndex >= filteredWords.length) {
      setCurrentCardIndex(0);
    }

    setIsFlipped(false);
  }, [currentCardIndex, filteredWords.length]);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, []);

  const clearAutoAdvanceTimer = () => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  };

  const favoriteWords = favorites.getFavoriteWords(words);
  const currentCard = filteredWords[currentCardIndex];
  const hasActiveSearch = deferredSearchQuery.trim().length > 0;

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedLetter(letters[0] ?? "A");
    setCurrentCardIndex(0);
    setViewMode("list");
  };

  const startQuiz = () => {
    if (filteredWords.length === 0) return;
    clearAutoAdvanceTimer();
    quiz.generateQuiz(filteredWords, Math.min(10, filteredWords.length));
    setQuizResult(null);
    setViewMode("quiz");
  };

  const exportFavorites = () => {
    const didExport = favorites.exportFavoriteWords(words);
    if (!didExport) {
      window.alert(dictionary.learner.exportEmpty);
    }
  };

  const submitQuiz = () => {
    clearAutoAdvanceTimer();
    setQuizResult(quiz.submitQuiz());
  };

  const exitQuiz = () => {
    clearAutoAdvanceTimer();
    quiz.exitQuiz();
    setQuizResult(null);
    setViewMode("list");
  };

  const handleQuizAnswerSelect = (answer: string) => {
    clearAutoAdvanceTimer();
    quiz.answerQuestion(answer);

    const isLastQuestion =
      quiz.currentQuestionIndex === quiz.questions.length - 1;

    autoAdvanceTimerRef.current = window.setTimeout(() => {
      autoAdvanceTimerRef.current = null;

      if (isLastQuestion) {
        submitQuiz();
        return;
      }

      quiz.nextQuestion();
    }, 220);
  };

  const playPronunciation = (word: string) => {
    playWordAudio(word);
  };

  const playExample = (word: Word) => {
    if (!playExampleAudio(word.word)) {
      playWordAudio(word.exampleEn || word.word);
    }
  };

  const moveCard = (direction: "prev" | "next") => {
    setCurrentCardIndex((index) => {
      if (direction === "prev") return Math.max(0, index - 1);
      return Math.min(filteredWords.length - 1, index + 1);
    });
  };

  useEffect(() => {
    if (viewMode !== "cards") {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, button")) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveCard("prev");
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveCard("next");
      }

      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        setIsFlipped((value) => !value);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filteredWords.length, currentCardIndex, viewMode]);

  const cardProgress =
    filteredWords.length > 0
      ? ((currentCardIndex + 1) / filteredWords.length) * 100
      : 0;

  const resultsLabel = deferredSearchQuery.trim()
    ? dictionary.learner.searchResults(filteredWords.length)
    : dictionary.learner.letterResults(selectedLetter, filteredWords.length);

  const stats = [
    { label: dictionary.learner.words, value: words.length.toLocaleString() },
    { label: dictionary.learner.visible, value: filteredWords.length.toLocaleString() },
    { label: dictionary.learner.favorites, value: favorites.favoriteCount.toLocaleString() },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-12 text-[#312a22] sm:space-y-10 sm:pb-20">
      {/* 优雅的头部区域 */}
      <header className="flex flex-col gap-5 pt-0 md:flex-row md:items-end md:justify-between sm:gap-6 sm:pt-4">
        <div className="max-w-2xl space-y-2.5 sm:space-y-4">
          <div className="inline-flex items-center rounded-md bg-[#e8dfd1] px-2.5 py-1 text-xs font-medium text-[#6c6258]">
            {datasetInfo.learnerBadge}
          </div>
          <h1 className="font-editorial text-[1.7rem] font-semibold leading-[1.35] text-[#241f1a] sm:text-4xl">
            {datasetInfo.learnerTitle}
          </h1>
          <p className="text-[15px] leading-[1.85] text-[#6c6258] sm:text-base">
            {datasetInfo.learnerDescription}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
            {stats.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="text-[#8a7f72]">{item.label}</span>
                <span className="font-medium text-[#312a22]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="-mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-0.5 no-scrollbar sm:mx-0 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:px-0">
          <button
            type="button"
            onClick={startQuiz}
            disabled={filteredWords.length === 0}
            className={primaryButtonClass}
          >
            <QuizIcon className="h-[18px] w-[18px]" />
            {dictionary.learner.startQuiz}
          </button>
          <button
            type="button"
            onClick={() => {
              clearAutoAdvanceTimer();
              setViewMode("favorites");
              setQuizResult(null);
            }}
            className={secondaryButtonClass}
          >
            {favorites.favoriteCount > 0 ? (
              <HeartFilledIcon className="h-[18px] w-[18px] text-rose-500" />
            ) : (
              <HeartIcon className="h-[18px] w-[18px] text-slate-500" />
            )}
            {dictionary.learner.favoritesButton(favorites.favoriteCount)}
          </button>
          <button
            type="button"
            onClick={() => setShowPrint(true)}
            disabled={filteredWords.length === 0}
            className={secondaryButtonClass}
          >
            <PrinterIcon className="h-[18px] w-[18px]" />
            <span>打印双面卡</span>
          </button>
          <ShareButton
            getUrl={() =>
              buildRouteShareUrl(route ?? dataset, {
                [hasUnits ? "unit" : "letter"]: selectedLetter,
                mode: viewMode === "cards" ? "cards" : undefined,
              })
            }
            label="分享链接"
            copiedLabel="已复制链接"
            className={secondaryButtonClass}
          />
          <button
            type="button"
            onClick={exportFavorites}
            disabled={favorites.favoriteCount === 0}
            className={secondaryButtonClass}
          >
            {dictionary.learner.exportFavorites}
          </button>
        </div>
      </header>



      {/* 极简的工具栏：搜索与视图切换 */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
            <SearchIcon className="h-5 w-5" />
          </div>
          <input
            id={`search-${dataset}`}
            type="text"
            placeholder={dictionary.learner.searchPlaceholder}
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setViewMode("list");
              setCurrentCardIndex(0);
            }}
            className="block w-full rounded-xl border border-[#d6cbbb] bg-[#e8dfd1]/70 py-3 pl-11 pr-4 text-[16px] text-[#312a22] transition-all placeholder:text-[#8a7f72] focus:bg-[#f8f2e7] focus:ring-2 focus:ring-[#312a22] focus:outline-none sm:text-sm"
          />
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden text-sm font-medium text-[#8a7f72] sm:block">{resultsLabel}</span>
          
          {/* iOS风格的分段控制器 */}
          <div className="flex items-center rounded-xl bg-[#e8dfd1] p-1">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                viewMode === "list"
                  ? "bg-[#f8f2e7] text-[#312a22] shadow-sm"
                  : "text-[#6c6258] hover:text-[#312a22]"
              }`}
            >
              <ListIcon className="h-4 w-4" />
              {dictionary.learner.list}
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode("cards");
                setCurrentCardIndex(0);
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                viewMode === "cards"
                  ? "bg-[#f8f2e7] text-[#312a22] shadow-sm"
                  : "text-[#6c6258] hover:text-[#312a22]"
              }`}
            >
              <GridIcon className="h-4 w-4" />
              {dictionary.learner.cards}
            </button>
          </div>
        </div>
      </section>

      {/* 主体内容区 */}
      {viewMode === "quiz" ? (
        <QuizMode
          currentQuestion={quiz.currentQuestion}
          currentQuestionIndex={quiz.currentQuestionIndex}
          totalQuestions={quiz.questions.length}
          currentAnswer={quiz.currentAnswer}
          isSubmitted={quiz.isSubmitted}
          onAnswerSelect={handleQuizAnswerSelect}
          onPrev={() => {
            clearAutoAdvanceTimer();
            quiz.prevQuestion();
          }}
          onExit={exitQuiz}
          quizResult={quizResult ?? undefined}
          messages={{
            ...dictionary.quiz,
            progress: dictionary.quiz.progress(
              quiz.currentQuestionIndex + 1,
              quiz.questions.length
            ),
          }}
        />
      ) : viewMode === "favorites" ? (
        <FavoritesList
          favorites={favoriteWords}
          onRemoveFavorite={favorites.toggleFavorite}
          onPlayPronunciation={(word) => playPronunciation(word)}
          messages={{
            emptyTitle: dictionary.favorites.emptyTitle,
            emptyDescription: dictionary.favorites.emptyDescription,
            count: dictionary.favorites.count(favoriteWords.length),
            play: dictionary.favorites.play,
            remove: dictionary.favorites.remove,
          }}
        />
      ) : viewMode === "cards" ? (
        <section className="mx-auto max-w-3xl space-y-8">
          {currentCard ? (
            <>
              {/* 高端卡片设计：摒弃花哨渐变，采用纯净的大量留白与精致排版 */}
              <div
                role="button"
                tabIndex={0}
                aria-label={isFlipped ? dictionary.learner.returnWord : dictionary.learner.revealMeaning}
                onClick={() => setIsFlipped((value) => !value)}
                onTouchStart={(event) => {
                  touchStartXRef.current = event.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(event) => {
                  const startX = touchStartXRef.current;
                  const endX = event.changedTouches[0]?.clientX ?? null;
                  touchStartXRef.current = null;
                  if (startX === null || endX === null) return;
                  const dx = endX - startX;
                  if (Math.abs(dx) > 48) {
                    moveCard(dx < 0 ? "next" : "prev");
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setIsFlipped((value) => !value);
                  }
                }}
                className="group relative flex min-h-[440px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[2.5rem] border border-[#d6cbbb] bg-[#f8f2e7] p-10 text-center shadow-[0_24px_70px_-54px_rgba(49,42,34,0.5)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_82px_-54px_rgba(49,42,34,0.58)] focus:outline-none focus:ring-4 focus:ring-[#d6cbbb]"
              >
                {!isFlipped ? (
                  <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
                    <span className="mb-8 rounded-full bg-[#e8dfd1] px-3 py-1 text-xs font-semibold tracking-widest text-[#8a7f72]">
                      {dictionary.learner.word}
                    </span>
                    <h2 className="text-5xl font-semibold text-[#241f1a] sm:text-6xl">
                      {currentCard.word}
                    </h2>
                    {currentCard.phonetic && (
                      <p className="mt-6 font-ipa text-lg text-[var(--ink-muted)]">
                        {currentCard.phonetic}
                      </p>
                    )}
                    <p className="absolute bottom-8 text-sm text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {dictionary.learner.revealMeaning}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
                    <span className="mb-8 rounded-full bg-[#e8dfd1] px-3 py-1 text-xs font-semibold tracking-widest text-[#8a7f72]">
                      {dictionary.learner.meaning}
                    </span>
                    <p className="max-w-xl text-2xl font-medium leading-[1.85] text-[#3d352d] sm:text-3xl">
                      {currentCard.meaning}
                    </p>
                    {currentCard.pos && (
                      <span className="mt-8 rounded-md border border-[#d6cbbb] bg-[#eee6d8] px-3 py-1 text-sm font-medium text-[#6c6258]">
                        {currentCard.pos}
                      </span>
                    )}
                    {currentCard.exampleEn && (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          playExample(currentCard);
                        }}
                        className="mt-6 flex max-w-xl items-start gap-2 rounded-xl px-4 py-2 text-left transition-colors hover:bg-[#eee6d8]"
                      >
                        <VolumeIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#b8a893]" />
                        <span>
                          <span className="block text-base leading-7 text-[#4a4138]">
                            {currentCard.exampleEn}
                          </span>
                          {currentCard.exampleCn && (
                            <span className="block text-sm leading-6 text-[#8a7f72]">
                              {currentCard.exampleCn}
                            </span>
                          )}
                        </span>
                      </button>
                    )}
                    <p className="absolute bottom-8 text-sm text-slate-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {dictionary.learner.returnWord}
                    </p>
                  </div>
                )}
              </div>

              {/* 卡片控制台 */}
              <div className="flex flex-col gap-6 rounded-2xl border border-[#d6cbbb] bg-[#f8f2e7] p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => playPronunciation(currentCard.word)}
                    className={speakerButtonClass}
                    aria-label={dictionary.learner.playPronunciation}
                  >
                    <VolumeIcon className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => favorites.toggleFavorite(currentCard.id)}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8dfd1] text-[#6c6258] transition-colors hover:bg-rose-50 hover:text-rose-500"
                    aria-label={dictionary.learner.save}
                  >
                    {favorites.isFavorite(currentCard.id) ? (
                      <HeartFilledIcon className="h-5 w-5 text-rose-500" />
                    ) : (
                      <HeartIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>

                <div className="flex flex-1 items-center gap-4 px-4 sm:px-8">
                  <span className="text-sm font-medium text-slate-400 tabular-nums">
                    {currentCardIndex + 1}
                  </span>
                  <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#e8dfd1]">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-[#312a22] transition-all duration-300 ease-out"
                      style={{ width: `${cardProgress}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-slate-400 tabular-nums">
                    {filteredWords.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveCard("prev")}
                    disabled={currentCardIndex === 0}
                    className={secondaryButtonClass}
                  >
                    <ChevronLeftIcon className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCard("next")}
                    disabled={currentCardIndex === filteredWords.length - 1}
                    className={secondaryButtonClass}
                  >
                    <ChevronRightIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <p className="text-center text-sm text-[#8a7f72]">
                {dictionary.learner.shortcutsHint}
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-[#d6cbbb] bg-[#eee6d8]/60 px-6 py-24 text-center">
              <SearchIcon className="mb-4 h-8 w-8 text-[#b8a893]" />
              <p className="text-xl font-semibold text-[#241f1a]">
                {dictionary.learner.noMatchesTitle}
              </p>
              <p className="mt-2 max-w-md text-sm leading-7 text-[#6c6258]">
                {dictionary.learner.noMatches}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className={`${secondaryButtonClass} mt-6`}
              >
                {hasActiveSearch
                  ? dictionary.learner.clearSearch
                  : dictionary.learner.resetLetterFilter}
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="space-y-8">
          {/* 字母索引栏 */}
          <div className="-mx-1 flex flex-nowrap gap-1.5 overflow-x-auto border-b border-[#d6cbbb] px-1 pb-4 no-scrollbar sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-6">
            {letters.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => {
                  setSelectedLetter(letter);
                  setSearchQuery("");
                  setViewMode("list");
                  setCurrentCardIndex(0);
                }}
                className={
                  selectedLetter === letter && searchQuery === ""
                    ? activeChipClass
                    : inactiveChipClass
                }
              >
                {letter}
              </button>
            ))}
          </div>

          {/* 单元串词句子（2024 新教材） */}
          {activeUnitSentences && (
            <div className="rounded-2xl border border-[#d6cbbb] bg-[#f8f2e7] p-5 shadow-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#8a7f72]">
                {dictionary.learner.unitSentencesHint}
              </p>
              <ul className="space-y-1">
                {activeUnitSentences.map((sentence) => (
                  <li key={sentence.id}>
                    <button
                      type="button"
                      onClick={() => playUnitSentence(sentence.id)}
                      className="group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#eee6d8]"
                    >
                      <VolumeIcon className="mt-1 h-4 w-4 shrink-0 text-[#b8a893] transition-colors group-hover:text-[#312a22]" />
                      <span className="min-w-0">
                        <span className="block text-[15px] font-medium leading-6 text-[#2a241f]">
                          {sentence.en}
                        </span>
                        <span className="block text-sm leading-6 text-[#8a7f72]">
                          {sentence.cn}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 列表视图 — 词典式发丝线索引 */}
          <div className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
            {filteredWords.map((word, index) => {
              const isFavorite = favorites.isFavorite(word.id);

              return (
                <article
                  key={word.id}
                  className="group flex flex-col gap-4 py-6 transition-colors hover:bg-[var(--paper-surface)]/45 sm:flex-row sm:items-start sm:justify-between sm:px-3"
                  style={{ contentVisibility: "auto" }}
                >
                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h2 className="font-editorial text-2xl font-semibold text-[var(--ink-primary)]">
                        {word.word}
                      </h2>
                      {matchHints.get(word.id) && (
                        <span className="inline-flex items-center rounded-md bg-[#eadcc7] px-1.5 py-0.5 text-[11px] font-medium text-[#7c4720]">
                          {matchHints.get(word.id)}
                        </span>
                      )}
                      {word.phonetic && (
                        <span className="font-ipa text-sm text-[var(--ink-muted)]">
                          {word.phonetic}
                        </span>
                      )}
                      {word.pos && (
                        <span className="ml-2 rounded-md bg-[#e8dfd1] px-2 py-0.5 text-xs font-medium text-[#6c6258]">
                          {word.pos}
                        </span>
                      )}
                    </div>
                    <p className="text-[15px] leading-[1.85] text-[#5f564d] sm:text-base">
                      {word.meaning}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100 focus-within:opacity-100">
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentCardIndex(index);
                        setViewMode("cards");
                        setIsFlipped(false);
                      }}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eee6d8] text-[#6c6258] transition-colors hover:bg-[#e8dfd1] hover:text-[#312a22]"
                      aria-label={dictionary.learner.openCard}
                    >
                      <CardsIcon className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => playPronunciation(word.word)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eee6d8] text-[#6c6258] transition-colors hover:bg-[#e8dfd1] hover:text-[#312a22]"
                      aria-label={dictionary.learner.playPronunciation}
                    >
                      <VolumeIcon className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => favorites.toggleFavorite(word.id)}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isFavorite
                          ? "bg-rose-50 text-rose-500 hover:bg-rose-100"
                          : "bg-[#eee6d8] text-[#6c6258] hover:bg-[#e8dfd1] hover:text-[#312a22]"
                      }`}
                      aria-label={isFavorite ? dictionary.learner.saved : dictionary.learner.save}
                    >
                      {isFavorite ? (
                        <HeartFilledIcon className="h-5 w-5" />
                      ) : (
                        <HeartIcon className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}

            {filteredWords.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#d6cbbb] bg-[#eee6d8]/60 px-6 py-20 text-center">
                <SearchIcon className="mb-4 h-8 w-8 text-[#b8a893]" />
                <p className="text-xl font-semibold text-[#241f1a]">
                  {dictionary.learner.noMatchesTitle}
                </p>
                <p className="mt-2 max-w-md text-sm leading-7 text-[#6c6258]">
                  {dictionary.learner.noMatches}
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className={`${secondaryButtonClass} mt-6`}
                >
                  {hasActiveSearch
                    ? dictionary.learner.clearSearch
                    : dictionary.learner.resetLetterFilter}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <footer className="pt-12 text-center">
        <p className="text-xs text-[#8a7f72]">{dictionary.learner.privacyNote}</p>
      </footer>
      {showPrint ? (
        <PrintableFlashcards
          title={`${datasetInfo.learnerTitle} · ${selectedLetter}`}
          cards={filteredWords.map(wordToFlashcard)}
          locale={locale}
          onClose={() => setShowPrint(false)}
        />
      ) : null}
    </div>
  );
}