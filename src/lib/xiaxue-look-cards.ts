import { LOOK_PHRASE_PACK } from "@/data/phrase-packs/packs/look";
import {
  groundShadow,
  jellyBlob,
  paintedForm,
  sceneStage,
  type XiaxueCard,
} from "@/lib/xiaxue-engine";

export type XiaxueLookCard = XiaxueCard;

const SVG_OPEN =
  '<svg viewBox="0 0 360 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';

/* ============================================================================
   1. look at (看向) — Brass Binocular-Lens Owl locked onto a glowing Origami Star
   Silhouette: 3/4 plump pear owl + oversized dual brass binocular barrels
   Base: Short rust-orange owl claws (only bird-feet card in the entire 12-set!)
   ============================================================================ */
function buildLookAt(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F7F6FC", "#EAE7F4", 228)}
    ${groundShadow(136, 236, 56, 10, "#C2BCD0")}

    <!-- Glowing Golden Firefly / Origami Star floating ahead -->
    <g class="xx-float">
      <circle cx="282" cy="116" r="28" fill="#FCEAA8" opacity="0.52" filter="url(#${p}-gouache)" />
      ${paintedForm({
        prefix: p, strokeWidth: 4.2, fine: true,
        d: "M 282 88 L 289 107 L 309 110 L 294 123 L 298 143 L 282 133 L 266 143 L 270 123 L 255 110 L 275 107 Z",
        base: "#F8CE48",
        lightColor: "#FFF2A4",
        lightPath: "M 250 84 L 314 84 L 314 114 L 250 114 Z",
        shadowColor: "#DF9C1E",
        shadowPath: "M 250 124 L 314 124 L 314 148 L 250 148 Z",
        stroke: "#8F5414",
      })}
      <circle class="xx-sparkle" cx="256" cy="90" r="4" fill="#F294C8" />
      <circle class="xx-sparkle-b" cx="308" cy="138" r="3.6" fill="#8CD4F4" />
    </g>

    <!-- Animated dotted focus beam streaming from binocular lenses to star -->
    <path class="xx-dash-flow" d="M 204 116 L 250 116" fill="none" stroke="#E5A238" stroke-width="4.2" stroke-dasharray="6 6" stroke-linecap="round" opacity="0.92" />

    <!-- Protagonist: 3/4 Brass Binocular-Lens Owl leaning eagerly toward the star -->
    <g class="xx-lean-right" style="transform-box:view-box;transform-origin:136px 226px">
      <!-- Far mustard wing tucked behind -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 184 134 C 202 146, 208 170, 196 180 C 188 186, 178 176, 176 164 Z",
        base: "#D49628", shadowColor: "#B37418", shadowPath: "M 172 156 L 210 156 L 210 188 L 172 188 Z",
        stroke: "#693E0D",
      })}

      <!-- Short rust-orange owl claws -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8, fine: true,
        d: "M 96 214 C 86 222, 86 234, 96 238 C 103 240, 108 234, 114 238 C 121 241, 128 234, 122 224 L 114 212 Z",
        base: "#E7823B", stroke: "#6B2D12",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.8, fine: true,
        d: "M 148 212 C 144 224, 148 236, 158 239 C 166 240, 172 234, 178 237 C 185 240, 192 232, 182 220 L 172 212 Z",
        base: "#E7823B", stroke: "#6B2D12",
      })}

      <!-- Plump 3/4 slate-indigo owl body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.6,
        d: "M 68 144 C 58 190, 82 226, 138 226 C 188 226, 206 188, 196 140 C 188 92, 168 68, 134 68 C 96 68, 76 96, 68 144 Z",
        base: "#59638A",
        lightColor: "#808CB8",
        lightPath: "M 62 62 L 204 62 L 204 146 Q 136 164 64 144 Z",
        sssColor: "#484F78",
        sssPath: "M 58 176 Q 136 196 206 174 L 208 198 Q 136 214 58 196 Z",
        shadowColor: "#353A5C",
        shadowPath: "M 56 194 Q 136 214 208 190 L 210 232 L 54 232 Z",
        extraInside: `
          <path d="M 104 152 C 100 196, 114 222, 146 222 C 174 222, 188 196, 184 152 C 168 140, 120 140, 104 152 Z" fill="#F2E6D0" />
          <path d="M 100 190 Q 146 208 188 186 L 190 226 L 98 226 Z" fill="#DFC9AE" filter="url(#${p}-gouache)" />
          <path d="M 124 170 Q 130 177 136 170 M 150 170 Q 156 177 162 170 M 137 188 Q 144 195 151 188" fill="none" stroke="#B69274" stroke-width="3.8" stroke-linecap="round" />
          ${jellyBlob(148, 156, 10, 4.8, "#D9ECFF", 0, 0.85, p)}
        `,
        strokeLight: "#767EA8", stroke: "#24273D",
      })}

      <!-- Near scalloped mustard wing-cape fluttering slightly -->
      <g class="xx-wing-flap" style="transform-box:view-box;transform-origin:86px 136px">
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 66 128 C 48 148, 46 182, 62 192 C 72 198, 82 186, 86 192 C 94 198, 102 184, 102 170 C 102 154, 90 132, 82 126 Z",
        base: "#EBB33C",
        lightColor: "#F6CE5E",
        lightPath: "M 44 122 L 106 122 L 106 160 Q 76 168 44 158 Z",
        shadowColor: "#C58320",
        shadowPath: "M 44 168 Q 76 178 106 166 L 106 202 L 44 202 Z",
        extraInside: jellyBlob(68, 146, 5.5, 10, "#FCE994", 18, 0.86, p),
        strokeLight: "#A66F1D", stroke: "#693E0D",
      })}
      </g>

      <!-- Asymmetric ear tufts -->
      <g filter="url(#${p}-crayon)">
        <path d="M 84 82 C 70 58, 86 48, 106 68 Z" fill="#636E96" stroke="#363B59" stroke-width="5" stroke-linejoin="round" />
        <path d="M 176 80 C 190 60, 178 50, 160 68 Z" fill="#59638A" stroke="#363B59" stroke-width="5" stroke-linejoin="round" />
      </g>

      <!-- Dual Vintage Brass Binocular-Lens Eyes aimed right at the star -->
      <g filter="url(#${p}-crayon)">
        <rect x="134" y="102" width="22" height="14" rx="5" fill="#C98A2E" stroke="#6B4212" stroke-width="4.4" />
        <ellipse cx="114" cy="112" rx="26" ry="27" fill="#EBB344" stroke="#6B4212" stroke-width="5.2" />
        <ellipse cx="116" cy="112" rx="18" ry="19" fill="#56B7BA" stroke="#2D5A62" stroke-width="4" />
        <ellipse cx="174" cy="112" rx="24" ry="26" fill="#DF9F36" stroke="#6B4212" stroke-width="5.2" />
        <ellipse cx="176" cy="112" rx="16" ry="18" fill="#4BA8AC" stroke="#2D5A62" stroke-width="4" />
      </g>
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-scan-lr">
          <rect x="112" y="105" width="14" height="11" rx="3" fill="#253E54" opacity="0.9" />
          <rect x="172" y="105" width="13" height="11" rx="3" fill="#253E54" opacity="0.9" />
        </g>
        ${jellyBlob(124, 102, 5.5, 3.6, "#E8F9FF", -25, 0.92, p)}
        ${jellyBlob(182, 102, 5, 3.2, "#E8F9FF", -25, 0.92, p)}
        ${jellyBlob(108, 122, 4, 2.4, "#F5B8EE", 15, 0.85, p)}
        ${jellyBlob(168, 122, 3.6, 2.2, "#F5B8EE", 15, 0.85, p)}
        <path d="M 140 128 L 154 128 L 148 140 Z" fill="#EE9136" stroke="#7A3C12" stroke-width="3.8" stroke-linejoin="round" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   2. look for (寻找) — Gooseneck Vintage Lamp-Bird sweeping a warm spotlight over a tiny gold key
   Silhouette: Graceful S-curved brass neck + flared coral lamp-head + heavy enamel dome base
   Base: Round enameled desk-lamp base (ZERO feet, ZERO wooden desk!)
   ============================================================================ */
