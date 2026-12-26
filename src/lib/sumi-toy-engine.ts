/* ============================================================================
   Sumi-Inspired Blind-Box Humanoid Art-Toy SVG Engine (v2)
   Zero external raster assets · Zero WebGL · 100% procedural SVG + CSS

   Core Craft DNA (Pop Mart / Sumi / Dimoo / Skullpanda studio product aesthetic):
   1. Warm ivory photo-studio cyclorama backdrop + tabletop horizon + softbox AO
   2. True 1:2.2–1:2.5 sculptural humanoid blind-box figurine anatomy (matte PVC
      3-stop radial volume shading, plump cheeks, subtle rim light, ZERO black lines)
   3. Artistic designer-toy eyes (6 expressive moods: dreamy, serene-closed, wink,
      side-glance, curious, determined — large gradient irises + twin catchlights)
   4. Material collision: matte soft-touch vinyl + translucent jelly/ice/glass/amber
      resin effect parts with crisp specular arcs & inner glow
   5. Bespoke diorama plinths with flocked micro-grain & contact shadows
   ============================================================================ */

let toyUid = 0;

export function toyId(prefix: string, tag: string): string {
  toyUid += 1;
  return `${prefix}_${tag}_${toyUid}`;
}

export function toySharedDefs(p: string): string {
  return `
    <defs>
      <!-- Warm ivory photo-studio cyclorama gradient -->
      <radialGradient id="${p}-bg" cx="46%" cy="30%" r="74%">
        <stop offset="0%" stop-color="#FDFBF7" />
        <stop offset="60%" stop-color="#F5EFE5" />
        <stop offset="100%" stop-color="#E9E0D0" />
      </radialGradient>
      <!-- Glossy studio tabletop sheen -->
      <linearGradient id="${p}-table" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F6F1E8" />
        <stop offset="35%" stop-color="#EFE8DB" />
        <stop offset="100%" stop-color="#E4DAC8" />
      </linearGradient>
      <!-- Matte PVC vinyl skin (warm porcelain peach with subsurface bounce) -->
      <radialGradient id="${p}-skin" cx="36%" cy="30%" r="68%">
        <stop offset="0%" stop-color="#FFF4EC" />
        <stop offset="52%" stop-color="#FCDAC7" />
        <stop offset="86%" stop-color="#F0BAA2" />
        <stop offset="100%" stop-color="#E3A48B" />
      </radialGradient>
      <!-- Soft rosy vinyl cheek blush -->
      <radialGradient id="${p}-blush" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F58D82" stop-opacity="0.48" />
        <stop offset="65%" stop-color="#F59B8F" stop-opacity="0.18" />
        <stop offset="100%" stop-color="#F59B8F" stop-opacity="0" />
      </radialGradient>
      <!-- Pearlescent iridescent rainbow gradient -->
      <linearGradient id="${p}-pearl" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFD9EA" />
        <stop offset="33%" stop-color="#FFF1C2" />
        <stop offset="67%" stop-color="#C8F3E5" />
        <stop offset="100%" stop-color="#DAD4FF" />
      </linearGradient>
      <!-- Clear ice / water translucent resin gradient -->
      <linearGradient id="${p}-clear-blue" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#EDF9FF" stop-opacity="0.90" />
        <stop offset="45%" stop-color="#76C5F8" stop-opacity="0.56" />
        <stop offset="100%" stop-color="#3E8FD9" stop-opacity="0.78" />
      </linearGradient>
      <!-- Translucent frosted amber / honey resin gradient -->
      <linearGradient id="${p}-clear-amber" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#FFF5D6" stop-opacity="0.86" />
        <stop offset="48%" stop-color="#F6B966" stop-opacity="0.58" />
        <stop offset="100%" stop-color="#DC7F33" stop-opacity="0.78" />
      </linearGradient>
      <!-- Translucent frosted mint-jade resin gradient -->
      <linearGradient id="${p}-clear-mint" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#EAFFF7" stop-opacity="0.88" />
        <stop offset="50%" stop-color="#7CE0C3" stop-opacity="0.58" />
        <stop offset="100%" stop-color="#39A98E" stop-opacity="0.76" />
      </linearGradient>
      <!-- Translucent violet-mist jelly resin gradient -->
      <linearGradient id="${p}-clear-violet" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#F5F0FF" stop-opacity="0.88" />
        <stop offset="50%" stop-color="#B9A6F6" stop-opacity="0.56" />
        <stop offset="100%" stop-color="#7D69CE" stop-opacity="0.76" />
      </linearGradient>
      <!-- Warm softbox Ambient Occlusion drop shadow -->
      <filter id="${p}-ao" x="-24%" y="-24%" width="148%" height="152%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="5" stdDeviation="4.6" flood-color="#7C6550" flood-opacity="0.18" />
      </filter>
      <!-- Tighter contact shadow for layered figurine parts -->
      <filter id="${p}-ao-sm" x="-22%" y="-22%" width="144%" height="144%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" flood-color="#6E5947" flood-opacity="0.20" />
      </filter>
      <!-- Soft glow for luminous resin parts -->
      <filter id="${p}-glow" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <!-- Flocked velvet / fine sandstone tactile micro-grain -->
      <filter id="${p}-flock" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="1.35" numOctaves="2" seed="13" result="grain" />
        <feColorMatrix type="matrix" values="
          0 0 0 0 0.55
          0 0 0 0 0.45
          0 0 0 0 0.36
          0 0 0 0.08 0" result="tinted" />
        <feComposite in="tinted" in2="SourceAlpha" operator="in" result="clipped" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="clipped" />
        </feMerge>
      </filter>
      <!-- Soft reflection blur on studio floor -->
      <filter id="${p}-reflect" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.2" />
      </filter>
    </defs>
  `;
}

