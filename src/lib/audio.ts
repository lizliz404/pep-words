import audioManifest from "@/data/audio-manifest.json";

const wordSlugs = new Set(audioManifest.word);
const exSlugs = new Set(audioManifest.ex);
const unitSlugs = new Set(audioManifest.unit);

let sharedAudio: HTMLAudioElement | null = null;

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
  if (wordSlugs.has(slug)) {
    playUrl(`/audio/word/${slug}.mp3`, () => speakFallback(text));
    return;
  }
  speakFallback(text);
}

/** Play a word's example sentence; returns false when no pregenerated example exists. */
export function playExampleAudio(text: string): boolean {
  const slug = slugifyWord(text);
  if (!exSlugs.has(slug)) return false;
  playUrl(`/audio/ex/${slug}.mp3`, () => {});
  return true;
}

/** Play a unit sentence by its id (e.g. pep-3-1-u1-s1). */
export function playUnitSentence(id: string) {
  if (!unitSlugs.has(id)) return;
  playUrl(`/audio/unit/${id}.mp3`, () => {});
}
