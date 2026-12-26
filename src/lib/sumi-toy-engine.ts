/* ============================================================================
   Sumi-Inspired Blind-Box Humanoid Art-Toy SVG Engine (v3.2 — Studio Sculpt)
   Zero external raster assets · Zero WebGL · 100% procedural SVG + CSS

   Authentic Studio Collectible Vinyl DNA (calibrated side-by-side with Sumi):
   1. Seamless warm-ivory studio cyclorama + glossy tabletop with soft mirror
      reflection & upper-left directional key-light shadow
   2. True 1:1.8 monumental sculptural proportion (figurine fills 78–84% height),
      plump tapered vinyl limbs, ZERO stick-figure geometry, ZERO black outlines
   3. Signature sculpted face: BIG low-set almond cat-eyes whose top lashes
      are grazed by thick sculpted marshmallow bangs, upper-lid shadow,
      gemstone gradient irises with star/cross/heart catchlights, airbrushed
      coral-peach subsurface blush, tiny delicate mouth
   4. Solid overlapping 3D volumetric cream-curl pillows (zero hollow loops)
      casting real blurred AO shadows onto the forehead & cheek mounds
   5. Rich 4-stop studio matte PVC shading (bright softbox key -> midtone ->
      deep velvety core shadow -> warm tabletop bounce rim)
   ============================================================================ */

let toyUid = 0;

export function toyId(prefix: string, tag: string): string {
  toyUid += 1;
  return `${prefix}_${tag}_${toyUid}`;
}