/** Photo-studio cyclorama stage with tabletop horizon and soft ambient lighting */
export function toyStudioStage(
  p: string,
  tintColor?: string,
  horizonY = 216,
): string {
  return `
    ${toySharedDefs(p)}
    <rect width="360" height="270" fill="url(#${p}-bg)" />
    ${tintColor ? `<ellipse cx="180" cy="126" rx="146" ry="104" fill="${tintColor}" opacity="0.16" />` : ""}
    <!-- Subtle studio tabletop horizon -->
    <rect x="0" y="${horizonY}" width="360" height="${270 - horizonY}" fill="url(#${p}-table)" />
    <line x1="0" y1="${horizonY}" x2="360" y2="${horizonY}" stroke="#DDD2C0" stroke-width="0.9" opacity="0.65" />
    <!-- Soft overhead studio key-light falloff -->
    <ellipse cx="164" cy="34" rx="136" ry="44" fill="#FFFFFF" opacity="0.40" />
  `;
}

/** Multi-layered softbox contact shadow + diffused floor reflection */
export function toyGroundShadow(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  p: string,
  tint?: string,
): string {
  return `
    <ellipse cx="${cx}" cy="${cy + 3}" rx="${rx * 1.18}" ry="${ry * 1.35}" fill="${tint ?? "#8E7A65"}" opacity="0.12" filter="url(#${p}-reflect)" />
    <ellipse cx="${cx}" cy="${cy + 1}" rx="${rx}" ry="${ry}" fill="#6F5B47" opacity="0.18" />
    <ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.68}" ry="${ry * 0.66}" fill="#584635" opacity="0.20" />
  `;
}

/** 3-stop radial matte soft-touch PVC gradient (zero black outlines) */
export function matteGrad(
  id: string,
  light: string,
  mid: string,
  shadow: string,
  cx = "34%",
  cy = "28%",
): string {
  return `
    <radialGradient id="${id}" cx="${cx}" cy="${cy}" r="74%">
      <stop offset="0%" stop-color="${light}" />
      <stop offset="56%" stop-color="${mid}" />
      <stop offset="100%" stop-color="${shadow}" />
    </radialGradient>
  `;
}

/** Vertical linear soft-touch PVC gradient */
export function matteLinear(
  id: string,
  top: string,
  mid: string,
  bottom: string,
): string {
  return `
    <linearGradient id="${id}" x1="18%" y1="0%" x2="82%" y2="100%">
      <stop offset="0%" stop-color="${top}" />
      <stop offset="55%" stop-color="${mid}" />
      <stop offset="100%" stop-color="${bottom}" />
    </linearGradient>
  `;
}

/** Glossy translucent resin specular arc */
export function resinSpecular(d: string, width = 3.2, opacity = 0.72): string {
  return `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}" />`;
}

