/* ============================================================================
   12 Bespoke Blind-Box Humanoid Art-Toy SVG Cards — "get" Phrasal Verb Pack (v2)
   100% original humanoid vinyl figurine IP (ZERO cartoon animals, ZERO black lines)

   Each card is a unique limited-edition collectible blind-box sculpt:
   - 1:2.25 sculptural head-to-body ratio, plump matte PVC cheeks & subtle rim light
   - 12 completely distinct hairstyles/headpieces, outfits, poses & diorama plinths
   - Expressive designer-toy eyes (large gradient irises, serene lashes, winks, glances)
   - Material contrast: matte vinyl + translucent jelly/glass/amber/ice resin parts
   ============================================================================ */

import {
  figurineFeatures,
  figurineHeadBase,
  matteGrad,
  matteLinear,
  resinSpecular,
  toyGroundShadow,
  toyId,
  toySparkle,
  toyStudioStage,
  toySvgDoc,
} from "./sumi-toy-engine";

/* 1. get up — Star-Moon Morning Edition */
export function buildGetUpSvg(): string {
  const p = toyId("sg", "up");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#FFE6A8", 218)}
    <defs>
      ${matteGrad(`${p}-moon`, "#FFF6CC", "#F9D66B", "#DCA83A")}
      ${matteGrad(`${p}-cloud`, "#FFFFFF", "#F6F2EB", "#DDD5C9")}
      ${matteGrad(`${p}-cap`, "#7B8FE0", "#5468B8", "#3B4A8E")}
      ${matteGrad(`${p}-pajama`, "#E3F2FF", "#B5D8F8", "#88B5E2")}
      ${matteGrad(`${p}-hair`, "#FFFDF8", "#F4ECE0", "#DFD3C2")}
      <linearGradient id="${p}-quilt" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stop-color="#EFFBFF" stop-opacity="0.88" />
        <stop offset="50%" stop-color="#A8DCF7" stop-opacity="0.60" />
        <stop offset="100%" stop-color="#76B4E2" stop-opacity="0.72" />
      </linearGradient>
    </defs>

    ${toyGroundShadow(180, 224, 96, 15, p, "#D6B77C")}

    <g filter="url(#${p}-ao)">
      <path d="M 96 184 C 92 122, 146 98, 170 108 C 142 128, 142 178, 184 194 C 218 206, 250 184, 264 156 C 266 208, 226 226, 176 226 C 126 226, 98 208, 96 184 Z"
            fill="url(#${p}-moon)" />
      <ellipse cx="116" cy="206" rx="34" ry="20" fill="url(#${p}-cloud)" />
      <ellipse cx="144" cy="212" rx="28" ry="17" fill="url(#${p}-cloud)" />
      <ellipse cx="242" cy="204" rx="32" ry="19" fill="url(#${p}-cloud)" />
      <ellipse cx="212" cy="212" rx="28" ry="16" fill="url(#${p}-cloud)" />
      <ellipse cx="180" cy="215" rx="44" ry="15" fill="url(#${p}-cloud)" />
    </g>

    <g transform="translate(256, 118)">
      <g class="xx-sway" style="transform-origin: 0px 0px;">
        <line x1="0" y1="0" x2="0" y2="26" stroke="#D9A84E" stroke-width="1.5" opacity="0.7" />
        <g filter="url(#${p}-glow)">
          ${toySparkle(0, 32, 9.5, "#FFE588", 0.96)}
        </g>
      </g>
    </g>

    <g transform="translate(178, 134)">
      <g class="xx-breathe" style="transform-origin: 0px 52px;">
        <ellipse cx="0" cy="-6" rx="39" ry="34" fill="url(#${p}-hair)" />
        <g filter="url(#${p}-ao-sm)">
          <path d="M -22 22 C -40 4, -46 -18, -36 -28 C -30 -32, -22 -26, -24 -16 C -26 -6, -16 10, -12 20 Z"
                fill="url(#${p}-pajama)" />
          <circle cx="-33" cy="-26" r="6.8" fill="url(#${p}-skin)" />
          <path d="M 22 22 C 40 4, 46 -18, 36 -28 C 30 -32, 22 -26, 24 -16 C 26 -6, 16 10, 12 20 Z"
                fill="url(#${p}-pajama)" />
          <circle cx="33" cy="-26" r="6.8" fill="url(#${p}-skin)" />
          <path d="M -23 20 C -26 42, -28 58, -18 66 L 18 66 C 28 58, 26 42, 23 20 Z"
                fill="url(#${p}-pajama)" />
          <path d="M -11 22 L -13 64 M 0 21 L 0 65 M 11 22 L 13 64" stroke="#FFFFFF" stroke-width="2.6" opacity="0.58" />
          <ellipse cx="0" cy="22" rx="18" ry="6.5" fill="#FFFFFF" opacity="0.92" />
        </g>
        <g filter="url(#${p}-ao-sm)">
          <path d="M -36 46 C -20 38, 20 38, 36 46 C 46 56, 40 72, 22 74 C 8 76, -8 76, -22 74 C -40 72, -46 56, -36 46 Z"
                fill="url(#${p}-quilt)" />
          ${resinSpecular("M -24 47 Q 0 42 22 48", 2.8, 0.72)}
        </g>
        <g transform="translate(0, -10)" filter="url(#${p}-ao-sm)">
          ${figurineHeadBase(p, 0, 0, 32, 30)}
          ${figurineFeatures({ p, mood: "serene-closed", mouth: "wonder", cy: 2 })}
          <path d="M -33 -4 C -34 -26, -16 -34, 0 -33 C 16 -34, 34 -26, 33 -4 C 24 -14, 15 -14, 10 -6 C 4 -15, -4 -15, -10 -6 C -16 -14, -25 -14, -33 -4 Z"
                fill="url(#${p}-hair)" />
          <path d="M -32 -14 C -28 -44, -2 -62, 34 -56 C 18 -40, 28 -26, 33 -12 C 12 -22, -12 -22, -32 -14 Z"
                fill="url(#${p}-cap)" />
          <path d="M -34 -12 Q 0 -22 34 -12 Q 36 -4 30 -2 Q 0 -12 -30 -2 Q -36 -4 -34 -12 Z"
                fill="url(#${p}-cloud)" />
          ${toySparkle(-6, -35, 5.2, "#FFE588", 0.95)}
          <circle cx="8" cy="-42" r="2.2" fill="#FFF3C2" />
          <circle cx="36" cy="-54" r="7.5" fill="url(#${p}-moon)" />
        </g>
      </g>
    </g>

    <g class="xx-float" style="transform-origin: 108px 92px;">
      ${toySparkle(108, 92, 6, "#FFE280", 0.9)}
    </g>
    <g class="xx-float" style="transform-origin: 266px 76px; animation-delay: 0.7s;">
      ${toySparkle(266, 76, 4.5, "#B5E2FA", 0.85)}
    </g>
    `,
    "get up blind-box figurine stretching awake on crescent cloud bed",
  );
}

/* 2. get on — Retro Commuter Edition */
export function buildGetOnSvg(): string {
  const p = toyId("sg", "on");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#F7C9B6", 218)}
    <defs>
      ${matteGrad(`${p}-tram`, "#F89E8E", "#E66D5C", "#B8493B")}
      ${matteGrad(`${p}-cream`, "#FFFDF8", "#F4EAD9", "#DBCBB4")}
      ${matteGrad(`${p}-stone`, "#EDE6DA", "#D8CEBE", "#BEB19E")}
      ${matteGrad(`${p}-hair`, "#8C6350", "#684637", "#482E23")}
      ${matteGrad(`${p}-beret`, "#E9A978", "#C97E4B", "#9A5A30")}
      ${matteGrad(`${p}-coat`, "#F6DFC4", "#DFB98F", "#BC9165")}
      ${matteGrad(`${p}-boot`, "#FFE48A", "#F2BE4A", "#C89128")}
      ${matteLinear(`${p}-brass`, "#FFF1BA", "#DFB054", "#A4782A")}
    </defs>

    ${toyGroundShadow(184, 224, 106, 15, p, "#C89F8B")}

    <g filter="url(#${p}-ao)">
      <ellipse cx="182" cy="215" rx="108" ry="18" fill="url(#${p}-stone)" filter="url(#${p}-flock)" />
      <ellipse cx="182" cy="211" rx="100" ry="13" fill="#F4EFE6" opacity="0.55" />
    </g>

    <g filter="url(#${p}-ao)">
      <rect x="206" y="64" width="102" height="146" rx="20" fill="url(#${p}-tram)" />
      <path d="M 206 84 C 206 72, 216 64, 228 64 L 288 64 C 300 64, 308 72, 308 84 L 308 128 L 206 128 Z"
            fill="url(#${p}-cream)" />
      <rect x="224" y="78" width="66" height="40" rx="10" fill="url(#${p}-clear-blue)" />
      ${resinSpecular("M 232 84 L 258 84", 2.6, 0.78)}
      <rect x="218" y="136" width="54" height="68" rx="8" fill="#5D3530" opacity="0.52" />
      <rect x="190" y="186" width="46" height="13" rx="6" fill="url(#${p}-cream)" />
      <rect x="196" y="168" width="38" height="11" rx="5.5" fill="url(#${p}-cream)" />
      <path d="M 212 114 L 212 178" stroke="url(#${p}-brass)" stroke-width="5" stroke-linecap="round" />
      <g filter="url(#${p}-glow)">
        <circle cx="212" cy="100" r="8" fill="#FFF3BD" opacity="0.92" />
      </g>
    </g>

    <g transform="translate(148, 134)">
      <g class="xx-bob" style="transform-origin: 0px 66px;">
        <path d="M -36 -18 C -42 8, -32 28, -14 28 L 16 26 C 32 24, 38 6, 34 -16 Z"
              fill="url(#${p}-hair)" />
        <g filter="url(#${p}-ao-sm)">
          <path d="M -14 48 L -18 70" stroke="url(#${p}-skin)" stroke-width="10" stroke-linecap="round" />
          <path d="M -26 66 L -11 66 L -10 80 C -10 84, -27 84, -27 79 Z" fill="url(#${p}-boot)" />
          <path d="M 10 46 Q 26 48 36 42" stroke="url(#${p}-skin)" stroke-width="10" stroke-linecap="round" fill="none" />
          <path d="M 28 34 L 46 36 C 52 38, 52 50, 44 51 L 28 49 Z" fill="url(#${p}-boot)" />
          <path d="M -22 14 C -30 34, -32 54, -20 58 L 22 56 C 32 52, 28 32, 20 14 Z"
                fill="url(#${p}-coat)" />
          <path d="M -16 14 L 0 28 L 16 14" fill="#FBF0E2" opacity="0.85" />
          <circle cx="-4" cy="36" r="2.2" fill="url(#${p}-brass)" />
          <circle cx="-4" cy="46" r="2.2" fill="url(#${p}-brass)" />
          <path d="M -16 18 L 18 46" stroke="#8F5534" stroke-width="3.2" stroke-linecap="round" />
          <rect x="8" y="39" width="19" height="15" rx="5" fill="url(#${p}-beret)" />
          <rect x="15" y="44" width="5" height="4" rx="1.5" fill="url(#${p}-brass)" />
          <path d="M 18 22 Q 38 18 54 12" stroke="url(#${p}-coat)" stroke-width="11" stroke-linecap="round" fill="none" />
          <circle cx="57" cy="11" r="6.5" fill="url(#${p}-skin)" />
          <path d="M -18 24 Q -32 34 -30 44" stroke="url(#${p}-coat)" stroke-width="10" stroke-linecap="round" fill="none" />
          <circle cx="-30" cy="46" r="6" fill="url(#${p}-skin)" />
        </g>
        <g transform="translate(0, -14)" filter="url(#${p}-ao-sm)">
          ${figurineHeadBase(p, 0, 0, 32, 30)}
          ${figurineFeatures({ p, mood: "curious", irisTop: "#5BB5F0", irisDeep: "#2A5E9E", gazeX: 1.8, mouth: "gentle-smile" })}
          <path d="M -33 -5 C -33 -26, -15 -34, 0 -33 C 16 -34, 33 -26, 33 -5 C 24 -16, 14 -14, 8 -5 C 2 -16, -6 -16, -12 -6 C -18 -15, -26 -14, -33 -5 Z"
                fill="url(#${p}-hair)" />
          <path d="M -36 -18 C -38 -42, -6 -48, 22 -38 C 36 -32, 38 -18, 24 -14 C 6 -20, -16 -20, -36 -18 Z"
                fill="url(#${p}-beret)" />
          <path d="M -4 -43 L -1 -50" stroke="#9A5A30" stroke-width="3.2" stroke-linecap="round" />
        </g>
      </g>
    </g>
    `,
    "get on blind-box commuter figurine stepping onto retro coral tram",
  );
}

