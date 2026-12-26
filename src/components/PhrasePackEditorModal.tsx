import { CloseIcon } from "@/components/Icons";
import XiaxueCardArt from "@/components/XiaxueCardArt";
import type {
  PhraseCardData,
  PhraseGrade,
  PhrasePack,
  ResolvedPhraseCard,
} from "@/data/phrase-packs/types";
import { useState } from "react";

interface PhraseCardModalProps {
  mode: "edit" | "add";
  packId: string;
  accentColor?: string;
  initialCard?: ResolvedPhraseCard;
  isZh: boolean;
  onSave: (card: Omit<PhraseCardData, "id">, existingId?: string) => void;
  onRevert?: (cardId: string) => void;
  onToggleHide?: (cardId: string, nextHidden: boolean) => void;
  onDelete?: (cardId: string) => void;
  onClose: () => void;
}

const fieldInputClass =
  "mt-1 w-full rounded-xl border border-[#d6cbbb] bg-[#fffdf8] px-3 py-2 text-sm text-[#241f1a] outline-none transition focus:border-[#526a7f] focus:ring-2 focus:ring-[#526a7f]/15";

const primaryBtnClass =
  "inline-flex min-h-10 items-center justify-center rounded-full bg-[#312a22] px-4 py-2 text-xs font-semibold text-[#f8f2e7] transition hover:bg-[#241f1a] sm:text-sm";

const ghostBtnClass =
  "inline-flex min-h-10 items-center justify-center rounded-full border border-[#d6cbbb] bg-[#f8f2e7] px-4 py-2 text-xs font-semibold text-[#312a22] transition hover:bg-[#efe4d3] sm:text-sm";

