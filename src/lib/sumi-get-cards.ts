/* ============================================================================
   12 Bespoke Blind-Box Humanoid Art-Toy SVG Cards — "get" Phrasal Verb Pack (v3)
   Studio-Sculpted Sumi / Pop Mart Collectible Vinyl Aesthetic

   Zero external raster assets · Zero WebGL · 100% procedural SVG + CSS
   - Monumental 1:1.8 collectible vinyl proportion (fills 76–84% canvas height)
   - 12 completely distinct poses, sculpted hairstyles/headpieces, outfits & plinths
   - Restrained 65/25/10 editorial matte-ivory + Morandi + translucent resin palettes
   ============================================================================ */

import {
  matteGrad,
  matteLinear,
  resinSpecular,
  sculptedCreamBangs,
  sculptedFace,
  toyGroundShadow,
  toyId,
  toySparkle,
  toyStudioStage,
  toySvgDoc,
} from "./sumi-toy-engine";

/* ============================================================================
   1. get up — Morning Crescent Moon & Pajama Wake-Up Stretch Edition
   ============================================================================ */
export function buildGetUpSvg(): string {
  const p = toyId("sg", "up");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#FFE6A2", 226)}
    <defs>
      ${matteGrad(`${p}-moon`, "#FFF7C2", "#F6D458", "#CFA028", "#E6C65B", "28%", "20%")}
      ${matteGrad(`${p}-cloud`, "#FFFFFF", "#F6F0E8", "#D3C7BA", "#E8DFD5", "32%", "22%")}
      ${matteGrad(`${p}-blue`, "#BDD7FA", "#85AEEB", "#597FC0", "#85ABE4", "30%", "22%")}
      ${matteGrad(`${p}-wood`, "#BC8B65", "#8E6040", "#623F27", "#845A3C", "32%", "24%")}
      <radialGradient id="${p}-lamp" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#FFFDE0" />
        <stop offset="55%" stop-color="#FFE07A" />
        <stop offset="100%" stop-color="#E4A032" />
      </radialGradient>
      <clipPath id="${p}-pjclip">
        <path d="M -28 2 C -38 22, -34 50, -14 60 L 30 56 C 44 44, 44 18, 28 0 Z" />
      </clipPath>
    </defs>

    ${toyGroundShadow(180, 230, 102, 12, p, "#E2D2AF")}

    <!-- Monumental Butter-Cream Crescent Moon -->
    <g filter="url(#${p}-ao)">
      <path d="M 96 72
               C 66 112, 72 184, 120 214
               C 172 246, 250 230, 276 174
               C 298 130, 280 68, 240 36
               C 256 72, 254 126, 224 160
               C 190 198, 130 190, 104 142
               C 92 120, 92 94, 96 72 Z"
            fill="url(#${p}-moon)" />
      <path d="M 90 108 C 84 150, 104 196, 146 216" fill="none" stroke="#FFFCE4" stroke-width="4.2" stroke-linecap="round" opacity="0.54" />
      <path d="M 224 32 C 234 28, 248 30, 258 38 C 248 48, 234 48, 224 42 Z" fill="url(#${p}-moon)" filter="url(#${p}-ao-sm)" />
    </g>

    <!-- Hanging miniature warm-walnut glowing lantern -->
    <g transform="translate(240, 44)">
      <g class="xx-sway" style="transform-origin: 0px 0px;">
      <path d="M 0 0 L 0 18" stroke="#754E33" stroke-width="3.4" stroke-linecap="round" />
      <circle cx="0" cy="18" r="4.2" fill="url(#${p}-wood)" />
      <g filter="url(#${p}-ao-sm)">
        <circle cx="0" cy="40" r="24" fill="#FFE482" opacity="0.36" filter="url(#${p}-blur-md)" />
        <path d="M -22 30 L 0 16 L 22 30 Z" fill="url(#${p}-wood)" />
        <path d="M -17 30 L 17 30 L 12 56 L -12 56 Z" fill="url(#${p}-wood)" />
        <path d="M -11 33 L 11 33 L 8 52 L -8 52 Z" fill="url(#${p}-lamp)" />
        <line x1="0" y1="32" x2="0" y2="54" stroke="#754E33" stroke-width="2.5" />
      </g>
    </g>
    </g>

    <!-- Back multi-puff cloud cushion (right) -->
    <g filter="url(#${p}-ao)">
      <path d="M 214 224 C 198 224, 194 202, 208 190 C 216 172, 242 164, 258 178 C 278 174, 294 194, 286 214 C 278 228, 244 230, 214 224 Z"
            fill="url(#${p}-cloud)" />
    </g>

    <!-- HERO FIGURINE: Joyful morning stretch UP out of crescent moon -->
    <g transform="translate(152, 128)">
      <g class="xx-breathe" style="transform-origin: 0px 76px;">
      <ellipse cx="6" cy="64" rx="48" ry="18" fill="#A67A1E" opacity="0.24" filter="url(#${p}-blur-md)" />

      <!-- Back leg & striped bootie -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M 10 44 C 28 44, 46 52, 50 66 C 52 76, 36 82, 22 76 C 10 70, 2 56, 10 44 Z" fill="url(#${p}-skin-deep)" />
        <path d="M 32 54 C 48 52, 58 64, 54 74 C 50 82, 32 80, 28 72 Z" fill="url(#${p}-blue)" />
        <ellipse cx="34" cy="63" rx="6.5" ry="11" transform="rotate(18 34 63)" fill="url(#${p}-cloud)" />
      </g>

      <!-- Plump striped pajama torso -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -28 2 C -38 22, -34 50, -14 60 L 30 56 C 44 44, 44 18, 28 0 Z" fill="url(#${p}-cloud)" />
        <g clip-path="url(#${p}-pjclip)">
          <path d="M -40 12 L 10 66 M -22 2 L 28 58 M -4 -6 L 44 48 M 14 -8 L 54 36"
                stroke="url(#${p}-blue)" stroke-width="11.5" stroke-linecap="round" opacity="0.94" />
          <ellipse cx="14" cy="50" rx="36" ry="18" fill="#5D749E" opacity="0.26" filter="url(#${p}-blur-md)" />
        </g>
        <ellipse cx="-2" cy="8" rx="24" ry="10" fill="#7D6252" opacity="0.28" filter="url(#${p}-blur-sm)" />
      </g>

      <!-- Front arm stretching CLEARLY UP & OUT-LEFT -->
      <g transform="translate(-32, 6)" filter="url(#${p}-ao-sm)">
        <path d="M 10 8 C -10 2, -32 -14, -36 -34 C -38 -44, -22 -48, -14 -34 C -6 -20, 6 -6, 16 2 Z"
              fill="url(#${p}-blue)" />
        <ellipse cx="-28" cy="-34" rx="13" ry="8" transform="rotate(-18 -28 -34)" fill="url(#${p}-cloud)" />
        <path d="M -30 -38 C -36 -52, -46 -54, -50 -44 C -52 -36, -42 -28, -32 -30 Z" fill="url(#${p}-skin)" />
      </g>

      <!-- Sheer pearlescent morning cloud-blanket slipping off lap -->
      <path d="M -36 38 C -16 32, 18 34, 40 46 C 50 52, 46 68, 26 70 C 4 72, -26 68, -40 56 C -48 50, -46 41, -36 38 Z"
            fill="url(#${p}-pearl)" opacity="0.56" />
      ${resinSpecular("M -24 44 Q 4 40 28 48", 2.6, 0.76)}

      <!-- MONUMENTAL SCULPTED HEAD + STAR NIGHTCAP -->
      <g transform="translate(-2, -38) rotate(-6)" filter="url(#${p}-ao-sm)">
        <path d="M -46 -10 C -50 -52, -12 -72, 26 -60 C 56 -50, 68 -16, 60 14 C 54 26, 38 24, 36 10 C 32 -8, 18 -16, -46 -10 Z"
              fill="url(#${p}-blue)" />
        <path d="M -4 -58 L 1 -48 L 12 -47 L 4 -40 L 6 -29 L -4 -35 L -14 -29 L -12 -40 L -20 -47 L -9 -48 Z"
              fill="url(#${p}-moon)" />
        <path d="M 34 -42 L 38 -34 L 46 -33 L 40 -27 L 42 -19 L 34 -23 L 26 -19 L 28 -27 L 22 -33 L 30 -34 Z"
              fill="url(#${p}-moon)" opacity="0.94" />
        <circle cx="52" cy="16" r="15" fill="url(#${p}-cloud)" filter="url(#${p}-ao-sm)" />

        ${sculptedFace({
          p,
          cx: 0,
          cy: 6,
          rx: 43,
          ry: 36,
          mood: "serene-closed",
          eyeStyle: "serene-closed",
          closedVariant: "feathered-3",
          lashColor: "#634328",
          mouth: "serene-smile",
          turnX: 2,
        })}
        ${sculptedCreamBangs(p, 0, -4, 0.98, `${p}-hair-butter`, "wispy-buns")}
        <path d="M -48 -14 C -34 -38, 26 -40, 46 -16 C 36 -26, 16 -30, -2 -28 C -22 -26, -38 -22, -48 -14 Z"
              fill="url(#${p}-cloud)" opacity="0.92" />
      </g>
    </g>
    </g>

    <!-- Front sculptural cloud cushion (left) -->
    <g filter="url(#${p}-ao)">
      <path d="M 70 216 C 60 194, 80 168, 108 172 C 126 168, 156 184, 156 208 C 156 226, 130 234, 102 230 C 84 228, 76 224, 70 216 Z"
            fill="url(#${p}-cloud)" />
      <path d="M 86 184 Q 110 176 134 188" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity="0.74" />
    </g>

    ${toySparkle(64, 68, 4.4, "#F6D468", 0.88)}
    ${toySparkle(286, 88, 3.8, "#F6D468", 0.80)}
    `,
    "get up blind-box figurine stretching upward on a butter-cream crescent moon",
  );
}

/* ============================================================================
   2. get on — Caramel Beret Commuter Stepping ONTO Vintage Coral Tram
   Palette: 60% matte cream/ivory · 25% muted coral-terracotta · 15% caramel & brass
   ============================================================================ */
export function buildGetOnSvg(): string {
  const p = toyId("sg", "on");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#F7D9C6", 226)}
    <defs>
      ${matteGrad(`${p}-tram`, "#F4A488", "#DE7658", "#AE4D34", "#CE6A4E", "30%", "20%")}
      ${matteGrad(`${p}-cream`, "#FFFFFF", "#F4ECE0", "#D1C3B0", "#E5DACB", "30%", "22%")}
      ${matteGrad(`${p}-beret`, "#E2B588", "#C28B5B", "#8F5E34", "#B27D4E", "30%", "22%")}
      ${matteGrad(`${p}-boot`, "#C29166", "#9A6940", "#6B4424", "#8D5E38", "32%", "22%")}
      ${matteGrad(`${p}-brass`, "#FBE4A8", "#D6A854", "#98702C", "#C29446")}
      ${matteGrad(`${p}-plinth`, "#FAF4EC", "#E8DDD0", "#C8B9A6", "#DDD0C0", "32%", "22%")}
    </defs>

    ${toyGroundShadow(184, 232, 114, 12, p, "#DECFC0")}

    <!-- Sculpted Matte-Sandstone Station Platform Base -->
    <g filter="url(#${p}-ao)">
      <path d="M 62 218 C 56 206, 70 194, 96 194 L 270 194 C 296 194, 306 208, 298 220 C 290 232, 240 236, 180 236 C 118 236, 70 230, 62 218 Z"
            fill="url(#${p}-plinth)" />
    </g>

    <!-- Sculpted Miniature Coral-Terracotta Vintage Tram Boarding Door (right) -->
    <g transform="translate(206, 76)" filter="url(#${p}-ao)">
      <!-- Rounded matte-vinyl tram cabin -->
      <path d="M 10 20 C 10 6, 22 0, 38 0 L 82 0 C 96 0, 104 10, 104 24 L 104 128 C 104 138, 96 144, 84 144 L 22 144 C 12 144, 10 136, 10 126 Z"
            fill="url(#${p}-tram)" />
      <!-- Cream upper cabin band -->
      <path d="M 10 20 C 10 8, 22 0, 38 0 L 82 0 C 96 0, 104 10, 104 24 L 104 66 L 10 66 Z"
            fill="url(#${p}-cream)" />
      <!-- Rounded frosted tram window -->
      <rect x="46" y="18" width="44" height="36" rx="12" fill="url(#${p}-frost-blue)" stroke="#FFFFFF" stroke-width="1.6" />
      ${resinSpecular("M 54 26 L 68 26", 2.4, 0.85)}
      <!-- Cozy recessed open doorway -->
      <rect x="16" y="16" width="24" height="114" rx="10" fill="#7D4938" opacity="0.28" />
      <!-- Protruding sculpted cream boarding step (the target of "get on"!) -->
      <rect x="-12" y="114" width="54" height="18" rx="9" fill="url(#${p}-cream)" filter="url(#${p}-ao-sm)" />
      <path d="M -4 118 L 34 118" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity="0.74" />
      <!-- Brushed brass boarding handrail -->
      <path d="M 16 62 L 8 62 C 4 62, 4 66, 4 70 L 4 106 C 4 110, 8 112, 14 112"
            fill="none" stroke="url(#${p}-brass)" stroke-width="5.2" stroke-linecap="round" />
    </g>

    <!-- HERO FIGURINE: 3/4 Stepping UP onto the tram boarding step! -->
    <g transform="translate(148, 133)">
      <g class="xx-breathe" style="transform-origin: 0px 80px;">
      <!-- Sweeping floppy cream hair lock behind left shoulder -->
      <path d="M -28 -26 C -54 -14, -70 10, -60 36 C -52 50, -30 48, -22 30 C -16 14, -16 -6, -28 -26 Z"
            fill="url(#${p}-hair-caramel-back)" filter="url(#${p}-ao-sm)" />

      <!-- Back pushing-off leg (planted on platform) -->
      <g transform="translate(-14, 62) rotate(10)" filter="url(#${p}-ao-sm)">
        <path d="M -11 -6 L 11 -6 L 10 24 L -10 24 Z" fill="url(#${p}-skin-deep)" />
        <path d="M -14 18 C -14 12, 14 12, 15 18 L 22 36 C 24 44, -12 46, -16 36 Z" fill="url(#${p}-boot)" />
      </g>

      <!-- Front leg LIFTED HIGH stepping firmly ONTO the tram step! -->
      <g transform="translate(26, 48) rotate(-24)" filter="url(#${p}-ao-sm)">
        <path d="M -11 -6 L 11 -6 L 11 24 L -11 24 Z" fill="url(#${p}-skin)" />
        <path d="M -14 16 C -14 10, 16 10, 17 16 L 26 34 C 28 42, -10 44, -16 34 Z" fill="url(#${p}-boot)" />
        <path d="M -10 17 Q 2 14 13 17" fill="none" stroke="#E2B992" stroke-width="2.2" stroke-linecap="round" opacity="0.65" />
      </g>

      <!-- Cream sculpted commuter knit tunic -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -24 2 C -36 22, -38 48, -28 60 C -10 68, 24 66, 36 54 C 42 42, 34 18, 20 2 Z"
              fill="url(#${p}-cream)" />
        <!-- Soft coral pleated collar -->
        <path d="M -18 4 Q 0 18 18 4 C 14 16, -14 16, -18 4 Z" fill="url(#${p}-tram)" opacity="0.88" />
        <!-- Caramel crossbody satchel strap + plump mini satchel -->
        <path d="M -18 6 Q 2 28 24 46" fill="none" stroke="#9A6940" stroke-width="4.5" stroke-linecap="round" />
        <rect x="12" y="34" width="24" height="20" rx="7" transform="rotate(-8 24 44)" fill="url(#${p}-beret)" filter="url(#${p}-ao-sm)" />
        <circle cx="24" cy="44" r="2.6" fill="url(#${p}-brass)" />
        <ellipse cx="0" cy="8" rx="22" ry="8" fill="#9E8976" opacity="0.24" filter="url(#${p}-blur-sm)" />
      </g>

      <!-- Back balancing arm -->
      <g transform="translate(-30, 22) rotate(18)" filter="url(#${p}-ao-sm)">
        <path d="M 8 -9 C -8 -10, -24 -4, -28 6 C -30 14, -20 20, -6 16 L 10 10 Z" fill="url(#${p}-cream)" />
        <circle cx="-28" cy="10" r="8.5" fill="url(#${p}-skin)" />
      </g>

      <!-- Front arm reaching forward to grip the brass tram handrail! -->
      <g transform="translate(26, 20) rotate(-14)" filter="url(#${p}-ao-sm)">
        <path d="M -8 -9 C 10 -10, 30 -6, 36 4 C 38 12, 26 20, 10 16 L -8 10 Z" fill="url(#${p}-cream)" />
        <circle cx="38" cy="6" r="9.5" fill="url(#${p}-skin)" />
      </g>

      <!-- MONUMENTAL SCULPTED HEAD + TILTED CARAMEL BERET -->
      <g transform="translate(-2, -36) rotate(4)" filter="url(#${p}-ao-sm)">
        <ellipse cx="0" cy="-10" rx="48" ry="44" fill="url(#${p}-hair-caramel)" />

        ${sculptedFace({
          p,
          cx: 0,
          cy: 8,
          rx: 44,
          ry: 36,
          mood: "side-right",
          eyeStyle: "round-doe",
          lashColor: "#4E2E1D",
          irisDeep: "#8F4F12",
          irisMid: "#E29B34",
          irisGlow: "#FFF0AE",
          sparkle: "pearl-duo",
          mouth: "serene-smile",
          turnX: 4,
        })}

        ${sculptedCreamBangs(p, 0, -4, 1.0, `${p}-hair-caramel`, "bob-curve")}

        <!-- Plump sculpted caramel beret tilted rakishly -->
        <g transform="translate(-6, -42) rotate(-12)" filter="url(#${p}-ao-sm)">
          <path d="M -52 12 C -58 -14, -24 -32, 12 -30 C 46 -28, 62 -8, 52 14 C 38 24, -36 24, -52 12 Z"
                fill="url(#${p}-beret)" />
          <!-- Cute beret stem -->
          <path d="M 4 -28 Q 8 -38 14 -36" fill="none" stroke="#8F5E34" stroke-width="4.5" stroke-linecap="round" />
          <path d="M -28 -14 Q 0 -26 30 -16" fill="none" stroke="#F4D3AF" stroke-width="3.2" stroke-linecap="round" opacity="0.58" />
        </g>
      </g>
    </g>
    </g>
    `,
    "get on blind-box figurine in a caramel beret stepping up onto a vintage coral tram",
  );
}

/* ============================================================================
   3. get off — Lotus-Leaf Raincoat Leaping into Crystal Water Splash Edition
   ============================================================================ */
export function buildGetOffSvg(): string {
  const p = toyId("sg", "off");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#D0EBFF", 226)}
    <defs>
      ${matteGrad(`${p}-leaf`, "#BCE686", "#7FB952", "#4C832C", "#6EA744", "30%", "20%")}
      ${matteGrad(`${p}-leaf-in`, "#689E40", "#4A7A2A", "#355C1D", "#4E802E", "40%", "30%")}
      ${matteGrad(`${p}-coat`, "#FFD4B4", "#F69B66", "#D46D38", "#EA8B56", "30%", "22%")}
      ${matteGrad(`${p}-boot`, "#FFF3B0", "#F7D862", "#CFA82E", "#E6C856", "30%", "22%")}
      ${matteGrad(`${p}-step`, "#FFFDF8", "#EDE3D4", "#C9B9A4", "#DFD3C2", "26%", "18%")}
      ${matteGrad(`${p}-terra`, "#E8A084", "#CA7355", "#9B4E36", "#BC6A4E", "30%", "22%")}
      ${matteGrad(`${p}-drop`, "#A2D6FF", "#54A4EB", "#3277BF", "#62ACEE")}
    </defs>

    ${toyGroundShadow(204, 232, 88, 11, p, "#C5E0F6", "#4FA6F2")}
    ${toyGroundShadow(84, 224, 40, 8, p, "#DBD0C0")}

    <!-- Compact Sculpted Vintage Tram Step (left) -->
    <g filter="url(#${p}-ao)">
      <path d="M 44 162 C 44 150, 54 142, 66 142 L 108 142 C 118 142, 124 150, 124 160 L 124 214 C 124 222, 116 226, 106 226 L 58 226 C 48 226, 44 220, 44 212 Z"
            fill="url(#${p}-step)" />
      <path d="M 44 168 L 124 168 L 124 182 L 44 182 Z" fill="url(#${p}-terra)" opacity="0.92" />
      <rect x="60" y="196" width="72" height="16" rx="8" fill="url(#${p}-step)" filter="url(#${p}-ao-sm)" />
      <path d="M 68 200 L 124 200" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.72" />
    </g>

    <!-- Back layer of Crystal Cobalt Water Splash -->
    <path d="M 140 212 C 136 190, 152 180, 164 196 C 178 206, 224 206, 242 190 C 258 176, 276 190, 270 212 C 260 228, 154 230, 140 212 Z"
          fill="url(#${p}-clear-blue)" opacity="0.68" />

    <!-- HERO FIGURINE: Dynamic 3/4 Mid-Leap OFF step into water splash (nudged +7px down for top breathing room) -->
    <g transform="translate(194, 127) scale(0.96)">
      <g class="xx-float" style="transform-origin: 0px 84px;">
      <path d="M 30 -26 C 56 -14, 72 12, 62 38 C 54 52, 32 50, 24 32 C 18 16, 18 -4, 30 -26 Z"
            fill="url(#${p}-hair-milktea-back)" filter="url(#${p}-ao-sm)" />

      <!-- Back leg kicked energetically backward off the step -->
      <g transform="translate(-30, 56) rotate(32)" filter="url(#${p}-ao-sm)">
        <path d="M -13 -8 L 13 -8 L 11 26 L -11 26 Z" fill="url(#${p}-skin-deep)" />
        <path d="M -16 18 C -17 12, 15 12, 16 18 L 17 38 C 17 48, -24 50, -30 40 C -34 32, -24 24, -16 24 Z"
              fill="url(#${p}-boot)" />
        <path d="M -12 18 Q 0 15 12 18" fill="none" stroke="#FFFAD8" stroke-width="2.6" stroke-linecap="round" opacity="0.72" />
      </g>

      <!-- Front leg landing firmly INTO the water splash -->
      <g transform="translate(12, 62) rotate(-6)" filter="url(#${p}-ao-sm)">
        <path d="M -13 -8 L 13 -8 L 12 28 L -12 28 Z" fill="url(#${p}-skin)" />
        <path d="M -16 20 C -17 14, 17 14, 17 20 L 19 40 C 19 48, -20 50, -26 40 C -28 32, -20 26, -16 26 Z"
              fill="url(#${p}-boot)" />
        <path d="M -12 20 Q 2 17 14 20" fill="none" stroke="#FFFAD8" stroke-width="2.6" stroke-linecap="round" opacity="0.74" />
      </g>

      <!-- Outstretched balance arm (left) -->
      <g transform="translate(-34, 22) rotate(12)" filter="url(#${p}-ao-sm)">
        <path d="M 10 -11 C -8 -13, -28 -9, -34 2 C -36 11, -26 20, -10 18 L 14 13 Z" fill="url(#${p}-coat)" />
        <rect x="-34" y="-7" width="9" height="24" rx="4.5" fill="url(#${p}-cream-hair)" />
        <path d="M -34 -3 C -46 -12, -52 -5, -48 4 C -54 9, -50 18, -40 16 L -32 13 Z" fill="url(#${p}-skin)" />
      </g>

      <!-- Flared Soft-Apricot Raincoat Torso -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -24 2 C -38 22, -46 48, -40 60 C -24 72, 28 72, 44 58 C 48 46, 36 20, 22 2 Z"
              fill="url(#${p}-coat)" />
        <path d="M -28 54 C -28 44, -18 35, -15 35 C -12 35, -15 50, -19 56 C -23 60, -28 58, -28 54 Z" fill="url(#${p}-drop)" />
        <path d="M -9 58 C -9 45, -2 35, 0 35 C 2 35, 7 47, 5 58 C 3 64, -9 64, -9 58 Z" fill="url(#${p}-drop)" />
        <path d="M 13 56 C 13 45, 17 35, 20 35 C 23 35, 28 45, 26 56 C 24 62, 13 62, 13 56 Z" fill="url(#${p}-drop)" />
        <ellipse cx="0" cy="8" rx="24" ry="9" fill="#A64E28" opacity="0.28" filter="url(#${p}-blur-sm)" />
      </g>

      <!-- Front arm holding closed miniature apricot umbrella -->
      <g transform="translate(28, 24) rotate(-26)" filter="url(#${p}-ao-sm)">
        <path d="M -10 -11 C 8 -11, 28 -2, 34 11 C 34 20, 24 26, 8 20 L -10 11 Z" fill="url(#${p}-coat)" />
        <rect x="26" y="0" width="9" height="24" rx="4.5" transform="rotate(14 30 12)" fill="url(#${p}-cream-hair)" />
        <circle cx="37" cy="15" r="10.5" fill="url(#${p}-skin)" />
      </g>
      <g transform="translate(60, 56) rotate(-14)" filter="url(#${p}-ao-sm)">
        <path d="M -6 -10 C -6 -21, 6 -21, 6 -10 L 6 6" fill="none" stroke="#EEAE20" stroke-width="4.4" stroke-linecap="round" />
        <path d="M -5 4 L 17 4 L 11 44 L 2 44 Z" fill="url(#${p}-coat)" />
      </g>

      <!-- MONUMENTAL SCULPTED HEAD + DRAMATIC SWOOPING LOTUS-LEAF HAT -->
      <g transform="translate(-4, -36) rotate(-4)" filter="url(#${p}-ao-sm)">
        <path d="M -68 -24 C -46 -6, 36 -4, 68 -8 C 52 8, -42 10, -68 -24 Z" fill="url(#${p}-leaf-in)" />
        <ellipse cx="0" cy="-10" rx="48" ry="44" fill="url(#${p}-hair-milktea)" />

        ${sculptedFace({
          p,
          cx: 0,
          cy: 6,
          rx: 44,
          ry: 37,
          mood: "sparkle",
          eyeStyle: "round-doe",
          lashColor: "#4F3628",
          irisDeep: "#1F6B4A",
          irisMid: "#52B87A",
          irisGlow: "#D2FFE0",
          sparkle: "star4",
          mouth: "soft-pout",
          turnX: -2,
        })}
        ${sculptedCreamBangs(p, 0, -4, 1.0, `${p}-hair-milktea`, "side-sweep")}

        <g filter="url(#${p}-ao-sm)">
          <path d="M -72 -38
                   C -64 -58, -16 -82, 26 -70
                   C 58 -60, 74 -24, 72 -6
                   C 56 -2, 44 -4, 34 -18
                   L 24 -34 L 12 -14
                   C -10 -18, -32 -28, -50 -20
                   C -62 -16, -74 -24, -72 -38 Z"
                fill="url(#${p}-leaf)" />
          <path d="M 4 -70 C -12 -50, -28 -36, -54 -26" fill="none" stroke="#5E983A" stroke-width="2.6" stroke-linecap="round" opacity="0.60" />
          <path d="M 8 -68 C 20 -50, 36 -34, 58 -14" fill="none" stroke="#5E983A" stroke-width="2.6" stroke-linecap="round" opacity="0.60" />
          <path d="M -18 -58 Q 10 -70 38 -54" fill="none" stroke="#DEF7B6" stroke-width="3.6" stroke-linecap="round" opacity="0.62" />
        </g>
      </g>
    </g>
    </g>

    <!-- Front Sculptural Crystal Cobalt-Blue Water Splash -->
    <g filter="url(#${p}-ao-sm)">
      <path d="M 130 198
               C 138 228, 174 238, 214 236
               C 250 234, 280 218, 292 188
               C 282 186, 276 202, 264 206
               C 252 210, 246 192, 234 188
               C 224 196, 224 214, 206 216
               C 186 218, 174 206, 162 204
               C 150 202, 140 188, 130 198 Z"
            fill="url(#${p}-clear-blue)" stroke="#B6E4FF" stroke-width="1.8" />
      <path d="M 150 220 Q 206 232 268 216" fill="none" stroke="#1860B8" stroke-width="3.6" stroke-linecap="round" opacity="0.46" />
      ${resinSpecular("M 146 210 Q 178 224 216 222", 3.0, 0.88)}
      ${resinSpecular("M 236 218 Q 266 214 284 194", 2.6, 0.86)}
      <circle cx="128" cy="182" r="4.8" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-width="1.1" />
      <circle cx="296" cy="176" r="4.0" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-width="1.1" />
    </g>
    `,
    "get off blind-box figurine in swooping lotus-leaf hat and apricot raincoat leaping off a tram step into a crystal blue water splash",
  );
}

/* ============================================================================
   4. get in — Chunky Frosted Ice-Block Igloo & Polar Bear Hood Edition
   ============================================================================ */
export function buildGetInSvg(): string {
  const p = toyId("sg", "in");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#D4EAFF", 226)}
    <defs>
      ${matteGrad(`${p}-snow`, "#FFFFFF", "#ECF4FC", "#C0D3E8", "#DCE8F5", "32%", "20%")}
      ${matteGrad(`${p}-hood`, "#DFF0FF", "#B0D2F2", "#7DA8D4", "#A4C6E8", "30%", "20%")}
      ${matteGrad(`${p}-btn`, "#C2C8D0", "#9AA2AC", "#6E7680", "#929AA4", "32%", "24%")}
    </defs>

    ${toyGroundShadow(180, 232, 112, 12, p, "#CADDF0", "#92C2EC")}

    <!-- Chunky Sculpted Frosted Ice-Block Igloo Walls -->
    <g filter="url(#${p}-ao)">
      <path d="M 80 212 C 74 184, 78 156, 94 134 C 102 124, 118 124, 124 138 L 122 214 Z"
            fill="url(#${p}-frost-blue)" stroke="#FFFFFF" stroke-width="1.6" />
      <path d="M 79 182 Q 100 176 122 182" fill="none" stroke="#6E9EC9" stroke-width="2.2" opacity="0.45" />
      <path d="M 82 156 Q 102 150 122 156" fill="none" stroke="#6E9EC9" stroke-width="2.0" opacity="0.42" />
      ${resinSpecular("M 86 146 Q 82 174 88 202", 2.8, 0.80)}

      <path d="M 206 88 C 254 94, 286 142, 284 214 L 222 214 C 228 176, 224 136, 206 88 Z"
            fill="url(#${p}-frost-blue)" stroke="#FFFFFF" stroke-width="1.8" />
      <path d="M 222 134 Q 254 128 274 138" fill="none" stroke="#6D9CC8" stroke-width="2.4" opacity="0.48" />
      <path d="M 224 164 Q 258 158 282 168" fill="none" stroke="#6D9CC8" stroke-width="2.4" opacity="0.48" />
      <path d="M 224 192 Q 258 186 284 196" fill="none" stroke="#6D9CC8" stroke-width="2.4" opacity="0.48" />
      <path d="M 222 136 Q 254 130 274 140" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.72" />
      <path d="M 224 166 Q 258 160 282 170" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.72" />
      <path d="M 224 194 Q 258 188 284 198" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.72" />
      <line x1="252" y1="132" x2="256" y2="162" stroke="#6D9CC8" stroke-width="2.0" opacity="0.44" />
      <line x1="242" y1="164" x2="244" y2="192" stroke="#6D9CC8" stroke-width="2.0" opacity="0.44" />
      <line x1="268" y1="166" x2="270" y2="194" stroke="#6D9CC8" stroke-width="2.0" opacity="0.44" />
      ${resinSpecular("M 268 136 Q 278 168 274 204", 3.0, 0.82)}

      <ellipse cx="172" cy="166" rx="58" ry="50" fill="#FFFFFF" opacity="0.52" filter="url(#${p}-blur-md)" />
      <path d="M 212 80 C 244 82, 280 112, 276 134 C 270 144, 248 136, 236 120 C 224 106, 208 96, 212 80 Z"
            fill="url(#${p}-snow)" filter="url(#${p}-ao-sm)" />
    </g>

    <!-- HERO FIGURINE: Snugly curled INSIDE the frosted igloo -->
    <g transform="translate(162, 134)">
      <g class="xx-breathe" style="transform-origin: 0px 76px;">
      <ellipse cx="2" cy="76" rx="56" ry="16" fill="#6E92B8" opacity="0.30" filter="url(#${p}-blur-md)" />

      <g filter="url(#${p}-ao-sm)">
        <path d="M -40 24 C -44 10, -16 6, -4 26 L 6 76 L -30 76 C -40 62, -40 42, -40 24 Z" fill="url(#${p}-hood)" />
        <path d="M -10 26 C -4 8, 36 8, 46 32 C 52 48, 44 66, 34 76 L -8 76 C -14 58, -14 42, -10 26 Z" fill="url(#${p}-hood)" />
        <path d="M -4 34 L -12 72" stroke="#688FB8" stroke-width="3.6" stroke-linecap="round" opacity="0.42" filter="url(#${p}-blur-sm)" />
      </g>

      <g filter="url(#${p}-ao-sm)">
        <path d="M -50 18 C -56 0, -36 -14, -18 -4 L -12 24 C -30 32, -46 30, -50 18 Z" fill="url(#${p}-hood)" />
        <path d="M 52 18 C 60 -2, 38 -16, 16 -4 L 12 24 C 32 32, 48 30, 52 18 Z" fill="url(#${p}-hood)" />
        <ellipse cx="-18" cy="12" rx="11" ry="16" transform="rotate(-12 -18 12)" fill="url(#${p}-snow)" />
        <ellipse cx="18" cy="12" rx="11" ry="16" transform="rotate(12 18 12)" fill="url(#${p}-snow)" />
        <ellipse cx="-6" cy="12" rx="13" ry="11.5" fill="url(#${p}-skin)" />
        <ellipse cx="8" cy="12" rx="13" ry="11.5" fill="url(#${p}-skin)" />
        <ellipse cx="0" cy="4" rx="20" ry="6.5" fill="#B86E58" opacity="0.32" filter="url(#${p}-blur-sm)" />
      </g>

      <g transform="translate(-4, -38) rotate(-6)" filter="url(#${p}-ao-sm)">
        <path d="M 30 -18 C 56 -2, 72 30, 62 62 C 52 68, 36 58, 32 38 Z" fill="url(#${p}-hood)" />
        <circle cx="-38" cy="-46" r="20" fill="url(#${p}-hood)" />
        <circle cx="40" cy="-36" r="22" fill="url(#${p}-hood)" />
        <circle cx="40" cy="-36" r="12" fill="url(#${p}-snow)" />
        <path d="M -56 -4 C -58 -52, -20 -68, 18 -60 C 52 -52, 62 -16, 52 18 C 38 30, -38 30, -56 -4 Z"
              fill="url(#${p}-hood)" />

        ${sculptedFace({
          p,
          cx: -2,
          cy: 12,
          rx: 40,
          ry: 32,
          mood: "serene-closed",
            eyeStyle: "serene-closed",
            closedVariant: "soft-arc",
            lashColor: "#4B3B48",
          mouth: "tiny-dot",
          turnX: -4,
        })}
        ${sculptedCreamBangs(p, -4, -1, 0.92, `${p}-cream-hair`, "fluffy")}

        <g filter="url(#${p}-ao-sm)">
          <ellipse cx="-26" cy="-24" rx="25" ry="19" fill="url(#${p}-snow)" />
          <ellipse cx="-35" cy="-35" rx="9.5" ry="6" transform="rotate(-12 -35 -35)" fill="url(#${p}-btn)" />
          <g transform="translate(8, -36) rotate(12)">
            <circle cx="0" cy="0" r="11.5" fill="url(#${p}-btn)" />
            <circle cx="0" cy="0" r="8.2" fill="none" stroke="#7E8690" stroke-width="1.3" />
            <path d="M -4 0 L 4 0 M 0 -4 L 0 4" stroke="#5E6670" stroke-width="2.0" stroke-linecap="round" />
          </g>
        </g>
      </g>
    </g>
    </g>

    <!-- Monumental Plump Snow-Cloud Base Plinth -->
    <g filter="url(#${p}-ao)">
      <path d="M 64 216
               C 54 200, 72 184, 98 188
               C 118 182, 148 196, 170 202
               C 194 190, 226 188, 250 192
               C 276 182, 304 196, 294 216
               C 286 234, 236 238, 180 238
               C 120 238, 72 234, 64 216 Z"
            fill="url(#${p}-snow)" />
      <path d="M 84 198 Q 112 190 142 204" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity="0.76" />
      <path d="M 206 200 Q 246 192 280 200" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity="0.76" />
    </g>
    `,
    "get in blind-box figurine in a chunky polar-bear hood curled snugly inside a frosted ice-block igloo",
  );
}

