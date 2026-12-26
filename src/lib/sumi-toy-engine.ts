/* ============================================================================
   Original Blind-Box Humanoid Art-Toy SVG Engine (v4.0 — Original Studio Cast)
   Zero external raster assets · Zero WebGL · 100% procedural SVG + CSS

   Core Studio Collectible Vinyl DNA (V3 Sculpted Craft + V4 Original Diversity):
   1. Seamless warm-ivory studio cyclorama + glossy tabletop with soft mirror
      reflection & upper-left directional key-light shadow
   2. True 1:1.8 monumental sculptural proportion (figurine fills 76–84% height),
      plump tapered vinyl limbs, ZERO stick-figure geometry, ZERO black outlines
   3. 7 distinct studio eye + lash architectures (almond-wing, round-doe,
      sleepy-droop, happy-crescent, playful-wink, calm-straight, serene-closed)
      paired with gemstone iris palettes & 6 catchlight motifs
   4. 7 curated 4-stop studio matte PVC hair materials + 6 solid overlapping
      3D sculpted bang silhouettes (zero flat cutouts, zero hollow loops)
   5. Rich 4-stop studio matte PVC shading + translucent resin specular arcs,
      colored tabletop caustics, and optional feTurbulence flocked micro-grain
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

      <!-- 1. Oatmeal Cream matte vinyl hair -->
      <radialGradient id="${p}-cream-hair" cx="30%" cy="22%" r="78%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="44%" stop-color="#F6F1EA" />
        <stop offset="84%" stop-color="#D2C8BC" />
        <stop offset="100%" stop-color="#E4DCD2" />
      </radialGradient>
      <radialGradient id="${p}-cream-hair-back" cx="34%" cy="24%" r="78%">
        <stop offset="0%" stop-color="#F1EBE2" />
        <stop offset="54%" stop-color="#D3C8BB" />
        <stop offset="100%" stop-color="#BDB1A2" />
      </radialGradient>

      <!-- 2. Warm Caramel Brown matte vinyl hair -->
      <radialGradient id="${p}-hair-caramel" cx="30%" cy="22%" r="78%">
        <stop offset="0%" stop-color="#F2D1AE" />
        <stop offset="44%" stop-color="#C88D5B" />
        <stop offset="84%" stop-color="#804E2C" />
        <stop offset="100%" stop-color="#AA7248" />
      </radialGradient>
      <radialGradient id="${p}-hair-caramel-back" cx="34%" cy="24%" r="78%">
        <stop offset="0%" stop-color="#C99162" />
        <stop offset="54%" stop-color="#8E5935" />
        <stop offset="100%" stop-color="#6B3E21" />
      </radialGradient>

      <!-- 3. Roasted Milk Tea matte vinyl hair -->
      <radialGradient id="${p}-hair-milktea" cx="30%" cy="22%" r="78%">
        <stop offset="0%" stop-color="#FBF2E6" />
        <stop offset="44%" stop-color="#DEC4A7" />
        <stop offset="84%" stop-color="#A8896B" />
        <stop offset="100%" stop-color="#C8AA8C" />
      </radialGradient>
      <radialGradient id="${p}-hair-milktea-back" cx="34%" cy="24%" r="78%">
        <stop offset="0%" stop-color="#DCC2A6" />
        <stop offset="54%" stop-color="#AC8D6F" />
        <stop offset="100%" stop-color="#8D6E52" />
      </radialGradient>

      <!-- 4. Smoky Mist Blue matte vinyl hair -->
      <radialGradient id="${p}-hair-mistblue" cx="30%" cy="22%" r="78%">
        <stop offset="0%" stop-color="#F2F7FB" />
        <stop offset="44%" stop-color="#C0D1DE" />
        <stop offset="84%" stop-color="#7E97AC" />
        <stop offset="100%" stop-color="#A2B8CA" />
      </radialGradient>
      <radialGradient id="${p}-hair-mistblue-back" cx="34%" cy="24%" r="78%">
        <stop offset="0%" stop-color="#C1D2DF" />
        <stop offset="54%" stop-color="#89A1B5" />
        <stop offset="100%" stop-color="#6A8296" />
      </radialGradient>

      <!-- 5. Blush Sakura Cream matte vinyl hair -->
      <radialGradient id="${p}-hair-sakura" cx="30%" cy="22%" r="78%">
        <stop offset="0%" stop-color="#FFF8FA" />
        <stop offset="44%" stop-color="#F6D8E0" />
        <stop offset="84%" stop-color="#CB9BA9" />
        <stop offset="100%" stop-color="#E2BAC5" />
      </radialGradient>
      <radialGradient id="${p}-hair-sakura-back" cx="34%" cy="24%" r="78%">
        <stop offset="0%" stop-color="#F0CED8" />
        <stop offset="54%" stop-color="#CB9CA9" />
        <stop offset="100%" stop-color="#AE7D8B" />
      </radialGradient>

      <!-- 6. Butter Blonde matte vinyl hair -->
      <radialGradient id="${p}-hair-butter" cx="30%" cy="22%" r="78%">
        <stop offset="0%" stop-color="#FFFDF0" />
        <stop offset="44%" stop-color="#F4DEA0" />
        <stop offset="84%" stop-color="#C8A556" />
        <stop offset="100%" stop-color="#E2C378" />
      </radialGradient>
      <radialGradient id="${p}-hair-butter-back" cx="34%" cy="24%" r="78%">
        <stop offset="0%" stop-color="#EED693" />
        <stop offset="54%" stop-color="#C9A658" />
        <stop offset="100%" stop-color="#AA873D" />
      </radialGradient>

      <!-- 7. Soft Cocoa Espresso matte vinyl hair -->
      <radialGradient id="${p}-hair-espresso" cx="30%" cy="22%" r="78%">
        <stop offset="0%" stop-color="#D9BBA5" />
        <stop offset="44%" stop-color="#91664C" />
        <stop offset="84%" stop-color="#523424" />
        <stop offset="100%" stop-color="#764F3A" />
      </radialGradient>
      <radialGradient id="${p}-hair-espresso-back" cx="34%" cy="24%" r="78%">
        <stop offset="0%" stop-color="#946950" />
        <stop offset="54%" stop-color="#613F2D" />
        <stop offset="100%" stop-color="#45291C" />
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
  | "happy-crescent"
  | "wink-right"
  | "wink-left"
  | "side-left"
  | "side-right"
  | "sparkle";

export type FigurineEyeStyle =
  | "almond-wing"
  | "round-doe"
  | "sleepy-droop"
  | "happy-crescent"
  | "playful-wink"
  | "calm-straight"
  | "serene-closed";

export type IrisSparkleKind =
  | "star4"
  | "cross"
  | "heart"
  | "twin"
  | "diamond"
  | "pearl-duo";

export interface SculptedFaceOptions {
  p: string;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  mood: FigurineEyeMood;
  eyeStyle?: FigurineEyeStyle;
  closedVariant?: "soft-arc" | "feathered-3";
  lashColor?: string;
  irisDeep?: string;
  irisMid?: string;
  irisGlow?: string;
  sparkle?: IrisSparkleKind;
  mouth?: "tiny-dot" | "serene-smile" | "soft-pout" | "wonder";
  turnX?: number;
  bangsShadow?: boolean;
}

function renderCatchlight(ix: number, iy: number, sparkle: IrisSparkleKind): string {
  if (sparkle === "star4") {
    return `
      <path d="M ${ix + 0.4} ${iy - 5.2} Q ${ix + 0.4} ${iy - 0.3} ${ix + 5.0} ${iy - 0.3} Q ${ix + 0.4} ${iy - 0.3} ${ix + 0.4} ${iy + 4.6} Q ${ix + 0.4} ${iy - 0.3} ${ix - 4.2} ${iy - 0.3} Q ${ix + 0.4} ${iy - 0.3} ${ix + 0.4} ${iy - 5.2} Z"
            fill="#FFFFFF" opacity="0.97" />
      <circle cx="${ix - 3.6}" cy="${iy - 3.9}" r="1.5" fill="#FFFFFF" opacity="0.88" />
    `;
  }
  if (sparkle === "cross") {
    return `
      <path d="M ${ix + 0.4} ${iy - 4.2} L ${ix + 0.4} ${iy + 3.4} M ${ix - 3.4} ${iy - 0.4} L ${ix + 4.0} ${iy - 0.4}"
            stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.96" />
      <circle cx="${ix - 3.2}" cy="${iy - 3.8}" r="1.6" fill="#FFFFFF" opacity="0.92" />
    `;
  }
  if (sparkle === "heart") {
    return `
      <path d="M ${ix} ${iy + 3.6} C ${ix - 5.0} ${iy - 0.2}, ${ix - 4.6} ${iy - 4.6}, ${ix} ${iy - 1.8} C ${ix + 4.6} ${iy - 4.6}, ${ix + 5.0} ${iy - 0.2}, ${ix} ${iy + 3.6} Z"
            fill="#FFFFFF" opacity="0.95" />
    `;
  }
  if (sparkle === "diamond") {
    return `
      <path d="M ${ix - 1.4} ${iy - 3.6} L ${ix + 1.4} ${iy - 0.2} L ${ix - 1.4} ${iy + 3.2} L ${ix - 4.2} ${iy - 0.2} Z"
            fill="#FFFFFF" opacity="0.96" />
      <circle cx="${ix + 3.2}" cy="${iy + 3.4}" r="1.5" fill="#FFFFFF" opacity="0.86" />
    `;
  }
  if (sparkle === "pearl-duo") {
    return `
      <circle cx="${ix - 2.6}" cy="${iy - 2.8}" r="3.1" fill="#FFFFFF" opacity="0.97" />
      <circle cx="${ix + 3.0}" cy="${iy + 2.4}" r="1.7" fill="#FFFFFF" opacity="0.88" />
      <circle cx="${ix + 2.6}" cy="${iy - 3.6}" r="1.0" fill="#FFFFFF" opacity="0.80" />
    `;
  }
  return `
    <circle cx="${ix - 2.8}" cy="${iy - 3.0}" r="2.9" fill="#FFFFFF" opacity="0.96" />
    <circle cx="${ix + 2.8}" cy="${iy + 2.6}" r="1.4" fill="#FFFFFF" opacity="0.80" />
  `;
}

/** 1. Almond-Wing: Classic swept cat-eye with single tapering winged lash */
function renderAlmondWingEye(
  p: string,
  tag: string,
  x: number,
  y: number,
  side: "left" | "right",
  irisId: string,
  gazeX: number,
  sparkle: IrisSparkleKind,
  lashColor: string,
): string {
  const clipId = `${p}-eyeclip-${tag}`;
  const dir = side === "left" ? -1 : 1;
  const eyePath = side === "left"
    ? `M ${x - 12.4} ${y - 1.6}
       C ${x - 7.8} ${y - 11.2}, ${x + 7.4} ${y - 10.0}, ${x + 11.4} ${y + 0.8}
       C ${x + 7.2} ${y + 10.2}, ${x - 7.6} ${y + 9.6}, ${x - 12.4} ${y - 1.6} Z`
    : `M ${x - 11.4} ${y + 0.8}
       C ${x - 7.4} ${y - 10.0}, ${x + 7.8} ${y - 11.2}, ${x + 12.4} ${y - 1.6}
       C ${x + 7.6} ${y + 9.6}, ${x - 7.2} ${y + 10.2}, ${x - 11.4} ${y + 0.8} Z`;

  const ix = x + gazeX;
  const iy = y + 0.4;
  const lashPath = side === "left"
    ? `M ${x - 14.6} ${y - 3.6}
       C ${x - 9.4} ${y - 12.0}, ${x + 5.4} ${y - 11.4}, ${x + 11.6} ${y - 0.2}
       C ${x + 6.2} ${y - 8.0}, ${x - 7.2} ${y - 8.8}, ${x - 12.0} ${y - 1.0} Z`
    : `M ${x - 11.6} ${y - 0.2}
       C ${x - 5.4} ${y - 11.4}, ${x + 9.4} ${y - 12.0}, ${x + 14.6} ${y - 3.6}
       C ${x + 12.0} ${y - 1.0}, ${x + 7.2} ${y - 8.8}, ${x - 6.2} ${y - 8.0} Z`;

  return `
    <defs><clipPath id="${clipId}"><path d="${eyePath}" /></clipPath></defs>
    <g>
      <ellipse cx="${x}" cy="${y + 5.4}" rx="11.2" ry="5.0" fill="#E0947D" opacity="0.26" />
      <path d="${eyePath}" fill="#FFFDF9" />
      <g clip-path="url(#${clipId})">
        <ellipse cx="${ix}" cy="${iy}" rx="8.6" ry="9.0" fill="url(#${irisId})" />
        <ellipse cx="${ix}" cy="${iy - 3.0}" rx="7.0" ry="4.4" fill="#182038" opacity="0.28" />
        <ellipse cx="${ix}" cy="${iy + 5.0}" rx="5.4" ry="2.5" fill="#FFFFFF" opacity="0.52" />
        ${renderCatchlight(ix, iy, sparkle)}
        <ellipse cx="${x + dir * 0.6}" cy="${y - 8.6}" rx="14.2" ry="5.4" fill="#7D5D5C" opacity="0.34" />
      </g>
      <path d="M ${x - 8.4} ${y + 6.8} Q ${x} ${y + 9.4} ${x + 8.4} ${y + 6.8}" fill="none" stroke="#B58373" stroke-width="1.0" stroke-linecap="round" opacity="0.52" />
      <path d="${lashPath}" fill="${lashColor}" />
    </g>
  `;
}

