import { NAVIGATION_ROUTES, activeNavClass, inactiveNavClass, routeIconMap } from "@/App";
import { LogoIcon } from "@/components/Icons";
import HeroiconsEye from "~icons/heroicons/eye";
import HeroiconsSpeakerWave from "~icons/heroicons/speaker-wave";
import { getDictionary, getStoredLocale } from "@/i18n";
import { playWordAudio } from "@/lib/audio";
import { drawVerbFrame, loadLookVerbs, type LookVerb } from "@/lib/look-motion";
import { speakerButtonClass } from "@/pages/VocabularyLearner";
import { useCallback, useEffect, useRef, useState } from "react";

export default function ActionPairsLesson() {
  const dictionary = getDictionary(getStoredLocale());
  const [verbs, setVerbs] = useState<LookVerb[] | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [focusId, setFocusId] = useState<string | null>(null);
  const cardCanvasesRef = useRef<Array<HTMLCanvasElement | null>>([]);

  useEffect(() => {
    let alive = true;
    loadLookVerbs()
      .then((loaded) => {
        if (alive) setVerbs(loaded);
      })
      .catch(() => {
        if (alive) setLoadFailed(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!verbs) return;
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const elapsed = (now - start) / 1000;
      verbs.forEach((verb, index) => {
        const canvas = cardCanvasesRef.current[index];
        if (!canvas) return;
        const duration = verb.duration || 1.65;
        const t = (elapsed / duration + index * 0.17) % 1;
        drawVerbFrame(canvas, verb, t);
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [verbs]);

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

  const toggleFocus = useCallback((id: string) => {
    setFocusId((current) => (current === id ? null : id));
  }, []);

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
                  <span>{getStoredLocale() === "zh" ? "短语小课堂" : "Phrases"}</span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main className="container py-7 sm:py-9">
        <div className="mb-5">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700/90">
            PEP Words
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[#241f1a] sm:text-3xl">
            短语小课堂
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#6c6258]">
            look · 看的短语（12）
          </p>
          <p className="mt-2 text-sm leading-6 text-[#6c6258]">
            点一张卡，单独看这个动作。
          </p>
        </div>

        {loadFailed ? (
          <section className="rounded-[1.5rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 p-6 text-sm leading-7 text-[#6c6258]">
            动画暂时加载失败，请刷新页面再试。
          </section>
        ) : (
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

            <li
              data-focus-card={focusId === "look-upon" ? "focused" : undefined}
              onClick={() => toggleFocus("look-upon")}
              className={`flex cursor-pointer flex-col justify-center rounded-[1.25rem] bg-[#f3eadc]/72 px-4 py-6 transition ${
                focusId === "look-upon"
                  ? "relative z-10 scale-[1.02] border-2 border-[#312a22] shadow-[0_28px_56px_-24px_rgba(49,42,34,0.6)]"
                  : "border border-dashed border-[#b8a893] shadow-[0_18px_42px_-36px_rgba(49,42,34,0.4)]"
              } ${focusId !== null && focusId !== "look-upon" ? "opacity-35 saturate-50" : ""}`}
            >
              <p className="text-base font-semibold leading-6 text-[#241f1a] sm:text-lg">
                look upon
              </p>
              <p className="text-xs leading-5 text-[#8a7f72]">/lʊk əˈpɒn/</p>
              <p className="mt-0.5 text-sm leading-6 text-[#6c6258]">把…看作</p>
              <p className="mt-1 text-sm leading-6 text-[#6c6258]">I look upon him as a friend. (我把他看作朋友。)</p>
            </li>
          </ul>
        )}
      </main>
    </div>
  );
}
