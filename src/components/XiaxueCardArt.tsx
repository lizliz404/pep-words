import "@/styles/xiaxue-motion.css";
import type { PhraseCardData } from "@/data/phrase-packs/types";
import { getPhraseArtBuilder } from "@/lib/phrase-art/registry";
import type { XiaxueCard } from "@/lib/xiaxue-engine";
import { useId, useMemo } from "react";

interface XiaxueCardArtProps {
  card: PhraseCardData | XiaxueCard;
  accentColor?: string;
  className?: string;
}

function hasInlineBuilder(card: PhraseCardData | XiaxueCard): card is XiaxueCard {
  return typeof (card as XiaxueCard).buildSvg === "function";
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
        background: `radial-gradient(circle at 20% 18%, rgba(255,253,245,0.95), transparent 58%), linear-gradient(160deg, #faf4e8 0%, #efe4d2 100%)`,
      }}
    >
      <span
        className="mb-2 inline-flex items-center rounded-full border border-[#d6cbbb] bg-[#fffdf8]/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] uppercase"
        style={{ color: resolvedAccent }}
      >
        {badge}
      </span>
      <p
        className="text-xl font-bold tracking-tight sm:text-2xl"
        style={{ color: "#241f1a" }}
      >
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

export default function XiaxueCardArt({
  card,
  accentColor,
  className = "",
}: XiaxueCardArtProps) {
  const rawId = useId();
  const safePrefix = useMemo(() => "xx_" + rawId.replace(/[^a-zA-Z0-9_-]/g, ""), [rawId]);
  const svgMarkup = useMemo(() => {
    if (hasInlineBuilder(card)) return card.buildSvg(safePrefix);
    const builder = getPhraseArtBuilder(card);
    return builder ? builder(safePrefix) : null;
  }, [card, safePrefix]);

  if (!svgMarkup) {
    return (
      <TypographicFallbackArt
        card={card}
        accentColor={accentColor}
        className={className}
      />
    );
  }

  return (
    <div
      className={`xx-svg block aspect-[4/3] w-full overflow-hidden ${className}`}
      role="img"
      aria-label={`${card.word}（${card.zh}）：${card.scene}`}
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