function buildLookFor(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF6EE", "#EFE3D0", 228)}
    ${groundShadow(116, 236, 54, 10, "#CBBBA2")}
    ${groundShadow(262, 236, 48, 9, "#CBBBA2")}

    <!-- Tiny gleaming Golden Star-Key discovered in the light pool -->
    <g class="xx-pulse" filter="url(#${p}-crayon-fine)">
      <circle cx="242" cy="226" r="10.5" fill="#F6C844" stroke="#8C5414" stroke-width="4" />
      <circle cx="242" cy="226" r="4" fill="#FBE282" stroke="#8C5414" stroke-width="2.8" />
      <path d="M 253 226 L 284 226 M 272 226 L 272 234 M 280 226 L 280 232" stroke="#8C5414" stroke-width="7.4" stroke-linecap="round" />
      <path d="M 253 226 L 284 226 M 272 226 L 272 234 M 280 226 L 280 232" stroke="#F6C844" stroke-width="3" stroke-linecap="round" />
      <path class="xx-sparkle" d="M 278 194 L 280.5 201 L 287.5 203.5 L 280.5 206 L 278 213 L 275.5 206 L 268.5 203.5 L 275.5 201 Z" fill="#F7CA44" stroke="#9A5E14" stroke-width="2" />
    </g>

    <!-- Flexible S-Curved Brass Gooseneck + Lamp Head + Spotlight Cone sweeping together! -->
    <g class="xx-lamp-sweep" style="transform-box:view-box;transform-origin:114px 186px">
      <!-- Soft Warm Spotlight Cone cast down onto the floor -->
      <path d="M 206 138 L 318 228 Q 262 246 196 226 L 178 156 Z" fill="#FCE694" opacity="0.52" filter="url(#${p}-gouache)" />
      <ellipse cx="258" cy="228" rx="56" ry="12" fill="#FBE282" opacity="0.62" />

      <g filter="url(#${p}-crayon)">
        <path d="M 114 186 C 102 124, 118 66, 164 66 C 192 66, 204 82, 206 102" fill="none" stroke="#6E4416" stroke-width="17" stroke-linecap="round" />
        <path d="M 114 186 C 102 124, 118 66, 164 66 C 192 66, 204 82, 206 102" fill="none" stroke="#E8B44C" stroke-width="7.5" stroke-linecap="round" />
      </g>

      <!-- Flared Coral Bell Lamp-Shade Head (with cute curious eyes on the shade!) -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 176 92 C 192 78, 222 86, 232 110 L 244 148 C 228 164, 186 168, 164 152 L 170 112 C 170 102, 172 96, 176 92 Z",
        base: "#DE6854",
        lightColor: "#F28D78",
        lightPath: "M 160 76 L 248 76 L 248 124 Q 204 134 160 122 Z",
        shadowColor: "#B24234",
        shadowPath: "M 158 134 Q 204 148 248 132 L 248 172 L 158 172 Z",
        extraInside: `
          ${jellyBlob(192, 98, 9, 4.5, "#F8B6F0", -20, 0.88, p)}
        `,
        strokeLight: "#A63E34", stroke: "#6E231D",
      })}
      <!-- Glowing warm bulb peeking out underside -->
      <ellipse cx="206" cy="154" rx="20" ry="10" fill="#FFF4B8" stroke="#A66E1E" stroke-width="3.8" transform="rotate(-8 206 154)" filter="url(#${p}-crayon-fine)" />

      <!-- Curious pill eyes scanning left-right right on the lamp shade! -->
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-scan-lr">
          <ellipse cx="192" cy="126" rx="4.8" ry="7.4" fill="#4A1A18" transform="rotate(14 192 126)" />
          <ellipse cx="216" cy="122" rx="4.8" ry="7.4" fill="#4A1A18" transform="rotate(14 216 122)" />
        </g>
        <ellipse cx="182" cy="136" rx="6" ry="3.4" fill="#F9B49E" opacity="0.72" />
      </g>
    </g>

    <!-- Heavy Enamel Dome Base anchored cleanly on top of the neck hinge -->
    ${paintedForm({
      prefix: p, strokeWidth: 5.4,
      d: "M 64 226 C 64 198, 86 184, 116 184 C 146 184, 168 198, 168 226 C 168 234, 64 234, 64 226 Z",
      base: "#DE6854",
      lightColor: "#F28B76",
      lightPath: "M 60 180 L 172 180 L 172 208 Q 116 216 60 206 Z",
      shadowColor: "#B24234",
      shadowPath: "M 58 216 Q 116 226 172 214 L 172 240 L 58 240 Z",
      extraInside: `
        <!-- Cute brass power button on base -->
        <circle cx="140" cy="212" r="7" fill="#F2C24B" stroke="#7A4814" stroke-width="3.2" />
        ${jellyBlob(94, 198, 11, 5.5, "#F6B4EC", -18, 0.85, p)}
      `,
      strokeLight: "#A63E34", stroke: "#6E231D",
    })}
  </svg>`;
}

/* ============================================================================
   3. look up (查阅) — Living Open A-Z Dictionary Creature (the book IS the creature!)
   Silhouette: Wide V-winged open hardcover book with peeking eyes & ribbon bookmark tongue
   Base: Thick resting book-spine & cream pages (ZERO feet!)
   ============================================================================ */
function buildLookUpDict(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF7F0", "#EDE3D2", 228)}
    ${groundShadow(180, 234, 118, 12, "#C8B8A2")}

    <!-- Living Open Dictionary Creature -->
    <g class="xx-breathe">
      <!-- Burgundy Hardcover Wings -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 50 184 L 180 228 L 310 184 L 318 118 C 280 106, 224 114, 180 138 C 136 114, 80 106, 42 118 Z",
        base: "#C84B4E",
        lightColor: "#E26C6E",
        lightPath: "M 36 102 L 324 102 L 324 156 L 36 156 Z",
        shadowColor: "#922B32",
        shadowPath: "M 36 184 L 324 184 L 324 236 L 36 236 Z",
        strokeLight: "#8E2836", stroke: "#5C1922",
      })}

      <!-- Thick Sculpted Cream Left Page -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 60 112 C 102 98, 148 106, 180 132 L 180 212 C 144 190, 100 182, 60 192 Z",
        base: "#FFFDF6",
        shadowColor: "#E8DCC6",
        shadowPath: "M 54 176 Q 118 178 184 196 L 184 218 L 54 218 Z",
        extraInside: `
          <text x="116" y="148" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="22" fill="#B84044" filter="url(#${p}-crayon-fine)">A–Z</text>
          <path d="M 84 166 L 150 172 M 84 180 L 140 186" stroke="#D2C2AC" stroke-width="4.2" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
        `,
        strokeLight: "#A68664", stroke: "#735438",
      })}

      <!-- Thick Sculpted Cream Right Page with glowing highlighter bar -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 300 112 C 258 98, 212 106, 180 132 L 180 212 C 216 190, 260 182, 300 192 Z",
        base: "#FBF4E4",
        shadowColor: "#E3D5BC",
        shadowPath: "M 176 196 Q 242 178 306 176 L 306 218 L 176 218 Z",
        extraInside: `
          <path d="M 204 140 L 274 132" stroke="#D2C2AC" stroke-width="4.2" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
          <g transform="rotate(-6 238 155)">
            <rect class="xx-highlight-sweep" x="198" y="148" width="80" height="15" rx="6" fill="#FAE062" filter="url(#${p}-crayon-fine)" />
          </g>
          <path d="M 204 157 L 272 150" stroke="#8C5618" stroke-width="4" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
          <path d="M 204 174 L 258 168" stroke="#D2C2AC" stroke-width="4.2" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
        `,
        strokeLight: "#A68664", stroke: "#735438",
      })}

      <!-- Adorable Creature Eyes & Brass Glasses bobbing and scanning down the dictionary! -->
      <g class="xx-bob" style="transform-box:view-box;transform-origin:180px 110px">
        <g filter="url(#${p}-crayon)">
          <circle cx="152" cy="88" r="24" fill="#FAF4E6" stroke="#7A4C1E" stroke-width="5.2" />
          <circle cx="208" cy="88" r="24" fill="#FAF4E6" stroke="#7A4C1E" stroke-width="5.2" />
          <!-- Brass eyeglass rim bridge -->
          <line x1="172" y1="88" x2="188" y2="88" stroke="#C98A28" stroke-width="5.4" />
          <circle cx="152" cy="88" r="21" fill="none" stroke="#E8B23C" stroke-width="4.4" />
          <circle cx="208" cy="88" r="21" fill="none" stroke="#E8B23C" stroke-width="4.4" />
        </g>
        <g filter="url(#${p}-crayon-fine)">
          <!-- Pupils actively scanning left-right across the highlighted entry -->
          <g class="xx-eye-scan-lr">
            <ellipse cx="156" cy="94" rx="6.2" ry="7.4" fill="#3B2A22" />
            <ellipse cx="212" cy="94" rx="6.2" ry="7.4" fill="#3B2A22" />
          </g>
          ${jellyBlob(144, 79, 5.5, 3.2, "#D9F2FF", -25, 0.92, p)}
          ${jellyBlob(200, 79, 5.5, 3.2, "#D9F2FF", -25, 0.92, p)}
          <ellipse cx="132" cy="108" rx="6.5" ry="3.4" fill="#F4A296" opacity="0.65" />
          <ellipse cx="228" cy="108" rx="6.5" ry="3.4" fill="#F4A296" opacity="0.65" />
        </g>
      </g>

      <!-- Playful Satin Red Bookmark Ribbon Tongue wagging out the bottom spine! -->
      <g class="xx-sway" style="transform-box:view-box;transform-origin:180px 206px">
      ${paintedForm({
        prefix: p, strokeWidth: 4.2, fine: true,
        d: "M 171 206 L 171 244 L 180 236 L 189 244 L 189 206 Z",
        base: "#E35262", stroke: "#7A1E2C",
      })}
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   4. look up (抬头看) — Teacup-Cloud Duck (Liz's favorite OC!) gazing up at its rising steam-cloud
   Silhouette: Wide glazed celadon teacup + fluffy mochi cream duck
   Base: Curved ceramic teacup ring-base (ZERO feet, ZERO creepy raincoat!)
   ============================================================================ */
function buildLookUpSky(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF7F0", "#EFE5D5", 228)}
    ${groundShadow(164, 236, 70, 11, "#C6BAAA")}

    <!-- Floating Steam-Cloud Balloon drifting high above -->
    <g class="xx-cloud-drift">
      <path class="xx-dash-flow-rev" d="M 192 98 C 190 86, 206 82, 204 70" fill="none" stroke="#B8AC9E" stroke-width="3.8" stroke-linecap="round" stroke-dasharray="5 5" filter="url(#${p}-crayon-fine)" opacity="0.82" />
      <g class="xx-float">
      ${paintedForm({
        prefix: p, strokeWidth: 4.6,
        d: "M 206 58 C 202 42, 220 32, 234 40 C 244 26, 272 30, 276 48 C 290 50, 290 68, 274 72 L 218 72 C 204 72, 200 62, 206 58 Z",
        base: "#FFFFFF",
        shadowColor: "#DDE8F4",
        shadowPath: "M 198 60 L 294 60 L 294 78 L 198 78 Z",
        extraInside: jellyBlob(246, 44, 10, 4.5, "#FCE0F2", -8, 0.78, p),
        strokeLight: "#A6BCD6", stroke: "#7690B2",
      })}
      <path class="xx-sparkle" d="M 294 28 L 296.5 34 L 302.5 36.5 L 296.5 39 L 294 45 L 291.5 39 L 285.5 36.5 L 291.5 34 Z" fill="#F6C844" stroke="#9A5E14" stroke-width="1.8" filter="url(#${p}-crayon-fine)" />
      </g>
    </g>

    <!-- Glazed Celadon Teacup (sleek ceramic ring base — ZERO feet!) -->
    <g class="xx-breathe">
      <!-- Ceramic foot ring -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8, fine: true,
        d: "M 118 220 L 208 220 C 210 232, 198 236, 163 236 C 128 236, 116 232, 118 220 Z",
        base: "#539B8F", shadowColor: "#3A746C", shadowPath: "M 114 226 L 212 226 L 212 240 L 114 240 Z",
        stroke: "#264C4A",
      })}

      <!-- Curved teacup handle on right -->
      <g filter="url(#${p}-crayon)">
        <path d="M 232 154 C 272 148, 278 194, 238 200 C 228 202, 222 198, 222 192" fill="none" stroke="#346B64" stroke-width="16" stroke-linecap="round" />
        <path d="M 232 154 C 272 148, 278 194, 238 200 C 228 202, 222 198, 222 192" fill="none" stroke="#9DD6C6" stroke-width="6.5" stroke-linecap="round" />
      </g>

      <!-- Plump celadon teacup body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.6,
        d: "M 86 142 C 82 186, 98 226, 163 228 C 228 228, 242 186, 238 142 C 237 132, 87 132, 86 142 Z",
        base: "#8BCDBB",
        lightColor: "#C2EBDF",
        lightPath: "M 82 130 L 242 130 L 240 172 Q 163 186 84 170 Z",
        sssColor: "#5BB2A1",
        sssPath: "M 82 186 Q 164 206 242 182 L 244 206 Q 163 222 80 204 Z",
        shadowColor: "#488F84",
        shadowPath: "M 80 200 Q 164 222 244 196 L 246 236 L 78 236 Z",
        extraInside: `
          <path d="M 80 148 Q 163 160 244 148 L 244 135 Q 163 147 80 135 Z" fill="#E9AE48" />
          <ellipse cx="130" cy="188" rx="8" ry="4.4" fill="#DDF6EC" opacity="0.68" transform="rotate(-18 130 188)" />
          <circle cx="148" cy="199" r="3.4" fill="#F2C864" opacity="0.88" />
          ${jellyBlob(118, 168, 12, 7, "#F4C2F8", -14, 0.9, p)}
          ${jellyBlob(200, 208, 13, 4.5, "#CBEFE6", -6, 0.55, p)}
        `,
        strokeLight: "#559688", stroke: "#28504E",
      })}

      <!-- Warm amber tea inside rim -->
      <ellipse cx="162" cy="140" rx="73" ry="13.5" fill="#D98B32" stroke="#8C521A" stroke-width="4.2" filter="url(#${p}-crayon-fine)" />

      <!-- Fluffy Cream Duck tilting head unmistakably UPWARD toward the floating steam-cloud! -->
      <g class="xx-head-up" style="transform-box:view-box;transform-origin:158px 134px">
        ${paintedForm({
          prefix: p, strokeWidth: 5.4,
          d: "M 104 138 C 96 122, 104 102, 122 96 C 122 72, 138 56, 162 56 C 186 56, 200 74, 200 96 C 218 102, 224 122, 214 138 C 196 148, 122 148, 104 138 Z",
          base: "#FAF4E1",
          lightColor: "#FFFDF7",
          lightPath: "M 100 52 L 220 52 L 220 108 Q 162 120 102 106 Z",
          sssColor: "#F5D49B",
          sssPath: "M 98 118 Q 162 134 224 116 L 226 134 Q 162 148 96 134 Z",
          shadowColor: "#DDD0B6",
          shadowPath: "M 96 128 Q 162 146 226 126 L 228 154 L 94 154 Z",
          extraInside: `
            ${jellyBlob(156, 68, 12, 5.5, "#FFFFFF", -12, 0.92, p)}
            ${jellyBlob(158, 118, 16, 7.2, "#F2FBF8", 0, 0.86, p)}
          `,
          strokeLight: "#A66E2E", stroke: "#7A4A1A",
        })}

        <!-- Upward-gazing eyes & joyful tilted beak -->
        <g filter="url(#${p}-crayon-fine)">
          <ellipse cx="152" cy="80" rx="4.6" ry="7.6" fill="#D58A20" transform="rotate(-18 152 80)" />
          <ellipse cx="180" cy="78" rx="4.6" ry="7.6" fill="#D58A20" transform="rotate(-18 180 78)" />
          <ellipse cx="140" cy="92" rx="6.4" ry="3.6" fill="#F6B29C" opacity="0.7" />
          <path d="M 168 85 C 180 76, 196 78, 199 86 C 200 94, 186 98, 170 94 Z" fill="#F1B836" stroke="#9B6118" stroke-width="4" stroke-linejoin="round" />
        </g>
      </g>

      <!-- Cozy resting flipper on cup rim -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 186 118 C 202 116, 214 128, 207 140 C 200 148, 184 144, 180 132",
        base: "#FAF4E1", shadowColor: "#DDD0B6", shadowPath: "M 178 132 Q 196 138 212 132 L 212 150 L 176 150 Z",
        stroke: "#8A5620",
      })}
    </g>
  </svg>`;
}