/** 2. Round-Doe: Wide innocent doe-eye with 3 delicate fanned micro-lashes */
function renderRoundDoeEye(
  p: string,
  tag: string,
  x: number,
  y: number,
  side: "left" | "right",
  irisId: string,
  gazeX: number,
  sparkle: IrisSparkleKind,
  lashColor: string,
): string {
  const clipId = `${p}-eyeclip-${tag}`;
  const dir = side === "left" ? -1 : 1;
  const eyePath = `
    M ${x - 11.2} ${y - 0.4}
    C ${x - 9.8} ${y - 12.0}, ${x + 9.8} ${y - 12.0}, ${x + 11.2} ${y - 0.4}
    C ${x + 10.0} ${y + 10.8}, ${x - 10.0} ${y + 10.8}, ${x - 11.2} ${y - 0.4} Z
  `;
  const ix = x + gazeX;
  const iy = y + 0.5;

  return `
    <defs><clipPath id="${clipId}"><path d="${eyePath}" /></clipPath></defs>
    <g>
      <ellipse cx="${x}" cy="${y + 6.2}" rx="10.8" ry="4.8" fill="#E0947D" opacity="0.25" />
      <path d="${eyePath}" fill="#FFFDF9" />
      <g clip-path="url(#${clipId})">
        <ellipse cx="${ix}" cy="${iy}" rx="8.8" ry="9.5" fill="url(#${irisId})" />
        <ellipse cx="${ix}" cy="${iy - 3.2}" rx="7.2" ry="4.6" fill="#182038" opacity="0.25" />
        <ellipse cx="${ix}" cy="${iy + 5.4}" rx="5.6" ry="2.6" fill="#FFFFFF" opacity="0.54" />
        ${renderCatchlight(ix, iy, sparkle)}
        <ellipse cx="${x}" cy="${y - 9.4}" rx="13.5" ry="5.2" fill="#7D5D5C" opacity="0.30" />
      </g>
      <!-- Soft arched upper lash line -->
      <path d="M ${x - 11.2} ${y - 1.2} C ${x - 8.2} ${y - 11.4}, ${x + 8.2} ${y - 11.4}, ${x + 11.2} ${y - 1.2}"
            fill="none" stroke="${lashColor}" stroke-width="2.5" stroke-linecap="round" />
      <!-- 3 delicate fanned micro-lashes on the outer upper curve -->
      <path d="M ${x + dir * 6.8} ${y - 8.6} Q ${x + dir * 8.6} ${y - 11.4} ${x + dir * 10.2} ${y - 12.2}"
            fill="none" stroke="${lashColor}" stroke-width="1.65" stroke-linecap="round" />
      <path d="M ${x + dir * 9.4} ${y - 6.0} Q ${x + dir * 11.8} ${y - 8.2} ${x + dir * 13.4} ${y - 8.6}"
            fill="none" stroke="${lashColor}" stroke-width="1.6" stroke-linecap="round" />
      <path d="M ${x + dir * 10.8} ${y - 2.6} Q ${x + dir * 13.0} ${y - 3.8} ${x + dir * 14.2} ${y - 3.6}"
            fill="none" stroke="${lashColor}" stroke-width="1.45" stroke-linecap="round" />
      <path d="M ${x - 7.6} ${y + 7.6} Q ${x} ${y + 10.0} ${x + 7.6} ${y + 7.6}" fill="none" stroke="#B58373" stroke-width="0.95" stroke-linecap="round" opacity="0.48" />
    </g>
  `;
}