export function toySharedDefs(p: string): string {
  return `
    <defs>
      <!-- Seamless warm ivory photo-studio cyclorama -->
      <radialGradient id="${p}-bg" cx="42%" cy="26%" r="78%">
        <stop offset="0%" stop-color="#FCF9F4" />
        <stop offset="56%" stop-color="#F5EFE6" />
        <stop offset="100%" stop-color="#E8DFD1" />
      </radialGradient>
      <!-- Glossy studio tabletop sweep -->
      <linearGradient id="${p}-table" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#EAE2D5" stop-opacity="0.72" />
        <stop offset="28%" stop-color="#F4EFE7" stop-opacity="0.94" />
        <stop offset="100%" stop-color="#FCF9F4" stop-opacity="1" />
      </linearGradient>

      <!-- Rich 4-stop matte porcelain-peach PVC vinyl skin with deep subsurface core shadow -->
      <radialGradient id="${p}-skin" cx="34%" cy="24%" r="76%">
        <stop offset="0%" stop-color="#FFF8F3" />
        <stop offset="44%" stop-color="#FCDDCF" />
        <stop offset="82%" stop-color="#E6A68C" />
        <stop offset="100%" stop-color="#F0BAA3" />
      </radialGradient>
      <!-- Deeper warm-peach skin for shaded limbs / tucked knees -->
      <radialGradient id="${p}-skin-deep" cx="32%" cy="26%" r="76%">
        <stop offset="0%" stop-color="#F8CEBA" />
        <stop offset="52%" stop-color="#E49F84" />
        <stop offset="100%" stop-color="#CE8167" />
      </radialGradient>

      <!-- Signature Sumi creamy-ivory matte vinyl hair (deeper velvety shadow for 3D clay pop) -->
      <radialGradient id="${p}-cream-hair" cx="30%" cy="22%" r="78%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="44%" stop-color="#F6F1EA" />
        <stop offset="84%" stop-color="#D2C8BC" />
        <stop offset="100%" stop-color="#E4DCD2" />
      </radialGradient>
      <!-- Slightly shadowed back hair locks -->
      <radialGradient id="${p}-cream-hair-back" cx="34%" cy="24%" r="78%">
        <stop offset="0%" stop-color="#F1EBE2" />
        <stop offset="54%" stop-color="#D3C8BB" />
        <stop offset="100%" stop-color="#BDB1A2" />
      </radialGradient>

      <!-- Airbrushed coral-peach vinyl blush -->
      <radialGradient id="${p}-blush" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#EA7564" stop-opacity="0.50" />
        <stop offset="52%" stop-color="#F08D7E" stop-opacity="0.24" />
        <stop offset="100%" stop-color="#F08D7E" stop-opacity="0" />
      </radialGradient>

      <!-- Pearlescent iridescent mist gradient -->
      <linearGradient id="${p}-pearl" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFDCEB" stop-opacity="0.88" />
        <stop offset="35%" stop-color="#FFF4C9" stop-opacity="0.84" />
        <stop offset="68%" stop-color="#CCF3E5" stop-opacity="0.84" />
        <stop offset="100%" stop-color="#D9D3FF" stop-opacity="0.88" />
      </linearGradient>

      <!-- Crystal cobalt-sky translucent resin (water splash) -->
      <linearGradient id="${p}-clear-blue" x1="12%" y1="0%" x2="88%" y2="100%">
        <stop offset="0%" stop-color="#E0F4FF" stop-opacity="0.84" />
        <stop offset="40%" stop-color="#5EB2F7" stop-opacity="0.62" />
        <stop offset="80%" stop-color="#2274CC" stop-opacity="0.82" />
        <stop offset="100%" stop-color="#7BCBFF" stop-opacity="0.88" />
      </linearGradient>
      <!-- Frosted glacier ice-blue resin (thick sculpted ice blocks) -->
      <linearGradient id="${p}-frost-blue" x1="14%" y1="0%" x2="86%" y2="100%">
        <stop offset="0%" stop-color="#EEF8FF" stop-opacity="0.90" />
        <stop offset="46%" stop-color="#A8CEEE" stop-opacity="0.72" />
        <stop offset="84%" stop-color="#78A7D6" stop-opacity="0.84" />
        <stop offset="100%" stop-color="#B9DCF7" stop-opacity="0.88" />
      </linearGradient>
      <!-- Translucent frosted amber / honey resin -->
      <linearGradient id="${p}-clear-amber" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#FFF5D6" stop-opacity="0.88" />
        <stop offset="46%" stop-color="#F0B15E" stop-opacity="0.62" />
        <stop offset="100%" stop-color="#C97028" stop-opacity="0.82" />
      </linearGradient>
      <!-- Translucent lilac-mist resin -->
      <linearGradient id="${p}-clear-lilac" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#F5F0FF" stop-opacity="0.88" />
        <stop offset="50%" stop-color="#C1B2EB" stop-opacity="0.66" />
        <stop offset="100%" stop-color="#8C78CA" stop-opacity="0.82" />
      </linearGradient>

      <!-- Soft 3D Ambient Occlusion drop shadow -->
      <filter id="${p}-ao" x="-28%" y="-28%" width="156%" height="160%" color-interpolation-filters="sRGB">
        <feDropShadow dx="2.2" dy="6.5" stdDeviation="5.2" flood-color="#624D3C" flood-opacity="0.18" />
      </filter>
      <!-- Tight sculpted contact shadow for overlapping vinyl masses -->
      <filter id="${p}-ao-sm" x="-26%" y="-26%" width="152%" height="152%" color-interpolation-filters="sRGB">
        <feDropShadow dx="1.4" dy="3.6" stdDeviation="2.8" flood-color="#5E4636" flood-opacity="0.22" />
      </filter>
      <!-- Pure Gaussian blurs for internal 3D cast shadows -->
      <filter id="${p}-blur-sm" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" />
      </filter>
      <filter id="${p}-blur-md" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="4.8" />
      </filter>
      <filter id="${p}-blur-lg" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="7.5" />
      </filter>
      <!-- Soft glow for luminous lanterns / embers -->
      <filter id="${p}-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="5.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <!-- Subtle tactile sandstone / flocked velvet micro-grain -->
      <filter id="${p}-flock" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="1.45" numOctaves="2" seed="17" result="grain" />
        <feColorMatrix type="matrix" values="
          0 0 0 0 0.54
          0 0 0 0 0.44
          0 0 0 0 0.35
          0 0 0 0.075 0" result="tinted" />
        <feComposite in="tinted" in2="SourceAlpha" operator="in" result="clipped" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="clipped" />
        </feMerge>
      </filter>
    </defs>
  `;
}

