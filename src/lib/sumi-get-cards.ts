/* ============================================================================
   12 Bespoke Designer-Toy SVG Cards for the "get" Phrasal Verb Pack
   Craft DNA: Outlineless 2.5D matte soft-touch PVC + translucent resin parts
   + flocked/sandstone diorama pedestals + ivory photo-studio floor reflections.
   12 cards = 12 completely distinct silhouettes & diorama bases.
   ============================================================================ */

import {
  toyStudioStage,
  toyFloorReflection,
  vinylGrad,
  vinylLinGrad,
  toySpecular,
  toyBlush,
  toyEye,
} from "@/lib/sumi-toy-engine";

const wrapSvg = (body: string) =>
  `<svg viewBox="0 0 360 270" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

/* ----------------------------------------------------------------------------
   1. get up — Mint Twin-Bell Alarm Clock + Popping Butter-Toast Spirit on Pillow Cloud
   ---------------------------------------------------------------------------- */
function buildGetUp(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#FFE6B8", 216)}
    <defs>
      ${vinylGrad(p + "-pillow", "#FFFFFF", "#F6EFE4", "#DFD3C2", "42%", "28%")}
      ${vinylGrad(p + "-clock", "#D5F5E9", "#8AD8C0", "#55A992", "35%", "28%")}
      ${vinylGrad(p + "-face", "#FFFDF8", "#F7F1E5", "#E5DAC7", "40%", "30%")}
      ${vinylGrad(p + "-bell", "#FFF4C4", "#F4C45A", "#C98B2B", "34%", "26%")}
      ${vinylGrad(p + "-toast", "#FFF3D2", "#F8CE7E", "#D69445", "38%", "25%")}
      ${vinylGrad(p + "-crust", "#E8AC63", "#C77D36", "#96541C", "40%", "30%")}
      ${vinylLinGrad(p + "-ring", "#FFE182", "#FFAE52")}
    </defs>

    ${toyFloorReflection(p, 180, 226, 98, 13, "#B8D8CA")}

    <!-- Quilted Pillow Cloud Pedestal -->
    <g filter="url(#${p}-ao)">
      <path d="M 88 220 C 76 220 72 204 86 198 C 94 188 118 186 138 192 C 158 184 202 184 222 192 C 242 186 266 188 274 198 C 288 204 284 220 272 220 Z" fill="url(#${p}-pillow)" />
      ${toySpecular(124, 198, 22, 5, -6, 0.72)}
      ${toySpecular(232, 198, 18, 4.5, 6, 0.6)}
    </g>

    <!-- Popping Butter-Toast Spirit springing UP out of the clock -->
    <g class="xx-bob" filter="url(#${p}-ao)">
      <!-- Upward motion arcs -->
      <path d="M 118 74 Q 112 58 124 46" fill="none" stroke="url(#${p}-ring)" stroke-width="3.5" stroke-linecap="round" opacity="0.8" />
      <path d="M 242 74 Q 248 58 236 46" fill="none" stroke="url(#${p}-ring)" stroke-width="3.5" stroke-linecap="round" opacity="0.8" />
      <g class="xx-arrow-lift">
        <path d="M 180 38 L 172 48 L 177 48 L 177 56 L 183 56 L 183 48 L 188 48 Z" fill="#F5A63B" opacity="0.9" />
      </g>

      <!-- Stretching vinyl arms -->
      <path d="M 142 104 C 124 94 118 78 128 70 C 136 64 146 76 150 92 Z" fill="url(#${p}-toast)" />
      <path d="M 218 104 C 236 94 242 78 232 70 C 224 64 214 76 210 92 Z" fill="url(#${p}-toast)" />

      <!-- Sculpted Toast Head-Body -->
      <path d="M 145 92 C 138 72 152 62 180 62 C 208 62 222 72 215 92 L 213 130 C 213 138 205 142 180 142 C 155 142 147 138 147 130 Z" fill="url(#${p}-crust)" />
      <path d="M 150 93 C 145 77 156 68 180 68 C 204 68 215 77 210 93 L 208 128 C 208 134 202 138 180 138 C 158 138 152 134 152 128 Z" fill="url(#${p}-toast)" />
      <!-- Melting butter pat on head -->
      <rect x="169" y="65" width="22" height="12" rx="5" fill="#FFF7C8" transform="rotate(-7 180 71)" filter="url(#${p}-ao-sm)" />
      ${toySpecular(162, 82, 8, 3.5, -22, 0.55)}

      <!-- Awake cheerful face -->
      ${toyBlush(p, 160, 106, 9, "#FF9B8A")}
      ${toyBlush(p, 200, 106, 9, "#FF9B8A")}
      ${toyEye(167, 98, 4.2, "#4B352A")}
      ${toyEye(193, 98, 4.2, "#4B352A")}
      <path d="M 176 105 Q 180 110 184 105" fill="none" stroke="#6E4632" stroke-width="2.4" stroke-linecap="round" />
    </g>

    <!-- Retro Mint Twin-Bell Alarm Clock Base -->
    <g filter="url(#${p}-ao)">
      <!-- Brass feet -->
      <ellipse cx="144" cy="204" rx="11" ry="8" fill="url(#${p}-bell)" />
      <ellipse cx="216" cy="204" rx="11" ry="8" fill="url(#${p}-bell)" />

      <!-- Jiggling Twin Bells -->
      <g class="xx-alarm-shake">
        <path d="M 118 136 C 110 120 126 104 146 112 L 136 138 Z" fill="url(#${p}-bell)" />
        <path d="M 242 136 C 250 120 234 104 214 112 L 224 138 Z" fill="url(#${p}-bell)" />
        ${toySpecular(125, 118, 6, 2.5, -35, 0.78)}
        ${toySpecular(232, 118, 6, 2.5, 35, 0.78)}
      </g>

      <!-- Clock Chubby Matte Mint Body -->
      <rect x="122" y="122" width="116" height="84" rx="40" fill="url(#${p}-clock)" />
      ${toySpecular(146, 134, 18, 5, -18, 0.55)}

      <!-- Recessed Cream Clock Dial -->
      <circle cx="180" cy="164" r="30" fill="url(#${p}-face)" filter="url(#${p}-ao-sm)" />
      <circle cx="180" cy="141" r="2.2" fill="#8D7E6E" />
      <circle cx="203" cy="164" r="2.2" fill="#8D7E6E" />
      <circle cx="180" cy="187" r="2.2" fill="#8D7E6E" />
      <circle cx="157" cy="164" r="2.2" fill="#8D7E6E" />
      <!-- Clock hands at 7:00 -->
      <line x1="180" y1="164" x2="180" y2="146" stroke="#5A4A3F" stroke-width="3.2" stroke-linecap="round" />
      <line x1="180" y1="164" x2="168" y2="173" stroke="#E07C5A" stroke-width="3.6" stroke-linecap="round" />
      <circle cx="180" cy="164" r="4" fill="#F2B84B" />
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   2. get on — Pastel Coral Retro Mini-Bus + Shiba Bean Stepping ONTO Boarding Stair
   ---------------------------------------------------------------------------- */
function buildGetOn(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#FFD4C6", 216)}
    <defs>
      ${vinylGrad(p + "-curb", "#FAF4EA", "#E5DACA", "#C9BBA6", "40%", "25%")}
      ${vinylGrad(p + "-bus", "#FFB8A8", "#F2846E", "#C85B48", "32%", "22%")}
      ${vinylGrad(p + "-roof", "#FFFBF3", "#F1E6D6", "#D6C5AE", "40%", "25%")}
      ${vinylGrad(p + "-shiba", "#FFF4DF", "#F2C488", "#CE9252", "36%", "28%")}
      ${vinylGrad(p + "-wheel", "#695E59", "#463D39", "#2B2523", "35%", "30%")}
      ${vinylGrad(p + "-sign", "#A8E6DC", "#5AB9AC", "#388E83", "35%", "28%")}
    </defs>

    ${toyFloorReflection(p, 180, 227, 118, 13, "#DFB5A4")}

    <!-- Cobblestone Bus-Stop Curb Pedestal -->
    <g filter="url(#${p}-ao)">
      <path d="M 52 212 C 52 200 72 194 180 194 C 288 194 308 200 308 212 C 308 224 282 228 180 228 C 78 228 52 224 52 212 Z" fill="url(#${p}-curb)" />
      <!-- Miniature Teal Bus-Stop Signpost -->
      <rect x="76" y="132" width="6" height="72" rx="3" fill="#BFAEA0" />
      <circle cx="79" cy="126" r="14" fill="url(#${p}-sign)" filter="url(#${p}-ao-sm)" />
      <rect x="73" y="121" width="12" height="9" rx="2.5" fill="#FFFFFF" opacity="0.9" />
      ${toySpecular(74, 119, 4, 2, -25, 0.72)}
    </g>

    <!-- Chunky Pastel-Coral Retro Mini-Bus -->
    <g class="xx-breathe" filter="url(#${p}-ao)">
      <!-- Bus body -->
      <rect x="136" y="72" width="152" height="122" rx="28" fill="url(#${p}-bus)" />
      <!-- Cream vinyl roof cap -->
      <path d="M 152 72 L 272 72 C 282 72 288 80 288 92 L 136 92 C 136 80 142 72 152 72 Z" fill="url(#${p}-roof)" />
      <!-- Translucent Ice-Blue Glass Windows -->
      <rect x="188" y="102" width="40" height="36" rx="10" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.5" />
      <rect x="236" y="102" width="38" height="36" rx="10" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.5" />
      <path d="M 194 110 L 208 106 L 198 130 Z" fill="#FFFFFF" opacity="0.45" />
      <path d="M 242 110 L 256 106 L 246 130 Z" fill="#FFFFFF" opacity="0.45" />
      <!-- Cream stripe -->
      <rect x="186" y="148" width="100" height="10" rx="5" fill="#FFF7EA" opacity="0.88" />
      <!-- Open Boarding Doorway & Step -->
      <rect x="144" y="100" width="34" height="84" rx="10" fill="#7D4A42" opacity="0.88" />
      <rect x="146" y="102" width="30" height="80" rx="8" fill="#5A342E" />
      <!-- Glowing warm interior light -->
      <ellipse cx="161" cy="138" rx="12" ry="26" fill="#FFE6B3" opacity="0.32" />
      <!-- Boarding step protruding -->
      <rect x="134" y="176" width="42" height="10" rx="5" fill="#FFE2A8" filter="url(#${p}-ao-sm)" />
      <!-- Chunky wheels -->
      <circle cx="196" cy="194" r="18" fill="url(#${p}-wheel)" />
      <circle cx="196" cy="194" r="8" fill="#F5EBDC" />
      <circle cx="262" cy="194" r="18" fill="url(#${p}-wheel)" />
      <circle cx="262" cy="194" r="8" fill="#F5EBDC" />
      <!-- Headlight -->
      <circle cx="283" cy="168" r="7" fill="#FFF6C4" filter="url(#${p}-glow)" />
      ${toySpecular(168, 80, 22, 4, -4, 0.72)}
    </g>

    <!-- Shiba Bean Figurine Stepping ONTO Bus Stair -->
    <g class="xx-bob" filter="url(#${p}-ao-sm)">
      <!-- Boarding curved arrow -->
      <path d="M 96 154 Q 114 134 136 144" fill="none" stroke="#4CA99B" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="5 5" />
      <polygon points="138,145 128,139 131,149" fill="#4CA99B" />

      <!-- Ears -->
      <path d="M 99 150 L 104 134 L 114 146 Z" fill="url(#${p}-shiba)" />
      <path d="M 122 146 L 131 134 L 135 150 Z" fill="url(#${p}-shiba)" />
      <!-- Plump vinyl body leaning forward onto step -->
      <ellipse cx="116" cy="176" rx="19" ry="20" fill="url(#${p}-shiba)" transform="rotate(10 116 176)" />
      <!-- Cream belly -->
      <ellipse cx="122" cy="179" rx="11" ry="13" fill="#FFF9F0" opacity="0.9" />
      <!-- Stepping front paw onto bus stair -->
      <ellipse cx="137" cy="179" rx="8" ry="6" fill="url(#${p}-shiba)" transform="rotate(-12 137 179)" />
      <!-- Back foot on curb -->
      <ellipse cx="106" cy="195" rx="8" ry="6" fill="url(#${p}-shiba)" />
      <!-- Little golden boarding ticket held up -->
      <rect x="132" y="156" width="13" height="9" rx="2" fill="#FFE074" transform="rotate(-18 138 160)" />
      <!-- Head -->
      <circle cx="117" cy="156" r="17" fill="url(#${p}-shiba)" />
      <ellipse cx="121" cy="161" rx="11" ry="8" fill="#FFF8EE" />
      ${toyBlush(p, 110, 160, 5.5, "#FF9E8D")}
      ${toyEye(116, 155, 2.8, "#45332A")}
      ${toyEye(127, 155, 2.8, "#45332A")}
      <circle cx="123" cy="159" r="1.9" fill="#5A3F32" />
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   3. get off — Sky-Blue Tram Door + Peach Fox Hopping OFF into Clear Blue Resin Splash
   ---------------------------------------------------------------------------- */
function buildGetOff(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#C4E6FF", 216)}
    <defs>
      ${vinylGrad(p + "-tram", "#C4E8FF", "#76BCEF", "#488CC8", "30%", "22%")}
      ${vinylGrad(p + "-deck", "#F6EFE4", "#DFD2BE", "#C2B199", "40%", "25%")}
      ${vinylGrad(p + "-fox", "#FFE1C4", "#F5A66E", "#CE743B", "36%", "28%")}
      ${vinylGrad(p + "-bag", "#FFF2A8", "#F5C642", "#CC941E", "35%", "28%")}
    </defs>

    ${toyFloorReflection(p, 186, 228, 108, 13, "#89C4F0")}

    <!-- Station Platform Edge -->
    <g filter="url(#${p}-ao)">
      <path d="M 52 214 C 52 200 74 194 180 194 C 286 194 308 200 308 214 C 308 224 282 228 180 228 C 78 228 52 224 52 214 Z" fill="url(#${p}-deck)" />
    </g>

    <!-- Sky-Blue Tram Side & Open Door (left side) -->
    <g filter="url(#${p}-ao)">
      <rect x="56" y="66" width="126" height="126" rx="24" fill="url(#${p}-tram)" />
      <!-- Cream vinyl tram roof cap + pantograph mini-bar -->
      <path d="M 72 66 L 166 66 C 176 66 182 74 182 84 L 56 84 C 56 74 62 66 72 66 Z" fill="#FFF9EE" />
      <rect x="96" y="57" width="34" height="7" rx="3.5" fill="#B6C6D8" />
      <!-- Tram side window & cream trim stripe -->
      <rect x="68" y="94" width="44" height="40" rx="10" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="1.6" />
      <rect x="64" y="148" width="52" height="9" rx="4.5" fill="#FFF8EC" opacity="0.88" />
      <!-- Open exit door frame -->
      <rect x="122" y="92" width="48" height="94" rx="11" fill="#3B6285" />
      <rect x="126" y="96" width="40" height="86" rx="8" fill="#FFF2D6" opacity="0.3" />
      <!-- Exit step + tram wheel -->
      <rect x="128" y="178" width="54" height="11" rx="5.5" fill="#F9E0A2" filter="url(#${p}-ao-sm)" />
      <circle cx="92" cy="194" r="16" fill="#4B433E" />
      <circle cx="92" cy="194" r="7" fill="#F5EBDC" />
      ${toySpecular(92, 72, 20, 4, -4, 0.72)}
    </g>

    <!-- Sumi Signature Clear Crystal-Blue Resin Water Splash Pedestal -->
    <g filter="url(#${p}-ao-sm)">
      <path d="M 164 206 C 158 190 170 184 180 196 C 194 182 218 188 232 198 C 248 188 268 182 276 196 C 284 186 294 194 282 212 C 266 226 184 226 164 206 Z" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-opacity="0.82" stroke-width="1.8" />
      <!-- Caustic specular highlights on clear water resin -->
      <path d="M 176 202 Q 196 194 212 204" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.85" />
      <path d="M 244 206 Q 262 196 274 202" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.78" />
      <circle cx="278" cy="176" r="4.5" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-width="1" />
      <circle cx="174" cy="174" r="3.5" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-width="1" />
    </g>

    <!-- Peach Dumpling Fox Hopping OFF the Tram -->
    <g class="xx-float" filter="url(#${p}-ao)">
      <!-- Hopping down-and-out trajectory arc -->
      <path d="M 162 114 Q 198 100 220 124" fill="none" stroke="#F08A5D" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="5 5" />
      <polygon points="223,127 212,124 219,116" fill="#F08A5D" />

      <!-- Fluffy tail -->
      <path d="M 192 164 C 174 166 166 150 176 142 C 186 136 198 148 200 158 Z" fill="url(#${p}-fox)" />
      <circle cx="176" cy="146" r="6" fill="#FFF9F0" />
      <!-- Fox Ears -->
      <path d="M 204 128 L 198 106 L 218 118 Z" fill="url(#${p}-fox)" />
      <path d="M 234 122 L 246 106 L 248 128 Z" fill="url(#${p}-fox)" />
      <!-- Vinyl Body leaping forward -->
      <ellipse cx="222" cy="166" rx="22" ry="23" fill="url(#${p}-fox)" transform="rotate(-12 222 166)" />
      <ellipse cx="227" cy="168" rx="13" ry="15" fill="#FFF9F0" />
      <!-- Yellow glossy satchel -->
      <rect x="200" y="160" width="16" height="14" rx="4.5" fill="url(#${p}-bag)" transform="rotate(14 208 167)" />
      <!-- Landing boots -->
      <ellipse cx="212" cy="192" rx="9" ry="7" fill="url(#${p}-bag)" transform="rotate(-18 212 192)" />
      <ellipse cx="238" cy="188" rx="9" ry="7" fill="url(#${p}-bag)" transform="rotate(20 238 188)" />
      <!-- Head -->
      <circle cx="226" cy="136" r="21" fill="url(#${p}-fox)" />
      <path d="M 208 142 Q 226 154 244 142 Q 242 156 226 157 Q 210 156 208 142 Z" fill="#FFF9F0" />
      ${toyBlush(p, 212, 141, 6, "#FF9A8B")}
      ${toyBlush(p, 240, 141, 6, "#FF9A8B")}
      ${toyEye(218, 136, 3.3, "#4A342B")}
      ${toyEye(234, 136, 3.3, "#4A342B")}
      <path d="M 224 143 Q 226 146 229 143" fill="none" stroke="#6E4432" stroke-width="2" stroke-linecap="round" />
      ${toySpecular(218, 123, 7, 3, -24, 0.55)}
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   4. get in — Clear Glass Astronaut Dome Pod on Flocked Moon Crater + Mint Star-Bunny
   ---------------------------------------------------------------------------- */
function buildGetIn(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#DFD6FF", 216)}
    <defs>
      ${vinylGrad(p + "-crater", "#ECE6F8", "#CFC3E6", "#A99BC8", "40%", "28%")}
      ${vinylGrad(p + "-pod", "#FFFFFF", "#EAE3F2", "#C7BDD8", "34%", "24%")}
      ${vinylGrad(p + "-bunny", "#D9FAEE", "#8CE0C5", "#58B397", "36%", "28%")}
      ${vinylGrad(p + "-star", "#FFF7C2", "#F7CE5B", "#D19B26", "35%", "25%")}
      ${vinylLinGrad(p + "-dome", "#FFFFFF", "#CBE9FF", "#97C8FA")}
    </defs>

    ${toyFloorReflection(p, 180, 227, 108, 13, "#B8AED8")}

    <!-- Flocked Lavender Moon Crater Pedestal -->
    <g filter="url(#${p}-ao)">
      <path d="M 68 214 C 66 196 102 186 180 186 C 258 186 294 196 292 214 C 290 226 248 230 180 230 C 112 230 70 226 68 214 Z" fill="url(#${p}-crater)" filter="url(#${p}-flock)" />
      <!-- Tiny craters & glossy star pebble -->
      <ellipse cx="104" cy="208" rx="14" ry="5" fill="#B5A7D2" opacity="0.55" />
      <ellipse cx="264" cy="206" rx="11" ry="4" fill="#B5A7D2" opacity="0.55" />
      <circle cx="90" cy="196" r="6" fill="url(#${p}-star)" filter="url(#${p}-ao-sm)" />
    </g>

    <!-- Astronaut Capsule Base Ring -->
    <g filter="url(#${p}-ao)">
      <ellipse cx="192" cy="194" rx="70" ry="18" fill="url(#${p}-pod)" />
      <path d="M 122 178 L 122 194 C 122 206 154 212 192 212 C 230 212 262 206 262 194 L 262 178 Z" fill="url(#${p}-pod)" />
      <!-- Glowing interior cushion inside capsule -->
      <ellipse cx="192" cy="176" rx="56" ry="14" fill="#FFF3D2" opacity="0.88" />
    </g>

    <!-- Back wall of Clear Glass Dome -->
    <path d="M 128 178 C 128 100 156 64 192 64 C 228 64 256 100 256 178 Z" fill="url(#${p}-dome)" opacity="0.34" />

    <!-- Mint Jelly Star-Bunny Climbing IN through Round Hatch -->
    <g class="xx-sway" filter="url(#${p}-ao-sm)">
      <!-- Directional IN arrow -->
      <path d="M 88 128 Q 112 118 134 132" fill="none" stroke="#62BBA0" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="5 5" />
      <polygon points="138,135 127,135 132,126" fill="#62BBA0" />

      <!-- Bunny ears tucked forward cleanly inside dome -->
      <ellipse cx="172" cy="108" rx="8.5" ry="21" fill="url(#${p}-bunny)" transform="rotate(22 172 108)" />
      <ellipse cx="188" cy="106" rx="8.5" ry="21" fill="url(#${p}-bunny)" transform="rotate(8 188 106)" />
      <!-- Bunny body climbing into capsule -->
      <ellipse cx="164" cy="164" rx="24" ry="18" fill="url(#${p}-bunny)" transform="rotate(-10 164 164)" />
      <!-- Fluffy white cotton tail peeking outside hatch -->
      <circle cx="132" cy="166" r="9" fill="#FFFFFF" filter="url(#${p}-ao-sm)" />
      <!-- Bunny head cleanly visible inside glass dome -->
      <circle cx="188" cy="142" r="21" fill="url(#${p}-bunny)" />
      ${toyBlush(p, 196, 148, 6, "#FF9CA8")}
      ${toyEye(192, 140, 3.3, "#3D3542")}
      ${toyEye(202, 141, 3, "#3D3542")}
      <!-- Golden star cushion waiting inside -->
      <circle cx="222" cy="162" r="11" fill="url(#${p}-star)" />
      ${toySpecular(180, 130, 6.5, 2.8, -22, 0.62)}
    </g>

    <!-- Front Clear Glossy Resin Dome Overlay + Open Round Hatch Rim -->
    <g>
      <path d="M 128 178 C 128 100 156 64 192 64 C 228 64 256 100 256 178 Z" fill="url(#${p}-dome)" opacity="0.28" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="2.2" />
      <!-- Crisp glass specular curved reflection -->
      <path d="M 148 92 C 162 76 184 70 206 74" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity="0.88" />
      <path d="M 238 98 C 246 116 248 138 246 160" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.65" />
      <!-- Round open hatch ring -->
      <ellipse cx="140" cy="154" rx="16" ry="26" fill="none" stroke="#FFFFFF" stroke-width="4.5" opacity="0.92" />
      <ellipse cx="140" cy="154" rx="16" ry="26" fill="none" stroke="#B6C6E8" stroke-width="1.6" />
      <!-- Swung-open hatch lid hinged cleanly left -->
      <ellipse cx="100" cy="152" rx="10" ry="22" fill="url(#${p}-clear-blue)" opacity="0.68" stroke="#FFFFFF" stroke-width="2" transform="rotate(-24 100 152)" />
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   5. get out — Frosted Honey Glass Jam Jar + Popping Coral Octopus & Rising Bubbles
   ---------------------------------------------------------------------------- */
function buildGetOut(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#FFE3B8", 216)}
    <defs>
      ${vinylGrad(p + "-coaster", "#F5E7D2", "#DEC5A1", "#B89A72", "40%", "28%")}
      ${vinylGrad(p + "-octo", "#FFC8BC", "#F78778", "#CF5B4E", "36%", "26%")}
      ${vinylGrad(p + "-cork", "#E8C396", "#C4915C", "#966639", "35%", "25%")}
      ${vinylLinGrad(p + "-jar", "#FFF8E3", "#FFE099", "#F5B84E")}
    </defs>

    ${toyFloorReflection(p, 180, 227, 102, 13, "#DFC298")}

    <!-- Sandstone Coaster Pedestal + Spilled Translucent Jelly Drops -->
    <g filter="url(#${p}-ao)">
      <ellipse cx="180" cy="212" rx="92" ry="18" fill="url(#${p}-coaster)" filter="url(#${p}-flock)" />
      <ellipse cx="256" cy="208" rx="16" ry="7" fill="#F9C560" opacity="0.65" />
      ${toySpecular(252, 206, 5, 2, -10, 0.78)}
    </g>

    <!-- Back layer of Translucent Honey Glass Jar -->
    <g filter="url(#${p}-ao)">
      <rect x="122" y="114" width="116" height="102" rx="28" fill="url(#${p}-jar)" opacity="0.45" />
      <!-- Honey liquid pool inside -->
      <path d="M 128 168 Q 180 158 232 168 L 232 192 C 232 206 218 212 180 212 C 142 212 128 206 128 192 Z" fill="#F7BC4E" opacity="0.58" />
    </g>

    <!-- Coral-Pink Vinyl Octopus Popping OUT of Jar Rim -->
    <g class="xx-bob" filter="url(#${p}-ao)">
      <!-- Popped-open Cork Lid hovering askew -->
      <g transform="translate(238, 66) rotate(28)">
        <rect x="-24" y="-12" width="48" height="22" rx="7" fill="url(#${p}-cork)" filter="url(#${p}-flock)" />
        ${toySpecular(-8, -7, 10, 3, -4, 0.45)}
      </g>

      <!-- Curled playful tentacles gripping & springing out of jar rim -->
      <path d="M 140 124 C 118 116 112 96 126 90 C 136 86 144 98 148 112 Z" fill="url(#${p}-octo)" />
      <path d="M 220 124 C 242 116 248 96 234 90 C 224 86 216 98 212 112 Z" fill="url(#${p}-octo)" />
      <ellipse cx="152" cy="134" rx="14" ry="10" fill="url(#${p}-octo)" transform="rotate(-20 152 134)" />
      <ellipse cx="208" cy="134" rx="14" ry="10" fill="url(#${p}-octo)" transform="rotate(20 208 134)" />

      <!-- Plump Matte Coral Octopus Dome Head -->
      <ellipse cx="180" cy="96" rx="40" ry="36" fill="url(#${p}-octo)" />
      ${toySpecular(162, 76, 13, 5.5, -26, 0.62)}
      ${toyBlush(p, 156, 104, 8.5, "#FF7A7A")}
      ${toyBlush(p, 204, 104, 8.5, "#FF7A7A")}
      ${toyEye(166, 98, 4.3, "#4A2D2B")}
      ${toyEye(194, 98, 4.3, "#4A2D2B")}
      <circle cx="180" cy="106" r="4.2" fill="#FFF0E8" />
      <circle cx="180" cy="106" r="2.2" fill="#D45B52" />
    </g>

    <!-- Rising Translucent Jelly Bubbles -->
    <g class="xx-arrow-lift">
      <circle cx="120" cy="64" r="9" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-width="1.4" />
      <circle cx="117" cy="61" r="2.5" fill="#FFFFFF" opacity="0.9" />
      <circle cx="192" cy="44" r="6.5" fill="#FFE699" opacity="0.82" stroke="#FFFFFF" stroke-width="1.2" />
      <circle cx="246" cy="104" r="7" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-width="1.2" />
    </g>

    <!-- Front Frosted Glass Jar Overlay & Thick Rim -->
    <g>
      <rect x="122" y="114" width="116" height="102" rx="28" fill="url(#${p}-jar)" opacity="0.26" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2.2" />
      <!-- Thick glossy glass rim -->
      <rect x="116" y="110" width="128" height="14" rx="7" fill="#FFFDF6" opacity="0.86" stroke="#FFFFFF" stroke-width="1.6" />
      <!-- Vertical glass sheen highlights -->
      <path d="M 134 134 L 134 196" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.72" />
      <path d="M 226 138 L 226 186" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.48" />
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   6. get to — Candy-Striped Lighthouse Island + Porcelain Origami Boat Docking
   ---------------------------------------------------------------------------- */
function buildGetTo(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#C8EEFF", 216)}
    <defs>
      ${vinylGrad(p + "-rock", "#C2E6B2", "#84BE78", "#588F52", "35%", "25%")}
      ${vinylGrad(p + "-tower", "#FFFFFF", "#F4ECE0", "#D9CCB8", "34%", "26%")}
      ${vinylGrad(p + "-red", "#FF9A8B", "#E86458", "#B84239", "35%", "25%")}
      ${vinylGrad(p + "-boat", "#FFFFFF", "#F0F5FA", "#CFDCE8", "35%", "25%")}
      ${vinylGrad(p + "-bear", "#FFE7C2", "#E6AF73", "#BA8046", "36%", "28%")}
    </defs>

    ${toyFloorReflection(p, 180, 228, 118, 13, "#82C6E8")}

    <!-- Clear Ocean-Blue Resin Wave Ring Base -->
    <g filter="url(#${p}-ao)">
      <path d="M 56 206 C 58 188 106 180 180 180 C 254 180 302 188 304 206 C 304 222 252 230 180 230 C 108 230 56 222 56 206 Z" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-opacity="0.82" stroke-width="1.8" />
      <path d="M 78 206 Q 112 198 142 208" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.78" />
      <path d="M 218 210 Q 252 200 282 208" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.72" />
    </g>

    <!-- Mossy Lighthouse Island & Candy-Striped Lighthouse (right destination) -->
    <g filter="url(#${p}-ao)">
      <path d="M 196 196 C 194 172 222 162 250 164 C 276 166 292 178 288 196 C 284 206 200 206 196 196 Z" fill="url(#${p}-rock)" filter="url(#${p}-flock)" />
      <!-- Wooden pier jutting left -->
      <rect x="172" y="180" width="38" height="9" rx="4" fill="#D4A676" />
      <!-- Lighthouse tower -->
      <path d="M 228 172 L 236 86 L 262 86 L 270 172 Z" fill="url(#${p}-tower)" />
      <!-- Coral-red candy stripes -->
      <path d="M 233 118 L 265 118 L 267 136 L 231 136 Z" fill="url(#${p}-red)" />
      <path d="M 230 152 L 268 152 L 270 168 L 228 168 Z" fill="url(#${p}-red)" />
      <!-- Lantern room + glowing warm beacon -->
      <rect x="234" y="64" width="30" height="22" rx="6" fill="#FFF2B8" stroke="#FFFFFF" stroke-width="1.5" />
      <g class="xx-sparkle">
        <circle cx="249" cy="75" r="10" fill="#FFE074" filter="url(#${p}-glow)" />
      </g>
      <!-- Lighthouse red dome roof -->
      <path d="M 230 66 C 230 48 268 48 268 66 Z" fill="url(#${p}-red)" />
      <circle cx="249" cy="48" r="4.5" fill="#F7C95B" />
      <!-- Tiny destination flag at pier -->
      <rect x="180" y="152" width="3.5" height="30" rx="1.5" fill="#A68260" />
      <path d="M 183 153 L 204 160 L 183 167 Z" fill="url(#${p}-red)" />
    </g>

    <!-- Porcelain Origami Boat carrying Golden Bear Cub Docking AT Pier -->
    <g class="xx-sway" filter="url(#${p}-ao)">
      <!-- Dotted arrival path -->
      <path d="M 80 144 Q 130 128 172 152" fill="none" stroke="#4D9BD6" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 5" />
      <polygon points="175,154 164,154 169,145" fill="#4D9BD6" />

      <!-- Origami center sail behind bear -->
      <path d="M 96 168 L 122 126 L 146 168 Z" fill="#F2F7FC" />

      <!-- Golden bear cub sitting proudly in front of sail -->
      <circle cx="109" cy="144" r="6.5" fill="url(#${p}-bear)" />
      <circle cx="133" cy="144" r="6.5" fill="url(#${p}-bear)" />
      <circle cx="121" cy="154" r="17" fill="url(#${p}-bear)" />
      ${toyBlush(p, 112, 158, 5, "#FF9A88")}
      ${toyBlush(p, 130, 158, 5, "#FF9A88")}
      ${toyEye(115, 153, 2.8, "#4A3426")}
      ${toyEye(127, 153, 2.8, "#4A3426")}
      <ellipse cx="121" cy="159" rx="5" ry="3.5" fill="#FFF4E4" />
      <circle cx="121" cy="158" r="1.7" fill="#5A3C2B" />

      <!-- Folded porcelain-white origami boat hull -->
      <path d="M 74 168 L 168 168 L 154 198 L 88 198 Z" fill="url(#${p}-boat)" />
      <path d="M 88 198 L 122 178 L 154 198 Z" fill="#DCE7F2" opacity="0.7" />
      ${toySpecular(94, 175, 14, 3, -6, 0.85)}
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   7. get back — Flocked Sandstone Desert Dune + Pearl Boomerang Returning to Cactus
   ---------------------------------------------------------------------------- */
function buildGetBack(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#FFE0B8", 216)}
    <defs>
      ${vinylGrad(p + "-sand", "#F7E2BE", "#DFB984", "#B88D56", "40%", "26%")}
      ${vinylGrad(p + "-arch", "#F0C398", "#D49263", "#A4643D", "34%", "24%")}
      ${vinylGrad(p + "-cactus", "#C4F0B8", "#7DC478", "#4D924E", "35%", "25%")}
      ${vinylGrad(p + "-bloom", "#FFD2DC", "#F586A0", "#C85672", "35%", "25%")}
      ${vinylGrad(p + "-boom", "#FFF7CC", "#F5C954", "#CE9222", "35%", "25%")}
    </defs>

    ${toyFloorReflection(p, 180, 227, 114, 13, "#D6B07E")}

    <!-- Sumi Sandstone-Textured Desert Dune Pedestal -->
    <g filter="url(#${p}-ao)">
      <path d="M 56 214 C 54 196 102 186 180 186 C 258 186 306 196 304 214 C 302 226 254 230 180 230 C 106 230 58 226 56 214 Z" fill="url(#${p}-sand)" filter="url(#${p}-flock)" />
      <!-- Sculpted Desert Mesa Arch (right background) -->
      <path d="M 206 198 C 204 134 226 102 252 102 C 276 102 290 132 288 198 L 264 198 C 264 156 258 134 248 134 C 238 134 230 156 230 198 Z" fill="url(#${p}-arch)" filter="url(#${p}-flock)" />
    </g>

    <!-- Matte Sage Cactus Spirit Catching Boomerang -->
    <g class="xx-breathe" filter="url(#${p}-ao)">
      <!-- Outstretched welcoming cactus arms -->
      <path d="M 104 162 C 84 162 78 144 86 132 C 92 124 102 132 102 146 L 108 150 Z" fill="url(#${p}-cactus)" />
      <path d="M 150 156 C 170 152 178 134 170 122 C 164 114 154 122 152 138 L 146 144 Z" fill="url(#${p}-cactus)" />
      <!-- Plump matte cactus body -->
      <rect x="102" y="102" width="50" height="98" rx="25" fill="url(#${p}-cactus)" />
      <!-- Subtle vertical sculpted ribs -->
      <path d="M 118 112 L 118 190" stroke="#A6E39E" stroke-width="3" stroke-linecap="round" opacity="0.45" />
      <path d="M 136 112 L 136 190" stroke="#5DA65B" stroke-width="3" stroke-linecap="round" opacity="0.28" />
      <!-- Little pink vinyl cactus blossom on top -->
      <circle cx="127" cy="98" r="10" fill="url(#${p}-bloom)" filter="url(#${p}-ao-sm)" />
      <circle cx="127" cy="98" r="4" fill="#FFF3B0" />
      <!-- Happy face -->
      ${toyBlush(p, 112, 144, 6.5, "#FF9A8B")}
      ${toyBlush(p, 142, 144, 6.5, "#FF9A8B")}
      ${toyEye(118, 138, 3.4, "#2F4A30")}
      ${toyEye(136, 138, 3.4, "#2F4A30")}
      <path d="M 123 144 Q 127 148 131 144" fill="none" stroke="#2F4A30" stroke-width="2.2" stroke-linecap="round" />
    </g>

    <!-- Iridescent Pearlescent Return-Arc Trail & Sleek Golden Boomerang -->
    <g>
      <path d="M 162 114 C 194 50 282 54 274 116 C 268 158 206 160 176 136" fill="none" stroke="url(#${p}-pearl)" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 7" opacity="0.92" />
      <polygon points="170,130 185,131 177,144" fill="#E89448" />
      <g class="xx-float" filter="url(#${p}-ao-sm)">
        <path d="M 186 72 C 208 54 236 62 244 88 C 246 95 237 98 232 91 C 225 76 209 72 194 82 C 186 86 180 78 186 72 Z" fill="url(#${p}-boom)" />
        <!-- Coral painted wingtips for instant boomerang readability -->
        <circle cx="190" cy="77" r="4" fill="#F07B66" />
        <circle cx="238" cy="89" r="4" fill="#F07B66" />
        ${toySpecular(214, 67, 7, 2.2, 12, 0.82)}
      </g>
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   8. get down — Glazed Strawberry Mushroom Canopy + Caramel Hedgehog Ducking Low
   ---------------------------------------------------------------------------- */
function buildGetDown(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#D4F0CE", 216)}
    <defs>
      ${vinylGrad(p + "-moss", "#D0EDB8", "#8DC474", "#5C914B", "40%", "25%")}
      ${vinylGrad(p + "-cap", "#FFA69E", "#E86464", "#B83B40", "35%", "22%")}
      ${vinylGrad(p + "-stem", "#FFFDF8", "#EFE4D3", "#CFC0AA", "36%", "26%")}
      ${vinylGrad(p + "-hedge", "#E8C39E", "#BD8B5E", "#8A5D38", "36%", "28%")}
      ${vinylGrad(p + "-face", "#FFF4E4", "#F2D4B6", "#D4AC86", "38%", "28%")}
    </defs>

    ${toyFloorReflection(p, 180, 227, 110, 13, "#9AC686")}

    <!-- Flocked Moss Cushion Pedestal -->
    <g filter="url(#${p}-ao)">
      <path d="M 64 214 C 62 194 106 184 180 184 C 254 184 298 194 296 214 C 294 226 250 230 180 230 C 110 230 66 226 64 214 Z" fill="url(#${p}-moss)" filter="url(#${p}-flock)" />
      <!-- Tiny glossy acorn -->
      <ellipse cx="264" cy="198" rx="9" ry="11" fill="#D99B58" transform="rotate(18 264 198)" />
      <path d="M 256 191 Q 266 184 274 193 Z" fill="#8C5B34" />
    </g>

    <!-- Giant Glazed Strawberry-Cream Mushroom Canopy -->
    <g filter="url(#${p}-ao)">
      <!-- Thick curved ceramic stem -->
      <path d="M 104 200 C 102 162 114 134 132 126 L 160 126 C 148 152 146 178 148 200 Z" fill="url(#${p}-stem)" />
      <!-- Soft cream underside gills -->
      <ellipse cx="182" cy="128" rx="88" ry="22" fill="#F6EBDA" />
      <!-- Glossy red mushroom cap -->
      <path d="M 88 128 C 88 64 134 46 182 46 C 232 46 276 68 274 128 C 242 116 122 116 88 128 Z" fill="url(#${p}-cap)" />
      <!-- Cream vinyl polka spots -->
      <ellipse cx="132" cy="84" rx="14" ry="10" fill="#FFF8EE" opacity="0.92" transform="rotate(-18 132 84)" />
      <ellipse cx="196" cy="68" rx="16" ry="10" fill="#FFF8EE" opacity="0.92" transform="rotate(8 196 68)" />
      <ellipse cx="242" cy="96" rx="12" ry="9" fill="#FFF8EE" opacity="0.92" transform="rotate(22 242 96)" />
      ${toySpecular(156, 62, 18, 5, -16, 0.58)}
    </g>

    <!-- Swooping Breeze Ribbon Overhead (why he ducks down!) -->
    <g class="xx-cloud-drift" opacity="0.82">
      <path d="M 52 54 Q 112 36 174 44 Q 232 52 296 38" fill="none" stroke="#9BD3F0" stroke-width="4" stroke-linecap="round" />
      <path d="M 278 44 Q 288 38 296 42 Q 288 50 278 44 Z" fill="#8CD47E" />
    </g>

    <!-- Caramel Hedgehog Figurine Ducking Low Underneath Canopy -->
    <g class="xx-breathe" filter="url(#${p}-ao-sm)">
      <!-- Downward duck arrow -->
      <path d="M 204 134 L 204 150" stroke="#E07C5A" stroke-width="3.2" stroke-linecap="round" />
      <polygon points="204,154 198,145 210,145" fill="#E07C5A" />

      <!-- Crouched hedgehog quill dome -->
      <path d="M 156 198 C 154 166 178 156 208 158 C 236 160 250 176 246 198 Z" fill="url(#${p}-hedge)" />
      <!-- Cute crouched cream face peeking out -->
      <ellipse cx="182" cy="186" rx="22" ry="15" fill="url(#${p}-face)" />
      <!-- Little paws covering head/ears -->
      <ellipse cx="168" cy="176" rx="7" ry="6" fill="url(#${p}-face)" />
      <ellipse cx="196" cy="176" rx="7" ry="6" fill="url(#${p}-face)" />
      ${toyBlush(p, 168, 190, 5.5, "#FF9A8B")}
      ${toyBlush(p, 194, 190, 5.5, "#FF9A8B")}
      <!-- Squinting cute eyes -->
      <path d="M 171 184 Q 175 181 179 184" fill="none" stroke="#5A3A28" stroke-width="2.2" stroke-linecap="round" />
      <path d="M 185 184 Q 189 181 193 184" fill="none" stroke="#5A3A28" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="182" cy="189" r="2.6" fill="#5A3A28" />
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   9. get together — Birch Stump + Glowing Amber Campfire Crystal + 3 Clinking Mochi Spirits
   ---------------------------------------------------------------------------- */
function buildGetTogether(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#FFE4C2", 216)}
    <defs>
      ${vinylGrad(p + "-wood", "#F5DFC2", "#D8B388", "#A87E52", "42%", "26%")}
      ${vinylGrad(p + "-matcha", "#D8F5CC", "#92D186", "#5FA157", "36%", "26%")}
      ${vinylGrad(p + "-berry", "#FFD8E4", "#F598B2", "#CC6684", "36%", "26%")}
      ${vinylGrad(p + "-butter", "#FFF5CC", "#F5D06E", "#CCA03C", "36%", "26%")}
      ${vinylGrad(p + "-flame", "#FFF8C8", "#FFAF45", "#EB6336", "45%", "65%")}
    </defs>

    ${toyFloorReflection(p, 180, 228, 114, 13, "#D9B68C")}

    <!-- Sliced Birch-Wood Stump Pedestal -->
    <g filter="url(#${p}-ao)">
      <path d="M 66 202 L 66 216 C 66 226 116 232 180 232 C 244 232 294 226 294 216 L 294 202 Z" fill="#9E7652" />
      <ellipse cx="180" cy="202" rx="114" ry="22" fill="url(#${p}-wood)" />
      <ellipse cx="180" cy="202" rx="88" ry="15" fill="none" stroke="#C59D72" stroke-width="1.6" opacity="0.5" />
      <ellipse cx="180" cy="202" rx="56" ry="9" fill="none" stroke="#C59D72" stroke-width="1.3" opacity="0.4" />
    </g>

    <!-- Warm campfire ambient glow on birch stump -->
    <ellipse cx="180" cy="194" rx="54" ry="14" fill="#FFB85C" opacity="0.32" filter="url(#${p}-glow)" />

    <!-- Center Back: Butter Bunny-Mochi Spirit -->
    <g class="xx-breathe" filter="url(#${p}-ao-sm)">
      <ellipse cx="168" cy="94" rx="7" ry="16" fill="url(#${p}-butter)" transform="rotate(-12 168 94)" />
      <ellipse cx="192" cy="94" rx="7" ry="16" fill="url(#${p}-butter)" transform="rotate(12 192 94)" />
      <ellipse cx="180" cy="128" rx="30" ry="31" fill="url(#${p}-butter)" />
      ${toySpecular(168, 108, 9, 4, -22, 0.6)}
      ${toyBlush(p, 165, 132, 6, "#FF9A8B")}
      ${toyBlush(p, 195, 132, 6, "#FF9A8B")}
      ${toyEye(171, 126, 3.2, "#4B3629")}
      ${toyEye(189, 126, 3.2, "#4B3629")}
      <path d="M 176 132 Q 180 136 184 132" fill="none" stroke="#5A3D2B" stroke-width="2" stroke-linecap="round" />
    </g>

    <!-- Left: Matcha Spirit leaning in with cocoa mug -->
    <g class="xx-tilt-twin-a" filter="url(#${p}-ao)">
      <ellipse cx="116" cy="166" rx="30" ry="32" fill="url(#${p}-matcha)" />
      <circle cx="102" cy="136" r="8" fill="url(#${p}-matcha)" />
      <circle cx="130" cy="136" r="8" fill="url(#${p}-matcha)" />
      ${toySpecular(104, 148, 8, 3.5, -24, 0.58)}
      ${toyBlush(p, 105, 170, 5.5, "#FF9A8B")}
      ${toyBlush(p, 129, 170, 5.5, "#FF9A8B")}
      ${toyEye(111, 164, 3.2, "#354A33")}
      ${toyEye(125, 164, 3.2, "#354A33")}
      <!-- Tiny ceramic mug -->
      <rect x="138" y="164" width="14" height="14" rx="4" fill="#FFFBF2" filter="url(#${p}-ao-sm)" />
    </g>

    <!-- Right: Strawberry Spirit leaning in with cocoa mug -->
    <g class="xx-tilt-twin-b" filter="url(#${p}-ao)">
      <ellipse cx="244" cy="166" rx="30" ry="32" fill="url(#${p}-berry)" />
      <!-- Little strawberry leaf beret -->
      <path d="M 232 136 Q 244 126 256 136 Q 244 142 232 136 Z" fill="#8CD47E" />
      ${toySpecular(232, 148, 8, 3.5, -24, 0.58)}
      ${toyBlush(p, 231, 170, 5.5, "#FF7A94")}
      ${toyBlush(p, 255, 170, 5.5, "#FF7A94")}
      ${toyEye(235, 164, 3.2, "#4F2C38")}
      ${toyEye(249, 164, 3.2, "#4F2C38")}
      <!-- Tiny ceramic mug -->
      <rect x="208" y="164" width="14" height="14" rx="4" fill="#FFFBF2" filter="url(#${p}-ao-sm)" />
    </g>

    <!-- Center Translucent Glowing Amber Campfire Crystal -->
    <g filter="url(#${p}-ao-sm)">
      <!-- Mini crossed firewood logs -->
      <rect x="158" y="194" width="44" height="9" rx="4.5" fill="#9E6E46" transform="rotate(14 180 198)" />
      <rect x="158" y="194" width="44" height="9" rx="4.5" fill="#875935" transform="rotate(-14 180 198)" />
      <!-- Glowing translucent resin flame -->
      <g class="xx-sparkle">
        <path d="M 180 144 C 198 162 202 180 194 193 C 187 200 173 200 166 193 C 158 180 162 162 180 144 Z" fill="url(#${p}-flame)" opacity="0.94" filter="url(#${p}-glow)" />
        <path d="M 180 162 C 189 173 189 186 180 191 C 171 186 171 173 180 162 Z" fill="#FFFBE0" opacity="0.95" />
      </g>
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   10. get along — Flocked Rose-Heart Fulcrum Seesaw + Ice-Blue Bear & Honey Cat
   ---------------------------------------------------------------------------- */
function buildGetAlong(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#FFD6E2", 216)}
    <defs>
      ${vinylGrad(p + "-plinth", "#FFFDF8", "#EFE6D8", "#D4C6B2", "40%", "26%")}
      ${vinylGrad(p + "-heart", "#FF9EB6", "#EB5D82", "#B83B5E", "36%", "25%")}
      ${vinylGrad(p + "-beam", "#D6F5EA", "#86D4BE", "#56A892", "35%", "25%")}
      ${vinylGrad(p + "-bear", "#E2F4FF", "#97CCF0", "#649EC8", "36%", "26%")}
      ${vinylGrad(p + "-cat", "#FFE9C8", "#F5B874", "#CC8844", "36%", "26%")}
    </defs>

    ${toyFloorReflection(p, 180, 227, 114, 13, "#E4A8BA")}

    <!-- Cream Cloud-Meadow Plinth -->
    <g filter="url(#${p}-ao)">
      <path d="M 64 214 C 62 198 106 190 180 190 C 254 190 298 198 296 214 C 294 226 250 230 180 230 C 110 230 66 226 64 214 Z" fill="url(#${p}-plinth)" />
    </g>

    <!-- Sumi Flocked Rose-Velvet Heart Fulcrum -->
    <g filter="url(#${p}-ao)">
      <path d="M 180 206 C 180 206 144 184 144 162 C 144 148 156 140 168 144 C 174 146 178 151 180 156 C 182 151 186 146 192 144 C 204 140 216 148 216 162 C 216 184 180 206 180 206 Z" fill="url(#${p}-heart)" filter="url(#${p}-flock)" />
      ${toySpecular(158, 156, 7, 3.5, -30, 0.45)}
    </g>

    <!-- Balanced Pastel-Mint Seesaw + Ice-Blue Bear & Honey Cat -->
    <g class="xx-sway" filter="url(#${p}-ao)">
      <!-- Seesaw beam -->
      <rect x="68" y="144" width="224" height="16" rx="8" fill="url(#${p}-beam)" />
      ${toySpecular(180, 148, 60, 2.5, 0, 0.6)}

      <!-- Left: Plump Ice-Blue Bear -->
      <g>
        <circle cx="96" cy="96" r="9" fill="url(#${p}-bear)" />
        <circle cx="128" cy="96" r="9" fill="url(#${p}-bear)" />
        <ellipse cx="112" cy="122" rx="26" ry="26" fill="url(#${p}-bear)" />
        <ellipse cx="112" cy="129" rx="14" ry="11" fill="#FFFFFF" opacity="0.88" />
        ${toyBlush(p, 98, 124, 5.5, "#FF9EB0")}
        ${toyBlush(p, 126, 124, 5.5, "#FF9EB0")}
        ${toyEye(104, 118, 3.2, "#354A62")}
        ${toyEye(120, 118, 3.2, "#354A62")}
        <circle cx="112" cy="124" r="2.2" fill="#4E6882" />
        ${toySpecular(102, 105, 7, 3, -24, 0.62)}
      </g>

      <!-- Right: Warm Honey Cat -->
      <g>
        <path d="M 228 106 L 234 86 L 246 98 Z" fill="url(#${p}-cat)" />
        <path d="M 250 98 L 262 86 L 268 106 Z" fill="url(#${p}-cat)" />
        <ellipse cx="248" cy="122" rx="26" ry="26" fill="url(#${p}-cat)" />
        <ellipse cx="248" cy="130" rx="14" ry="11" fill="#FFF8EE" opacity="0.9" />
        ${toyBlush(p, 234, 124, 5.5, "#FF9580")}
        ${toyBlush(p, 262, 124, 5.5, "#FF9580")}
        ${toyEye(240, 118, 3.2, "#543824")}
        ${toyEye(256, 118, 3.2, "#543824")}
        <path d="M 244 125 Q 248 128 252 125" fill="none" stroke="#6E442A" stroke-width="2" stroke-linecap="round" />
        ${toySpecular(238, 105, 7, 3, -24, 0.62)}
      </g>
    </g>

    <!-- Floating Iridescent Harmony Heart Rising Between Them -->
    <g class="xx-heart-rise" filter="url(#${p}-ao-sm)">
      <path d="M 180 98 C 180 98 162 84 162 73 C 162 66 168 61 174 63 C 177 64 179 67 180 69 C 181 67 183 64 186 63 C 192 61 198 66 198 73 C 198 84 180 98 180 98 Z" fill="url(#${p}-heart)" opacity="0.88" stroke="#FFFFFF" stroke-width="1.8" />
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   11. get over — Iridescent Pearlescent Rainbow Hurdle + Vaulting Jade Frog
   ---------------------------------------------------------------------------- */
function buildGetOver(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#DDF5E8", 216)}
    <defs>
      ${vinylGrad(p + "-cloud", "#FFFFFF", "#F4EFE6", "#DDD4C6", "40%", "25%")}
      ${vinylGrad(p + "-frog", "#D4F7C8", "#7CD482", "#4BA058", "36%", "26%")}
      ${vinylGrad(p + "-pole", "#FFF6C8", "#F5CA52", "#CA9322", "35%", "25%")}
    </defs>

    ${toyFloorReflection(p, 180, 227, 118, 13, "#C6D8E8")}

    <!-- Twin Marshmallow Cloud Pads -->
    <g filter="url(#${p}-ao)">
      <path d="M 56 218 C 48 218 46 202 60 198 C 66 186 92 184 106 194 C 118 194 124 206 116 218 Z" fill="url(#${p}-cloud)" />
      <path d="M 244 218 C 236 206 242 194 254 194 C 268 184 294 186 300 198 C 314 202 312 218 304 218 Z" fill="url(#${p}-cloud)" />
    </g>

    <!-- Sculpted Iridescent Pearlescent Rainbow Hurdle Wall -->
    <g filter="url(#${p}-ao)">
      <path d="M 104 214 C 104 140 138 110 180 110 C 222 110 256 140 256 214 L 222 214 C 222 162 204 144 180 144 C 156 144 138 162 138 214 Z" fill="url(#${p}-pearl)" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2" />
      <path d="M 122 182 C 128 144 150 124 180 124" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.72" />
    </g>

    <!-- Vaulting Arc Dotted Cue -->
    <path d="M 88 166 Q 180 28 272 166" fill="none" stroke="#76C488" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6" opacity="0.85" />
    <polygon points="274,169 264,163 274,158" fill="#76C488" />

    <!-- Jade Frog Figurine Vaulting Cleanly OVER the Rainbow -->
    <g class="xx-bob" filter="url(#${p}-ao)">
      <!-- Golden star-ribbon pole -->
      <line x1="130" y1="112" x2="226" y2="54" stroke="url(#${p}-pole)" stroke-width="6" stroke-linecap="round" />
      <circle cx="226" cy="54" r="7" fill="#FFE680" filter="url(#${p}-glow)" />

      <!-- Tucked leaping legs -->
      <ellipse cx="156" cy="96" rx="14" ry="8" fill="url(#${p}-frog)" transform="rotate(-32 156 96)" />
      <ellipse cx="198" cy="100" rx="14" ry="8" fill="url(#${p}-frog)" transform="rotate(28 198 100)" />

      <!-- Plump jade frog body & big cute top eyes -->
      <ellipse cx="178" cy="82" rx="26" ry="20" fill="url(#${p}-frog)" transform="rotate(-10 178 82)" />
      <ellipse cx="180" cy="88" rx="15" ry="10" fill="#F6FFE8" opacity="0.85" />
      <!-- Iconic perched frog eye bumps -->
      <circle cx="164" cy="62" r="10" fill="url(#${p}-frog)" />
      <circle cx="188" cy="59" r="10" fill="url(#${p}-frog)" />
      ${toyEye(164, 62, 4, "#2F4A33")}
      ${toyEye(188, 59, 4, "#2F4A33")}
      ${toyBlush(p, 158, 76, 5.5, "#FF9A9A")}
      ${toyBlush(p, 196, 73, 5.5, "#FF9A9A")}
      <path d="M 172 78 Q 178 82 184 77" fill="none" stroke="#2F4A33" stroke-width="2.2" stroke-linecap="round" />
      ${toySpecular(170, 70, 7, 2.8, -18, 0.58)}
    </g>

    <!-- Sparkle burst at apex -->
    <g class="xx-sparkle">
      <path d="M 180 26 L 183 34 L 191 37 L 183 40 L 180 48 L 177 40 L 169 37 L 177 34 Z" fill="#F5C642" />
    </g>
  `);
}