/** 3. Sleepy-Droop: Plush half-lidded dreamy gaze (top 36% covered by heavy soft lid) */
function renderSleepyDroopEye(
  p: string,
  tag: string,
  x: number,
  y: number,
  side: "left" | "right",
  irisId: string,
  gazeX: number,
  sparkle: IrisSparkleKind,
  lashColor: string,
): string {
  const clipId = `${p}-eyeclip-${tag}`;
  const dir = side === "left" ? -1 : 1;
  // Slightly lower, relaxed oval
  const eyePath = `
    M ${x - 11.6} ${y + 0.6}
    C ${x - 9.4} ${y - 8.6}, ${x + 9.4} ${y - 8.6}, ${x + 11.6} ${y + 0.6}
    C ${x + 9.4} ${y + 9.4}, ${x - 9.4} ${y + 9.4}, ${x - 11.6} ${y + 0.6} Z
  `;
  const ix = x + gazeX;
  const iy = y + 1.4;
  // Gently drooping upper lid curve (slopes slightly down at outer edge)
  const lidYIn = y - 4.9;
  const lidYOut = y - 2.4;
  const xIn = x - dir * 12.2;
  const xOut = x + dir * 12.6;

  return `
    <defs><clipPath id="${clipId}"><path d="${eyePath}" /></clipPath></defs>
    <g>
      <ellipse cx="${x}" cy="${y + 5.6}" rx="11.0" ry="4.6" fill="#E0947D" opacity="0.26" />
      <path d="${eyePath}" fill="#FFFDF9" />
      <g clip-path="url(#${clipId})">
        <ellipse cx="${ix}" cy="${iy}" rx="8.4" ry="8.4" fill="url(#${irisId})" />
        <ellipse cx="${ix}" cy="${iy - 2.2}" rx="6.8" ry="4.0" fill="#182038" opacity="0.26" />
        <ellipse cx="${ix}" cy="${iy + 4.8}" rx="5.2" ry="2.4" fill="#FFFFFF" opacity="0.54" />
        ${renderCatchlight(ix, iy + 0.8, sparkle)}
        <!-- Soft cast shadow right beneath the heavy drooping eyelid -->
        <path d="M ${xIn} ${lidYIn + 2.4} Q ${x} ${y - 4.4} ${xOut} ${lidYOut + 2.4} L ${xOut} ${y - 12} L ${xIn} ${y - 12} Z"
              fill="#7A5A54" opacity="0.32" />
        <!-- Heavy vinyl upper eyelid covering top ~33% of eye -->
        <path d="M ${xIn} ${lidYIn} Q ${x} ${y - 6.6} ${xOut} ${lidYOut} L ${xOut} ${y - 13} L ${xIn} ${y - 13} Z"
              fill="url(#${p}-skin)" />
      </g>
      <!-- Soft drooping upper lash + 2 delicate outer downward wisps -->
      <path d="M ${xIn + dir * 0.6} ${lidYIn} Q ${x} ${y - 6.6} ${xOut} ${lidYOut}"
            fill="none" stroke="${lashColor}" stroke-width="2.6" stroke-linecap="round" />
      <path d="M ${xOut - dir * 1.4} ${lidYOut - 0.2} Q ${xOut + dir * 1.4} ${lidYOut + 0.8} ${xOut + dir * 2.6} ${lidYOut + 2.0}"
            fill="none" stroke="${lashColor}" stroke-width="1.65" stroke-linecap="round" />
      <path d="M ${xOut - dir * 3.8} ${lidYOut - 1.2} Q ${xOut - dir * 1.0} ${lidYOut - 0.6} ${xOut + dir * 1.0} ${lidYOut + 0.4}"
            fill="none" stroke="${lashColor}" stroke-width="1.45" stroke-linecap="round" />
      <!-- Subtle upper lid fold -->
      <path d="M ${x - 7.5} ${y - 7.2} Q ${x} ${y - 8.8} ${x + 7.5} ${y - 6.8}" fill="none" stroke="#C68470" stroke-width="1.0" stroke-linecap="round" opacity="0.52" />
    </g>
  `;
}