/** Seamless warm-ivory photo-studio cyclorama + glossy tabletop */
export function toyStudioStage(
  p: string,
  tintColor?: string,
  horizonY = 224,
): string {
  return `
    ${toySharedDefs(p)}
    <rect width="360" height="270" fill="url(#${p}-bg)" />
    ${tintColor ? `<ellipse cx="176" cy="122" rx="140" ry="96" fill="${tintColor}" opacity="0.10" filter="url(#${p}-blur-lg)" />` : ""}
    <rect x="0" y="${horizonY}" width="360" height="${270 - horizonY}" fill="url(#${p}-table)" />
    <rect x="0" y="${horizonY - 5}" width="360" height="10" fill="#E0D6C7" opacity="0.22" filter="url(#${p}-blur-sm)" />
  `;
}

/** Studio directional shadow (upper-left key light -> shadow right) + glossy tabletop bounce */
export function toyGroundShadow(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  p: string,
  reflectionTint = "#D5CBBF",
  causticTint?: string,
): string {
  return `
    <ellipse cx="${cx}" cy="${cy + ry * 1.4}" rx="${rx * 0.92}" ry="${ry * 1.6}" fill="${reflectionTint}" opacity="0.30" filter="url(#${p}-blur-md)" />
    ${causticTint ? `<ellipse cx="${cx + 8}" cy="${cy + ry * 1.05}" rx="${rx * 0.78}" ry="${ry * 1.1}" fill="${causticTint}" opacity="0.28" filter="url(#${p}-blur-md)" />` : ""}
    <ellipse cx="${cx + 20}" cy="${cy + 2}" rx="${rx * 1.1}" ry="${ry * 0.92}" fill="#705C4A" opacity="0.15" filter="url(#${p}-blur-sm)" />
    <ellipse cx="${cx + 2}" cy="${cy}" rx="${rx * 0.84}" ry="${ry * 0.64}" fill="#534030" opacity="0.26" filter="url(#${p}-blur-sm)" />
  `;
}

/** 4-stop studio matte PVC radial gradient (key -> mid -> velvety core shadow -> bounce rim) */
export function matteGrad(
  id: string,
  light: string,
  mid: string,
  shadow: string,
  bounce?: string,
  cx = "30%",
  cy = "22%",
): string {
  const rim = bounce ?? mid;
  return `
    <radialGradient id="${id}" cx="${cx}" cy="${cy}" r="78%">
      <stop offset="0%" stop-color="${light}" />
      <stop offset="44%" stop-color="${mid}" />
      <stop offset="84%" stop-color="${shadow}" />
      <stop offset="100%" stop-color="${rim}" />
    </radialGradient>
  `;
}

/** Soft directional linear matte PVC gradient */
export function matteLinear(
  id: string,
  top: string,
  mid: string,
  bottom: string,
): string {
  return `
    <linearGradient id="${id}" x1="16%" y1="0%" x2="84%" y2="100%">
      <stop offset="0%" stop-color="${top}" />
      <stop offset="56%" stop-color="${mid}" />
      <stop offset="100%" stop-color="${bottom}" />
    </linearGradient>
  `;
}

/** Glossy translucent resin specular highlight arc */
export function resinSpecular(d: string, width = 2.8, opacity = 0.80): string {
  return `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}" />`;
}

/** Crisp 4-point sparkle */
export function toySparkle(
  cx: number,
  cy: number,
  r = 4.5,
  fill = "#FFFFFF",
  opacity = 0.92,
): string {
  return `
    <path d="M ${cx} ${cy - r * 1.35} Q ${cx} ${cy} ${cx + r * 1.35} ${cy} Q ${cx} ${cy} ${cx} ${cy + r * 1.35} Q ${cx} ${cy} ${cx - r * 1.35} ${cy} Q ${cx} ${cy} ${cx} ${cy - r * 1.35} Z"
      fill="${fill}" opacity="${opacity}" />
  `;
}

