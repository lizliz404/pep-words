import {
  groundShadow,
  jellyBlob,
  paintedForm,
  sceneStage,
} from "@/lib/xiaxue-engine";

export interface XiaxueLookCard {
  id: string;
  word: string;
  ipa: string;
  zh: string;
  tip: string;
  scene: string;
  buildSvg: (p: string) => string;
}

const SVG_OPEN =
  '<svg viewBox="0 0 360 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';

/* ============================================================================
   1. look at (看向) — Cream Duckling pointing & staring at a glowing Blueberry Bird
   ============================================================================ */
function buildLookAt(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F7FAF5", "#E4EFE0", 224)}
    ${groundShadow(116, 232, 46, 9, "#B6C9B0")}

    <!-- Leafy curved twig entering from right -->
    <g filter="url(#${p}-crayon)">
      <path d="M 366 122 C 324 128, 286 122, 234 134" fill="none" stroke="#6E4422" stroke-width="11" stroke-linecap="round" />
      <path d="M 366 122 C 324 128, 286 122, 234 134" fill="none" stroke="#B67B44" stroke-width="4.5" stroke-linecap="round" />
      <!-- Plump gouache leaves -->
      <path d="M 318 122 C 316 100, 342 94, 348 112 C 350 120, 332 126, 318 122 Z" fill="#5D9E4A" stroke="#2D5A24" stroke-width="4.4" stroke-linejoin="round" />
      <path d="M 294 126 C 296 146, 322 152, 326 136 C 328 128, 308 122, 294 126 Z" fill="#4D8A3E" stroke="#264D1E" stroke-width="4.4" stroke-linejoin="round" />
    </g>

    <!-- Glowing Blueberry Bird perched on twig -->
    <g class="xx-bob">
      <!-- Tiny orange bird feet gripping branch -->
      <path d="M 256 124 L 254 134 M 268 122 L 268 132" stroke="#9A5318" stroke-width="4" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
      ${paintedForm({
        prefix: p,
        strokeWidth: 4.8,
        d: "M 238 102 C 236 80, 254 68, 272 72 C 290 76, 296 94, 292 110 C 302 104, 314 108, 312 118 C 308 124, 292 124, 282 124 C 258 128, 240 120, 238 102 Z",
        base: "#538CE0",
        lightColor: "#7AB4F8",
        lightPath: "M 234 66 L 316 66 L 316 98 Q 272 108 234 96 Z",
        shadowColor: "#3864B0",
        shadowPath: "M 234 108 Q 272 118 316 106 L 316 134 L 234 134 Z",
        extraInside: `
          <path d="M 244 104 C 246 118, 260 124, 274 122 C 282 120, 284 110, 276 104 Z" fill="#E8F2FC" />
          ${jellyBlob(268, 82, 8.5, 4.5, "#D9F6FF", -14, 0.92, p)}
        `,
        strokeLight: "#3C6CB8",
        stroke: "#233C72",
      })}
      <!-- Bird face looking back at duck -->
      <g filter="url(#${p}-crayon-fine)">
        <circle cx="254" cy="92" r="4.2" fill="#1F3462" />
        <path d="M 238 94 L 228 98 L 239 103 Z" fill="#F4B636" stroke="#8C5414" stroke-width="3.2" stroke-linejoin="round" />
      </g>
      <!-- Little sparkle aura around bird -->
      <path class="xx-pulse" d="M 284 50 L 286.5 57 L 293.5 59.5 L 286.5 62 L 284 69 L 281.5 62 L 274.5 59.5 L 281.5 57 Z" fill="#F7C948" stroke="#9A6216" stroke-width="2" filter="url(#${p}-crayon-fine)" />
    </g>

    <!-- Dotted golden sightline locking eyes onto the bird -->
    <path d="M 152 130 Q 192 112 222 102" fill="none" stroke="#E69B3A" stroke-width="3.6" stroke-dasharray="6 7" stroke-linecap="round" opacity="0.82" />

    <!-- Protagonist: Plump Sky-Hood Cream Duckling pointing straight at the bird -->
    <g class="xx-breathe">
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 88 214 C 78 222, 78 232, 92 234 C 102 235, 110 230, 110 220 L 106 212 Z",
        base: "#EE9C34", stroke: "#7C4312",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 128 214 C 124 224, 130 234, 144 234 C 156 234, 158 224, 148 218 L 140 212 Z",
        base: "#EE9C34", stroke: "#7C4312",
      })}

      <!-- Cozy sky-blue overalls body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 74 166 C 68 202, 88 222, 122 222 C 156 222, 168 198, 162 164 C 156 136, 140 124, 116 124 C 92 124, 78 140, 74 166 Z",
        base: "#5E90C8",
        lightColor: "#84B2E4",
        lightPath: "M 66 120 L 170 120 L 168 168 Q 118 178 68 166 Z",
        shadowColor: "#426CA0",
        shadowPath: "M 66 190 Q 118 206 170 188 L 172 228 L 64 228 Z",
        extraInside: `
          <path d="M 80 156 Q 118 168 160 154 L 162 170 Q 118 182 78 168 Z" fill="#F4C446" />
          ${jellyBlob(100, 184, 10, 5, "#D2E8FF", -14, 0.85, p)}
        `,
        strokeLight: "#4B7AB2", stroke: "#28466E",
      })}

      <!-- Outstretched pointing flipper aiming right at the bird -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8, fine: true,
        d: "M 148 162 C 166 146, 186 134, 194 140 C 200 146, 188 162, 166 174 L 148 174 Z",
        base: "#FAF4E1", shadowColor: "#DDD0B6", shadowPath: "M 146 156 L 200 156 L 200 180 L 146 180 Z",
        stroke: "#88541E",
      })}

      <!-- Plump cream duck head gazing intently at bird -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 76 142 C 70 124, 80 100, 102 94 C 122 88, 146 96, 152 118 C 158 136, 148 154, 126 158 C 102 162, 82 156, 76 142 Z",
        base: "#FAF4E1",
        lightColor: "#FFFDF7",
        lightPath: "M 68 86 L 160 86 L 158 128 Q 114 138 70 126 Z",
        shadowColor: "#DED2B8",
        shadowPath: "M 68 138 Q 116 152 160 136 L 162 166 L 66 166 Z",
        extraInside: jellyBlob(106, 104, 10, 4.8, "#FFFFFF", -12, 0.92, p),
        strokeLight: "#A66E2E", stroke: "#7A4A1B",
      })}

      <!-- Focused eyes + happy beak directed right -->
      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="120" cy="122" rx="4.5" ry="7.4" fill="#D58A20" />
        <ellipse cx="140" cy="121" rx="4.5" ry="7.4" fill="#D58A20" />
        <ellipse cx="109" cy="133" rx="6" ry="3.4" fill="#F5AC96" opacity="0.7" />
        <path d="M 142 128 C 153 124, 164 128, 163 135 C 161 141, 148 142, 140 138 Z" fill="#F1B836" stroke="#965D18" stroke-width="3.8" stroke-linejoin="round" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   2. look for (寻找) — Persimmon-Beret Detective Duck searching under stool for golden key
   ============================================================================ */
