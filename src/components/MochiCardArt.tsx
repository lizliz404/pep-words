import "@/styles/mochi-motion.css";
import type { PhraseCardData } from "@/data/phrase-packs/types";
import {
  getCachedPhraseArtBuilder,
  loadPhraseArtBuilder,
  resolveArtId,
  type PhraseSvgBuilder,
} from "@/lib/phrase-art/registry";
import type { MochiCard } from "@/lib/mochi-engine";
import { useEffect, useId, useMemo, useRef, useState } from "react";

interface MochiCardArtProps {
  card: PhraseCardData | MochiCard;
  accentColor?: string;
  className?: string;
  /** When false (e.g. below-the-fold home preview), defer loading the heavy SVG chunk until near viewport or after window load. */
  eager?: boolean;
}

function hasInlineBuilder(card: PhraseCardData | MochiCard): card is MochiCard {
  return typeof (card as MochiCard).buildSvg === "function";
}

function TypographicFallbackArt({
  card,
  accentColor = "#526a7f",
  className = "",
}: {
  card: PhraseCardData;
  accentColor?: string;
  className?: string;
}) {
  const badge =
    card.art?.kind === "typographic" && card.art.badge
      ? card.art.badge
      : card.grade === "primary"
        ? "小学词汇"
        : card.grade === "middle"
          ? "初中词汇"
          : "拓展短语";
  const resolvedAccent =
    card.art?.kind === "typographic" && card.art.accent ? card.art.accent : accentColor;

  return (
    <div
      className={`relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden px-5 py-4 text-center ${className}`}
      role="img"
      aria-label={`${card.word}（${card.zh}）：${card.scene || card.zh}`}
      style={{
        background:
          "radial-gradient(circle at 20% 18%, rgba(255,253,245,0.95), transparent 58%), linear-gradient(160deg, #faf4e8 0%, #efe4d2 100%)",
      }}
    >
      <span
        className="mb-2 inline-flex items-center rounded-full border border-[#d6cbbb] bg-[#fffdf8]/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] uppercase"
        style={{ color: resolvedAccent }}
      >
        {badge}
      </span>
      <p className="text-xl font-bold tracking-tight sm:text-2xl" style={{ color: "#241f1a" }}>
        {card.word}
      </p>
      {card.zh ? (
        <p className="mt-1 text-xs font-medium text-[#6c6258] line-clamp-2 sm:text-sm">
          {card.zh}
        </p>
      ) : null}
      <div
        className="mt-3 h-1 w-10 rounded-full opacity-55"
        style={{ backgroundColor: resolvedAccent }}
        aria-hidden="true"
      />
      <span className="sr-only">{card.scene}</span>
    </div>
  );
}

export default function MochiCardArt({
  card,
  accentColor,
  className = "",
  eager = true,
}: MochiCardArtProps) {
  const rawId = useId();
  const safePrefix = useMemo(() => "xx_" + rawId.replace(/[^a-zA-Z0-9_-]/g, ""), [rawId]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const inline = hasInlineBuilder(card);
  const artId = inline ? undefined : resolveArtId(card);

  const [resolvedBuilder, setResolvedBuilder] = useState<PhraseSvgBuilder | null | undefined>(() => {
    if (inline) return undefined;
    if (!artId) return null;
    return getCachedPhraseArtBuilder(card);
  });

  useEffect(() => {
    if (inline) return;
    if (!artId) {
      setResolvedBuilder(null);
      return;
    }
    const cached = getCachedPhraseArtBuilder(card);
    if (cached) {
      setResolvedBuilder(() => cached);
      return;
    }

    let cancelled = false;
    let started = false;
    const triggerLoad = () => {
      if (started || cancelled) return;
      started = true;
      void loadPhraseArtBuilder(card).then((b) => {
        if (!cancelled) setResolvedBuilder(() => b ?? null);
      });
    };

    if (eager) {
      triggerLoad();
      return () => {
        cancelled = true;
      };
    }

    const node = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (node && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer?.disconnect();
            triggerLoad();
          }
        },
        { rootMargin: "0px" },
      );
      observer.observe(node);
    }

    // Fallback after initial load finishes so full-page screenshots and quick scrolls stay smooth
    let fallbackTimer: number | null = null;
    const scheduleFallback = () => {
      fallbackTimer = window.setTimeout(triggerLoad, 500);
    };
    if (document.readyState === "complete") {
      scheduleFallback();
    } else {
      window.addEventListener("load", scheduleFallback, { once: true });
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      window.removeEventListener("load", scheduleFallback);
    };
  }, [inline, artId, card, eager]);

  const svgMarkup = useMemo(() => {
    if (inline) return card.buildSvg(safePrefix);
    if (resolvedBuilder) return resolvedBuilder(safePrefix);
    return null;
  }, [inline, card, resolvedBuilder, safePrefix]);

  if (!inline && resolvedBuilder === null) {
    return (
      <TypographicFallbackArt
        card={card}
        accentColor={accentColor}
        className={className}
      />
    );
  }

  if (!svgMarkup) {
    return (
      <div
        ref={containerRef}
        className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#f6efe3] ${className}`}
        role="img"
        aria-label={`${card.word}（${card.zh}）`}
      >
        <span className="font-editorial text-lg font-medium text-[#8a7c6c]/75">
          {card.word}
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`xx-svg block aspect-[4/3] w-full overflow-hidden ${className}`}
      role="img"
      aria-label={`${card.word}（${card.zh}）：${card.scene}`}
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