export type FigurineEyeMood =
  | "dreamy"
  | "serene-closed"
  | "wink-right"
  | "wink-left"
  | "side-left"
  | "side-right"
  | "sparkle";

export type IrisSparkleKind = "star4" | "cross" | "heart" | "twin";

export interface SculptedFaceOptions {
  p: string;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  mood: FigurineEyeMood;
  irisDeep?: string;
  irisMid?: string;
  irisGlow?: string;
  sparkle?: IrisSparkleKind;
  mouth?: "tiny-dot" | "serene-smile" | "soft-pout" | "wonder";
  turnX?: number;
  bangsShadow?: boolean;
}

/**
 * Large, luminous Sumi-grade almond cat-eye (~24px wide x 18px tall!)
 * with upper eyelid cast shadow, huge gemstone iris, signature star/cross/heart
 * catchlight, and bold tapering warm dark-brown winged lash.
 */
function renderSumiAlmondEye(
  p: string,
  tag: string,
  x: number,
  y: number,
  side: "left" | "right",
  irisId: string,
  gazeX: number,
  sparkle: IrisSparkleKind,
): string {
  const clipId = `${p}-eyeclip-${tag}`;
  const dir = side === "left" ? -1 : 1;
  const eyePath = side === "left"
    ? `M ${x - 12.6} ${y - 1.6}
       C ${x - 7.8} ${y - 11.4}, ${x + 7.6} ${y - 10.2}, ${x + 11.6} ${y + 0.8}
       C ${x + 7.4} ${y + 10.4}, ${x - 7.6} ${y + 9.8}, ${x - 12.6} ${y - 1.6} Z`
    : `M ${x - 11.6} ${y + 0.8}
       C ${x - 7.6} ${y - 10.2}, ${x + 7.8} ${y - 11.4}, ${x + 12.6} ${y - 1.6}
       C ${x + 7.6} ${y + 9.8}, ${x - 7.4} ${y + 10.4}, ${x - 11.6} ${y + 0.8} Z`;

  const ix = x + gazeX;
  const iy = y + 0.4;

  let catchlight = "";
  if (sparkle === "star4") {
    catchlight = `
      <path d="M ${ix + 0.5} ${iy - 5.4} Q ${ix + 0.5} ${iy - 0.3} ${ix + 5.2} ${iy - 0.3} Q ${ix + 0.5} ${iy - 0.3} ${ix + 0.5} ${iy + 4.8} Q ${ix + 0.5} ${iy - 0.3} ${ix - 4.2} ${iy - 0.3} Q ${ix + 0.5} ${iy - 0.3} ${ix + 0.5} ${iy - 5.4} Z"
            fill="#FFFFFF" opacity="0.97" />
      <circle cx="${ix - 3.6}" cy="${iy - 4.0}" r="1.6" fill="#FFFFFF" opacity="0.88" />
    `;
  } else if (sparkle === "cross") {
    catchlight = `
      <path d="M ${ix + 0.4} ${iy - 4.4} L ${ix + 0.4} ${iy + 3.4} M ${ix - 3.6} ${iy - 0.5} L ${ix + 4.2} ${iy - 0.5}"
            stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.96" />
      <circle cx="${ix - 3.2}" cy="${iy - 3.8}" r="1.7" fill="#FFFFFF" opacity="0.92" />
    `;
  } else if (sparkle === "heart") {
    catchlight = `
      <path d="M ${ix} ${iy + 3.8} C ${ix - 5.2} ${iy - 0.2}, ${ix - 4.8} ${iy - 4.8}, ${ix} ${iy - 2.0} C ${ix + 4.8} ${iy - 4.8}, ${ix + 5.2} ${iy - 0.2}, ${ix} ${iy + 3.8} Z"
            fill="#FFFFFF" opacity="0.95" />
    `;
  } else {
    catchlight = `
      <circle cx="${ix - 2.8}" cy="${iy - 3.0}" r="2.9" fill="#FFFFFF" opacity="0.96" />
      <circle cx="${ix + 2.8}" cy="${iy + 2.6}" r="1.4" fill="#FFFFFF" opacity="0.80" />
    `;
  }

  const lashPath = side === "left"
    ? `M ${x - 14.8} ${y - 3.6}
       C ${x - 9.6} ${y - 12.2}, ${x + 5.6} ${y - 11.6}, ${x + 11.8} ${y - 0.2}
       C ${x + 6.4} ${y - 8.2}, ${x - 7.4} ${y - 9.0}, ${x - 12.2} ${y - 1.0} Z`
    : `M ${x - 11.8} ${y - 0.2}
       C ${x - 5.6} ${y - 11.6}, ${x + 9.6} ${y - 12.2}, ${x + 14.8} ${y - 3.6}
       C ${x + 12.2} ${y - 1.0}, ${x + 7.4} ${y - 9.0}, ${x - 6.4} ${y - 8.2} Z`;

  return `
    <defs>
      <clipPath id="${clipId}"><path d="${eyePath}" /></clipPath>
    </defs>
    <g>
      <ellipse cx="${x}" cy="${y + 5.4}" rx="11.4" ry="5.2" fill="#E0947D" opacity="0.26" />
      <path d="${eyePath}" fill="#FFFDF9" />
      <g clip-path="url(#${clipId})">
        <ellipse cx="${ix}" cy="${iy}" rx="8.8" ry="9.2" fill="url(#${irisId})" />
        <ellipse cx="${ix}" cy="${iy - 3.0}" rx="7.2" ry="4.5" fill="#182038" opacity="0.28" />
        <ellipse cx="${ix}" cy="${iy + 5.0}" rx="5.6" ry="2.6" fill="#FFFFFF" opacity="0.52" />
        ${catchlight}
        <ellipse cx="${x + dir * 0.6}" cy="${y - 8.6}" rx="14.5" ry="5.6" fill="#7D5D5C" opacity="0.34" />
      </g>
      <path d="M ${x - 8.6} ${y + 7.0} Q ${x} ${y + 9.6} ${x + 8.6} ${y + 7.0}" fill="none" stroke="#B58373" stroke-width="1.0" stroke-linecap="round" opacity="0.52" />
      <path d="${lashPath}" fill="#533326" />
    </g>
  `;
}