/** Floating matte or pearlescent vinyl decorative orb / sparkle */
export function toySparkle(
  cx: number,
  cy: number,
  r = 5,
  fill = "#FFF6D8",
  opacity = 0.9,
): string {
  return `
    <path d="M ${cx} ${cy - r * 1.4} Q ${cx} ${cy} ${cx + r * 1.4} ${cy} Q ${cx} ${cy} ${cx} ${cy + r * 1.4} Q ${cx} ${cy} ${cx - r * 1.4} ${cy} Q ${cx} ${cy} ${cx} ${cy - r * 1.4} Z"
      fill="${fill}" opacity="${opacity}" />
  `;
}

export type FigurineEyeMood =
  | "dreamy"
  | "serene-closed"
  | "wink"
  | "side-glance"
  | "curious"
  | "determined";

export interface FigurineFaceOptions {
  /** Center X of the face */
  cx?: number;
  /** Center Y of the face */
  cy?: number;
  /** Overall scale (1.0 = standard ~66px head) */
  scale?: number;
  /** Artistic eye mood */
  mood: FigurineEyeMood;
  /** Primary iris color (top/mid) */
  irisTop?: string;
  /** Deeper iris rim color */
  irisDeep?: string;
  /** Mouth style */
  mouth?: "serene" | "dot" | "pout" | "gentle-smile" | "wonder";
  /** Optional gaze shift X (-2.5 left, +2.5 right) */
  gazeX?: number;
  /** Prefix for unique gradient IDs */
  p: string;
}

/**
 * Sculpted Blind-Box Vinyl Figurine Head + Artistic Eyes
 * Plump matte PVC cheeks, soft rim glow, expressive designer-toy irises (NEVER plain black dots).
 */
export function figurineHeadBase(
  p: string,
  cx = 0,
  cy = 0,
  rx = 33,
  ry = 30.5,
): string {
  return `
    <!-- Delicate sculpted vinyl ears -->
    <ellipse cx="${cx - rx + 1}" cy="${cy + 4}" rx="6.2" ry="7.4" fill="url(#${p}-skin)" />
    <ellipse cx="${cx + rx - 1}" cy="${cy + 4}" rx="6.2" ry="7.4" fill="url(#${p}-skin)" />
    <ellipse cx="${cx - rx + 1.5}" cy="${cy + 4.5}" rx="2.6" ry="3.5" fill="#E6A993" opacity="0.45" />
    <ellipse cx="${cx + rx - 1.5}" cy="${cy + 4.5}" rx="2.6" ry="3.5" fill="#E6A993" opacity="0.45" />
    <!-- Plump sculpted blind-box face silhouette (slight pear-cheek fullness) -->
    <path d="M ${cx - rx} ${cy - 2}
             C ${cx - rx} ${cy - ry * 1.05}, ${cx + rx} ${cy - ry * 1.05}, ${cx + rx} ${cy - 2}
             C ${cx + rx + 2} ${cy + ry * 0.68}, ${cx + rx * 0.56} ${cy + ry * 1.04}, ${cx} ${cy + ry * 1.02}
             C ${cx - rx * 0.56} ${cy + ry * 1.04}, ${cx - rx - 2} ${cy + ry * 0.68}, ${cx - rx} ${cy - 2} Z"
          fill="url(#${p}-skin)" />
    <!-- Soft studio forehead rim light -->
    <ellipse cx="${cx - rx * 0.28}" cy="${cy - ry * 0.42}" rx="${rx * 0.42}" ry="${ry * 0.22}" fill="#FFFFFF" opacity="0.34" />
    <!-- Soft coral-peach sculpted cheek blush -->
    <ellipse cx="${cx - rx * 0.58}" cy="${cy + ry * 0.36}" rx="10.5" ry="6.2" fill="url(#${p}-blush)" />
    <ellipse cx="${cx + rx * 0.58}" cy="${cy + ry * 0.36}" rx="10.5" ry="6.2" fill="url(#${p}-blush)" />
  `;
}

