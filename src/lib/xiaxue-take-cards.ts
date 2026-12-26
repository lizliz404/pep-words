import { TAKE_PHRASE_PACK } from "@/data/phrase-packs/packs/take";
import {
  groundShadow,
  jellyBlob,
  paintedForm,
  sceneStage,
  type XiaxueCard,
} from "@/lib/xiaxue-engine";

export type XiaxueTakeCard = XiaxueCard;

const SVG_OPEN =
  '<svg viewBox="0 0 360 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';

/* ============================================================================
   1. take off (起飞) — Mint-teal vintage toy biplane launching skyward
   Silhouette: Swept-wing propeller plane with coral nose cone & porthole eyes
   Base: Mid-air ascent over fluffy cream clouds & curved dashed takeoff trail
   ============================================================================ */
function buildTakeOffPlane(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F0F8FC", "#E0EEF5", 232)}

    <!-- Fluffy runway clouds drifting gently -->
    <g class="xx-cloud-drift" filter="url(#${p}-crayon-fine)">
      <path d="M 38 228 C 32 212, 54 202, 72 212 C 84 196, 118 200, 122 218 C 138 214, 150 228, 138 238 L 46 238 Z" fill="#FFFDF8" stroke="#9BB4C4" stroke-width="3.6" stroke-linejoin="round" />
      <path d="M 218 230 C 216 218, 232 210, 246 218 C 258 204, 286 208, 290 222 C 304 220, 314 232, 304 240 L 226 240 Z" fill="#FFFDF8" stroke="#9BB4C4" stroke-width="3.6" stroke-linejoin="round" />
    </g>

    <!-- Animated curved dashed takeoff trail rising left-to-right -->
    <path class="xx-dash-flow" d="M 48 214 Q 112 204 152 162" fill="none" stroke="#68A4B8" stroke-width="4.6" stroke-dasharray="7 7" stroke-linecap="round" opacity="0.86" />
    <path d="M 278 68 L 281 76 L 289 79 L 281 82 L 278 90 L 275 82 L 267 79 L 275 76 Z" fill="#F6C844" stroke="#8C5414" stroke-width="2.2" class="xx-sparkle" />

    <!-- Protagonist: Vintage Toy Biplane Sprite climbing diagonally skyward -->
    <g class="xx-climb-diag">
    <g transform="rotate(-19 194 128)">
      <!-- Far top wing -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 136 96 C 148 80, 198 78, 224 88 C 232 92, 228 104, 214 106 L 148 108 Z",
        base: "#F2B844",
        lightColor: "#FCE28A",
        lightPath: "M 132 76 L 234 76 L 234 94 L 132 94 Z",
        shadowColor: "#C8881E",
        shadowPath: "M 132 98 L 234 98 L 234 112 L 132 112 Z",
        stroke: "#6E4412",
      })}

      <!-- Tail fin -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 102 126 L 86 90 C 96 84, 114 90, 126 116 Z",
        base: "#DE6854",
        lightColor: "#F2907E",
        lightPath: "M 82 82 L 130 82 L 130 104 L 82 104 Z",
        stroke: "#6E231D",
      })}

      <!-- Plump mint-teal fuselage -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 98 128 C 110 104, 194 98, 246 114 C 266 120, 272 138, 258 152 C 238 170, 152 172, 108 154 C 94 148, 92 138, 98 128 Z",
        base: "#4FB4AE",
        lightColor: "#86D8D2",
        lightPath: "M 90 96 L 274 96 L 274 130 Q 182 138 90 128 Z",
        sssColor: "#3D928E",
        sssPath: "M 90 144 Q 182 154 274 142 L 274 162 L 90 162 Z",
        shadowColor: "#2C706E",
        shadowPath: "M 90 156 Q 182 166 274 152 L 274 180 L 90 180 Z",
        extraInside: `
          <!-- Cream racing stripe -->
          <path d="M 96 142 Q 182 148 266 138 L 266 148 Q 182 158 96 150 Z" fill="#FFF4D8" />
          ${jellyBlob(164, 114, 12, 5, "#E8F9FF", -8, 0.85, p)}
        `,
        strokeLight: "#2D6B68", stroke: "#1E4644",
      })}

      <!-- Coral nose cone -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 248 114 C 268 118, 278 128, 274 140 C 270 150, 256 154, 246 152 Z",
        base: "#DE6854",
        lightColor: "#F69884",
        lightPath: "M 242 110 L 280 110 L 280 132 L 242 132 Z",
        extraInside: jellyBlob(260, 124, 5, 3, "#FAD0EE", -15, 0.9, p),
        stroke: "#6E231D",
      })}

      <!-- Rapidly spinning propeller blur disc & blade -->
      <g class="xx-propeller-spin" style="transform-box:view-box;transform-origin:280px 134px">
        <ellipse cx="280" cy="134" rx="6.5" ry="27" fill="#E8F4F8" stroke="#6892A2" stroke-width="3.2" opacity="0.92" />
        <line x1="280" y1="108" x2="280" y2="160" stroke="#5B8696" stroke-width="4.4" stroke-linecap="round" />
      </g>
      <circle cx="277" cy="134" r="5.5" fill="#F2B844" stroke="#6E4412" stroke-width="3" />

      <!-- Near lower wing -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 148 148 C 166 138, 206 138, 222 148 C 228 156, 214 168, 172 168 C 148 168, 140 156, 148 148 Z",
        base: "#F2B844",
        lightColor: "#FCE28A",
        lightPath: "M 136 134 L 230 134 L 230 152 L 136 152 Z",
        shadowColor: "#C8881E",
        shadowPath: "M 136 156 L 230 156 L 230 174 L 136 174 Z",
        stroke: "#6E4412",
      })}

      <!-- Cute cockpit micro-face -->
      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="188" cy="126" rx="18" ry="12" fill="#FFFDF6" stroke="#1E4644" stroke-width="3.6" />
        <ellipse cx="182" cy="126" rx="3.4" ry="4.8" fill="#1E3644" />
        <ellipse cx="196" cy="126" rx="3.4" ry="4.8" fill="#1E3644" />
        <circle cx="181" cy="124" r="1.4" fill="#FFFFFF" />
        <circle cx="195" cy="124" r="1.4" fill="#FFFFFF" />
        <ellipse cx="174" cy="131" rx="3.2" ry="1.8" fill="#F4A0B4" opacity="0.82" />
        <ellipse cx="204" cy="131" rx="3.2" ry="1.8" fill="#F4A0B4" opacity="0.82" />
      </g>
    </g>
    </g>
  </svg>`;
}

/* ============================================================================
   2. take off (脱下) — Ceramic hat-stand lifting a chunky yellow pom-pom beanie off
   Silhouette: Flared terracotta hat-stand pedestal + floating knit beanie above
   Base: Scalloped ceramic pedestal ring (ZERO feet!)
   ============================================================================ */
function buildTakeOffHat(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FDF6EF", "#F0E2D4", 228)}
    ${groundShadow(180, 236, 56, 10, "#CBB6A2")}

    <!-- Surging upward lift arrows -->
    <g filter="url(#${p}-crayon-fine)" class="xx-arrow-lift">
      <path d="M 104 126 L 104 92 M 96 102 L 104 92 L 112 102" fill="none" stroke="#DF8642" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 256 122 L 256 88 M 248 98 L 256 88 L 264 98" fill="none" stroke="#DF8642" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Protagonist base: Cheerful ceramic hat-stand / peg sprite -->
    <g class="xx-breathe">
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 134 226 C 138 202, 160 194, 168 184 L 168 140 C 168 128, 192 128, 192 140 L 192 184 C 200 194, 222 202, 226 226 C 226 234, 134 234, 134 226 Z",
        base: "#D87A62",
        lightColor: "#F0A28C",
        lightPath: "M 128 124 L 232 124 L 232 188 L 128 188 Z",
        shadowColor: "#B0523E",
        shadowPath: "M 128 202 Q 180 212 232 200 L 232 240 L 128 240 Z",
        extraInside: jellyBlob(164, 206, 9, 4.5, "#F9C4E8", -16, 0.85, p),
        strokeLight: "#A64B38", stroke: "#69281D",
      })}

      <!-- Round wooden peg head peeking out cleanly underneath the lifted hat -->
      ${paintedForm({
        prefix: p, strokeWidth: 5,
        d: "M 150 132 C 150 108, 210 108, 210 132 C 210 156, 150 156, 150 132 Z",
        base: "#F5E6CC",
        lightColor: "#FFF8EC",
        lightPath: "M 144 104 L 216 104 L 216 128 L 144 128 Z",
        shadowColor: "#DEC4A0",
        shadowPath: "M 144 138 Q 180 148 216 138 L 216 162 L 144 162 Z",
        stroke: "#6E4A2C",
      })}

      <!-- Happy relieved eyes on the uncovered knob -->
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-blink">
          <path d="M 164 130 Q 169 124 174 130" fill="none" stroke="#4E3422" stroke-width="3.6" stroke-linecap="round" />
          <path d="M 186 130 Q 191 124 196 130" fill="none" stroke="#4E3422" stroke-width="3.6" stroke-linecap="round" />
        </g>
        <ellipse cx="160" cy="136" rx="4.5" ry="2.6" fill="#F294A4" opacity="0.72" />
        <ellipse cx="200" cy="136" rx="4.5" ry="2.6" fill="#F294A4" opacity="0.72" />
        <path d="M 176 137 Q 180 142 184 137" fill="none" stroke="#4E3422" stroke-width="3" stroke-linecap="round" />
      </g>
    </g>

    <!-- Chunky Yellow Pom-Pom Beanie unmistakably lifting off above -->
    <g class="xx-lift-off">
    <g transform="rotate(-7 180 76)">
      <!-- Fluffy pom-pom on top -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.4, fine: true,
        d: "M 166 44 C 166 28, 194 28, 194 44 C 194 58, 166 58, 166 44 Z",
        base: "#FFF4DC",
        shadowColor: "#E8D0A4",
        shadowPath: "M 162 46 L 198 46 L 198 60 L 162 60 Z",
        stroke: "#8C5414",
      })}

      <!-- Knit dome -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 128 96 C 128 52, 232 52, 232 96 Z",
        base: "#F5C03E",
        lightColor: "#FCE086",
        lightPath: "M 122 46 L 238 46 L 238 74 L 122 74 Z",
        shadowColor: "#D4901E",
        shadowPath: "M 122 82 L 238 82 L 238 102 L 122 102 Z",
        extraInside: `
          <path d="M 152 54 Q 156 76 150 96 M 180 50 L 180 96 M 208 54 Q 204 76 210 96" fill="none" stroke="#D4901E" stroke-width="3.2" stroke-linecap="round" opacity="0.65" />
          ${jellyBlob(156, 68, 9, 4, "#FFF4C4", -22, 0.85, p)}
        `,
        strokeLight: "#A66A14", stroke: "#75450E",
      })}

      <!-- Ribbed berry cuff -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 122 92 C 122 84, 238 84, 238 92 L 236 108 C 236 116, 124 116, 124 108 Z",
        base: "#DE6854",
        lightColor: "#F2907E",
        lightPath: "M 118 82 L 242 82 L 242 98 L 118 98 Z",
        extraInside: `
          <path d="M 142 90 L 142 110 M 162 90 L 162 110 M 182 90 L 182 110 M 202 90 L 202 110 M 222 90 L 222 110" stroke="#B04234" stroke-width="3" stroke-linecap="round" opacity="0.6" />
        `,
        stroke: "#6E231D",
      })}
    </g>
    </g>
  </svg>`;
}