/** 4. Calm-Straight: Cool designer-toy flat-topped half-moon eye + sleek single lash */
function renderCalmStraightEye(
  p: string,
  tag: string,
  x: number,
  y: number,
  side: "left" | "right",
  irisId: string,
  gazeX: number,
  sparkle: IrisSparkleKind,
  lashColor: string,
): string {
  const clipId = `${p}-eyeclip-${tag}`;
  const dir = side === "left" ? -1 : 1;
  const eyePath = `
    M ${x - 11.8} ${y - 6.2}
    Q ${x} ${y - 7.0} ${x + 11.8} ${y - 6.2}
    C ${x + 11.4} ${y + 9.4}, ${x - 11.4} ${y + 9.4}, ${x - 11.8} ${y - 6.2} Z
  `;
  const ix = x + gazeX;
  const iy = y + 0.6;

  return `
    <defs><clipPath id="${clipId}"><path d="${eyePath}" /></clipPath></defs>
    <g>
      <ellipse cx="${x}" cy="${y + 5.8}" rx="10.8" ry="4.4" fill="#E0947D" opacity="0.24" />
      <path d="${eyePath}" fill="#FFFDF9" />
      <g clip-path="url(#${clipId})">
        <ellipse cx="${ix}" cy="${iy}" rx="8.6" ry="8.8" fill="url(#${irisId})" />
        <ellipse cx="${ix}" cy="${iy - 2.8}" rx="7.0" ry="4.0" fill="#182038" opacity="0.28" />
        <ellipse cx="${ix}" cy="${iy + 4.8}" rx="5.2" ry="2.3" fill="#FFFFFF" opacity="0.52" />
        ${renderCatchlight(ix, iy, sparkle)}
        <rect x="${x - 14}" y="${y - 7.4}" width="28" height="4.2" fill="#6F5658" opacity="0.30" />
      </g>
      <!-- Sleek flat designer-toy upper liner with clean outer taper -->
      <path d="M ${x - dir * 11.6} ${y - 6.0} Q ${x} ${y - 6.8} ${x + dir * 13.6} ${y - 6.4}"
            fill="none" stroke="${lashColor}" stroke-width="3.0" stroke-linecap="round" />
      <path d="M ${x - 7.8} ${y + 6.4} Q ${x} ${y + 8.4} ${x + 7.8} ${y + 6.4}" fill="none" stroke="#B58373" stroke-width="0.95" stroke-linecap="round" opacity="0.48" />
    </g>
  `;
}