function buildLookFor(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF5EC", "#EFE4D2", 224)}
    ${groundShadow(112, 232, 50, 9, "#CDBDA6")}
    ${groundShadow(272, 234, 48, 8, "#CDBDA6")}

    <!-- Cozy wooden low stool on the right + potted sprout -->
    ${paintedForm({
      prefix: p, strokeWidth: 4.8,
      d: "M 222 152 L 330 152 C 334 152, 334 166, 330 166 L 222 166 C 218 166, 218 152, 222 152 Z",
      base: "#C88A52", shadowColor: "#9E6334", shadowPath: "M 216 160 L 336 160 L 336 172 L 216 172 Z",
      stroke: "#663B1D",
    })}
    <g filter="url(#${p}-crayon)">
      <path d="M 238 166 L 234 228" stroke="#663B1D" stroke-width="11" stroke-linecap="round" />
      <path d="M 238 166 L 234 228" stroke="#B67742" stroke-width="4.5" stroke-linecap="round" />
      <path d="M 314 166 L 318 228" stroke="#663B1D" stroke-width="11" stroke-linecap="round" />
      <path d="M 314 166 L 318 228" stroke="#B67742" stroke-width="4.5" stroke-linecap="round" />
    </g>
    <g filter="url(#${p}-crayon-fine)">
      <path d="M 270 152 L 273 132 L 291 132 L 294 152 Z" fill="#D97E54" stroke="#7A3C22" stroke-width="3.6" stroke-linejoin="round" />
      <path d="M 282 132 Q 280 116 268 114 C 276 108, 284 114, 282 132 Z" fill="#5A9A48" stroke="#2D5A24" stroke-width="3" />
      <path d="M 282 132 Q 286 114 298 112 C 292 106, 282 112, 282 132 Z" fill="#6EB058" stroke="#2D5A24" stroke-width="3" />
    </g>

    <!-- Gleaming Golden Key tucked under the stool -->
    <g class="xx-pulse">
      <g filter="url(#${p}-crayon-fine)">
        <circle cx="260" cy="216" r="11.5" fill="#F6C844" stroke="#8C5814" stroke-width="4.2" />
        <circle cx="260" cy="216" r="4.4" fill="#EFE4D2" stroke="#8C5814" stroke-width="3" />
        <path d="M 272 216 L 304 216 M 291 216 L 291 225 M 300 216 L 300 223" stroke="#8C5814" stroke-width="7.8" stroke-linecap="round" />
        <path d="M 272 216 L 304 216 M 291 216 L 291 225 M 300 216 L 300 223" stroke="#F6C844" stroke-width="3.2" stroke-linecap="round" />
        <path d="M 282 182 L 285 190 L 293 193 L 285 196 L 282 204 L 279 196 L 271 193 L 279 190 Z" fill="#F6C438" stroke="#9B6216" stroke-width="2" />
      </g>
    </g>

    <!-- Floating curious "?" badge above detective cap -->
    <g class="xx-float" filter="url(#${p}-crayon-fine)">
      <circle cx="152" cy="64" r="15" fill="#FCE7B8" stroke="#A66A1E" stroke-width="3.6" />
      <text x="152" y="71" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="19" fill="#9A4E16">?</text>
    </g>

    <!-- Detective Duck with capelet collar -->
    <g class="xx-breathe">
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 76 216 C 66 222, 66 232, 80 234 C 90 235, 98 230, 98 220 L 94 214 Z",
        base: "#EB9B34", stroke: "#7A4214",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 118 216 C 114 226, 122 234, 136 234 C 148 234, 150 224, 140 218 L 132 214 Z",
        base: "#EB9B34", stroke: "#7A4214",
      })}

      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 64 176 C 58 206, 80 224, 118 222 C 154 220, 168 198, 162 164 C 156 132, 134 114, 108 118 C 82 122, 70 146, 64 176 Z",
        base: "#F5F1E6",
        lightColor: "#FFFDF9",
        lightPath: "M 58 112 L 168 112 L 166 168 Q 112 178 60 166 Z",
        shadowColor: "#CFC2B4",
        shadowPath: "M 54 200 Q 114 216 170 198 L 172 228 L 52 228 Z",
        extraInside: `
          <path d="M 64 164 Q 114 178 164 162 L 168 212 Q 116 226 62 210 Z" fill="#5D7496" />
          <path d="M 62 192 Q 114 206 166 190 L 168 222 L 60 222 Z" fill="#465978" filter="url(#${p}-gouache)" />
          <path d="M 66 162 Q 114 178 162 160 L 164 174 Q 114 192 64 176 Z" fill="#E3AA44" stroke="#80531A" stroke-width="3.6" />
          ${jellyBlob(96, 192, 9, 4.5, "#C7DCF4", -12, 0.82, p)}
        `,
        strokeLight: "#6E6E8A", stroke: "#323042",
      })}

      <!-- Persimmon-Red Cap -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 76 122 C 78 96, 106 86, 136 92 C 158 96, 170 112, 162 124 C 146 128, 94 128, 76 122 Z",
        base: "#D84D42",
        lightColor: "#EE6B5E",
        lightPath: "M 74 86 L 170 86 L 168 108 Q 120 114 74 106 Z",
        shadowColor: "#A6322C",
        shadowPath: "M 72 112 Q 120 120 170 110 L 170 132 L 72 132 Z",
        extraInside: jellyBlob(110, 100, 8.5, 4.5, "#F28AE8", -15, 0.88, p),
        strokeLight: "#962834", stroke: "#6B201C",
      })}
      <path d="M 148 118 C 164 116, 178 120, 176 128 C 172 132, 154 130, 144 126 Z" fill="#4C8A3C" stroke="#285220" stroke-width="4" filter="url(#${p}-crayon-fine)" />
      <path d="M 118 89 Q 120 79 126 78" fill="none" stroke="#366E28" stroke-width="4.5" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />

      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="126" cy="142" rx="4.4" ry="6.6" fill="#3B3548" />
        <ellipse cx="146" cy="143" rx="4.4" ry="6.6" fill="#3B3548" />
        <ellipse cx="115" cy="152" rx="5.5" ry="3.2" fill="#F2A494" opacity="0.65" />
        <path d="M 152 148 C 163 146, 172 151, 170 158 C 167 163, 155 163, 149 158 Z" fill="#F0B134" stroke="#8C5416" stroke-width="3.8" />
      </g>

      <!-- Mint Magnifying Glass -->
      <g class="xx-lens">
        <path d="M 160 178 L 192 194" stroke="#6E441A" stroke-width="11" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
        <path d="M 160 178 L 192 194" stroke="#DC9E48" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="214" cy="198" r="24" fill="#E2F6F8" fill-opacity="0.74" stroke="#3B8279" stroke-width="6.5" filter="url(#${p}-crayon)" />
        ${jellyBlob(206, 188, 8, 4.5, "#FFFFFF", -32, 0.94, p)}
        ${jellyBlob(222, 208, 5.5, 3, "#EBB8F6", -20, 0.82, p)}
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   3. look up (查阅) — Brass-Glasses Owl scanning an open A-Z Cream Dictionary
   ============================================================================ */
