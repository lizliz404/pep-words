export interface LookVerb {
  word: string;
  ipa?: string;
  zh?: string;
  tip?: string;
  scene?: string;
  sentenceEn?: string;
  sentenceCn?: string;
  duration: number;
  render: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;
}

interface VerbMotionGlobal {
  VerbMotion?: {
    PACK_LOOK?: { verbs?: LookVerb[] };
  };
}

let loadPromise: Promise<LookVerb[]> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("load failed"));
    document.head.appendChild(script);
  });
}

async function loadLookVerbsOnce(): Promise<LookVerb[]> {
  const globalRef = window as unknown as VerbMotionGlobal;
  if (globalRef.VerbMotion?.PACK_LOOK?.verbs?.length) {
    return globalRef.VerbMotion.PACK_LOOK.verbs;
  }
  await loadScript("/047-v4/engine/renderer.js");
  await loadScript("/047-v4/packs/look.js");
  const verbs = globalRef.VerbMotion?.PACK_LOOK?.verbs;
  if (!verbs?.length) throw new Error("pack unavailable");
  return verbs;
}

export function loadLookVerbs(): Promise<LookVerb[]> {
  if (!loadPromise) {
    loadPromise = loadLookVerbsOnce().catch((error) => {
      loadPromise = null;
      throw error;
    });
  }
  return loadPromise;
}

export function drawVerbFrame(
  canvas: HTMLCanvasElement,
  verb: LookVerb,
  t: number,
): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = canvas.clientWidth;
  const cssH = canvas.clientHeight;
  if (!cssW || !cssH) return;
  const targetW = Math.round(cssW * dpr);
  const targetH = Math.round(cssH * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, targetW, targetH);
  verb.render(ctx, targetW, targetH, t);
}