/* 3. get off — Raindrop Leap Edition */
export function buildGetOffSvg(): string {
  const p = toyId("sg", "off");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#A9E4FF", 218)}
    <defs>
      ${matteGrad(`${p}-step`, "#FFFDF8", "#EAE2D3", "#CFC3B0")}
      ${matteGrad(`${p}-tunic`, "#FFD3AC", "#F59E64", "#D4723B")}
      ${matteGrad(`${p}-boot`, "#FFF0A6", "#F7CA52", "#D09E2A")}
      ${matteGrad(`${p}-hair`, "#FFF8EE", "#F1E3CE", "#D9C4A9")}
      <linearGradient id="${p}-poncho" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#D8FBFF" stop-opacity="0.86" />
        <stop offset="48%" stop-color="#62DAF0" stop-opacity="0.58" />
        <stop offset="100%" stop-color="#28A4CC" stop-opacity="0.74" />
      </linearGradient>
    </defs>

    ${toyGroundShadow(196, 224, 96, 15, p, "#7BBCE6")}

    <g filter="url(#${p}-ao)">
      <path d="M 48 134 L 124 134 C 132 134, 136 140, 136 148 L 136 218 L 48 218 Z"
            fill="url(#${p}-step)" />
      <rect x="48" y="134" width="88" height="12" rx="6" fill="#FFFFFF" opacity="0.78" />
      <rect x="114" y="134" width="12" height="12" rx="3" fill="#F6CA58" opacity="0.85" />
    </g>

    <g filter="url(#${p}-ao)">
      <ellipse cx="212" cy="214" rx="74" ry="18" fill="url(#${p}-clear-blue)" />
      <path d="M 152 210 C 142 184, 154 176, 166 196 C 174 176, 186 184, 190 202 C 204 188, 222 188, 236 202 C 244 178, 258 176, 264 196 C 276 178, 286 188, 274 212 C 254 226, 170 226, 152 210 Z"
            fill="url(#${p}-clear-blue)" />
      ${resinSpecular("M 160 198 Q 168 186 176 198", 2.4, 0.8)}
      ${resinSpecular("M 246 196 Q 256 184 266 198", 2.4, 0.8)}
      ${resinSpecular("M 184 215 Q 212 222 240 214", 3.0, 0.72)}
    </g>

    <g class="xx-float" style="transform-origin: 152px 158px;">
      <circle cx="152" cy="158" r="6" fill="url(#${p}-clear-blue)" />
      <circle cx="150" cy="156" r="1.8" fill="#FFFFFF" opacity="0.9" />
    </g>
    <g class="xx-float" style="transform-origin: 274px 154px; animation-delay: 0.5s;">
      <circle cx="274" cy="154" r="5" fill="url(#${p}-clear-blue)" />
      <circle cx="272" cy="152" r="1.5" fill="#FFFFFF" opacity="0.9" />
    </g>

    <g transform="translate(204, 114)">
      <g class="xx-hop" style="transform-origin: 0px 64px;">
        <g filter="url(#${p}-ao-sm)">
          <path d="M -10 46 Q -24 62 -32 72" stroke="url(#${p}-skin)" stroke-width="9.5" stroke-linecap="round" fill="none" />
          <path d="M -42 66 L -28 62 L -22 76 C -21 80, -37 84, -40 78 Z" fill="url(#${p}-boot)" />
          <path d="M 10 46 Q 20 62 24 76" stroke="url(#${p}-skin)" stroke-width="9.5" stroke-linecap="round" fill="none" />
          <path d="M 14 70 L 30 68 L 34 82 C 35 86, 17 88, 15 82 Z" fill="url(#${p}-boot)" />
          <path d="M -18 18 L 18 18 L 24 54 C 10 58, -10 58, -24 54 Z" fill="url(#${p}-tunic)" />
          <path d="M -22 14 C -44 26, -48 48, -36 56 C -14 62, 14 62, 36 56 C 48 48, 44 26, 22 14 Z"
                fill="url(#${p}-poncho)" />
          ${resinSpecular("M -32 30 Q -26 44 -16 50", 2.8, 0.78)}
          ${resinSpecular("M 26 26 Q 34 38 30 48", 2.2, 0.65)}
          <circle cx="-34" cy="36" r="6.2" fill="url(#${p}-skin)" />
          <circle cx="34" cy="34" r="6.2" fill="url(#${p}-skin)" />
        </g>
        <g transform="translate(0, -14)" filter="url(#${p}-ao-sm)">
          <path d="M -38 8 C -42 -28, -20 -58, 0 -64 C 20 -58, 42 -28, 38 8 C 24 18, -24 18, -38 8 Z"
                fill="url(#${p}-poncho)" />
          ${figurineHeadBase(p, 0, 0, 31, 29.5)}
          ${figurineFeatures({ p, mood: "wink", irisTop: "#4EB5F5", irisDeep: "#25589E", mouth: "gentle-smile" })}
          <path d="M -31 -4 C -30 -24, -14 -31, 0 -30 C 14 -31, 30 -24, 31 -4 C 22 -14, 12 -14, 6 -5 C 0 -15, -8 -15, -14 -6 C -20 -14, -26 -12, -31 -4 Z"
                fill="url(#${p}-hair)" />
          <path d="M -36 -4 C -36 -36, -16 -56, 0 -62 C 16 -56, 36 -36, 36 -4 C 26 -24, 12 -32, 0 -32 C -12 -32, -26 -24, -36 -4 Z"
                fill="url(#${p}-poncho)" />
          ${resinSpecular("M -20 -36 Q -10 -50 0 -55", 3.0, 0.85)}
        </g>
      </g>
    </g>
    `,
    "get off blind-box figurine in translucent raindrop poncho leaping into splash",
  );
}

/* 4. get in — Crystal Capsule Edition */
export function buildGetInSvg(): string {
  const p = toyId("sg", "in");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#D7CEFF", 218)}
    <defs>
      ${matteGrad(`${p}-plinth`, "#ECE7FA", "#D1C7EE", "#AFA2D6")}
      ${matteGrad(`${p}-suit`, "#DDF9F0", "#9ADEC8", "#65B69F")}
      ${matteGrad(`${p}-hair`, "#F4EEFF", "#CFC2EC", "#9F8ECA")}
      ${matteGrad(`${p}-ring`, "#FFFDF8", "#E6DFD3", "#C5BAA8")}
      <radialGradient id="${p}-dome" cx="32%" cy="24%" r="72%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72" />
        <stop offset="52%" stop-color="#C9E8FF" stop-opacity="0.34" />
        <stop offset="88%" stop-color="#92B8F2" stop-opacity="0.46" />
        <stop offset="100%" stop-color="#769BE0" stop-opacity="0.62" />
      </radialGradient>
    </defs>

    ${toyGroundShadow(184, 224, 98, 15, p, "#AEA2D8")}

    <g filter="url(#${p}-ao)">
      <ellipse cx="182" cy="212" rx="100" ry="20" fill="url(#${p}-plinth)" filter="url(#${p}-flock)" />
      <ellipse cx="132" cy="210" rx="14" ry="5" fill="#B5A9DA" opacity="0.55" />
      <ellipse cx="238" cy="214" rx="12" ry="4.5" fill="#B5A9DA" opacity="0.5" />
    </g>

    <g filter="url(#${p}-ao)">
      <circle cx="222" cy="134" r="76" fill="url(#${p}-dome)" />
      <g filter="url(#${p}-glow)">
        ${toySparkle(258, 106, 9, "#FFF3B0", 0.94)}
      </g>
      <circle cx="248" cy="154" r="4.5" fill="#FFE8A8" opacity="0.78" />
    </g>

    <!-- Back half of hatch ring behind figurine -->
    <path d="M 164 92 A 20 46 0 0 1 164 184" fill="none" stroke="url(#${p}-ring)" stroke-width="7.5" stroke-linecap="round" />

    <g transform="translate(144, 140)">
      <g class="xx-breathe" style="transform-origin: 18px 34px;">
        <circle cx="-26" cy="-36" r="14" fill="url(#${p}-hair)" />
        <circle cx="24" cy="-36" r="14" fill="url(#${p}-hair)" />
        <ellipse cx="-29" cy="-40" rx="5" ry="3.2" fill="#FFFFFF" opacity="0.45" />
        <ellipse cx="21" cy="-40" rx="5" ry="3.2" fill="#FFFFFF" opacity="0.45" />
        <g filter="url(#${p}-ao-sm)">
          <path d="M -16 38 Q -36 52 -46 54" stroke="url(#${p}-suit)" stroke-width="11" stroke-linecap="round" fill="none" />
          <ellipse cx="-50" cy="54" rx="9" ry="6.5" fill="url(#${p}-ring)" />
          <path d="M 10 38 Q 26 50 38 42" stroke="url(#${p}-suit)" stroke-width="11" stroke-linecap="round" fill="none" />
          <ellipse cx="42" cy="41" rx="9" ry="6.5" fill="url(#${p}-ring)" />
          <path d="M -22 14 C -26 32, -16 48, 8 48 C 24 48, 28 30, 22 14 Z" fill="url(#${p}-suit)" />
          <path d="M 18 20 Q 34 18 42 26" stroke="url(#${p}-suit)" stroke-width="9.5" stroke-linecap="round" fill="none" />
          <circle cx="44" cy="27" r="6" fill="url(#${p}-skin)" />
          <circle cx="-22" cy="30" r="6" fill="url(#${p}-skin)" />
        </g>
        <g transform="translate(2, -12) rotate(7)" filter="url(#${p}-ao-sm)">
          ${figurineHeadBase(p, 0, 0, 31, 29.5)}
          ${figurineFeatures({ p, mood: "side-glance", irisTop: "#9B8AF5", irisDeep: "#4E41A6", gazeX: 2.0, mouth: "dot" })}
          <path d="M -32 -4 C -31 -25, -15 -33, 0 -32 C 15 -33, 31 -25, 32 -4 C 23 -15, 13 -14, 7 -5 C 0 -15, -7 -15, -13 -6 C -19 -14, -26 -13, -32 -4 Z"
                fill="url(#${p}-hair)" />
          <ellipse cx="-32" cy="2" rx="7.5" ry="10.5" fill="url(#${p}-clear-violet)" />
          <ellipse cx="32" cy="2" rx="7.5" ry="10.5" fill="url(#${p}-clear-violet)" />
          <path d="M -31 -6 C -26 -38, 26 -38, 31 -6" fill="none" stroke="#EAE4FF" stroke-width="3.2" stroke-linecap="round" opacity="0.82" />
        </g>
      </g>
    </g>

    <g>
      <path d="M 212 58 A 76 76 0 0 1 222 210" fill="url(#${p}-dome)" opacity="0.42" />
      <!-- Front left rim arc behind/beside body only, never blocking face -->
      <path d="M 164 184 A 20 46 0 0 1 146 154" fill="none" stroke="url(#${p}-ring)" stroke-width="7.5" stroke-linecap="round" />
      ${resinSpecular("M 194 74 A 62 62 0 0 1 270 96", 3.4, 0.85)}
      ${resinSpecular("M 278 128 A 62 62 0 0 1 264 180", 2.4, 0.62)}
    </g>
    `,
    "get in blind-box figurine curling into translucent frosted glass capsule dome",
  );
}