/* ============================================================================
   3. take up (开始学 / 培养爱好) — Honey-amber miniature ukulele sprouting musical notes
   Silhouette: Classic figure-8 ukulele body + fretted neck resting on a plum cushion
   Base: Soft curved velvet-plum cushion wedge (ZERO feet!)
   ============================================================================ */
function buildTakeUp(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FAF5FD", "#EDE2F4", 230)}
    ${groundShadow(176, 236, 68, 11, "#C6B6D4")}

    <!-- Velvet plum cushion wedge -->
    ${paintedForm({
      prefix: p, strokeWidth: 4.8,
      d: "M 102 222 C 108 196, 148 188, 184 190 C 218 192, 248 202, 250 224 C 250 236, 102 238, 102 222 Z",
      base: "#8C6AA8",
      lightColor: "#AE8EC8",
      lightPath: "M 96 184 L 256 184 L 256 210 L 96 210 Z",
      shadowColor: "#684882",
      shadowPath: "M 96 214 Q 176 226 256 212 L 256 244 L 96 244 Z",
      extraInside: jellyBlob(148, 200, 12, 4.5, "#F2C6F8", -10, 0.72, p),
      stroke: "#422A56",
    })}

    <!-- Rising colorful music notes floating up out of the ukulele! -->
    <g class="xx-note-rise" filter="url(#${p}-crayon-fine)">
      <path d="M 244 102 L 244 64 L 274 56 L 274 94" fill="none" stroke="#367C7A" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
      <ellipse cx="238" cy="102" rx="9" ry="7" fill="#52B6B0" stroke="#245452" stroke-width="3.6" transform="rotate(-18 238 102)" />
      <ellipse cx="268" cy="94" rx="9" ry="7" fill="#52B6B0" stroke="#245452" stroke-width="3.6" transform="rotate(-18 268 94)" />
    </g>
    <g class="xx-note-rise-b" filter="url(#${p}-crayon-fine)">
      <path d="M 96 106 L 96 76 Q 112 74 114 88" fill="none" stroke="#8C362B" stroke-width="4.8" stroke-linecap="round" />
      <ellipse cx="90" cy="106" rx="8" ry="6.2" fill="#E8745E" stroke="#6E231D" stroke-width="3.4" transform="rotate(-18 90 106)" />
    </g>
    <path class="xx-sparkle" d="M 294 128 L 296.5 134 L 302.5 136.5 L 296.5 139 L 294 145 L 291.5 139 L 285.5 136.5 L 291.5 134 Z" fill="#F6C844" stroke="#9A5E14" stroke-width="1.8" filter="url(#${p}-crayon-fine)" />

    <!-- Protagonist: Tilted Honey-Amber Ukulele Sprite strumming rhythmically -->
    <g class="xx-strum" style="transform-box:view-box;transform-origin:178px 190px">
    <g transform="rotate(-22 178 156)">
      <!-- Neck & headstock -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 166 56 L 190 56 L 188 122 L 168 122 Z",
        base: "#A66A3E",
        lightColor: "#C88A5A",
        lightPath: "M 162 52 L 182 52 L 182 126 L 162 126 Z",
        extraInside: `
          <path d="M 168 74 L 188 74 M 168 88 L 188 88 M 168 102 L 188 102" stroke="#F6E6CE" stroke-width="2.6" stroke-linecap="round" />
        `,
        stroke: "#522E14",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.6,
        d: "M 160 32 L 196 32 C 198 44, 194 56, 190 60 L 166 60 C 162 56, 158 44, 160 32 Z",
        base: "#8C522B", stroke: "#4A2610",
      })}
      <circle cx="155" cy="40" r="4.5" fill="#F2C854" stroke="#754A14" stroke-width="2.6" />
      <circle cx="201" cy="40" r="4.5" fill="#F2C854" stroke="#754A14" stroke-width="2.6" />
      <circle cx="155" cy="52" r="4.5" fill="#F2C854" stroke="#754A14" stroke-width="2.6" />
      <circle cx="201" cy="52" r="4.5" fill="#F2C854" stroke="#754A14" stroke-width="2.6" />

      <!-- Figure-8 body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 178 104 C 204 104, 218 122, 210 140 C 228 152, 232 184, 216 202 C 202 216, 154 216, 140 202 C 124 184, 128 152, 146 140 C 138 122, 152 104, 178 104 Z",
        base: "#F2B644",
        lightColor: "#FCE086",
        lightPath: "M 122 100 L 234 100 L 234 152 Q 178 164 122 150 Z",
        sssColor: "#E09226",
        sssPath: "M 122 170 Q 178 184 234 168 L 234 192 L 122 192 Z",
        shadowColor: "#BE7216",
        shadowPath: "M 122 188 Q 178 202 234 186 L 234 222 L 122 222 Z",
        extraInside: jellyBlob(150, 126, 7, 12, "#FFF4C4", 18, 0.85, p),
        strokeLight: "#A66A18", stroke: "#693D0D",
      })}

      <!-- Sound hole with playful eyes above & bridge smile below -->
      <circle cx="178" cy="146" r="16" fill="#6E441A" stroke="#42260C" stroke-width="4" />
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-blink">
          <ellipse cx="164" cy="174" rx="3.4" ry="4.4" fill="#42260C" />
          <ellipse cx="192" cy="174" rx="3.4" ry="4.4" fill="#42260C" />
          <circle cx="163" cy="172.5" r="1.2" fill="#FFFFFF" />
          <circle cx="191" cy="172.5" r="1.2" fill="#FFFFFF" />
        </g>
        <rect x="162" y="186" width="32" height="9" rx="4.5" fill="#7D4A20" stroke="#42260C" stroke-width="2.8" />
        <ellipse cx="152" cy="180" rx="4" ry="2.2" fill="#F294A4" opacity="0.8" />
        <ellipse cx="204" cy="180" rx="4" ry="2.2" fill="#F294A4" opacity="0.8" />
      </g>
      <path d="M 172 56 L 172 186 M 176 56 L 176 186 M 180 56 L 180 186 M 184 56 L 184 186" stroke="#FFF4D8" stroke-width="1.4" opacity="0.8" />
    </g>
    </g>
  </svg>`;
}

/* ============================================================================
   4. take care of (照顾 / 照料) — Mint enamel watering can tending a tiny sprout
   Silhouette: Chubby curved-handle enamel watering can with rose sprinkler spout
   Base: Rounded flat enamel rim resting beside a squat terracotta plant pot
   ============================================================================ */
function buildTakeCareOf(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F3FAF5", "#DFEFE4", 228)}
    ${groundShadow(124, 236, 56, 10, "#B4CCC0")}
    ${groundShadow(262, 236, 40, 8, "#B4CCC0")}

    <!-- Continuous falling sparkling water droplets (staggered stream!) -->
    <g filter="url(#${p}-crayon-fine)">
      <path class="xx-droplet-fall" d="M 224 128 C 224 128, 218 140, 224 143 C 230 140, 224 128, 224 128 Z" fill="#82D4F4" stroke="#367C9A" stroke-width="2.4" />
      <path class="xx-droplet-fall-b" d="M 244 134 C 244 134, 238 146, 244 149 C 250 146, 244 134, 244 134 Z" fill="#82D4F4" stroke="#367C9A" stroke-width="2.4" />
      <path class="xx-droplet-fall-c" d="M 234 142 C 234 142, 228 154, 234 157 C 240 154, 234 142, 234 142 Z" fill="#B2E8FC" stroke="#367C9A" stroke-width="2.4" />
    </g>

    <!-- Happy little succulent sprout perking up as it drinks! -->
    <g class="xx-sprout-perk" style="transform-box:view-box;transform-origin:261px 228px">
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 234 196 L 288 196 L 282 228 C 282 234, 240 234, 240 228 Z",
        base: "#DF7E5C",
        lightColor: "#F4A686",
        lightPath: "M 230 192 L 266 192 L 266 234 L 230 234 Z",
        shadowColor: "#B65438",
        shadowPath: "M 266 192 L 294 192 L 294 234 L 266 234 Z",
        stroke: "#6E2E1A",
      })}
      <rect x="228" y="186" width="66" height="12" rx="5" fill="#E88E6C" stroke="#6E2E1A" stroke-width="4.2" filter="url(#${p}-crayon-fine)" />
      <!-- Two plump green sprout leaves -->
      <path d="M 261 186 C 252 162, 234 158, 232 172 C 238 182, 250 184, 261 186 Z" fill="#6EC274" stroke="#2D6232" stroke-width="4" filter="url(#${p}-crayon-fine)" />
      <path d="M 261 186 C 270 160, 290 156, 292 170 C 284 182, 272 184, 261 186 Z" fill="#7CD082" stroke="#2D6232" stroke-width="4" filter="url(#${p}-crayon-fine)" />
      <g filter="url(#${p}-crayon-fine)">
        <circle cx="252" cy="212" r="2.8" fill="#4E2414" />
        <circle cx="270" cy="212" r="2.8" fill="#4E2414" />
        <path d="M 257 218 Q 261 222 265 218" fill="none" stroke="#4E2414" stroke-width="2.6" stroke-linecap="round" />
      </g>
    </g>

    <!-- Protagonist: Mint Enamel Watering Can rocking forward to pour -->
    <g class="xx-pour-tilt" style="transform-box:view-box;transform-origin:136px 176px">
    <g transform="rotate(14 134 166)">
      <!-- Curved loop handle on left -->
      <path d="M 88 128 C 46 118, 42 186, 86 190" fill="none" stroke="#245852" stroke-width="15" stroke-linecap="round" filter="url(#${p}-crayon)" />
      <path d="M 88 128 C 46 118, 42 186, 86 190" fill="none" stroke="#6AC4BA" stroke-width="6.5" stroke-linecap="round" filter="url(#${p}-crayon)" />

      <!-- Long tapered spout -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 164 154 L 220 112 L 228 126 L 172 178 Z",
        base: "#6AC4BA",
        lightColor: "#9AE0D8",
        lightPath: "M 160 108 L 232 108 L 232 140 L 160 140 Z",
        stroke: "#245852",
      })}
      <!-- Rose sprinkler head -->
      <ellipse cx="228" cy="116" rx="9" ry="14" fill="#F2C854" stroke="#754A14" stroke-width="4" transform="rotate(-32 228 116)" filter="url(#${p}-crayon-fine)" />

      <!-- Plump enamel can body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 82 128 C 82 116, 172 116, 172 128 L 180 208 C 180 220, 74 220, 74 208 Z",
        base: "#6AC4BA",
        lightColor: "#A0E2DA",
        lightPath: "M 70 110 L 184 110 L 184 160 Q 127 170 70 158 Z",
        sssColor: "#4DA89E",
        sssPath: "M 70 176 Q 127 188 184 174 L 184 198 L 70 198 Z",
        shadowColor: "#38867E",
        shadowPath: "M 70 196 Q 127 208 184 194 L 184 224 L 70 224 Z",
        extraInside: jellyBlob(104, 144, 9, 14, "#E8F9FF", 8, 0.78, p),
        strokeLight: "#2D6B64", stroke: "#1E4A45",
      })}

      <!-- Gentle caring eyes -->
      <g filter="url(#${p}-crayon-fine)">
        <path d="M 110 162 Q 116 156 122 162" fill="none" stroke="#1E4A45" stroke-width="3.8" stroke-linecap="round" />
        <path d="M 136 162 Q 142 156 148 162" fill="none" stroke="#1E4A45" stroke-width="3.8" stroke-linecap="round" />
        <ellipse cx="104" cy="170" rx="5" ry="2.8" fill="#F4A0B4" opacity="0.78" />
        <ellipse cx="154" cy="170" rx="5" ry="2.8" fill="#F4A0B4" opacity="0.78" />
        <path d="M 124 172 Q 129 178 134 172" fill="none" stroke="#1E4A45" stroke-width="3.2" stroke-linecap="round" />
      </g>
    </g>
    </g>
  </svg>`;
}

