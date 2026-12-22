import { CheckIcon, ShareIcon } from "@/components/Icons";
import { useState } from "react";

interface ShareButtonProps {
  getUrl: () => string;
  label: string;
  copiedLabel: string;
  className?: string;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function ShareButton({
  getUrl,
  label,
  copiedLabel,
  className = "",
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = getUrl();
    if (!url) return;
    await copyTextToClipboard(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={className}
      aria-label={copied ? copiedLabel : label}
    >
      {copied ? (
        <CheckIcon className="h-[18px] w-[18px] text-emerald-700" />
      ) : (
        <ShareIcon className="h-[18px] w-[18px]" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
