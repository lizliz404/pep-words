import {
  BookIcon,
  FileTextIcon,
  GraduationCapIcon,
  LayersIcon,
  LogoIcon,
} from "@/components/Icons";
import CustomDeckPage from "@/pages/CustomDeckPage";
import HeroiconsEye from "~icons/heroicons/eye";
import HeroiconsLanguage from "~icons/heroicons/language";
import HeroiconsWrenchScrewdriver from "~icons/heroicons/wrench-screwdriver";
import MarkdownDocument from "@/components/MarkdownDocument";
import { loadDatasetMarkdown, loadDatasetWords } from "@/content";
import { LOCALE_STORAGE_KEY, getDictionary, getStoredLocale } from "@/i18n";
import { useHashRoute } from "@/hooks/useHashRoute";
import VocabularyLearner from "@/pages/VocabularyLearner";
import type { DatasetKey, Locale, RouteKey, Word } from "@/types";
import { startTransition, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const BRAIN_RUSH_URL = "https://brainrush.run";
const TRANSITION_MS = 220;

const INTERACTION_CONFIG = {
  touchTooltipMs: 1800,
} as const;

type DeferredPointerAction = {
  confirm: () => void;
  message?: string;
};

export const NAVIGATION_ROUTES: RouteKey[] = [
  "pep-3-1",
  "pep-3-2",
  "primary-school",
  "middle-school",
  "docs/primary-school",
  "docs/middle-school",
  "custom",
];

const ROUTE_DATASET_MAP: Partial<Record<RouteKey, DatasetKey>> = {
  "middle-school": "middle-school",
  "primary-school": "primary-school",
  "pep-3-1": "pep-3-1",
  "pep-3-2": "pep-3-2",
  "docs/middle-school": "middle-school",
  "docs/primary-school": "primary-school",
};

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
    <section className="rounded-[2rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 p-8 shadow-[0_24px_56px_-44px_rgba(49,42,34,0.42)] sm:p-10">
      <div className="max-w-2xl space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700/90">
          PEP Words
        </p>
        <h2 className="text-2xl font-semibold text-[#241f1a] sm:text-3xl">
          {title}
        </h2>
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

function UtilityTooltip({
  label,
  active,
  children,
}: {
  label: string;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <span className={`tooltip-wrap${active ? " tooltip-wrap-active" : ""}`} data-tooltip={label}>
      {children}
    </span>
  );
}

function LanguageSwitch({
  locale,
  onChange,
  tooltip,
  activeTooltip,
  shouldRunTooltipAction,
  setActiveTooltip,
}: {
  locale: Locale;
  onChange: (locale: Locale) => void;
  tooltip: string;
  activeTooltip: string | null;
  shouldRunTooltipAction: (key: string, event: React.MouseEvent<HTMLElement>, action?: DeferredPointerAction) => boolean;
  setActiveTooltip: (key: string | null | ((current: string | null) => string | null)) => void;
}) {
  return (
    <UtilityTooltip label={tooltip} active={activeTooltip === "language"}>
      <button
        type="button"
        onClick={(event) => {
          if (shouldRunTooltipAction("language", event, { confirm: () => onChange(locale === "zh" ? "en" : "zh"), message: tooltip })) onChange(locale === "zh" ? "en" : "zh");
        }}
        onMouseEnter={() => setActiveTooltip("language")}
        onMouseLeave={() => setActiveTooltip((current) => (current === "language" ? null : current))}
        onFocus={() => setActiveTooltip("language")}
        onBlur={() => setActiveTooltip((current) => (current === "language" ? null : current))}
        aria-label={tooltip}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6cbbb] bg-[#f8f2e7]/92 text-[#526a7f] shadow-[0_16px_34px_-30px_rgba(49,42,34,0.34)] transition hover:-translate-y-0.5 hover:border-[#9c5d30]/50 hover:text-[#312a22]"
      >
        <HeroiconsLanguage className="h-5 w-5" />
      </button>
    </UtilityTooltip>
  );
}

function App() {
  const { route, queryParams, queryString, navigate } = useHashRoute();
  const [locale, setLocale] = useState<Locale>(() => getStoredLocale());
  const [words, setWords] = useState<Word[] | null>(null);
  const [markdown, setMarkdown] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackClosing, setFeedbackClosing] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackStatus, setFeedbackStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");
  const [feedbackView, setFeedbackView] = useState<"form" | "wechat">("form");
  const [wechatQrReady, setWechatQrReady] = useState(true);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [deferredPointerAction, setDeferredPointerAction] = useState<DeferredPointerAction | null>(null);
  const touchTooltipRef = useRef({ key: "", shownAt: 0 });

  const dictionary = getDictionary(locale);
  const dataset = ROUTE_DATASET_MAP[route] ?? "middle-school";
  const isDocumentRoute = route.startsWith("docs/");
  const isCustomRoute = route === "custom";

  useEffect(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    document.title = `${dictionary.nav[route]}｜${dictionary.site.title}｜PEP 英语单词检索、卡片与测试`;
  }, [dictionary, locale, route]);

  useEffect(() => {
    if (isCustomRoute) {
      setLoadError(null);
      return;
    }
    let isCancelled = false;

    setLoadError(null);

    if (isDocumentRoute) {
      startTransition(() => {
        setMarkdown(null);
        setWords(null);
      });

      loadDatasetMarkdown(dataset)
        .then((nextMarkdown) => {
          if (isCancelled) {
            return;
          }

          startTransition(() => {
            setMarkdown(nextMarkdown);
          });
        })
        .catch((error: unknown) => {
          if (isCancelled) {
            return;
          }

          setLoadError(error instanceof Error ? error.message : "Unknown load error");
        });

      return () => {
        isCancelled = true;
      };
    }

    startTransition(() => {
      setWords(null);
      setMarkdown(null);
    });

    loadDatasetWords(dataset)
      .then((nextWords: Word[]) => {
        if (isCancelled) {
          return;
        }

        startTransition(() => {
          setWords(nextWords);
        });
      })
      .catch((error: unknown) => {
        if (isCancelled) {
          return;
        }

        setLoadError(error instanceof Error ? error.message : "Unknown load error");
      });

    return () => {
      isCancelled = true;
    };
  }, [dataset, isDocumentRoute, isCustomRoute]);

  const loadingTitle = locale === "zh" ? "内容加载中" : "Loading content";
  const loadingDescription =
    locale === "zh"
      ? isDocumentRoute
        ? "正在读取词表原文…"
        : "正在加载当前词库…"
      : isDocumentRoute
        ? "Loading the vocabulary document…"
        : "Loading this word list…";
  const errorTitle = locale === "zh" ? "内容加载失败" : "Failed to load content";
  const errorDescription =
    locale === "zh"
      ? "词库或词表没能加载。请刷新页面重试；若仍失败，可能是网络或静态资源路径问题。"
      : "The word list or document did not load. Refresh and try again. If it still fails, check network or static asset paths.";
  const refreshLabel = locale === "zh" ? "刷新页面" : "Refresh page";

  const shouldRunTooltipAction = (_key: string, _event: React.MouseEvent<HTMLElement>, _action?: DeferredPointerAction) => {
    // Always execute immediately on all devices — single tap is enough.
    setDeferredPointerAction(null);
    return true;
  };

  const openFeedback = () => {
    setFeedbackView("form");
    setFeedbackClosing(false);
    setFeedbackOpen(true);
  };

  const closeFeedback = () => {
    setFeedbackClosing(true);
    window.setTimeout(() => {
      setFeedbackOpen(false);
      setFeedbackClosing(false);
    }, TRANSITION_MS);
  };

  const confirmDeferredPointerAction = () => {
    deferredPointerAction?.confirm();
    touchTooltipRef.current = { key: "", shownAt: 0 };
    setDeferredPointerAction(null);
    setActiveTooltip(null);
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
          route,
          url: window.location.href,
          userAgent: navigator.userAgent,
        }),
      });

      if (!response.ok) {
        throw new Error(`Feedback request failed: ${response.status}`);
      }

      setFeedbackStatus("submitted");
      setFeedbackText("");
    } catch {
      setFeedbackStatus("error");
    }
  };

  return (
    <div className="min-h-screen">
      <header className="pt-6 sm:pt-8">
        <div className="container">
          <div className="flex flex-col gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="max-w-3xl min-w-0">
                <div className="flex items-center gap-3">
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
                </div>
                <div className="mt-4 max-w-2xl space-y-2 text-[15px] leading-7 text-[#5f564d] sm:text-base">
                  <p>{dictionary.site.subtitle}</p>
                  <p>{dictionary.site.capability}</p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-2 sm:flex-row sm:items-center">
                {deferredPointerAction && (
                  <button
                    type="button"
                    onClick={confirmDeferredPointerAction}
                    className="rounded-full border border-[#d6cbbb] bg-[#312a22] px-3 py-1.5 text-xs font-semibold text-[#f8f2e7] shadow-[0_16px_34px_-28px_rgba(49,42,34,0.55)] transition hover:bg-[#241f1a]"
                  >
                    {locale === "zh" ? "确认" : "Confirm"}{deferredPointerAction.message ? ` · ${deferredPointerAction.message}` : ""}
                  </button>
                )}
                <div className="flex items-center gap-2">
                  <UtilityTooltip label={dictionary.learner.feedback} active={activeTooltip === "feedback"}>
                  <button
                    type="button"
                    onClick={(event) => {
                      if (shouldRunTooltipAction("feedback", event, { confirm: openFeedback, message: dictionary.learner.feedback })) openFeedback();
                    }}
                    onMouseEnter={() => setActiveTooltip("feedback")}
                    onMouseLeave={() => setActiveTooltip((current) => (current === "feedback" ? null : current))}
                    onFocus={() => setActiveTooltip("feedback")}
                    onBlur={() => setActiveTooltip((current) => (current === "feedback" ? null : current))}
                    aria-label={dictionary.learner.feedback}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6cbbb] bg-[#f8f2e7]/92 text-[#526a7f] shadow-[0_16px_34px_-30px_rgba(49,42,34,0.34)] transition duration-[220ms] ease-out hover:-translate-y-0.5 hover:border-[#9c5d30]/50 hover:text-[#312a22]"
                  >
                    <HeroiconsWrenchScrewdriver className="h-4.5 w-4.5" />
                  </button>
                </UtilityTooltip>
                <UtilityTooltip label={locale === "zh" ? "打开 Brain Rush 速算与单词小游戏" : "Open Brain Rush math and word game"} active={activeTooltip === "brain-rush"}>
                  <a
                    href={BRAIN_RUSH_URL}
                    onClick={(event) => {
                      shouldRunTooltipAction("brain-rush", event, {
                        confirm: () => {
                          window.location.href = BRAIN_RUSH_URL;
                        },
                        message: locale === "zh" ? "打开 Brain Rush" : "Open Brain Rush",
                      });
                    }}
                    onMouseEnter={() => setActiveTooltip("brain-rush")}
                    onMouseLeave={() => setActiveTooltip((current) => (current === "brain-rush" ? null : current))}
                    onFocus={() => setActiveTooltip("brain-rush")}
                    onBlur={() => setActiveTooltip((current) => (current === "brain-rush" ? null : current))}
                    aria-label="Brain Rush"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6cbbb] bg-[#f8f2e7]/92 shadow-[0_16px_34px_-30px_rgba(49,42,34,0.34)] transition duration-[220ms] ease-out hover:-translate-y-0.5 hover:border-[#9c5d30]/50"
                  >
                    <img src="/brain-rush-icon.svg" alt="" aria-hidden="true" className="h-5 w-5 rounded-[0.35rem]" />
                  </a>
                </UtilityTooltip>
                <LanguageSwitch
                  locale={locale}
                  onChange={setLocale}
                  tooltip={locale === "zh" ? "切换到 English" : "Switch to Chinese"}
                  activeTooltip={activeTooltip}
                  shouldRunTooltipAction={shouldRunTooltipAction}
                  setActiveTooltip={setActiveTooltip}
                />
                </div>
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
                    <button
                      key={routeKey}
                      type="button"
                      onClick={() => navigate(routeKey)}
                      className={route === routeKey ? activeNavClass : inactiveNavClass}
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      <span>{dictionary.nav[routeKey]}</span>
                    </button>
                  );
                })}
                <a href="/lesson-look" className={inactiveNavClass}>
                  <HeroiconsEye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>{locale === "zh" ? "短语小课堂" : "Phrases"}</span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {feedbackOpen && (
        <div
          className={`fixed inset-0 z-50 flex items-start justify-center bg-slate-950/24 px-4 pt-20 backdrop-blur-sm ${feedbackClosing ? "animate-fade-out" : "animate-fade-in"}`}
          role="dialog"
          aria-modal="true"
          onClick={closeFeedback}
        >
          <div
            className={`w-full max-w-lg rounded-[2.125rem] border border-[#ddd7ca] bg-[#fffdf8]/98 p-5 text-left shadow-[0_24px_72px_-44px_rgba(20,20,19,0.36)] sm:p-6 ${feedbackClosing ? "animate-pop-out" : "animate-pop-in"}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-950">{dictionary.learner.feedbackTitle}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">{dictionary.learner.feedbackHint}</p>
              </div>
              <button type="button" onClick={closeFeedback} aria-label={dictionary.learner.feedbackClose} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-2xl font-semibold leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-900">
                ×
              </button>
            </div>
            <div className="mt-5 inline-flex rounded-full border border-sky-100 bg-sky-50/70 p-1">
              <button
                type="button"
                onClick={() => setFeedbackView("form")}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${feedbackView === "form" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
              >
                {dictionary.learner.feedbackTabForm}
              </button>
              <button
                type="button"
                onClick={() => setFeedbackView("wechat")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${feedbackView === "wechat" ? "bg-emerald-500 text-white shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
                aria-label={dictionary.learner.feedbackWechat}
              >
                <span aria-hidden="true">💬</span>
                <span>{dictionary.learner.feedbackWechat}</span>
              </button>
            </div>

            {feedbackView === "form" ? (
              <>
                <textarea
                  value={feedbackText}
                  onChange={(event) => setFeedbackText(event.target.value)}
                  placeholder={dictionary.learner.feedbackPlaceholder}
                  className="mt-4 min-h-36 w-full resize-y rounded-2xl border border-sky-100 bg-sky-50/50 p-4 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:bg-white focus:ring-4 focus:ring-sky-100"
                />
                <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                  <div className="flex items-center gap-3">
                    {feedbackStatus === "submitted" && <span className="text-xs font-semibold text-emerald-700">{dictionary.learner.feedbackSubmitted}</span>}
                    {feedbackStatus === "error" && <span className="text-xs font-semibold text-rose-700">{dictionary.learner.feedbackError}</span>}
                    <button type="button" onClick={submitFeedback} disabled={feedbackText.trim().length === 0 || feedbackStatus === "submitting"} className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40">
                      {feedbackStatus === "submitting" ? dictionary.learner.feedbackSubmitting : dictionary.learner.feedbackSubmit}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 text-center">
                <div className="mx-auto flex h-56 w-56 max-w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald-100 bg-white p-2 shadow-sm sm:h-64 sm:w-64">
                  {wechatQrReady ? (
                    <img src="/wechat-qr.png" alt={dictionary.learner.feedbackWechatQrAlt} className="h-full w-full object-cover" onError={() => setWechatQrReady(false)} />
                  ) : (
                    <div className="text-sm font-semibold leading-6 text-slate-500">{dictionary.learner.feedbackWechatMissing}</div>
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold leading-6 text-slate-800">{dictionary.learner.feedbackWechatHint}</p>
              </div>
            )}
          </div>
        </div>
      )}

      <main key={route} className="container animate-fade-in py-7 sm:py-9">
        {loadError ? (
          <RouteStatus
            title={errorTitle}
            description={`${errorDescription} (${loadError})`}
            actionLabel={refreshLabel}
            onAction={() => window.location.reload()}
          />
        ) : isCustomRoute ? (
          <CustomDeckPage
            key={"custom-" + queryString}
            locale={locale}
            sharedDeckParam={queryParams.get("deck")}
          />
        ) : isDocumentRoute ? (
          markdown === null ? (
            <RouteStatus title={loadingTitle} description={loadingDescription} />
          ) : (
          <MarkdownDocument
            key={route}
            badge={dictionary.datasets[dataset].documentBadge}
            title={dictionary.datasets[dataset].documentTitle}
            description={dictionary.datasets[dataset].documentDescription}
            markdown={markdown}
          />
          )
        ) : words === null ? (
          <RouteStatus title={loadingTitle} description={loadingDescription} />
        ) : (
          <VocabularyLearner
            key={route + "-" + queryString}
            route={route}
            locale={locale}
            queryParams={queryParams}
            dataset={dataset}
            words={words}
            dictionary={dictionary}
          />
        )}
      </main>

      <footer className="container min-h-[109px] pb-8 pt-4 sm:pb-10">
        <div className="border-t border-[#d6cbbb]/80 pt-4 text-center">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-1 text-[12px] leading-5 text-[#6c6258] sm:flex-row sm:gap-3 sm:text-sm">
            <span>{dictionary.learner.privacyNote}</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#b8a893] sm:inline-block" aria-hidden="true" />
            <span>© {new Date().getFullYear()} Liz · PEP Words</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
