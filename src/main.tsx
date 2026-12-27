import { createRoot } from "react-dom/client";
import App from "./App";
import { Suspense, lazy } from "react";
import { initPremiumOnePager } from "./lib/premium-one-pager";
import "./index.css";
import "./styles/premium-one-pager.css";

const LookLesson = lazy(() => import("./pages/LookLesson"));
const LegacyBlueApp = lazy(() => import("./LegacyBlueApp"));

const cleanPath = window.location.pathname.replace(/\/+$/, "");
const isLegacyBluePage = cleanPath === "/legacy-blue";
const isLegacyLookPrevious = cleanPath === "/lesson-look/previous";
document.body.classList.toggle("legacy-blue", isLegacyBluePage);

function ArchiveFallback() {
  return (
    <main className="container py-7 sm:py-9">
      <section className="rounded-[2rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 p-8 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#526a7f]">PEP Words</p>
        <p className="mt-2 text-sm leading-7 text-[#6c6258]">内容加载中…</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  isLegacyLookPrevious ? (
    <Suspense fallback={<ArchiveFallback />}>
      <LookLesson />
    </Suspense>
  ) : isLegacyBluePage ? (
    <Suspense fallback={<ArchiveFallback />}>
      <LegacyBlueApp />
    </Suspense>
  ) : (
    <App />
  ),
);

initPremiumOnePager({
  enableChapters: false,
  enableReveal: false,
  enableProgress: true,
  enableNoise: false,
});