function buildLookUpDict(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF7F0", "#EDE4D3", 224)}
    ${groundShadow(180, 234, 108, 12, "#C8BAA4")}

    <!-- Plump Slate-Indigo Owl Scholar perched behind dictionary -->
    <g class="xx-breathe">
      <g filter="url(#${p}-crayon)">
        <path d="M 120 72 C 106 48, 124 40, 144 58 Z" fill="#636E96" stroke="#363B59" stroke-width="5" stroke-linejoin="round" />
        <path d="M 240 72 C 254 48, 236 40, 216 58 Z" fill="#59638A" stroke="#363B59" stroke-width="5" stroke-linejoin="round" />
      </g>

      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 102 154 C 98 110, 122 58, 180 58 C 238 58, 262 110, 258 154 C 256 186, 230 202, 180 202 C 130 202, 104 186, 102 154 Z",
        base: "#5E6992",
        lightColor: "#8490BC",
        lightPath: "M 96 52 L 264 52 L 262 126 Q 180 140 98 124 Z",
        shadowColor: "#3D4468",
        shadowPath: "M 96 164 Q 180 180 264 162 L 264 210 L 96 210 Z",
        extraInside: `
          <path d="M 134 134 C 132 174, 148 196, 180 196 C 212 196, 228 174, 226 134 C 206 124, 154 124, 134 134 Z" fill="#F2E6D0" />
          ${jellyBlob(180, 74, 13, 5, "#D2E2FF", 0, 0.72, p)}
        `,
        strokeLight: "#767EA8", stroke: "#282C45",
      })}

      <!-- Mustard feather wings resting on sides of book -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 98 134 C 76 148, 74 176, 92 184 C 104 188, 114 176, 114 162 Z",
        base: "#EBB33C", shadowColor: "#C58320", shadowPath: "M 70 164 L 120 164 L 120 192 L 70 192 Z",
        stroke: "#6E4110",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 262 134 C 284 148, 286 176, 268 184 C 256 188, 246 176, 246 162 Z",
        base: "#EBB33C", shadowColor: "#C58320", shadowPath: "M 240 164 L 290 164 L 290 192 L 240 192 Z",
        stroke: "#6E4110",
      })}

      <!-- Round Vintage Brass Reading Glasses -->
      <g filter="url(#${p}-crayon)">
        <line x1="168" y1="104" x2="192" y2="104" stroke="#7A4C14" stroke-width="5" />
        <circle cx="148" cy="104" r="22" fill="#E8F6FA" fill-opacity="0.72" stroke="#D9982E" stroke-width="5.2" />
        <circle cx="212" cy="104" r="22" fill="#E8F6FA" fill-opacity="0.72" stroke="#D9982E" stroke-width="5.2" />
      </g>
      <g filter="url(#${p}-crayon-fine)">
        <!-- Eyes looking down at dictionary -->
        <ellipse cx="148" cy="109" rx="5.5" ry="6.8" fill="#2A324D" />
        <ellipse cx="212" cy="109" rx="5.5" ry="6.8" fill="#2A324D" />
        ${jellyBlob(156, 95, 5.5, 3, "#FFFFFF", -25, 0.92, p)}
        ${jellyBlob(220, 95, 5.5, 3, "#FFFFFF", -25, 0.92, p)}
        <path d="M 173 116 L 187 116 L 180 128 Z" fill="#EE9136" stroke="#7A3C12" stroke-width="3.8" stroke-linejoin="round" />
      </g>
    </g>

    <!-- Thick Open Cream A-Z Dictionary in foreground -->
    <g filter="url(#${p}-crayon)">
      <!-- Terracotta hardcover base -->
      <path d="M 68 214 L 180 232 L 292 214 L 298 164 L 180 178 L 62 164 Z" fill="#C95248" stroke="#6E2422" stroke-width="5" stroke-linejoin="round" />
      <!-- Left cream page -->
      <path d="M 74 156 C 110 148, 152 154, 180 172 L 180 222 C 148 206, 108 202, 74 208 Z" fill="#FFFDF6" stroke="#8C6A4A" stroke-width="4.4" stroke-linejoin="round" />
      <!-- Right cream page -->
      <path d="M 286 156 C 250 148, 208 154, 180 172 L 180 222 C 212 206, 252 202, 286 208 Z" fill="#FBF4E4" stroke="#8C6A4A" stroke-width="4.4" stroke-linejoin="round" />
    </g>

    <!-- Dictionary "A–Z" label + glowing yellow highlighter scanning entry! -->
    <g filter="url(#${p}-crayon-fine)">
      <text x="124" y="182" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="18" fill="#B8443A">A–Z</text>
      <path d="M 98 194 L 154 198" stroke="#C8B69E" stroke-width="4" stroke-linecap="round" />
      <!-- Right page lines + glowing highlighter bar -->
      <path d="M 200 176 L 262 170" stroke="#C8B69E" stroke-width="4" stroke-linecap="round" />
      <rect class="xx-pulse" x="196" y="181" width="70" height="12" rx="5" fill="#F9DC5C" opacity="0.92" transform="rotate(-4 231 187)" />
      <path d="M 200 189 L 260 184" stroke="#8A5A1A" stroke-width="3.6" stroke-linecap="round" />
      <path d="M 200 202 L 248 198" stroke="#C8B69E" stroke-width="4" stroke-linecap="round" />
    </g>
  </svg>`;
}

/* ============================================================================
   4. look up (抬头看) — Mustard Bell-Cloak Duckling gazing way up at Strawberry Kite
   ============================================================================ */
function buildLookUpSky(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF6EC", "#EFE6D5", 224)}
    ${groundShadow(122, 232, 48, 9, "#CDBFA8")}

    <!-- Soft painted clouds -->
    <g filter="url(#${p}-crayon)" opacity="0.9">
      <path d="M 34 74 C 32 58, 50 52, 60 60 C 70 48, 94 52, 96 66 C 108 68, 108 84, 92 86 L 44 86 C 30 86, 28 76, 34 74 Z" fill="#FFFFFF" stroke="#D5DFEC" stroke-width="3.4" />
      <path d="M 262 158 C 260 148, 274 144, 282 150 C 290 142, 308 146, 308 156 C 316 158, 314 168, 304 170 L 268 170 C 258 170, 256 160, 262 158 Z" fill="#FFFFFF" stroke="#D5DFEC" stroke-width="3.2" />
    </g>

    <!-- Floating Strawberry Kite -->
    <g class="xx-float">
      <path d="M 156 168 C 198 154, 218 112, 260 80" fill="none" stroke="#B68B56" stroke-width="3.4" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
      <path d="M 288 102 C 308 122, 298 144, 318 160" fill="none" stroke="#8E2B42" stroke-width="3.8" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
      <ellipse cx="304" cy="126" rx="6.5" ry="3.8" fill="#4B8E38" stroke="#2B5920" stroke-width="2.6" transform="rotate(-35 304 126)" filter="url(#${p}-crayon-fine)" />
      <ellipse cx="312" cy="146" rx="6" ry="3.4" fill="#F2B836" stroke="#8F5B16" stroke-width="2.6" transform="rotate(20 312 146)" filter="url(#${p}-crayon-fine)" />

      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 274 34 C 294 46, 312 64, 300 90 C 292 106, 266 110, 252 96 C 236 78, 252 46, 274 34 Z",
        base: "#DC444B",
        lightColor: "#EE686E",
        lightPath: "M 238 28 L 312 28 L 310 68 Q 274 78 240 66 Z",
        shadowColor: "#B2303C",
        shadowPath: "M 238 80 Q 276 90 310 76 L 312 114 L 236 114 Z",
        extraInside: `
          <circle cx="262" cy="60" r="3.5" fill="#F3E5CE" />
          <circle cx="286" cy="56" r="3.2" fill="#F3E5CE" />
          <circle cx="276" cy="82" r="3.7" fill="#F3E5CE" />
          <circle cx="258" cy="86" r="3" fill="#F3E5CE" />
          ${jellyBlob(271, 47, 7.8, 4.6, "#F77CB5", -12, 0.92, p)}
        `,
        strokeLight: "#982848", stroke: "#691E2A",
      })}
      <path d="M 264 38 C 260 27, 270 25, 274 32 C 278 23, 289 26, 284 37 C 278 40, 270 40, 264 38 Z" fill="#4C8E38" stroke="#28521E" stroke-width="3.6" stroke-linejoin="round" filter="url(#${p}-crayon-fine)" />
    </g>

    <!-- Upward dotted sightline -->
    <path d="M 158 94 Q 198 72 236 62" fill="none" stroke="#E29D48" stroke-width="3.4" stroke-dasharray="5 7" stroke-linecap="round" opacity="0.72" />

    <!-- Mustard-Cloak Duckling craning way up -->
    <g class="xx-breathe">
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 100 206 L 96 228 C 96 234, 112 234, 113 228 L 114 206 Z",
        base: "#4A4346", shadowColor: "#2F2A2D", shadowPath: "M 92 218 L 118 218 L 118 238 L 92 238 Z",
        stroke: "#241C1B",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 132 206 L 134 228 C 135 234, 151 234, 150 228 L 146 206 Z",
        base: "#4A4346", shadowColor: "#2F2A2D", shadowPath: "M 128 218 L 156 218 L 156 238 L 128 238 Z",
        stroke: "#241C1B",
      })}

      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 82 152 C 72 176, 64 204, 78 213 C 96 220, 150 220, 168 212 C 179 204, 168 174, 156 150 C 140 140, 98 140, 82 152 Z",
        base: "#ECAE2C",
        lightColor: "#F6C846",
        lightPath: "M 64 138 L 178 138 L 178 184 Q 122 194 64 182 Z",
        sssColor: "#E09720",
        sssPath: "M 62 192 Q 122 204 178 190 L 180 206 Q 122 216 62 204 Z",
        shadowColor: "#CC821A",
        shadowPath: "M 60 204 Q 122 216 180 202 L 182 224 L 58 224 Z",
        extraInside: `
          <path d="M 124 152 Q 126 184 122 214" fill="none" stroke="#9B631B" stroke-width="4.2" stroke-linecap="round" />
          ${jellyBlob(96, 204, 12, 3.6, "#FCE878", 2, 0.92, p)}
          ${jellyBlob(148, 204, 11, 3.6, "#FCE878", -3, 0.92, p)}
        `,
        strokeLight: "#A66A1E", stroke: "#6E4314",
      })}

      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 142 162 C 156 156, 170 160, 168 171 C 166 179, 150 179, 140 173",
        base: "#F6C846", shadowColor: "#D8941E", shadowPath: "M 138 171 L 172 171 L 172 184 L 138 184 Z",
        stroke: "#7C4C16",
      })}

      <g class="xx-head-up">
        <g transform="rotate(-24 120 136)">
          ${paintedForm({
            prefix: p, strokeWidth: 5.4,
            d: "M 86 140 C 78 128, 84 108, 100 102 C 102 82, 118 72, 136 76 C 154 80, 162 98, 158 118 C 168 126, 166 144, 152 150 C 134 156, 100 154, 86 140 Z",
            base: "#FAF4E2",
            lightColor: "#FFFDF6",
            lightPath: "M 78 70 L 168 70 L 166 122 Q 124 132 80 120 Z",
            shadowColor: "#DED2B8",
            shadowPath: "M 76 132 Q 126 148 170 132 L 172 160 L 74 160 Z",
            extraInside: `
              ${jellyBlob(118, 86, 9.5, 4.6, "#FFFFFF", -10, 0.92, p)}
              ${jellyBlob(120, 132, 11.5, 5.5, "#F0FBF6", 0, 0.85, p)}
            `,
            strokeLight: "#A66E2E", stroke: "#7A4A1B",
          })}
          <g filter="url(#${p}-crayon-fine)">
            <ellipse cx="124" cy="98" rx="4.4" ry="7.2" fill="#D58A20" />
            <ellipse cx="144" cy="100" rx="4.2" ry="7" fill="#D58A20" />
            <ellipse cx="112" cy="110" rx="5.8" ry="3.4" fill="#F5AC96" opacity="0.72" />
            <path d="M 142 104 C 154 96, 166 99, 168 107 C 169 114, 156 118, 144 114 Z" fill="#F0B532" stroke="#965D18" stroke-width="4" stroke-linejoin="round" />
          </g>
        </g>
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   5. look after (照顾) — Sage Leaf-Hood Duck holding dotted umbrella over baby chick
   ============================================================================ */
function buildLookAfter(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F5F7F3", "#E4ECE0", 224)}
    <ellipse cx="290" cy="236" rx="34" ry="7.5" fill="#B8D7E8" opacity="0.65" filter="url(#${p}-crayon-fine)" />
    ${groundShadow(130, 232, 48, 8.5, "#BAC8B4")}
    ${groundShadow(224, 234, 32, 7.5, "#BAC8B4")}

    <g class="xx-rain" stroke="#8EB6D4" stroke-width="3.2" stroke-linecap="round" opacity="0.62" filter="url(#${p}-crayon-fine)">
      <line x1="42" y1="42" x2="36" y2="58" />
      <line x1="68" y1="90" x2="62" y2="106" />
      <line x1="308" y1="46" x2="302" y2="62" />
      <line x1="332" y1="100" x2="326" y2="116" />
      <line x1="38" y1="154" x2="32" y2="170" />
      <line x1="322" y1="166" x2="316" y2="180" />
    </g>

    <g class="xx-sway">
      <path d="M 182 94 L 180 206 C 180 216, 168 216, 168 208" fill="none" stroke="#9A641E" stroke-width="6.8" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
      <path d="M 182 94 L 180 206 C 180 216, 168 216, 168 208" fill="none" stroke="#E5B03B" stroke-width="3" stroke-linecap="round" />

      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 86 112 C 102 60, 156 48, 186 48 C 218 48, 268 62, 282 112 C 262 104, 242 106, 228 114 C 210 104, 188 106, 178 115 C 162 105, 140 106, 126 114 C 110 106, 96 106, 86 112 Z",
        base: "#EBC23C",
        lightColor: "#F6DA5E",
        lightPath: "M 84 44 L 286 44 L 284 86 Q 184 96 84 84 Z",
        shadowColor: "#D3A12A",
        shadowPath: "M 82 90 Q 184 102 286 88 L 288 122 L 80 122 Z",
        extraInside: `
          <path d="M 178 48 C 152 60, 130 82, 126 114 C 142 106, 162 106, 178 115 Z" fill="#4B8638" />
          <circle cx="154" cy="80" r="3.4" fill="#E8B93A" />
          <circle cx="166" cy="68" r="2.8" fill="#E8B93A" />
          <circle cx="142" cy="96" r="3.2" fill="#E8B93A" />
          <circle cx="164" cy="94" r="3" fill="#E8B93A" />
          <path d="M 180 48 L 178 115 M 186 48 Q 218 74 228 114" fill="none" stroke="#9A641E" stroke-width="3.2" />
          ${jellyBlob(220, 72, 16, 6, "#FAF2A6", 12, 0.85, p)}
        `,
        strokeLight: "#A66E1F", stroke: "#754714",
      })}
      <circle cx="184" cy="45" r="6.4" fill="#FAF0CA" stroke="#8C591A" stroke-width="3.8" filter="url(#${p}-crayon-fine)" />
    </g>

    <g class="xx-breathe">
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 102 214 C 92 222, 90 232, 102 234 C 110 235, 120 232, 122 222 L 120 212 Z",
        base: "#EA9834", stroke: "#7C4212",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 136 214 C 132 224, 136 234, 148 234 C 158 234, 162 224, 154 218 L 148 212 Z",
        base: "#EA9834", stroke: "#7C4212",
      })}

      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 90 176 C 86 206, 102 222, 132 222 C 162 222, 174 202, 170 174 C 166 144, 152 124, 128 124 C 104 124, 94 146, 90 176 Z",
        base: "#FAF2DE",
        shadowColor: "#E0D0B4",
        shadowPath: "M 84 196 Q 130 210 174 194 L 176 228 L 82 228 Z",
        extraInside: jellyBlob(132, 184, 10, 4.8, "#DCF2F8", 0, 0.85, p),
        strokeLight: "#8E7048", stroke: "#5A4228",
      })}

      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 78 170 C 78 136, 100 118, 130 118 C 156 118, 174 136, 176 166 C 168 174, 158 172, 154 162 C 142 156, 114 156, 100 164 C 94 174, 82 178, 78 170 Z",
        base: "#6EA065",
        lightColor: "#8FC282",
        lightPath: "M 74 114 L 180 114 L 178 148 Q 128 158 76 146 Z",
        shadowColor: "#4D7A47",
        shadowPath: "M 74 154 Q 128 164 180 152 L 182 182 L 72 182 Z",
        extraInside: `
          <circle cx="104" cy="132" r="2.8" fill="#E8F4CE" />
          <circle cx="152" cy="134" r="2.8" fill="#E8F4CE" />
          ${jellyBlob(128, 126, 8.5, 4, "#BCE89A", 0, 0.85, p)}
        `,
        strokeLight: "#4B7A43", stroke: "#284B24",
      })}

      <path d="M 160 172 C 172 166, 186 168, 184 178 C 182 185, 168 185, 158 181" fill="#6EA065" stroke="#2D5229" stroke-width="4.6" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />

      <g filter="url(#${p}-crayon-fine)">
        <path d="M 122 142 Q 128 136 134 142" fill="none" stroke="#294826" stroke-width="3.8" stroke-linecap="round" />
        <path d="M 146 143 Q 152 137 158 143" fill="none" stroke="#294826" stroke-width="3.8" stroke-linecap="round" />
        <ellipse cx="115" cy="150" rx="5.5" ry="3.2" fill="#F2A494" opacity="0.72" />
        <ellipse cx="162" cy="151" rx="5.5" ry="3.2" fill="#F2A494" opacity="0.72" />
        <path d="M 133 149 C 138 144, 146 144, 150 149 C 152 154, 145 158, 141 158 C 135 158, 131 154, 133 149 Z" fill="#F0B134" stroke="#8F5718" stroke-width="3.5" />
      </g>
    </g>

    <g class="xx-bob">
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 194 204 C 192 224, 206 234, 226 234 C 246 234, 258 224, 256 204 C 246 192, 204 192, 194 204 Z",
        base: "#D8504C", shadowColor: "#A63434", shadowPath: "M 190 218 Q 225 228 260 216 L 262 240 L 188 240 Z",
        extraInside: jellyBlob(212, 206, 6.5, 3.8, "#F492E8", -12, 0.88, p),
        strokeLight: "#8E2836", stroke: "#6B221A",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 206 200 C 200 192, 204 182, 212 180 C 212 164, 218 158, 227 158 C 236 158, 242 164, 242 180 C 250 182, 252 192, 246 200 C 236 206, 216 206, 206 200 Z",
        base: "#F5DC6A", shadowColor: "#DFB844", shadowPath: "M 202 192 Q 226 200 250 192 L 252 210 L 200 210 Z",
        stroke: "#8C621A",
      })}
      <g filter="url(#${p}-crayon-fine)">
        <line x1="216" y1="173" x2="221" y2="173" stroke="#6E4A14" stroke-width="3.2" stroke-linecap="round" />
        <line x1="233" y1="173" x2="238" y2="173" stroke="#6E4A14" stroke-width="3.2" stroke-linecap="round" />
        <ellipse cx="227" cy="179" rx="4.2" ry="3.2" fill="#E88F36" stroke="#8C4B16" stroke-width="2.4" />
      </g>
      <path class="xx-pulse" d="M 218 136 C 218 130, 211 129, 209 134 C 207 129, 200 130, 200 136 C 200 142, 209 148, 209 148 C 209 148, 218 142, 218 136 Z" fill="#EC6E7C" stroke="#963448" stroke-width="2.8" filter="url(#${p}-crayon-fine)" />
    </g>
  </svg>`;
}