/* 5. get out — Amber Jar Pop Edition */
export function buildGetOutSvg(): string {
  const p = toyId("sg", "out");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#FFE0B2", 220)}
    <defs>
      ${matteGrad(`${p}-coaster`, "#EFE6D8", "#D7C7B2", "#BBA78E")}
      ${matteGrad(`${p}-cork`, "#E5B98E", "#C48F5E", "#96663B")}
      ${matteGrad(`${p}-hair`, "#FFF2CE", "#F2CE7E", "#D1A249")}
      ${matteGrad(`${p}-dress`, "#FFFDF8", "#F4EAD8", "#DBCBB1")}
    </defs>

    ${toyGroundShadow(180, 224, 86, 14, p, "#D6A36A")}

    <g filter="url(#${p}-ao)">
      <ellipse cx="180" cy="216" rx="84" ry="15" fill="url(#${p}-coaster)" filter="url(#${p}-flock)" />
    </g>

    <g filter="url(#${p}-ao)">
      <path d="M 118 140 C 118 128, 128 124, 142 124 L 218 124 C 232 124, 242 128, 242 140 L 246 196 C 246 212, 230 220, 180 220 C 130 220, 114 212, 114 196 Z"
            fill="url(#${p}-clear-amber)" />
    </g>

    <g transform="translate(180, 108)">
      <g class="xx-bob" style="transform-origin: 0px 44px;">
        <ellipse cx="-26" cy="4" rx="18" ry="22" fill="url(#${p}-hair)" />
        <ellipse cx="26" cy="4" rx="18" ry="22" fill="url(#${p}-hair)" />
        <path d="M -22 14 L 22 14 L 26 54 L -26 54 Z" fill="url(#${p}-dress)" />
        <path d="M -14 16 Q 0 24 14 16" fill="none" stroke="#E8B878" stroke-width="2.4" stroke-linecap="round" />
        <g transform="translate(0, -14)" filter="url(#${p}-ao-sm)">
          ${figurineHeadBase(p, 0, 0, 32, 30)}
          ${figurineFeatures({ p, mood: "determined", irisTop: "#F2A84B", irisDeep: "#9C5519", mouth: "gentle-smile" })}
          <path d="M -33 -4 C -32 -26, -15 -34, 0 -33 C 15 -34, 32 -26, 33 -4 C 24 -15, 14 -14, 8 -5 C 2 -16, -6 -16, -12 -6 C -18 -15, -26 -14, -33 -4 Z"
                fill="url(#${p}-hair)" />
          <path d="M -12 -30 L -15 -43 L -5 -36 L 0 -46 L 5 -36 L 15 -43 L 12 -30 Z"
                fill="url(#${p}-clear-amber)" />
          ${resinSpecular("M -8 -36 L 0 -42 L 8 -36", 1.8, 0.85)}
        </g>
        <g transform="translate(52, -38) rotate(26)" filter="url(#${p}-ao-sm)">
          <rect x="-28" y="-12" width="56" height="18" rx="7" fill="url(#${p}-cork)" />
          <ellipse cx="0" cy="-12" rx="26" ry="5.5" fill="#F2CFA8" opacity="0.7" />
        </g>
      </g>
    </g>

    <g>
      <path d="M 118 142 L 242 142 L 246 196 C 246 212, 230 220, 180 220 C 130 220, 114 212, 114 196 Z"
            fill="url(#${p}-clear-amber)" opacity="0.62" />
      <rect x="116" y="128" width="128" height="15" rx="7.5" fill="#FFF2D6" opacity="0.72" />
      ${resinSpecular("M 130 152 L 130 198", 3.4, 0.78)}
      ${resinSpecular("M 228 156 L 230 192", 2.2, 0.56)}
      <circle cx="152" cy="186" r="7" fill="#FFF5D6" opacity="0.52" />
      <circle cx="206" cy="194" r="9" fill="#FFF5D6" opacity="0.46" />
      <circle cx="182" cy="172" r="5" fill="#FFF5D6" opacity="0.58" />
      <ellipse cx="146" cy="134" rx="10" ry="7.5" fill="url(#${p}-skin)" filter="url(#${p}-ao-sm)" />
      <ellipse cx="214" cy="134" rx="10" ry="7.5" fill="url(#${p}-skin)" filter="url(#${p}-ao-sm)" />
    </g>

    <g class="xx-pulse" style="transform-origin: 112px 72px;">
      ${toySparkle(112, 72, 6.5, "#FFD97D", 0.92)}
    </g>
    <g class="xx-pulse" style="transform-origin: 256px 96px; animation-delay: 0.4s;">
      ${toySparkle(256, 96, 5.5, "#FFF3C4", 0.9)}
    </g>
    `,
    "get out blind-box figurine popping open translucent amber glass jar",
  );
}

/* 6. get to — Lighthouse Voyager Edition */
export function buildGetToSvg(): string {
  const p = toyId("sg", "to");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#B6E2FF", 218)}
    <defs>
      ${matteGrad(`${p}-rock`, "#E5DCD0", "#C5B9A9", "#A29584")}
      ${matteGrad(`${p}-tower`, "#FFFDF8", "#EFE7D9", "#D6CBB8")}
      ${matteGrad(`${p}-red`, "#F89588", "#E36858", "#B94638")}
      ${matteGrad(`${p}-boat`, "#FFFFFF", "#F4EFE6", "#DCD3C4")}
      ${matteGrad(`${p}-beanie`, "#6D83B8", "#485E94", "#2E406E")}
      ${matteGrad(`${p}-hair`, "#7C5F52", "#5A4137", "#3D2A22")}
    </defs>

    ${toyGroundShadow(182, 224, 110, 15, p, "#7BB9E0")}

    <g filter="url(#${p}-ao)">
      <ellipse cx="180" cy="212" rx="112" ry="20" fill="url(#${p}-clear-blue)" />
      <path d="M 76 208 Q 108 194 140 206 Q 174 194 210 206 Q 248 194 284 208 C 272 224, 92 224, 76 208 Z"
            fill="url(#${p}-clear-blue)" />
      ${resinSpecular("M 96 206 Q 134 214 172 206", 2.8, 0.78)}
      ${resinSpecular("M 196 210 Q 232 216 266 208", 2.5, 0.7)}
    </g>

    <g filter="url(#${p}-ao)">
      <path d="M 226 212 C 228 184, 248 174, 272 174 C 296 174, 310 188, 312 212 Z" fill="url(#${p}-rock)" filter="url(#${p}-flock)" />
      <path d="M 254 178 L 262 96 L 284 96 L 292 178 Z" fill="url(#${p}-tower)" />
      <path d="M 257 148 L 289 148 L 287 128 L 259 128 Z" fill="url(#${p}-red)" />
      <path d="M 260 112 L 286 112 L 285 98 L 261 98 Z" fill="url(#${p}-red)" />
      <rect x="263" y="80" width="20" height="16" rx="4" fill="#FFF2B8" filter="url(#${p}-glow)" />
      <path d="M 258 82 L 273 64 L 288 82 Z" fill="url(#${p}-red)" />
    </g>

    <g transform="translate(148, 152)">
      <g class="xx-bob" style="transform-origin: 0px 44px;">
        <g transform="translate(-4, -22)">
          <path d="M -20 16 L 20 16 L 24 52 L -24 52 Z" fill="url(#${p}-boat)" filter="url(#${p}-ao-sm)" />
          <path d="M -21 28 L 21 28 M -22 39 L 22 39" stroke="#536B9E" stroke-width="4" />
          <path d="M -18 16 Q -38 14 -46 24 Q -36 30 -18 24 Z" fill="#FFFFFF" filter="url(#${p}-ao-sm)" />
          <path d="M 18 22 Q 36 22 44 16" stroke="url(#${p}-boat)" stroke-width="9" stroke-linecap="round" fill="none" />
          <circle cx="46" cy="16" r="5.5" fill="url(#${p}-skin)" />
          <g transform="translate(49, 20)">
            <g class="xx-sway" style="transform-origin: 0px 0px;">
              <rect x="-8" y="4" width="16" height="20" rx="5" fill="#FFE69A" filter="url(#${p}-glow)" />
              <rect x="-10" y="1" width="20" height="4.5" rx="2" fill="#B8833D" />
              <rect x="-10" y="23" width="20" height="4.5" rx="2" fill="#B8833D" />
              <circle cx="0" cy="14" r="4.5" fill="#FFFFFF" opacity="0.88" />
            </g>
          </g>
          <g transform="translate(0, -14)" filter="url(#${p}-ao-sm)">
            ${figurineHeadBase(p, 0, 0, 31, 29)}
            ${figurineFeatures({ p, mood: "curious", irisTop: "#54B5EA", irisDeep: "#22578F", gazeX: 2.0, mouth: "gentle-smile" })}
            <path d="M -31 -4 C -30 -24, -14 -31, 0 -30 C 14 -31, 30 -24, 31 -4 C 22 -14, 12 -13, 6 -5 C 0 -15, -7 -15, -13 -6 C -19 -14, -26 -13, -31 -4 Z"
                  fill="url(#${p}-hair)" />
            <path d="M -32 -12 C -30 -38, -14 -48, 0 -48 C 14 -48, 30 -38, 32 -12 Z" fill="url(#${p}-beanie)" />
            <rect x="-34" y="-17" width="68" height="12" rx="6" fill="url(#${p}-beanie)" />
            <circle cx="0" cy="-49" r="6" fill="url(#${p}-red)" />
          </g>
        </g>
        <g filter="url(#${p}-ao)">
          <path d="M -66 26 L 68 26 L 46 56 L -48 56 Z" fill="url(#${p}-boat)" />
          <path d="M -66 26 L -48 56 L 0 42 Z" fill="#EAE2D4" opacity="0.65" />
          <path d="M 68 26 L 46 56 L 0 42 Z" fill="#DDD3C2" opacity="0.58" />
        </g>
      </g>
    </g>
    `,
    "get to blind-box sailor figurine in paper boat arriving at lighthouse",
  );
}