function renderSingleIris(
  x: number,
  y: number,
  irisId: string,
  gazeX: number,
  halfLidded: boolean,
  starCatchlight: boolean,
): string {
  const gx = x + gazeX;
  return `
    <g>
      <!-- Soft porcelain sclera -->
      <ellipse cx="${x}" cy="${y}" rx="6.6" ry="7.4" fill="#FFFDF9" />
      <!-- Large luminous designer-toy iris -->
      <ellipse cx="${gx}" cy="${y + 0.4}" rx="5.0" ry="5.8" fill="url(#${irisId})" />
      <!-- Deep pupil crescent -->
      <ellipse cx="${gx}" cy="${y + 0.7}" rx="2.5" ry="3.0" fill="#2A2636" opacity="0.78" />
      <!-- Lower translucent iris bounce light -->
      <ellipse cx="${gx}" cy="${y + 3.4}" rx="2.8" ry="1.3" fill="#FFFFFF" opacity="0.46" />
      <!-- Crisp twin studio catchlights -->
      ${starCatchlight
        ? `<path d="M ${gx - 1.8} ${y - 3.6} L ${gx - 1.2} ${y - 1.6} L ${gx + 0.6} ${y - 1.8} L ${gx - 1.1} ${y - 0.8} L ${gx - 1.8} ${y + 0.6} L ${gx - 2.3} ${y - 1.0} L ${gx - 3.7} ${y - 1.7} L ${gx - 2.1} ${y - 2.1} Z" fill="#FFFFFF" opacity="0.96" />`
        : `<circle cx="${gx - 1.8}" cy="${y - 2.0}" r="1.75" fill="#FFFFFF" opacity="0.96" />`}
      <circle cx="${gx + 2.0}" cy="${y + 1.8}" r="0.95" fill="#FFFFFF" opacity="0.82" />
      ${halfLidded
        ? `<!-- Cool dreamy half-lidded upper vinyl eyelid -->
           <path d="M ${x - 7.2} ${y - 3.0} Q ${x} ${y - 1.2} ${x + 7.2} ${y - 3.0} L ${x + 7.2} ${y - 8.2} L ${x - 7.2} ${y - 8.2} Z" fill="#F9CEB8" />
           <path d="M ${x - 7.0} ${y - 3.0} Q ${x} ${y - 1.0} ${x + 7.0} ${y - 3.0}" fill="none" stroke="#6E4E46" stroke-width="1.8" stroke-linecap="round" />`
        : `<!-- Soft sculpted upper lash arc (warm sepia, never harsh black) -->
           <path d="M ${x - 6.8} ${y - 3.2} Q ${x} ${y - 8.4} ${x + 6.8} ${y - 3.2}" fill="none" stroke="#6B4D45" stroke-width="1.9" stroke-linecap="round" />`}
    </g>
  `;
}