/* ============================================================================
   6. look like (看起来像) — Cream Puppy & Honey Teddy Bear sitting side by side with ≈ badge
   ============================================================================ */
function buildLookLike(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FCF7F2", "#F1E5D8", 224)}
    ${groundShadow(106, 232, 46, 8.5, "#D2C0AE")}
    ${groundShadow(254, 232, 46, 8.5, "#D2C0AE")}

    <!-- Floating Jelly "≈" Similarity Badge right between them -->
    <g class="xx-pulse">
      ${paintedForm({
        prefix: p, strokeWidth: 4.4, fine: true,
        d: "M 150 66 C 150 48, 164 40, 180 40 C 196 40, 210 48, 210 66 C 210 84, 196 92, 180 92 C 164 92, 150 84, 150 66 Z",
        base: "#F9D66B",
        shadowColor: "#E5B03B",
        shadowPath: "M 146 74 L 214 74 L 214 96 L 146 96 Z",
        extraInside: jellyBlob(168, 52, 7.5, 3.8, "#FFF8D2", -18, 0.9, p),
        strokeLight: "#B67A20", stroke: "#7C4C12",
      })}
      <g filter="url(#${p}-crayon-fine)">
        <path d="M 164 60 Q 172 54 180 60 T 196 60" fill="none" stroke="#6E3E12" stroke-width="4.4" stroke-linecap="round" />
        <path d="M 164 73 Q 172 67 180 73 T 196 73" fill="none" stroke="#6E3E12" stroke-width="4.4" stroke-linecap="round" />
      </g>
    </g>

    <!-- LEFT: Fluffy Cream Puppy -->
    <g class="xx-breathe">
      <!-- Floppy caramel ears -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 64 114 C 46 122, 42 152, 56 158 C 66 162, 74 148, 76 134 Z",
        base: "#D49A62", shadowColor: "#B07442", shadowPath: "M 40 140 L 82 140 L 82 166 L 40 166 Z",
        stroke: "#6E4222",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 144 114 C 162 122, 166 152, 152 158 C 142 162, 134 148, 132 134 Z",
        base: "#D49A62", shadowColor: "#B07442", shadowPath: "M 128 140 L 170 140 L 170 166 L 128 166 Z",
        stroke: "#6E4222",
      })}

      <!-- Plump puppy body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 70 178 C 66 212, 82 228, 106 228 C 130 228, 146 212, 142 178 C 138 156, 124 148, 106 148 C 88 148, 74 156, 70 178 Z",
        base: "#FAF0DC", shadowColor: "#E0CEB0", shadowPath: "M 64 198 Q 106 212 148 196 L 150 234 L 62 234 Z",
        extraInside: `
          <path d="M 78 166 Q 106 176 134 166 L 134 176 Q 106 186 78 176 Z" fill="#E05C5C" />
          <circle cx="106" cy="182" r="5" fill="#F4C446" stroke="#8A5816" stroke-width="2.5" />
        `,
        strokeLight: "#9E7248", stroke: "#6B4526",
      })}

      <!-- Round puppy head -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 62 128 C 60 98, 80 82, 106 82 C 132 82, 150 98, 148 128 C 146 154, 128 166, 106 166 C 84 166, 64 154, 62 128 Z",
        base: "#FAF0DC",
        lightColor: "#FFFDF7",
        lightPath: "M 58 78 L 152 78 L 150 120 Q 106 130 60 118 Z",
        shadowColor: "#E0CEB0",
        shadowPath: "M 58 142 Q 106 156 152 140 L 154 172 L 56 172 Z",
        extraInside: jellyBlob(94, 96, 10, 5, "#FFFFFF", -14, 0.9, p),
        strokeLight: "#9E7248", stroke: "#6B4526",
      })}

      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="90" cy="124" rx="4.6" ry="6.2" fill="#5A3620" />
        <ellipse cx="122" cy="124" rx="4.6" ry="6.2" fill="#5A3620" />
        <ellipse cx="78" cy="134" rx="6" ry="3.4" fill="#F4A698" opacity="0.72" />
        <ellipse cx="134" cy="134" rx="6" ry="3.4" fill="#F4A698" opacity="0.72" />
        <ellipse cx="106" cy="133" rx="5.5" ry="3.8" fill="#5A3620" />
        <path d="M 99 140 Q 106 146 113 140" fill="none" stroke="#5A3620" stroke-width="3.2" stroke-linecap="round" />
      </g>
    </g>

    <!-- RIGHT: Plush Honey Teddy Bear (mirror silhouette & matching charm!) -->
    <g class="xx-breathe">
      <g filter="url(#${p}-crayon)">
        <circle cx="218" cy="96" r="16" fill="#D49456" stroke="#6B3F1E" stroke-width="5" />
        <circle cx="218" cy="96" r="8" fill="#F4CFA2" />
        <circle cx="290" cy="96" r="16" fill="#D49456" stroke="#6B3F1E" stroke-width="5" />
        <circle cx="290" cy="96" r="8" fill="#F4CFA2" />
      </g>

      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 218 178 C 214 212, 230 228, 254 228 C 278 228, 294 212, 290 178 C 286 156, 272 148, 254 148 C 236 148, 222 156, 218 178 Z",
        base: "#DDA062", shadowColor: "#B8783E", shadowPath: "M 212 198 Q 254 212 296 196 L 298 234 L 210 234 Z",
        extraInside: `
          <ellipse cx="254" cy="196" rx="20" ry="18" fill="#F7E2C2" />
          <path d="M 226 166 Q 254 176 282 166 L 282 176 Q 254 186 226 176 Z" fill="#5D8EC4" />
        `,
        strokeLight: "#965A2B", stroke: "#633818",
      })}

      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 210 128 C 208 98, 228 82, 254 82 C 280 82, 298 98, 296 128 C 294 154, 276 166, 254 166 C 232 166, 212 154, 210 128 Z",
        base: "#DDA062",
        lightColor: "#EEBC82",
        lightPath: "M 206 78 L 300 78 L 298 120 Q 254 130 208 118 Z",
        shadowColor: "#B8783E",
        shadowPath: "M 206 142 Q 254 156 300 140 L 302 172 L 204 172 Z",
        extraInside: `
          <ellipse cx="254" cy="138" rx="18" ry="13" fill="#F7E2C2" />
          ${jellyBlob(242, 96, 10, 5, "#FCE6C8", -14, 0.85, p)}
        `,
        strokeLight: "#965A2B", stroke: "#633818",
      })}

      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="238" cy="124" rx="4.6" ry="6.2" fill="#543018" />
        <ellipse cx="270" cy="124" rx="4.6" ry="6.2" fill="#543018" />
        <ellipse cx="226" cy="134" rx="6" ry="3.4" fill="#F29486" opacity="0.72" />
        <ellipse cx="282" cy="134" rx="6" ry="3.4" fill="#F29486" opacity="0.72" />
        <ellipse cx="254" cy="133" rx="5.5" ry="3.8" fill="#543018" />
        <path d="M 247 140 Q 254 146 261 140" fill="none" stroke="#543018" stroke-width="3.2" stroke-linecap="round" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   7. look out (小心！) — Startled Duckling braking hard before a banana peel + "!" sign
   ============================================================================ */
