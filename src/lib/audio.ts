interface AudioManifest {
  word: string[];
  ex: string[];
  unit: string[];
}

interface ManifestSets {
  word: Set<string>;
  ex: Set<string>;
  unit: Set<string>;
}

let cachedManifest: ManifestSets | null = null;
let manifestPromise: Promise<ManifestSets> | null = null;
let sharedAudio: HTMLAudioElement | null = null;

function loadManifest(): Promise<ManifestSets> {
  if (cachedManifest) return Promise.resolve(cachedManifest);
  if (!manifestPromise) {
    manifestPromise = import("@/data/audio-manifest.json").then((mod) => {
      const data = (mod.default ?? mod) as AudioManifest;
      cachedManifest = {
        word: new Set(data.word),
        ex: new Set(data.ex),
        unit: new Set(data.unit),
      };
      return cachedManifest;
    });
  }
  return manifestPromise;
}

export function slugifyWord(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
}

function speakFallback(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

function playUrl(url: string, onError: () => void) {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (!sharedAudio) sharedAudio = new Audio();
  sharedAudio.pause();
  sharedAudio.src = url;
  sharedAudio.onerror = onError;
  sharedAudio.play().catch(onError);
}

/** Play a vocabulary word: pregenerated studio audio when available, browser TTS as fallback. */
export function playWordAudio(text: string) {
  const slug = slugifyWord(text);
  if (cachedManifest) {
    if (cachedManifest.word.has(slug)) {
      playUrl(`/audio/word/${slug}.mp3`, () => speakFallback(text));
    } else {
      speakFallback(text);
    }
    return;
  }
  void loadManifest().then((m) => {
    if (m.word.has(slug)) {
      playUrl(`/audio/word/${slug}.mp3`, () => speakFallback(text));
    } else {
      speakFallback(text);
    }
  });
}

/** Play a word's example sentence; returns false when no pregenerated example exists. */
export function playExampleAudio(text: string): boolean {
  const slug = slugifyWord(text);
  if (cachedManifest) {
    if (!cachedManifest.ex.has(slug)) return false;
    playUrl(`/audio/ex/${slug}.mp3`, () => {});
    return true;
  }
  void loadManifest().then((m) => {
    if (m.ex.has(slug)) {
      playUrl(`/audio/ex/${slug}.mp3`, () => {});
    }
  });
  return true;
}

/** Play a unit sentence by its id (e.g. pep-3-1-u1-s1). */
export function playUnitSentence(id: string) {
  if (cachedManifest) {
    if (!cachedManifest.unit.has(id)) return;
    playUrl(`/audio/unit/${id}.mp3`, () => {});
    return;
  }
  void loadManifest().then((m) => {
    if (m.unit.has(id)) {
      playUrl(`/audio/unit/${id}.mp3`, () => {});
    }
  });
}