/** 5. Happy-Crescent: Joyful upturned smiling squint (curving UP, not down!) */
function renderHappyCrescentEye(
  x: number,
  y: number,
  side: "left" | "right",
  lashColor: string,
): string {
  const dir = side === "left" ? -1 : 1;
  return `
    <g>
      <!-- Soft warm lower cheek push-up cushion -->
      <ellipse cx="${x}" cy="${y + 4.6}" rx="10.8" ry="4.5" fill="#E3947C" opacity="0.28" />
      <!-- Joyful upturned crescent arch -->
      <path d="M ${x - 10.2} ${y + 2.8} Q ${x} ${y - 6.8} ${x + 10.2} ${y + 2.8}"
            fill="none" stroke="${lashColor}" stroke-width="2.9" stroke-linecap="round" />
      <!-- Tiny cheerful outer flick -->
      <path d="M ${x + dir * 9.4} ${y + 2.2} Q ${x + dir * 12.0} ${y + 0.6} ${x + dir * 13.2} ${y - 1.0}"
            fill="none" stroke="${lashColor}" stroke-width="1.8" stroke-linecap="round" />
    </g>
  `;
}

/** 6. Playful-Wink: Lively curved chevron wink (< or >) */
function renderPlayfulWinkEye(
  x: number,
  y: number,
  side: "left" | "right",
  lashColor: string,
): string {
  // Right wink points inward left (<); left wink points inward right (>)
  const path = side === "right"
    ? `M ${x + 9.2} ${y - 4.4} Q ${x - 7.8} ${y + 0.2} ${x + 8.6} ${y + 4.6}`
    : `M ${x - 9.2} ${y - 4.4} Q ${x + 7.8} ${y + 0.2} ${x - 8.6} ${y + 4.6}`;
  return `
    <g>
      <ellipse cx="${x}" cy="${y + 2.6}" rx="10.5" ry="4.6" fill="#E3947C" opacity="0.26" />
      <path d="${path}" fill="none" stroke="${lashColor}" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  `;
}