/* 7. get back — Desert Aviator Edition */
export function buildGetBackSvg(): string {
  const p = toyId("sg", "back");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#F8D7B0", 218)}
    <defs>
      ${matteGrad(`${p}-dune`, "#F7E3C6", "#DFBA8E", "#BA9062")}
      ${matteGrad(`${p}-cloak`, "#FFF4E4", "#E8CCA9", "#C4A07A")}
      ${matteGrad(`${p}-hair`, "#E58B68", "#C16042", "#8E3E28")}
      ${matteGrad(`${p}-boot`, "#9E6D4E", "#754C33", "#4F311F")}
      ${matteLinear(`${p}-brass`, "#FFF2BD", "#E0AE52", "#9E7024")}
    </defs>

    ${toyGroundShadow(180, 224, 108, 15, p, "#C9A172")}

    <g filter="url(#${p}-ao)">
      <path d="M 218 208 C 218 148, 250 128, 276 134 C 296 138, 304 166, 304 208 L 284 208 C 284 176, 278 156, 266 154 C 252 152, 240 172, 240 208 Z"
            fill="url(#${p}-dune)" filter="url(#${p}-flock)" />
      <ellipse cx="180" cy="214" rx="112" ry="20" fill="url(#${p}-dune)" filter="url(#${p}-flock)" />
    </g>

    <g>
      <path d="M 210 104 C 286 64, 318 112, 270 148 C 234 172, 196 154, 208 116"
            fill="none" stroke="#F0B56E" stroke-width="6.5" stroke-linecap="round" opacity="0.45" />
      <path d="M 210 104 C 286 64, 318 112, 270 148 C 234 172, 196 154, 208 116"
            fill="none" stroke="#D97856" stroke-width="2.2" stroke-dasharray="6 7" stroke-linecap="round" opacity="0.72" />
    </g>

    <g transform="translate(246, 90)">
      <g class="xx-float" style="transform-origin: 0px 0px;">
        <path d="M -30 -10 C -6 -26, 22 -16, 30 10 C 21 17, 11 12, 4 1 C -3 -8, -16 -6, -28 4 C -34 1, -35 -6, -30 -10 Z"
              fill="url(#${p}-brass)" filter="url(#${p}-ao-sm)" />
        <path d="M -10 -14 Q 6 -12 16 2" fill="none" stroke="#E06D4F" stroke-width="4.2" stroke-linecap="round" opacity="0.78" />
        ${resinSpecular("M -22 -8 Q 2 -14 16 0", 2.4, 0.88)}
      </g>
    </g>

    <g transform="translate(148, 134)">
      <g class="xx-breathe" style="transform-origin: 0px 66px;">
        <path d="M -38 -18 C -50 2, -46 24, -22 26 L 22 22 C 36 16, 36 -4, 30 -18 Z" fill="url(#${p}-hair)" />
        <g filter="url(#${p}-ao-sm)">
          <rect x="-18" y="52" width="12" height="24" rx="6" fill="url(#${p}-boot)" />
          <rect x="6" y="52" width="12" height="24" rx="6" fill="url(#${p}-boot)" />
          <path d="M -20 14 C -38 30, -44 52, -32 58 L 24 54 C 30 46, 26 28, 18 14 Z" fill="url(#${p}-cloak)" />
          <path d="M -22 14 Q 0 24 22 14 Q 24 24 18 28 Q 0 34 -22 26 Z" fill="#D97856" />
          <path d="M 18 22 Q 38 4 54 -14" stroke="url(#${p}-cloak)" stroke-width="10" stroke-linecap="round" fill="none" />
          <circle cx="56" cy="-16" r="6.5" fill="url(#${p}-skin)" />
          <path d="M -18 24 Q -32 36 -28 46" stroke="url(#${p}-cloak)" stroke-width="9.5" stroke-linecap="round" fill="none" />
          <circle cx="-28" cy="48" r="6" fill="url(#${p}-skin)" />
        </g>
        <g transform="translate(0, -14)" filter="url(#${p}-ao-sm)">
          ${figurineHeadBase(p, 0, 0, 32, 30)}
          ${figurineFeatures({ p, mood: "determined", irisTop: "#4FD0A5", irisDeep: "#1F7A62", gazeX: 2.0, mouth: "gentle-smile" })}
          <path d="M -33 -4 C -33 -26, -15 -34, 0 -33 C 15 -34, 33 -26, 33 -4 C 24 -16, 13 -14, 7 -5 C 0 -16, -8 -16, -14 -6 C -21 -15, -27 -13, -33 -4 Z"
                fill="url(#${p}-hair)" />
          <path d="M -32 -16 Q 0 -24 32 -16" fill="none" stroke="#85563B" stroke-width="5.5" stroke-linecap="round" />
          <circle cx="-13" cy="-20" r="10.5" fill="url(#${p}-brass)" />
          <circle cx="13" cy="-20" r="10.5" fill="url(#${p}-brass)" />
          <circle cx="-13" cy="-20" r="7.2" fill="url(#${p}-clear-blue)" />
          <circle cx="13" cy="-20" r="7.2" fill="url(#${p}-clear-blue)" />
          <circle cx="-15.5" cy="-22.5" r="2.2" fill="#FFFFFF" opacity="0.88" />
          <circle cx="10.5" cy="-22.5" r="2.2" fill="#FFFFFF" opacity="0.88" />
        </g>
      </g>
    </g>
    `,
    "get back blind-box aviator figurine catching returning pearlescent boomerang",
  );
}

/* 8. get down — Mushroom Cloak Edition */
export function buildGetDownSvg(): string {
  const p = toyId("sg", "down");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#D7F0D3", 218)}
    <defs>
      ${matteGrad(`${p}-moss`, "#C7E4B6", "#8DBA7C", "#628E56")}
      ${matteGrad(`${p}-cap`, "#F78B80", "#DE5950", "#AA3631")}
      ${matteGrad(`${p}-gills`, "#FFFDF8", "#EFE6D8", "#D4C6B2")}
      ${matteGrad(`${p}-cloak`, "#FFF7EC", "#EAD9C4", "#C9B49B")}
      ${matteGrad(`${p}-hair`, "#7B5C4E", "#593F34", "#3B2820")}
    </defs>

    ${toyGroundShadow(180, 224, 102, 15, p, "#7BA672")}

    <g class="xx-sway" style="transform-origin: 180px 58px;">
      <path d="M 38 66 C 98 44, 178 44, 248 64 C 284 74, 314 64, 326 50"
            fill="none" stroke="url(#${p}-clear-blue)" stroke-width="10" stroke-linecap="round" opacity="0.72" />
      <path d="M 64 88 C 130 70, 206 72, 294 84"
            fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.78" />
    </g>

    <g filter="url(#${p}-ao)">
      <ellipse cx="180" cy="212" rx="102" ry="20" fill="url(#${p}-moss)" filter="url(#${p}-flock)" />
      <ellipse cx="112" cy="204" rx="16" ry="8" fill="#A6CE96" />
      <ellipse cx="250" cy="206" rx="14" ry="7" fill="#A6CE96" />
    </g>

    <g transform="translate(180, 156)">
      <g class="xx-breathe" style="transform-origin: 0px 48px;">
        <g filter="url(#${p}-ao-sm)">
          <ellipse cx="-20" cy="48" rx="13" ry="8" fill="#7D5442" />
          <ellipse cx="20" cy="48" rx="13" ry="8" fill="#7D5442" />
          <path d="M -36 16 C -42 36, -34 50, 0 50 C 34 50, 42 36, 36 16 Z" fill="url(#${p}-cloak)" />
          <circle cx="-14" cy="24" r="6.2" fill="url(#${p}-skin)" />
          <circle cx="14" cy="24" r="6.2" fill="url(#${p}-skin)" />
        </g>
        <g transform="translate(0, 0)" filter="url(#${p}-ao-sm)">
          ${figurineHeadBase(p, 0, 0, 31, 28.5)}
          ${figurineFeatures({ p, mood: "side-glance", irisTop: "#EFA954", irisDeep: "#9C5A1E", gazeX: -1.8, mouth: "pout" })}
          <path d="M -31 -4 C -30 -22, -14 -28, 0 -27 C 14 -28, 30 -22, 31 -4 C 22 -14, 12 -13, 6 -5 C 0 -14, -7 -14, -13 -6 C -19 -13, -25 -12, -31 -4 Z"
                fill="url(#${p}-hair)" />
        </g>
        <g transform="translate(0, -34)" filter="url(#${p}-ao)">
          <ellipse cx="0" cy="14" rx="64" ry="14" fill="url(#${p}-gills)" />
          <path d="M -70 12 C -72 -30, -36 -54, 0 -54 C 36 -54, 72 -30, 70 12 C 42 -6, -42 -6, -70 12 Z"
                fill="url(#${p}-cap)" />
          <ellipse cx="-38" cy="-20" rx="12" ry="9" transform="rotate(-16 -38 -20)" fill="#FFF8EC" opacity="0.94" />
          <ellipse cx="2" cy="-38" rx="14" ry="10" fill="#FFF8EC" opacity="0.95" />
          <ellipse cx="40" cy="-18" rx="11.5" ry="8.5" transform="rotate(14 40 -18)" fill="#FFF8EC" opacity="0.94" />
          <ellipse cx="-16" cy="-8" rx="7.5" ry="5.5" fill="#FFF8EC" opacity="0.86" />
          <ellipse cx="22" cy="-6" rx="7" ry="5" fill="#FFF8EC" opacity="0.86" />
          ${resinSpecular("M -44 -36 Q -18 -52 14 -50", 3.2, 0.36)}
        </g>
      </g>
    </g>
    `,
    "get down blind-box figurine crouching under giant polka-dot mushroom hood",
  );
}