function buildLookOut(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FDF6EE", "#F0E2D0", 224)}
    ${groundShadow(116, 232, 48, 9, "#D4BEA8")}
    ${groundShadow(262, 232, 38, 7.5, "#D4BEA8")}

    <!-- Trembling Amber Warning Triangle "!" -->
    <g class="xx-warn">
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 262 54 L 298 118 C 301 124, 297 130, 290 130 L 234 130 C 227 130, 223 124, 226 118 Z",
        base: "#F7C844",
        lightColor: "#FCE07A",
        lightPath: "M 222 50 L 304 50 L 304 94 L 222 94 Z",
        shadowColor: "#DF9E20",
        shadowPath: "M 222 108 L 304 108 L 304 136 L 222 136 Z",
        strokeLight: "#B66E14", stroke: "#7A3E0C",
      })}
      <g filter="url(#${p}-crayon-fine)">
        <line x1="262" y1="80" x2="262" y2="104" stroke="#7A2418" stroke-width="6.5" stroke-linecap="round" />
        <circle cx="262" cy="117" r="4" fill="#7A2418" />
      </g>
    </g>

    <!-- Slippery Banana Peel on ground right ahead -->
    ${paintedForm({
      prefix: p, strokeWidth: 4.6,
      d: "M 262 192 C 260 206, 240 218, 226 226 C 238 232, 254 226, 264 218 C 272 228, 290 232, 302 224 C 288 214, 274 206, 270 192 Z",
      base: "#F7D448",
      shadowColor: "#D9A422",
      shadowPath: "M 220 214 L 306 214 L 306 236 L 220 236 Z",
      extraInside: jellyBlob(265, 206, 6, 3.2, "#FFF7B8", 0, 0.9, p),
      strokeLight: "#A67618", stroke: "#6E460E",
    })}

    <!-- Motion alarm lines behind duckling -->
    <g stroke="#E06448" stroke-width="3.6" stroke-linecap="round" opacity="0.78" filter="url(#${p}-crayon-fine)">
      <line x1="46" y1="108" x2="62" y2="116" />
      <line x1="40" y1="130" x2="58" y2="132" />
      <line x1="50" y1="152" x2="64" y2="146" />
    </g>

    <!-- Startled Duckling leaning back & waving flippers in alarm -->
    <g class="xx-lean-back">
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 92 216 C 82 222, 82 232, 96 234 C 106 235, 114 230, 114 220 L 110 214 Z",
        base: "#EE9C34", stroke: "#7C4312",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 136 214 C 138 224, 148 232, 160 228 C 170 224, 170 214, 158 212 L 146 210 Z",
        base: "#EE9C34", stroke: "#7C4312",
      })}

      <!-- Raised alarm flippers -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 152 156 C 172 140, 184 128, 190 136 C 194 144, 182 162, 162 170 Z",
        base: "#FAF4E1", stroke: "#7E4C1B",
      })}

      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 74 166 C 68 202, 88 222, 124 222 C 156 222, 170 198, 164 164 C 158 128, 138 98, 110 100 C 82 102, 78 134, 74 166 Z",
        base: "#FAF4E1",
        lightColor: "#FFFDF7",
        lightPath: "M 66 96 L 170 96 L 168 152 Q 118 164 68 150 Z",
        shadowColor: "#DED2B8",
        shadowPath: "M 66 188 Q 118 204 170 186 L 172 228 L 64 228 Z",
        extraInside: `
          <!-- Coral-red safety hoodie -->
          <path d="M 70 162 Q 120 176 168 160 L 172 216 Q 120 228 68 214 Z" fill="#E05A4C" />
          <path d="M 68 192 Q 120 206 172 190 L 174 224 L 66 224 Z" fill="#B63C32" filter="url(#${p}-gouache)" />
          ${jellyBlob(100, 178, 10, 5, "#F7A2BE", -14, 0.85, p)}
        `,
        strokeLight: "#A65A32", stroke: "#6E2822",
      })}

      <!-- Wide-eyed startled expression -->
      <g filter="url(#${p}-crayon-fine)">
        <circle cx="116" cy="128" r="8.5" fill="#FFFFFF" stroke="#5A3018" stroke-width="3.6" />
        <circle cx="118" cy="129" r="3.4" fill="#3A2014" />
        <circle cx="139" cy="127" r="8.5" fill="#FFFFFF" stroke="#5A3018" stroke-width="3.6" />
        <circle cx="141" cy="128" r="3.4" fill="#3A2014" />
        <!-- Open O-beak shouting -->
        <ellipse cx="148" cy="144" rx="9" ry="7.5" fill="#F0B532" stroke="#925614" stroke-width="3.8" />
        <ellipse cx="149" cy="145" rx="4.5" ry="3.8" fill="#B83E34" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   8. look through (翻看) — Mint-Sweater Bear flipping through an album with flying pages
   ============================================================================ */
