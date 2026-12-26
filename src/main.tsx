import { createRoot } from "react-dom/client";
import App from "./App";
import LegacyBlueApp from "./LegacyBlueApp";
import { Suspense, lazy } from "react";

// Lesson pages load on demand so the regular home page never pulls their code.
const ActionPairsLesson = lazy(() => import("./pages/ActionPairsLesson"));
const LookLesson = lazy(() => import("./pages/LookLesson"));
import { initPremiumOnePager } from "./lib/premium-one-pager";
import "./index.css";
import "./styles/premium-one-pager.css";

const cleanPath = window.location.pathname.replace(/\/+$/, "");
const isLegacyBluePage = cleanPath === "/legacy-blue";
const isLookLessonPage = cleanPath === "/lesson-look/previous";
const phraseRouteMatch = cleanPath.match(/^\/phrases(?:\/([^/]+))?$/);
const isActionPairsPage = cleanPath === "/lesson-look" || phraseRouteMatch !== null;
const routePackId = phraseRouteMatch?.[1] ? decodeURIComponent(phraseRouteMatch[1]) : undefined;
document.body.classList.toggle("legacy-blue", isLegacyBluePage);

function LessonFallback() {
  return (
    <main className="container py-7 sm:py-9">
      <section className="rounded-[2rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 p-8 shadow-[0_24px_56px_-44px_rgba(49,42,34,0.42)] sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700/90">PEP Words</p>
        <p className="mt-2 text-sm leading-7 text-[#6c6258]">内容加载中…</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  isActionPairsPage ? (
    <Suspense fallback={<LessonFallback />}>
      <ActionPairsLesson routePackId={routePackId} />
    </Suspense>
  ) : isLookLessonPage ? (
    <Suspense fallback={<LessonFallback />}>
      <LookLesson />
    </Suspense>
  ) : isLegacyBluePage ? (
    <LegacyBlueApp />
  ) : (
    <App />
  ),
);

// Learning tool: selection + scrollbar + prm + light progress on long docs/lists.
// Skip chapter dots / reveal / noise (paper grid already exists; protect LCP).
initPremiumOnePager({
  enableChapters: false,
  enableReveal: false,
  enableProgress: true,
  enableNoise: false,
});
