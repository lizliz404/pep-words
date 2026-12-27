import {
  BookIcon,
  FileTextIcon,
  GraduationCapIcon,
  HomeIcon,
  LayersIcon,
  LogoIcon,
  SearchIcon,
  SparklesIcon,
  WrenchIcon,
} from "@/components/Icons";
import { loadDatasetMarkdown, loadDatasetWords } from "@/content";
import { getDictionary } from "@/i18n";
import { recordRecentLearning } from "@/lib/learning-progress";
import {
  type AppRoute,
  type ReadingStage,
  routeToLegacyKey,
  useAppRouter,
} from "@/lib/router";
import { prewarmSearchIndex } from "@/lib/search-store";
import HomePage from "@/pages/HomePage";
import type { DatasetKey, RouteKey, Word } from "@/types";
import { Suspense, lazy, startTransition, useEffect, useState } from "react";

const loadVocabularyLearner = () => import("@/pages/VocabularyLearner");
const loadPhrasesHubPage = () => import("@/pages/PhrasesHubPage");
const loadActionPairsLesson = () => import("@/pages/ActionPairsLesson");
const loadCustomDeckPage = () => import("@/pages/CustomDeckPage");
const loadMarkdownDocument = () => import("@/components/MarkdownDocument");
const loadGlobalSearchModal = () => import("@/components/GlobalSearchModal");

const VocabularyLearner = lazy(loadVocabularyLearner);
const PhrasesHubPage = lazy(loadPhrasesHubPage);
const ActionPairsLesson = lazy(loadActionPairsLesson);
const CustomDeckPage = lazy(loadCustomDeckPage);
const MarkdownDocument = lazy(loadMarkdownDocument);
const GlobalSearchModal = lazy(loadGlobalSearchModal);

const prefetchedSections = new Set<string>();
function prefetchSection(section: AppRoute["section"] | "search") {
  if (prefetchedSections.has(section)) return;
  prefetchedSections.add(section);
  switch (section) {
    case "vocab":
      void loadVocabularyLearner();
      break;
    case "phrases":
      void loadPhrasesHubPage();
      void loadActionPairsLesson();
      break;
    case "reading":
      void loadMarkdownDocument();
      break;
    case "studio":
      void loadCustomDeckPage();
      break;
    case "search":
      void loadGlobalSearchModal();
      prewarmSearchIndex(true);
      break;
    default:
      break;
  }
}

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

const VOCAB_TRACK_OPTIONS: Array<{ key: DatasetKey; label: string; count: string }> = [
  { key: "pep-3-1", label: "新版三上", count: "U1–6" },
  { key: "pep-3-2", label: "新版三下", count: "U1–6" },
  { key: "primary-school", label: "小学全册", count: "1,331" },
  { key: "middle-school", label: "初中全册", count: "2,895" },
];

const READING_STAGE_OPTIONS: Array<{ key: ReadingStage; label: string }> = [
  { key: "primary-school", label: "小学词表原文（3–6 年级）" },
  { key: "middle-school", label: "初中词表原文（A–Z）" },
];

