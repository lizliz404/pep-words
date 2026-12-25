import "@/styles/xiaxue-motion.css";
import type { XiaxueLookCard } from "@/lib/xiaxue-look-cards";
import { useId, useMemo } from "react";

interface XiaxueCardArtProps {
  card: XiaxueLookCard;
  className?: string;
}

export default function XiaxueCardArt({ card, className = "" }: XiaxueCardArtProps) {
  const rawId = useId();
  const safePrefix = useMemo(() => "xx_" + rawId.replace(/[^a-zA-Z0-9_-]/g, ""), [rawId]);
  const svgMarkup = useMemo(() => card.buildSvg(safePrefix), [card, safePrefix]);

  return (
    <div
      className={`xx-svg block aspect-[4/3] w-full overflow-hidden ${className}`}
      role="img"
      aria-label={`${card.word}（${card.zh}）：${card.scene}`}
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