/** Graceful closed Sumi lash */
function renderClosedLash(x: number, y: number, side: "left" | "right"): string {
  const dir = side === "left" ? -1 : 1;
  return `
    <g>
      <ellipse cx="${x}" cy="${y - 1.5}" rx="11.5" ry="5.5" fill="#E2967E" opacity="0.28" />
      <path d="M ${x - 11.2} ${y - (side === "left" ? 2.2 : 0.4)}
               Q ${x} ${y + 6.8} ${x + 11.2} ${y - (side === "right" ? 2.2 : 0.4)}"
            fill="none" stroke="#59372A" stroke-width="2.9" stroke-linecap="round" />
      <path d="M ${x + dir * 10.2} ${y - 1.5} Q ${x + dir * 13.0} ${y - 3.2} ${x + dir * 13.8} ${y - 4.4}"
            fill="none" stroke="#59372A" stroke-width="2.0" stroke-linecap="round" />
    </g>
  `;
}

/** Complete Sumi-grade sculpted blind-box face */
export function sculptedFace(opts: SculptedFaceOptions): string {
  const cx = opts.cx ?? 0;
  const cy = opts.cy ?? 0;
  const rx = opts.rx ?? 45;
  const ry = opts.ry ?? 37;
  const turnX = opts.turnX ?? 0;
  const p = opts.p;

  const faceClip = toyId(p, "fclip");
  const irisId = toyId(p, "iris");
  const irisDeep = opts.irisDeep ?? "#1B56BA";
  const irisMid = opts.irisMid ?? "#4CA9F7";
  const irisGlow = opts.irisGlow ?? "#CCF4FF";
  const sparkle = opts.sparkle ?? "star4";

  const facePath = `
    M ${cx - rx} ${cy - ry * 0.12}
    C ${cx - rx} ${cy - ry * 1.04}, ${cx + rx} ${cy - ry * 1.04}, ${cx + rx} ${cy - ry * 0.12}
    C ${cx + rx + 3.5} ${cy + ry * 0.66}, ${cx + rx * 0.54} ${cy + ry * 1.06}, ${cx + turnX * 0.25} ${cy + ry * 1.02}
    C ${cx - rx * 0.54} ${cy + ry * 1.06}, ${cx - rx - 3.5} ${cy + ry * 0.66}, ${cx - rx} ${cy - ry * 0.12} Z
  `;

  // Eyes placed low & slightly wider so sculpted bangs kiss their upper lash!
  const eyeY = cy + ry * 0.24;
  const eyeSep = rx * 0.45;
  const lx = cx - eyeSep + turnX;
  const rxPos = cx + eyeSep + turnX;

  let eyesMarkup = "";
  if (opts.mood === "serene-closed") {
    eyesMarkup = `${renderClosedLash(lx, eyeY + 2.0, "left")}${renderClosedLash(rxPos, eyeY + 2.0, "right")}`;
  } else if (opts.mood === "wink-right") {
    eyesMarkup = `${renderSumiAlmondEye(p, "l", lx, eyeY, "left", irisId, 0.5, sparkle)}${renderClosedLash(rxPos, eyeY + 2.0, "right")}`;
  } else if (opts.mood === "wink-left") {
    eyesMarkup = `${renderClosedLash(lx, eyeY + 2.0, "left")}${renderSumiAlmondEye(p, "r", rxPos, eyeY, "right", irisId, -0.5, sparkle)}`;
  } else if (opts.mood === "side-left") {
    eyesMarkup = `${renderSumiAlmondEye(p, "l", lx, eyeY, "left", irisId, -3.4, sparkle)}${renderSumiAlmondEye(p, "r", rxPos, eyeY, "right", irisId, -3.4, sparkle)}`;
  } else if (opts.mood === "side-right") {
    eyesMarkup = `${renderSumiAlmondEye(p, "l", lx, eyeY, "left", irisId, 3.4, sparkle)}${renderSumiAlmondEye(p, "r", rxPos, eyeY, "right", irisId, 3.4, sparkle)}`;
  } else {
    eyesMarkup = `${renderSumiAlmondEye(p, "l", lx, eyeY, "left", irisId, 0.4, sparkle)}${renderSumiAlmondEye(p, "r", rxPos, eyeY, "right", irisId, -0.4, sparkle)}`;
  }

  const mx = cx + turnX * 1.05;
  const my = cy + ry * 0.74;
  let mouthMarkup = `<ellipse cx="${mx}" cy="${my}" rx="2.4" ry="1.5" fill="#C47464" opacity="0.88" />`;
  if (opts.mouth === "serene-smile") {
    mouthMarkup = `<path d="M ${mx - 4.0} ${my - 0.5} Q ${mx} ${my + 2.8} ${mx + 4.0} ${my - 0.5}" fill="none" stroke="#B06556" stroke-width="1.7" stroke-linecap="round" />`;
  } else if (opts.mouth === "soft-pout") {
    mouthMarkup = `<ellipse cx="${mx}" cy="${my}" rx="2.3" ry="1.9" fill="#C27060" opacity="0.86" /><ellipse cx="${mx}" cy="${my - 0.5}" rx="1.0" ry="0.6" fill="#FFE6DC" opacity="0.58" />`;
  } else if (opts.mouth === "wonder") {
    mouthMarkup = `<ellipse cx="${mx}" cy="${my + 0.2}" rx="3.0" ry="2.5" fill="#C47060" opacity="0.84" />`;
  }

  return `
    <defs>
      <clipPath id="${faceClip}"><path d="${facePath}" /></clipPath>
      <linearGradient id="${irisId}" x1="30%" y1="0%" x2="70%" y2="100%">
        <stop offset="0%" stop-color="${irisDeep}" />
        <stop offset="50%" stop-color="${irisMid}" />
        <stop offset="100%" stop-color="${irisGlow}" />
      </linearGradient>
    </defs>
    <g>
      <path d="${facePath}" fill="url(#${p}-skin)" />
      <g clip-path="url(#${faceClip})">
        <!-- Rich warm-terracotta lower jaw & chin subsurface shadow -->
        <path d="M ${cx - rx - 4} ${cy + ry * 0.52} Q ${cx + turnX * 0.4} ${cy + ry * 1.18} ${cx + rx + 4} ${cy + ry * 0.50} L ${cx + rx + 4} ${cy + ry * 1.3} L ${cx - rx - 4} ${cy + ry * 1.3} Z"
              fill="#D17E64" opacity="0.40" filter="url(#${p}-blur-md)" />
        <!-- Right-side studio core shadow -->
        <ellipse cx="${cx + rx * 0.88}" cy="${cy + ry * 0.14}" rx="${rx * 0.38}" ry="${ry * 0.96}" fill="#CE8068" opacity="0.26" filter="url(#${p}-blur-md)" />
        <!-- Airbrushed coral-peach cheek blush -->
        <ellipse cx="${lx - 5}" cy="${eyeY + 12.5}" rx="15" ry="9" fill="url(#${p}-blush)" />
        <ellipse cx="${rxPos + 5}" cy="${eyeY + 12.5}" rx="15" ry="9" fill="url(#${p}-blush)" />
        <!-- Soft porcelain cheek mound specular -->
        <ellipse cx="${lx + 2}" cy="${eyeY + 9}" rx="7" ry="3.8" fill="#FFFFFF" opacity="0.34" filter="url(#${p}-blur-sm)" />
        <!-- Deep bangs cast shadow across forehead & upper eyes -->
        ${opts.bangsShadow !== false ? `
        <path d="M ${cx - rx - 4} ${cy - ry * 0.16}
                 Q ${cx - rx * 0.32} ${cy + ry * 0.28} ${cx + turnX * 0.3} ${cy + ry * 0.16}
                 Q ${cx + rx * 0.42} ${cy + ry * 0.30} ${cx + rx + 4} ${cy - ry * 0.14}
                 L ${cx + rx + 4} ${cy - ry * 1.1} L ${cx - rx - 4} ${cy - ry * 1.1} Z"
              fill="#AA6452" opacity="0.32" filter="url(#${p}-blur-sm)" />` : ""}
      </g>
      ${eyesMarkup}
      <ellipse cx="${mx}" cy="${eyeY + 9.4}" rx="3.0" ry="1.7" fill="#FFF5EE" opacity="0.48" />
      <ellipse cx="${mx}" cy="${eyeY + 10.8}" rx="2.2" ry="1.1" fill="#D98E76" opacity="0.40" />
      ${mouthMarkup}
    </g>
  `;
}