/* ============================================================================
   5. take out (取出 / 倒垃圾) — Pedal tin bin flipping open to pop out a neat tied bag
   Silhouette: Ribbed cream-sage cylindrical tin bin + hinged dome lid wide open
   Base: Wide stepped dark-sage rubberized ring foot + front foot pedal
   ============================================================================ */
function buildTakeOut(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F6F9F2", "#E4ECE0", 228)}
    ${groundShadow(180, 236, 62, 10, "#BAC6B2")}

    <!-- Tied sage-lavender rubbish bag popping boldly upward out of the bin -->
    <g>
      <!-- Animated upward whoosh curves -->
      <path class="xx-dash-flow-rev" d="M 102 106 Q 110 82 124 72" fill="none" stroke="#6FA4B4" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round" />
      <path class="xx-dash-flow-rev" d="M 258 106 Q 250 82 236 72" fill="none" stroke="#6FA4B4" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round" />
      <g class="xx-bin-bag-pop">
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 136 122 C 128 96, 146 72, 166 72 C 160 58, 170 46, 180 54 C 190 46, 200 58, 194 72 C 214 72, 232 96, 224 122 Z",
        base: "#8EB8C8",
        lightColor: "#BAE0EE",
        lightPath: "M 124 44 L 236 44 L 236 92 L 124 92 Z",
        shadowColor: "#628EA0",
        shadowPath: "M 124 102 L 236 102 L 236 130 L 124 130 Z",
        extraInside: jellyBlob(156, 86, 8, 5, "#E8F9FF", -20, 0.85, p),
        stroke: "#365C6B",
      })}
      <!-- Cute coral tie bow -->
      <rect x="164" y="68" width="32" height="8" rx="4" fill="#E8745E" stroke="#6E231D" stroke-width="3" filter="url(#${p}-crayon-fine)" />
      </g>
    </g>

    <!-- Hinged dome lid swinging dramatically open/closed on its left hinge! -->
    <g transform="rotate(-12 128 124)">
    <g class="xx-lid-swing" style="transform-box:view-box;transform-origin:128px 124px">
      ${paintedForm({
        prefix: p, strokeWidth: 5,
        d: "M 120 124 C 122 92, 232 92, 234 124 Z",
        base: "#7BA886",
        lightColor: "#A6CCA8",
        lightPath: "M 116 86 L 238 86 L 238 110 L 116 110 Z",
        extraInside: jellyBlob(162, 104, 11, 4.5, "#DCF6DC", -10, 0.8, p),
        stroke: "#33543A",
      })}
    </g>
    </g>

    <!-- Wide stepped rubber base + foot pedal -->
    <rect x="122" y="218" width="116" height="14" rx="6" fill="#46684E" stroke="#263B2B" stroke-width="4.4" filter="url(#${p}-crayon-fine)" />
    <rect x="162" y="220" width="36" height="14" rx="5" fill="#E8745E" stroke="#6E231D" stroke-width="3.8" filter="url(#${p}-crayon-fine)" />

    <!-- Protagonist: Ribbed Cream-Sage Cylindrical Pedal Bin -->
    ${paintedForm({
      prefix: p, strokeWidth: 5.4,
      d: "M 128 124 L 232 124 L 226 218 C 226 226, 134 226, 134 218 Z",
      base: "#A4CCA8",
      lightColor: "#C8E6CA",
      lightPath: "M 124 120 L 236 120 L 236 168 Q 180 176 124 166 Z",
      shadowColor: "#78A47C",
      shadowPath: "M 124 190 Q 180 202 236 188 L 236 228 L 124 228 Z",
      extraInside: `
        <path d="M 152 138 L 154 206 M 180 138 L 180 206 M 208 138 L 206 206" stroke="#78A47C" stroke-width="3.4" stroke-linecap="round" opacity="0.55" />
        ${jellyBlob(148, 144, 6, 14, "#EAFCE8", 0, 0.72, p)}
      `,
      strokeLight: "#466E4C", stroke: "#28442C",
    })}

    <!-- Wide open bin rim -->
    <ellipse cx="180" cy="124" rx="53" ry="10" fill="#527658" stroke="#28442C" stroke-width="4.4" filter="url(#${p}-crayon-fine)" />

    <!-- Cheerful front face -->
    <g filter="url(#${p}-crayon-fine)">
      <g class="xx-eye-blink">
        <ellipse cx="164" cy="172" rx="4.2" ry="5.5" fill="#28442C" />
        <ellipse cx="196" cy="172" rx="4.2" ry="5.5" fill="#28442C" />
        <circle cx="162.5" cy="170" r="1.5" fill="#FFFFFF" />
        <circle cx="194.5" cy="170" r="1.5" fill="#FFFFFF" />
      </g>
      <ellipse cx="152" cy="180" rx="5" ry="2.8" fill="#F4A4B4" opacity="0.82" />
      <ellipse cx="208" cy="180" rx="5" ry="2.8" fill="#F4A4B4" opacity="0.82" />
      <path d="M 172 180 Q 180 189 188 180" fill="none" stroke="#28442C" stroke-width="3.4" stroke-linecap="round" />
    </g>
  </svg>`;
}

/* ============================================================================
   6. take in (吸入 / 吸收) — Plump sky-blue whale-teapot inhaling swirling air ribbons
   Silhouette: Squat porcelain whale-shaped kettle with curled tail & wide spout
   Base: Glazed porcelain circular foot ring (ZERO feet!)
   ============================================================================ */
function buildTakeIn(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F0F6FD", "#DCE8F6", 228)}
    ${groundShadow(168, 236, 62, 10, "#B4C4D8")}

    <!-- Swirling pastel breeze ribbons rushing IN toward the spout (staggered) -->
    <g filter="url(#${p}-crayon-fine)">
      <g class="xx-wind-in">
        <path d="M 318 118 C 288 106, 272 126, 244 132" fill="none" stroke="#5EB8C8" stroke-width="4.6" stroke-linecap="round" />
        <path d="M 254 122 L 240 133 L 256 140" fill="none" stroke="#5EB8C8" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="272" cy="112" r="4" fill="#F4A8D4" />
      </g>
      <g class="xx-wind-in-b">
        <path d="M 312 158 C 284 166, 266 150, 242 146" fill="none" stroke="#7EBCE6" stroke-width="4.2" stroke-linecap="round" />
        <circle cx="294" cy="138" r="4.8" fill="#F6D05A" stroke="#9E6E14" stroke-width="2" />
      </g>
    </g>

    <!-- Glazed porcelain ring foot -->
    <rect x="116" y="216" width="102" height="14" rx="7" fill="#4C6D9A" stroke="#243A58" stroke-width="4.2" filter="url(#${p}-crayon-fine)" />

    <!-- Protagonist: Plump Sky-Blue Whale Kettle visibly puffing & inhaling deeply -->
    <g class="xx-breathe-inhale" style="transform-box:view-box;transform-origin:156px 218px">
      <!-- Tail fin wagging happily on the left -->
      <g class="xx-sway" style="transform-box:view-box;transform-origin:94px 168px">
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 92 178 C 66 176, 52 152, 62 138 C 72 144, 78 156, 86 156 C 90 140, 102 136, 106 150 C 108 164, 100 176, 92 178 Z",
        base: "#6C9ED6",
        lightColor: "#9AC2EE",
        lightPath: "M 50 134 L 110 134 L 110 162 L 50 162 Z",
        stroke: "#26446B",
      })}
      </g>

      <!-- Wide curved inhale snout on right -->
      ${paintedForm({
        prefix: p, strokeWidth: 5,
        d: "M 206 138 C 226 128, 242 128, 244 142 C 246 154, 232 162, 208 160 Z",
        base: "#5E92CE",
        shadowColor: "#426FA6",
        shadowPath: "M 204 148 L 248 148 L 248 166 L 204 166 Z",
        stroke: "#26446B",
      })}

      <!-- Big plump whale-kettle body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 86 164 C 82 114, 126 92, 168 96 C 206 100, 224 126, 222 168 C 220 206, 194 222, 158 222 C 118 222, 90 200, 86 164 Z",
        base: "#72A6DE",
        lightColor: "#A6CEF2",
        lightPath: "M 78 88 L 228 88 L 228 148 Q 154 162 78 146 Z",
        sssColor: "#5888C2",
        sssPath: "M 78 176 Q 154 192 228 174 L 228 198 L 78 198 Z",
        shadowColor: "#406BA0",
        shadowPath: "M 78 194 Q 154 210 228 192 L 228 230 L 78 230 Z",
        extraInside: `
          <!-- Cream ribbed belly -->
          <path d="M 104 186 C 128 178, 186 178, 210 186 L 210 224 L 104 224 Z" fill="#F2F6FC" />
          ${jellyBlob(128, 122, 14, 6.5, "#E8F9FF", -20, 0.88, p)}
        `,
        strokeLight: "#345888", stroke: "#21385A",
      })}

      <!-- Happy puffed cheeks inhale expression -->
      <g filter="url(#${p}-crayon-fine)">
        <path d="M 164 144 Q 171 137 178 144" fill="none" stroke="#1E3454" stroke-width="3.8" stroke-linecap="round" />
        <path d="M 192 144 Q 199 137 206 144" fill="none" stroke="#1E3454" stroke-width="3.8" stroke-linecap="round" />
        <ellipse cx="164" cy="158" rx="7" ry="4.2" fill="#F4A0B8" opacity="0.86" />
        <circle cx="192" cy="158" r="4.5" fill="#21385A" />
        <circle cx="190.5" cy="156.5" r="1.4" fill="#FFFFFF" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   7. take down (记录 / 记下) — Spiral memo pad & teal fountain pen jotting notes
   Silhouette: Rounded top-spiral mustard-cream notepad + tilted teal pen
   Base: Flat stacked paper bottom edge (NO feet!)
   ============================================================================ */
function buildTakeDown(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF7EE", "#EFE5D0", 228)}
    ${groundShadow(168, 236, 70, 10, "#CBBFA4")}

    <!-- Protagonist: Spiral Memo Pad Sprite -->
    <g transform="rotate(-5 162 146)">
    <g class="xx-breathe">
      <!-- Thick stacked paper backing -->
      ${paintedForm({
        prefix: p, strokeWidth: 5,
        d: "M 98 76 C 98 66, 224 66, 224 76 L 228 220 C 228 228, 102 228, 102 220 Z",
        base: "#E6D2B2",
        shadowColor: "#CEB48E",
        shadowPath: "M 96 206 L 234 206 L 234 234 L 96 234 Z",
        stroke: "#6E5232",
      })}

      <!-- Main cream notepad sheet -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 94 68 C 94 58, 218 58, 218 68 L 222 212 C 222 220, 98 220, 98 212 Z",
        base: "#FFFDF6",
        lightColor: "#FFFFFF",
        lightPath: "M 90 54 L 226 54 L 226 110 L 90 110 Z",
        shadowColor: "#EFE4CC",
        shadowPath: "M 90 190 L 226 190 L 226 226 L 90 226 Z",
        extraInside: `
          <!-- Ruled note lines -->
          <path d="M 116 118 L 198 118 M 116 144 L 198 144 M 116 170 L 182 170 M 116 194 L 164 194" stroke="#C8DCE6" stroke-width="3" stroke-linecap="round" />
          <!-- Hand-jotted checklist stars & scribbles -->
          <circle cx="118" cy="112" r="4" fill="#F2B844" />
          <path d="M 128 113 Q 140 107 150 113 T 174 113" fill="none" stroke="#367C7A" stroke-width="3.6" stroke-linecap="round" />
          <circle cx="118" cy="138" r="4" fill="#E8745E" />
          <path d="M 128 139 Q 140 133 152 139 T 182 139" fill="none" stroke="#367C7A" stroke-width="3.6" stroke-linecap="round" />
          <circle cx="118" cy="164" r="4" fill="#6AC4BA" />
          <path class="xx-dash-flow" d="M 128 165 Q 142 159 156 165 T 184 165" fill="none" stroke="#367C7A" stroke-width="3.8" stroke-dasharray="8 4" stroke-linecap="round" />
        `,
        strokeLight: "#8A6A42", stroke: "#5C4224",
      })}

      <!-- Mustard top header band + brass spiral rings -->
      <path d="M 94 68 C 94 58, 218 58, 218 68 L 218 86 L 94 86 Z" fill="#F2BE48" stroke="#6E4A16" stroke-width="4.4" filter="url(#${p}-crayon-fine)" />
      <g filter="url(#${p}-crayon-fine)">
        <path d="M 116 68 C 116 48, 128 48, 128 68" fill="none" stroke="#6E5232" stroke-width="4.6" stroke-linecap="round" />
        <path d="M 142 68 C 142 48, 154 48, 154 68" fill="none" stroke="#6E5232" stroke-width="4.6" stroke-linecap="round" />
        <path d="M 168 68 C 168 48, 180 48, 180 68" fill="none" stroke="#6E5232" stroke-width="4.6" stroke-linecap="round" />
        <path d="M 194 68 C 194 48, 206 48, 206 68" fill="none" stroke="#6E5232" stroke-width="4.6" stroke-linecap="round" />
      </g>

      <!-- Cute focused eyes scanning the note lines -->
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-scan-lr">
          <ellipse cx="182" cy="196" rx="3.4" ry="4.4" fill="#4E3824" />
          <ellipse cx="198" cy="196" rx="3.4" ry="4.4" fill="#4E3824" />
          <circle cx="181" cy="194.5" r="1.2" fill="#FFFFFF" />
          <circle cx="197" cy="194.5" r="1.2" fill="#FFFFFF" />
        </g>
        <path d="M 186 204 Q 190 208 194 204" fill="none" stroke="#4E3824" stroke-width="2.6" stroke-linecap="round" />
      </g>
    </g>
    </g>

    <!-- Animated Teal Fountain Pen unmistakably scribbling across the pad! -->
    <g class="xx-pen-scribble">
    <g transform="rotate(34 226 122)">
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 214 54 C 214 40, 238 40, 238 54 L 238 148 L 226 178 L 214 148 Z",
        base: "#4FB4AE",
        lightColor: "#86DCD6",
        lightPath: "M 210 38 L 228 38 L 228 182 L 210 182 Z",
        shadowColor: "#2C7E7A",
        shadowPath: "M 228 38 L 244 38 L 244 182 L 228 182 Z",
        extraInside: jellyBlob(221, 78, 3.6, 12, "#E8F9FF", 0, 0.85, p),
        stroke: "#1E4A47",
      })}
      <!-- Brass collar & nib tip -->
      <rect x="213" y="136" width="26" height="11" rx="3" fill="#F2C854" stroke="#754A14" stroke-width="3.2" filter="url(#${p}-crayon-fine)" />
      <path d="M 216 148 L 236 148 L 226 180 Z" fill="#F8E2A4" stroke="#754A14" stroke-width="3.4" filter="url(#${p}-crayon-fine)" />
    </g>
    </g>
  </svg>`;
}