function buildLookThrough(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F5F9F7", "#E2ECE8", 224)}
    ${groundShadow(180, 234, 102, 11, "#B2C6BE")}

    <!-- Plump Honey-Cream Bear in Mint Sweater behind book -->
    <g class="xx-breathe">
      <g filter="url(#${p}-crayon)">
        <circle cx="128" cy="72" r="18" fill="#E4B278" stroke="#7A4B24" stroke-width="5.2" />
        <circle cx="128" cy="72" r="9" fill="#F7D8B0" />
        <circle cx="232" cy="72" r="18" fill="#E4B278" stroke="#7A4B24" stroke-width="5.2" />
        <circle cx="232" cy="72" r="9" fill="#F7D8B0" />
      </g>

      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 106 168 C 102 128, 126 62, 180 62 C 234 62, 258 128, 254 168 C 252 198, 224 210, 180 210 C 136 210, 108 198, 106 168 Z",
        base: "#E4B278",
        lightColor: "#F2CCA0",
        lightPath: "M 100 56 L 260 56 L 258 126 Q 180 138 102 124 Z",
        shadowColor: "#C28B52",
        shadowPath: "M 100 164 L 260 164 L 260 216 L 100 216 Z",
        extraInside: `
          <!-- Cozy mint-teal sweater -->
          <path d="M 102 146 Q 180 160 258 146 L 260 214 L 100 214 Z" fill="#6BB8A6" />
          <path d="M 100 176 Q 180 190 260 176 L 260 214 L 100 214 Z" fill="#4D9485" filter="url(#${p}-gouache)" />
          ${jellyBlob(162, 76, 12, 5, "#FFF4E4", -12, 0.85, p)}
        `,
        strokeLight: "#965E30", stroke: "#5E3818",
      })}

      <g filter="url(#${p}-crayon-fine)">
        <!-- Scanning eyes looking down at flipping pages -->
        <ellipse cx="158" cy="108" rx="4.8" ry="6.4" fill="#4E2E18" />
        <ellipse cx="204" cy="108" rx="4.8" ry="6.4" fill="#4E2E18" />
        <ellipse cx="144" cy="118" rx="6.5" ry="3.6" fill="#F29E8E" opacity="0.72" />
        <ellipse cx="216" cy="118" rx="6.5" ry="3.6" fill="#F29E8E" opacity="0.72" />
        <ellipse cx="180" cy="120" rx="14" ry="10" fill="#FAF0DE" />
        <ellipse cx="180" cy="116" rx="5.2" ry="3.6" fill="#4E2E18" />
        <path d="M 173 123 Q 180 128 187 123" fill="none" stroke="#4E2E18" stroke-width="3" stroke-linecap="round" />
      </g>
    </g>

    <!-- Open Thick Album / Book with actively flipping center page! -->
    <g filter="url(#${p}-crayon)">
      <path d="M 70 218 L 180 232 L 290 218 L 294 174 L 180 186 L 66 174 Z" fill="#4B789C" stroke="#24425E" stroke-width="5" stroke-linejoin="round" />
      <path d="M 76 164 C 110 158, 150 162, 180 178 L 180 222 C 148 210, 110 206, 76 212 Z" fill="#FFFDF6" stroke="#7A6A58" stroke-width="4.2" stroke-linejoin="round" />
      <path d="M 284 164 C 250 158, 210 162, 180 178 L 180 222 C 212 210, 250 206, 284 212 Z" fill="#FBF3E2" stroke="#7A6A58" stroke-width="4.2" stroke-linejoin="round" />
    </g>

    <!-- Animated flipping middle cream page arcing through the air! -->
    <g class="xx-page" filter="url(#${p}-crayon)">
      <path d="M 180 180 C 176 144, 198 128, 232 134 C 228 164, 212 188, 180 218 Z" fill="#FFFBF0" stroke="#8A6C48" stroke-width="4.2" stroke-linejoin="round" />
      <path d="M 192 152 L 218 148 M 190 166 L 214 162" stroke="#D2BFA6" stroke-width="3.2" stroke-linecap="round" />
    </g>

    <!-- Bear paws holding book edges + flying motion sparkles -->
    <g filter="url(#${p}-crayon-fine)">
      <circle cx="80" cy="192" r="13" fill="#E4B278" stroke="#6E4220" stroke-width="4.4" />
      <circle cx="280" cy="192" r="13" fill="#E4B278" stroke="#6E4220" stroke-width="4.4" />
      <!-- Curved page-flip motion arcs -->
      <path d="M 156 132 Q 182 114 212 122" fill="none" stroke="#E5A238" stroke-width="3.2" stroke-dasharray="5 6" stroke-linecap="round" />
      <circle class="xx-pulse" cx="244" cy="126" r="4" fill="#F5C642" />
      <circle class="xx-pulse" cx="144" cy="144" r="3.4" fill="#8CC8E8" />
    </g>
  </svg>`;
}

/* ============================================================================
   9. look up to (敬佩 / 仰望) — Tiny Star-Eyed Duckling admiring Tall Crowned Owl Mentor
   ============================================================================ */
function buildLookUpTo(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF7FE", "#EDE5F2", 224)}
    ${groundShadow(100, 232, 34, 7.5, "#C8BACF")}
    ${groundShadow(242, 232, 58, 10, "#C8BACF")}

    <!-- Soft warm halo behind Mentor Owl -->
    <circle cx="242" cy="112" r="68" fill="#FCEEC2" opacity="0.55" filter="url(#${p}-gouache)" />

    <!-- TALL NOBLE MENTOR OWL wearing Star Cape & Brass Crown -->
    <g class="xx-breathe">
      <!-- Royal crimson-gold cape billowing behind -->
      ${paintedForm({
        prefix: p, strokeWidth: 5,
        d: "M 196 124 C 180 158, 174 206, 186 222 C 214 228, 274 228, 300 220 C 310 202, 302 156, 286 124 Z",
        base: "#D4485A", shadowColor: "#9E2A3C", shadowPath: "M 172 192 L 312 192 L 312 232 L 172 232 Z",
        extraInside: jellyBlob(286, 168, 7, 13, "#F586A8", 12, 0.75, p),
        stroke: "#6A1A28",
      })}

      <!-- Mentor claws -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 212 214 C 204 222, 206 232, 218 232 C 228 232, 234 226, 230 214 Z",
        base: "#EC9236", stroke: "#783E12",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 254 214 C 250 224, 256 232, 268 232 C 278 232, 280 222, 272 214 Z",
        base: "#EC9236", stroke: "#783E12",
      })}

      <!-- Tall plump indigo mentor body -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 194 134 C 188 184, 202 222, 242 222 C 282 222, 296 184, 290 134 C 284 82, 270 58, 242 58 C 214 58, 200 82, 194 134 Z",
        base: "#535E8C",
        lightColor: "#7886B8",
        lightPath: "M 186 52 L 298 52 L 296 130 Q 242 144 188 128 Z",
        shadowColor: "#363D62",
        shadowPath: "M 186 186 Q 242 204 298 184 L 298 228 L 186 228 Z",
        extraInside: `
          <path d="M 210 136 C 208 186, 220 218, 242 218 C 264 218, 276 186, 274 136 C 260 126, 224 126, 210 136 Z" fill="#F6ECD8" />
          <!-- Gold star medal on chest -->
          <path d="M 242 146 L 246 155 L 256 156 L 248.5 162.5 L 250.5 172 L 242 167 L 233.5 172 L 235.5 162.5 L 228 156 L 238 155 Z" fill="#F6C844" stroke="#965E14" stroke-width="2.6" stroke-linejoin="round" />
        `,
        strokeLight: "#6E78A8", stroke: "#242842",
      })}

      <!-- Tiny golden crown on top -->
      ${paintedForm({
        prefix: p, strokeWidth: 4.4, fine: true,
        d: "M 222 60 L 218 38 L 233 48 L 242 32 L 251 48 L 266 38 L 262 60 Z",
        base: "#F7CA44", shadowColor: "#D89A1E", shadowPath: "M 214 50 L 270 50 L 270 64 L 214 64 Z",
        stroke: "#8A5412",
      })}

      <!-- Calm kind mentor face looking warmly down-left -->
      <g filter="url(#${p}-crayon-fine)">
        <path d="M 218 96 Q 225 90 232 96" fill="none" stroke="#F8F2E6" stroke-width="4" stroke-linecap="round" />
        <path d="M 248 96 Q 255 90 262 96" fill="none" stroke="#F8F2E6" stroke-width="4" stroke-linecap="round" />
        <path d="M 234 104 L 246 104 L 240 116 Z" fill="#F0A834" stroke="#8C4E12" stroke-width="3.4" stroke-linejoin="round" />
      </g>
    </g>

    <!-- TINY STAR-EYED DUCKLING gazing UP in pure admiration! -->
    <g class="xx-bob">
      ${paintedForm({
        prefix: p, strokeWidth: 4.2, fine: true,
        d: "M 82 220 C 74 226, 76 234, 88 234 C 96 234, 100 228, 96 220 Z",
        base: "#EE9C34", stroke: "#7C4312",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.2, fine: true,
        d: "M 108 220 C 106 228, 112 234, 122 234 C 130 234, 130 226, 120 220 Z",
        base: "#EE9C34", stroke: "#7C4312",
      })}

      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 70 192 C 66 212, 80 224, 102 224 C 124 224, 136 210, 130 188 C 126 168, 116 154, 98 156 C 80 158, 74 174, 70 192 Z",
        base: "#FAF4E1",
        lightColor: "#FFFDF7",
        lightPath: "M 64 152 L 136 152 L 134 190 Q 100 198 66 188 Z",
        shadowColor: "#DED2B8",
        shadowPath: "M 64 204 Q 100 216 136 202 L 136 230 L 64 230 Z",
        strokeLight: "#A66E2E", stroke: "#7A4A1B",
      })}

      <!-- Golden Star-Eyes looking up at mentor! -->
      <g filter="url(#${p}-crayon-fine)">
        <path class="xx-pulse" d="M 98 171 L 100.5 176.5 L 106 177.5 L 102 181.5 L 103 187 L 98 184 L 93 187 L 94 181.5 L 90 177.5 L 95.5 176.5 Z" fill="#F6C236" stroke="#965A12" stroke-width="2" />
        <path class="xx-pulse" d="M 116 172 L 118.5 177.5 L 124 178.5 L 120 182.5 L 121 188 L 116 185 L 111 188 L 112 182.5 L 108 178.5 L 113.5 177.5 Z" fill="#F6C236" stroke="#965A12" stroke-width="2" />
        <path d="M 122 184 C 132 178, 140 181, 140 188 C 139 193, 128 194, 122 190 Z" fill="#F0B532" stroke="#965D18" stroke-width="3.4" />
      </g>
    </g>

    <!-- Admiration upward sightline + floating stars -->
    <path d="M 134 160 Q 162 132 188 112" fill="none" stroke="#E5A238" stroke-width="3.2" stroke-dasharray="5 7" stroke-linecap="round" opacity="0.72" />
    <path class="xx-pulse" d="M 150 92 L 152.5 99 L 159.5 101.5 L 152.5 104 L 150 111 L 147.5 104 L 140.5 101.5 L 147.5 99 Z" fill="#F7C948" stroke="#9A6216" stroke-width="2" filter="url(#${p}-crayon-fine)" />
  </svg>`;
}

/* ============================================================================
   10. look over (检查) — Vintage Bear with red pencil checking 3 green ticks on clipboard
   ============================================================================ */
function buildLookOver(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#F6F9F5", "#E4ECE2", 224)}
    ${groundShadow(116, 232, 48, 9, "#B6C6B4")}
    ${groundShadow(262, 232, 46, 8, "#B6C6B4")}

    <!-- Cream Clipboard with 3 plump Emerald Green Checkmarks! -->
    ${paintedForm({
      prefix: p, strokeWidth: 5,
      d: "M 206 72 C 206 64, 212 58, 222 58 L 304 58 C 314 58, 320 64, 320 72 L 318 214 C 318 222, 312 228, 302 228 L 222 228 C 212 228, 206 222, 206 214 Z",
      base: "#C88E56", shadowColor: "#9E6636", shadowPath: "M 202 198 L 324 198 L 324 234 L 202 234 Z",
      extraInside: `
        <!-- Cream paper sheet -->
        <rect x="218" y="72" width="88" height="142" rx="8" fill="#FFFDF6" stroke="#8C6642" stroke-width="3.6" />
        <!-- 3 text lines + 3 plump green checkmarks -->
        <g filter="url(#${p}-crayon-fine)">
          <path d="M 230 102 L 236 109 L 248 94" fill="none" stroke="#3F9A4E" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="258" y1="103" x2="294" y2="103" stroke="#C8BCAC" stroke-width="4.5" stroke-linecap="round" />

          <path d="M 230 138 L 236 145 L 248 130" fill="none" stroke="#3F9A4E" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="258" y1="139" x2="294" y2="139" stroke="#C8BCAC" stroke-width="4.5" stroke-linecap="round" />

          <path class="xx-pulse" d="M 230 174 L 236 181 L 248 166" fill="none" stroke="#3F9A4E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
          <line x1="258" y1="175" x2="294" y2="175" stroke="#C8BCAC" stroke-width="4.5" stroke-linecap="round" />
        </g>
      `,
      strokeLight: "#8E582A", stroke: "#5C3518",
    })}
    <!-- Brass clipboard clip on top -->
    <rect x="242" y="46" width="42" height="20" rx="6" fill="#EBB642" stroke="#7A4C14" stroke-width="4.2" filter="url(#${p}-crayon-fine)" />

    <!-- Forest-Green Inspector Bear with Brass Glasses + Red Pencil -->
    <g class="xx-breathe">
      <g filter="url(#${p}-crayon)">
        <circle cx="84" cy="96" r="16" fill="#599867" stroke="#284B32" stroke-width="5" />
        <circle cx="84" cy="96" r="8" fill="#A5D4A0" />
        <circle cx="148" cy="96" r="16" fill="#599867" stroke="#284B32" stroke-width="5" />
        <circle cx="148" cy="96" r="8" fill="#A5D4A0" />
      </g>

      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 70 156 C 64 198, 78 228, 118 228 C 156 228, 170 198, 164 156 C 160 112, 144 88, 116 88 C 88 88, 74 112, 70 156 Z",
        base: "#599867",
        lightColor: "#7EC088",
        lightPath: "M 64 82 L 170 82 L 168 152 Q 116 164 66 150 Z",
        shadowColor: "#386845",
        shadowPath: "M 64 192 Q 116 208 170 190 L 172 234 L 62 234 Z",
        extraInside: `
          <path d="M 70 154 Q 116 166 164 154 L 164 166 Q 116 178 70 166 Z" fill="#F2E4B8" />
          ${jellyBlob(98, 102, 10, 5, "#C8F5F0", -16, 0.85, p)}
        `,
        strokeLight: "#427A50", stroke: "#22422B",
      })}

      <!-- Inspector glasses + attentive eyes -->
      <g filter="url(#${p}-crayon-fine)">
        <circle cx="116" cy="126" r="14" fill="#EAF6FA" fill-opacity="0.72" stroke="#D9982E" stroke-width="4" />
        <circle cx="148" cy="126" r="14" fill="#EAF6FA" fill-opacity="0.72" stroke="#D9982E" stroke-width="4" />
        <line x1="130" y1="126" x2="134" y2="126" stroke="#7A4C14" stroke-width="4" />
        <ellipse cx="118" cy="127" rx="4" ry="5.5" fill="#23422C" />
        <ellipse cx="150" cy="127" rx="4" ry="5.5" fill="#23422C" />
        <path d="M 128 140 Q 134 145 140 140" fill="none" stroke="#23422C" stroke-width="3.2" stroke-linecap="round" />
      </g>

      <!-- Arm holding chunky Crimson Red Pencil ticking the 3rd checkmark -->
      <g class="xx-pencil" filter="url(#${p}-crayon-fine)">
        <path d="M 154 168 C 172 164, 186 166, 188 176 C 188 184, 174 188, 156 184" fill="#599867" stroke="#24462D" stroke-width="4.6" stroke-linecap="round" />
        <g transform="rotate(-12 198 176)">
          <rect x="170" y="168" width="44" height="12" rx="4" fill="#DE4B52" stroke="#782228" stroke-width="3.6" />
          <path d="M 214 168 L 228 174 L 214 180 Z" fill="#F6D8A4" stroke="#782228" stroke-width="3.4" stroke-linejoin="round" />
          <path d="M 223 172 L 228 174 L 223 176 Z" fill="#3B2420" />
        </g>
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   11. look forward to (期待) — Berry-Scarf Bunny bouncing eagerly toward BIG DAY calendar
   ============================================================================ */