/* 9. get together — Twin Campfire Hidden Edition */
export function buildGetTogetherSvg(): string {
  const p = toyId("sg", "together");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#FFD6AE", 218)}
    <defs>
      ${matteGrad(`${p}-stump`, "#DFC19E", "#B68E67", "#84603F")}
      ${matteGrad(`${p}-top`, "#F8EAD4", "#E5CCA8", "#C8A77E")}
      ${matteGrad(`${p}-hoodL`, "#CBEFE2", "#84CDB5", "#519F88")}
      ${matteGrad(`${p}-hairR`, "#FBD0D5", "#E8939E", "#BD6371")}
      ${matteGrad(`${p}-coatR`, "#FFF4E4", "#EBD5BA", "#C9AE8F")}
    </defs>

    ${toyGroundShadow(180, 224, 112, 16, p, "#C9966E")}

    <g filter="url(#${p}-ao)">
      <path d="M 76 196 L 284 196 L 278 218 C 278 228, 82 228, 82 218 Z" fill="url(#${p}-stump)" filter="url(#${p}-flock)" />
      <ellipse cx="180" cy="196" rx="104" ry="20" fill="url(#${p}-top)" />
      <ellipse cx="180" cy="196" rx="82" ry="13" fill="none" stroke="#D1B28A" stroke-width="1.4" opacity="0.55" />
    </g>

    <g transform="translate(122, 134)">
      <g class="xx-breathe" style="transform-origin: 0px 56px;">
        <g filter="url(#${p}-ao-sm)">
          <path d="M -20 16 C -26 36, -24 54, -8 58 L 16 58 C 24 52, 22 34, 18 16 Z" fill="url(#${p}-hoodL)" />
          <ellipse cx="18" cy="54" rx="10" ry="6.5" fill="#7D5C49" />
          <circle cx="24" cy="36" r="5.5" fill="url(#${p}-skin)" />
          <rect x="23" y="28" width="12" height="11" rx="3.5" fill="#FFFDF8" />
        </g>
        <g transform="translate(0, -10)" filter="url(#${p}-ao-sm)">
          <ellipse cx="0" cy="-2" rx="33" ry="31" fill="url(#${p}-hoodL)" />
          ${figurineHeadBase(p, 0, 2, 26, 24.5)}
          ${figurineFeatures({ p, mood: "serene-closed", mouth: "gentle-smile", scale: 0.84, cy: 2 })}
          <path d="M -25 -4 C -24 -20, -10 -25, 0 -24 C 10 -25, 24 -20, 25 -4 C 16 -12, 8 -11, 4 -4 C 0 -12, -6 -12, -10 -5 C -15 -11, -20 -10, -25 -4 Z"
                fill="#FFF5E6" />
        </g>
      </g>
    </g>

    <g transform="translate(238, 134)">
      <g class="xx-breathe" style="transform-origin: 0px 56px; animation-delay: 0.6s;">
        <ellipse cx="0" cy="-6" rx="34" ry="30" fill="url(#${p}-hairR)" />
        <g filter="url(#${p}-ao-sm)">
          <path d="M -18 16 C -22 34, -24 52, -16 58 L 8 58 C 24 54, 26 36, 20 16 Z" fill="url(#${p}-coatR)" />
          <ellipse cx="-18" cy="54" rx="10" ry="6.5" fill="#7D5C49" />
          <circle cx="-24" cy="36" r="5.5" fill="url(#${p}-skin)" />
          <rect x="-35" y="28" width="12" height="11" rx="3.5" fill="#FBE0D8" />
        </g>
        <g transform="translate(0, -10)" filter="url(#${p}-ao-sm)">
          ${figurineHeadBase(p, 0, 2, 26, 24.5)}
          ${figurineFeatures({ p, mood: "dreamy", irisTop: "#F29C6B", irisDeep: "#9C4A28", gazeX: -1.5, mouth: "gentle-smile", scale: 0.84, cy: 2 })}
          <path d="M -27 -2 C -26 -22, -12 -28, 0 -27 C 12 -28, 26 -22, 27 -2 C 18 -12, 10 -12, 5 -4 C 0 -13, -6 -13, -11 -5 C -16 -12, -21 -10, -27 -2 Z"
                fill="url(#${p}-hairR)" />
          ${toySparkle(16, -18, 5, "#FFE588", 0.96)}
        </g>
      </g>
    </g>

    <g transform="translate(180, 186)">
      <rect x="-24" y="4" width="48" height="8" rx="4" transform="rotate(-14)" fill="#8F6342" />
      <rect x="-24" y="4" width="48" height="8" rx="4" transform="rotate(14)" fill="#A4744F" />
      <g class="xx-pulse" style="transform-origin: 0px 0px;">
        <g filter="url(#${p}-glow)">
          <path d="M 0 -38 C 14 -24, 22 -8, 16 6 C 10 12, -10 12, -16 6 C -22 -8, -14 -24, 0 -38 Z"
                fill="url(#${p}-clear-amber)" />
          <path d="M 0 -24 C 8 -14, 11 -4, 7 4 C 3 8, -3 8, -7 4 C -11 -4, -8 -14, 0 -24 Z"
                fill="#FFF5C4" opacity="0.92" />
        </g>
      </g>
    </g>

    <g class="xx-float" style="transform-origin: 180px 106px;">
      ${toySparkle(180, 106, 6.5, "#FFE48A", 0.92)}
    </g>
    `,
    "get together twin blind-box figurines sharing campfire on cedar stump",
  );
}

/* 10. get along — Mint Seesaw Duo Edition */
export function buildGetAlongSvg(): string {
  const p = toyId("sg", "along");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#FFE1EC", 218)}
    <defs>
      ${matteGrad(`${p}-heart`, "#FFB6CA", "#EC7C9A", "#C45071")}
      ${matteGrad(`${p}-hoodA`, "#CBE6FF", "#87B9F0", "#5589C9")}
      ${matteGrad(`${p}-hairB`, "#FFE5B8", "#F2BD72", "#C98E42")}
      ${matteGrad(`${p}-dressB`, "#FFE4EB", "#F5B5C5", "#D4849A")}
    </defs>

    ${toyGroundShadow(180, 224, 106, 15, p, "#D89EB2")}

    <g filter="url(#${p}-ao)">
      <path d="M 180 218 C 150 200, 134 176, 150 162 C 162 152, 174 160, 180 170 C 186 160, 198 152, 210 162 C 226 176, 210 200, 180 218 Z"
            fill="url(#${p}-heart)" filter="url(#${p}-flock)" />
    </g>

    <g transform="translate(180, 166)">
      <g class="xx-sway" style="transform-origin: 0px 0px;">
        <g filter="url(#${p}-ao)">
          <rect x="-112" y="-8" width="224" height="16" rx="8" fill="url(#${p}-clear-mint)" />
          ${resinSpecular("M -96 -4 L 96 -4", 2.8, 0.78)}
        </g>

        <g transform="translate(-76, -34)">
          <g filter="url(#${p}-ao-sm)">
            <path d="M -16 8 L 16 8 L 18 32 L -18 32 Z" fill="url(#${p}-hoodA)" />
            <ellipse cx="14" cy="30" rx="8" ry="5.5" fill="#FFFDF8" />
          </g>
          <g transform="translate(0, -16)" filter="url(#${p}-ao-sm)">
            <ellipse cx="0" cy="-2" rx="30" ry="28" fill="url(#${p}-hoodA)" />
            ${figurineHeadBase(p, 0, 2, 24, 23)}
            ${figurineFeatures({ p, mood: "wink", irisTop: "#5BB6F5", irisDeep: "#2B5F9E", mouth: "gentle-smile", scale: 0.78, cy: 2 })}
            <path d="M -23 -3 C -22 -18, -10 -23, 0 -22 C 10 -23, 22 -18, 23 -3 C 15 -11, 7 -10, 3 -4 C 0 -11, -5 -11, -9 -4 C -14 -10, -19 -9, -23 -3 Z"
                  fill="#FFF8EC" />
          </g>
        </g>

        <g transform="translate(76, -34)">
          <g filter="url(#${p}-ao-sm)">
            <circle cx="-24" cy="-14" r="11" fill="url(#${p}-hairB)" />
            <circle cx="24" cy="-14" r="11" fill="url(#${p}-hairB)" />
            <path d="M -16 8 L 16 8 L 20 32 L -20 32 Z" fill="url(#${p}-dressB)" />
            <ellipse cx="-14" cy="30" rx="8" ry="5.5" fill="#FFFDF8" />
          </g>
          <g transform="translate(0, -16)" filter="url(#${p}-ao-sm)">
            ${figurineHeadBase(p, 0, 2, 24, 23)}
            ${figurineFeatures({ p, mood: "serene-closed", mouth: "gentle-smile", scale: 0.78, cy: 2 })}
            <path d="M -25 -3 C -24 -20, -11 -25, 0 -24 C 11 -25, 24 -20, 25 -3 C 16 -12, 8 -11, 4 -4 C 0 -12, -5 -12, -10 -5 C -15 -11, -20 -9, -25 -3 Z"
                  fill="url(#${p}-hairB)" />
          </g>
        </g>
      </g>
    </g>

    <g transform="translate(180, 74)">
      <g class="xx-float" style="transform-origin: 0px 0px;">
        <circle cx="0" cy="0" r="24" fill="#FFE6EE" opacity="0.52" />
        <path d="M 0 11 C -13 2, -18 -7, -11 -13 C -6 -17, -1 -13, 0 -9 C 1 -13, 6 -17, 11 -13 C 18 -7, 13 2, 0 11 Z"
              fill="url(#${p}-heart)" />
        ${resinSpecular("M -14 -12 A 18 18 0 0 1 -2 -18", 2.4, 0.85)}
      </g>
    </g>
    `,
    "get along two blind-box figurines balanced on translucent mint seesaw",
  );
}