/* ============================================================================
   8. take after (长得像 / 随谁) — Twin cobalt octagonal moka-pots (big & mini)
   Silhouette: Big vintage espresso moka-pot & identical miniature baby moka-pot
   Base: Twin faceted octagonal metal bases (zero feet!)
   ============================================================================ */
function buildTakeAfter(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F3F5FC", "#E3E8F6", 228)}
    ${groundShadow(124, 236, 48, 9, "#BCC4DC")}
    ${groundShadow(242, 236, 36, 8, "#BCC4DC")}

    <!-- Playful matching "ditto" badge floating & pulsing above -->
    <g class="xx-float" filter="url(#${p}-crayon-fine)">
      <g class="xx-pulse">
        <ellipse cx="192" cy="70" rx="22" ry="15" fill="#FCE27C" stroke="#9A6216" stroke-width="3.8" />
        <path d="M 183 66 L 201 66 M 183 74 L 201 74" stroke="#9A6216" stroke-width="4" stroke-linecap="round" />
      </g>
    </g>

    <!-- Big Parent Moka-Pot (left, nodding in mirror sync!) -->
    <g class="xx-tilt-twin-a" style="transform-box:view-box;transform-origin:124px 232px">
      <!-- Curved black handle -->
      <path d="M 86 106 C 52 106, 48 158, 76 168" fill="none" stroke="#2C3248" stroke-width="14" stroke-linecap="round" filter="url(#${p}-crayon)" />
      <!-- Spout -->
      <path d="M 158 102 L 178 108 L 160 128 Z" fill="#526FA8" stroke="#243458" stroke-width="4.4" stroke-linejoin="round" filter="url(#${p}-crayon-fine)" />
      <!-- Lower octagonal boiler -->
      ${paintedForm({
        prefix: p, strokeWidth: 5,
        d: "M 88 164 L 160 164 L 168 228 C 168 234, 80 234, 80 228 Z",
        base: "#5E7EC0",
        lightColor: "#8EAEE8",
        lightPath: "M 76 160 L 122 160 L 122 238 L 76 238 Z",
        shadowColor: "#3D5890",
        shadowPath: "M 134 160 L 174 160 L 174 238 L 134 238 Z",
        stroke: "#243458",
      })}
      <!-- Waist collar -->
      <rect x="86" y="156" width="76" height="12" rx="4" fill="#F2BE48" stroke="#754A14" stroke-width="4" filter="url(#${p}-crayon-fine)" />
      <!-- Upper octagonal chamber -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 82 96 L 166 96 L 160 156 L 88 156 Z",
        base: "#5E7EC0",
        lightColor: "#8EAEE8",
        lightPath: "M 78 92 L 122 92 L 122 160 L 78 160 Z",
        shadowColor: "#3D5890",
        shadowPath: "M 134 92 L 170 92 L 170 160 L 134 160 Z",
        extraInside: jellyBlob(104, 114, 6, 12, "#E8F4FF", 6, 0.8, p),
        stroke: "#243458",
      })}
      <!-- Lid + knob -->
      <path d="M 80 96 C 102 74, 146 74, 168 96 Z" fill="#4C6AA8" stroke="#243458" stroke-width="4.8" stroke-linejoin="round" filter="url(#${p}-crayon-fine)" />
      <circle cx="124" cy="68" r="8" fill="#2C3248" stroke="#181C2A" stroke-width="3.6" filter="url(#${p}-crayon-fine)" />
      <!-- Identical happy winking face -->
      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="110" cy="126" rx="4" ry="5.2" fill="#1C2844" />
        <path d="M 132 126 Q 138 120 144 126" fill="none" stroke="#1C2844" stroke-width="3.6" stroke-linecap="round" />
        <circle cx="108.5" cy="124" r="1.4" fill="#FFFFFF" />
        <ellipse cx="98" cy="134" rx="4.5" ry="2.5" fill="#F4A0B8" opacity="0.82" />
        <ellipse cx="150" cy="134" rx="4.5" ry="2.5" fill="#F4A0B8" opacity="0.82" />
        <path d="M 118 136 Q 124 142 130 136" fill="none" stroke="#1C2844" stroke-width="3.2" stroke-linecap="round" />
      </g>
    </g>

    <!-- Mini Baby Moka-Pot (right, identical silhouette nodding in mirror sync!) -->
    <g class="xx-tilt-twin-b" style="transform-box:view-box;transform-origin:242px 232px">
      <path d="M 270 156 C 294 156, 296 194, 276 200" fill="none" stroke="#2C3248" stroke-width="10" stroke-linecap="round" filter="url(#${p}-crayon)" />
      <path d="M 216 154 L 200 158 L 214 172 Z" fill="#526FA8" stroke="#243458" stroke-width="4" stroke-linejoin="round" filter="url(#${p}-crayon-fine)" />
      ${paintedForm({
        prefix: p, strokeWidth: 4.6,
        d: "M 216 194 L 268 194 L 274 230 C 274 234, 210 234, 210 230 Z",
        base: "#6C8ED0",
        lightColor: "#9AB8F0",
        lightPath: "M 206 190 L 242 190 L 242 238 L 206 238 Z",
        stroke: "#243458",
      })}
      <rect x="214" y="188" width="56" height="9" rx="3" fill="#F2BE48" stroke="#754A14" stroke-width="3.4" filter="url(#${p}-crayon-fine)" />
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 212 146 L 272 146 L 268 188 L 216 188 Z",
        base: "#6C8ED0",
        lightColor: "#9AB8F0",
        lightPath: "M 208 142 L 242 142 L 242 192 L 208 192 Z",
        extraInside: jellyBlob(228, 158, 4.5, 8, "#E8F4FF", 6, 0.8, p),
        stroke: "#243458",
      })}
      <path d="M 210 146 C 226 130, 258 130, 274 146 Z" fill="#526FA8" stroke="#243458" stroke-width="4.2" stroke-linejoin="round" filter="url(#${p}-crayon-fine)" />
      <circle cx="242" cy="126" r="6" fill="#2C3248" stroke="#181C2A" stroke-width="3" filter="url(#${p}-crayon-fine)" />
      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="232" cy="168" rx="3.4" ry="4.4" fill="#1C2844" />
        <path d="M 248 168 Q 253 163 258 168" fill="none" stroke="#1C2844" stroke-width="3.2" stroke-linecap="round" />
        <circle cx="231" cy="166.5" r="1.2" fill="#FFFFFF" />
        <ellipse cx="223" cy="174" rx="3.8" ry="2.2" fill="#F4A0B8" opacity="0.82" />
        <ellipse cx="262" cy="174" rx="3.8" ry="2.2" fill="#F4A0B8" opacity="0.82" />
        <path d="M 238 175 Q 242 180 246 175" fill="none" stroke="#1C2844" stroke-width="2.8" stroke-linecap="round" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   9. take over (接管 / 接手) — Relay baton arcing onto an energetic teal service bell
   Silhouette: Dome teal hotel bell + brass plunger catching a golden baton
   Base: Wide flared dark-slate metal rim
   ============================================================================ */