/** 7. Serene-Closed: Peaceful resting lash in 2 distinct variants (soft-arc vs feathered-3) */
function renderClosedLash(
  x: number,
  y: number,
  side: "left" | "right",
  lashColor: string,
  variant: "soft-arc" | "feathered-3" = "soft-arc",
): string {
  const dir = side === "left" ? -1 : 1;
  if (variant === "feathered-3") {
    return `
      <g>
        <ellipse cx="${x}" cy="${y - 1.2}" rx="11.2" ry="5.2" fill="#E2967E" opacity="0.26" />
        <path d="M ${x - 10.6} ${y - (side === "left" ? 1.8 : 0.4)}
                 Q ${x} ${y + 7.4} ${x + 10.6} ${y - (side === "right" ? 1.8 : 0.4)}"
              fill="none" stroke="${lashColor}" stroke-width="2.6" stroke-linecap="round" />
        <!-- 3 delicate downward-fanned sleeping lashes -->
        <path d="M ${x + dir * 4.4} ${y + 3.8} L ${x + dir * 6.0} ${y + 6.4}" fill="none" stroke="${lashColor}" stroke-width="1.45" stroke-linecap="round" />
        <path d="M ${x + dir * 7.6} ${y + 1.8} L ${x + dir * 10.2} ${y + 3.8}" fill="none" stroke="${lashColor}" stroke-width="1.5" stroke-linecap="round" />
        <path d="M ${x + dir * 10.0} ${y - 0.8} L ${x + dir * 13.0} ${y + 0.4}" fill="none" stroke="${lashColor}" stroke-width="1.55" stroke-linecap="round" />
      </g>
    `;
  }
  return `
    <g>
      <ellipse cx="${x}" cy="${y - 1.5}" rx="11.5" ry="5.5" fill="#E2967E" opacity="0.28" />
      <path d="M ${x - 11.2} ${y - (side === "left" ? 2.2 : 0.4)}
               Q ${x} ${y + 6.8} ${x + 11.2} ${y - (side === "right" ? 2.2 : 0.4)}"
            fill="none" stroke="${lashColor}" stroke-width="2.8" stroke-linecap="round" />
      <path d="M ${x + dir * 10.2} ${y - 1.5} Q ${x + dir * 13.0} ${y - 3.2} ${x + dir * 13.8} ${y - 4.4}"
            fill="none" stroke="${lashColor}" stroke-width="1.9" stroke-linecap="round" />
    </g>
  `;
}

function renderOpenEyeByStyle(
  style: FigurineEyeStyle,
  p: string,
  tag: string,
  x: number,
  y: number,
  side: "left" | "right",
  irisId: string,
  gazeX: number,
  sparkle: IrisSparkleKind,
  lashColor: string,
): string {
  if (style === "round-doe") {
    return renderRoundDoeEye(p, tag, x, y, side, irisId, gazeX, sparkle, lashColor);
  }
  if (style === "sleepy-droop") {
    return renderSleepyDroopEye(p, tag, x, y, side, irisId, gazeX, sparkle, lashColor);
  }
  if (style === "calm-straight") {
    return renderCalmStraightEye(p, tag, x, y, side, irisId, gazeX, sparkle, lashColor);
  }
  return renderAlmondWingEye(p, tag, x, y, side, irisId, gazeX, sparkle, lashColor);
}