/* 11. get over — Rainbow Prism Leap Edition */
export function buildGetOverSvg(): string {
  const p = toyId("sg", "over");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#E0D6FF", 218)}
    <defs>
      ${matteGrad(`${p}-cloud`, "#FFFFFF", "#F4EFE6", "#DCD3C5")}
      ${matteGrad(`${p}-visor`, "#FFAA98", "#EC7865", "#C24E3E")}
      ${matteGrad(`${p}-jacket`, "#DDD5FF", "#A797F2", "#7866C9")}
      ${matteGrad(`${p}-hair`, "#FFFFFF", "#F3EEF9", "#D7CFE6")}
      <linearGradient id="${p}-prism" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#FF9FB8" stop-opacity="0.72" />
        <stop offset="28%" stop-color="#FFE08A" stop-opacity="0.72" />
        <stop offset="56%" stop-color="#89E8C8" stop-opacity="0.72" />
        <stop offset="82%" stop-color="#88C8FF" stop-opacity="0.72" />
        <stop offset="100%" stop-color="#C0A2FF" stop-opacity="0.72" />
      </linearGradient>
    </defs>

    ${toyGroundShadow(180, 224, 108, 15, p, "#B5A8E0")}

    <g filter="url(#${p}-ao)">
      <path d="M 88 206 C 92 126, 268 126, 272 206"
            fill="none" stroke="url(#${p}-prism)" stroke-width="26" stroke-linecap="round" />
      ${resinSpecular("M 102 184 C 122 136, 238 136, 258 184", 3.2, 0.78)}
      <ellipse cx="92" cy="210" rx="40" ry="18" fill="url(#${p}-cloud)" />
      <ellipse cx="114" cy="204" rx="24" ry="15" fill="url(#${p}-cloud)" />
      <ellipse cx="268" cy="210" rx="40" ry="18" fill="url(#${p}-cloud)" />
      <ellipse cx="246" cy="204" rx="24" ry="15" fill="url(#${p}-cloud)" />
    </g>

    <g transform="translate(180, 96) rotate(-8)">
      <g class="xx-hop" style="transform-origin: 0px 40px;">
        <g transform="translate(0, 62)" filter="url(#${p}-ao-sm)">
          <rect x="-38" y="-6" width="76" height="12" rx="6" fill="url(#${p}-clear-mint)" />
          ${resinSpecular("M -28 -3 L 26 -3", 2.2, 0.85)}
          <circle cx="-22" cy="9" r="5" fill="#FF9E8A" />
          <circle cx="22" cy="9" r="5" fill="#FF9E8A" />
        </g>
        <path d="M -30 -18 C -48 -6, -54 14, -36 22 L 16 14 Z" fill="url(#${p}-hair)" />
        <g filter="url(#${p}-ao-sm)">
          <path d="M -12 36 L -18 58" stroke="#5D518A" stroke-width="9" stroke-linecap="round" />
          <path d="M 12 36 L 18 58" stroke="#5D518A" stroke-width="9" stroke-linecap="round" />
          <ellipse cx="-18" cy="59" rx="9" ry="5.5" fill="#FFFFFF" />
          <ellipse cx="18" cy="59" rx="9" ry="5.5" fill="#FFFFFF" />
          <path d="M -20 10 L 18 10 L 24 40 C 8 44, -14 44, -28 38 Z" fill="url(#${p}-jacket)" />
          <path d="M -18 16 Q -38 12 -46 4" stroke="url(#${p}-jacket)" stroke-width="9" stroke-linecap="round" fill="none" />
          <circle cx="-48" cy="3" r="5.8" fill="url(#${p}-skin)" />
          <path d="M 18 16 Q 38 18 46 10" stroke="url(#${p}-jacket)" stroke-width="9" stroke-linecap="round" fill="none" />
          <circle cx="48" cy="9" r="5.8" fill="url(#${p}-skin)" />
        </g>
        <g transform="translate(0, -16)" filter="url(#${p}-ao-sm)">
          ${figurineHeadBase(p, 0, 0, 30, 28)}
          ${figurineFeatures({ p, mood: "determined", irisTop: "#55CAF2", irisDeep: "#2560A3", gazeX: 1.5, mouth: "gentle-smile", scale: 0.94 })}
          <path d="M -30 -4 C -29 -23, -14 -30, 0 -29 C 14 -30, 29 -23, 30 -4 C 21 -14, 11 -13, 6 -5 C 0 -14, -7 -14, -12 -5 C -18 -13, -24 -12, -30 -4 Z"
                fill="url(#${p}-hair)" />
          <path d="M -30 -12 C -28 -36, -12 -44, 2 -44 C 18 -44, 30 -34, 30 -12 Z" fill="url(#${p}-visor)" />
          <path d="M -20 -14 C 6 -22, 34 -20, 44 -10 C 32 -6, 8 -8, -20 -14 Z" fill="url(#${p}-visor)" />
        </g>
      </g>
    </g>

    <g class="xx-pulse" style="transform-origin: 96px 86px;">
      ${toySparkle(96, 86, 6, "#FFE285", 0.92)}
    </g>
    <g class="xx-pulse" style="transform-origin: 268px 82px; animation-delay: 0.5s;">
      ${toySparkle(268, 82, 5.5, "#A4E6FF", 0.92)}
    </g>
    `,
    "get over blind-box figurine on translucent skateboard leaping over rainbow prism arch",
  );
}

/* 12. get lost — Ice Labyrinth Edition */
export function buildGetLostSvg(): string {
  const p = toyId("sg", "lost");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#CBE6FF", 218)}
    <defs>
      ${matteGrad(`${p}-hair`, "#F2F8FF", "#C4DBF5", "#8EB0D9")}
      ${matteGrad(`${p}-cloak`, "#E2E9FA", "#A7B9E2", "#7589BD")}
      ${matteLinear(`${p}-brass`, "#FFF1BA", "#DFAD50", "#9E7024")}
      <linearGradient id="${p}-ice" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#F0FAFF" stop-opacity="0.88" />
        <stop offset="50%" stop-color="#9BD3FA" stop-opacity="0.54" />
        <stop offset="100%" stop-color="#5FA1DF" stop-opacity="0.72" />
      </linearGradient>
    </defs>

    ${toyGroundShadow(180, 224, 112, 16, p, "#88B6DE")}

    <g filter="url(#${p}-ao)">
      <ellipse cx="180" cy="210" rx="112" ry="22" fill="url(#${p}-ice)" />
      <path d="M 88 198 C 94 176, 266 176, 272 198" fill="none" stroke="url(#${p}-ice)" stroke-width="14" stroke-linecap="round" />
      <path d="M 118 202 C 124 186, 236 186, 242 202" fill="none" stroke="#E5F6FF" stroke-width="8" stroke-linecap="round" opacity="0.7" />
    </g>

    <g transform="translate(180, 134)">
      <g class="xx-breathe" style="transform-origin: 0px 66px;">
        <ellipse cx="-26" cy="4" rx="18" ry="24" fill="url(#${p}-hair)" />
        <ellipse cx="26" cy="4" rx="18" ry="24" fill="url(#${p}-hair)" />
        <g filter="url(#${p}-ao-sm)">
          <rect x="-15" y="50" width="10" height="22" rx="5" fill="#6374A1" />
          <rect x="5" y="50" width="10" height="22" rx="5" fill="#6374A1" />
          <path d="M -22 14 C -30 34, -30 52, -16 56 L 16 56 C 30 52, 30 34, 22 14 Z" fill="url(#${p}-cloak)" />
          <path d="M -20 14 L 0 28 L 20 14 Z" fill="#FFFDF8" opacity="0.92" />
          <circle cx="-13" cy="34" r="5.8" fill="url(#${p}-skin)" />
          <circle cx="13" cy="34" r="5.8" fill="url(#${p}-skin)" />
          <g transform="translate(0, 34)">
            <circle cx="0" cy="0" r="11" fill="url(#${p}-brass)" />
            <circle cx="0" cy="0" r="8" fill="#FFFDF8" />
            <g class="xx-sway" style="transform-origin: 0px 0px;">
              <path d="M 0 -6 L 2.2 0 L 0 6 L -2.2 0 Z" fill="#E36858" />
              <circle cx="0" cy="0" r="1.6" fill="#3B4562" />
            </g>
          </g>
        </g>
        <g transform="translate(0, -14) rotate(-6)" filter="url(#${p}-ao-sm)">
          ${figurineHeadBase(p, 0, 0, 32, 30)}
          ${figurineFeatures({ p, mood: "dreamy", irisTop: "#6BB0F5", irisDeep: "#2A549E", gazeX: -1.4, mouth: "dot" })}
          <path d="M -33 -4 C -32 -26, -15 -34, 0 -33 C 15 -34, 32 -26, 33 -4 C 24 -15, 14 -14, 8 -5 C 2 -16, -6 -16, -12 -6 C -18 -15, -26 -14, -33 -4 Z"
                fill="url(#${p}-hair)" />
          <path d="M -29 -14 C -20 -36, 20 -36, 29 -14" fill="none" stroke="#E5F6FF" stroke-width="5.5" stroke-linecap="round" opacity="0.88" />
          ${toySparkle(18, -26, 5.5, "#FFFFFF", 0.95)}
        </g>
      </g>
    </g>

    <g>
      <path d="M 86 206 C 106 226, 152 228, 168 224" fill="none" stroke="url(#${p}-ice)" stroke-width="14" stroke-linecap="round" />
      <path d="M 196 224 C 218 228, 258 224, 274 206" fill="none" stroke="url(#${p}-ice)" stroke-width="14" stroke-linecap="round" />
      ${resinSpecular("M 98 208 Q 130 220 160 219", 2.8, 0.82)}
      ${resinSpecular("M 204 219 Q 238 220 264 208", 2.8, 0.82)}
    </g>

    <g transform="translate(232, 62)">
      <g class="xx-float" style="transform-origin: 0px 0px;">
        <circle cx="0" cy="0" r="20" fill="url(#${p}-pearl)" opacity="0.72" filter="url(#${p}-ao-sm)" />
        <path d="M -5 -6 C -5 -12, 5 -12, 5 -6 C 5 -2, 0 -1, 0 3" fill="none" stroke="#4D6398" stroke-width="2.8" stroke-linecap="round" />
        <circle cx="0" cy="8.5" r="1.8" fill="#4D6398" />
        ${resinSpecular("M -12 -10 A 14 14 0 0 1 -2 -15", 2.2, 0.85)}
      </g>
    </g>
    `,
    "get lost blind-box figurine with brass compass inside frosted ice-blue maze",
  );
}

export const SUMI_GET_ART_BUILDERS: Record<string, () => string> = {
  "get-up": buildGetUpSvg,
  "get-on": buildGetOnSvg,
  "get-off": buildGetOffSvg,
  "get-in": buildGetInSvg,
  "get-out": buildGetOutSvg,
  "get-to": buildGetToSvg,
  "get-back": buildGetBackSvg,
  "get-down": buildGetDownSvg,
  "get-together": buildGetTogetherSvg,
  "get-along": buildGetAlongSvg,
  "get-over": buildGetOverSvg,
  "get-lost": buildGetLostSvg,
};