/* ----------------------------------------------------------------------------
   12. get lost — Frosted Ice-Blue Crystal Maze Disk + Lavender Deer & Spinning Brass Compass
   ---------------------------------------------------------------------------- */
function buildGetLost(p: string): string {
  return wrapSvg(`
    ${toyStudioStage(p, "#D4EAFF", 216)}
    <defs>
      ${vinylGrad(p + "-deer", "#F6ECFF", "#D8C0F0", "#AA8DC9", "36%", "26%")}
      ${vinylGrad(p + "-antler", "#FFF3D4", "#E6C184", "#B88C4C", "35%", "25%")}
      ${vinylGrad(p + "-brass", "#FFF4C4", "#EAC05A", "#B88724", "34%", "26%")}
      ${vinylGrad(p + "-qmark", "#FFD8E4", "#F28AA8", "#C85A7C", "35%", "25%")}
    </defs>

    ${toyFloorReflection(p, 180, 228, 114, 13, "#96C2E8")}

    <!-- Sumi Frosted Crystal-Blue Maze Pedestal (back walls) -->
    <g filter="url(#${p}-ao)">
      <ellipse cx="180" cy="206" rx="108" ry="26" fill="url(#${p}-clear-blue)" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="2" />
      <!-- Back frosted ice-block maze arc -->
      <path d="M 96 196 C 96 164 134 148 180 148 C 226 148 264 164 264 196 L 244 196 C 244 176 216 166 180 166 C 144 166 116 176 116 196 Z" fill="url(#${p}-clear-blue)" opacity="0.72" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="1.6" />
    </g>

    <!-- Puzzled Cream-Lavender Cloud-Deer Peeking from Maze Center -->
    <g class="xx-breathe" filter="url(#${p}-ao)">
      <!-- Sculpted golden mini antlers -->
      <path d="M 164 106 C 156 90 146 86 144 92 M 156 96 L 164 88" fill="none" stroke="url(#${p}-antler)" stroke-width="6" stroke-linecap="round" />
      <path d="M 196 106 C 204 90 214 86 216 92 M 204 96 L 196 88" fill="none" stroke="url(#${p}-antler)" stroke-width="6" stroke-linecap="round" />
      <!-- Soft ears -->
      <ellipse cx="146" cy="122" rx="12" ry="7" fill="url(#${p}-deer)" transform="rotate(-24 146 122)" />
      <ellipse cx="214" cy="122" rx="12" ry="7" fill="url(#${p}-deer)" transform="rotate(24 214 122)" />
      <!-- Body & Head -->
      <ellipse cx="180" cy="176" rx="28" ry="26" fill="url(#${p}-deer)" />
      <circle cx="180" cy="134" r="28" fill="url(#${p}-deer)" />
      <ellipse cx="180" cy="144" rx="14" ry="10" fill="#FFFFFF" opacity="0.88" />
      ${toyBlush(p, 162, 140, 6.5, "#FF9EB8")}
      ${toyBlush(p, 198, 140, 6.5, "#FF9EB8")}
      ${toyEye(169, 134, 3.6, "#4A395E")}
      ${toyEye(191, 134, 3.6, "#4A395E")}
      <!-- Puzzled tiny 'o' mouth -->
      <circle cx="180" cy="145" r="2.8" fill="#7D5E96" />
      ${toySpecular(168, 118, 9, 3.5, -22, 0.65)}
    </g>

    <!-- Front Translucent Frosted Maze Walls (layered in front of deer for 3D depth) -->
    <g filter="url(#${p}-ao-sm)">
      <path d="M 86 196 L 86 212 C 110 226 146 230 166 230 L 166 206 C 142 206 108 202 86 196 Z" fill="url(#${p}-clear-blue)" opacity="0.72" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="1.6" />
      <path d="M 274 196 L 274 212 C 250 226 214 230 194 230 L 194 206 C 218 206 252 202 274 196 Z" fill="url(#${p}-clear-blue)" opacity="0.72" stroke="#FFFFFF" stroke-opacity="0.88" stroke-width="1.6" />
      <path d="M 98 206 Q 130 214 156 214" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.8" />
      <path d="M 204 214 Q 230 214 262 206" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.8" />
    </g>

    <!-- Floating Spinning Brass Compass + Question-Mark Resin Charms -->
    <g class="xx-sway" filter="url(#${p}-ao-sm)">
      <circle cx="180" cy="60" r="20" fill="url(#${p}-brass)" />
      <circle cx="180" cy="60" r="15" fill="#FFFDF6" />
      <!-- Compass needle -->
      <polygon points="180,47 184,60 180,63 176,60" fill="#E86458" />
      <polygon points="180,73 184,60 180,57 176,60" fill="#5A8AC4" />
      <circle cx="180" cy="60" r="2.6" fill="#B88724" />
      ${toySpecular(172, 50, 5, 2, -28, 0.78)}
    </g>

    <g class="xx-float" filter="url(#${p}-ao-sm)">
      <circle cx="116" cy="86" r="13" fill="url(#${p}-qmark)" />
      <text x="116" y="92" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-weight="800" font-size="16" fill="#FFFFFF">?</text>
      <circle cx="246" cy="96" r="11" fill="url(#${p}-brass)" />
      <text x="246" y="101" text-anchor="middle" font-family="ui-rounded, system-ui, sans-serif" font-weight="800" font-size="14" fill="#FFFFFF">?</text>
    </g>
  `);
}

export const SUMI_GET_ART_BUILDERS: Readonly<Record<string, (p: string) => string>> = {
  "get-up": buildGetUp,
  "get-on": buildGetOn,
  "get-off": buildGetOff,
  "get-in": buildGetIn,
  "get-out": buildGetOut,
  "get-to": buildGetTo,
  "get-back": buildGetBack,
  "get-down": buildGetDown,
  "get-together": buildGetTogether,
  "get-along": buildGetAlong,
  "get-over": buildGetOver,
  "get-lost": buildGetLost,
};