/** Expressive blind-box figurine facial features (eyes, brows, nose dot, mouth) */
export function figurineFeatures(opts: FigurineFaceOptions): string {
  const cx = opts.cx ?? 0;
  const cy = opts.cy ?? 0;
  const s = opts.scale ?? 1;
  const irisTop = opts.irisTop ?? "#67B6F5";
  const irisDeep = opts.irisDeep ?? "#2E5FA8";
  const gazeX = opts.gazeX ?? (opts.mood === "side-glance" ? 1.8 : 0);
  const irisId = toyId(opts.p, "iris");

  const eyeY = cy + 3;
  const lx = cx - 13.5;
  const rx = cx + 13.5;

  let eyesMarkup = "";
  if (opts.mood === "serene-closed") {
    eyesMarkup = `
      <path d="M ${lx - 5.8} ${eyeY + 1} Q ${lx} ${eyeY + 5.6} ${lx + 5.8} ${eyeY + 1}" fill="none" stroke="#75554C" stroke-width="2.0" stroke-linecap="round" />
      <path d="M ${rx - 5.8} ${eyeY + 1} Q ${rx} ${eyeY + 5.6} ${rx + 5.8} ${eyeY + 1}" fill="none" stroke="#75554C" stroke-width="2.0" stroke-linecap="round" />
      <path d="M ${lx - 6.4} ${eyeY + 1.8} L ${lx - 7.8} ${eyeY + 0.6}" stroke="#8B685E" stroke-width="1.3" stroke-linecap="round" />
      <path d="M ${rx + 6.4} ${eyeY + 1.8} L ${rx + 7.8} ${eyeY + 0.6}" stroke="#8B685E" stroke-width="1.3" stroke-linecap="round" />
    `;
  } else if (opts.mood === "wink") {
    eyesMarkup = `
      ${renderSingleIris(lx, eyeY, irisId, 0.4, false, true)}
      <path d="M ${rx - 5.8} ${eyeY + 1.4} Q ${rx} ${eyeY - 3.6} ${rx + 5.8} ${eyeY + 1.4}" fill="none" stroke="#6E4E46" stroke-width="2.1" stroke-linecap="round" />
      <path d="M ${rx + 5.6} ${eyeY + 0.4} L ${rx + 7.4} ${eyeY - 1.0}" stroke="#6E4E46" stroke-width="1.4" stroke-linecap="round" />
    `;
  } else {
    const half = opts.mood === "dreamy" || opts.mood === "side-glance";
    const star = opts.mood === "curious" || opts.mood === "determined";
    eyesMarkup = `
      ${renderSingleIris(lx, eyeY, irisId, gazeX, half, star)}
      ${renderSingleIris(rx, eyeY, irisId, gazeX, half, star)}
    `;
  }

  // Subtle sculpted eyebrows
  const browMarkup =
    opts.mood === "determined"
      ? `<path d="M ${lx - 4.5} ${eyeY - 10.5} L ${lx + 4.5} ${eyeY - 9.0}" stroke="#9B7564" stroke-width="1.5" stroke-linecap="round" opacity="0.72" />
         <path d="M ${rx - 4.5} ${eyeY - 9.0} L ${rx + 4.5} ${eyeY - 10.5}" stroke="#9B7564" stroke-width="1.5" stroke-linecap="round" opacity="0.72" />`
      : `<path d="M ${lx - 4.5} ${eyeY - 10.2} Q ${lx} ${eyeY - 11.8} ${lx + 4.2} ${eyeY - 10.2}" fill="none" stroke="#A68272" stroke-width="1.35" stroke-linecap="round" opacity="0.62" />
         <path d="M ${rx - 4.2} ${eyeY - 10.2} Q ${rx} ${eyeY - 11.8} ${rx + 4.5} ${eyeY - 10.2}" fill="none" stroke="#A68272" stroke-width="1.35" stroke-linecap="round" opacity="0.62" />`;

  // Subtle miniature sculpted nose highlight + mouth
  const mouthY = cy + 16.5;
  let mouthMarkup = `<path d="M ${cx - 3.2} ${mouthY} Q ${cx} ${mouthY + 2.5} ${cx + 3.2} ${mouthY}" fill="none" stroke="#B67768" stroke-width="1.55" stroke-linecap="round" />`;
  if (opts.mouth === "dot") {
    mouthMarkup = `<ellipse cx="${cx}" cy="${mouthY + 0.6}" rx="2.1" ry="1.4" fill="#CE8979" opacity="0.82" />`;
  } else if (opts.mouth === "pout") {
    mouthMarkup = `<path d="M ${cx - 2.6} ${mouthY + 0.8} Q ${cx} ${mouthY - 0.8} ${cx + 2.6} ${mouthY + 0.8}" fill="none" stroke="#B67768" stroke-width="1.55" stroke-linecap="round" />`;
  } else if (opts.mouth === "wonder") {
    mouthMarkup = `<ellipse cx="${cx}" cy="${mouthY + 0.6}" rx="2.5" ry="2.2" fill="#D58678" opacity="0.78" />`;
  }

  return `
    <defs>
      <linearGradient id="${irisId}" x1="30%" y1="0%" x2="70%" y2="100%">
        <stop offset="0%" stop-color="${irisDeep}" />
        <stop offset="48%" stop-color="${irisTop}" />
        <stop offset="100%" stop-color="#EAF7FF" />
      </linearGradient>
    </defs>
    <g transform="translate(${cx}, ${cy}) scale(${s}) translate(${-cx}, ${-cy})">
      ${browMarkup}
      ${eyesMarkup}
      <!-- Subtle sculpted nose ridge dot -->
      <ellipse cx="${cx}" cy="${cy + 10.6}" rx="1.6" ry="1.1" fill="#E3A58E" opacity="0.58" />
      ${mouthMarkup}
    </g>
  `;
}

/** Complete Sumi-inspired blind-box figurine SVG document wrapper */
export function toySvgDoc(inner: string, label: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 270" role="img" aria-label="${label}">${inner}</svg>`;
}