/* ============================================================================
   5. look after (照顾) — Living Dotted-Umbrella Creature sheltering a tiny Tomato-Cup Sprout
   Silhouette: Wide scalloped golden/dotted-green dome canopy IS the creature + curved J-hook stem
   Base: Curved umbrella J-hook + red tomato cup (ZERO egg body, ZERO penguin feet!)
   ============================================================================ */
function buildLookAfter(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F4F8F4", "#E2ECE1", 228)}
    <ellipse cx="288" cy="238" rx="34" ry="7.5" fill="#B8D7E8" opacity="0.65" filter="url(#${p}-crayon-fine)" />
    ${groundShadow(168, 236, 78, 9, "#B6C6B2")}

    <!-- Continuous falling raindrop streaks (staggered dual layers) -->
    <g class="xx-rain" stroke="#76A8CC" stroke-width="3.6" stroke-linecap="round" filter="url(#${p}-crayon-fine)">
      <line x1="44" y1="36" x2="36" y2="56" />
      <line x1="68" y1="108" x2="60" y2="128" />
      <line x1="308" y1="42" x2="300" y2="62" />
      <line x1="330" y1="110" x2="322" y2="130" />
      <line x1="314" y1="172" x2="306" y2="192" />
    </g>
    <g class="xx-rain-b" stroke="#96C2DF" stroke-width="3.2" stroke-linecap="round" filter="url(#${p}-crayon-fine)">
      <line x1="88" y1="28" x2="80" y2="48" />
      <line x1="36" y1="154" x2="28" y2="174" />
      <line x1="284" y1="68" x2="276" y2="88" />
      <line x1="340" y1="164" x2="332" y2="184" />
    </g>

    <!-- Living Dotted-Umbrella Creature swaying warmly to shelter the little sprout -->
    <g class="xx-sway" style="transform-box:view-box;transform-origin:146px 218px">
      <!-- Curved wooden J-hook stem -->
      <path d="M 156 120 L 146 218 C 144 234, 120 234, 122 216" fill="none" stroke="#8C5616" stroke-width="11" stroke-linecap="round" filter="url(#${p}-crayon)" />
      <path d="M 156 120 L 146 218 C 144 234, 120 234, 122 216" fill="none" stroke="#E5B03B" stroke-width="4.6" stroke-linecap="round" />

      <!-- Wide Scalloped Canopy Body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 56 134 C 72 64, 126 48, 174 50 C 222 52, 274 72, 286 134 C 264 122, 240 124, 224 136 C 202 122, 178 124, 162 138 C 144 124, 118 124, 100 136 C 84 124, 68 124, 56 134 Z",
        base: "#EBC23C",
        lightColor: "#F8DE64",
        lightPath: "M 50 44 L 292 44 L 290 96 Q 172 108 52 94 Z",
        shadowColor: "#D39F28",
        shadowPath: "M 50 104 Q 172 118 292 102 L 294 146 L 48 146 Z",
        extraInside: `
          <!-- Signature dotted forest-green panel -->
          <path d="M 164 50 C 134 66, 108 96, 100 136 C 118 124, 144 124, 162 138 Z" fill="#4B8638" />
          <circle cx="136" cy="86" r="4" fill="#E8B93A" />
          <circle cx="150" cy="70" r="3.2" fill="#E8B93A" />
          <circle cx="122" cy="108" r="3.8" fill="#E8B93A" />
          <circle cx="148" cy="108" r="3.4" fill="#E8B93A" />
          <path d="M 168 50 L 162 138 M 176 50 Q 214 86 224 136" fill="none" stroke="#9A641E" stroke-width="3.2" />
          ${jellyBlob(218, 76, 18, 6.5, "#FAF2A6", 14, 0.86, p)}
        `,
        strokeLight: "#A66E1F", stroke: "#754714",
      })}

      <!-- Gentle smiling eyes right on the umbrella canopy! -->
      <g filter="url(#${p}-crayon-fine)">
        <path d="M 176 92 Q 184 84 192 92" fill="none" stroke="#6E3E12" stroke-width="4.2" stroke-linecap="round" />
        <path d="M 206 94 Q 214 86 222 94" fill="none" stroke="#6E3E12" stroke-width="4.2" stroke-linecap="round" />
        <ellipse cx="170" cy="102" rx="6" ry="3.4" fill="#F29486" opacity="0.72" />
        <ellipse cx="226" cy="104" rx="6" ry="3.4" fill="#F29486" opacity="0.72" />
        <path d="M 192 102 Q 198 108 204 102" fill="none" stroke="#6E3E12" stroke-width="3.6" stroke-linecap="round" />
      </g>

      <!-- Tiny finial duck-nub on top of umbrella -->
      <circle cx="172" cy="46" r="7.5" fill="#FAF0CA" stroke="#8C591A" stroke-width="4" filter="url(#${p}-crayon-fine)" />
    </g>

    <!-- Sheltered Baby Chick nestled cozily in a plump Red Tomato Cup (ref_02 homage!) -->
    <g class="xx-bob">
      ${paintedForm({
        prefix: p, strokeWidth: 5,
        d: "M 176 196 C 174 222, 192 236, 218 236 C 244 236, 260 222, 258 196 C 246 180, 188 180, 176 196 Z",
        base: "#D84D48",
        lightColor: "#EC6A62",
        lightPath: "M 170 176 L 264 176 L 262 204 Q 218 214 172 202 Z",
        shadowColor: "#A6322E",
        shadowPath: "M 170 214 Q 218 226 264 212 L 266 242 L 168 242 Z",
        extraInside: jellyBlob(198, 198, 7.5, 4.2, "#F492E8", -14, 0.88, p),
        strokeLight: "#8E2836", stroke: "#6B221A",
      })}
      <!-- Leafy green calyx collar -->
      <path d="M 188 190 C 192 180, 206 182, 218 186 C 230 182, 244 180, 248 190 C 236 198, 200 198, 188 190 Z" fill="#4C8A3A" stroke="#28521E" stroke-width="3.8" filter="url(#${p}-crayon-fine)" />
      <!-- Tiny sleepy golden chick popping out -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 196 186 C 190 178, 194 166, 204 164 C 204 148, 210 140, 219 140 C 228 140, 234 148, 234 164 C 244 166, 246 178, 240 186 C 228 192, 208 192, 196 186 Z",
        base: "#F5DC6A", shadowColor: "#DFB844", shadowPath: "M 192 176 Q 218 184 244 176 L 246 196 L 190 196 Z",
        stroke: "#8C621A",
      })}
      <g filter="url(#${p}-crayon-fine)">
        <line x1="208" y1="158" x2="213" y2="158" stroke="#6E4A14" stroke-width="3.2" stroke-linecap="round" />
        <line x1="225" y1="158" x2="230" y2="158" stroke="#6E4A14" stroke-width="3.2" stroke-linecap="round" />
        <ellipse cx="219" cy="164" rx="4.4" ry="3.2" fill="#E88F36" stroke="#8C4B16" stroke-width="2.4" />
      </g>
      <!-- Tiny warm floating heart rising upward -->
      <path class="xx-heart-rise" d="M 184 150 C 184 144, 177 143, 175 148 C 173 143, 166 144, 166 150 C 166 156, 175 162, 175 162 C 175 162, 184 156, 184 150 Z" fill="#EC6E7C" stroke="#963448" stroke-width="2.6" filter="url(#${p}-crayon-fine)" />
    </g>
  </svg>`;
}

/* ============================================================================
   6. look like (看起来像) — Twin Milk-Carton Pets (Strawberry Bunny Carton & Cocoa Bear Carton)
   Silhouette: Two 3D gabled milk-carton boxes with cute ears
   Base: Flat square carton bottoms (ZERO feet!)
   ============================================================================ */
function buildLookLike(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FCF7F3", "#F0E4D8", 228)}
    ${groundShadow(106, 236, 48, 9, "#D2C0AE")}
    ${groundShadow(254, 236, 48, 9, "#D2C0AE")}

    <!-- Floating Soft Jelly "≈" Bubble bobbing & glowing -->
    <g class="xx-float">
      <g class="xx-pulse">
      ${paintedForm({
        prefix: p, strokeWidth: 4.4, fine: true,
        d: "M 152 64 C 152 46, 164 38, 180 38 C 196 38, 208 46, 208 64 C 208 82, 196 90, 180 90 C 164 90, 152 82, 152 64 Z",
        base: "#F9D66B", shadowColor: "#E5B03B", shadowPath: "M 148 72 L 212 72 L 212 94 L 148 94 Z",
        extraInside: jellyBlob(168, 50, 7.5, 3.8, "#FFF8D2", -18, 0.9, p),
        strokeLight: "#B67A20", stroke: "#7C4C12",
      })}
      <g filter="url(#${p}-crayon-fine)">
        <path d="M 164 58 Q 172 52 180 58 T 196 58" fill="none" stroke="#6E3E12" stroke-width="4.4" stroke-linecap="round" />
        <path d="M 164 71 Q 172 65 180 71 T 196 71" fill="none" stroke="#6E3E12" stroke-width="4.4" stroke-linecap="round" />
      </g>
      </g>
    </g>

    <!-- LEFT: Strawberry Milk Bunny Carton leaning in mirror sync -->
    <g class="xx-tilt-twin-a" style="transform-box:view-box;transform-origin:106px 232px">
      <!-- Bunny ears on gable top -->
      <g filter="url(#${p}-crayon)">
        <path d="M 86 96 C 78 66, 94 56, 102 74 L 106 94 Z" fill="#F4A8BC" stroke="#8C3652" stroke-width="4.8" stroke-linejoin="round" />
        <path d="M 116 94 C 122 66, 138 62, 136 82 L 130 98 Z" fill="#F4A8BC" stroke="#8C3652" stroke-width="4.8" stroke-linejoin="round" />
      </g>
      <!-- 3D Gabled Milk Carton Body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 64 128 L 84 96 L 132 96 L 148 128 L 148 224 C 148 230, 142 232, 134 232 L 74 232 C 68 232, 64 228, 64 222 Z",
        base: "#FFF8F6",
        shadowColor: "#EED6DC",
        shadowPath: "M 124 94 L 154 94 L 154 236 L 122 236 Z",
        extraInside: `
          <!-- Strawberry-pink lower carton band -->
          <path d="M 60 170 L 152 170 L 152 236 L 60 236 Z" fill="#F4A8BC" />
          <path d="M 124 170 L 152 170 L 152 236 L 122 236 Z" fill="#DC849C" />
          <path d="M 62 128 L 148 128" stroke="#D990A4" stroke-width="3.4" />
          ${jellyBlob(82, 186, 8, 4.5, "#FCE4F6", -15, 0.88, p)}
        `,
        strokeLight: "#A64B6C", stroke: "#6E2842",
      })}
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-blink">
          <ellipse cx="86" cy="148" rx="4.5" ry="6.2" fill="#6E2842" />
          <ellipse cx="114" cy="148" rx="4.5" ry="6.2" fill="#6E2842" />
        </g>
        <ellipse cx="75" cy="158" rx="5.5" ry="3.2" fill="#F492A8" opacity="0.72" />
        <ellipse cx="124" cy="158" rx="5.5" ry="3.2" fill="#F492A8" opacity="0.72" />
        <path d="M 95 157 Q 100 163 105 157" fill="none" stroke="#6E2842" stroke-width="3.2" stroke-linecap="round" />
      </g>
    </g>

    <!-- RIGHT: Cocoa Milk Bear Carton leaning in mirror sync! -->
    <g class="xx-tilt-twin-b" style="transform-box:view-box;transform-origin:254px 232px">
      <g filter="url(#${p}-crayon)">
        <circle cx="232" cy="86" r="14" fill="#D89A60" stroke="#6E3E1C" stroke-width="4.8" />
        <circle cx="278" cy="86" r="14" fill="#D89A60" stroke="#6E3E1C" stroke-width="4.8" />
      </g>
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 212 128 L 228 96 L 276 96 L 296 128 L 296 222 C 296 228, 292 232, 286 232 L 226 232 C 218 232, 212 230, 212 224 Z",
        base: "#FFFBF2",
        shadowColor: "#E8D8C2",
        shadowPath: "M 272 94 L 302 94 L 302 236 L 270 236 Z",
        extraInside: `
          <!-- Cocoa-caramel lower carton band -->
          <path d="M 208 170 L 300 170 L 300 236 L 208 236 Z" fill="#D89A60" />
          <path d="M 272 170 L 300 170 L 300 236 L 270 236 Z" fill="#B87A42" />
          <path d="M 212 128 L 296 128" stroke="#C68E58" stroke-width="3.4" />
          ${jellyBlob(232, 186, 8, 4.5, "#F9E6C8", -15, 0.85, p)}
        `,
        strokeLight: "#965A2B", stroke: "#5E3416",
      })}
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-blink">
          <ellipse cx="236" cy="148" rx="4.5" ry="6.2" fill="#5E3416" />
          <ellipse cx="264" cy="148" rx="4.5" ry="6.2" fill="#5E3416" />
        </g>
        <ellipse cx="225" cy="158" rx="5.5" ry="3.2" fill="#F29E86" opacity="0.72" />
        <ellipse cx="274" cy="158" rx="5.5" ry="3.2" fill="#F29E86" opacity="0.72" />
        <path d="M 245 157 Q 250 163 255 157" fill="none" stroke="#5E3416" stroke-width="3.2" stroke-linecap="round" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   7. look out (小心！) — Startled Striped Traffic-Cone Creature springing mid-air!
   Silhouette: Tapered orange-and-cream traffic cone jumping off the ground in shock
   Base: Wide square rubber cone base hovering mid-hop (ZERO feet, ZERO tacky road sign!)
   ============================================================================ */
function buildLookOut(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FDF6EE", "#EFE1CE", 228)}
    <ellipse class="xx-shadow-hop" cx="180" cy="240" rx="62" ry="9" fill="#D0BA9E" opacity="0.42" />

    <!-- Crisp comic alarm arcs shaking wildly around jumping cone -->
    <g class="xx-alarm-shake" stroke="#DE5A38" stroke-width="4.4" stroke-linecap="round" filter="url(#${p}-crayon-fine)">
      <path d="M 86 84 L 104 94 M 72 112 L 96 114 M 274 84 L 256 94 M 288 112 L 264 114" />
      <!-- Tiny spring lines under hovering base -->
      <path d="M 134 232 L 138 222 M 226 232 L 222 222" stroke="#C8945C" stroke-width="3.6" />
    </g>

    <!-- Startled Jumping Traffic-Cone Creature -->
    <g class="xx-hop">
      <!-- Square 3/4 rubber base plate hovering mid-air -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 98 206 C 96 196, 108 188, 128 188 L 232 188 C 252 188, 264 196, 262 206 C 260 218, 236 222, 180 222 C 124 222, 100 218, 98 206 Z",
        base: "#D85E2B",
        lightColor: "#EE7D46",
        lightPath: "M 94 184 L 266 184 L 266 204 L 94 204 Z",
        shadowColor: "#A63E18",
        shadowPath: "M 94 208 L 266 208 L 266 228 L 94 228 Z",
        strokeLight: "#8E3414", stroke: "#5A1F0C",
      })}

      <!-- Tapered Striped Cone Body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.6,
        d: "M 164 52 C 172 46, 188 46, 196 52 L 238 198 C 216 208, 144 208, 122 198 Z",
        base: "#F07E36",
        lightColor: "#FA9E54",
        lightPath: "M 118 44 L 182 44 L 176 210 L 118 210 Z",
        shadowColor: "#C8561C",
        shadowPath: "M 196 44 L 244 44 L 244 210 L 194 210 Z",
        extraInside: `
          <!-- Reflective cream safety stripes curving around cone -->
          <path d="M 144 96 Q 180 106 216 96 L 222 122 Q 180 132 138 122 Z" fill="#FFF8E8" />
          <path d="M 128 152 Q 180 164 232 152 L 238 176 Q 180 188 122 176 Z" fill="#FFF8E8" />
          ${jellyBlob(164, 72, 7.5, 4.2, "#FFE6B2", -18, 0.9, p)}
        `,
        strokeLight: "#A64416", stroke: "#68240C",
      })}

      <!-- Wide-eyed startled face right on the reflective band! -->
      <g filter="url(#${p}-crayon-fine)">
        <circle cx="162" cy="112" r="11" fill="#FFFFFF" stroke="#5A2410" stroke-width="4" />
        <circle cx="198" cy="112" r="11" fill="#FFFFFF" stroke="#5A2410" stroke-width="4" />
        <g class="xx-eye-scan-lr">
          <circle cx="163" cy="112" r="4.2" fill="#3B1A0E" />
          <circle cx="199" cy="112" r="4.2" fill="#3B1A0E" />
        </g>
        <!-- Surprised open O-mouth -->
        <ellipse cx="180" cy="138" rx="9" ry="10.5" fill="#7A2418" stroke="#4A140E" stroke-width="3.4" />
        <ellipse cx="180" cy="142" rx="4.5" ry="3.5" fill="#E8646C" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   8. look through (翻看 / 浏览) — Fanning Pastel Swatch-Book Creature
   Silhouette: Stacked colorful swatch cards fanning out from a brass corner ring
   Base: Angled hardcover deck resting on bottom edge (ZERO feet!)
   ============================================================================ */
function buildLookThrough(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F5F7FC", "#E4E8F4", 228)}
    ${groundShadow(180, 236, 98, 11, "#B8BED4")}

    <!-- Fanning Pastel Swatch Cards in Back (staggered fanning around brass rivet!) -->
    <!-- Coral-pink 3rd swatch card fanning furthest right -->
    <g class="xx-page-fan-1" style="transform-box:view-box;transform-origin:114px 210px">
      <g transform="rotate(32 152 212)">
        ${paintedForm({
          prefix: p, strokeWidth: 4.6,
          d: "M 126 76 C 126 66, 134 60, 144 60 L 234 60 C 244 60, 250 66, 250 76 L 250 208 C 250 218, 242 224, 232 224 L 142 224 C 132 224, 126 218, 126 208 Z",
          base: "#F294A8", shadowColor: "#D26882", shadowPath: "M 122 192 L 256 192 L 256 230 L 122 230 Z",
          strokeLight: "#A64662", stroke: "#6E243C",
        })}
      </g>
    </g>
    <!-- Butter yellow swatch card fanning right -->
    <g class="xx-page-fan-2" style="transform-box:view-box;transform-origin:114px 210px">
      <g transform="rotate(22 148 212)">
        ${paintedForm({
          prefix: p, strokeWidth: 4.8,
          d: "M 122 72 C 122 62, 130 56, 140 56 L 234 56 C 244 56, 250 62, 250 72 L 250 210 C 250 220, 242 226, 232 226 L 138 226 C 128 226, 122 220, 122 210 Z",
          base: "#F7D560", shadowColor: "#DFAF32", shadowPath: "M 118 192 L 256 192 L 256 232 L 118 232 Z",
          extraInside: jellyBlob(224, 80, 8, 4.5, "#FFF9CE", 20, 0.9, p),
          strokeLight: "#A6761A", stroke: "#6E4810",
        })}
      </g>
    </g>
    <!-- Mint green swatch card fanning mid-right -->
    <g class="xx-page-fan-3" style="transform-box:view-box;transform-origin:114px 210px">
      <g transform="rotate(11 144 214)">
        ${paintedForm({
          prefix: p, strokeWidth: 4.8,
          d: "M 114 70 C 114 60, 122 54, 132 54 L 226 54 C 236 54, 242 60, 242 70 L 242 212 C 242 222, 234 228, 224 228 L 130 228 C 120 228, 114 222, 114 212 Z",
          base: "#8AD0BC", shadowColor: "#5AA694", shadowPath: "M 110 194 L 248 194 L 248 234 L 110 234 Z",
          extraInside: `
            <path d="M 140 94 L 216 94 M 140 112 L 200 112" stroke="#DDF7EE" stroke-width="4.5" stroke-linecap="round" />
          `,
          strokeLight: "#4B8E80", stroke: "#285850",
        })}
      </g>
    </g>

    <!-- Front Periwinkle Swatch-Book Creature Cover -->
    <g class="xx-breathe">
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 92 80 C 92 68, 100 62, 112 62 L 206 62 C 218 62, 224 68, 224 80 L 224 214 C 224 224, 216 230, 204 230 L 112 230 C 100 230, 92 224, 92 214 Z",
        base: "#7C8EC8",
        lightColor: "#9EB0E6",
        lightPath: "M 88 58 L 228 58 L 228 134 Q 158 144 88 132 Z",
        shadowColor: "#54649E",
        shadowPath: "M 88 188 Q 158 202 228 186 L 228 236 L 88 236 Z",
        extraInside: `
          <!-- Cream label window on front cover -->
          <rect x="114" y="156" width="88" height="44" rx="10" fill="#FFFDF6" stroke="#4D5C8E" stroke-width="3.6" />
          <path d="M 130 172 L 186 172 M 130 186 L 170 186" stroke="#C8CEE2" stroke-width="4.2" stroke-linecap="round" />
          ${jellyBlob(124, 80, 10, 4.8, "#F2C6F8", -14, 0.85, p)}
        `,
        strokeLight: "#5A6CA8", stroke: "#2D365E",
      })}

      <!-- Brass Corner Binding Rivet -->
      <circle cx="114" cy="210" r="8.5" fill="#F2C046" stroke="#784A14" stroke-width="3.8" filter="url(#${p}-crayon-fine)" />

      <!-- Quick-scanning curious eyes looking up-right at the fanning tabs! -->
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-scan-lr">
          <ellipse cx="150" cy="114" rx="5.4" ry="7.4" fill="#2A3256" />
          <ellipse cx="192" cy="114" rx="5.4" ry="7.4" fill="#2A3256" />
        </g>
        <ellipse cx="128" cy="128" rx="6.5" ry="3.6" fill="#F4A8BC" opacity="0.72" />
        <ellipse cx="196" cy="128" rx="6.5" ry="3.6" fill="#F4A8BC" opacity="0.72" />
        <path d="M 156 128 Q 163 134 170 128" fill="none" stroke="#2A3256" stroke-width="3.4" stroke-linecap="round" />
      </g>
    </g>

    <!-- Animated dotted flipping motion arc -->
    <path class="xx-dash-flow" d="M 224 44 Q 268 48 286 84" fill="none" stroke="#E59E3A" stroke-width="4" stroke-dasharray="6 6" stroke-linecap="round" opacity="0.92" />
  </svg>`;
}

