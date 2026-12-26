import GlobalSearchModal from "@/components/GlobalSearchModal";
import {
  BookIcon,
  FileTextIcon,
  GraduationCapIcon,
  HomeIcon,
  LanguageIcon,
  LayersIcon,
  LogoIcon,
  SearchIcon,
  SparklesIcon,
  WrenchIcon,
} from "@/components/Icons";
import MarkdownDocument from "@/components/MarkdownDocument";
import { loadDatasetMarkdown, loadDatasetWords } from "@/content";
import { LOCALE_STORAGE_KEY, getDictionary, getStoredLocale } from "@/i18n";
import { recordRecentLearning } from "@/lib/learning-progress";
import { prewarmSearchIndex } from "@/lib/search-store";
import {
  type AppRoute,
  type ReadingStage,
  routeToLegacyKey,
  useAppRouter,
} from "@/lib/router";
import CustomDeckPage from "@/pages/CustomDeckPage";
import HomePage from "@/pages/HomePage";
import PhrasesHubPage from "@/pages/PhrasesHubPage";
import VocabularyLearner from "@/pages/VocabularyLearner";
import type { DatasetKey, Locale, RouteKey, Word } from "@/types";
import { Suspense, lazy, startTransition, useEffect, useState } from "react";

const ActionPairsLesson = lazy(() => import("@/pages/ActionPairsLesson"));

const TRANSITION_MS = 220;

/* Preserved exports for standalone ActionPairsLesson fallback */
export const NAVIGATION_ROUTES: RouteKey[] = [
  "pep-3-1",
  "pep-3-2",
  "primary-school",
  "middle-school",
  "docs/primary-school",
  "docs/middle-school",
  "custom",
];

export const activeNavClass =
  "inline-flex min-w-max items-center justify-center gap-1.5 rounded-full bg-[#312a22] px-3.5 py-2 text-xs font-semibold text-[#f8f2e7] shadow-[0_14px_30px_-24px_rgba(49,42,34,0.55)] sm:gap-2 sm:px-4 sm:text-sm";

export const inactiveNavClass =
  "inline-flex min-w-max items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[#6c6258] transition hover:bg-[#f8f2e7] hover:text-[#312a22] sm:gap-2 sm:px-4 sm:text-sm";

export const routeIconMap: Record<RouteKey, typeof GraduationCapIcon> = {
  "middle-school": GraduationCapIcon,
  "primary-school": BookIcon,
  "pep-3-1": BookIcon,
  "pep-3-2": BookIcon,
  "docs/middle-school": FileTextIcon,
  "docs/primary-school": FileTextIcon,
  custom: LayersIcon,
};

const VOCAB_TRACK_OPTIONS: Array<{ key: DatasetKey; zh: string; en: string; count: string }> = [
  { key: "pep-3-1", zh: "新版三上", en: "PEP 3A", count: "U1–6" },
  { key: "pep-3-2", zh: "新版三下", en: "PEP 3B", count: "U1–6" },
  { key: "primary-school", zh: "小学全册", en: "Primary", count: "1,331" },
  { key: "middle-school", zh: "初中全册", en: "Middle", count: "2,895" },
];

const READING_STAGE_OPTIONS: Array<{ key: ReadingStage; zh: string; en: string }> = [
  { key: "primary-school", zh: "小学词表原文（3–6 年级）", en: "Primary Wordlist (3–6)" },
  { key: "middle-school", zh: "初中词表原文（A–Z）", en: "Middle School Wordlist (A–Z)" },
];

const PRIMARY_NAV: Array<{
  section: AppRoute["section"];
  path: string;
  zh: string;
  en: string;
  mobileZh: string;
  mobileEn: string;
  icon: typeof HomeIcon;
}> = [
  { section: "home", path: "/", zh: "首页", en: "Home", mobileZh: "首页", mobileEn: "Home", icon: HomeIcon },
  { section: "vocab", path: "/vocab/pep-3-1", zh: "词库", en: "Vocab", mobileZh: "词库", mobileEn: "Vocab", icon: BookIcon },
  { section: "phrases", path: "/phrases", zh: "短语", en: "Phrases", mobileZh: "短语", mobileEn: "Phrases", icon: SparklesIcon },
  { section: "reading", path: "/reading/primary-school", zh: "原文", en: "Reading", mobileZh: "原文", mobileEn: "Read", icon: FileTextIcon },
  { section: "studio", path: "/studio", zh: "工坊", en: "Studio", mobileZh: "工坊", mobileEn: "Studio", icon: LayersIcon },
];

