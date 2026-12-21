/* ============================================================================
   Verb Motion Engine V3 — Designer-Vinyl 2-Part Articulated Toy Rig
   100% Pure Code Canvas2D · Real 2-Bone IK · Hue-Shifted Cel Shading · Zero Diffusion
   ============================================================================ */
(function (global) {
  const VM = (global.VerbMotion = global.VerbMotion || {});
  VM.registry = VM.registry || {};

  // ---- Math & Kinematics ----
  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeInOutSine = (t) => -(Math.cos(Math.PI * clamp(t, 0, 1)) - 1) / 2;

  // Real 2-Bone Analytic IK Solver (finally wired up!)
  function solve2BoneIK(sx, sy, tx, ty, l1, l2, bendDir) {
    const dx = tx - sx;
    const dy = ty - sy;
    const maxD = (l1 + l2) * 0.995;
    const minD = Math.abs(l1 - l2) + 0.001;
    const d = clamp(Math.hypot(dx, dy), minD, maxD);
    const baseA = Math.atan2(dy, dx);
    const cosA = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
    const angleA = Math.acos(cosA);
    const jointA = baseA + (bendDir >= 0 ? 1 : -1) * angleA;
    const jx = sx + Math.cos(jointA) * l1;
    const jy = sy + Math.sin(jointA) * l1;
    const ex = sx + (dx / (Math.hypot(dx, dy) || 1)) * d;
    const ey = sy + (dy / (Math.hypot(dx, dy) || 1)) * d;
    return { jx, jy, ex, ey };
  }

  VM.math = { clamp, lerp, smoothstep, easeOutCubic, easeInOutSine, solve2BoneIK };

  // ---- Color Utilities (Hue-Shifted Cel Shading — Never Muddy Blackening!) ----
  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }
  function rgbToHex(r, g, b) {
    const c = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
    return "#" + c(r) + c(g) + c(b);
  }
  function celShade(hex, amount = 0.16) {
    // Shift slightly cooler/deeper (purple-blue shadow tint) for vibrant toy cel look
    const [r, g, b] = hexToRgb(hex);
    const sr = r * (1 - amount * 1.15);
    const sg = g * (1 - amount * 1.05);
    const sb = b * (1 - amount * 0.72) + 12 * amount;
    return rgbToHex(sr, sg, sb);
  }
  function celTint(hex, amount = 0.25) {
    const [r, g, b] = hexToRgb(hex);
    return rgbToHex(r + (255 - r) * amount, g + (255 - g) * amount, b + (255 - b) * amount);
  }

  const INK = "#1E1B18";

  // ---- Ground & Environment Primitives ----
  function drawGround(ctx, w, h, groundY, opts = {}) {
    const pad = w * 0.08;
    ctx.save();
    ctx.strokeStyle = opts.color || "#DDD2BE";
    ctx.lineWidth = Math.max(2, h * 0.014);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pad, groundY);
    ctx.lineTo(w - pad, groundY);
    ctx.stroke();

    // Subtle scrolling ground ticks for treadmill motion feel
    if (opts.scroll !== undefined) {
      const span = w - pad * 2;
      const spacing = span / 5;
      const off = ((opts.scroll % 1) + 1) % 1;
      ctx.strokeStyle = "#E6DCC9";
      ctx.lineWidth = Math.max(1.5, h * 0.01);
      for (let i = 0; i < 6; i++) {
        const tx = pad + ((i - off) * spacing + span) % span;
        if (tx > pad + 6 && tx < w - pad - 6) {
          ctx.beginPath();
          ctx.moveTo(tx, groundY + 5);
          ctx.lineTo(tx + 8, groundY + 5);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function drawShadow(ctx, cx, groundY, rx, alpha = 0.14) {
    if (rx <= 1) return;
    ctx.save();
    ctx.fillStyle = `rgba(30, 27, 24, ${clamp(alpha, 0.03, 0.28)})`;
    ctx.beginPath();
    ctx.ellipse(cx, groundY + 1.5, rx, Math.max(2.5, rx * 0.22), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---- Smooth Bezier Limb + Sneaker + Mitten Hand ----
  function drawCurvedLimb(ctx, sx, sy, jx, jy, ex, ey, thickness, fillCol, inkW) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    // Outer ink
    ctx.strokeStyle = INK;
    ctx.lineWidth = thickness + inkW * 2;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(jx, jy, ex, ey);
    ctx.stroke();
    // Inner fill
    ctx.strokeStyle = fillCol;
    ctx.lineWidth = thickness;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(jx, jy, ex, ey);
    ctx.stroke();
    ctx.restore();
  }

  function drawSneaker(ctx, fx, fy, angle, facing, shoeCol, s, inkW) {
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(angle);
    const dir = facing >= 0 ? 1 : -1;
    const len = 10.4 * s;
    const h = 5.4 * s;
    const soleH = 2.4 * s;

    // Shoe upper silhouette (flat bottom sole!)
    ctx.beginPath();
    ctx.moveTo(-dir * 4.2 * s, 0);
    ctx.lineTo(dir * (len - 4.2 * s), 0);
    ctx.quadraticCurveTo(dir * (len - 2.2 * s), -h * 0.85, dir * (len * 0.35), -h * 0.95);
    ctx.quadraticCurveTo(-dir * 3.5 * s, -h * 1.1, -dir * 4.5 * s, -h * 0.35);
    ctx.closePath();

    ctx.fillStyle = shoeCol;
    ctx.fill();

    // Crisp white midsole stripe
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(-len, -soleH, len * 2.2, soleH + 2);
    // Toe cap highlight
    ctx.fillStyle = celTint(shoeCol, 0.28);
    ctx.beginPath();
    ctx.arc(dir * (len * 0.3), -h * 0.6, 2.5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.restore();
  }

  function drawMitten(ctx, hx, hy, col, s, inkW) {
    ctx.save();
    ctx.fillStyle = col;
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.beginPath();
    ctx.arc(hx, hy, 4.0 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // ---- Expressive Cartoon Face (Crisp, High-Contrast, Cute Vinyl Toy) ----
  function drawToyFace(ctx, hx, hy, rx, ry, facing, expr, s, inkW, skinCol) {
    ctx.save();
    const dir = facing >= 0 ? 1 : -1;
    // Slight 3/4 turn offset toward facing direction
    const fx = hx + dir * rx * 0.22;
    const fy = hy + ry * 0.06;
    const eyeSpan = rx * 0.44;
    const lx = fx - eyeSpan * 0.56;
    const rxE = fx + eyeSpan * 0.56;
    const ey = fy - ry * 0.08;

    // Rosy cheeks
    ctx.fillStyle = "rgba(255, 107, 107, 0.34)";
    ctx.beginPath();
    ctx.ellipse(lx - 2.6 * s, ey + 4.4 * s, 3.2 * s, 1.9 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(rxE + 2.6 * s, ey + 4.4 * s, 3.2 * s, 1.9 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    const drawGlossEye = (ex, eyPos, r = 2.6 * s, lookDx = dir * 0.55 * s, lookDy = 0) => {
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.ellipse(ex + lookDx, eyPos + lookDy, r * 0.88, r * 1.08, 0, 0, Math.PI * 2);
      ctx.fill();
      // Big crisp white catchlight
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(ex + lookDx - r * 0.26, eyPos + lookDy - r * 0.32, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
    };

    ctx.strokeStyle = INK;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (expr === "sleepy") {
      ctx.lineWidth = Math.max(1.8, 2.0 * s);
      for (const ex of [lx, rxE]) {
        ctx.beginPath();
        ctx.arc(ex, ey + 0.8 * s, 2.6 * s, 0.12 * Math.PI, 0.88 * Math.PI);
        ctx.stroke();
      }
      // Small yawning "o" mouth
      ctx.fillStyle = "#FF7675";
      ctx.beginPath();
      ctx.ellipse(fx, fy + 4.2 * s, 2.1 * s, 2.5 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = Math.max(1.5, 1.6 * s);
      ctx.stroke();
    } else if (expr === "chill") {
      ctx.lineWidth = Math.max(1.9, 2.1 * s);
      for (const ex of [lx, rxE]) {
        ctx.beginPath();
        ctx.arc(ex, ey + 1.4 * s, 2.6 * s, 1.15 * Math.PI, 1.85 * Math.PI);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(fx, fy + 2.8 * s, 3.0 * s, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else if (expr === "determined" || expr === "fierce") {
      drawGlossEye(lx, ey + 0.4 * s, 2.45 * s);
      drawGlossEye(rxE, ey + 0.4 * s, 2.45 * s);
      // Bold angled eyebrows
      ctx.lineWidth = Math.max(2.0, 2.2 * s);
      ctx.beginPath();
      ctx.moveTo(lx - 2.6 * s, ey - 3.6 * s);
      ctx.lineTo(lx + 2.4 * s, ey - 1.8 * s);
      ctx.moveTo(rxE + 2.6 * s, ey - 3.6 * s);
      ctx.lineTo(rxE - 2.4 * s, ey - 1.8 * s);
      ctx.stroke();
      if (expr === "fierce") {
        // Grit / shout mouth
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.roundRect(fx - 3.4 * s, fy + 2.5 * s, 6.8 * s, 3.6 * s, 1.6 * s);
        ctx.fill();
        ctx.lineWidth = Math.max(1.6, 1.7 * s);
        ctx.stroke();
      } else {
        ctx.lineWidth = Math.max(1.8, 2.0 * s);
        ctx.beginPath();
        ctx.moveTo(fx - 2.8 * s, fy + 4.4 * s);
        ctx.quadraticCurveTo(fx, fy + 3.2 * s, fx + 3.0 * s, fy + 4.4 * s);
        ctx.stroke();
      }
    } else if (expr === "joy") {
      drawGlossEye(lx, ey, 2.65 * s);
      drawGlossEye(rxE, ey, 2.65 * s);
      // Open happy D-smile
      ctx.fillStyle = "#FF6B6B";
      ctx.beginPath();
      ctx.arc(fx, fy + 2.2 * s, 3.8 * s, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = Math.max(1.6, 1.8 * s);
      ctx.stroke();
    } else if (expr === "wince") {
      // > < or squinted pained eyes (for limp)
      ctx.lineWidth = Math.max(1.9, 2.0 * s);
      ctx.beginPath();
      ctx.moveTo(lx - 2.2 * s, ey - 1.6 * s);
      ctx.lineTo(lx + 1.8 * s, ey);
      ctx.lineTo(lx - 2.2 * s, ey + 1.6 * s);
      ctx.moveTo(rxE + 2.2 * s, ey - 1.6 * s);
      ctx.lineTo(rxE - 1.8 * s, ey);
      ctx.lineTo(rxE + 2.2 * s, ey + 1.6 * s);
      ctx.stroke();
      // Wavy mouth
      ctx.beginPath();
      ctx.moveTo(fx - 3.2 * s, fy + 4.4 * s);
      ctx.quadraticCurveTo(fx - 1.0 * s, fy + 2.8 * s, fx + 0.5 * s, fy + 4.4 * s);
      ctx.quadraticCurveTo(fx + 2.0 * s, fy + 5.6 * s, fx + 3.4 * s, fy + 4.0 * s);
      ctx.stroke();
    } else if (expr === "sneaky") {
      // Sideways darting eyes with white sclera!
      for (const ex of [lx, rxE]) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.ellipse(ex, ey, 3.2 * s, 2.5 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = Math.max(1.5, 1.6 * s);
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(ex - dir * 1.1 * s, ey, 1.5 * s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = Math.max(1.7, 1.8 * s);
      ctx.beginPath();
      ctx.moveTo(fx - 2.5 * s, fy + 4.2 * s);
      ctx.quadraticCurveTo(fx, fy + 5.2 * s, fx + 3.2 * s, fy + 3.4 * s);
      ctx.stroke();
    } else if (expr === "surprise") {
      drawGlossEye(lx, ey, 2.85 * s);
      drawGlossEye(rxE, ey, 2.85 * s);
      ctx.lineWidth = Math.max(1.6, 1.8 * s);
      ctx.beginPath();
      ctx.arc(lx, ey - 4.2 * s, 2.5 * s, 1.2 * Math.PI, 1.8 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rxE, ey - 4.2 * s, 2.5 * s, 1.2 * Math.PI, 1.8 * Math.PI);
      ctx.stroke();
      ctx.fillStyle = "#FF6B6B";
      ctx.beginPath();
      ctx.ellipse(fx, fy + 4.0 * s, 2.3 * s, 2.9 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Default cheerful smile
      drawGlossEye(lx, ey, 2.55 * s);
      drawGlossEye(rxE, ey, 2.55 * s);
      ctx.lineWidth = Math.max(1.8, 2.0 * s);
      ctx.beginPath();
      ctx.arc(fx, fy + 2.5 * s, 3.2 * s, 0.14 * Math.PI, 0.86 * Math.PI);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---- Headwear & Hair / Mascot Toppers ----
  function drawHat(ctx, hx, hy, rx, ry, facing, hat, accentCol, s, inkW, t) {
    if (!hat || hat === "none") return;
    const dir = facing >= 0 ? 1 : -1;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    if (hat === "cap") {
      // Sporty baseball cap
      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.arc(0, -ry * 0.28, rx * 0.96, Math.PI * 1.05, Math.PI * 1.95);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Visor brim
      ctx.fillStyle = celShade(accentCol, 0.18);
      ctx.beginPath();
      ctx.ellipse(dir * rx * 0.58, -ry * 0.32, rx * 0.62, ry * 0.22, dir * 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Top button
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(0, -ry * 1.24, 2.3 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (hat === "shako") {
      // Toy soldier tall marching hat with gold star!
      ctx.fillStyle = "#1E293B";
      ctx.beginPath();
      ctx.roundRect(-rx * 0.78, -ry * 1.65, rx * 1.56, ry * 1.25, 4 * s);
      ctx.fill();
      ctx.stroke();
      // Red band + gold visor
      ctx.fillStyle = "#EF4444";
      ctx.fillRect(-rx * 0.74, -ry * 0.72, rx * 1.48, ry * 0.28);
      ctx.strokeRect(-rx * 0.74, -ry * 0.72, rx * 1.48, ry * 0.28);
      ctx.fillStyle = "#FBBF24";
      ctx.beginPath();
      ctx.ellipse(dir * rx * 0.45, -ry * 0.44, rx * 0.58, ry * 0.17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Gold star emblem
      drawStarShape(ctx, dir * rx * 0.15, -ry * 1.15, 4.5 * s, 2.0 * s, "#FFD43B", inkW * 0.65);
    } else if (hat === "tophat") {
      // Dapper stride top hat
      ctx.fillStyle = "#2B2440";
      ctx.beginPath();
      ctx.roundRect(-rx * 0.68, -ry * 1.78, rx * 1.36, ry * 1.35, 3 * s);
      ctx.fill();
      ctx.stroke();
      // Gold silk ribbon
      ctx.fillStyle = "#F59E0B";
      ctx.fillRect(-rx * 0.66, -ry * 0.72, rx * 1.32, ry * 0.25);
      // Wide brim
      ctx.fillStyle = "#2B2440";
      ctx.beginPath();
      ctx.ellipse(0, -ry * 0.44, rx * 1.12, ry * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (hat === "nightcap") {
      // Sleepy droopy nightcap with swinging pom-pom
      const wag = Math.sin((t || 0) * Math.PI * 2) * 3.0 * s;
      ctx.fillStyle = "#6366F1";
      ctx.beginPath();
      ctx.moveTo(-rx * 0.92, -ry * 0.35);
      ctx.quadraticCurveTo(-dir * rx * 0.2, -ry * 1.75, -dir * rx * 1.25, -ry * 0.92 + wag);
      ctx.quadraticCurveTo(-dir * rx * 0.6, -ry * 0.65, rx * 0.88, -ry * 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // White fluffy cuff
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(-rx * 0.96, -ry * 0.56, rx * 1.92, ry * 0.34, 6 * s);
      ctx.fill();
      ctx.stroke();
      // Pom-pom
      ctx.beginPath();
      ctx.arc(-dir * rx * 1.32, -ry * 0.86 + wag, 4.4 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (hat === "beret") {
      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.ellipse(-dir * rx * 0.1, -ry * 0.72, rx * 1.04, ry * 0.48, -dir * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-dir * rx * 0.1, -ry * 1.18);
      ctx.lineTo(-dir * rx * 0.24, -ry * 1.44);
      ctx.stroke();
    } else if (hat === "bandage") {
      // Head bandage wrap + red cross
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(-rx * 0.96, -ry * 0.88, rx * 1.92, ry * 0.42, 5 * s);
      ctx.fill();
      ctx.stroke();
      // Small red cross
      ctx.fillStyle = "#EF4444";
      ctx.fillRect(dir * rx * 0.25 - 1.3 * s, -ry * 0.80, 2.6 * s, 6.2 * s);
      ctx.fillRect(dir * rx * 0.25 - 3.1 * s, -ry * 0.80 + 1.8 * s, 6.2 * s, 2.6 * s);
    } else if (hat === "sprout") {
      // Joyful bouncing leaf sprout
      const bob = Math.sin((t || 0) * Math.PI * 4) * 0.18;
      ctx.beginPath();
      ctx.moveTo(0, -ry * 0.92);
      ctx.quadraticCurveTo(2 * s, -ry * 1.45, 0, -ry * 1.55);
      ctx.stroke();
      ctx.fillStyle = "#22C55E";
      ctx.save();
      ctx.translate(0, -ry * 1.48);
      ctx.rotate(-0.45 + bob);
      ctx.beginPath();
      ctx.ellipse(-5.2 * s, 0, 5.8 * s, 3.0 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.rotate(0.9 - bob * 1.8);
      ctx.beginPath();
      ctx.ellipse(5.2 * s, 0, 5.8 * s, 3.0 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (hat === "headband") {
      // Athletic headband with trailing dual ribbons!
      const flutter = Math.sin((t || 0) * Math.PI * 8) * 3.5 * s;
      // Trailing ribbons behind head
      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.moveTo(-dir * rx * 0.88, -ry * 0.48);
      ctx.quadraticCurveTo(-dir * rx * 1.55, -ry * 0.65 + flutter, -dir * rx * 2.15, -ry * 0.42 - flutter * 0.6);
      ctx.lineTo(-dir * rx * 2.0, -ry * 0.16 - flutter * 0.5);
      ctx.quadraticCurveTo(-dir * rx * 1.45, -ry * 0.35 + flutter * 0.5, -dir * rx * 0.88, -ry * 0.24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Band across forehead
      ctx.beginPath();
      ctx.roundRect(-rx * 0.98, -ry * 0.68, rx * 1.96, ry * 0.32, 4 * s);
      ctx.fill();
      ctx.stroke();
    } else if (hat === "beanie") {
      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.arc(0, -ry * 0.3, rx * 0.95, Math.PI, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = celTint(accentCol, 0.32);
      ctx.beginPath();
      ctx.roundRect(-rx * 1.0, -ry * 0.46, rx * 2.0, ry * 0.30, 5 * s);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.arc(0, -ry * 1.32, 3.8 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (hat === "helmet") {
      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.arc(0, -ry * 0.16, rx * 1.04, Math.PI * 0.96, Math.PI * 2.04);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Racing stripe
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(-2.5 * s, -ry * 1.18, 5 * s, ry * 0.9);
      ctx.strokeRect(-2.5 * s, -ry * 1.18, 5 * s, ry * 0.9);
    } else if (hat === "hairTuft") {
      // Cute sculpted cartoon hair tuft
      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.78, -ry * 0.45);
      ctx.quadraticCurveTo(-rx * 0.45, -ry * 1.32, 0, -ry * 1.16);
      ctx.quadraticCurveTo(rx * 0.42, -ry * 1.42, rx * 0.78, -ry * 0.55);
      ctx.quadraticCurveTo(rx * 0.25, -ry * 0.72, 0, -ry * 0.62);
      ctx.quadraticCurveTo(-rx * 0.35, -ry * 0.78, -rx * 0.78, -ry * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawStarShape(ctx, cx, cy, outerR, innerR, fill, inkW) {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (inkW > 0) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = inkW;
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---- Crisp Outlined Comic FX ----
  function drawZzz(ctx, x, y, s, t) {
    ctx.save();
    ctx.font = `900 ${Math.round(13 * s)}px "Inter", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < 3; i++) {
      const ph = ((t + i * 0.33) % 1);
      const zx = x + ph * 14 * s + i * 5 * s;
      const zy = y - ph * 18 * s;
      const sc = 0.65 + ph * 0.5;
      const alpha = ph < 0.2 ? ph / 0.2 : ph > 0.8 ? (1 - ph) / 0.2 : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(zx, zy);
      ctx.scale(sc, sc);
      ctx.lineWidth = 3.2 * s;
      ctx.strokeStyle = INK;
      ctx.strokeText("Z", 0, 0);
      ctx.fillStyle = "#A78BFA";
      ctx.fillText("Z", 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawMusicNotes(ctx, x, y, s, t) {
    ctx.save();
    const notes = ["♪", "♫"];
    for (let i = 0; i < 2; i++) {
      const ph = (t + i * 0.5) % 1;
      const nx = x + i * 11 * s + Math.sin(ph * Math.PI * 2) * 3 * s;
      const ny = y - ph * 18 * s;
      const alpha = ph < 0.2 ? ph / 0.2 : ph > 0.8 ? (1 - ph) / 0.2 : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `900 ${Math.round(15 * s)}px sans-serif`;
      ctx.lineWidth = 3 * s;
      ctx.strokeStyle = INK;
      ctx.strokeText(notes[i], nx, ny);
      ctx.fillStyle = i === 0 ? "#FFD43B" : "#FF6B4A";
      ctx.fillText(notes[i], nx, ny);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawSweatDrop(ctx, x, y, s, t) {
    const dy = (t % 1) * 7 * s;
    ctx.save();
    ctx.translate(x, y + dy);
    ctx.fillStyle = "#38BDF8";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8 * s;
    ctx.beginPath();
    ctx.moveTo(0, -4.5 * s);
    ctx.quadraticCurveTo(4 * s, 1 * s, 0, 4.5 * s);
    ctx.quadraticCurveTo(-4 * s, 1 * s, 0, -4.5 * s);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawSpeedLines(ctx, x, y, s, t, count = 3, col = "#FF6B4A") {
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineCap = "round";
    for (let i = 0; i < count; i++) {
      const ph = (t * 2 + i * 0.37) % 1;
      const lx = x - ph * 18 * s;
      const ly = y + (i - (count - 1) / 2) * 9 * s;
      const len = (14 + (i % 2) * 7) * s;
      ctx.globalAlpha = (1 - ph) * 0.85;
      ctx.lineWidth = 2.6 * s;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx - len, ly);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawImpactBurst(ctx, x, y, r, s, col = "#FF6B4A") {
    if (r <= 1) return;
    ctx.save();
    drawStarShape(ctx, x, y, r * s, r * 0.45 * s, "#FFD43B", 2.2 * s);
    drawStarShape(ctx, x, y, r * 0.55 * s, r * 0.25 * s, col, 0);
    ctx.restore();
  }

  function drawMotionArc(ctx, pts, col = "#FF6B4A", s = 1) {
    if (!pts || pts.length < 2) return;
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = 3.0 * s;
    ctx.lineCap = "round";
    ctx.setLineDash([5 * s, 5 * s]);
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
    ctx.restore();
  }

  // ---- V4 UNIFIED-CONTOUR ARTICULATED CHIBI CHARACTER RIG ----
  // Articulated 2-segment tapered limb (true elbow/knee joint, NOT a soggy Bezier noodle!)
  function traceTaperedSegment(ctx, x0, y0, x1, y1, r0, r1) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 0.001;
    const nx = -dy / len;
    const ny = dx / len;
    const a = Math.atan2(dy, dx);
    ctx.beginPath();
    ctx.arc(x0, y0, r0, a + Math.PI / 2, a - Math.PI / 2, false);
    ctx.arc(x1, y1, r1, a - Math.PI / 2, a + Math.PI / 2, false);
    ctx.closePath();
  }

  function drawArticulatedLimbInk(ctx, limb, rTop, rMid, rBot, inkW) {
    ctx.save();
    ctx.fillStyle = INK;
    traceTaperedSegment(ctx, limb.sx, limb.sy, limb.jx, limb.jy, rTop + inkW, rMid + inkW);
    ctx.fill();
    traceTaperedSegment(ctx, limb.jx, limb.jy, limb.ex, limb.ey, rMid + inkW, rBot + inkW);
    ctx.fill();
    ctx.restore();
  }

  function drawArticulatedLimbFill(ctx, limb, rTop, rMid, rBot, upperCol, lowerCol, creaseInkW) {
    ctx.save();
    // Upper segment (thigh or upper sleeve)
    traceTaperedSegment(ctx, limb.sx, limb.sy, limb.jx, limb.jy, rTop, rMid);
    ctx.fillStyle = upperCol;
    ctx.fill();
    // Lower segment (shin or forearm)
    traceTaperedSegment(ctx, limb.jx, limb.jy, limb.ex, limb.ey, rMid * 0.96, rBot);
    ctx.fillStyle = lowerCol;
    ctx.fill();

    // Subtle crisp interior crease ONLY on the forearm/lower half (never cutting across shoulder/hip socket!)
    if (creaseInkW > 0) {
      ctx.strokeStyle = "rgba(30, 27, 24, 0.32)";
      ctx.lineWidth = creaseInkW;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(limb.jx, limb.jy);
      ctx.lineTo(limb.ex, limb.ey);
      // Tiny elbow/knee fold tick
      const mx = lerp(limb.sx, limb.jx, 0.65);
      const my = lerp(limb.sy, limb.jy, 0.65);
      ctx.moveTo(mx, my);
      ctx.lineTo(limb.jx, limb.jy);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSneakerInk(ctx, fx, fy, angle, facing, s, inkW) {
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(angle);
    const dir = facing >= 0 ? 1 : -1;
    const len = 10.2 * s;
    const h = 5.2 * s;
    ctx.beginPath();
    ctx.moveTo(-dir * 4.0 * s, 0);
    ctx.lineTo(dir * (len - 4.0 * s), 0);
    ctx.quadraticCurveTo(dir * (len - 2.0 * s), -h * 0.85, dir * (len * 0.35), -h * 0.95);
    ctx.quadraticCurveTo(-dir * 3.4 * s, -h * 1.08, -dir * 4.4 * s, -h * 0.35);
    ctx.closePath();
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW * 2.0;
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.fill();
    ctx.restore();
  }

  function drawMittenInk(ctx, hx, hy, s, inkW) {
    ctx.save();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(hx, hy, 3.8 * s + inkW, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMittenFill(ctx, hx, hy, col, s) {
    ctx.save();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(hx, hy, 3.8 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawToyRig(ctx, cfg) {
    const s = cfg.s || 1;
    const facing = cfg.facing === -1 ? -1 : 1;
    const inkW = Math.max(2.0, 2.55 * s);
    const lean = cfg.lean || 0;
    const squash = cfg.squash || 1;
    const sx = 1 / Math.sqrt(squash);
    const sy = squash;
    const skin = cfg.skin || {};
    const pose = cfg.pose || {};
    const t = cfg.t || 0;

    const outfitCol = skin.outfit || "#2F80ED";
    const accentCol = skin.accent || "#FFD43B";
    const skinCol = skin.skinCol || "#FFE4C9";
    const pantsCol = skin.pants || "#2D3748";
    const shoeCol = skin.shoe || "#FF5A5F";
    const sleeveCol = skin.sleeve || outfitCol;

    const torsoH = 20.5 * s * sy;
    const hipX = cfg.cx;
    const hipY = cfg.hipY - 3.6 * s;

    const sinL = Math.sin(lean);
    const cosL = Math.cos(lean);
    const rotPt = (lx, ly) => [
      hipX + lx * cosL - ly * sinL,
      hipY + lx * sinL + ly * cosL,
    ];

    // True 3/4 side-view anatomical sockets (NEAR shoulder slightly back, FAR shoulder slightly forward!)
    const [shX, shY] = rotPt(0, -torsoH * 0.78);
    const [neckX, neckY] = rotPt(facing * 0.4 * s, -torsoH * 1.02);
    const headRx = 16.0 * s * sx;
    const headRy = 14.5 * s * sy;
    // Head nestled smoothly onto neck (ZERO floating gap!)
    const [headX, headY] = rotPt(facing * 1.2 * s, -torsoH - headRy * 0.80);

    // Subtle secondary head follow-through
    const headRot = lean * 0.35 + (cfg.headTilt || 0) + Math.sin(t * Math.PI * 2 - 0.5) * 0.03;

    const thighL = 13.6 * s;
    const shinL = 13.2 * s;
    const upperArmL = 10.2 * s;
    const foreArmL = 9.6 * s;

    function computeLimb(ox, oy, l1, l2, a1, a2, target, bendDir) {
      if (target) {
        const ik = solve2BoneIK(ox, oy, target[0], target[1], l1, l2, bendDir);
        return { sx: ox, sy: oy, jx: ik.jx, jy: ik.jy, ex: ik.ex, ey: ik.ey };
      }
      const jx = ox + Math.sin(a1) * l1;
      const jy = oy + Math.cos(a1) * l1;
      const ex = jx + Math.sin(a1 + a2) * l2;
      const ey = jy + Math.cos(a1 + a2) * l2;
      return { sx: ox, sy: oy, jx, jy, ex, ey };
    }

    // Correct 3/4 anatomical socket placement!
    const farHipX = hipX + facing * 2.8 * s;
    const nearHipX = hipX - facing * 1.4 * s;
    const farShX = shX + facing * 4.2 * s;
    const nearShX = shX - facing * 2.2 * s;

    // Knee bends forward (+facing in canvas Y-down => bendDir = -facing); elbow bends backward (+facing)
    const farLeg = computeLimb(
      farHipX, hipY, thighL, shinL,
      pose.lHip || 0, pose.lKnee || 0,
      pose.lFootTarget, -facing
    );
    const nearLeg = computeLimb(
      nearHipX, hipY, thighL, shinL,
      pose.rHip || 0, pose.rKnee || 0,
      pose.rFootTarget, -facing
    );
    const farArm = computeLimb(
      farShX, shY, upperArmL, foreArmL,
      pose.lArm || 0, pose.lElbow || 0,
      pose.lHandTarget, facing
    );
    const nearArm = computeLimb(
      nearShX, shY, upperArmL, foreArmL,
      pose.rArm || 0, pose.rElbow || 0,
      pose.rHandTarget, facing
    );

    const farPants = celShade(pantsCol, 0.22);
    const farSleeve = celShade(sleeveCol, 0.22);
    const farShoe = celShade(shoeCol, 0.18);
    const farSkin = celShade(skinCol, 0.12);

    const topW = 9.8 * s * sx;
    const botW = 12.6 * s * sx;
    const traceTorso = () => {
      ctx.beginPath();
      ctx.moveTo(-topW, -torsoH + 2 * s);
      ctx.quadraticCurveTo(0, -torsoH - 2.5 * s, topW, -torsoH + 2 * s);
      ctx.quadraticCurveTo(botW + 1.5 * s, -torsoH * 0.42, botW, -1.5 * s);
      ctx.quadraticCurveTo(0, 4.8 * s, -botW, -1.5 * s);
      ctx.quadraticCurveTo(-botW - 1.5 * s, -torsoH * 0.42, -topW, -torsoH + 2 * s);
      ctx.closePath();
    };

    // =========================================================================
    // PASS 1: UNIFIED OUTER SILHOUETTE INK (ZERO internal black seams at joints!)
    // =========================================================================
    // 1a. Far arm & far leg ink
    drawArticulatedLimbInk(ctx, farArm, 3.6 * s, 2.9 * s, 2.4 * s, inkW);
    drawMittenInk(ctx, farArm.ex, farArm.ey, s, inkW);
    drawArticulatedLimbInk(ctx, farLeg, 4.6 * s, 3.6 * s, 2.9 * s, inkW);
    drawSneakerInk(ctx, farLeg.ex, farLeg.ey, pose.lFootAngle || 0, facing, s, inkW);

    // 1b. Near leg ink
    drawArticulatedLimbInk(ctx, nearLeg, 4.8 * s, 3.7 * s, 3.0 * s, inkW);
    drawSneakerInk(ctx, nearLeg.ex, nearLeg.ey, pose.rFootAngle || 0, facing, s, inkW);

    // 1c. Pelvis + Torso + Neck ink
    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(lean);
    // Pelvis bridge
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(0, 0.5 * s, botW * 0.86 + inkW, 6.2 * s + inkW, 0, 0, Math.PI * 2);
    ctx.fill();
    // Torso outer ink
    traceTorso();
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW * 2.0;
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.fill();
    // Neck bridge ink
    ctx.beginPath();
    ctx.roundRect(-5.2 * s - inkW, -torsoH - 6.5 * s, 10.4 * s + inkW * 2, 10 * s, 4 * s);
    ctx.fill();
    ctx.restore();

    // 1d. Near arm ink
    drawArticulatedLimbInk(ctx, nearArm, 3.8 * s, 3.0 * s, 2.5 * s, inkW);
    drawMittenInk(ctx, nearArm.ex, nearArm.ey, s, inkW);

    // 1e. Head + Ear ink
    ctx.save();
    ctx.translate(headX, headY);
    ctx.rotate(headRot);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-facing * headRx * 0.90, headRy * 0.08, 3.6 * s + inkW, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 0, headRx + inkW, headRy + inkW, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // =========================================================================
    // PASS 2: SEAMLESS INTERIOR FILLS & CEL SHADING (Cohesive Living Character!)
    // =========================================================================
    // 2a. Far arm + mitten
    drawArticulatedLimbFill(ctx, farArm, 3.8 * s, 3.0 * s, 2.4 * s, farSleeve, farSkin, 0);
    drawMittenFill(ctx, farArm.ex, farArm.ey, farSkin, s);

    // 2b. Far leg + sneaker
    drawArticulatedLimbFill(ctx, farLeg, 4.6 * s, 3.6 * s, 2.9 * s, farPants, farPants, 0);
    drawSneaker(ctx, farLeg.ex, farLeg.ey, pose.lFootAngle || 0, facing, farShoe, s, inkW * 0.55);

    // 2c. Pelvis/shorts cap + Near leg seamlessly merged into hips!
    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(lean);
    ctx.fillStyle = pantsCol;
    ctx.beginPath();
    ctx.ellipse(0, 0.8 * s, botW * 0.84, 5.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawArticulatedLimbFill(ctx, nearLeg, 4.8 * s, 3.7 * s, 3.0 * s, pantsCol, pantsCol, inkW * 0.42);
    drawSneaker(ctx, nearLeg.ex, nearLeg.ey, pose.rFootAngle || 0, facing, shoeCol, s, inkW * 0.55);

    // 2d. Anatomical Neck (connects torso to chin!)
    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(lean);
    ctx.fillStyle = celShade(skinCol, 0.10);
    ctx.beginPath();
    ctx.roundRect(-4.6 * s, -torsoH - 6.0 * s, 9.2 * s, 9.5 * s, 3.5 * s);
    ctx.fill();

    // 2e. Sculpted Hoodie / Shirt Torso (clean interior cel shading, no black wall at shoulder!)
    traceTorso();
    ctx.fillStyle = outfitCol;
    ctx.fill();
    ctx.save();
    ctx.clip();
    // Back/bottom hue-shifted cel shadow
    ctx.fillStyle = celShade(outfitCol, 0.16);
    ctx.beginPath();
    ctx.ellipse(-facing * botW * 0.72, -torsoH * 0.35, botW * 0.82, torsoH * 0.90, 0, 0, Math.PI * 2);
    ctx.fill();
    if (skin.stripe !== false) {
      ctx.fillStyle = accentCol;
      ctx.fillRect(-botW * 1.2, -torsoH * 0.55, botW * 2.4, torsoH * 0.21);
    }
    // Ribbed hem band at waist
    ctx.fillStyle = celShade(outfitCol, 0.22);
    ctx.fillRect(-botW * 1.2, -3.2 * s, botW * 2.4, 7.0 * s);
    ctx.restore();

    // Soft shirt-hem ink line separating shirt from pants
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW * 0.65;
    ctx.beginPath();
    ctx.moveTo(-botW * 0.92, -1.6 * s);
    ctx.quadraticCurveTo(0, 4.2 * s, botW * 0.92, -1.6 * s);
    ctx.stroke();

    // Optional collar / scarf
    if (skin.collar) {
      ctx.fillStyle = accentCol;
      ctx.strokeStyle = INK;
      ctx.lineWidth = inkW * 0.7;
      ctx.beginPath();
      ctx.roundRect(-topW * 0.86, -torsoH - 2.2 * s, topW * 1.72, 4.8 * s, 2.8 * s);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 2f. Near arm — seamlessly blends into shoulder sleeve (NO dark circle across chest!)
    drawArticulatedLimbFill(ctx, nearArm, 4.0 * s, 3.1 * s, 2.5 * s, sleeveCol, skinCol, inkW * 0.55);
    // Soft shoulder-merge patch in outfit color so shoulder flows organically from torso
    ctx.save();
    ctx.fillStyle = sleeveCol;
    ctx.beginPath();
    ctx.arc(nearArm.sx, nearArm.sy, 4.1 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawMittenFill(ctx, nearArm.ex, nearArm.ey, skinCol, s);

    // 2g. Head + Ear + Hair tuft + Face + Headwear
    ctx.save();
    ctx.translate(headX, headY);
    ctx.rotate(headRot);

    // Back ear
    ctx.fillStyle = skinCol;
    ctx.beginPath();
    ctx.arc(-facing * headRx * 0.90, headRy * 0.08, 3.5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = celShade(skinCol, 0.18);
    ctx.beginPath();
    ctx.arc(-facing * headRx * 0.90, headRy * 0.10, 1.5 * s, 0, Math.PI * 2);
    ctx.fill();

    // Head base
    ctx.beginPath();
    ctx.ellipse(0, 0, headRx, headRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = skinCol;
    ctx.fill();

    // Soft cel shadow + top-front warm highlight + forehead bangs tuft
    ctx.save();
    ctx.clip();
    ctx.fillStyle = celShade(skinCol, 0.10);
    ctx.beginPath();
    ctx.ellipse(-facing * headRx * 0.52, headRy * 0.25, headRx * 0.92, headRy * 1.02, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.ellipse(facing * headRx * 0.25, -headRy * 0.56, headRx * 0.42, headRy * 0.22, -facing * 0.25, 0, Math.PI * 2);
    ctx.fill();
    // Subtle dark-brown hairline bangs so character never looks bald under hats!
    ctx.fillStyle = "#3B2A20";
    ctx.beginPath();
    ctx.ellipse(-facing * headRx * 0.15, -headRy * 0.82, headRx * 1.05, headRy * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Crisp chin separation line ONLY along bottom jaw (keeps head & neck crisp without harsh lollipop circle!)
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW * 0.72;
    ctx.beginPath();
    ctx.ellipse(0, 0, headRx, headRy, 0, 0.18 * Math.PI, 0.82 * Math.PI);
    ctx.stroke();

    // Expressive face + headwear
    drawToyFace(ctx, 0, 0, headRx, headRy, facing, skin.expr || "smile", s, inkW, skinCol);
    drawHat(ctx, 0, 0, headRx, headRy, facing, skin.hat, accentCol, s, inkW, t);
    ctx.restore();

    return {
      hipX, hipY, shX, shY, neckX, neckY, headX, headY,
      lFoot: [farLeg.ex, farLeg.ey],
      rFoot: [nearLeg.ex, nearLeg.ey],
      lHand: [farArm.ex, farArm.ey],
      rHand: [nearArm.ex, nearArm.ey],
      farArm, nearArm, farLeg, nearLeg,
    };
  }

  VM.draw = {
    INK,
    celShade,
    celTint,
    drawGround,
    drawShadow,
    drawToyRig,
    drawStarShape,
    drawZzz,
    drawMusicNotes,
    drawSweatDrop,
    drawSpeedLines,
    drawImpactBurst,
    drawMotionArc,
  };
})(window);