function buildTakeOver(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF5F2", "#EFE2DC", 228)}
    ${groundShadow(104, 236, 40, 8, "#CBB8B0")}
    ${groundShadow(238, 236, 60, 10, "#CBB8B0")}

    <!-- Sleepy coral hourglass/token handing off on the left -->
    <g class="xx-breathe" opacity="0.88">
      ${paintedForm({
        prefix: p, strokeWidth: 4.6,
        d: "M 66 174 C 66 150, 138 150, 138 174 L 138 220 C 138 232, 66 232, 66 220 Z",
        base: "#E48C78",
        lightColor: "#F6B4A2",
        lightPath: "M 62 146 L 142 146 L 142 180 L 62 180 Z",
        shadowColor: "#BC624E",
        shadowPath: "M 62 204 L 142 204 L 142 238 L 62 238 Z",
        stroke: "#6E2E22",
      })}
      <g filter="url(#${p}-crayon-fine)">
        <path d="M 86 190 Q 92 195 98 190" fill="none" stroke="#5E241A" stroke-width="3.2" stroke-linecap="round" />
        <path d="M 106 190 Q 112 195 118 190" fill="none" stroke="#5E241A" stroke-width="3.2" stroke-linecap="round" />
        <path d="M 98 202 L 106 202" stroke="#5E241A" stroke-width="2.8" stroke-linecap="round" />
      </g>
    </g>

    <!-- Glowing handoff arc & golden relay baton soaring right onto the bell! -->
    <path class="xx-dash-flow" d="M 108 124 Q 170 64 230 112" fill="none" stroke="#E5A238" stroke-width="4.4" stroke-dasharray="7 6" stroke-linecap="round" opacity="0.92" />
    <g class="xx-baton-arc">
      <g transform="rotate(-14 174 88)">
        ${paintedForm({
          prefix: p, strokeWidth: 4.4, fine: true,
          d: "M 142 78 L 206 78 C 214 78, 214 98, 206 98 L 142 98 C 134 98, 134 78, 142 78 Z",
          base: "#F6C844",
          lightColor: "#FFF2A4",
          lightPath: "M 132 74 L 216 74 L 216 88 L 132 88 Z",
          extraInside: `<rect x="164" y="76" width="18" height="24" fill="#DE6854" />`,
          stroke: "#8A5012",
        })}
      </g>
    </g>

    <!-- Protagonist: Energetic Teal Service Bell ringing when baton arrives! -->
    <g class="xx-bell-ring" style="transform-box:view-box;transform-origin:238px 226px">
      <!-- Ringing sound sparkles -->
      <path class="xx-sparkle" d="M 288 126 L 290.5 132 L 296.5 134.5 L 290.5 137 L 288 143 L 285.5 137 L 279.5 134.5 L 285.5 132 Z" fill="#F6C844" stroke="#9A5E14" stroke-width="1.8" filter="url(#${p}-crayon-fine)" />
      <!-- Brass plunger on top -->
      <rect x="232" y="128" width="12" height="18" fill="#D8A034" stroke="#6E4412" stroke-width="3.6" filter="url(#${p}-crayon-fine)" />
      <ellipse cx="238" cy="126" rx="18" ry="8" fill="#F6C844" stroke="#6E4412" stroke-width="4.2" filter="url(#${p}-crayon-fine)" />

      <!-- Bell dome -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 178 214 C 178 144, 298 144, 298 214 Z",
        base: "#4FB4AE",
        lightColor: "#88DDD6",
        lightPath: "M 172 138 L 304 138 L 304 182 Q 238 190 172 180 Z",
        shadowColor: "#2E807C",
        shadowPath: "M 172 198 Q 238 208 304 196 L 304 222 L 172 222 Z",
        extraInside: jellyBlob(214, 166, 12, 5.5, "#E8F9FF", -24, 0.88, p),
        strokeLight: "#2D6B68", stroke: "#1E4644",
      })}

      <!-- Wide dark-slate flared rim -->
      <rect x="170" y="212" width="136" height="18" rx="8" fill="#3B4A5E" stroke="#1E2836" stroke-width="4.8" filter="url(#${p}-crayon-fine)" />

      <!-- Confident sparkle eyes -->
      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="222" cy="190" rx="4.2" ry="5.5" fill="#1C3634" />
        <ellipse cx="254" cy="190" rx="4.2" ry="5.5" fill="#1C3634" />
        <circle cx="220.5" cy="188" r="1.6" fill="#FFFFFF" />
        <circle cx="252.5" cy="188" r="1.6" fill="#FFFFFF" />
        <ellipse cx="210" cy="198" rx="5" ry="2.8" fill="#F4A0B4" opacity="0.82" />
        <ellipse cx="266" cy="198" rx="5" ry="2.8" fill="#F4A0B8" opacity="0.82" />
        <path d="M 230 198 Q 238 206 246 198" fill="none" stroke="#1C3634" stroke-width="3.4" stroke-linecap="round" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   10. take back (收回 / 拿回) — Retro cassette tape reeling a ribbon back in
   Silhouette: Beveled cream-coral cassette housing with twin spinning gear-spools
   Base: Flat rectangular cassette bottom edge
   ============================================================================ */