function RouteStatus({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <section className="border-y border-[var(--rule)] py-12 sm:py-16">
      <div className="max-w-2xl space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#526a7f]">
          PEP Words
        </p>
        <h2 className="text-2xl font-semibold text-[#241f1a] sm:text-3xl">{title}</h2>
        <p className="text-sm leading-7 text-[#6c6258] sm:text-base">{description}</p>
        {actionLabel && onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="mt-2 inline-flex items-center rounded-full bg-[#312a22] px-4 py-2.5 text-sm font-semibold text-[#f8f2e7] transition hover:bg-[#241f1a]"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>
    </section>
  );
}

export default function App() {
  const { route, canonicalPath, queryParams, navigate } = useAppRouter();
  const [locale, setLocale] = useState<Locale>(() => getStoredLocale());
  const isZh = locale === "zh";
  const dictionary = getDictionary(locale);

  const [wordsByDataset, setWordsByDataset] = useState<Partial<Record<DatasetKey, Word[]>>>({});
  const [markdownByStage, setMarkdownByStage] = useState<Partial<Record<ReadingStage, string>>>({});
  const [failedRouteKey, setFailedRouteKey] = useState<string | null>(null);

  // Global search modal
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState("");

  // Feedback modal
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackClosing, setFeedbackClosing] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackStatus, setFeedbackStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");

  // Persist locale
  useEffect(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  // Idle prewarm for 4,480+ search index so Cmd+K opens with <1ms query latency
  useEffect(() => {
    prewarmSearchIndex(false);
  }, []);

  // Silent Cmd+K / Ctrl+K and "/" shortcuts: focus inline input on Home, open calm overlay elsewhere
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (route.section === "home") {
          window.dispatchEvent(new CustomEvent("pep-focus-home-search"));
        } else {
          setSearchInitialQuery("");
          setSearchOpen((prev) => !prev);
        }
        return;
      }
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        if (
          target?.closest("input, textarea, select") ||
          target?.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        if (route.section === "home") {
          window.dispatchEvent(new CustomEvent("pep-focus-home-search"));
        } else {
          setSearchInitialQuery("");
          setSearchOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [route.section]);

  // Record recent learning entry for Home resume strip
  useEffect(() => {
    if (route.section === "vocab") {
      const meta = VOCAB_TRACK_OPTIONS.find((t) => t.key === route.track);
      recordRecentLearning({
        path: canonicalPath,
        kind: "vocab",
        labelZh: `教材词库 · ${meta?.zh ?? route.track}`,
        labelEn: `Vocab · ${meta?.en ?? route.track}`,
      });
    } else if (route.section === "phrases" && route.packId) {
      recordRecentLearning({
        path: canonicalPath,
        kind: "phrases",
        labelZh: `高频动词短语课 · ${route.packId}`,
        labelEn: `Visual Phrases · ${route.packId}`,
      });
    } else if (route.section === "reading") {
      const meta = READING_STAGE_OPTIONS.find((s) => s.key === route.stage);
      recordRecentLearning({
        path: canonicalPath,
        kind: "reading",
        labelZh: meta?.zh ?? "教材词表原文",
        labelEn: meta?.en ?? "Original Wordlist",
      });
    } else if (route.section === "studio") {
      recordRecentLearning({
        path: "/studio",
        kind: "studio",
        labelZh: "自建闪卡与双面打印工坊",
        labelEn: "Flashcard & Print Studio",
      });
    }
  }, [route, canonicalPath]);

  // Update document title
  useEffect(() => {
    if (route.section === "home") {
      document.title = isZh ? "PEP Words · 人教版英语词表与短语册" : "PEP Words · English Vocabulary & Phrase Studio";
    } else if (route.section === "vocab") {
      const title = dictionary.datasets[route.track]?.learnerTitle ?? route.track;
      document.title = `${title} · PEP Words`;
    } else if (route.section === "phrases") {
      document.title = route.packId
        ? `${route.packId} 短语课 · PEP Words`
        : isZh
          ? "高频动词短语课 · PEP Words"
          : "Visual Phrase Lessons · PEP Words";
    } else if (route.section === "reading") {
      document.title = isZh ? "教材词表原文 · PEP Words" : "Original Wordlists · PEP Words";
    } else if (route.section === "studio") {
      document.title = isZh ? "闪卡与打印工坊 · PEP Words" : "Flashcard Studio · PEP Words";
    }
  }, [route, dictionary, isZh]);

  // Load vocab dataset on demand
  const activeVocabTrack = route.section === "vocab" ? route.track : undefined;
  const activeWords = activeVocabTrack ? wordsByDataset[activeVocabTrack] : undefined;

  useEffect(() => {
    if (!activeVocabTrack || activeWords) return;
    let cancelled = false;
    setFailedRouteKey(null);
    loadDatasetWords(activeVocabTrack)
      .then((words) => {
        if (cancelled) return;
        startTransition(() => {
          setWordsByDataset((prev) => ({ ...prev, [activeVocabTrack]: words }));
        });
      })
      .catch(() => {
        if (!cancelled) setFailedRouteKey(`vocab:${activeVocabTrack}`);
      });
    return () => {
      cancelled = true;
    };
  }, [activeVocabTrack, activeWords]);

  // Load reading markdown on demand
  const activeReadingStage = route.section === "reading" ? route.stage : undefined;
  const activeMarkdown = activeReadingStage ? markdownByStage[activeReadingStage] : undefined;

  useEffect(() => {
    if (!activeReadingStage || activeMarkdown) return;
    let cancelled = false;
    setFailedRouteKey(null);
    loadDatasetMarkdown(activeReadingStage)
      .then((md) => {
        if (cancelled) return;
        startTransition(() => {
          setMarkdownByStage((prev) => ({ ...prev, [activeReadingStage]: md }));
        });
      })
      .catch(() => {
        if (!cancelled) setFailedRouteKey(`reading:${activeReadingStage}`);
      });
    return () => {
      cancelled = true;
    };
  }, [activeReadingStage, activeMarkdown]);

  const openSearch = (initial = "") => {
    setSearchInitialQuery(initial);
    setSearchOpen(true);
  };

  const closeFeedback = () => {
    setFeedbackClosing(true);
    window.setTimeout(() => {
      setFeedbackOpen(false);
      setFeedbackClosing(false);
    }, TRANSITION_MS);
  };

  const submitFeedback = async () => {
    const message = feedbackText.trim();
    if (!message) return;
    setFeedbackStatus("submitting");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          app: "pep-words",
          message,
          locale,
          route: canonicalPath,
          url: window.location.href,
          userAgent: navigator.userAgent,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setFeedbackStatus("submitted");
      setFeedbackText("");
    } catch {
      setFeedbackStatus("error");
    }
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      {/* Minimalist Sticky Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--rule)] bg-[#f4efe6]/90 backdrop-blur-md print:hidden">
        <div className="container flex h-16 items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex shrink-0 items-center gap-2.5 text-left"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center text-[var(--accent-slate)]">
              <LogoIcon className="h-5 w-5" />
            </span>
            <div className="leading-none">
              <span className="font-editorial block text-[17px] font-semibold tracking-tight text-[var(--ink-primary)]">
                PEP Words
              </span>
              <span className="hidden text-[10px] font-medium tracking-[0.14em] text-[#7a6d5e] sm:block">
                {isZh ? "人教版英语词汇与短语" : "English Vocab & Phrases"}
              </span>
            </div>
          </button>

          {/* Desktop 5-Item Primary Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = route.section === item.section;
              return (
                <button
                  key={item.section}
                  type="button"
                  onClick={() => navigate(item.path)}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "inline-flex items-center gap-1.5 border-b-[1.5px] border-[var(--ink-primary)] px-3 py-2 text-sm font-medium text-[var(--ink-primary)] transition"
                      : "inline-flex items-center gap-1.5 border-b-[1.5px] border-transparent px-3 py-2 text-sm font-normal text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{isZh ? item.zh : item.en}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onMouseEnter={() => prewarmSearchIndex(true)}
              onFocus={() => prewarmSearchIndex(true)}
              onClick={() => {
                if (route.section === "home") {
                  window.dispatchEvent(new CustomEvent("pep-focus-home-search"));
                } else {
                  openSearch("");
                }
              }}
              aria-label={isZh ? "搜词" : "Search"}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#d6cbbb] bg-[#fbf7f0] px-3 text-xs font-medium text-[#4e463e] transition hover:border-[#9c5d30]/50 hover:text-[#1f1b16]"
            >
              <SearchIcon className="h-4 w-4 text-[#526a7f]" />
              <span>{isZh ? "搜词" : "Search"}</span>
            </button>

            <button
              type="button"
              onClick={() => setLocale((prev) => (prev === "zh" ? "en" : "zh"))}
              aria-label={isZh ? "切换语言" : "Switch language"}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[#d6cbbb] bg-[#fbf7f0] px-2.5 text-xs font-semibold text-[#526a7f] transition hover:border-[#9c5d30]/50 hover:text-[#241f1a]"
            >
              <LanguageIcon className="h-4 w-4" />
              <span>{isZh ? "EN" : "中"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setFeedbackStatus("idle");
                setFeedbackClosing(false);
                setFeedbackOpen(true);
              }}
              aria-label={dictionary.learner.feedback}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#d6cbbb] bg-[#fbf7f0] text-[#526a7f] transition hover:border-[#9c5d30]/50 hover:text-[#241f1a] sm:inline-flex"
            >
              <WrenchIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="container py-8 sm:py-10">
        {route.section === "home" && (
          <HomePage locale={locale} onNavigate={navigate} />
        )}

        {route.section === "vocab" && (
          <div className="space-y-6">
            {/* Clean Unified Track Segmented Switcher */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="tablist"
                aria-label={isZh ? "选择教材词库" : "Choose vocabulary track"}
                className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#d6cbbb] bg-[#efe5d5]/85 p-1"
              >
                {VOCAB_TRACK_OPTIONS.map((opt) => {
                  const active = route.track === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => navigate(`/vocab/${opt.key}`)}
                      className={
                        active
                          ? "inline-flex items-center gap-1.5 rounded-xl bg-[#312a22] px-3.5 py-1.5 text-xs font-semibold text-[#f8f2e7] shadow-xs sm:text-sm"
                          : "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-medium text-[#6c6258] transition hover:text-[#241f1a] sm:text-sm"
                      }
                    >
                      <span>{isZh ? opt.zh : opt.en}</span>
                      <span className={`text-[11px] ${active ? "text-[#d9cbb8]" : "text-[#948778]"}`}>
                        {opt.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {failedRouteKey === `vocab:${route.track}` ? (
              <RouteStatus
                title={isZh ? "词库加载失败" : "Failed to load word list"}
                description={isZh ? "请刷新页面重试。" : "Please refresh and try again."}
                actionLabel={isZh ? "刷新" : "Refresh"}
                onAction={() => window.location.reload()}
              />
            ) : activeWords ? (
              <VocabularyLearner
                key={route.track}
                dataset={route.track}
                words={activeWords}
                dictionary={dictionary}
                route={routeToLegacyKey(route)}
                locale={locale}
                queryParams={queryParams}
              />
            ) : (
              <RouteStatus
                title={dictionary.datasets[route.track]?.learnerTitle ?? route.track}
                description={isZh ? "正在加载当前教材词库…" : "Loading vocabulary list…"}
              />
            )}
          </div>
        )}

        {route.section === "phrases" &&
          (route.packId ? (
            <Suspense
              fallback={
                <RouteStatus
                  title={isZh ? "短语视觉课" : "Phrase Studio"}
                  description={isZh ? "正在加载动态短语卡…" : "Loading visual phrase cards…"}
                />
              }
            >
              <ActionPairsLesson
                embedded
                locale={locale}
                routePackId={route.packId}
                queryParams={queryParams}
                onSelectPack={(packId) => navigate(`/phrases/${encodeURIComponent(packId)}`)}
                onBackToHub={() => navigate("/phrases")}
              />
            </Suspense>
          ) : (
            <PhrasesHubPage
              locale={locale}
              onSelectPack={(packId) => navigate(`/phrases/${encodeURIComponent(packId)}`)}
            />
          ))}

        {route.section === "reading" && (
          <div className="space-y-6">
            <div
              role="tablist"
              aria-label={isZh ? "选择词表原文" : "Choose wordlist stage"}
              className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#d6cbbb] bg-[#efe5d5]/85 p-1"
            >
              {READING_STAGE_OPTIONS.map((opt) => {
                const active = route.stage === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => navigate(`/reading/${opt.key}`)}
                    className={
                      active
                        ? "rounded-xl bg-[#312a22] px-4 py-1.5 text-xs font-semibold text-[#f8f2e7] shadow-xs sm:text-sm"
                        : "rounded-xl px-4 py-1.5 text-xs font-medium text-[#6c6258] transition hover:text-[#241f1a] sm:text-sm"
                    }
                  >
                    {isZh ? opt.zh : opt.en}
                  </button>
                );
              })}
            </div>

            {failedRouteKey === `reading:${route.stage}` ? (
              <RouteStatus
                title={isZh ? "原文加载失败" : "Failed to load document"}
                description={isZh ? "请刷新页面重试。" : "Please refresh and try again."}
                actionLabel={isZh ? "刷新" : "Refresh"}
                onAction={() => window.location.reload()}
              />
            ) : activeMarkdown ? (
              <MarkdownDocument
                markdown={activeMarkdown}
                badge={dictionary.datasets[route.stage].documentBadge}
                title={dictionary.datasets[route.stage].documentTitle}
                description={dictionary.datasets[route.stage].documentDescription}
              />
            ) : (
              <RouteStatus
                title={dictionary.datasets[route.stage].documentTitle}
                description={isZh ? "正在读取词表原文…" : "Loading vocabulary document…"}
              />
            )}
          </div>
        )}

        {route.section === "studio" && (
          <CustomDeckPage locale={locale} sharedDeckParam={queryParams.get("deck")} />
        )}
      </main>

      {/* Clean Minimal Editorial Footer (desktop) */}
      <footer className="mt-8 hidden border-t border-[#e3d9c9] py-6 text-xs text-[#7a6d5e] md:block print:hidden">
        <div className="container flex items-center justify-between gap-4">
          <span>PEP Words · {isZh ? "免登录、无广告的轻量英语词汇学习工具" : "Lightweight ad-free English learning studio"}</span>
          <div className="flex items-center gap-4">
            <a href="/seo/" className="transition hover:text-[#241f1a]">
              {isZh ? "词表索引" : "SEO Index"}
            </a>
            <a href="https://lizliz.xyz/" className="transition hover:text-[#241f1a]">
              lizliz.xyz
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom TabBar (5 clear tabs, zero horizontal pill crowding) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#d6cbbb] bg-[#faf5ec]/95 backdrop-blur-md md:hidden print:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="grid grid-cols-5 px-1 py-1.5">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = route.section === item.section;
            return (
              <button
                key={item.section}
                type="button"
                onClick={() => navigate(item.path)}
                aria-current={isActive ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition ${
                  isActive ? "text-[#241f1a] font-semibold" : "text-[#7a6d5e]"
                }`}
              >
                <span
                  className={`inline-flex h-7 w-11 items-center justify-center rounded-full transition ${
                    isActive ? "bg-[#312a22] text-[#f8f2e7]" : ""
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span>{isZh ? item.mobileZh : item.mobileEn}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Global Instant Search Modal */}
      <GlobalSearchModal
        open={searchOpen}
        initialQuery={searchInitialQuery}
        locale={locale}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      {/* Lightweight Feedback Modal */}
      {feedbackOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#241f1a]/40 p-4 backdrop-blur-[2px] ${
            feedbackClosing ? "opacity-0" : "opacity-100"
          } transition-opacity duration-200`}
          onClick={closeFeedback}
        >
          <div
            className="w-full max-w-md rounded-[1.75rem] border border-[#d6cbbb] bg-[#fbf7f0] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold text-[#241f1a]">{dictionary.learner.feedback}</h2>
            <p className="mt-1 text-xs text-[#6c6258]">
              {isZh ? "发现词条错误或有改进建议？直接留言即可。" : "Spot a typo or have an idea? Drop a quick note."}
            </p>
            <textarea
              rows={4}
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder={isZh ? "写下你的想法…" : "Write your feedback…"}
              className="mt-4 w-full rounded-2xl border border-[#d6cbbb] bg-[#fffdf9] p-3 text-sm text-[#241f1a] focus:border-[#526a7f] focus:outline-none"
            />
            {feedbackStatus === "submitted" && (
              <p className="mt-2 text-xs font-medium text-emerald-700">
                {isZh ? "已收到反馈，感谢！" : "Feedback received, thank you!"}
              </p>
            )}
            {feedbackStatus === "error" && (
              <p className="mt-2 text-xs font-medium text-rose-700">
                {isZh ? "发送失败，请稍后重试。" : "Failed to send, please try again."}
              </p>
            )}
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={closeFeedback}
                className="rounded-full border border-[#d6cbbb] px-4 py-1.5 text-xs font-semibold text-[#5f564d] hover:bg-[#efe7da]"
              >
                {isZh ? "关闭" : "Close"}
              </button>
              <button
                type="button"
                disabled={feedbackStatus === "submitting" || !feedbackText.trim()}
                onClick={submitFeedback}
                className="rounded-full bg-[#312a22] px-4 py-1.5 text-xs font-semibold text-[#f8f2e7] hover:bg-[#1f1a15] disabled:opacity-40"
              >
                {feedbackStatus === "submitting" ? (isZh ? "发送中…" : "Sending…") : isZh ? "提交" : "Send"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