export function PhraseCardModal({
  mode,
  packId,
  accentColor,
  initialCard,
  isZh,
  onSave,
  onRevert,
  onToggleHide,
  onDelete,
  onClose,
}: PhraseCardModalProps) {
  const [word, setWord] = useState(initialCard?.word ?? "");
  const [ipa, setIpa] = useState(initialCard?.ipa ?? "");
  const [zh, setZh] = useState(initialCard?.zh ?? "");
  const [tip, setTip] = useState(initialCard?.tip ?? "");
  const [scene, setScene] = useState(initialCard?.scene ?? "");
  const [grade, setGrade] = useState<PhraseGrade>(initialCard?.grade ?? "extension");
  const [tagsRaw, setTagsRaw] = useState((initialCard?.tags ?? []).join(", "));
  const [error, setError] = useState<string | null>(null);

  const previewCard: PhraseCardData = {
    id: initialCard?.id ?? `${packId}-preview`,
    word: word.trim() || (isZh ? "新短语" : "new phrase"),
    ipa: ipa.trim(),
    zh: zh.trim() || (isZh ? "填写中文释义" : "Chinese meaning"),
    tip: tip.trim(),
    scene: scene.trim() || word.trim(),
    grade,
    art: initialCard?.art ?? { kind: "typographic", accent: accentColor },
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanWord = word.trim();
    const cleanZh = zh.trim();
    if (!cleanWord || !cleanZh) {
      setError(isZh ? "请至少填写短语和中文释义。" : "Phrase and Chinese meaning are required.");
      return;
    }
    const tags = tagsRaw
      .split(/[,，]/)
      .map((t) => t.trim())
      .filter(Boolean);

    onSave(
      {
        word: cleanWord,
        ipa: ipa.trim() || "—",
        zh: cleanZh,
        tip: tip.trim() || cleanZh,
        scene: scene.trim() || `${cleanWord}（${cleanZh}）`,
        grade,
        tags: tags.length > 0 ? tags : [grade],
        art: initialCard?.art ?? { kind: "typographic", accent: accentColor },
        hidden: initialCard?.isHidden ?? false,
      },
      initialCard?.id,
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={mode === "add" ? (isZh ? "新增短语" : "Add phrase") : isZh ? "编辑短语" : "Edit phrase"}
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[1.75rem] border border-[#d6cbbb] bg-[#f8f2e7] p-5 shadow-[0_28px_72px_-36px_rgba(49,42,34,0.55)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#526a7f]">
              {packId} · {mode === "add" ? (isZh ? "新增" : "New") : isZh ? "本地覆写" : "Local patch"}
            </p>
            <h2 className="mt-1 text-xl font-semibold text-[#241f1a]">
              {mode === "add"
                ? isZh
                  ? "新增短语卡片"
                  : "Add Phrase Card"
                : isZh
                  ? `编辑「${initialCard?.word ?? ""}」`
                  : `Edit "${initialCard?.word ?? ""}"`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isZh ? "关闭" : "Close"}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d6cbbb] bg-[#fffdf8] text-[#5f564d] transition hover:text-[#241f1a]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-[#d6cbbb] bg-[#fffdf5] max-w-xs mx-auto">
          <XiaxueCardArt card={previewCard} accentColor={accentColor} />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold text-[#5f564d]">
            {isZh ? "短语 *" : "Phrase *"}
            <input
              type="text"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="e.g. give up"
              className={fieldInputClass}
            />
          </label>
          <label className="text-xs font-semibold text-[#5f564d]">
            {isZh ? "音标 IPA" : "IPA"}
            <input
              type="text"
              value={ipa}
              onChange={(e) => setIpa(e.target.value)}
              placeholder="/ɡɪv ʌp/"
              className={fieldInputClass}
            />
          </label>
          <label className="text-xs font-semibold text-[#5f564d]">
            {isZh ? "中文释义 *" : "Chinese meaning *"}
            <input
              type="text"
              value={zh}
              onChange={(e) => setZh(e.target.value)}
              placeholder="放弃"
              className={fieldInputClass}
            />
          </label>
          <label className="text-xs font-semibold text-[#5f564d]">
            {isZh ? "阶段 Grade" : "Grade"}
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value as PhraseGrade)}
              className={fieldInputClass}
            >
              <option value="primary">{isZh ? "小学 primary" : "primary"}</option>
              <option value="middle">{isZh ? "初中 middle" : "middle"}</option>
              <option value="extension">{isZh ? "拓展 extension" : "extension"}</option>
            </select>
          </label>
        </div>

        <label className="mt-3 block text-xs font-semibold text-[#5f564d]">
          {isZh ? "记忆口诀 / 例句提示" : "Memory tip / cue"}
          <textarea
            value={tip}
            onChange={(e) => setTip(e.target.value)}
            rows={2}
            placeholder={isZh ? "用一句画面感的话帮助记住这个短语…" : "Short visual cue..."}
            className={fieldInputClass}
          />
        </label>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold text-[#5f564d]">
            {isZh ? "画面说明（无障碍 alt）" : "Scene description"}
            <input
              type="text"
              value={scene}
              onChange={(e) => setScene(e.target.value)}
              placeholder={isZh ? "画面里发生了什么" : "Alt description"}
              className={fieldInputClass}
            />
          </label>
          <label className="text-xs font-semibold text-[#5f564d]">
            {isZh ? "标签（逗号分隔）" : "Tags (comma-separated)"}
            <input
              type="text"
              value={tagsRaw}
              onChange={(e) => setTagsRaw(e.target.value)}
              placeholder="middle, phrasal-verb"
              className={fieldInputClass}
            />
          </label>
        </div>

        {error ? (
          <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {error}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {mode === "edit" && initialCard && onRevert && (initialCard.hasPatch || initialCard.isDeleted) ? (
              <button
                type="button"
                onClick={() => onRevert(initialCard.id)}
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 transition hover:bg-amber-100"
              >
                {isZh ? "↺ 还原默认" : "↺ Revert"}
              </button>
            ) : null}
            {mode === "edit" && initialCard && onToggleHide ? (
              <button
                type="button"
                onClick={() => onToggleHide(initialCard.id, !initialCard.isHidden)}
                className={ghostBtnClass}
              >
                {initialCard.isHidden ? (isZh ? "显示" : "Unhide") : isZh ? "隐藏" : "Hide"}
              </button>
            ) : null}
            {mode === "edit" && initialCard && onDelete ? (
              <button
                type="button"
                onClick={() => onDelete(initialCard.id)}
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
              >
                {initialCard.source === "custom" ? (isZh ? "删除" : "Delete") : isZh ? "移除" : "Remove"}
              </button>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onClose} className={ghostBtnClass}>
              {isZh ? "取消" : "Cancel"}
            </button>
            <button type="submit" className={primaryBtnClass}>
              {isZh ? "保存到本地" : "Save locally"}
            </button>
          </div>
        </div>
        <p className="mt-3 text-[11px] leading-5 text-[#7c7164]">
          {isZh
            ? "所有修改仅保存在当前浏览器的本地覆写层，不会改动源代码；可随时一键还原或导出 JSON。"
            : "Edits are saved non-destructively in localStorage overlay. Revert anytime or export JSON."}
        </p>
      </form>
    </div>
  );
}

interface NewPackModalProps {
  existingPackIds: string[];
  isZh: boolean;
  onCreate: (pack: PhrasePack) => void;
  onClose: () => void;
}

export function NewPackModal({ existingPackIds, isZh, onCreate, onClose }: NewPackModalProps) {
  const [headword, setHeadword] = useState("");
  const [tabZh, setTabZh] = useState("");
  const [accentColor, setAccentColor] = useState("#526a7f");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanHead = headword.trim().toLowerCase();
    const id = cleanHead.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    if (!id) {
      setError(isZh ? "请输入英文核心动词（如 get / make / give）。" : "Enter a valid English headword.");
      return;
    }
    if (existingPackIds.includes(id)) {
      setError(isZh ? `词包「${id}」已存在。` : `Pack "${id}" already exists.`);
      return;
    }
    const labelZh = tabZh.trim() || `${cleanHead} · 短语`;
    onCreate({
      id,
      headword: cleanHead,
      tabZh: labelZh,
      tabEn: cleanHead,
      subtitleZh: `${labelZh}（自定义短语包）`,
      subtitleEn: `${cleanHead} · Custom Phrase Pack`,
      ariaListLabel: `${cleanHead} 短语列表`,
      printTitleZh: `${labelZh}（自定义）`,
      printTitleEn: `${cleanHead} Phrase Pack`,
      accentColor,
      order: 100,
      cards: [],
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={isZh ? "新增短语包" : "New phrase pack"}
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-[1.75rem] border border-[#d6cbbb] bg-[#f8f2e7] p-5 shadow-[0_28px_72px_-36px_rgba(49,42,34,0.55)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#241f1a]">
            {isZh ? "新建动词短语包" : "Create Phrase Pack"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={isZh ? "关闭" : "Close"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d6cbbb] bg-[#fffdf8] text-[#5f564d]"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <label className="block text-xs font-semibold text-[#5f564d]">
            {isZh ? "核心词 headword *" : "Headword *"}
            <input
              type="text"
              value={headword}
              onChange={(e) => setHeadword(e.target.value)}
              placeholder="e.g. get / put / turn"
              className={fieldInputClass}
            />
          </label>
          <label className="block text-xs font-semibold text-[#5f564d]">
            {isZh ? "中文标签" : "Tab label (Chinese)"}
            <input
              type="text"
              value={tabZh}
              onChange={(e) => setTabZh(e.target.value)}
              placeholder="get · 得到/变得"
              className={fieldInputClass}
            />
          </label>
          <label className="block text-xs font-semibold text-[#5f564d]">
            {isZh ? "主题色" : "Accent color"}
            <input
              type="color"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
              className="mt-1 h-10 w-20 cursor-pointer rounded-lg border border-[#d6cbbb] bg-[#fffdf8] p-1"
            />
          </label>
        </div>

        {error ? (
          <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {error}
          </p>
        ) : null}

        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className={ghostBtnClass}>
            {isZh ? "取消" : "Cancel"}
          </button>
          <button type="submit" className={primaryBtnClass}>
            {isZh ? "创建短语包" : "Create pack"}
          </button>
        </div>
      </form>
    </div>
  );
}
