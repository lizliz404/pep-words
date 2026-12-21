import { LOOK_QUIZ, LOOK_REFERENCE, LOOK_SCENES, type LookSceneId } from "@/lib/look-lesson-data";
import { playWordAudio } from "@/lib/audio";
import { useEffect, useMemo, useRef, useState } from "react";

// Reuses PEP Words paper palette (see index.css tokens) + playWordAudio (mp3 when
// present, browser TTS fallback). All taps are single-tap onClick per project rules.

const chip = (active: boolean) =>
  `inline-flex min-h-11 items-center justify-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition active:scale-[0.98] ${
    active ? "bg-[#312a22] text-[#f8f2e7] shadow" : "border border-[#d6cbbb] bg-[#f8f2e7]/92 text-[#312a22] hover:bg-[#f3eadc]"
  }`;
const pillBtn =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#312a22] px-4 py-2 text-sm font-semibold text-[#f8f2e7] transition hover:bg-[#241f1a] active:scale-[0.98]";
const ghostBtn =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-[#d6cbbb] bg-[#f8f2e7] px-4 py-2 text-sm font-semibold text-[#312a22] transition hover:bg-[#f3eadc] active:scale-[0.98]";
/** Fisher-Yates shuffle (047 hide-word quiz pattern). Random per round; callers memoize per round. */
function shuffleOptions(options: string[]): string[] {
  const arr = [...options];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const card = "rounded-[1.5rem] border border-[#d6cbbb] bg-[#f8f2e7]/92 p-4 shadow-[0_18px_42px_-36px_rgba(49,42,34,0.4)] sm:p-6";

function SceneArt({ id, beat, blanked }: { id: LookSceneId; beat: number; blanked: boolean }) {
  // Eyes with explicit gaze offset (lookDx/lookDy), like 047's drawGlossEye:
  // pupils shift toward whatever the character is looking at.
  const girl = (lookDx = 3, lookDy = 0, smile = false) => (
    <g>
      <circle cx="70" cy="128" r="16" fill="#f2c9a0" />
      <path d="M54 122a16 16 0 0 1 32 0l0 8-32 0Z" fill="#5b3a29" />
      <circle cx={64 + lookDx} cy={128 + lookDy} r="2.4" fill="#241f1a" />
      <circle cx={76 + lookDx} cy={128 + lookDy} r="2.4" fill="#241f1a" />
      {smile ? <path d="M64 136 q6 5 12 0" stroke="#241f1a" strokeWidth="2" fill="none" strokeLinecap="round" /> : null}
      <rect x="58" y="142" width="24" height="34" rx="8" fill="#d96f4e" />
      <path d="M58 150 L40 168 M82 150 L98 164" stroke="#f2c9a0" strokeWidth="7" strokeLinecap="round" />
      <path d="M62 176 L60 202 M78 176 L82 202" stroke="#43536b" strokeWidth="8" strokeLinecap="round" />
    </g>
  );
  const eyeGaze = beat >= 1;
  switch (id) {
    case "look-at":
      return (<svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label="莉莉看长颈鹿">
        <rect width="360" height="220" fill="#dcead9" /><rect y="178" width="360" height="42" fill="#9dbb8a" />
        {girl(4, -2, beat >= 2)}
        {/* giraffe: body, four legs, long neck, head with ossicones/ears/eye/muzzle, spots */}
        <path d="M262 132 L286 58" stroke="#e5a83b" strokeWidth="26" strokeLinecap="round" />
        <rect x="228" y="124" width="76" height="34" rx="15" fill="#e5a83b" />
        <path d="M238 156v22M252 156v22M282 156v22M296 156v22" stroke="#c9822e" strokeWidth="8" strokeLinecap="round" />
        <path d="M304 138 q18 8 12 26" stroke="#c9822e" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="286" cy="56" r="19" fill="#e5a83b" />
        <path d="M276 40l-4-12M292 38l2-13" stroke="#8a5a1e" strokeWidth="5" strokeLinecap="round" />
        <circle cx="274" cy="42" r="5" fill="#b97722" /><circle cx="296" cy="42" r="5" fill="#b97722" />
        <ellipse cx="272" cy="52" rx="9" ry="6" fill="#c9822e" /><ellipse cx="300" cy="54" rx="9" ry="6" fill="#c9822e" />
        <ellipse cx="298" cy="64" rx="11" ry="8" fill="#f0c987" /><circle cx="302" cy="62" r="2" fill="#8a5a1e" />
        <circle cx="288" cy="54" r="2.8" fill="#241f1a" />
        <circle cx="252" cy="140" r="6" fill="#b97722" /><circle cx="274" cy="148" r="5" fill="#b97722" /><circle cx="264" cy="96" r="5" fill="#b97722" /><circle cx="276" cy="76" r="4" fill="#b97722" />
        {eyeGaze && <path d="M86 126 L282 58" stroke="#241f1a" strokeWidth="3" strokeDasharray="7 5" className="lk-dash" />}
        {beat >= 2 && <circle cx="288" cy="54" r="10" fill="none" stroke="#c0392b" strokeWidth="3" className="lk-pop" />}
        <path d="M118 62a26 26 0 0 1 30-16M126 54l6-8M140 50l2-9" stroke="#5b7d4f" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>);
    case "look-for":
      return (<svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label="小明找钥匙">
        <rect width="360" height="220" fill="#f3e7cf" /><rect y="178" width="360" height="42" fill="#d9c49c" />
        {girl()}
        <rect x="180" y="150" width="130" height="52" rx="8" fill="#8a5a3b" /><rect x="192" y="162" width="106" height="30" rx="5" fill="#a97a52" />
        <circle cx="245" cy="177" r="5" fill="#e5c86b" />
        <g className={beat >= 1 ? "lk-search" : ""}><circle cx="138" cy="166" r="15" fill="none" stroke="#43536b" strokeWidth="4" /><path d="M149 177 L164 192" stroke="#43536b" strokeWidth="5" strokeLinecap="round" /></g>
        {beat >= 2 && <g className="lk-pop"><circle cx="286" cy="196" r="9" fill="#e5c86b" stroke="#9b7b1e" strokeWidth="2" /><path d="M292 190l10-8M302 182v8h-8" stroke="#9b7b1e" strokeWidth="3" fill="none" /></g>}
        {eyeGaze && <path d="M84 132 L150 164" stroke="#312a22" strokeWidth="2.5" strokeDasharray="6 5" className="lk-dash" />}
      </svg>);
    case "look-up-dict":
      return (<svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label="安安低头在词典里查词">
        <rect width="360" height="220" fill="#e8ecf3" /><rect y="176" width="360" height="44" fill="#b9c4d6" />
        {girl(3, 3)}
        <g className={beat >= 1 ? "lk-book" : ""}><path d="M170 150 q35-16 70 0 v42 q-35-16-70 0Z" fill="#fdf6e3" stroke="#8a5a3b" strokeWidth="3" /><path d="M205 150v42" stroke="#8a5a3b" strokeWidth="2" /><path d="M182 162h16M182 172h16M182 182h13M214 162h16M214 172h16" stroke="#9a8a72" strokeWidth="3" strokeLinecap="round" /></g>
        {beat >= 1 && <path d="M84 134 L214 166" stroke="#241f1a" strokeWidth="3" strokeDasharray="7 5" className="lk-dash" />}
        {beat >= 2 && <circle cx="222" cy="168" r="11" fill="none" stroke="#c0392b" strokeWidth="3" className="lk-pop" />}
        <text x="196" y="128" fontSize="30" fill="#43536b" className={beat >= 1 ? "lk-float" : ""}>A a</text>
      </svg>);
    case "look-up-sky":
      return (<svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label="豆豆抬头看风筝">
        <rect width="360" height="220" fill="#cfe4f3" /><rect y="178" width="360" height="42" fill="#9dbb8a" />
        <g className={beat >= 1 ? "lk-headup" : ""}>{girl(2, -3, beat >= 2)}</g>
        <path d="M150 178 L250 56" stroke="#fff" strokeWidth="2" strokeDasharray="5 5" />
        <g className="lk-float"><path d="M250 34 l26 18-26 18-10-18Z" fill="#d94f3d" /><path d="M250 34v36" stroke="#a93220" strokeWidth="2" /><path d="M250 70 q-6 16 4 26" stroke="#43536b" strokeWidth="2" fill="none" /></g>
        <ellipse cx="92" cy="48" rx="34" ry="12" fill="#fff" opacity=".85" /><ellipse cx="300" cy="96" rx="42" ry="13" fill="#fff" opacity=".8" />
        {eyeGaze && <path d="M78 122 L238 58" stroke="#312a22" strokeWidth="2.5" strokeDasharray="6 5" className="lk-dash" />}
      </svg>);
    case "look-like":
      return (<svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label="小狗看起来像小熊">
        <rect width="360" height="220" fill="#f6e8d8" /><rect y="178" width="360" height="42" fill="#d9c49c" />
        <g className={beat >= 1 ? "lk-wiggle" : ""}><ellipse cx="150" cy="168" rx="42" ry="26" fill="#c98d5f" /><circle cx="104" cy="150" r="24" fill="#c98d5f" /><ellipse cx="88" cy="132" rx="9" ry="13" fill="#a96f43" /><ellipse cx="120" cy="132" rx="9" ry="13" fill="#a96f43" /><circle cx="97" cy="148" r="3" fill="#312a22" /><circle cx="112" cy="148" r="3" fill="#312a22" /><ellipse cx="104" cy="160" rx="6" ry="4" fill="#312a22" /><path d="M190 158 q22-14 18-30" stroke="#c98d5f" strokeWidth="8" fill="none" strokeLinecap="round" /></g>
        <g><ellipse cx="272" cy="170" rx="40" ry="28" fill="#8a5a3b" /><circle cx="272" cy="128" r="28" fill="#8a5a3b" /><circle cx="250" cy="106" r="10" fill="#8a5a3b" /><circle cx="294" cy="106" r="10" fill="#8a5a3b" /><ellipse cx="272" cy="138" rx="12" ry="9" fill="#d9b48a" /><circle cx="262" cy="124" r="3" fill="#241f1a" /><circle cx="282" cy="124" r="3" fill="#241f1a" /></g>
        {beat >= 2 && <path d="M196 150 L232 142" stroke="#312a22" strokeWidth="2.5" strokeDasharray="6 5" className="lk-dash" />}
        {beat >= 2 && <text x="208" y="96" fontSize="22" fill="#312a22" className="lk-pop">像!</text>}
      </svg>);
    case "look-after":
      return (<svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label="小雨照顾奶奶，给她递水">
        <rect width="360" height="220" fill="#f3e2da" /><rect y="178" width="360" height="42" fill="#d9b8a6" />
        {girl(5, 0, beat >= 2)}
        {/* grandma seated in armchair, blanket over legs, resting smile */}
        <rect x="252" y="104" width="74" height="76" rx="14" fill="#a97a52" />
        <circle cx="286" cy="96" r="18" fill="#e8c39e" />
        <path d="M268 90a18 18 0 0 1 36 0l0 5-36 0Z" fill="#d5d5d5" />
        <circle cx="280" cy="98" r="2" fill="#241f1a" /><circle cx="293" cy="98" r="2" fill="#241f1a" />
        <path d="M281 106 q5 4 10 0" stroke="#241f1a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="262" y="114" width="48" height="36" rx="9" fill="#7d8aa0" />
        <path d="M260 146 q26 12 52 0 l4 24 q-30 10-60 0Z" fill="#d96f4e" />
        <path d="M272 176h44" stroke="#8a5a3b" strokeWidth="6" strokeLinecap="round" />
        {/* cup being handed over (extends toward grandma at beat>=1) + steam + heart */}
        {beat >= 1 && <path d="M82 152 L124 152" stroke="#f2c9a0" strokeWidth="8" strokeLinecap="round" />}
        <g className={beat >= 1 ? "lk-pour" : ""}>
          <path d="M122 140h24v20a7 7 0 0 1-7 7h-10a7 7 0 0 1-7-7Z" fill="#7fb3c8" stroke="#4d7d91" strokeWidth="2.5" />
          <path d="M134 134 q-4-8 0-12 M141 134 q4-8 0-12" stroke="#4d7d91" strokeWidth="2.5" fill="none" strokeLinecap="round" className={beat >= 2 ? "lk-float" : ""} />
          <path d="M146 146 q12 4 9 14" stroke="#4d7d91" strokeWidth="2.5" fill="none" />
        </g>
        {eyeGaze && <path d="M86 128 L268 100" stroke="#241f1a" strokeWidth="3" strokeDasharray="7 5" className="lk-dash" />}
        {beat >= 2 && <path d="M300 60c7 11 7 18 0 23-7-5-7-12 0-23Z" fill="#e5a83b" className="lk-pop" />}
      </svg>);
    case "look-out":
      return (<svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label="当心汽车">
        <rect width="360" height="220" fill="#e6edf2" /><rect y="150" width="360" height="70" fill="#6b7280" /><path d="M0 184h360" stroke="#f5d76e" strokeWidth="5" strokeDasharray="26 18" />
        {girl()}
        <g className={beat >= 1 ? "lk-car" : ""}><rect x="196" y="128" width="92" height="28" rx="10" fill="#d94f3d" /><rect x="222" y="108" width="44" height="24" rx="8" fill="#b93a2b" /><circle cx="222" cy="158" r="11" fill="#312a22" /><circle cx="268" cy="158" r="11" fill="#312a22" /></g>
        {beat >= 1 && !blanked && <g className="lk-pop"><path d="M150 58l14 26h-9l7 22-24-30h10l-6-18Z" fill="#e5a83b" /><text x="168" y="76" fontSize="20" fontWeight="700" fill="#c0392b">Look out!</text></g>}
      </svg>);
    case "look-forward-to":
      return (<svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label="乐乐期待学校旅行">
        <rect width="360" height="220" fill="#fdf3d8" /><rect y="178" width="360" height="42" fill="#e2cfa3" />
        <rect x="196" y="42" width="128" height="112" rx="10" fill="#fffdf6" stroke="#b98a5e" strokeWidth="3" />
        <rect x="196" y="42" width="128" height="26" rx="10" fill="#d96f4e" />
        {[0,1,2,3].map(r => [0,1,2,3].map(c => <rect key={`${r}-${c}`} x={210 + c * 28} y={80 + r * 18} width="20" height="13" rx="3" fill="#efe3cc" />))}
        {beat >= 1 && <path d="M292 128l4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1Z" fill="#e5a83b" className="lk-pop" />}
        <g className={beat >= 1 ? "lk-hop" : ""}>{girl()}</g>
        <rect x="96" y="176" width="52" height="26" rx="6" fill="#7d8aa0" /><path d="M112 176q10-12 20 0" stroke="#43536b" strokeWidth="3" fill="none" />
        {beat >= 2 && <text x="206" y="176" fontSize="18" fontWeight="700" fill="#312a22" className="lk-pop">★ Trip!</text>}
      </svg>);
  }
}

export default function LookLesson() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [beat, setBeat] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [replay, setReplay] = useState(0);
  const [blanked, setBlanked] = useState(false);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [round, setRound] = useState(0);
  // One random shuffle per practice round; re-renders within the round reuse this order.
  const optionOrders = useMemo(() => {
    const orders: Record<string, string[]> = {};
    for (const q of LOOK_QUIZ) orders[q.id] = shuffleOptions(q.options);
    return orders;
  }, [round]);
  const restartQuiz = () => { setPicked({}); setRound(r => r + 1); };
  const stageRef = useRef<HTMLDivElement>(null);

  const scene = LOOK_SCENES[sceneIdx];
  const sceneIndexById = useMemo(() => new Map(LOOK_SCENES.map((s, i) => [s.id, i])), []);

  useEffect(() => { setBeat(0); setBlanked(false); }, [scene.id, replay]);
  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setBeat(b => (b >= 2 ? b : b + 1)), 1700);
    return () => window.clearInterval(t);
  }, [playing, scene.id, replay]);

  const correctCount = LOOK_QUIZ.filter(q => picked[q.id] === `${q.answer}|${q.id}`).length;
  const answeredCount = Object.keys(picked).length;

  const selectScene = (i: number) => { setSceneIdx(i); setPlaying(true); setReplay(r => r + 1); };
  const jumpToScene = (id: LookSceneId) => {
    const i = sceneIndexById.get(id);
    if (i !== undefined) selectScene(i);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const maskPhraseIn = (text: string) =>
    text.replace(new RegExp(scene.phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "？？？");

  const renderBlanked = (text: string) =>
    text.split("__BLANK__").map((part, i, arr) => (
      <span key={i}>{part}{i < arr.length - 1 && (
        <span className="mx-1 inline-flex min-w-20 items-center justify-center rounded-lg border-2 border-dashed border-[#b97722] bg-[#fdf3d8] px-2 py-0.5 text-[#9b5a14]">{blanked ? "？？？" : scene.phrase}</span>
      )}</span>
    ));

  return (
    <div className="min-h-screen">
      <style>{`
        @keyframes lkDash{to{stroke-dashoffset:-22}} .lk-dash{animation:lkDash 1s linear infinite}
        @keyframes lkPop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}} .lk-pop{animation:lkPop .45s ease-out both;transform-origin:center;transform-box:fill-box}
        @keyframes lkFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}} .lk-float{animation:lkFloat 2.2s ease-in-out infinite}
        @keyframes lkHop{0%,100%{transform:translateY(0)}35%{transform:translateY(-12px)}} .lk-hop{animation:lkHop 1s ease-in-out infinite}
        @keyframes lkWiggle{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}} .lk-wiggle{animation:lkWiggle 1.4s ease-in-out infinite;transform-origin:center;transform-box:fill-box}
        @keyframes lkSearch{0%,100%{transform:translate(0,0)}50%{transform:translate(26px,-8px)}} .lk-search{animation:lkSearch 1.6s ease-in-out infinite}
        @keyframes lkCar{0%{transform:translateX(46px)}100%{transform:translateX(-16px)}} .lk-car{animation:lkCar 1.8s ease-in-out infinite alternate}
        @keyframes lkPour{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg)}} .lk-pour{animation:lkPour 1.4s ease-in-out infinite;transform-origin:center;transform-box:fill-box}
        @keyframes lkBook{0%,100%{transform:rotate(0)}50%{transform:rotate(-3deg)}} .lk-book{animation:lkBook 1.6s ease-in-out infinite;transform-origin:center;transform-box:fill-box}
        @keyframes lkHead{from{transform:translateY(4px)}to{transform:translateY(-4px)}} .lk-headup{animation:lkHead 1.2s ease-in-out infinite alternate}
        @media (prefers-reduced-motion: reduce){.lk-dash,.lk-pop,.lk-float,.lk-hop,.lk-wiggle,.lk-search,.lk-car,.lk-pour,.lk-book,.lk-headup{animation:none!important}}
      `}</style>

      <header className="container pt-6 sm:pt-8">
        <a href="/" className={ghostBtn}>← 回 PEP Words 词库</a>
        <h1 className="mt-5 text-3xl font-bold text-[#241f1a] sm:text-4xl">look 短语家族：看动画，分清每个 look</h1>
        <p className="mt-2 max-w-3xl text-[15px] leading-7 text-[#5f564d] sm:text-base">
          同一个词 look，加不同小词意思完全变了。先看情境动画（三步：发生了什么 → 人做了什么 → 所以说什么），
          再遮住短语自己说，最后用新句子做迁移练习。短语清单来自站内小学 / 初中词表，不是另编的。
        </p>
      </header>

      <main className="container space-y-6 py-6 sm:py-8">
        {blanked ? (
          <p className="rounded-xl border border-dashed border-[#b97722] bg-[#fdf6e3] px-4 py-3 text-sm font-semibold text-[#6d5310]">遮词中：短语选择已隐藏。先自己说出答案，再点「显示答案」。</p>
        ) : (
        <nav aria-label="选择短语" className="flex flex-wrap gap-2">
          {LOOK_SCENES.map((s, i) => (
            <button key={s.id} type="button" onClick={() => selectScene(i)} className={chip(i === sceneIdx)} aria-pressed={i === sceneIdx}>
              {s.phrase}<span className={i === sceneIdx ? "text-[#e8dfd1]" : "text-[#9b5a14]"}>{s.senseLabel}</span>
            </button>
          ))}
        </nav>
        )}

        <section ref={stageRef} className={card} aria-label="情境动画">
          <div className="overflow-hidden rounded-2xl border border-[#d6cbbb] bg-white">
            <SceneArt key={`${scene.id}-${replay}`} id={scene.id} beat={beat} blanked={blanked} />
          </div>

          <ol className="mt-4 grid gap-2 sm:grid-cols-3">
            {scene.beats.map((b, i) => (
              <li key={i} className={`rounded-xl border p-3 text-sm leading-6 transition ${beat >= i ? "border-[#9dbb8a] bg-[#eef5e9] text-[#2e4a26]" : "border-[#d6cbbb] bg-white/60 text-[#8a7f72]"}`}>
                <span className="mr-1 font-bold">{i + 1}.</span>{blanked ? (i === 2 ? "（结果句已遮：先想一想，说出完整句子）" : maskPhraseIn(b)) : b}
              </li>
            ))}
          </ol>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" className={pillBtn} onClick={() => { setReplay(r => r + 1); setPlaying(true); }}>↺ 重播动画</button>
            <button type="button" className={ghostBtn} onClick={() => setPlaying(p => !p)}>{playing ? "⏸ 暂停" : "▶ 继续"}</button>
            {!blanked && (<>
              <button type="button" className={ghostBtn} onClick={() => playWordAudio(scene.phrase)}>🔊 读短语</button>
              <button type="button" className={ghostBtn} onClick={() => playWordAudio(scene.sentenceEn)}>🔊 读句子</button>
            </>)}
            <button type="button" className={ghostBtn} onClick={() => setBlanked(b => !b)} aria-pressed={blanked}>{blanked ? "显示答案" : "遮住短语，自己说"}</button>
            <span className="ml-auto flex gap-2">
              <button type="button" className={ghostBtn} disabled={sceneIdx === 0} onClick={() => selectScene(sceneIdx - 1)}>← 上一个</button>
              <button type="button" className={ghostBtn} disabled={sceneIdx === LOOK_SCENES.length - 1} onClick={() => selectScene(sceneIdx + 1)}>下一个 →</button>
            </span>
          </div>

          <div className="mt-4 rounded-2xl bg-[#f3eadc] p-4">
            <p className="text-xl font-bold leading-9 text-[#241f1a] sm:text-2xl">{renderBlanked(scene.blankedEn)}</p>
            {!blanked && (<>
              <p className="mt-1 text-sm leading-6 text-[#6c6258]">{scene.phrase} {scene.phonetic} · {scene.senseLabel} — {scene.meaningCn}</p>
              <p className="text-sm leading-6 text-[#6c6258]">中文：{scene.sentenceCn}</p>
            </>)}
            <p className="mt-1 text-xs leading-5 text-[#8a7f72]">盯着谁 / 什么：{scene.objectLabel}{blanked ? "" : <>。来源：{scene.sourceNote}</>}</p>
          </div>
          {!blanked && (scene.id === "look-up-dict" || scene.id === "look-up-sky") ? (
            <p className="mt-3 rounded-xl border border-[#e5c86b] bg-[#fdf6e3] p-3 text-sm leading-6 text-[#6d5310]">
              ⚠ look up 有两个意思：查词典（低头看书）和抬头看（看天上）。分辨方法：看后面的词——dictionary/book = 查阅，sky = 抬头；两个画面都已分开练，练习里还会混着考。
            </p>
          ) : null}
        </section>

        {!blanked && (<>
        <section className={card} aria-label="短语全表">
          <h2 className="text-xl font-bold text-[#241f1a]">全表：每个 look 加什么小词，意思怎么变</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead><tr className="border-b border-[#d6cbbb] text-[#6c6258]"><th className="py-2 pr-3">短语</th><th className="py-2 pr-3">意思</th><th className="py-2">要点</th></tr></thead>
              <tbody>
                {LOOK_SCENES.map(s => (
                  <tr key={s.id} className="border-b border-[#eee4d0]"><td className="py-2 pr-3 font-bold text-[#241f1a]">{s.phrase}</td><td className="py-2 pr-3">{s.senseLabel}</td><td className="py-2 text-[#6c6258]">{s.meaningCn}</td></tr>
                ))}
                {LOOK_REFERENCE.map(r => (
                  <tr key={r.phrase} className="border-b border-[#eee4d0]"><td className="py-2 pr-3 font-bold text-[#241f1a]">{r.phrase}</td><td className="py-2 pr-3">{r.meaningCn}</td><td className="py-2 text-[#6c6258]">{r.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className={card} aria-label="迁移练习">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold text-[#241f1a]">迁移练习：换个句子，还认得吗？</h2>
            <span className="flex items-center gap-2">
              <p className="text-sm font-semibold text-[#6c6258]">已答 {answeredCount}/{LOOK_QUIZ.length} · 答对 {correctCount}</p>
              <button type="button" className={ghostBtn} onClick={restartQuiz}>↺ 重新洗牌重练</button>
            </span>
          </div>
          <p className="mt-1 text-sm leading-6 text-[#6c6258]">每次点一个选项立刻判对错。答错点「看动画提示」回到对应画面重看一遍，再回来看答案。</p>
          <div className="mt-4 space-y-4">
            {LOOK_QUIZ.map((q, qi) => {
              const got = picked[q.id];
              const done = got !== undefined;
              const right = got === `${q.answer}|${q.id}`;
              return (
                <article key={q.id} className="rounded-2xl border border-[#d6cbbb] bg-white/70 p-4">
                  <p className="text-sm font-semibold text-[#8a7f72]">第 {qi + 1} 题 · 新情境</p>
                  <p className="mt-1 text-base font-bold leading-7 text-[#241f1a]">{q.blankedEn}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {optionOrders[q.id].map(opt => {
                      const isPicked = got === `${opt}|${q.id}`;
                      const cls = !done
                        ? "border-[#d6cbbb] bg-[#f8f2e7] text-[#312a22] hover:bg-[#f3eadc]"
                        : opt === q.answer ? "border-[#5b7d4f] bg-[#e4f0dc] text-[#2e4a26]" : isPicked ? "border-[#c0392b] bg-[#fbe7e3] text-[#8f2a1e]" : "border-[#d6cbbb] bg-[#f8f2e7]/60 text-[#8a7f72]";
                      return <button key={opt} type="button" disabled={done} onClick={() => setPicked(p => ({ ...p, [q.id]: `${opt}|${q.id}` }))} className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-default ${cls}`}>look {opt}</button>;
                    })}
                  </div>
                  {done && (
                    <div className="mt-3 text-sm leading-6">
                      <p className={right ? "font-bold text-[#2e4a26]" : "font-bold text-[#8f2a1e]"}>{right ? "✓ 答对了" : `✗ 这题选 look ${got.split("|")[0]}，正确答案是 look ${q.answer}`}</p>
                      <p className="mt-1 text-[#5f564d]">{q.explainCn}</p>
                      {!right && <button type="button" className={`${ghostBtn} mt-2`} onClick={() => jumpToScene(q.sceneId)}>↺ 看动画提示（{LOOK_SCENES[sceneIndexById.get(q.sceneId) ?? 0].phrase}）</button>}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          {answeredCount === LOOK_QUIZ.length && (
            <p className="mt-4 rounded-xl bg-[#eef5e9] p-3 text-sm font-semibold leading-6 text-[#2e4a26]">
              {correctCount === LOOK_QUIZ.length ? "全对——换了句子也能分清，这就是学会了。把 look up 的两个意思再口头说一遍里再走。" : `答对 ${correctCount}/${LOOK_QUIZ.length}。点错题的「看动画提示」重看画面，或回到顶部重播动画再做一次。`}
            </p>
          )}
        </section>

        </>)}
        {blanked && (
          <p className="rounded-xl border border-dashed border-[#b97722] bg-[#fdf6e3] px-4 py-3 text-sm font-semibold text-[#6d5310]">遮词中：练习区已隐藏。关闭遮词后即可做题。</p>
        )}
        {!blanked && (
        <p className="text-xs leading-5 text-[#8a7f72]">
          样课说明：短语与释义核对自站内 src/data/primary_school.json、middle_school.json 与 pep2024 课文例句；look-forward-to 另见站内音频清单。look upon 未被两份词表收录，故只在辨认题中说明，不作核心学习内容。动画为本页 SVG 情境重演，可重播。
        </p>)}
      </main>
    </div>
  );
}