/* ============================================================================
   5. get out — Popping OUT of a Frosted Amber Honey Jar Edition
   Palette: 55% matte cream/ivory & peach · 35% frosted amber resin · 10% warm cork
   ============================================================================ */
export function buildGetOutSvg(): string {
  const p = toyId("sg", "out");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#FFE0B2", 226)}
    <defs>
      ${matteGrad(`${p}-cork`, "#DFB689", "#B88454", "#82542D", "#A87446", "30%", "22%")}
      ${matteGrad(`${p}-shirt`, "#FFFDF8", "#F7EBD8", "#D9C4A4", "#EADAC2", "30%", "22%")}
      ${matteGrad(`${p}-crown`, "#FFF2B2", "#EFC55A", "#BA8C28", "#DAB14A", "30%", "22%")}
      ${matteGrad(`${p}-honey`, "#FFF0B8", "#F4B44E", "#C97A1E", "#E39F3B", "32%", "22%")}
    </defs>

    ${toyGroundShadow(180, 232, 92, 12, p, "#E5CEAE", "#EFA94C")}

    <!-- Sculpted Honey-Drop Matte Plinth -->
    <g filter="url(#${p}-ao)">
      <path d="M 88 220 C 80 208, 96 196, 126 198 L 234 198 C 264 196, 280 208, 272 220 C 262 234, 224 238, 180 238 C 136 238, 98 234, 88 220 Z"
            fill="url(#${p}-shirt)" />
    </g>

    <!-- Back interior wall of Frosted Amber Honey Jar -->
    <path d="M 116 142 C 106 164, 108 208, 128 222 C 154 232, 206 232, 232 222 C 252 208, 254 164, 244 142 Z"
          fill="url(#${p}-clear-amber)" opacity="0.58" />

    <!-- HERO FIGURINE: Pushing & popping joyfully OUT of the honey jar! -->
    <g transform="translate(178, 114)">
      <g class="xx-float" style="transform-origin: 0px 80px;">
      <!-- Sweeping cream hair tail behind left shoulder -->
      <path d="M -30 -24 C -58 -14, -76 8, -66 34 C -58 46, -34 44, -24 26 Z"
            fill="url(#${p}-hair-sakura-back)" filter="url(#${p}-ao-sm)" />

      <!-- Torso emerging from inside the amber jar -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -28 2 C -38 22, -38 56, -24 70 L 24 70 C 38 56, 38 22, 28 2 Z" fill="url(#${p}-shirt)" />
        <!-- Honey-gold scalloped collar -->
        <path d="M -24 4 Q -10 20 0 12 Q 10 20 24 4 C 18 22, -18 22, -24 4 Z" fill="url(#${p}-honey)" />
        <ellipse cx="0" cy="8" rx="24" ry="9" fill="#B57E48" opacity="0.26" filter="url(#${p}-blur-sm)" />
      </g>

      <!-- Both plump arms braced firmly on the glass jar rim pushing UP! -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -28 14 C -46 16, -62 28, -56 42 C -50 50, -34 44, -24 30 Z" fill="url(#${p}-shirt)" />
        <path d="M 28 14 C 46 16, 62 28, 56 42 C 50 50, 34 44, 24 30 Z" fill="url(#${p}-shirt)" />
      </g>

      <!-- MONUMENTAL SCULPTED HEAD + TINY HONEY CROWN -->
      <g transform="translate(0, -34) rotate(-3)" filter="url(#${p}-ao-sm)">
        <path d="M -54 -6 C -58 -52, -22 -72, 10 -68 C 46 -64, 58 -32, 50 6 C 42 22, -46 22, -54 -6 Z"
              fill="url(#${p}-hair-sakura)" />

        ${sculptedFace({
          p,
          cx: 0,
          cy: 8,
          rx: 44,
          ry: 36,
          mood: "wink-right",
          eyeStyle: "playful-wink",
          lashColor: "#5C3942",
          irisDeep: "#96500E",
          irisMid: "#EE9E2C",
          irisGlow: "#FFF4B8",
          sparkle: "star4",
          mouth: "serene-smile",
          turnX: 2,
        })}

        ${sculptedCreamBangs(p, 0, -4, 1.02, `${p}-hair-sakura`, "side-sweep")}

        <!-- Cute miniature honey-gold crown perched on hair dome -->
        <g transform="translate(-14, -58) rotate(-14)" filter="url(#${p}-ao-sm)">
          <path d="M -18 12 L -22 -8 L -7 2 L 0 -14 L 7 2 L 22 -8 L 18 12 C 8 18, -8 18, -18 12 Z"
                fill="url(#${p}-crown)" />
        </g>
      </g>
    </g>
    </g>

    <!-- Front Translucent Frosted-Amber Honey Jar Body + Thick Glass Rim -->
    <g filter="url(#${p}-ao)">
      <path d="M 114 146
               C 100 168, 104 214, 128 226
               C 156 236, 204 236, 232 226
               C 256 214, 260 168, 246 146 Z"
            fill="url(#${p}-clear-amber)" stroke="#FFF0C8" stroke-width="2" />
      <!-- Thick sculpted amber honey pool inside bottom of jar -->
      <path d="M 114 188 Q 180 202 246 188 C 248 208, 240 220, 228 224 C 198 234, 162 234, 132 224 C 120 220, 112 208, 114 188 Z"
            fill="url(#${p}-honey)" opacity="0.72" />
      <!-- Sculpted thick glass jar neck rim -->
      <rect x="108" y="136" width="144" height="16" rx="8" fill="url(#${p}-clear-amber)" stroke="#FFF6DC" stroke-width="1.8" />
      <!-- Crisp glassy specular arcs -->
      ${resinSpecular("M 124 162 C 118 184, 122 204, 134 214", 3.4, 0.86)}
      ${resinSpecular("M 126 142 L 186 142", 2.4, 0.80)}
      ${resinSpecular("M 238 164 C 242 182, 238 198, 230 208", 2.2, 0.72)}
    </g>

    <!-- Plump porcelain hands gripping OVER the front jar rim (instant 3D depth!) -->
    <g filter="url(#${p}-ao-sm)">
      <ellipse cx="128" cy="146" rx="13.5" ry="10.5" fill="url(#${p}-skin)" />
      <ellipse cx="232" cy="146" rx="13.5" ry="10.5" fill="url(#${p}-skin)" />
    </g>

    <!-- Popped-off sculpted cork lid tumbling playfully up-right! -->
    <g transform="translate(268, 72) rotate(28)">
      <g class="xx-sway" style="transform-origin: 0px 0px;" filter="url(#${p}-ao-sm)">
      <path d="M -24 -12 C -24 -18, 24 -18, 24 -12 L 19 14 C 18 20, -18 20, -19 14 Z" fill="url(#${p}-cork)" filter="url(#${p}-flock)" />
      <ellipse cx="0" cy="-12" rx="24" ry="7" fill="#E8C69E" />
    </g>
    </g>
    <!-- Floating translucent honey droplets -->
    <circle cx="96" cy="116" r="5" fill="url(#${p}-clear-amber)" stroke="#FFF6DC" stroke-width="1" />
    <circle cx="272" cy="116" r="4" fill="url(#${p}-clear-amber)" stroke="#FFF6DC" stroke-width="1" />
    ${toySparkle(242, 48, 4.4, "#F4C254", 0.88)}
    `,
    "get out blind-box figurine popping joyfully out of a frosted translucent amber honey jar",
  );
}

/* ============================================================================
   6. get to — Sailor Knit Beanie, Porcelain Origami Boat & Lighthouse Cove
   Palette: 60% matte porcelain-ivory · 25% translucent sea-blue & navy · 15% coral & lantern
   ============================================================================ */
export function buildGetToSvg(): string {
  const p = toyId("sg", "to");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#CCE8FA", 226)}
    <defs>
      ${matteGrad(`${p}-navy`, "#8DA4CE", "#5B74A6", "#394D78", "#5A72A0", "30%", "22%")}
      ${matteGrad(`${p}-boat`, "#FFFFFF", "#F4F0E8", "#D0C6B8", "#E6DFD4", "30%", "20%")}
      ${matteGrad(`${p}-coral`, "#F4A286", "#DA7254", "#A84A30", "#C86549", "30%", "22%")}
      ${matteGrad(`${p}-rock`, "#EAE2D4", "#CFC3B0", "#A69680", "#C2B4A0", "32%", "22%")}
      ${matteGrad(`${p}-brass`, "#FCE8B0", "#D9AC54", "#987028", "#C49844")}
    </defs>

    ${toyGroundShadow(182, 232, 118, 12, p, "#C2DCF2", "#58A6EB")}

    <!-- Sculpted Translucent Sea-Blue Resin Wave Plinth -->
    <g filter="url(#${p}-ao)">
      <path d="M 52 214 C 52 194, 96 186, 178 188 C 258 190, 308 196, 306 216 C 304 232, 248 238, 178 238 C 106 238, 52 232, 52 214 Z"
            fill="url(#${p}-clear-blue)" stroke="#B6E4FF" stroke-width="1.6" />
      ${resinSpecular("M 74 218 Q 132 228 196 222", 3.0, 0.84)}
      ${resinSpecular("M 226 224 Q 266 222 292 212", 2.4, 0.78)}
    </g>

    <!-- Sculpted Miniature Lighthouse & Sandy Rocky Cove (right destination!) -->
    <g transform="translate(248, 126)" filter="url(#${p}-ao)">
      <!-- Rounded warm-sandstone cove rock -->
      <path d="M -38 88 C -46 66, -24 52, 8 52 C 36 52, 54 68, 48 88 C 40 98, -28 98, -38 88 Z"
            fill="url(#${p}-rock)" filter="url(#${p}-flock)" />
      <!-- Porcelain lighthouse tower -->
      <path d="M -16 58 L -11 -26 L 23 -26 L 28 58 Z" fill="url(#${p}-boat)" />
      <!-- Coral stripe -->
      <path d="M -14 26 L 26 26 L 25 8 L -13 8 Z" fill="url(#${p}-coral)" />
      <!-- Glowing lantern room -->
      <circle cx="6" cy="-34" r="24" fill="#FFE68C" opacity="0.34" filter="url(#${p}-blur-md)" />
      <rect x="-10" y="-44" width="32" height="18" rx="4" fill="#FFF2B2" stroke="#D9AC54" stroke-width="1.5" />
      <!-- Sculpted coral conical roof -->
      <path d="M -16 -42 C -6 -62, 18 -62, 28 -42 Z" fill="url(#${p}-coral)" />
      <circle cx="6" cy="-60" r="4.5" fill="url(#${p}-brass)" />
    </g>

    <!-- HERO FIGURINE: Seated in crisp Matte-Porcelain Origami Boat arriving at the Lighthouse! -->
    <g transform="translate(144, 134)">
      <g class="xx-float" style="transform-origin: 0px 76px;">
      <!-- Back porcelain boat peak -->
      <path d="M -68 58 L 2 -4 L 68 58 Z" fill="url(#${p}-boat)" opacity="0.88" />

      <!-- Sailor torso sitting inside boat -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -26 4 C -34 22, -32 48, -20 58 L 22 58 C 34 48, 34 22, 24 4 Z" fill="url(#${p}-boat)" />
        <!-- Dusty-navy sailor neckerchief -->
        <path d="M -22 6 L 0 26 L 22 6 C 14 20, -14 20, -22 6 Z" fill="url(#${p}-navy)" />
        <ellipse cx="0" cy="8" rx="22" ry="8" fill="#8C7E70" opacity="0.22" filter="url(#${p}-blur-sm)" />
      </g>

      <!-- Front arm holding up a glowing miniature brass storm lantern toward the lighthouse! -->
      <g transform="translate(24, 24) rotate(-14)" filter="url(#${p}-ao-sm)">
        <path d="M -8 -9 C 10 -10, 28 -4, 34 6 C 36 14, 24 20, 8 16 L -8 10 Z" fill="url(#${p}-boat)" />
        <circle cx="36" cy="6" r="9.5" fill="url(#${p}-skin)" />
      </g>
      <g transform="translate(64, 30)">
      <g class="xx-sway" style="transform-origin: 0px -8px;" filter="url(#${p}-ao-sm)">
        <circle cx="0" cy="12" r="18" fill="#FFE68C" opacity="0.42" filter="url(#${p}-blur-md)" />
        <path d="M -6 -6 C -6 -14, 6 -14, 6 -6" fill="none" stroke="url(#${p}-brass)" stroke-width="2.6" />
        <rect x="-9" y="-4" width="18" height="24" rx="5" fill="url(#${p}-brass)" />
        <rect x="-5.5" y="0" width="11" height="15" rx="3" fill="#FFFCE0" />
      </g>
    </g>

      <!-- MONUMENTAL SCULPTED HEAD + RIBBED SAILOR KNIT BEANIE -->
      <g transform="translate(-4, -36) rotate(3)" filter="url(#${p}-ao-sm)">
        <path d="M -52 -6 C -54 -52, -20 -68, 12 -64 C 46 -60, 56 -30, 48 8 C 38 22, -44 22, -52 -6 Z"
              fill="url(#${p}-hair-mistblue)" />

        ${sculptedFace({
          p,
          cx: 0,
          cy: 8,
          rx: 43,
          ry: 36,
          mood: "side-right",
          eyeStyle: "almond-wing",
          lashColor: "#394256",
          irisDeep: "#144DA6",
          irisMid: "#47A2EE",
          irisGlow: "#C8F3FF",
          sparkle: "cross",
          mouth: "serene-smile",
          turnX: 4,
        })}
        ${sculptedCreamBangs(p, 0, -4, 0.98, `${p}-hair-mistblue`, "spiky-tuft")}

        <!-- Sculpted dusty-navy sailor beanie with chunky folded cuff -->
        <g transform="translate(0, -34)" filter="url(#${p}-ao-sm)">
          <path d="M -46 14 C -46 -24, -18 -42, 4 -42 C 26 -42, 48 -24, 46 14 Z" fill="url(#${p}-navy)" />
          <circle cx="4" cy="-44" r="9.5" fill="url(#${p}-boat)" />
          <!-- Thick sculpted ribbed cuff -->
          <rect x="-50" y="4" width="100" height="18" rx="9" fill="url(#${p}-navy)" filter="url(#${p}-ao-sm)" />
          <path d="M -28 6 L -28 20 M -8 6 L -8 20 M 12 6 L 12 20 M 32 6 L 32 20" stroke="#3D527D" stroke-width="2" stroke-linecap="round" opacity="0.45" />
        </g>
      </g>

      <!-- Front crisp Matte-Porcelain Origami Paper Boat Hull (overlapping torso cleanly) -->
      <g filter="url(#${p}-ao)">
        <path d="M -78 44 L 78 44 L 54 80 L -54 80 Z" fill="url(#${p}-boat)" />
        <path d="M -78 44 L 0 78 L 78 44" fill="none" stroke="#D2C8BA" stroke-width="2.2" opacity="0.6" />
        <path d="M -64 48 L 64 48" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.72" />
      </g>
    </g>
    </g>
    `,
    "get to blind-box figurine in a sailor knit beanie sailing a porcelain origami boat to a miniature lighthouse cove",
  );
}

/* ============================================================================
   7. get back — Sandstone Dune Aviator Catching Returning Boomerang Edition
   Palette: 65% warm oatmeal-sandstone & cream (Sumi ref_07!) · 25% caramel · 10% brass & pearl
   ============================================================================ */
export function buildGetBackSvg(): string {
  const p = toyId("sg", "back");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#F4DEC0", 226)}
    <defs>
      ${matteGrad(`${p}-sand`, "#F7E9D2", "#DFC39B", "#B59368", "#D0B48C", "30%", "20%")}
      ${matteGrad(`${p}-hood`, "#DDBB98", "#B98B62", "#885E3B", "#A87C54", "30%", "22%")}
      ${matteGrad(`${p}-scarf`, "#F4C498", "#DC945E", "#A96332", "#CA8450", "30%", "22%")}
      ${matteGrad(`${p}-brass`, "#FCE8B2", "#D6A852", "#946C26", "#C29644")}
    </defs>

    ${toyGroundShadow(180, 232, 112, 12, p, "#DCC8AE")}

    <!-- Sculpted Flocked Sandstone Dune Plinth (direct homage to Sumi ref_07!) -->
    <g filter="url(#${p}-ao)">
      <path d="M 58 218 C 52 204, 72 190, 108 190 C 146 190, 198 184, 246 192 C 284 196, 304 208, 296 222 C 286 234, 238 238, 178 238 C 116 238, 66 232, 58 218 Z"
            fill="url(#${p}-sand)" filter="url(#${p}-flock)" />
      <!-- Miniature sculpted sand-ruin arch on right edge -->
      <path d="M 244 196 L 244 132 C 244 114, 278 114, 278 132 L 278 198 L 266 198 L 266 138 C 266 128, 256 128, 256 138 L 256 196 Z"
            fill="url(#${p}-sand)" filter="url(#${p}-flock)" />
    </g>

    <!-- Translucent Pearlescent Return-Flight Light Arc curving BACK to hand! -->
    <g>
      <path d="M 294 124 C 318 76, 282 36, 232 62" fill="none" stroke="url(#${p}-pearl)" stroke-width="10" stroke-linecap="round" opacity="0.74" />
      <path d="M 294 124 C 318 76, 282 36, 232 62" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="6 9" opacity="0.88" />
    </g>

    <!-- HERO FIGURINE: Dynamic 3/4 Turn Catching Returning Boomerang! -->
    <g transform="translate(148, 126)">
      <g class="xx-breathe" style="transform-origin: 0px 80px;">
      <!-- Flowing camel scarf tail billowing left -->
      <path d="M -22 14 C -54 16, -78 28, -86 44 C -72 52, -48 44, -22 32 Z"
            fill="url(#${p}-scarf)" filter="url(#${p}-ao-sm)" />

      <!-- Chunky seated/kneeling sandstone boots -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -30 56 C -34 46, -10 46, -8 60 L -6 84 C -6 92, -34 92, -36 82 Z" fill="url(#${p}-hood)" />
        <path d="M 8 56 C 12 46, 36 46, 36 60 L 34 84 C 34 92, 6 92, 6 82 Z" fill="url(#${p}-hood)" />
      </g>

      <!-- Oatmeal sculpted aviator tunic -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -26 4 C -36 24, -36 52, -22 64 L 24 64 C 38 52, 38 24, 26 4 Z" fill="url(#${p}-sand)" />
        <!-- Plump sculpted camel neck scarf -->
        <path d="M -30 6 C -16 24, 16 24, 30 6 C 32 18, 20 28, 0 28 C -20 28, -32 18, -30 6 Z" fill="url(#${p}-scarf)" />
        <ellipse cx="0" cy="8" rx="22" ry="8" fill="#8C623D" opacity="0.24" filter="url(#${p}-blur-sm)" />
      </g>

      <!-- Left balance arm -->
      <g transform="translate(-32, 26) rotate(20)" filter="url(#${p}-ao-sm)">
        <path d="M 8 -9 C -8 -10, -24 -4, -28 6 C -30 14, -20 20, -6 16 L 10 10 Z" fill="url(#${p}-sand)" />
        <circle cx="-28" cy="10" r="9" fill="url(#${p}-skin)" />
      </g>

      <!-- Right arm reaching HIGH UP-RIGHT to catch the returning boomerang! -->
      <g transform="translate(26, 10) rotate(-42)" filter="url(#${p}-ao-sm)">
        <path d="M -8 -9 C 12 -11, 36 -8, 44 4 C 46 12, 34 20, 14 16 L -8 10 Z" fill="url(#${p}-sand)" />
        <circle cx="46" cy="4" r="10" fill="url(#${p}-skin)" />
      </g>

      <!-- Sculpted Pearlescent-Amber Boomerang flying cleanly into outstretched hand! -->
      <g transform="translate(86, -54) rotate(-14)">
      <g class="xx-sway" style="transform-origin: 0px 0px;" filter="url(#${p}-ao-sm)">
        <path d="M -26 -14 C -10 -24, 12 -16, 26 10 C 16 18, 4 6, -4 -2 C -12 -6, -20 -2, -26 -14 Z"
              fill="url(#${p}-brass)" />
        <path d="M -20 -12 Q 2 -16 18 6" fill="none" stroke="#FFF9E0" stroke-width="2.6" stroke-linecap="round" opacity="0.78" />
      </g>
    </g>

      <!-- MONUMENTAL SCULPTED HEAD + OATMEAL AVIATOR CAP & BRASS GOGGLES -->
      <g transform="translate(-4, -36) rotate(4)" filter="url(#${p}-ao-sm)">
        <!-- Sweeping floppy cream hair lock right -->
        <path d="M 32 -22 C 56 -6, 68 20, 56 44 C 46 54, 28 48, 22 30 Z" fill="url(#${p}-hair-espresso-back)" />
        <!-- Plump sculpted oatmeal aviator hood dome -->
        <path d="M -54 -4 C -56 -50, -20 -68, 14 -62 C 48 -56, 58 -22, 50 14 C 38 26, -38 26, -54 -4 Z"
              fill="url(#${p}-hood)" />

        ${sculptedFace({
          p,
          cx: 0,
          cy: 10,
          rx: 42,
          ry: 35,
          mood: "side-right",
          eyeStyle: "calm-straight",
          lashColor: "#3D261B",
          irisDeep: "#5C3416",
          irisMid: "#A86B38",
          irisGlow: "#F3D19C",
          sparkle: "diamond",
          mouth: "serene-smile",
          turnX: 4,
        })}
        ${sculptedCreamBangs(p, 0, -2, 0.96, `${p}-hair-espresso`, "spiky-tuft")}

        <!-- Sculpted Brushed-Brass Aviator Goggles perched on hood forehead -->
        <g transform="translate(2, -38) rotate(-4)" filter="url(#${p}-ao-sm)">
          <path d="M -46 0 Q 0 -10 46 0" fill="none" stroke="#7A5230" stroke-width="5.5" stroke-linecap="round" />
          <circle cx="-18" cy="0" r="14" fill="url(#${p}-brass)" />
          <circle cx="-18" cy="0" r="9.5" fill="url(#${p}-frost-blue)" />
          ${resinSpecular("M -23 -4 Q -18 -7 -13 -4", 2.0, 0.85)}
          <circle cx="18" cy="0" r="14" fill="url(#${p}-brass)" />
          <circle cx="18" cy="0" r="9.5" fill="url(#${p}-frost-blue)" />
          ${resinSpecular("M 13 -4 Q 18 -7 23 -4", 2.0, 0.85)}
        </g>
      </g>
    </g>
    </g>
    `,
    "get back blind-box aviator figurine on a sandstone dune catching a returning brass boomerang",
  );
}

/* ============================================================================
   8. get down — Monumental Polka-Dot Mushroom Cap Crouch & Breeze Ribbon
   Palette: 55% matte cream & warm earth · 30% muted coral-rose & sage · 15% lilac mist
   ============================================================================ */
export function buildGetDownSvg(): string {
  const p = toyId("sg", "down");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#F4DCE0", 226)}
    <defs>
      ${matteGrad(`${p}-cap`, "#F4A498", "#D96C5E", "#A34238", "#C85E52", "30%", "20%")}
      ${matteGrad(`${p}-gill`, "#FFFDF8", "#EFE4D4", "#CCB9A2", "#E2D4C0", "40%", "30%")}
      ${matteGrad(`${p}-earth`, "#D9B694", "#B28762", "#7E593A", "#A27956", "32%", "22%")}
      ${matteGrad(`${p}-moss`, "#C4DF8E", "#94BA58", "#658832", "#84AA4B", "30%", "22%")}
      ${matteGrad(`${p}-cloak`, "#FFFFFF", "#F3EBE0", "#D1C3B2", "#E6DDD0", "30%", "22%")}
    </defs>

    ${toyGroundShadow(180, 232, 110, 12, p, "#D6C5B4")}

    <!-- Sculpted Flocked Warm-Earth & Soft-Moss Plinth (inspired by Sumi ref_04!) -->
    <g filter="url(#${p}-ao)">
      <path d="M 64 218 C 56 204, 76 188, 114 190 C 148 184, 212 184, 246 190 C 284 188, 304 204, 296 218 C 286 234, 238 238, 180 238 C 122 238, 74 234, 64 218 Z"
            fill="url(#${p}-earth)" filter="url(#${p}-flock)" />
      <!-- Plump mossy hill mounds -->
      <path d="M 74 204 C 76 186, 114 184, 126 202 C 110 212, 82 212, 74 204 Z" fill="url(#${p}-moss)" />
      <path d="M 228 202 C 238 180, 282 182, 288 204 C 274 214, 242 214, 228 202 Z" fill="url(#${p}-moss)" />
    </g>

    <!-- Translucent Lilac-Mist Breeze Ribbon sweeping cleanly OVERHEAD (reason to duck down!) -->
    <g class="xx-float" style="transform-origin: 180px 26px;">
      <path d="M 38 34 C 98 10, 170 40, 240 20 C 276 10, 304 18, 326 30 C 298 28, 270 24, 238 34 C 168 52, 98 24, 38 34 Z"
            fill="url(#${p}-clear-lilac)" opacity="0.80" />
      ${resinSpecular("M 68 26 Q 148 18 232 26", 2.4, 0.84)}
    </g>

    <!-- HERO FIGURINE: Crouched/Tucked LOW under a Giant Sculpted Mushroom Cap! -->
    <g transform="translate(180, 160) scale(0.94)">
      <g class="xx-breathe" style="transform-origin: 0px 64px;">
      <ellipse cx="0" cy="64" rx="58" ry="15" fill="#6E4E34" opacity="0.26" filter="url(#${p}-blur-md)" />

      <!-- Tucked crouching knees & cream cloak -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -46 22 C -50 4, -22 -4, 0 8 C 22 -4, 50 4, 46 22 C 48 44, 34 62, 16 64 L -16 64 C -34 62, -48 44, -46 22 Z"
              fill="url(#${p}-cloak)" />
        <!-- Plump bare feet/knees peeking out front -->
        <ellipse cx="-24" cy="54" rx="16" ry="12" fill="url(#${p}-skin)" />
        <ellipse cx="24" cy="54" rx="16" ry="12" fill="url(#${p}-skin)" />
        <!-- Chubby hands tucked over knees -->
        <ellipse cx="-12" cy="36" rx="11.5" ry="10" fill="url(#${p}-skin)" />
        <ellipse cx="12" cy="36" rx="11.5" ry="10" fill="url(#${p}-skin)" />
      </g>

      <!-- SCULPTED HEAD DUCKING LOW UNDER MONUMENTAL MUSHROOM CAP -->
      <g transform="translate(0, -18)" filter="url(#${p}-ao-sm)">
        <!-- Fluted cream mushroom gills underside (wraps behind head for deep 3D coziness!) -->
        <ellipse cx="0" cy="-22" rx="86" ry="26" fill="url(#${p}-gill)" />

        <!-- Sculpted Sumi Face peeking cheekily from beneath mushroom dome -->
        ${sculptedFace({
          p,
          cx: 0,
          cy: 12,
          rx: 43,
          ry: 35,
          mood: "dreamy",
          eyeStyle: "sleepy-droop",
          lashColor: "#4F3728",
          irisDeep: "#2D6B2A",
          irisMid: "#77BD54",
          irisGlow: "#E2FFC2",
          sparkle: "pearl-duo",
          mouth: "soft-pout",
          turnX: 2,
        })}

        <!-- Solid cream-curl bangs -->
        ${sculptedCreamBangs(p, 0, -2, 0.98, `${p}-hair-milktea`, "bob-curve")}

        <!-- GIANT SCULPTED MUTED-CORAL POLKA-DOT MUSHROOM CAP HOOD -->
        <g filter="url(#${p}-ao)">
          <path d="M -94 -22
                   C -96 -68, -48 -98, 0 -98
                   C 48 -98, 96 -68, 94 -22
                   C 68 -10, -68 -10, -94 -22 Z"
                fill="url(#${p}-cap)" />
          <!-- Plump sculpted cream polka dots -->
          <ellipse cx="-44" cy="-54" rx="15" ry="11" transform="rotate(-18 -44 -54)" fill="url(#${p}-cloak)" />
          <ellipse cx="10" cy="-70" rx="17" ry="12" transform="rotate(6 10 -70)" fill="url(#${p}-cloak)" />
          <ellipse cx="56" cy="-46" rx="13" ry="10" transform="rotate(20 56 -46)" fill="url(#${p}-cloak)" />
          <ellipse cx="-8" cy="-34" rx="11" ry="8" fill="url(#${p}-cloak)" opacity="0.92" />
          <path d="M -52 -72 Q -10 -94 42 -78" fill="none" stroke="#FFD6CE" stroke-width="4" stroke-linecap="round" opacity="0.54" />
        </g>
      </g>
    </g>
    </g>
    `,
    "get down blind-box figurine crouching low under a giant polka-dot mushroom cap as a lilac breeze sweeps overhead",
  );
}

/* ============================================================================
   9. get together — Twin Collectible Figurines Around Glowing Amber Campfire
   Palette: 60% matte cream & warm walnut · 25% soft lilac & dusty rose · 15% amber glow
   ============================================================================ */
export function buildGetTogetherSvg(): string {
  const p = toyId("sg", "together");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#FFE2BC", 226)}
    <defs>
      ${matteGrad(`${p}-log`, "#D2A77E", "#A6764E", "#704A2B", "#946640", "32%", "22%")}
      ${matteGrad(`${p}-lilac`, "#EFEAFF", "#CBBCEF", "#9A86CC", "#BBA9E4", "30%", "22%")}
      ${matteGrad(`${p}-rose`, "#FFD2DE", "#EE92A8", "#BD5D76", "#DC7E96", "30%", "22%")}
      ${matteGrad(`${p}-cream`, "#FFFFFF", "#F6F0E6", "#D2C6B8", "#E6DDD2", "30%", "22%")}
    </defs>

    ${toyGroundShadow(180, 232, 118, 12, p, "#D8C6B0", "#F0AA52")}

    <!-- Sculpted Warm-Walnut Log Stump Plinth -->
    <g filter="url(#${p}-ao)">
      <path d="M 54 214 C 50 198, 76 188, 180 188 C 284 188, 310 198, 306 214 C 302 232, 248 238, 180 238 C 112 238, 58 232, 54 214 Z"
            fill="url(#${p}-log)" filter="url(#${p}-flock)" />
      <ellipse cx="180" cy="202" rx="116" ry="16" fill="#E6C5A2" opacity="0.58" />
    </g>

    <!-- LEFT TWIN FIGURINE: Soft Lilac Wind-Hood (nod to Sumi ref_05!) -->
    <g transform="translate(116, 136) scale(0.76)">
      <g class="xx-breathe" style="transform-origin: 0px 80px;">
      <g filter="url(#${p}-ao-sm)">
        <path d="M -26 4 C -38 28, -38 58, -22 70 L 28 70 C 42 58, 38 28, 24 4 Z" fill="url(#${p}-lilac)" />
        <ellipse cx="-14" cy="72" rx="13" ry="10" fill="url(#${p}-skin)" />
        <ellipse cx="16" cy="72" rx="13" ry="10" fill="url(#${p}-skin)" />
        <!-- Warm hands extended toward campfire -->
        <path d="M 20 22 C 38 22, 50 32, 46 42 C 42 50, 26 46, 16 36 Z" fill="url(#${p}-lilac)" />
        <circle cx="48" cy="38" r="10" fill="url(#${p}-skin)" />
      </g>
      <g transform="translate(-2, -36) rotate(5)" filter="url(#${p}-ao-sm)">
        <!-- Sweeping lilac wind-hood -->
        <path d="M -54 -4 C -58 -48, -24 -70, 12 -64 C 46 -58, 60 -26, 52 12 C 38 26, -38 26, -54 -4 Z"
              fill="url(#${p}-lilac)" />
        <path d="M -46 -42 C -68 -52, -84 -42, -96 -48 C -80 -30, -64 -20, -48 -18 Z" fill="url(#${p}-lilac)" />
        ${sculptedFace({
          p,
          cx: 2,
          cy: 10,
          rx: 42,
          ry: 35,
          mood: "happy-crescent",
          eyeStyle: "happy-crescent",
          lashColor: "#50394E",
          mouth: "serene-smile",
          turnX: 4,
        })}
        ${sculptedCreamBangs(p, 2, -2, 0.96, `${p}-cream-hair`, "wispy-buns")}
      </g>
    </g>
    </g>

    <!-- RIGHT TWIN FIGURINE: Creamy Hair + Dusty-Rose Ribbon Bow (nod to Sumi ref_09!) -->
    <g transform="translate(244, 136) scale(0.76)">
      <g class="xx-breathe" style="transform-origin: 0px 80px;">
      <g filter="url(#${p}-ao-sm)">
        <path d="M -24 4 C -38 28, -42 58, -28 70 L 22 70 C 38 58, 38 28, 26 4 Z" fill="url(#${p}-cream)" />
        <path d="M -20 6 Q 0 22 20 6 C 14 20, -14 20, -20 6 Z" fill="url(#${p}-rose)" />
        <ellipse cx="-16" cy="72" rx="13" ry="10" fill="url(#${p}-skin)" />
        <ellipse cx="14" cy="72" rx="13" ry="10" fill="url(#${p}-skin)" />
        <!-- Warm hands extended toward campfire -->
        <path d="M -20 22 C -38 22, -50 32, -46 42 C -42 50, -26 46, -16 36 Z" fill="url(#${p}-cream)" />
        <circle cx="-48" cy="38" r="10" fill="url(#${p}-skin)" />
      </g>
      <g transform="translate(2, -36) rotate(-5)" filter="url(#${p}-ao-sm)">
        <path d="M -52 -6 C -56 -52, -22 -70, 10 -66 C 46 -62, 58 -30, 50 8 C 40 24, -44 24, -52 -6 Z"
              fill="url(#${p}-hair-butter)" />
        ${sculptedFace({
          p,
          cx: -2,
          cy: 10,
          rx: 43,
          ry: 36,
          mood: "side-left",
          eyeStyle: "almond-wing",
          lashColor: "#5C3536",
          irisDeep: "#B54648",
          irisMid: "#F28B82",
          irisGlow: "#FFE0D6",
          sparkle: "heart",
          mouth: "serene-smile",
          turnX: -4,
        })}
        ${sculptedCreamBangs(p, -2, -2, 0.98, `${p}-hair-butter`, "classic")}
        <!-- Plump sculpted dusty-rose ribbon bow -->
        <g transform="translate(-8, -60) rotate(-10)" filter="url(#${p}-ao-sm)">
          <ellipse cx="-20" cy="0" rx="18" ry="13" transform="rotate(-14 -20 0)" fill="url(#${p}-rose)" />
          <ellipse cx="20" cy="0" rx="18" ry="13" transform="rotate(14 20 0)" fill="url(#${p}-rose)" />
          <circle cx="0" cy="0" r="8.5" fill="url(#${p}-rose)" />
        </g>
      </g>
    </g>
    </g>

    <!-- CENTERPIECE: Luminous Translucent Amber Crystal Campfire -->
    <g transform="translate(180, 196)">
      <!-- Warm campfire aura -->
      <circle cx="0" cy="-10" r="38" fill="#FFD978" opacity="0.34" filter="url(#${p}-blur-lg)" />
      <!-- Crossed mini logs -->
      <rect x="-22" y="-2" width="44" height="9" rx="4.5" transform="rotate(14)" fill="url(#${p}-log)" />
      <rect x="-22" y="-2" width="44" height="9" rx="4.5" transform="rotate(-14)" fill="url(#${p}-log)" />
      <!-- Sculpted translucent amber-crystal flame -->
      <g class="xx-float" style="transform-origin: 0px 0px;" filter="url(#${p}-ao-sm)">
        <path d="M 0 -44 C 14 -28, 22 -12, 14 2 C 6 10, -6 10, -14 2 C -22 -12, -14 -28, 0 -44 Z"
              fill="url(#${p}-clear-amber)" stroke="#FFF2C2" stroke-width="1.4" />
        <path d="M 0 -28 C 7 -18, 10 -8, 6 0 C 2 4, -2 4, -6 0 C -10 -8, -7 -18, 0 -28 Z"
              fill="#FFF8D2" opacity="0.90" />
      </g>
      ${toySparkle(-14, -48, 3.8, "#F8C858", 0.86)}
      ${toySparkle(16, -42, 3.2, "#F8C858", 0.80)}
    </g>
    `,
    "get together twin blind-box figurines sitting warmly around a glowing amber crystal campfire",
  );
}

/* ============================================================================
   10. get along — Twin Harmony on Translucent Mint Seesaw & Flocked Heart
   Palette: 60% matte cream/ivory · 25% frosted mint & butter yellow · 15% dusty-rose heart
   ============================================================================ */
export function buildGetAlongSvg(): string {
  const p = toyId("sg", "along");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#DDF5EA", 226)}
    <defs>
      ${matteGrad(`${p}-cloud`, "#FFFFFF", "#F6F1EA", "#D2C8BC", "#E6DFD6", "32%", "22%")}
      ${matteGrad(`${p}-heart`, "#F8A0B6", "#DE6684", "#A83B58", "#CA5674", "30%", "22%")}
      ${matteGrad(`${p}-yellow`, "#FFF5B8", "#F4D45E", "#C9A12C", "#E2C252", "30%", "22%")}
      ${matteGrad(`${p}-blue`, "#D4E8FF", "#9AC0EE", "#6890C4", "#8DB4E4", "30%", "22%")}
      <linearGradient id="${p}-mint" x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stop-color="#E6FFF5" stop-opacity="0.90" />
        <stop offset="50%" stop-color="#84DEC4" stop-opacity="0.68" />
        <stop offset="100%" stop-color="#4AA88E" stop-opacity="0.82" />
      </linearGradient>
    </defs>

    ${toyGroundShadow(180, 232, 108, 12, p, "#D8CFC6", "#8AD8C0")}

    <!-- Plump Matte-Ivory Cloud Base -->
    <g filter="url(#${p}-ao)">
      <path d="M 74 220 C 64 204, 82 188, 114 192 C 146 184, 214 184, 246 192 C 278 188, 296 204, 286 220 C 274 234, 232 238, 180 238 C 128 238, 86 234, 74 220 Z"
            fill="url(#${p}-cloud)" />
    </g>

    <!-- Flocked Dusty-Rose Sculpted Heart Fulcrum (homage to Sumi ref_09!) -->
    <g transform="translate(180, 198)" filter="url(#${p}-ao)">
      <path d="M 0 22 C -24 6, -34 -12, -20 -26 C -10 -34, 0 -24, 0 -16 C 0 -24, 10 -34, 20 -26 C 34 -12, 24 6, 0 22 Z"
            fill="url(#${p}-heart)" filter="url(#${p}-flock)" />
    </g>

    <!-- BALANCED SEESAW ASSEMBLY (gentle harmonious sway) -->
    <g transform="translate(180, 174)">
      <g class="xx-sway" style="transform-origin: 0px 0px;">
      <!-- Translucent Frosted-Mint Resin Seesaw Beam -->
      <g filter="url(#${p}-ao-sm)">
        <rect x="-126" y="-8" width="252" height="16" rx="8" fill="url(#${p}-mint)" stroke="#E2FFF4" stroke-width="1.6" />
        ${resinSpecular("M -112 -2 L 112 -2", 2.8, 0.84)}
      </g>

      <!-- LEFT FIGURINE: Butter-Yellow Flower-Petal Headpiece + Sky-Blue Overalls (homage to Sumi ref_04!) -->
      <g transform="translate(-84, -48) scale(0.73)">
        <g filter="url(#${p}-ao-sm)">
          <path d="M -24 2 C -34 22, -32 48, -18 58 L 22 58 C 34 48, 34 22, 22 2 Z" fill="url(#${p}-blue)" />
          <ellipse cx="14" cy="54" rx="14" ry="11" fill="url(#${p}-yellow)" />
          <ellipse cx="-14" cy="54" rx="14" ry="11" fill="url(#${p}-yellow)" />
          <path d="M 18 22 C 34 20, 46 28, 44 38 C 40 46, 24 44, 16 34 Z" fill="url(#${p}-skin)" />
        </g>
        <g transform="translate(0, -34) rotate(4)" filter="url(#${p}-ao-sm)">
          <!-- Sculpted butter-yellow flower petals behind head -->
          <circle cx="-30" cy="-42" r="24" fill="url(#${p}-yellow)" />
          <circle cx="8" cy="-54" r="26" fill="url(#${p}-yellow)" />
          <circle cx="40" cy="-26" r="24" fill="url(#${p}-yellow)" />
          <ellipse cx="0" cy="-10" rx="46" ry="42" fill="url(#${p}-hair-caramel)" />
          ${sculptedFace({
            p,
            cx: 2,
            cy: 8,
            rx: 42,
            ry: 35,
            mood: "happy-crescent",
            eyeStyle: "happy-crescent",
            lashColor: "#53321F",
            mouth: "serene-smile",
            turnX: 4,
          })}
          ${sculptedCreamBangs(p, 2, -4, 0.96, `${p}-hair-caramel`, "bob-curve")}
        </g>
      </g>

      <!-- RIGHT FIGURINE: Soft Powder-Blue Knit Beanie + Cream Cardigan -->
      <g transform="translate(84, -48) scale(0.73)">
        <g filter="url(#${p}-ao-sm)">
          <path d="M -22 2 C -34 22, -34 48, -22 58 L 18 58 C 32 48, 34 22, 24 2 Z" fill="url(#${p}-cloud)" />
          <ellipse cx="-14" cy="54" rx="14" ry="11" fill="url(#${p}-blue)" />
          <ellipse cx="14" cy="54" rx="14" ry="11" fill="url(#${p}-blue)" />
          <path d="M -18 22 C -34 20, -46 28, -44 38 C -40 46, -24 44, -16 34 Z" fill="url(#${p}-skin)" />
        </g>
        <g transform="translate(0, -34) rotate(-4)" filter="url(#${p}-ao-sm)">
          <ellipse cx="0" cy="-10" rx="46" ry="42" fill="url(#${p}-hair-mistblue)" />
          ${sculptedFace({
            p,
            cx: -2,
            cy: 8,
            rx: 42,
            ry: 35,
            mood: "wink-left",
            eyeStyle: "playful-wink",
            lashColor: "#423759",
            irisDeep: "#56308A",
            irisMid: "#9F6CE0",
            irisGlow: "#EBDCFF",
            sparkle: "heart",
            mouth: "serene-smile",
            turnX: -4,
          })}
          ${sculptedCreamBangs(p, -2, -4, 0.96, `${p}-hair-mistblue`, "spiky-tuft")}
          <!-- Soft powder-blue knit beanie -->
          <path d="M -44 -20 C -44 -56, -16 -72, 2 -72 C 20 -72, 44 -56, 44 -20 Z" fill="url(#${p}-blue)" />
          <rect x="-48" y="-26" width="96" height="16" rx="8" fill="url(#${p}-blue)" />
        </g>
      </g>
    </g>
    </g>

    <!-- Floating Translucent Pearlescent Heart Bubble between them -->
    <g transform="translate(180, 68)">
      <g class="xx-float" style="transform-origin: 0px 0px;">
      <circle cx="0" cy="0" r="22" fill="url(#${p}-pearl)" opacity="0.62" stroke="#FFFFFF" stroke-width="1.4" />
      <path d="M 0 9 C -10 2, -14 -6, -7 -11 C -3 -14, 0 -9, 0 -6 C 0 -9, 3 -14, 7 -11 C 14 -6, 10 2, 0 9 Z"
            fill="url(#${p}-heart)" opacity="0.88" />
      ${resinSpecular("M -12 -10 A 15 15 0 0 1 -2 -16", 2.2, 0.88)}
    </g>
    </g>
    `,
    "get along twin blind-box figurines balanced harmoniously on a translucent mint seesaw over a flocked heart",
  );
}

/* ============================================================================
   11. get over — Street Visor Skateboarder Leaping Over Pastel Rainbow Cloud Arch
   Palette: 60% matte cream/ivory · 25% soft lilac hoodie & mint cap · 15% pastel rainbow mist
   ============================================================================ */
export function buildGetOverSvg(): string {
  const p = toyId("sg", "over");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#EAE2FF", 226)}
    <defs>
      ${matteGrad(`${p}-cloud`, "#FFFFFF", "#F6F1EA", "#D1C7BB", "#E6DFD5", "32%", "22%")}
      ${matteGrad(`${p}-hoodie`, "#F0EAFF", "#C8B9EE", "#9681C8", "#B7A5E2", "30%", "22%")}
      ${matteGrad(`${p}-mint`, "#D8F7EA", "#8FD6BC", "#58A488", "#7FC7AC", "30%", "22%")}
      ${matteGrad(`${p}-sneaker`, "#FFFDF8", "#EAE4DC", "#C2B8AC", "#DDD6CC")}
    </defs>

    ${toyGroundShadow(180, 232, 114, 12, p, "#DAD2E8", "#C8B6F0")}

    <!-- Sculpted Translucent Pastel Rainbow Arch bridging two fluffy clouds (homage to Sumi ref_11!) -->
    <g filter="url(#${p}-ao)">
      <path d="M 88 208 A 92 78 0 0 1 272 208" fill="none" stroke="url(#${p}-pearl)" stroke-width="26" stroke-linecap="round" opacity="0.86" />
      <path d="M 94 206 A 86 72 0 0 1 266 206" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.68" />
      <!-- Left plump cloud anchor -->
      <path d="M 52 216 C 44 200, 62 184, 86 188 C 102 184, 124 196, 122 214 C 120 228, 96 234, 74 232 C 60 230, 56 224, 52 216 Z"
            fill="url(#${p}-cloud)" />
      <!-- Right plump cloud anchor -->
      <path d="M 238 214 C 236 196, 258 184, 274 188 C 298 184, 316 200, 308 216 C 304 224, 300 230, 286 232 C 264 234, 240 228, 238 214 Z"
            fill="url(#${p}-cloud)" />
    </g>

    <!-- HERO FIGURINE: Joyful Airborne 3/4 Ollie Leap OVER the Rainbow Arch! -->
    <g transform="translate(178, 102) rotate(-7) scale(0.83)">
      <g class="xx-float" style="transform-origin: 0px 60px;">
      <!-- Sweeping cream hair tail streaming back in the wind -->
      <path d="M -32 -22 C -64 -16, -86 2, -82 28 C -74 42, -46 38, -32 22 Z"
            fill="url(#${p}-hair-sakura-back)" filter="url(#${p}-ao-sm)" />

      <!-- Translucent Frosted-Lilac Skateboard Deck + Mint Wheels -->
      <g transform="translate(0, 76) rotate(4)" filter="url(#${p}-ao-sm)">
        <circle cx="-30" cy="12" r="7.5" fill="url(#${p}-mint)" />
        <circle cx="30" cy="12" r="7.5" fill="url(#${p}-mint)" />
        <path d="M -58 -2 C -46 4, 46 4, 58 -2 C 62 6, 48 12, 0 12 C -48 12, -62 6, -58 -2 Z"
              fill="url(#${p}-clear-lilac)" stroke="#FFFFFF" stroke-width="1.6" />
        ${resinSpecular("M -44 4 L 44 4", 2.4, 0.86)}
      </g>

      <!-- Plump bent skating legs & chunky matte sneakers -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -28 46 C -32 58, -32 68, -22 76 L -6 76 C -4 64, -8 54, -12 46 Z" fill="url(#${p}-skin-deep)" />
        <ellipse cx="-22" cy="74" rx="16" ry="9" fill="url(#${p}-sneaker)" />
        <path d="M 10 46 C 14 58, 16 68, 26 76 L 40 76 C 38 64, 32 54, 24 46 Z" fill="url(#${p}-skin)" />
        <ellipse cx="26" cy="74" rx="16" ry="9" fill="url(#${p}-sneaker)" />
      </g>

      <!-- Billowing Soft-Lilac Street Hoodie -->
      <g filter="url(#${p}-ao-sm)">
        <path d="M -26 4 C -42 22, -46 46, -34 56 C -14 64, 26 64, 40 52 C 44 40, 34 18, 22 4 Z"
              fill="url(#${p}-hoodie)" />
        <!-- Outstretched dynamic balance arms -->
        <path d="M -24 14 C -44 10, -62 16, -66 26 C -64 34, -46 36, -24 28 Z" fill="url(#${p}-hoodie)" />
        <circle cx="-68" cy="26" r="10" fill="url(#${p}-skin)" />
        <path d="M 24 14 C 46 6, 66 8, 70 18 C 70 26, 52 32, 26 26 Z" fill="url(#${p}-hoodie)" />
        <circle cx="72" cy="18" r="10" fill="url(#${p}-skin)" />
        <ellipse cx="0" cy="8" rx="22" ry="8" fill="#745FA6" opacity="0.26" filter="url(#${p}-blur-sm)" />
      </g>

      <!-- MONUMENTAL SCULPTED HEAD + STREET VISOR CAP -->
      <g transform="translate(0, -34) rotate(4)" filter="url(#${p}-ao-sm)">
        <ellipse cx="0" cy="-10" rx="48" ry="44" fill="url(#${p}-hair-sakura)" />
        ${sculptedFace({
          p,
          cx: 0,
          cy: 8,
          rx: 44,
          ry: 36,
          mood: "side-right",
          eyeStyle: "calm-straight",
          lashColor: "#463158",
          irisDeep: "#4E2D8C",
          irisMid: "#9266E3",
          irisGlow: "#E6D8FF",
          sparkle: "diamond",
          mouth: "serene-smile",
          turnX: 3,
        })}
        ${sculptedCreamBangs(p, 0, -4, 1.0, `${p}-hair-sakura`, "side-sweep")}

        <!-- Sculpted Frosted-Mint & Cream Street Visor Cap -->
        <g transform="translate(0, -38) rotate(-6)" filter="url(#${p}-ao-sm)">
          <path d="M -46 14 C -46 -22, -16 -38, 4 -38 C 24 -38, 48 -22, 46 14 Z" fill="url(#${p}-mint)" />
          <!-- Curved street visor brim pointing right -->
          <path d="M 10 8 C 36 4, 62 10, 68 20 C 52 26, 22 24, 4 18 Z" fill="url(#${p}-cloud)" />
          <path d="M -26 -16 Q 4 -30 30 -16" fill="none" stroke="#ECFFF7" stroke-width="3.2" stroke-linecap="round" opacity="0.65" />
        </g>
      </g>
    </g>
    </g>

    ${toySparkle(74, 64, 4.4, "#F5D068", 0.88)}
    ${toySparkle(288, 70, 4.0, "#C4B4F2", 0.86)}
    `,
    "get over blind-box figurine in a mint street visor leaping on a translucent skateboard over a pastel rainbow cloud arch",
  );
}

/* ============================================================================
   12. get lost — Iconic Pure-Ivory Cloud & Miniature Brass Compass Edition
   ============================================================================ */
export function buildGetLostSvg(): string {
  const p = toyId("sg", "lost");
  return toySvgDoc(
    `
    ${toyStudioStage(p, "#E0ECFA", 226)}
    <defs>
      ${matteGrad(`${p}-cloud`, "#FFFFFF", "#F6F2EC", "#D1C8BC", "#E6DFD5", "30%", "20%")}
      ${matteGrad(`${p}-dress`, "#FFFFFF", "#F2EEE8", "#CDC4B8", "#E3DCD2", "28%", "22%")}
      ${matteGrad(`${p}-brass`, "#FBE6B0", "#D6AA56", "#966E2B", "#C29648", "30%", "22%")}
      ${matteGrad(`${p}-tree`, "#9AC268", "#709B42", "#4B6E28", "#658C3B")}
      ${matteGrad(`${p}-roof`, "#F28A58", "#D66434", "#A0421C", "#C4582C")}
    </defs>

    ${toyGroundShadow(180, 232, 102, 12, p, "#D8D0C4")}

    <!-- Monumental Sculpted Fluffy Ivory Cloud Plinth -->
    <g filter="url(#${p}-ao)">
      <path d="M 74 218
               C 62 206, 74 186, 96 184
               C 104 162, 136 152, 162 162
               C 182 148, 218 152, 234 170
               C 260 168, 284 186, 278 206
               C 292 210, 290 228, 268 230
               C 242 236, 206 240, 176 238
               C 134 240, 86 232, 74 218 Z"
            fill="url(#${p}-cloud)" />
      <path d="M 88 220 Q 178 238 268 222" fill="none" stroke="#BFB5A8" stroke-width="5" stroke-linecap="round" opacity="0.34" filter="url(#${p}-blur-sm)" />
      <path d="M 108 176 Q 134 164 158 172" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity="0.74" />
      <path d="M 194 168 Q 222 164 242 178" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" opacity="0.68" />
    </g>

    <!-- Tiny miniature tree + terracotta house on right cloud edge -->
    <g transform="translate(256, 174)" filter="url(#${p}-ao-sm)">
      <rect x="-2.5" y="12" width="5" height="14" rx="2" fill="#D2BA92" />
      <path d="M 0 -12 L 8.5 16 L -8.5 16 Z" fill="url(#${p}-tree)" />
      <rect x="8.5" y="16" width="12.5" height="10.5" rx="1.5" fill="#F8F4EE" />
      <path d="M 6.5 17 L 15 8.5 L 23 17 Z" fill="url(#${p}-roof)" />
    </g>

    <!-- HERO FIGURINE: Monumental 3/4 Seated Hugging Knees -->
    <g transform="translate(172, 122)">
      <g class="xx-breathe" style="transform-origin: 0px 84px;">
      <ellipse cx="8" cy="76" rx="56" ry="17" fill="#ACA092" opacity="0.30" filter="url(#${p}-blur-md)" />

      <g filter="url(#${p}-ao-sm)">
        <path d="M -42 20 C -50 42, -56 62, -58 76 L -24 74 C 2 72, 32 76, 62 66 C 82 58, 78 40, 56 32 C 36 26, 24 14, 12 2 Z"
              fill="url(#${p}-dress)" />
        <path d="M 10 24 Q 34 44 58 54" fill="none" stroke="#C2B8AA" stroke-width="4.5" stroke-linecap="round" opacity="0.48" filter="url(#${p}-blur-sm)" />
      </g>

      <g filter="url(#${p}-ao-sm)">
        <path d="M -48 26 C -52 10, -28 8, -18 26 L -14 74 C -14 84, -30 86, -36 74 C -40 60, -46 42, -48 26 Z"
              fill="url(#${p}-skin-deep)" />
        <path d="M -32 30 C -36 12, -8 10, 2 28 L 6 76 C 6 88, -14 90, -20 76 C -24 60, -30 44, -32 30 Z"
              fill="url(#${p}-skin)" />
        <path d="M -26 36 L -22 72" stroke="#CE8168" stroke-width="3.6" stroke-linecap="round" opacity="0.38" filter="url(#${p}-blur-sm)" />
      </g>

      <path d="M -24 8 C -10 28, 14 44, 38 56 C 20 68, -4 66, -28 44 Z" fill="url(#${p}-dress)" />

      <g filter="url(#${p}-ao-sm)">
        <path d="M 10 4 C 22 18, 18 36, 4 38 C -12 40, -30 32, -38 20 C -44 12, -36 2, -24 6 C -14 10, -2 18, 6 14 Z"
              fill="url(#${p}-skin)" />
        <g transform="translate(-38, 18) rotate(-14)">
          <circle cx="0" cy="0" r="11" fill="url(#${p}-brass)" />
          <circle cx="0" cy="0" r="7.8" fill="#FFFDF8" />
          <g class="xx-sway" style="transform-origin: 0px 0px;">
            <path d="M 0 -5.8 L 2.2 0 L 0 5.8 L -2.2 0 Z" fill="#D66434" />
            <circle cx="0" cy="0" r="1.5" fill="#5A4532" />
          </g>
        </g>
      </g>

      <g transform="translate(-2, -40) rotate(-4)" filter="url(#${p}-ao-sm)">
        <path d="M 34 -30 C 58 -10, 82 14, 90 30 C 96 44, 80 56, 62 50 C 44 44, 34 20, 24 0 Z"
              fill="url(#${p}-cream-hair)" filter="url(#${p}-ao-sm)" />
        <path d="M 50 -8 Q 72 14 80 32" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round" opacity="0.62" />

        <path d="M -58 -6 C -62 -58, -24 -80, 12 -76 C 48 -72, 62 -36, 54 6 C 44 24, -48 24, -58 -6 Z"
              fill="url(#${p}-cream-hair)" />
        <path d="M -34 -58 Q -4 -74 30 -60" fill="none" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round" opacity="0.66" />

        ${sculptedFace({
          p,
          cx: 0,
          cy: 10,
          rx: 46,
          ry: 38,
          mood: "side-right",
          eyeStyle: "sleepy-droop",
          lashColor: "#3B3C56",
          irisDeep: "#2A3E78",
          irisMid: "#6482C4",
          irisGlow: "#D8E6FF",
          sparkle: "cross",
          mouth: "tiny-dot",
          turnX: 4,
        })}
        ${sculptedCreamBangs(p, 0, -4, 1.06, `${p}-cream-hair`, "classic")}
      </g>
    </g>
    </g>
    `,
    "get lost blind-box figurine sitting on a pure-ivory cloud hugging knees and glancing sideways while cradling a miniature brass compass",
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