/** Complete V4 studio-grade sculpted blind-box face with 7 eye/lash architectures */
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
  const lashColor = opts.lashColor ?? "#533326";
  const closedVariant = opts.closedVariant ?? "soft-arc";
  const eyeStyle: FigurineEyeStyle =
    opts.eyeStyle ??
    (opts.mood === "serene-closed"
      ? "serene-closed"
      : opts.mood === "happy-crescent"
        ? "happy-crescent"
        : "almond-wing");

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
  if (eyeStyle === "happy-crescent" || opts.mood === "happy-crescent") {
    eyesMarkup = `${renderHappyCrescentEye(lx, eyeY + 1.0, "left", lashColor)}${renderHappyCrescentEye(rxPos, eyeY + 1.0, "right", lashColor)}`;
  } else if (eyeStyle === "serene-closed" || opts.mood === "serene-closed") {
    eyesMarkup = `${renderClosedLash(lx, eyeY + 2.0, "left", lashColor, closedVariant)}${renderClosedLash(rxPos, eyeY + 2.0, "right", lashColor, closedVariant)}`;
  } else if (opts.mood === "wink-right") {
    const openStyle: FigurineEyeStyle = eyeStyle === "playful-wink" ? "round-doe" : eyeStyle;
    const closedMarkup = eyeStyle === "playful-wink"
      ? renderPlayfulWinkEye(rxPos, eyeY + 1.0, "right", lashColor)
      : renderClosedLash(rxPos, eyeY + 2.0, "right", lashColor, closedVariant);
    eyesMarkup = `${renderOpenEyeByStyle(openStyle, p, "l", lx, eyeY, "left", irisId, 0.5, sparkle, lashColor)}${closedMarkup}`;
  } else if (opts.mood === "wink-left") {
    const openStyle: FigurineEyeStyle = eyeStyle === "playful-wink" ? "round-doe" : eyeStyle;
    const closedMarkup = eyeStyle === "playful-wink"
      ? renderPlayfulWinkEye(lx, eyeY + 1.0, "left", lashColor)
      : renderClosedLash(lx, eyeY + 2.0, "left", lashColor, closedVariant);
    eyesMarkup = `${closedMarkup}${renderOpenEyeByStyle(openStyle, p, "r", rxPos, eyeY, "right", irisId, -0.5, sparkle, lashColor)}`;
  } else if (opts.mood === "side-left") {
    eyesMarkup = `${renderOpenEyeByStyle(eyeStyle, p, "l", lx, eyeY, "left", irisId, -3.2, sparkle, lashColor)}${renderOpenEyeByStyle(eyeStyle, p, "r", rxPos, eyeY, "right", irisId, -3.2, sparkle, lashColor)}`;
  } else if (opts.mood === "side-right") {
    eyesMarkup = `${renderOpenEyeByStyle(eyeStyle, p, "l", lx, eyeY, "left", irisId, 3.2, sparkle, lashColor)}${renderOpenEyeByStyle(eyeStyle, p, "r", rxPos, eyeY, "right", irisId, 3.2, sparkle, lashColor)}`;
  } else {
    eyesMarkup = `${renderOpenEyeByStyle(eyeStyle, p, "l", lx, eyeY, "left", irisId, 0.4, sparkle, lashColor)}${renderOpenEyeByStyle(eyeStyle, p, "r", rxPos, eyeY, "right", irisId, -0.4, sparkle, lashColor)}`;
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

export type BangsVariant =
  | "classic"
  | "fluffy"
  | "parted"
  | "bob-curve"
  | "side-sweep"
  | "wispy-buns"
  | "spiky-tuft";

function inferHairCreaseColor(hairGradId?: string): string {
  if (!hairGradId) return "#C0B4A6";
  if (hairGradId.includes("caramel")) return "#764625";
  if (hairGradId.includes("espresso")) return "#412518";
  if (hairGradId.includes("milktea")) return "#96775A";
  if (hairGradId.includes("mistblue")) return "#6C849A";
  if (hairGradId.includes("sakura")) return "#B88695";
  if (hairGradId.includes("butter")) return "#B38E40";
  return "#C0B4A6";
}

/**
 * V4 SOLID 3D Sculpted Matte-PVC Hair Bangs (6 distinct silhouettes!)
 * Every variant uses solid overlapping vinyl pillow volumes + ao-sm contact
 * shadows + harmonious clay creases & studio specular highlights.
 */
export function sculptedCreamBangs(
  p: string,
  cx = 0,
  cy = 0,
  scale = 1,
  hairGradId?: string,
  variant: BangsVariant = "classic",
): string {
  const fill = `url(#${hairGradId ?? `${p}-cream-hair`})`;
  const crease = inferHairCreaseColor(hairGradId);

  if (variant === "bob-curve") {
    // 齐刘海柔弧波波头: plush dome-curved blunt bangs split into 3 sculpted segments + cheek-hugging bob locks
    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        <!-- Cheek-hugging bob side locks -->
        <path d="M -50 26 C -56 2, -48 -28, -28 -30 C -18 -30, -18 -6, -28 8 C -36 20, -38 30, -46 30 C -50 30, -51 28, -50 26 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M 50 26 C 56 2, 48 -28, 28 -30 C 18 -30, 18 -6, 28 8 C 36 20, 38 30, 46 30 C 50 30, 51 28, 50 26 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Left & right plump blunt bang blocks -->
        <path d="M -40 8 C -42 -16, -26 -32, -8 -30 C -2 -29, -4 -4, -10 8 C -20 12, -34 12, -40 8 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M 40 8 C 42 -16, 26 -32, 8 -30 C 2 -29, 4 -4, 10 8 C 20 12, 34 12, 40 8 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Center plush rounded blunt bang pillow -->
        <path d="M -16 6 C -18 -18, -8 -34, 0 -34 C 8 -34, 18 -18, 16 6 C 8 12, -8 12, -16 6 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Subtle sculpted strand notches & studio specular band -->
        <path d="M -12 -18 Q -13 -4 -11 6 M 12 -18 Q 13 -4 11 6" fill="none" stroke="${crease}" stroke-width="1.8" stroke-linecap="round" opacity="0.45" />
        <path d="M -28 -18 Q -16 -24 -6 -20 M 8 -20 Q 18 -24 28 -18" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity="0.38" />
      </g>
    `;
  }

  if (variant === "side-sweep") {
    // 偏分俏皮微卷: asymmetric 7:3 diagonal sculpted wave + tucked opposite temple curl
    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        <!-- Left tucked temple curl -->
        <path d="M -48 18 C -55 -2, -44 -28, -22 -30 C -10 -30, -10 -8, -24 4 C -34 12, -38 22, -46 22 C -50 22, -50 20, -48 18 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Right cheek-framing flick -->
        <path d="M 48 18 C 54 -2, 44 -26, 26 -28 C 14 -28, 14 -6, 26 6 C 36 14, 40 22, 46 22 C 50 22, 50 20, 48 18 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Hero 7:3 sweeping diagonal vinyl wave pillow -->
        <path d="M -26 -14 C -20 -34, 14 -38, 36 -20 C 48 -10, 44 10, 22 12 C 2 14, -20 4, -26 -14 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Secondary tucked mid-sweep layer -->
        <path d="M -32 -4 C -30 -20, -14 -28, -2 -20 C 6 -14, -4 4, -18 8 C -28 10, -34 4, -32 -4 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Sculpted sweep crease & specular -->
        <path d="M -10 -16 Q 12 -18 28 -4" fill="none" stroke="${crease}" stroke-width="2.1" stroke-linecap="round" opacity="0.48" />
        <path d="M -14 -24 Q 10 -30 30 -16" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.66" />
      </g>
    `;
  }

  if (variant === "wispy-buns") {
    // 轻盈空气碎刘海: airy 4-tuft feather-pillows with soft center M-part
    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        <!-- Cheek-framing inward C-curls -->
        <path d="M -46 18 C -52 0, -44 -24, -26 -26 C -16 -26, -16 -8, -28 4 C -36 12, -38 20, -44 20 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M 46 18 C 52 0, 44 -24, 26 -26 C 16 -26, 16 -8, 28 4 C 36 12, 38 20, 44 20 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Left airy feather tuft -->
        <path d="M -30 4 C -32 -14, -18 -28, -4 -26 C 4 -24, 2 -4, -10 6 C -20 12, -28 10, -30 4 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Right airy feather tuft -->
        <path d="M 30 4 C 32 -14, 18 -28, 4 -26 C -4 -24, -2 -4, 10 6 C 20 12, 28 10, 30 4 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Small center playful wisp -->
        <path d="M -8 -16 C -4 -28, 8 -28, 10 -14 C 12 -4, 2 4, -4 0 C -10 -4, -10 -10, -8 -16 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M -22 -18 Q -12 -24 -4 -18 M 6 -20 Q 16 -24 24 -16" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity="0.62" />
      </g>
    `;
  }

  if (variant === "spiky-tuft") {
    // 短发蓬松微翘: sporty plump matte-PVC directional plumes (soft rounded tips, zero sharp anime spikes)
    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        <!-- Left tousled side plume -->
        <path d="M -46 12 C -54 -4, -46 -26, -24 -28 C -12 -28, -14 -8, -26 4 C -34 10, -40 16, -46 12 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Right upturned side plume -->
        <path d="M 48 8 C 54 -8, 44 -28, 22 -28 C 12 -28, 14 -6, 26 4 C 36 10, 44 14, 48 8 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Center-left angled chunky tuft -->
        <path d="M -32 4 C -34 -16, -16 -34, 4 -30 C 14 -28, 8 -6, -8 6 C -18 12, -30 12, -32 4 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Center-right breezy lifted tuft -->
        <path d="M -6 -8 C -4 -28, 18 -36, 36 -22 C 44 -14, 34 4, 16 8 C 0 12, -8 2, -6 -8 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <!-- Subtle top playful ahoge-style soft flip -->
        <path d="M 4 -26 C 14 -38, 28 -36, 32 -26 C 24 -24, 12 -22, 4 -26 Z"
              fill="${fill}" opacity="0.96" />
        <path d="M -18 -18 Q -4 -26 8 -20 M 8 -22 Q 20 -26 30 -16" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.62" />
      </g>
    `;
  }

  if (variant === "fluffy") {
    return `
      <g transform="translate(${cx}, ${cy}) scale(${scale})">
        <path d="M -46 14 C -54 0, -46 -22, -26 -24 C -12 -25, -10 -4, -22 4 C -30 10, -34 18, -44 18 C -49 18, -49 16, -46 14 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M 46 14 C 54 0, 46 -22, 26 -24 C 12 -25, 10 -4, 22 4 C 30 10, 34 18, 44 18 C 49 18, 49 16, 46 14 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M -34 4 C -38 -14, -20 -32, 0 -28 C 12 -26, 12 -4, -2 4 C -16 12, -30 12, -34 4 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M -8 -6 C -10 -26, 16 -34, 30 -20 C 40 -10, 34 10, 14 12 C -2 14, -14 4, -8 -6 Z"
              fill="${fill}" filter="url(#${p}-ao-sm)" />
        <path d="M 6 -10 C 12 -14, 20 -10, 18 -2 C 16 4, 8 4, 4 0" fill="none" stroke="${crease}" stroke-width="2.4" stroke-linecap="round" opacity="0.58" />
        <path d="M -20 -12 C -14 -16, -8 -12, -10 -4" fill="none" stroke="${crease}" stroke-width="2.0" stroke-linecap="round" opacity="0.48" />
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
        <path d="M 2 -8 C 8 -12, 14 -6, 10 0" fill="none" stroke="${crease}" stroke-width="2.2" stroke-linecap="round" opacity="0.52" />
        <path d="M -32 -16 Q -18 -26 -4 -22" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round" opacity="0.68" />
        <path d="M 10 -20 Q 24 -24 36 -12" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.58" />
      </g>
    `;
  }

  // "classic" — solid plump sweeping left wave + big center-right comma pillow grazing the lashes
  return `
    <g transform="translate(${cx}, ${cy}) scale(${scale})">
      <path d="M -48 16 C -54 -2, -44 -26, -24 -28 C -10 -29, -10 -6, -24 4 C -34 12, -36 20, -46 20 C -51 20, -51 18, -48 16 Z"
            fill="${fill}" filter="url(#${p}-ao-sm)" />
      <path d="M 48 14 C 54 -4, 44 -26, 24 -28 C 10 -29, 10 -6, 24 4 C 34 12, 36 18, 46 18 C 51 18, 51 16, 48 14 Z"
            fill="${fill}" filter="url(#${p}-ao-sm)" />
      <path d="M -36 8 C -40 -14, -22 -32, -2 -28 C 12 -25, 10 -2, -6 6 C -20 14, -32 16, -36 8 Z"
            fill="${fill}" filter="url(#${p}-ao-sm)" />
      <path d="M -6 -6 C -8 -28, 18 -36, 32 -20 C 42 -8, 36 12, 16 14 C -2 16, -14 6, -6 -6 Z"
            fill="${fill}" filter="url(#${p}-ao-sm)" />
      <path d="M 4 -8 C 10 -15, 22 -12, 20 -2 C 18 5, 8 6, 4 2" fill="none" stroke="${crease}" stroke-width="2.6" stroke-linecap="round" opacity="0.60" />
      <path d="M 2 -24 Q 16 -28 28 -16" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity="0.72" />
      <path d="M -26 -16 Q -14 -24 -2 -20" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.62" />
    </g>
  `;
}

/** Complete blind-box figurine SVG document wrapper */
export function toySvgDoc(inner: string, label: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 270" role="img" aria-label="${label}">${inner}</svg>`;
}