/* ============================================================================
   9. look up to (敬佩 / 仰望) — Tiny Brass-Thimble Sprout gazing up at Tall Glowing Lighthouse Mentor
   Silhouette: Dramatic height contrast — architectural striped lighthouse tower × tiny thimble cup
   Base: Wide stone lighthouse plinth + miniature brass thimble (ZERO feet!)
   ============================================================================ */
function buildLookUpTo(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF7FE", "#ECE4F2", 228)}
    ${groundShadow(100, 236, 30, 7, "#C8BACF")}
    ${groundShadow(246, 236, 58, 10, "#C8BACF")}

    <!-- Warm Golden Lantern Halo + Sweeping Beacon Beam + Expanding Pulse Rings -->
    <g class="xx-beacon-beam" style="transform-box:view-box;transform-origin:246px 72px">
      <path d="M 246 72 L 58 26 L 86 118 Z" fill="#FCE994" opacity="0.46" filter="url(#${p}-gouache)" />
    </g>
    <circle cx="246" cy="72" r="46" fill="#FCEAA4" opacity="0.56" filter="url(#${p}-gouache)" />
    <circle class="xx-beacon-pulse" cx="246" cy="72" r="44" fill="none" stroke="#F8CE48" stroke-width="4.2" opacity="0.75" />
    <circle class="xx-beacon-pulse-b" cx="246" cy="72" r="44" fill="none" stroke="#F5B432" stroke-width="3.2" opacity="0.6" />

    <!-- TALL COASTAL LIGHTHOUSE MENTOR -->
    <g class="xx-breathe">
      <!-- Lantern Dome Cap -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 222 56 C 224 34, 268 34, 270 56 Z",
        base: "#D84D52", shadowColor: "#A02C34", shadowPath: "M 218 48 L 274 48 L 274 60 L 218 60 Z",
        stroke: "#6B1D24",
      })}
      <!-- Glowing Glass Lantern Room -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 226 56 L 266 56 L 266 86 L 226 86 Z",
        base: "#FFF4B2",
        extraInside: `
          <line x1="246" y1="56" x2="246" y2="86" stroke="#C88E28" stroke-width="3.2" />
          ${jellyBlob(238, 68, 6, 4, "#FFFFFF", 0, 0.92, p)}
        `,
        stroke: "#8C5814",
      })}
      <!-- Gallery Balcony Rim -->
      <rect x="214" y="84" width="64" height="11" rx="5" fill="#59638A" stroke="#282E4A" stroke-width="4.2" filter="url(#${p}-crayon-fine)" />

      <!-- Tall Striped Tapered Lighthouse Tower Body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 220 94 L 272 94 L 288 228 C 266 234, 226 234, 204 228 Z",
        base: "#FAF2E2",
        shadowColor: "#DED0BC",
        shadowPath: "M 256 90 L 294 90 L 294 236 L 254 236 Z",
        extraInside: `
          <!-- Coastal crimson stripes -->
          <path d="M 210 132 L 282 132 L 286 164 L 206 164 Z" fill="#D84D52" />
          <path d="M 202 194 L 290 194 L 294 234 L 198 234 Z" fill="#D84D52" />
          <!-- Calm noble eyes on the upper cream band -->
          <path d="M 228 112 Q 235 106 242 112" fill="none" stroke="#4A2828" stroke-width="3.8" stroke-linecap="round" />
          <path d="M 250 112 Q 257 106 264 112" fill="none" stroke="#4A2828" stroke-width="3.8" stroke-linecap="round" />
          <path d="M 242 121 Q 246 125 250 121" fill="none" stroke="#4A2828" stroke-width="3.2" stroke-linecap="round" />
        `,
        strokeLight: "#8E4046", stroke: "#582026",
      })}
    </g>

    <!-- TINY STAR-EYED SPROUT IN A BRASS THIMBLE CUP bobbing & gazing way up! -->
    <g class="xx-bob">
      <g class="xx-head-up" style="transform-box:view-box;transform-origin:100px 212px">
      <!-- Miniature Brass Thimble Pot -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.4, fine: true,
        d: "M 78 202 L 122 202 L 116 232 C 106 236, 94 236, 84 232 Z",
        base: "#EBB344", shadowColor: "#C58320", shadowPath: "M 102 198 L 126 198 L 126 238 L 100 238 Z",
        extraInside: jellyBlob(90, 214, 5, 3, "#FFF2B2", -12, 0.88, p),
        stroke: "#7A4812",
      })}
      <!-- Cute plump cream-green sprout creature popping out -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 78 202 C 74 182, 86 168, 100 168 C 114 168, 126 182, 122 202 C 112 206, 88 206, 78 202 Z",
        base: "#A8D88A", shadowColor: "#78B262", shadowPath: "M 74 192 L 126 192 L 126 208 L 74 208 Z",
        stroke: "#366828",
      })}
      <!-- Tiny twin leaf sprout on head -->
      <path d="M 100 168 Q 96 154 86 152 C 92 146, 100 154, 100 168 Z M 100 168 Q 104 154 114 152 C 108 146, 100 154, 100 168 Z" fill="#6BB052" stroke="#2D5A22" stroke-width="3" filter="url(#${p}-crayon-fine)" />

      <!-- Gleaming Golden Star-Eyes looking way up at the lighthouse! -->
      <g filter="url(#${p}-crayon-fine)">
        <path class="xx-sparkle" d="M 94 180 L 96 184.5 L 101 185.2 L 97.5 188.5 L 98.2 193 L 94 190.5 L 89.8 193 L 90.5 188.5 L 87 185.2 L 92 184.5 Z" fill="#F8CA38" stroke="#8C5210" stroke-width="1.8" />
        <path class="xx-sparkle-b" d="M 110 180 L 112 184.5 L 117 185.2 L 113.5 188.5 L 114.2 193 L 110 190.5 L 105.8 193 L 106.5 188.5 L 103 185.2 L 108 184.5 Z" fill="#F8CA38" stroke="#8C5210" stroke-width="1.8" />
      </g>
      </g>
    </g>

    <!-- Upward admiration arc + floating star streaming toward the beacon -->
    <path class="xx-dash-flow-rev" d="M 128 168 Q 162 128 198 96" fill="none" stroke="#E5A238" stroke-width="3.8" stroke-dasharray="6 6" stroke-linecap="round" opacity="0.9" />
    <path class="xx-sparkle" d="M 152 104 L 154.5 110 L 160.5 112.5 L 154.5 115 L 152 121 L 149.5 115 L 143.5 112.5 L 149.5 110 Z" fill="#F7C948" stroke="#9A6216" stroke-width="2" filter="url(#${p}-crayon-fine)" />
  </svg>`;
}

/* ============================================================================
   10. look over (检查) — Antique Brass Monocle-Loupe Creature inspecting a crisp Green-Tick Card
   Silhouette: Round sculptural brass pocket-watch/loupe body + curved scroll stand
   Base: Curved brass scroll-foot stand (ZERO feet, ZERO clunky brown clipboard!)
   ============================================================================ */
function buildLookOver(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F5F9F5", "#E2ECE3", 228)}
    ${groundShadow(124, 236, 48, 9, "#B2C4B4")}
    ${groundShadow(258, 236, 46, 8, "#B2C4B4")}

    <!-- Crisp Floating Cream Checklist Card with 3 Gleaming Emerald Checkmarks -->
    <g transform="rotate(3 258 142)">
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 208 66 C 208 58, 214 54, 224 54 L 296 54 C 306 54, 312 58, 312 66 L 310 208 C 310 216, 304 222, 294 222 L 222 222 C 212 222, 208 216, 208 208 Z",
        base: "#FFFDF7",
        shadowColor: "#E4E8DF",
        shadowPath: "M 204 192 L 316 192 L 316 226 L 204 226 Z",
        extraInside: `
          <!-- Soft mint top header strip -->
          <path d="M 204 50 L 316 50 L 316 80 L 204 80 Z" fill="#88C8B4" />
          <g filter="url(#${p}-crayon-fine)">
            <path class="xx-check-pop-1" d="M 224 106 L 231 114 L 244 98" fill="none" stroke="#3F9A4E" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
            <line x1="254" y1="108" x2="294" y2="108" stroke="#C8D2C6" stroke-width="4.6" stroke-linecap="round" />

            <path class="xx-check-pop-2" d="M 224 144 L 231 152 L 244 136" fill="none" stroke="#3F9A4E" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
            <line x1="254" y1="146" x2="294" y2="146" stroke="#C8D2C6" stroke-width="4.6" stroke-linecap="round" />

            <path class="xx-check-pop-3" d="M 224 182 L 231 190 L 244 174" fill="none" stroke="#3F9A4E" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round" />
            <line x1="254" y1="184" x2="294" y2="184" stroke="#C8D2C6" stroke-width="4.6" stroke-linecap="round" />
          </g>
        `,
        strokeLight: "#5D9686", stroke: "#315E52",
      })}
    </g>

    <!-- Protagonist: Antique Brass Monocle-Loupe sweeping down to inspect each checklist item! -->
    <g class="xx-magnifier-sweep">
      <!-- Sculptural curved brass scroll stand (zero feet!) -->
      <g filter="url(#${p}-crayon)">
        <path d="M 124 188 L 124 222 M 86 226 Q 124 216 162 226" fill="none" stroke="#6E4414" stroke-width="12" stroke-linecap="round" />
        <path d="M 124 188 L 124 222 M 86 226 Q 124 216 162 226" fill="none" stroke="#E5B042" stroke-width="5" stroke-linecap="round" />
      </g>

      <!-- Top pocket-watch crown ring -->
      <g filter="url(#${p}-crayon-fine)">
        <circle cx="124" cy="64" r="13" fill="none" stroke="#7A4C14" stroke-width="6.5" />
        <circle cx="124" cy="64" r="13" fill="none" stroke="#F0C24A" stroke-width="2.8" />
        <rect x="115" y="74" width="18" height="12" rx="4" fill="#E3A93C" stroke="#7A4C14" stroke-width="3.8" />
      </g>

      <!-- Round Brass Loupe Body + Mint Glass Face -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.6,
        d: "M 64 138 C 64 102, 90 80, 124 80 C 158 80, 184 102, 184 138 C 184 174, 158 196, 124 196 C 90 196, 64 174, 64 138 Z",
        base: "#E6AE40",
        lightColor: "#F6CE64",
        lightPath: "M 58 76 L 190 76 L 190 132 L 58 132 Z",
        shadowColor: "#BF8220",
        shadowPath: "M 58 162 L 190 162 L 190 202 L 58 202 Z",
        extraInside: `
          <!-- Glossy mint-glass loupe interior -->
          <circle cx="124" cy="138" r="44" fill="#DDF3EE" stroke="#528A7E" stroke-width="4.6" />
          ${jellyBlob(106, 114, 12, 6, "#FFFFFF", -30, 0.92, p)}
          ${jellyBlob(144, 162, 7.5, 4, "#F2C2F6", -20, 0.82, p)}
        `,
        strokeLight: "#9E6418", stroke: "#663B0E",
      })}

      <!-- Attentive focused eyes scanning up-down inside the glass! -->
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-scan-ud">
          <ellipse cx="116" cy="136" rx="5.2" ry="7.6" fill="#2A4A44" />
          <ellipse cx="144" cy="136" rx="5.2" ry="7.6" fill="#2A4A44" />
        </g>
        <ellipse cx="104" cy="148" rx="6" ry="3.4" fill="#F29E92" opacity="0.68" />
        <path d="M 126 150 Q 132 155 138 150" fill="none" stroke="#2A4A44" stroke-width="3.4" stroke-linecap="round" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   11. look forward to (期待) — Vintage Green Mailbox Bear (Liz's favorite OC!)
   Silhouette: Squat 3/4 cylindrical postbox bear + popped-up red flag + star-sealed letter
   Base: Thick green postbox pedestal legs (architectural base, NOT bird feet!)
   ============================================================================ */
function buildLookForwardTo(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F6FAF5", "#E4ECE3", 228)}
    ${groundShadow(180, 238, 66, 11, "#B4C2B2")}

    <!-- Sparkles of joyful anticipation around the popped-up flag & star letter -->
    <g filter="url(#${p}-crayon-fine)">
      <path class="xx-sparkle" d="M 74 68 L 77 75 L 84 78 L 77 81 L 74 88 L 71 81 L 64 78 L 71 75 Z" fill="#F6C844" stroke="#9B6318" stroke-width="2" />
      <path class="xx-sparkle-b" d="M 284 82 L 286.5 88 L 292.5 90.5 L 286.5 93 L 284 99 L 281.5 93 L 275.5 90.5 L 281.5 88 Z" fill="#F48EB2" stroke="#9A325C" stroke-width="2" />
      <circle class="xx-pulse" cx="272" cy="134" r="4.5" fill="#98D6F4" />
    </g>

    <!-- Protagonist: Vintage Green Mailbox Bear bouncing eagerly! -->
    <g class="xx-bob">
      <!-- Popped-up Red Mailbox Flag waving joyfully on its exact hinge! -->
      <g class="xx-flag" style="transform-box:view-box;transform-origin:118px 144px" filter="url(#${p}-crayon)">
        <path d="M 118 144 L 90 138 L 90 104" fill="none" stroke="#7A2434" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round" />
        <path d="M 118 144 L 90 138 L 90 104" fill="none" stroke="#E35664" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />
        <rect x="88" y="98" width="24" height="17" rx="3" fill="#E35664" stroke="#7A2434" stroke-width="4.4" transform="rotate(-6 100 106)" />
      </g>

      <!-- Thick architectural postbox pedestal legs -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 138 206 L 136 232 C 136 239, 162 239, 162 232 L 164 206 Z",
        base: "#4A8258", shadowColor: "#335E3E", shadowPath: "M 132 222 L 168 222 L 168 244 L 132 244 Z",
        stroke: "#23422C",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 192 206 L 194 232 C 194 239, 220 239, 220 232 L 218 206 Z",
        base: "#4A8258", shadowColor: "#335E3E", shadowPath: "M 188 222 L 224 222 L 224 244 L 188 244 Z",
        stroke: "#23422C",
      })}

      <!-- Round bear ears on dome -->
      <g filter="url(#${p}-crayon)">
        <circle cx="136" cy="64" r="20" fill="#63A371" stroke="#284B32" stroke-width="5.4" />
        <circle cx="138" cy="64" r="9.5" fill="#B2DEA8" />
        <circle cx="226" cy="66" r="19" fill="#528E60" stroke="#284B32" stroke-width="5.4" />
        <circle cx="226" cy="66" r="9" fill="#9BC896" />
      </g>

      <!-- Squat 3/4 Cylindrical Postbox Body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.6,
        d: "M 120 110 C 120 66, 146 48, 180 48 C 214 48, 238 66, 238 110 L 244 194 C 244 216, 218 224, 180 224 C 140 224, 114 216, 114 194 Z",
        base: "#599867",
        lightColor: "#80BF88",
        lightPath: "M 112 44 L 208 44 L 200 228 L 110 228 Z",
        sssColor: "#468054",
        sssPath: "M 110 166 Q 180 182 248 164 L 250 190 Q 180 206 108 188 Z",
        shadowColor: "#335E3E",
        shadowPath: "M 204 44 L 252 44 L 252 232 L 194 232 Z",
        extraInside: `
          <path d="M 114 104 Q 184 118 244 104 L 244 117 Q 184 131 114 117 Z" fill="#F4E6BA" />
          <rect x="158" y="168" width="52" height="30" rx="8" fill="#EBE0BE" stroke="#8C6E3B" stroke-width="3.6" />
          <text x="184" y="188" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="11.5" fill="#8C5622" filter="url(#${p}-crayon-fine)">BIG DAY</text>
          ${jellyBlob(148, 68, 13, 6.2, "#C8F5F0", -20, 0.88, p)}
        `,
        strokeLight: "#448054", stroke: "#203E28",
      })}

      <!-- Stubby eager arms -->
      <g filter="url(#${p}-crayon)">
        <path d="M 116 148 C 98 156, 98 178, 112 184 C 121 187, 126 176, 126 168" fill="#63A371" stroke="#26472F" stroke-width="5.2" stroke-linecap="round" />
        <path d="M 240 148 C 258 154, 260 176, 246 182 C 238 185, 232 176, 232 168" fill="#467C53" stroke="#22402A" stroke-width="5.2" stroke-linecap="round" />
      </g>

      <!-- Eager sparkling face + Star-sealed Envelope popping excitedly out of mouth -->
      <g filter="url(#${p}-crayon-fine)">
        <g class="xx-eye-blink">
          <ellipse cx="162" cy="90" rx="5.2" ry="7.4" fill="#23422C" />
          <ellipse cx="208" cy="90" rx="5.2" ry="7.4" fill="#23422C" />
        </g>
        <ellipse cx="147" cy="100" rx="7" ry="4" fill="#F09E8C" opacity="0.72" />
        <ellipse cx="222" cy="100" rx="6.5" ry="3.8" fill="#F09E8C" opacity="0.72" />
        <rect x="152" y="126" width="66" height="14" rx="6" fill="#203A28" stroke="#16291C" stroke-width="3" />
        <g class="xx-letter-peek">
        <g transform="rotate(-8 186 138)">
          <rect x="162" y="130" width="48" height="29" rx="4" fill="#FFF9EC" stroke="#8C4838" stroke-width="4.2" />
          <path d="M 164 132 L 186 148 L 208 132" fill="none" stroke="#8C4838" stroke-width="3.6" stroke-linejoin="round" />
          <!-- Golden star wax seal -->
          <path d="M 186 139 L 188 144 L 193.5 144.8 L 189.5 148.5 L 190.5 154 L 186 151.2 L 181.5 154 L 182.5 148.5 L 178.5 144.8 L 184 144 Z" fill="#F5C238" stroke="#8C5412" stroke-width="1.8" />
        </g>
        </g>
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   12. have a look (看一看) — Retro Instant-Camera Creature popping out a sunny Polaroid!
   Silhouette: Chunky 3/4 boxy cream-and-teal instant camera with big glossy lens eye + little ears
   Base: Flat rubber camera base (ZERO feet!)
   ============================================================================ */
function buildHaveALook(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF7F0", "#EFE5D5", 228)}
    ${groundShadow(180, 238, 86, 10, "#CBBBA6")}

    <!-- Fresh Polaroid Photo popping out the bottom slot! -->
    <g transform="translate(0 -12)">
    <g class="xx-photo">
      ${paintedForm({
        prefix: p, strokeWidth: 4.4, fine: true,
        d: "M 134 182 L 226 182 L 226 244 C 226 248, 222 250, 218 250 L 142 250 C 138 250, 134 248, 134 244 Z",
        base: "#FFFDF8",
        extraInside: `
          <!-- Tiny sunny landscape photo inside Polaroid -->
          <rect x="144" y="190" width="72" height="40" rx="3" fill="#D4ECF8" stroke="#96A8B8" stroke-width="2.4" />
          <path d="M 142 222 Q 168 206 194 220 T 220 218 L 220 232 L 142 232 Z" fill="#82C278" />
          <circle cx="198" cy="204" r="7.5" fill="#F8CA44" />
        `,
        strokeLight: "#8E8478", stroke: "#5C5248",
      })}
    </g>

    <!-- Protagonist: Retro Instant-Camera Creature -->
    <g class="xx-breathe">
      <!-- Cute little camera ears / flash & coral shutter button on top -->
      <g filter="url(#${p}-crayon)">
        <path d="M 102 82 C 96 62, 114 54, 126 68 L 130 82 Z" fill="#6BB6A6" stroke="#2D5E56" stroke-width="4.8" stroke-linejoin="round" />
        <path d="M 230 82 L 234 68 C 246 54, 264 62, 258 82 Z" fill="#6BB6A6" stroke="#2D5E56" stroke-width="4.8" stroke-linejoin="round" />
        <!-- Coral shutter button depressing right before flash! -->
        <rect class="xx-shutter-press" x="146" y="66" width="28" height="16" rx="6" fill="#E26268" stroke="#7A262E" stroke-width="4.4" />
      </g>

      <!-- Chunky 3/4 Boxy Retro Camera Body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.6,
        d: "M 82 100 C 82 84, 94 78, 112 78 L 248 78 C 266 78, 278 84, 278 100 L 282 178 C 282 192, 270 198, 252 198 L 108 198 C 90 198, 78 192, 78 178 Z",
        base: "#FAF2DF",
        lightColor: "#FFFDF6",
        lightPath: "M 74 74 L 286 74 L 286 132 L 74 132 Z",
        shadowColor: "#E0D2B8",
        shadowPath: "M 74 166 L 286 166 L 286 204 L 74 204 Z",
        extraInside: `
          <!-- Signature retro teal & butter stripes -->
          <path d="M 74 136 L 286 136 L 286 150 L 74 150 Z" fill="#6BB6A6" />
          <path d="M 74 150 L 286 150 L 286 160 L 74 160 Z" fill="#F2BE42" />
          <!-- Photo eject slot -->
          <rect x="128" y="180" width="104" height="10" rx="4" fill="#3B3430" />
          <!-- Viewfinder sparkle window -->
          <rect x="228" y="96" width="28" height="22" rx="6" fill="#465872" stroke="#283448" stroke-width="3.6" />
          ${jellyBlob(238, 104, 5, 3, "#D9F4FF", -20, 0.9, p)}
        `,
        strokeLight: "#8E7254", stroke: "#58422C",
      })}

      <!-- Big Glossy Camera Lens = Expressive Curious Eye! -->
      <g filter="url(#${p}-crayon)">
        <circle cx="176" cy="138" r="40" fill="#52627C" stroke="#263044" stroke-width="5.4" />
        <circle cx="176" cy="138" r="28" fill="#6BC2C4" stroke="#2A5862" stroke-width="4.4" />
        <circle cx="176" cy="138" r="14" fill="#253A4E" />
      </g>
      <!-- Camera flash starburst synced with shutter press -->
      <circle class="xx-shutter-flash" cx="176" cy="138" r="36" fill="#FFFBE0" pointer-events="none" />
      <g filter="url(#${p}-crayon-fine)">
        ${jellyBlob(188, 124, 9, 5.5, "#FFFFFF", -30, 0.94, p)}
        ${jellyBlob(164, 152, 5.5, 3.2, "#F6B8F2", -20, 0.86, p)}
        <!-- Cute rosy camera cheeks -->
        <ellipse cx="112" cy="120" rx="8" ry="4.5" fill="#F4A298" opacity="0.72" />
        <ellipse cx="244" cy="130" rx="8" ry="4.5" fill="#F4A298" opacity="0.72" />
      </g>
    </g>

    </g>
    <!-- Shutter twinkle sparkle -->
    <path class="xx-sparkle" d="M 294 54 L 296.5 71 L 303.5 73.5 L 296.5 76 L 294 83 L 291.5 76 L 284.5 73.5 L 291.5 71 Z" fill="#F7C948" stroke="#9A6216" stroke-width="2" filter="url(#${p}-crayon-fine)" />
  </svg>`;
}

export const XIAXUE_LOOK_ART_BUILDERS: Record<string, (p: string) => string> = {
  "look-at": buildLookAt,
  "look-for": buildLookFor,
  "look-up-dict": buildLookUpDict,
  "look-up-sky": buildLookUpSky,
  "look-after": buildLookAfter,
  "look-like": buildLookLike,
  "look-out": buildLookOut,
  "look-through": buildLookThrough,
  "look-up-to": buildLookUpTo,
  "look-over": buildLookOver,
  "look-forward-to": buildLookForwardTo,
  "have-a-look": buildHaveALook,
};

export const XIAXUE_LOOK_CARDS: XiaxueLookCard[] = LOOK_PHRASE_PACK.cards.map((card) => ({
  id: card.id,
  word: card.word,
  ipa: card.ipa,
  zh: card.zh,
  tip: card.tip,
  scene: card.scene,
  buildSvg:
    XIAXUE_LOOK_ART_BUILDERS[card.art?.kind === "xiaxue-svg" ? card.art.artId : card.id] ??
    (() => ""),
}));
