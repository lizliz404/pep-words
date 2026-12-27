import {
  CloseIcon,
  HeartFilledIcon,
  VolumeIcon,
} from "@/components/Icons";
import { quietIconButtonClass, secondaryPillClass } from "@/lib/ui-classes";
import type { Word } from "@/types";

interface FavoritesListProps {
  favorites: Word[];
  onRemoveFavorite: (wordId: string) => void;
  onPlayPronunciation: (word: string) => void;
  onExport?: () => void;
  messages: {
    emptyTitle: string;
    emptyDescription: string;
    count: string;
    play: string;
    remove: string;
    export?: string;
  };
}

export default function FavoritesList({
  favorites,
  onRemoveFavorite,
  onPlayPronunciation,
  onExport,
  messages,
}: FavoritesListProps) {
  if (favorites.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--paper-surface)] text-[var(--ink-muted)]">
          <HeartFilledIcon className="h-4 w-4" />
        </div>
        <p className="font-editorial mt-4 text-lg font-semibold text-[var(--ink-primary)]">
          {messages.emptyTitle}
        </p>
        <p className="mx-auto mt-2 max-w-md text-[14px] leading-[1.85] text-[var(--ink-secondary)]">
          {messages.emptyDescription}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4 border-b border-[var(--rule)] pb-4">
        <div className="flex items-center gap-2 text-[14px] text-[var(--ink-secondary)]">
          <HeartFilledIcon className="h-4 w-4 text-rose-500" />
          <span>{messages.count}</span>
        </div>
        {onExport ? (
          <button
            type="button"
            onClick={onExport}
            className={secondaryPillClass}
          >
            {messages.export ?? "导出"}
          </button>
        ) : null}
      </div>

      <div className="divide-y divide-[var(--rule)]">
        {favorites.map((word) => (
          <article
            key={word.id}
            className="flex items-start justify-between gap-4 py-6"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h3 className="font-editorial text-[1.25rem] font-semibold tracking-tight text-[var(--ink-primary)]">
                  {word.word}
                </h3>
                {word.phonetic ? (
                  <span className="font-ipa text-[14px] text-[var(--ink-muted)]">
                    {word.phonetic}
                  </span>
                ) : null}
                {word.pos ? (
                  <span className="rounded-md bg-[var(--paper-inset)] px-2 py-0.5 text-[12px] text-[var(--ink-secondary)]">
                    {word.pos}
                  </span>
                ) : null}
              </div>
              <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.85] text-[var(--ink-secondary)]">
                {word.meaning}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => onPlayPronunciation(word.word)}
                aria-label={`${messages.play} ${word.word}`}
                title={messages.play}
                className={quietIconButtonClass}
              >
                <VolumeIcon className="h-[15px] w-[15px]" />
              </button>
              <button
                type="button"
                onClick={() => onRemoveFavorite(word.id)}
                aria-label={`${messages.remove} ${word.word}`}
                title={messages.remove}
                className={`${quietIconButtonClass} hover:border-rose-200 hover:text-rose-600`}
              >
                <CloseIcon className="h-[15px] w-[15px]" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
