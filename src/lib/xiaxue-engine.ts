/* ============================================================================
   Xiaxue-Inspired Pure-Code SVG Illustration Engine
   Zero external raster assets · Zero AI image gen · 100% procedural SVG

   Core Craft DNA:
   1. Fuzzy dry-chalk / crayon colored outlines (dual-tone gradient stroke, NEVER #000)
   2. Plump, asymmetric mochi/pear silhouettes & creature-object fusion (拟态设子)
   3. 3-band gouache shading (lit -> mid -> shadow) + warm SSS terminator rim
   4. Off-hue jelly specular blobs (lilac on red, ice-blue on pink, butter on ochre)
   5. Restrained, expressive colored pill & graphic micro-faces
   ============================================================================ */

export interface XiaxueCard {
  id: string;
  word: string;
  ipa: string;
  zh: string;
  tip: string;
  scene: string;
  buildSvg: (p: string) => string;
}

let uidCounter = 0;

export function makeUid(prefix: string): string {
  uidCounter += 1;
  return `${prefix}_${uidCounter}`;
}

export function sharedDefs(prefix: string): string {
  return `
    <defs>
      <!-- Procreate dry-chalk / crayon contour filter (balanced for 1x & 2x DPR) -->
      <filter id="${prefix}-crayon" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.24" numOctaves="3" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.15" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <!-- Finer hand-drawn edge for micro-faces, beaks, text & small props -->
      <filter id="${prefix}-crayon-fine" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.28" numOctaves="2" seed="11" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <!-- Soft gouache blur for internal color-band transitions & SSS terminator rims -->
      <filter id="${prefix}-gouache" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
      <!-- Subtle warm paper texture overlay -->
      <filter id="${prefix}-paper" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="2" result="grain" />
        <feColorMatrix type="matrix" values="
          0 0 0 0 0.45
          0 0 0 0 0.35
          0 0 0 0 0.25
          0 0 0 0.026 0" />
      </filter>
    </defs>
  `;
}

export function gradDef(
  id: string,
  cTop: string,
  cBot: string,
  x1 = "20%",
  y1 = "0%",
  x2 = "80%",
  y2 = "100%",
): string {
  return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">
    <stop offset="0%" stop-color="${cTop}"/>
    <stop offset="100%" stop-color="${cBot}"/>
  </linearGradient>`;
}

export interface PaintedFormOptions {
  d: string;
  base: string;
  shadowPath?: string;
  shadowColor?: string;
  sssPath?: string;
  sssColor?: string;
  lightPath?: string;
  lightColor?: string;
  extraInside?: string;
  stroke: string;
  strokeLight?: string;
  strokeWidth?: number;
  prefix: string;
  fine?: boolean;
}

/** 3-pass painterly form: base fill -> clipped gouache bands -> dual-tone crayon outline */
export function paintedForm(opts: PaintedFormOptions): string {
  const {
    d,
    base,
    shadowPath,
    shadowColor,
    sssPath,
    sssColor,
    lightPath,
    lightColor,
    extraInside = "",
    stroke,
    strokeLight,
    strokeWidth = 5.4,
    prefix,
    fine = false,
  } = opts;

  const clipId = makeUid(prefix + "_clip");
  const strokeId = strokeLight ? makeUid(prefix + "_str") : null;
  const strokeRef = strokeId ? `url(#${strokeId})` : stroke;
  const filterRef = fine ? `url(#${prefix}-crayon-fine)` : `url(#${prefix}-crayon)`;

  return `
    <defs>
      <clipPath id="${clipId}"><path d="${d}" /></clipPath>
      ${strokeId && strokeLight ? gradDef(strokeId, strokeLight, stroke) : ""}
    </defs>
    <g filter="${filterRef}">
      <path d="${d}" fill="${base}" />
      <g clip-path="url(#${clipId})">
        ${lightPath && lightColor ? `<path d="${lightPath}" fill="${lightColor}" filter="url(#${prefix}-gouache)" />` : ""}
        ${sssPath && sssColor ? `<path d="${sssPath}" fill="${sssColor}" filter="url(#${prefix}-gouache)" />` : ""}
        ${shadowPath && shadowColor ? `<path d="${shadowPath}" fill="${shadowColor}" filter="url(#${prefix}-gouache)" />` : ""}
        ${extraInside}
      </g>
      <path d="${d}" fill="none" stroke="${strokeRef}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  `;
}

/** Off-hue jelly specular blob (signature highlight) */
export function jellyBlob(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  color: string,
  rot = 0,
  opacity = 0.9,
  prefix = "xx",
): string {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}" opacity="${opacity}" transform="rotate(${rot} ${cx} ${cy})" filter="url(#${prefix}-crayon-fine)" />`;
}

/** Soft scene-tinted contact shadow */
export function groundShadow(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  color = "#D4C6B4",
): string {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}" opacity="0.38" />`;
}

/** Scene backdrop with warm paper grain and gentle ground horizon */
export function sceneStage(
  prefix: string,
  skyColor: string,
  groundColor: string,
  groundY = 228,
): string {
  return `
    ${sharedDefs(prefix)}
    <rect width="360" height="270" fill="${skyColor}" />
    <rect width="360" height="270" filter="url(#${prefix}-paper)" />
    <path d="M 0 ${groundY} Q 180 ${groundY - 12} 360 ${groundY + 2} L 360 270 L 0 270 Z" fill="${groundColor}" />
  `;
}