const PRIMARY_NAV: Array<{
  section: AppRoute["section"];
  path: string;
  label: string;
  icon: typeof HomeIcon;
}> = [
  { section: "home", path: "/", label: "首页", icon: HomeIcon },
  { section: "vocab", path: "/vocab/pep-3-1", label: "词库", icon: BookIcon },
  { section: "phrases", path: "/phrases", label: "短语", icon: SparklesIcon },
  { section: "reading", path: "/reading/primary-school", label: "原文", icon: FileTextIcon },
  { section: "studio", path: "/studio", label: "工坊", icon: LayersIcon },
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
        <p className="text-[15px] leading-[1.85] text-[#6c6258] sm:text-base">{description}</p>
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

function LightRouteFallback() {
  return (
    <div className="py-12" aria-busy="true">
      <div className="h-5 w-28 rounded bg-[#e8dfd1]/80" />
      <div className="mt-4 h-8 w-64 max-w-full rounded bg-[#e8dfd1]/60" />
      <div className="mt-6 space-y-3">
        <div className="h-4 w-full max-w-xl rounded bg-[#e8dfd1]/45" />
        <div className="h-4 w-4/5 max-w-lg rounded bg-[#e8dfd1]/45" />
      </div>
    </div>
  );
}

export default function App() {
  const { route, canonicalPath, queryParams, navigate } = useAppRouter();
  const dictionary = getDictionary();

  const [wordsByDataset, setWordsByDataset] = useState<Partial<Record<DatasetKey, Word[]>>>({});
  const [markdownByStage, setMarkdownByStage] = useState<Partial<Record<ReadingStage, string>>>({});
  const [failedRouteKey, setFailedRouteKey] = useState<string | null>(null);

  // Global search modal (lazy-mounted on subpages)
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState("");

  // Feedback modal
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackClosing, setFeedbackClosing] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackStatus, setFeedbackStatus] = useState<
    "idle" | "submitting" | "submitted" | "error"
  >("idle");

  useEffect(() => {
    document.documentElement.lang = "zh-CN";
  }, []);

  // Gentle idle prefetch of lightweight route UI chunks ONLY after initial page load settles
  useEffect(() => {
    let timer: number | null = null;
    const schedule = () => {
      timer = window.setTimeout(() => {
        prefetchSection("vocab");
        prefetchSection("phrases");
      }, 1500);
    };
    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }
    return () => {
      if (timer !== null) window.clearTimeout(timer);
      window.removeEventListener("load", schedule);
    };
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
        if (target?.closest("input, textarea, select") || target?.isContentEditable) {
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
        labelZh: `教材词库 · ${meta?.label ?? route.track}`,
        labelEn: `教材词库 · ${meta?.label ?? route.track}`,
      });
    } else if (route.section === "phrases" && route.packId) {
      recordRecentLearning({
        path: canonicalPath,
        kind: "phrases",
        labelZh: `高频动词短语课 · ${route.packId}`,
        labelEn: `高频动词短语课 · ${route.packId}`,
      });
    } else if (route.section === "reading") {
      const meta = READING_STAGE_OPTIONS.find((s) => s.key === route.stage);
      recordRecentLearning({
        path: canonicalPath,
        kind: "reading",
        labelZh: meta?.label ?? "教材词表原文",
        labelEn: meta?.label ?? "教材词表原文",
      });
    } else if (route.section === "studio") {
      recordRecentLearning({
        path: "/studio",
        kind: "studio",
        labelZh: "自建闪卡与双面打印工坊",
        labelEn: "自建闪卡与双面打印工坊",
      });
    }
  }, [route, canonicalPath]);

  // Update document title
  useEffect(() => {
    if (route.section === "home") {
      document.title = "PEP Words · 人教版英语词表与短语册";
    } else if (route.section === "vocab") {
      const title = dictionary.datasets[route.track]?.learnerTitle ?? route.track;
      document.title = `${title} · PEP Words`;
    } else if (route.section === "phrases") {
      document.title = route.packId
        ? `${route.packId} 短语课 · PEP Words`
        : "高频动词短语课 · PEP Words";
    } else if (route.section === "reading") {
      document.title = "教材词表原文 · PEP Words";
    } else if (route.section === "studio") {
      document.title = "闪卡与打印工坊 · PEP Words";
    }
  }, [route, dictionary]);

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
    prefetchSection("search");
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
          locale: "zh",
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
    <div className="min-h-screen pb-28 md:pb-0">
      {/* Minimalist Sticky Editorial Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--rule)] bg-[#f4efe6]/92 backdrop-blur-md print:hidden">
        <div className="container flex h-[60px] items-center justify-between gap-3 sm:h-16">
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
                人教版英语词汇与短语
              </span>
            </div>
          </button>

          {/* Desktop 5-Item Primary Navigation */}
          <nav aria-label="主导航" className="hidden items-center gap-1 md:flex">
            {PRIMARY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = route.section === item.section;
              return (
                <button
                  key={item.section}
                  type="button"
                  onPointerEnter={() => prefetchSection(item.section)}
                  onFocus={() => prefetchSection(item.section)}
                  onClick={() => navigate(item.path)}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "inline-flex items-center gap-1.5 border-b-[1.5px] border-[var(--ink-primary)] px-3 py-2 text-sm font-medium text-[var(--ink-primary)] transition"
                      : "inline-flex items-center gap-1.5 border-b-[1.5px] border-transparent px-3 py-2 text-sm font-normal text-[var(--ink-secondary)] transition hover:text-[var(--ink-primary)]"
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Utility Actions (No EN toggle; Search hidden on Home) */}
          <div className="flex shrink-0 items-center gap-2">
            {route.section !== "home" && (
              <button
                type="button"
                onPointerEnter={() => prefetchSection("search")}
                onTouchStart={() => prefetchSection("search")}
                onFocus={() => prefetchSection("search")}
                onClick={() => openSearch("")}
                aria-label="搜词"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#d6cbbb] bg-[#fbf7f0] px-3.5 text-xs font-medium text-[#4e463e] transition hover:border-[#9c5d30]/50 hover:text-[#1f1b16]"
              >
                <SearchIcon className="h-4 w-4 text-[#526a7f]" />
                <span>搜词</span>
              </button>
            )}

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
      <main className="container py-8 sm:py-11">
        {route.section === "home" && (
          <HomePage onNavigate={navigate} onPrefetch={prefetchSection} />
        )}

        {route.section === "vocab" && (
          <div className="space-y-7">
            {/* Clean Unified Track Segmented Switcher */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="tablist"
                aria-label="选择教材词库"
                className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-2xl border border-[#d6cbbb] bg-[#efe5d5]/85 p-1.5 no-scrollbar sm:flex-wrap"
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
                          ? "inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#312a22] px-3 py-1.5 text-[13px] font-semibold text-[#f8f2e7] shadow-xs sm:px-3.5 sm:py-2 sm:text-sm"
                          : "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-[13px] font-medium text-[#6c6258] transition hover:text-[#241f1a] sm:px-3.5 sm:py-2 sm:text-sm"
                      }
                    >
                      <span>{opt.label}</span>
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
                title="词库加载失败"
                description="请刷新页面重试。"
                actionLabel="刷新"
                onAction={() => window.location.reload()}
              />
            ) : activeWords ? (
              <Suspense fallback={<LightRouteFallback />}>
                <VocabularyLearner
                  key={route.track}
                  dataset={route.track}
                  words={activeWords}
                  dictionary={dictionary}
                  route={routeToLegacyKey(route)}
                  queryParams={queryParams}
                />
              </Suspense>
            ) : (
              <LightRouteFallback />
            )}
          </div>
        )}

        {route.section === "phrases" &&
          (route.packId ? (
            <Suspense fallback={<LightRouteFallback />}>
              <ActionPairsLesson
                embedded
                routePackId={route.packId}
                queryParams={queryParams}
                onSelectPack={(packId) => navigate(`/phrases/${encodeURIComponent(packId)}`)}
                onBackToHub={() => navigate("/phrases")}
              />
            </Suspense>
          ) : (
            <Suspense fallback={<LightRouteFallback />}>
              <PhrasesHubPage
                onSelectPack={(packId) => navigate(`/phrases/${encodeURIComponent(packId)}`)}
              />
            </Suspense>
          ))}

        {route.section === "reading" && (
          <div className="space-y-7">
            <div
              role="tablist"
              aria-label="选择词表原文"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#d6cbbb] bg-[#efe5d5]/85 p-1.5"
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
                        ? "rounded-xl bg-[#312a22] px-4 py-2 text-[13px] font-semibold text-[#f8f2e7] shadow-xs sm:text-sm"
                        : "rounded-xl px-4 py-2 text-[13px] font-medium text-[#6c6258] transition hover:text-[#241f1a] sm:text-sm"
                    }
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {failedRouteKey === `reading:${route.stage}` ? (
              <RouteStatus
                title="原文加载失败"
                description="请刷新页面重试。"
                actionLabel="刷新"
                onAction={() => window.location.reload()}
              />
            ) : activeMarkdown ? (
              <Suspense fallback={<LightRouteFallback />}>
                <MarkdownDocument
                  markdown={activeMarkdown}
                  badge={dictionary.datasets[route.stage].documentBadge}
                  title={dictionary.datasets[route.stage].documentTitle}
                  description={dictionary.datasets[route.stage].documentDescription}
                />
              </Suspense>
            ) : (
              <LightRouteFallback />
            )}
          </div>
        )}

        {route.section === "studio" && (
          <Suspense fallback={<LightRouteFallback />}>
            <CustomDeckPage sharedDeckParam={queryParams.get("deck")} />
          </Suspense>
        )}
      </main>

      {/* Clean Minimal Editorial Footer (desktop) */}
      <footer className="mt-10 hidden border-t border-[#e3d9c9] py-6 text-xs text-[#7a6d5e] md:block print:hidden">
        <div className="container flex items-center justify-between gap-4">
          <span>PEP Words · 免登录、无广告的轻量英语词汇学习工具</span>
          <div className="flex items-center gap-4">
            <a href="/seo/" className="transition hover:text-[#241f1a]">
              词表索引
            </a>
            <a href="https://lizliz.xyz/" className="transition hover:text-[#241f1a]">
              lizliz.xyz
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Bottom TabBar */}
      <nav
        aria-label="底部导航"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#d6cbbb] bg-[#faf5ec]/96 backdrop-blur-md md:hidden print:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="grid grid-cols-5 px-2 py-2">
          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = route.section === item.section;
            return (
              <button
                key={item.section}
                type="button"
                onPointerEnter={() => prefetchSection(item.section)}
                onTouchStart={() => prefetchSection(item.section)}
                onClick={() => navigate(item.path)}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-semibold text-[#1f1b16]"
                    : "flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-medium text-[#7a6d5e]"
                }
              >
                <Icon
                  className={isActive ? "h-[19px] w-[19px] text-[#9a5a2e]" : "h-[19px] w-[19px]"}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Lazy Global Search Overlay (only mounted when opened on subpages) */}
      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            open={searchOpen}
            initialQuery={searchInitialQuery}
            onClose={() => setSearchOpen(false)}
            onNavigate={(path) => {
              setSearchOpen(false);
              navigate(path);
            }}
          />
        </Suspense>
      )}

      {/* Feedback Modal */}
      {feedbackOpen && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#1f1b16]/35 p-4 backdrop-blur-xs ${
            feedbackClosing ? "animate-fade-out" : "animate-fade-in"
          }`}
          onClick={closeFeedback}
        >
          <div
            className={`w-full max-w-md rounded-[1.5rem] border border-[#d6cbbb] bg-[#fbf7f0] p-6 shadow-[0_30px_80px_-40px_rgba(31,27,22,0.55)] ${
              feedbackClosing ? "animate-pop-out" : "animate-pop-in"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-editorial text-xl font-semibold text-[#241f1a]">
              {dictionary.learner.feedbackTitle}
            </h3>
            <p className="mt-2 text-sm leading-[1.8] text-[#6c6258]">
              {dictionary.learner.feedbackHint}
            </p>
            <textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              rows={4}
              placeholder={dictionary.learner.feedbackPlaceholder}
              className="mt-4 w-full rounded-xl border border-[#d6cbbb] bg-white/80 p-3.5 text-sm leading-relaxed text-[#241f1a] outline-none focus:border-[#9a5a2e]"
            />
            {feedbackStatus === "submitted" && (
              <p className="mt-2 text-xs font-medium text-[#2f6d4f]">
                {dictionary.learner.feedbackSubmitted}
              </p>
            )}
            {feedbackStatus === "error" && (
              <p className="mt-2 text-xs font-medium text-[#9f3f32]">
                {dictionary.learner.feedbackError}
              </p>
            )}
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={closeFeedback}
                className="rounded-full border border-[#d6cbbb] px-4 py-2 text-xs font-medium text-[#5c5349] transition hover:text-[#1f1b16]"
              >
                {dictionary.learner.feedbackClose}
              </button>
              <button
                type="button"
                disabled={feedbackStatus === "submitting" || !feedbackText.trim()}
                onClick={submitFeedback}
                className="rounded-full bg-[#312a22] px-4 py-2 text-xs font-semibold text-[#f8f2e7] transition hover:bg-[#1f1b16] disabled:opacity-50"
              >
                {feedbackStatus === "submitting"
                  ? dictionary.learner.feedbackSubmitting
                  : dictionary.learner.feedbackSubmit}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