function buildTakeBack(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF6F0", "#EFE2D4", 228)}
    ${groundShadow(180, 236, 78, 10, "#CBB6A0")}

    <!-- Animated rewind arrow circling back above the tape -->
    <g filter="url(#${p}-crayon-fine)">
      <path class="xx-dash-flow" d="M 236 68 C 204 42, 148 44, 120 72" fill="none" stroke="#DE6854" stroke-width="5" stroke-dasharray="8 5" stroke-linecap="round" />
      <path class="xx-pulse" d="M 118 54 L 116 74 L 136 72" fill="none" stroke="#DE6854" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Fluttering tape ribbon being retracted back into the cassette -->
    <g class="xx-ribbon-retract" style="transform-box:view-box;transform-origin:262px 160px">
      <path d="M 262 192 C 296 192, 314 166, 294 146 C 280 132, 296 112, 316 118" fill="none" stroke="#3D2B24" stroke-width="5.2" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
    </g>

    <!-- Protagonist: Retro Butter-Cream Cassette Tape Sprite -->
    <g class="xx-breathe">
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 92 94 C 92 84, 268 84, 268 94 L 268 220 C 268 230, 92 230, 92 220 Z",
        base: "#F6E8CC",
        lightColor: "#FFF8EA",
        lightPath: "M 88 80 L 272 80 L 272 132 L 88 132 Z",
        shadowColor: "#DEC69E",
        shadowPath: "M 88 196 L 272 196 L 272 236 L 88 236 Z",
        extraInside: `
          <!-- Coral top label band -->
          <rect x="108" y="98" width="144" height="28" rx="6" fill="#E67A62" stroke="#6E281C" stroke-width="3.6" />
          <path d="M 124 112 L 198 112" stroke="#FFF4DC" stroke-width="3.4" stroke-linecap="round" />
          ${jellyBlob(118, 92, 10, 4, "#FFFFFF", 0, 0.72, p)}
        `,
        strokeLight: "#8A6A42", stroke: "#543C20",
      })}

      <!-- Smoked glass spool window -->
      <rect x="116" y="138" width="128" height="44" rx="14" fill="#465266" stroke="#262E3C" stroke-width="4.2" filter="url(#${p}-crayon-fine)" />
      <!-- Left reel spinning counter-clockwise (rewinding!) -->
      <g class="xx-gear-ccw" style="transform-box:view-box;transform-origin:148px 160px">
        <circle cx="148" cy="160" r="14" fill="#FFFDF6" stroke="#262E3C" stroke-width="3.6" />
        <path d="M 148 148 L 148 172 M 136 160 L 160 160 M 140 152 L 156 168 M 156 152 L 140 168" stroke="#DE6854" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="148" cy="160" r="5" fill="#465266" />
      </g>
      <!-- Right reel spinning counter-clockwise (rewinding!) -->
      <g class="xx-gear-ccw" style="transform-box:view-box;transform-origin:212px 160px">
        <circle cx="212" cy="160" r="14" fill="#FFFDF6" stroke="#262E3C" stroke-width="3.6" />
        <path d="M 212 148 L 212 172 M 200 160 L 224 160 M 204 152 L 220 168 M 220 152 L 204 168" stroke="#DE6854" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="212" cy="160" r="5" fill="#465266" />
      </g>

      <!-- Trapezoid bottom magnetic read guard + cute smile -->
      <path d="M 118 228 L 130 194 L 230 194 L 242 228 Z" fill="#D4BEA0" stroke="#543C20" stroke-width="4" stroke-linejoin="round" filter="url(#${p}-crayon-fine)" />
      <g filter="url(#${p}-crayon-fine)">
        <circle cx="164" cy="210" r="3.4" fill="#4E3820" />
        <circle cx="196" cy="210" r="3.4" fill="#4E3820" />
        <path d="M 174 214 Q 180 220 186 214" fill="none" stroke="#4E3820" stroke-width="3" stroke-linecap="round" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   11. take apart (拆开 / 拆卸) — Toy wooden clock lifting its lid to show tiny gears
   Silhouette: Square coral-wood toy clock plinth + floating lifted brass dome lid
   Base: Beveled walnut wood-block plinth with corner brass studs
   ============================================================================ */