function buildLookForwardTo(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FDF5F6", "#F2E4E8", 224)}
    ${groundShadow(112, 232, 46, 8.5, "#D4BAC4")}
    ${groundShadow(262, 232, 52, 8.5, "#D4BAC4")}

    <g class="xx-pulse" filter="url(#${p}-crayon-fine)">
      <path d="M 180 62 L 183 70 L 191 73 L 183 76 L 180 84 L 177 76 L 169 73 L 177 70 Z" fill="#F6C844" stroke="#9B6318" stroke-width="2.2" />
      <path d="M 332 68 L 334 74 L 340 76 L 334 78 L 332 84 L 330 78 L 324 76 L 330 74 Z" fill="#F692B8" stroke="#9B3260" stroke-width="2" />
      <circle cx="196" cy="112" r="4.4" fill="#A6D8F4" />
    </g>

    <!-- Playfully tilted Hand-Drawn "BIG DAY" Flip Calendar -->
    <g transform="rotate(2.8 266 146)">
      ${paintedForm({
        prefix: p, strokeWidth: 5.2,
        d: "M 212 82 C 212 72, 220 68, 232 68 L 302 68 C 314 68, 320 72, 320 82 L 318 206 C 318 216, 310 222, 298 222 L 232 222 C 220 222, 212 216, 212 206 Z",
        base: "#FFFDF8",
        shadowColor: "#E8DCE4",
        shadowPath: "M 208 190 Q 266 202 324 188 L 324 228 L 208 228 Z",
        extraInside: `
          <path d="M 208 64 L 324 64 L 324 104 Q 266 110 208 104 Z" fill="#D93D64" />
          ${jellyBlob(234, 80, 9.5, 4.2, "#F79AC2", -10, 0.82, p)}
          <text x="266" y="92" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="14" fill="#FFF8F8" letter-spacing="1.2" filter="url(#${p}-crayon-fine)">BIG DAY</text>
          <g fill="#DDD0DC" filter="url(#${p}-crayon-fine)">
            <rect x="230" y="122" width="14" height="12" rx="3" />
            <rect x="252" y="122" width="14" height="12" rx="3" />
            <rect x="274" y="122" width="14" height="12" rx="3" />
            <rect x="296" y="122" width="14" height="12" rx="3" />
            <rect x="230" y="144" width="14" height="12" rx="3" />
            <rect x="252" y="144" width="14" height="12" rx="3" />
            <rect x="230" y="166" width="14" height="12" rx="3" />
            <rect x="252" y="166" width="14" height="12" rx="3" />
          </g>
          <circle cx="290" cy="166" r="20" fill="#FCE7EE" stroke="#D93D64" stroke-width="4.2" filter="url(#${p}-crayon-fine)" />
          <path class="xx-pulse" d="M 290 153 L 293.8 161 L 302.5 162 L 296 168 L 297.8 176.5 L 290 172.2 L 282.2 176.5 L 284 168 L 277.5 162 L 286.2 161 Z" fill="#F4C238" stroke="#945B14" stroke-width="2.6" stroke-linejoin="round" filter="url(#${p}-crayon-fine)" />
        `,
        strokeLight: "#96467C", stroke: "#5E1F38",
      })}
      <g filter="url(#${p}-crayon-fine)">
        <rect x="232" y="54" width="9.5" height="24" rx="4.5" fill="#F4C446" stroke="#784618" stroke-width="3.6" />
        <rect x="262" y="54" width="9.5" height="24" rx="4.5" fill="#F4C446" stroke="#784618" stroke-width="3.6" />
        <rect x="292" y="54" width="9.5" height="24" rx="4.5" fill="#F4C446" stroke="#784618" stroke-width="3.6" />
      </g>
    </g>

    <!-- Berry-Scarf Ribbon Bunny leaning eagerly forward -->
    <g class="xx-eager">
      <path d="M 134 174 C 154 162, 168 156, 174 164 C 178 171, 164 180, 142 184" fill="#E6B8D8" stroke="#8C387A" stroke-width="4.6" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />

      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 70 88 C 60 62, 84 52, 104 72 C 112 80, 108 96, 98 98 C 86 100, 74 96, 70 88 Z",
        base: "#DA2E58", shadowColor: "#A61C40", shadowPath: "M 60 84 L 116 84 L 116 106 L 60 106 Z",
        extraInside: jellyBlob(88, 72, 7.5, 4, "#F5749C", -20, 0.86, p),
        strokeLight: "#9E3678", stroke: "#68162C",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.8,
        d: "M 114 88 C 116 62, 142 56, 152 76 C 158 88, 146 100, 134 100 C 122 100, 114 96, 114 88 Z",
        base: "#DA2E58", shadowColor: "#A61C40", shadowPath: "M 110 84 L 160 84 L 160 106 L 110 106 Z",
        extraInside: jellyBlob(138, 74, 7.5, 4, "#F5749C", 18, 0.86, p),
        strokeLight: "#9E3678", stroke: "#68162C",
      })}

      ${paintedForm({
        prefix: p, strokeWidth: 5,
        d: "M 84 166 C 80 194, 84 218, 94 227 C 102 232, 112 228, 113 218 L 116 210 L 126 218 C 128 228, 140 232, 148 226 C 156 218, 152 192, 144 166 Z",
        base: "#F4CEF0",
        shadowColor: "#CFA0B0",
        shadowPath: "M 78 164 L 112 164 L 108 234 L 78 234 Z",
        strokeLight: "#9A4890", stroke: "#681C32",
      })}

      <path d="M 134 182 C 156 176, 174 172, 178 180 C 182 188, 166 194, 140 194" fill="#F4CEF0" stroke="#8C387A" stroke-width="4.6" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />

      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 84 162 Q 116 172 146 160 C 150 168, 146 178, 138 180 Q 114 186 86 176 C 80 174, 80 164, 84 162 Z",
        base: "#D93256", shadowColor: "#9E1E3C", shadowPath: "M 78 172 L 154 172 L 154 188 L 78 188 Z",
        stroke: "#66172A",
      })}
      <path d="M 102 176 L 100 202 C 100 208, 114 208, 114 202 L 114 176 Z" fill="#D93256" stroke="#66172A" stroke-width="4.2" stroke-linejoin="round" filter="url(#${p}-crayon-fine)" />

      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 68 132 C 64 102, 86 86, 114 88 C 142 90, 160 108, 156 136 C 152 162, 130 172, 108 170 C 84 168, 70 154, 68 132 Z",
        base: "#C9A2A6",
        extraInside: `
          <path d="M 122 84 L 162 84 L 162 172 L 106 172 L 94 148 L 106 130 L 96 110 Z" fill="#F4CEF0" />
          ${jellyBlob(142, 108, 9, 9, "#FFFFFF", 0, 0.74, p)}
          ${jellyBlob(82, 108, 6.5, 6.5, "#E2C0E4", 0, 0.65, p)}
        `,
        strokeLight: "#984290", stroke: "#68192C",
      })}

      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="98" cy="132" rx="6.2" ry="7.4" fill="#84427E" />
        <ellipse cx="132" cy="133" rx="6.2" ry="7.4" fill="#84427E" />
        <path d="M 110 146 Q 118 148 124 146" fill="none" stroke="#6E223C" stroke-width="3.6" stroke-linecap="round" />
        <path d="M 112 147 C 112 158, 124 158, 124 147 Z" fill="#E8466E" stroke="#6E223C" stroke-width="3.2" stroke-linejoin="round" />
      </g>
    </g>
  </svg>`;
}

/* ============================================================================
   12. have a look (看一看) — Curious Teacup-Duck peeking cheerfully at a colorful easel poster
   ============================================================================ */
function buildHaveALook(p: string): string {
  return `${SVG_OPEN}
    ${sceneStage(p, "#FBF8F0", "#EFE5D5", 224)}
    ${groundShadow(116, 232, 46, 9, "#CDBFA8")}
    ${groundShadow(262, 232, 44, 8, "#CDBFA8")}

    <!-- Wooden Easel holding a Colorful Mini Art Poster -->
    <g filter="url(#${p}-crayon)">
      <path d="M 262 66 L 234 228 M 262 66 L 290 228 M 262 66 L 262 218" stroke="#7A4C24" stroke-width="8.5" stroke-linecap="round" />
      <path d="M 262 66 L 234 228 M 262 66 L 290 228" stroke="#C4884E" stroke-width="3.4" stroke-linecap="round" />
    </g>
    ${paintedForm({
      prefix: p, strokeWidth: 4.8,
      d: "M 218 82 L 308 82 C 312 82, 314 86, 314 90 L 312 184 C 312 188, 308 192, 304 192 L 220 192 C 216 192, 212 188, 212 184 L 212 90 C 212 86, 214 82, 218 82 Z",
      base: "#FFFDF8",
      extraInside: `
        <!-- Cute landscape doodle inside poster -->
        <rect x="218" y="88" width="90" height="58" fill="#D4ECF7" />
        <path d="M 216 146 Q 246 124 274 146 T 314 142 L 314 190 L 216 190 Z" fill="#88C478" />
        <circle cx="288" cy="110" r="12" fill="#F8CA46" />
        <!-- Tiny sparkling star detail waiting to be seen -->
        <path class="xx-pulse" d="M 254 114 L 257 122 L 265 125 L 257 128 L 254 136 L 251 128 L 243 125 L 251 122 Z" fill="#F26B8A" stroke="#962848" stroke-width="2" />
      `,
      strokeLight: "#A66A36", stroke: "#683C1A",
    })}

    <!-- Curious Peeking Cream Duck leaning in with a Coral Magnifying Glass -->
    <g class="xx-breathe">
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 82 214 C 72 222, 72 232, 86 234 C 96 235, 104 230, 104 220 L 100 212 Z",
        base: "#EE9C34", stroke: "#7C4312",
      })}
      ${paintedForm({
        prefix: p, strokeWidth: 4.6, fine: true,
        d: "M 122 214 C 118 224, 124 234, 138 234 C 150 234, 152 224, 142 218 L 134 212 Z",
        base: "#EE9C34", stroke: "#7C4312",
      })}

      <!-- Cozy celadon-mint sweater duck -->
      ${paintedForm({
        prefix: p, strokeWidth: 5.4,
        d: "M 68 168 C 64 202, 82 222, 118 222 C 152 222, 166 198, 160 162 C 154 128, 136 98, 110 100 C 82 102, 72 134, 68 168 Z",
        base: "#FAF4E1",
        lightColor: "#FFFDF7",
        lightPath: "M 60 96 L 166 96 L 164 150 Q 114 162 62 148 Z",
        shadowColor: "#DED2B8",
        shadowPath: "M 60 186 Q 114 202 166 184 L 168 228 L 58 228 Z",
        extraInside: `
          <path d="M 64 160 Q 114 174 164 158 L 168 214 Q 114 226 62 212 Z" fill="#7CC4B2" />
          <path d="M 62 190 Q 114 204 168 188 L 170 222 L 60 222 Z" fill="#529A8A" filter="url(#${p}-gouache)" />
          ${jellyBlob(94, 178, 10, 5, "#F2C6F8", -14, 0.85, p)}
        `,
        strokeLight: "#6A8C84", stroke: "#325852",
      })}

      <!-- Happy curious face leaning toward poster -->
      <g filter="url(#${p}-crayon-fine)">
        <ellipse cx="118" cy="126" rx="4.6" ry="7.4" fill="#D58A20" />
        <ellipse cx="138" cy="125" rx="4.6" ry="7.4" fill="#D58A20" />
        <ellipse cx="106" cy="137" rx="6" ry="3.4" fill="#F5AC96" opacity="0.72" />
        <path d="M 140 132 C 151 128, 162 132, 161 139 C 159 145, 146 146, 138 142 Z" fill="#F1B836" stroke="#965D18" stroke-width="3.8" stroke-linejoin="round" />
      </g>

      <!-- Coral-rimmed magnifying glass held up cheerfully to inspect the poster -->
      <g class="xx-lens">
        <path d="M 152 174 L 180 156" stroke="#7A3628" stroke-width="10.5" stroke-linecap="round" filter="url(#${p}-crayon-fine)" />
        <path d="M 152 174 L 180 156" stroke="#E5984C" stroke-width="4.2" stroke-linecap="round" />
        <circle cx="204" cy="140" r="24" fill="#FFF8E8" fill-opacity="0.65" stroke="#DE5D64" stroke-width="6.4" filter="url(#${p}-crayon)" />
        ${jellyBlob(196, 130, 8, 4.5, "#FFFFFF", -30, 0.94, p)}
        ${jellyBlob(212, 150, 5.5, 3, "#C6F0F8", -20, 0.85, p)}
      </g>
    </g>
  </svg>`;
}

export const XIAXUE_LOOK_CARDS: XiaxueLookCard[] = [
  {
    id: "look-at",
    word: "look at",
    ipa: "/lʊk æt/",
    zh: "看向",
    tip: "伸出小翅膀直指过去，视线锁定枝头的蓝莓小鸟。",
    scene: "看向小鸟：背带裤小鸭抬手一指，专注盯着枝头发光的蓝莓小鸟",
    buildSvg: buildLookAt,
  },
  {
    id: "look-for",
    word: "look for",
    ipa: "/lʊk fɔː(r)/",
    zh: "寻找",
    tip: "带着问号举起放大镜照向木凳底下，寻找闪亮的金钥匙。",
    scene: "寻找钥匙：柿子帽侦探鸭举着薄荷绿放大镜，在木凳下找到发光金钥匙",
    buildSvg: buildLookFor,
  },
  {
    id: "look-up-dict",
    word: "look up",
    ipa: "/lʊk ʌp/",
    zh: "查阅",
    tip: "戴上黄铜眼镜翻开厚厚的 A–Z 词典，用荧光条高亮查到的词。",
    scene: "查阅词典：学者猫头鹰戴圆眼镜翻开 A–Z 词典，黄色荧光条高亮词条",
    buildSvg: buildLookUpDict,
  },
  {
    id: "look-up-sky",
    word: "look up",
    ipa: "/lʊk ʌp/",
    zh: "抬头看",
    tip: "把整个小脑袋高高仰起来，顺着风筝线望向云朵里的草莓风筝。",
    scene: "抬头看风筝：芥末黄雨衣小鸭高高仰头，拉着草莓风筝飞向云端",
    buildSvg: buildLookUpSky,
  },
  {
    id: "look-after",
    word: "look after",
    ipa: "/lʊk ˈɑːftə(r)/",
    zh: "照顾",
    tip: "撑起大大的圆点黄伞，温柔护住伞下番茄窝里的小鸡。",
    scene: "细心照顾：绿绒帽大鸭撑着圆点黄伞，在雨中护住番茄窝里的瞌睡小鸡",
    buildSvg: buildLookAfter,
  },
  {
    id: "look-like",
    word: "look like",
    ipa: "/lʊk laɪk/",
    zh: "看起来像",
    tip: "奶油小狗和蜂蜜泰迪熊排排坐，头顶浮出 ≈ 徽章，长得太像了！",
    scene: "长得真像：奶油小狗与蜂蜜小熊并排坐在一起，中间亮起 ≈ 相似徽章",
    buildSvg: buildLookLike,
  },
  {
    id: "look-out",
    word: "look out",
    ipa: "/lʊk aʊt/",
    zh: "小心！",
    tip: "猛地刹车后仰、举起双翅，前方香蕉皮亮起抖动的 ! 警示牌。",
    scene: "小心脚下：红卫衣小鸭急刹车后仰大喊，前方香蕉皮上方亮起黄色警示牌",
    buildSvg: buildLookOut,
  },
  {
    id: "look-through",
    word: "look through",
    ipa: "/lʊk θruː/",
    zh: "翻看 / 浏览",
    tip: "捧着厚厚相册，书页哗啦啦往后翻过，目光快速扫览。",
    scene: "快速翻看：薄荷毛衣小熊捧着厚画册，中间书页翻飞、目光快速扫过",
    buildSvg: buildLookThrough,
  },
  {
    id: "look-up-to",
    word: "look up to",
    ipa: "/lʊk ʌp tuː/",
    zh: "敬佩 / 仰望",
    tip: "小小只的萌鸭冒出金色星星眼，仰望戴皇冠披风的高大猫头鹰榜样。",
    scene: "敬佩榜样：小奶油鸭亮起金色星星眼，仰望身旁戴皇冠星章的高大猫头鹰",
    buildSvg: buildLookUpTo,
  },
  {
    id: "look-over",
    word: "look over",
    ipa: "/lʊk ˈəʊvə(r)/",
    zh: "检查",
    tip: "戴上眼镜拿红铅笔逐条核对画板，依次打上 3 个饱满绿勾。",
    scene: "仔细检查：森林绿眼镜小熊拿着红铅笔核对夹板，纸面亮起三个绿勾",
    buildSvg: buildLookOver,
  },
  {
    id: "look-forward-to",
    word: "look forward to",
    ipa: "/lʊk ˈfɔːwəd tuː/",
    zh: "期待",
    tip: "系着红围巾的小兔伸手欢快蹦跳，满眼期待 BIG DAY 圈出的星星日。",
    scene: "满怀期待：红围巾粉兔朝画着星星圈的 BIG DAY 日历欢快招手蹦跳",
    buildSvg: buildLookForwardTo,
  },
  {
    id: "have-a-look",
    word: "have a look",
    ipa: "/hæv ə lʊk/",
    zh: "看一看",
    tip: "好奇地探身凑近画架，举起珊瑚红放大镜瞧一瞧画里的秘密。",
    scene: "凑近看一看：薄荷毛衣小鸭举着珊瑚红放大镜，好奇凑近画架看小海报",
    buildSvg: buildHaveALook,
  },
];