/**
 * V3.2 SOLID Marshmallow 3D Sculpted Cream-Curl Bangs!
 * Zero hollow loops — 4–5 plump solid overlapping cloud-curl pillows that
 * graze right across the upper lash line just like Sumi originals!
 */
export function sculptedCreamBangs(
  p: string,
  cx = 0,
  cy = 0,
  scale = 1,
  hairGradId?: string,
  variant: "classic" | "fluffy" | "parted" = "classic",
): string {
  const fill = `url(#${hairGradId ?? `${p}-cream-hair`})`;
  if (variant === "fluffy") {
    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        <!-- Left cheek-hugging curl pillow -->
        <path d="M -46 14 C -54 0, -46 -22, -26 -24 C -12 -25, -10 -4, -22 4 C -30 10, -34 18, -44 18 C -49 18, -49 16, -46 14 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Right cheek-hugging curl pillow -->
        <path d="M 46 14 C 54 0, 46 -22, 26 -24 C 12 -25, 10 -4, 22 4 C 30 10, 34 18, 44 18 C 49 18, 49 16, 46 14 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Center-left plump cloud pillow -->
        <path d="M -34 4 C -38 -14, -20 -32, 0 -28 C 12 -26, 12 -4, -2 4 C -16 12, -30 12, -34 4 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Center-right hero plump C-curl pillow (100% solid marshmallow volume!) -->
        <path d="M -8 -6 C -10 -26, 16 -34, 30 -20 C 40 -10, 34 10, 14 12 C -2 14, -14 4, -8 -6 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Subtle sculpted curl dimple crease (gives authentic 3D spiral clay feel) -->
        <path d="M 6 -10 C 12 -14, 20 -10, 18 -2 C 16 4, 8 4, 4 0" fill="none" stroke="#C5B9AB" stroke-width="2.4" stroke-linecap="round" opacity="0.58" />
        <path d="M -20 -12 C -14 -16, -8 -12, -10 -4" fill="none" stroke="#C5B9AB" stroke-width="2.0" stroke-linecap="round" opacity="0.48" />
        <!-- Soft studio specular cushions -->
        <path d="M 2 -22 Q 16 -26 26 -16" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.72" />
        <path d="M -26 -16 Q -14 -24 -4 -20" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.62" />
      </g>
    `;
  }

  if (variant === "parted") {
    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        <path d="M -48 16 C -54 -6, -38 -32, -8 -32 C 6 -32, 6 -8, -8 2 C -22 12, -34 10, -40 18 C -44 22, -50 20, -48 16 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M 48 14 C 54 -8, 38 -32, 8 -32 C -6 -32, -6 -8, 8 2 C 22 12, 34 10, 40 18 C 44 22, 50 20, 48 14 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M -12 -10 C -8 -28, 16 -30, 22 -14 C 26 -2, 12 10, -2 8 C -14 6, -16 -2, -12 -10 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M 2 -8 C 8 -12, 14 -6, 10 0" fill="none" stroke="#C5B9AB" stroke-width="2.2" stroke-linecap="round" opacity="0.52" />
        <path d="M -32 -16 Q -18 -26 -4 -22" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round" opacity="0.68" />
        <path d="M 10 -20 Q 24 -24 36 -12" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.58" />
      </g>
    `;
  }

  // "classic" — iconic Sumi solid plump sweeping left wave + big center-right comma pillow grazing the lashes!
  return `
    <g transform="translate(${cx}, ${cy}) scale(${scale})">
      <!-- Left outer cheek-framing flick -->
      <path d="M -48 16 C -54 -2, -44 -26, -24 -28 C -10 -29, -10 -6, -24 4 C -34 12, -36 20, -46 20 C -51 20, -51 18, -48 16 Z"
            fill="${fill}" filter="url(#${p}-ao-sm)" />
      <!-- Right outer cheek-framing flick -->
      <path d="M 48 14 C 54 -4, 44 -26, 24 -28 C 10 -29, 10 -6, 24 4 C 34 12, 36 18, 46 18 C 51 18, 51 16, 48 14 Z"
            fill="${fill}" filter="url(#${p}-ao-sm)" />
      <!-- Plump mid-left wave pillow -->
      <path d="M -36 8 C -40 -14, -22 -32, -2 -28 C 12 -25, 10 -2, -6 6 C -20 14, -32 16, -36 8 Z"
            fill="${fill}" filter="url(#${p}-ao-sm)" />
      <!-- Hero center-right solid sculpted marshmallow C-curl grazing top lash! -->
      <path d="M -6 -6 C -8 -28, 18 -36, 32 -20 C 42 -8, 36 12, 16 14 C -2 16, -14 6, -6 -6 Z"
            fill="${fill}" filter="url(#${p}-ao-sm)" />
      <!-- Sculpted clay spiral crease shadow inside hero curl -->
      <path d="M 4 -8 C 10 -15, 22 -12, 20 -2 C 18 5, 8 6, 4 2" fill="none" stroke="#C0B4A6" stroke-width="2.6" stroke-linecap="round" opacity="0.60" />
      <!-- Soft studio specular highlights -->
      <path d="M 2 -24 Q 16 -28 28 -16" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity="0.72" />
      <path d="M -26 -16 Q -14 -24 -2 -20" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.62" />
    </g>
  `;
}

/** Complete Sumi-inspired blind-box figurine SVG document wrapper */
export function toySvgDoc(inner: string, label: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 270" role="img" aria-label="${label}">${inner}</svg>`;
}