function buildTakeApart(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F9F6F0", "#ECE4D6", 228)}
    ${groundShadow(180, 236, 68, 10, "#C6BBA8")}

    <!-- Exposed brass & teal gears continuously meshing CW/CCW inside! -->
    <g filter="url(#${p}-crayon-fine)">
      <g class="xx-gear-cw" style="transform-box:view-box;transform-origin:156px 138px">
        <path d="M 156 116 L 156 160 M 134 138 L 178 138 M 140 122 L 172 154 M 172 122 L 140 154" stroke="#754A14" stroke-width="6.4" stroke-linecap="round" />
        <circle cx="156" cy="138" r="16" fill="#F2BE48" stroke="#754A14" stroke-width="4" />
        <circle cx="156" cy="138" r="5.5" fill="#FFF4DC" stroke="#754A14" stroke-width="2.8" />
        <circle cx="156" cy="128" r="2.2" fill="#754A14" />
      </g>

      <g class="xx-gear-ccw" style="transform-box:view-box;transform-origin:204px 144px">
        <path d="M 204 126 L 204 162 M 186 144 L 222 144 M 191 131 L 217 157 M 217 131 L 191 157" stroke="#245852" stroke-width="5.6" stroke-linecap="round" />
        <circle cx="204" cy="144" r="13" fill="#6AC4BA" stroke="#245852" stroke-width="3.8" />
        <circle cx="204" cy="144" r="4.5" fill="#E8F9FF" stroke="#245852" stroke-width="2.6" />
        <circle cx="204" cy="136" r="2" fill="#245852" />
      </g>
    </g>

    <!-- Lifted top dome cap opening cleanly apart from the base! -->
    <g class="xx-lift-off">
    <g transform="rotate(-8 180 78)">
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 118 96 C 118 46, 242 46, 242 96 Z",
        base: "#DE6854",
        lightColor: "#F2907E",
        lightPath: "M 112 40 L 248 40 L 248 72 L 112 72 Z",
        shadowColor: "#B04234",
        shadowPath: "M 112 82 L 248 82 L 248 102 L 112 102 Z",
        extraInside: jellyBlob(154, 62, 11, 5, "#FAD0EE", -20, 0.85, p),
        strokeLight: "#A63E34", stroke: "#6E231D",
      })}
      <circle cx="180" cy="44" r="8" fill="#F2BE48" stroke="#754A14" stroke-width="3.8" filter="url(#${p}-crayon-fine)" />
    </g>
    </g>

    <!-- Animated separation dashes -->
    <path class="xx-dash-flow-rev" d="M 118 112 L 118 138 M 242 112 L 242 138" stroke="#A68E72" stroke-width="3.6" stroke-dasharray="5 5" stroke-linecap="round" />

    <!-- Protagonist base: Square beveled wood-block toy box -->
    ${paintedForm({
      prefix: p, strokeWidth: 5.4,
      d: "M 118 156 L 242 156 L 246 222 C 246 232, 114 232, 114 222 Z",
      base: "#D8A468",
      lightColor: "#F0C892",
      lightPath: "M 110 152 L 250 152 L 250 184 L 110 184 Z",
      shadowColor: "#B07A42",
      shadowPath: "M 110 202 L 250 202 L 250 236 L 110 236 Z",
      extraInside: `
        <!-- Corner brass studs -->
        <circle cx="130" cy="170" r="3.6" fill="#F6D068" stroke="#754A14" stroke-width="2" />
        <circle cx="230" cy="170" r="3.6" fill="#F6D068" stroke="#754A14" stroke-width="2" />
        <circle cx="130" cy="214" r="3.6" fill="#F6D068" stroke="#754A14" stroke-width="2" />
        <circle cx="230" cy="214" r="3.6" fill="#F6D068" stroke="#754A14" stroke-width="2" />
      `,
      stroke: "#5E3C1A",
    })}
    <!-- Curious surprised eyes glancing up at the floating lid! -->
    <g filter="url(#${p}-crayon-fine)">
      <g class="xx-eye-scan-ud">
        <circle cx="162" cy="192" r="5" fill="#462812" />
        <circle cx="198" cy="192" r="5" fill="#462812" />
        <circle cx="160.5" cy="190" r="1.6" fill="#FFFFFF" />
        <circle cx="196.5" cy="190" r="1.6" fill="#FFFFFF" />
      </g>
      <circle cx="180" cy="204" r="4.2" fill="#E67A62" stroke="#5E241A" stroke-width="2.4" />
    </g>
  </svg>`;
}

/* ============================================================================
   12. take turns (轮流) — Two-tone glass hourglass flipping coral & mint sand
   Silhouette: Turned walnut end-caps + pinched glass waist with coral/mint sand
   Base: Rounded walnut circular base cap
   ============================================================================ */
function buildTakeTurns(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F4F9F9", "#E2EEEE", 228)}
    ${groundShadow(180, 236, 56, 10, "#B4CACA")}

    <!-- Twin curved swap arrows chasing around the hourglass -->
    <g filter="url(#${p}-crayon-fine)">
      <path class="xx-dash-flow" d="M 96 168 C 72 134, 86 90, 120 78" fill="none" stroke="#DE6854" stroke-width="4.6" stroke-dasharray="8 5" stroke-linecap="round" />
      <path class="xx-pulse" d="M 108 72 L 122 77 L 116 92" fill="none" stroke="#DE6854" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />

      <path class="xx-dash-flow" d="M 264 102 C 288 136, 274 180, 240 192" fill="none" stroke="#4FB4AE" stroke-width="4.6" stroke-dasharray="8 5" stroke-linecap="round" />
      <path class="xx-pulse" d="M 252 198 L 238 193 L 244 178" fill="none" stroke="#4FB4AE" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Protagonist: Charming Two-Tone Hourglass Sprite rocking side-to-side -->
    <g class="xx-hourglass-rock" style="transform-box:view-box;transform-origin:180px 224px">
      <!-- Glass bulbs -->
      ${paintedForm({
        prefix: p, strokeWidth: 5,
        d: "M 134 64 L 226 64 C 226 112, 194 128, 188 136 C 194 144, 226 160, 226 212 L 134 212 C 134 160, 166 144, 172 136 C 166 128, 134 112, 134 64 Z",
        base: "#EAF8FA",
        lightColor: "#FFFFFF",
        lightPath: "M 130 60 L 180 60 L 180 218 L 130 218 Z",
        extraInside: `
          <!-- Upper coral sand chamber -->
          <path d="M 142 94 L 218 94 C 214 116, 192 128, 180 134 C 168 128, 146 116, 142 94 Z" fill="#F08A74" />
          <!-- Continuous falling sand grains streaming down the waist! -->
          <circle class="xx-sand-stream" cx="180" cy="142" r="3.4" fill="#F08A74" />
          <circle class="xx-sand-stream-b" cx="180" cy="144" r="3.2" fill="#5CC2BA" />
          <!-- Lower mint sand dune -->
          <path d="M 136 212 C 148 176, 212 176, 224 212 Z" fill="#6AC8C0" />
          ${jellyBlob(154, 84, 5.5, 14, "#FFFFFF", 14, 0.85, p)}
        `,
        stroke: "#4E787C",
      })}

      <!-- Turned walnut top & bottom caps -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 122 50 C 122 42, 238 42, 238 50 L 238 66 C 238 72, 122 72, 122 66 Z",
        base: "#9E6A42",
        lightColor: "#C48E62",
        lightPath: "M 118 40 L 242 40 L 242 56 L 118 56 Z",
        stroke: "#4E2E16",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 122 210 C 122 204, 238 204, 238 210 L 238 226 C 238 234, 122 234, 122 226 Z",
        base: "#9E6A42",
        lightColor: "#C48E62",
        lightPath: "M 118 202 L 242 202 L 242 216 L 118 216 Z",
        stroke: "#4E2E16",
      })}

      <!-- Tiny cheerful eyes inside the top coral dune & bottom mint dune -->
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-blink">
          <circle cx="170" cy="110" r="3" fill="#5A2418" />
          <circle cx="190" cy="110" r="3" fill="#5A2418" />
        </g>
        <path d="M 176 116 Q 180 120 184 116" fill="none" stroke="#5A2418" stroke-width="2.4" stroke-linecap="round" />

        <g class="xx-eye-blink">
          <circle cx="170" cy="198" r="3" fill="#1E4C48" />
          <circle cx="190" cy="198" r="3" fill="#1E4C48" />
        </g>
        <path d="M 176 203 Q 180 207 184 203" fill="none" stroke="#1E4C48" stroke-width="2.4" stroke-linecap="round" />
      </g>
    </g>
  </svg>`;
}

export const XIAXUE_TAKE_ART_BUILDERS: Record<string, (p: string) => string> = {
  "take-off-plane": buildTakeOffPlane,
  "take-off-hat": buildTakeOffHat,
  "take-up": buildTakeUp,
  "take-care-of": buildTakeCareOf,
  "take-out": buildTakeOut,
  "take-in": buildTakeIn,
  "take-down": buildTakeDown,
  "take-after": buildTakeAfter,
  "take-over": buildTakeOver,
  "take-back": buildTakeBack,
  "take-apart": buildTakeApart,
  "take-turns": buildTakeTurns,
};

export const XIAXUE_TAKE_CARDS: XiaxueTakeCard[] = TAKE_PHRASE_PACK.cards.map((card) => ({
  id: card.id,
  word: card.word,
  ipa: card.ipa,
  zh: card.zh,
  tip: card.tip,
  scene: card.scene,
  buildSvg:
    XIAXUE_TAKE_ART_BUILDERS[card.art?.kind === "xiaxue-svg" ? card.art.artId : card.id] ??
    (() => ""),
}));
