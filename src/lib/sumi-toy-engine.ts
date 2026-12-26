/* ============================================================================
   Sumi-Inspired Designer Toy Pure-Code SVG Engine
   Zero external raster assets · Zero WebGL · 100% procedural SVG + CSS

   Core Craft DNA (distilled from blind-box vinyl & resin toy photography):
   1. Warm ivory studio cyclorama backdrop + softbox floor reflection
   2. Outlineless 2.5D matte soft-touch PVC shading (3-stop radial/linear volume
      gradients + warm SSS bounced light + subtle rim highlight, ZERO black lines)
   3. Translucent frosted & clear resin parts (layered opacity + crisp specular
      arcs + inner caustic glow)
   4. Flocked velvet / sandstone micro-grain pedestals (high-frequency subtle noise)
   5. Iridescent pastel pearlescent gradients & diorama storytelling bases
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
      <radialGradient id="${p}-bg" cx="46%" cy="32%" r="72%">
        <stop offset="0%" stop-color="#FDFBF6" />
        <stop offset="62%" stop-color="#F5F0E6" />
        <stop offset="100%" stop-color="#EAE2D3" />
      </radialGradient>
      <!-- Glossy studio tabletop sheen -->
      <linearGradient id="${p}-table" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F6F1E8" />
        <stop offset="35%" stop-color="#EFE8DB" />
        <stop offset="100%" stop-color="#E5DCCB" />
      </linearGradient>
      <!-- Pearlescent iridescent rainbow gradient (Sumi unicorn/cloud finish) -->
      <linearGradient id="${p}-pearl" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFD8E8" />
        <stop offset="34%" stop-color="#FFF0BC" />
        <stop offset="68%" stop-color="#C8F2E4" />
        <stop offset="100%" stop-color="#D8D2FF" />
      </linearGradient>
      <!-- Clear ice/water translucent resin gradient -->
      <linearGradient id="${p}-clear-blue" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#E8F9FF" stop-opacity="0.88" />
        <stop offset="45%" stop-color="#7CC8F8" stop-opacity="0.58" />
        <stop offset="100%" stop-color="#4396E0" stop-opacity="0.78" />
      </linearGradient>
      <!-- Warm softbox Ambient Occlusion drop shadow -->
      <filter id="${p}-ao" x="-22%" y="-22%" width="144%" height="148%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="5" stdDeviation="4.5" flood-color="#7D6854" flood-opacity="0.19" />
      </filter>
      <!-- Tighter contact shadow for stacked toy parts -->
      <filter id="${p}-ao-sm" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" flood-color="#6F5B48" flood-opacity="0.22" />
      </filter>
      <!-- Soft glow for luminous resin parts (lanterns, campfire, glass) -->
      <filter id="${p}-glow" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="5.5" result="blur" />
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
    ${tintColor ? `<ellipse cx="180" cy="118" rx="150" ry="96" fill="${tintColor}" opacity="0.16" />` : ""}
    <!-- Tabletop horizon -->
    <rect x="0" y="${horizonY}" width="360" height="${270 - horizonY}" fill="url(#${p}-table)" />
    <line x1="0" y1="${horizonY}" x2="360" y2="${horizonY}" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="1.2" />
  `;
}

/** Studio floor soft contact shadow + glossy acrylic tabletop bounce reflection */
export function toyFloorReflection(
  p: string,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tint = "#C8B6A2",
): string {
  return `
    <ellipse cx="${cx}" cy="${cy + 7}" rx="${rx * 1.06}" ry="${ry * 1.15}" fill="${tint}" opacity="0.22" filter="url(#${p}-reflect)" />
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#7C6755" opacity="0.22" />
    <ellipse cx="${cx}" cy="${cy - 1}" rx="${rx * 0.62}" ry="${ry * 0.55}" fill="#5F4D3E" opacity="0.16" />
  `;
}

/** 3-stop spherical matte vinyl radial gradient helper */
export function vinylGrad(
  id: string,
  cHi: string,
  cMid: string,
  cShade: string,
  cx = "36%",
  cy = "28%",
  r = "72%",
): string {
  return `
    <radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">
      <stop offset="0%" stop-color="${cHi}" />
      <stop offset="56%" stop-color="${cMid}" />
      <stop offset="100%" stop-color="${cShade}" />
    </radialGradient>
  `;
}

/** Linear directional matte vinyl gradient helper */
export function vinylLinGrad(
  id: string,
  c1: string,
  c2: string,
  c3?: string,
  x1 = "15%",
  y1 = "0%",
  x2 = "85%",
  y2 = "100%",
): string {
  return `
    <linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">
      <stop offset="0%" stop-color="${c1}" />
      ${c3 ? `<stop offset="52%" stop-color="${c2}" /><stop offset="100%" stop-color="${c3}" />` : `<stop offset="100%" stop-color="${c2}" />`}
    </linearGradient>
  `;
}

/** Glossy vinyl specular pill (subtle studio softbox reflection) */
export function toySpecular(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rot = -24,
  opacity = 0.62,
): string {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#FFFFFF" opacity="${opacity}" transform="rotate(${rot} ${cx} ${cy})" />`;
}

/** Cute vinyl toy rosy cheek blush (soft radial fade, no harsh edge) */
export function toyBlush(
  p: string,
  cx: number,
  cy: number,
  r = 9,
  color = "#FF9E9E",
): string {
  const id = toyId(p, "bl");
  return `
    <defs>
      <radialGradient id="${id}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${color}" stop-opacity="0.55" />
        <stop offset="100%" stop-color="${color}" stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})" />
  `;
}

/** Glossy glass-bead toy eye (signature blind-box glossy sclera + star catchlight) */
export function toyEye(
  cx: number,
  cy: number,
  r = 4.2,
  iris = "#4A3A32",
): string {
  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${iris}" />
    <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.32}" r="${r * 0.36}" fill="#FFFFFF" opacity="0.95" />
    <circle cx="${cx + r * 0.28}" cy="${cy + r * 0.32}" r="${r * 0.16}" fill="#FFFFFF" opacity="0.72" />
  `;
}
