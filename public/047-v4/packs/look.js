/* ============================================================================
   PACK_LOOK (V4.2) — 12 Ways to "Look"
   Unified headroom (s = h/96, groundY = h*0.91), seamless ease-in-hold-out
   loop (zero jump-cut), friendly expressions, and clear 0.5s visual semantics.
   ============================================================================ */
(function (global) {
  const VM = (global.VerbMotion = global.VerbMotion || {});
  const { clamp, lerp } = VM.math;
  const { INK, drawGround, drawShadow, drawToyRig, drawStarShape } = VM.draw;
  const TAU = Math.PI * 2;

  const seg = (t, a, b) => {
    const u = clamp((t - a) / (b - a), 0, 1);
    return u * u * (3 - 2 * u);
  };
  const lerp2 = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];

  function inkRect(ctx, x, y, w, h, fill, lw, r) {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.lineJoin = "round";
    ctx.beginPath();
    if (r) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function inkCircle(ctx, x, y, r, fill, lw) {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function thickLine(ctx, x0, y0, x1, y1, col, wdt) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = INK;
    ctx.lineWidth = wdt + wdt * 0.52;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.strokeStyle = col;
    ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.restore();
  }
  function textLines(ctx, x, y, lines, col, s, size, lh) {
    ctx.save();
    ctx.fillStyle = col;
    ctx.font = "800 " + Math.round(size * s) + 'px "Inter", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    lines.forEach((ln, i) => ctx.fillText(ln, x, y + i * lh * s));
    ctx.restore();
  }
  function drawSparkle(ctx, x, y, r, col, lw) {
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - r, y); ctx.lineTo(x + r, y);
    ctx.moveTo(x, y - r); ctx.lineTo(x, y + r);
    const d = r * 0.58;
    ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d);
    ctx.moveTo(x + d, y - d); ctx.lineTo(x - d, y + d);
    ctx.stroke();
    ctx.restore();
  }
  function drawHeart(ctx, x, y, size, fill, lw) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = fill;
    ctx.strokeStyle = INK;
    ctx.lineWidth = lw;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(0, size * 0.65);
    ctx.bezierCurveTo(-size * 1.15, -size * 0.05, -size * 0.85, -size * 1.05, 0, -size * 0.35);
    ctx.bezierCurveTo(size * 0.85, -size * 1.05, size * 1.15, -size * 0.05, 0, size * 0.65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  /* Short desk segment: clean proportions, leg at the far end only. */
  function drawDeskSeg(ctx, G, x0, x1, topY) {
    const s = G.s;
    inkRect(ctx, x0, topY, x1 - x0, 2.5 * s, "#C98D5F", 2.1 * s, 0.8 * s);
    inkRect(ctx, x1 - 3.4 * s, topY + 2.5 * s, 3.1 * s, G.groundY - topY - 2.5 * s, "#8A5A3B", 2.0 * s, 0.8 * s);
  }

  function drawDog(ctx, x, y, s, flip, earCol) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -1 : 1, 1);
    thickLine(ctx, -8 * s, -6 * s, -13 * s, -13 * s, "#C98D5F", 2.4 * s);
    ctx.fillStyle = "#E8B27D";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.ellipse(0, -8.5 * s, 10.5 * s, 9 * s, 0, 0, TAU);
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-6 * s, -3.5 * s, 5.2 * s, 4 * s, -0.4, 0, TAU); ctx.fill(); ctx.stroke();
    thickLine(ctx, 6 * s, -8.5 * s, 7.5 * s, -1 * s, "#E8B27D", 3.8 * s);
    ctx.fillStyle = "#F2C894";
    ctx.beginPath(); ctx.arc(2.5 * s, -20 * s, 8.5 * s, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(9.5 * s, -17.5 * s, 4.8 * s, 3.7 * s, 0, 0, TAU); ctx.fill(); ctx.stroke();
    inkCircle(ctx, 13.5 * s, -18.8 * s, 1.7 * s, INK, 1.2 * s);
    ctx.fillStyle = earCol;
    ctx.beginPath();
    ctx.ellipse(-2.5 * s, -22 * s, 3.8 * s, 6.8 * s, 0.5, 0, TAU);
    ctx.fill(); ctx.stroke();
    inkCircle(ctx, 5.8 * s, -21.8 * s, 1.6 * s, INK, 1.1 * s);
    ctx.fillStyle = "#FF6B81";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.roundRect(8.5 * s, -14.8 * s, 3 * s, 4.4 * s, 1.4 * s);
    ctx.fill(); ctx.stroke();
    thickLine(ctx, -2.5 * s, -13.2 * s, 8 * s, -14 * s, "#EF4444", 2.0 * s);
    ctx.restore();
  }

  function drawTeddyBear(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1 * s;
    // round ears
    inkCircle(ctx, -6.5 * s, -26 * s, 3.8 * s, "#C98D5F", 2.0 * s);
    inkCircle(ctx, 6.5 * s, -26 * s, 3.8 * s, "#C98D5F", 2.0 * s);
    // sitting legs
    ctx.fillStyle = "#D99B66";
    ctx.beginPath(); ctx.ellipse(-6.5 * s, -3.5 * s, 4.6 * s, 3.5 * s, 0.2, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(6.5 * s, -3.5 * s, 4.6 * s, 3.5 * s, -0.2, 0, TAU); ctx.fill(); ctx.stroke();
    // chubby body
    ctx.fillStyle = "#E8B27D";
    ctx.beginPath(); ctx.ellipse(0, -10 * s, 9.2 * s, 9 * s, 0, 0, TAU); ctx.fill(); ctx.stroke();
    // belly patch
    ctx.fillStyle = "#FCE7C8";
    ctx.beginPath(); ctx.ellipse(0, -9.5 * s, 5.2 * s, 5.4 * s, 0, 0, TAU); ctx.fill();
    // arms
    ctx.fillStyle = "#E8B27D";
    ctx.beginPath(); ctx.ellipse(-9 * s, -12 * s, 3.2 * s, 5.2 * s, 0.45, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(9 * s, -12 * s, 3.2 * s, 5.2 * s, -0.45, 0, TAU); ctx.fill(); ctx.stroke();
    // head
    ctx.fillStyle = "#F2C894";
    ctx.beginPath(); ctx.arc(0, -21 * s, 8.2 * s, 0, TAU); ctx.fill(); ctx.stroke();
    // muzzle
    ctx.fillStyle = "#FCE7C8";
    ctx.beginPath(); ctx.ellipse(0, -18.5 * s, 4.4 * s, 3.4 * s, 0, 0, TAU); ctx.fill(); ctx.stroke();
    inkCircle(ctx, 0, -19.8 * s, 1.5 * s, INK, 1.0 * s);
    inkCircle(ctx, -3.4 * s, -22.5 * s, 1.4 * s, INK, 1.0 * s);
    inkCircle(ctx, 3.4 * s, -22.5 * s, 1.4 * s, INK, 1.0 * s);
    // red bow tie
    thickLine(ctx, -3.5 * s, -14.2 * s, 3.5 * s, -14.2 * s, "#EF4444", 2.2 * s);
    ctx.restore();
  }

  function skinOf(cfg, expr) {
    return Object.assign({}, cfg.skin, { expr: expr || cfg.expr || "smile" });
  }

  /* Generic verb shell with smooth ease-in-hold-ease-out cycle (zero hard jump-cut). */
  function makeVerb(cfg) {
    return {
      word: cfg.word, ipa: cfg.ipa, zh: cfg.zh, tip: cfg.tip, scene: cfg.scene,
      duration: cfg.duration || 2.1,
      render(ctx, w, h, t) {
        const s = h / 96;
        const enter = seg(t, 0.05, 0.40);
        const exit = 1 - seg(t, 0.84, 0.99);
        const e = enter * exit;
        const G = {
          s, w, h, t, e,
          groundY: h * 0.91,
          cx: w * (cfg.cxF || 0.33),
        };
        const P = cfg.pose(G, e, t);
        if (P.cx) G.cx = P.cx;
        const rigScale = P.rigScale || 1;
        const rs = s * rigScale;
        drawGround(ctx, w, h, G.groundY);
        drawShadow(ctx, G.cx, G.groundY, 19 * rs, 0.14);
        if (cfg.back) cfg.back(ctx, G, e, t);
        const farPose = {};
        if (P.farHand) farPose.lHandTarget = P.farHand;
        else { farPose.lArm = cfg.farArm !== undefined ? cfg.farArm : -0.3; farPose.lElbow = -0.25; }
        const hipY = G.groundY - (20 - (P.hipDrop || 0)) * rs;
        drawToyRig(ctx, {
          cx: G.cx, hipY, s: rs, facing: cfg.facing || 1, t,
          lean: P.lean, headTilt: P.headTilt || 0,
          skin: skinOf(cfg, P.expr),
          pose: Object.assign({
            lFootTarget: [G.cx - (P.footSpread || 8) * rs, G.groundY],
            rFootTarget: [G.cx + (P.footSpread || 9) * rs, G.groundY],
            rHandTarget: P.hand,
          }, farPose),
        });
        if (cfg.front) cfg.front(ctx, G, e, P.hand);
      },
    };
  }

  const rest = (G) => [G.cx + 10 * G.s, G.groundY - 27 * G.s];
  const mixHand = (G, e, target) => lerp2(rest(G), target, e);

  VM.PACK_LOOK = {
    id: "look",
    kicker: "VERB MOTION V4.2 · 00 LOOK PACK",
    title: "12 种「看」法 · Ways to Look",
    subtitle: "一眼分清 look at / look for / look up×2 / look after / look like / look out / look through / look up to / look over / look forward to / have a look",
    verbs: [

      /* 1. look at — point at a bright blue bird on a leafy branch with subtle sightline */
      makeVerb({
        word: "look at", ipa: "/lʊk æt/", zh: "看向",
        tip: "手臂直直指过去，眼睛跟着手看向小鸟。",
        scene: "看向小鸟：伸手一指，盯着树枝上的小鸟看",
        skin: { outfit: "#2F80ED", accent: "#FFD43B", pants: "#2B3445", shoe: "#2F80ED", hat: "cap", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.02, -0.08, e), headTilt: lerp(0, -0.26, e),
            hand: mixHand(G, e, [G.cx + 20 * G.s, G.groundY - 46 * G.s]),
            expr: e > 0.35 ? "joy" : "smile",
          };
        },
        front(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const bx = G.cx + 30 * s, by = gy - 50 * s;
          if (e > 0.25) {
            ctx.save();
            ctx.strokeStyle = "rgba(47,128,237,0.5)";
            ctx.lineWidth = 2 * s;
            ctx.setLineDash([3 * s, 3.5 * s]);
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(G.cx + 22 * s, gy - 47 * s);
            ctx.lineTo(bx + 3 * s, by - 9 * s);
            ctx.stroke();
            ctx.restore();
          }
          thickLine(ctx, G.w * 0.99, by + 6 * s, bx + 4 * s, by + 2 * s, "#8A5A3B", 3.0 * s);
          thickLine(ctx, bx + 14 * s, by + 3 * s, bx + 20 * s, by - 5 * s, "#8A5A3B", 2.0 * s);
          ctx.save();
          ctx.fillStyle = "#22C55E"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8 * s;
          [[bx + 22 * s, by - 7 * s, -0.6], [bx + 15 * s, by - 7.5 * s, 0.5], [bx + 26 * s, by - 2.5 * s, -0.2]].forEach(([x, y, a]) => {
            ctx.beginPath(); ctx.ellipse(x, y, 5.2 * s, 2.8 * s, a, 0, TAU); ctx.fill(); ctx.stroke();
          });
          ctx.restore();
          const hop = Math.sin(clamp(e, 0, 1) * Math.PI) * 3.2 * s;
          const cxB = bx + 16 * s, cyB = by - 10 * s - hop;
          ctx.save();
          ctx.translate(cxB, cyB);
          ctx.fillStyle = "#4CC9F0"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2 * s; ctx.lineJoin = "round";
          ctx.beginPath(); ctx.ellipse(0, 0, 12.5 * s, 9.5 * s, -0.22, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#2F80ED";
          ctx.beginPath(); ctx.ellipse(3 * s, 1 * s, 7.5 * s, 5 * s, -0.4, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(10 * s, -1 * s); ctx.lineTo(18.5 * s, -5.5 * s); ctx.lineTo(17.5 * s, 1 * s); ctx.lineTo(11 * s, 4 * s);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#7DD3FC";
          ctx.beginPath(); ctx.arc(-9.5 * s, -7.5 * s, 7 * s, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#F59E0B";
          ctx.beginPath();
          ctx.moveTo(-15.5 * s, -8.5 * s); ctx.lineTo(-20 * s, -6 * s); ctx.lineTo(-15 * s, -4 * s);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          inkCircle(ctx, -11.2 * s, -9.5 * s, 1.5 * s, INK, 1.1 * s);
          ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 1.9 * s; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(-10 * s, -14.2 * s); ctx.quadraticCurveTo(-8 * s, -18 * s, -5 * s, -18.5 * s); ctx.stroke();
          ctx.strokeStyle = INK; ctx.lineWidth = 1.8 * s;
          ctx.beginPath();
          ctx.moveTo(-3.5 * s, 8.5 * s); ctx.lineTo(-3.5 * s, 11.5 * s);
          ctx.moveTo(3.5 * s, 8.5 * s); ctx.lineTo(3.5 * s, 11.5 * s);
          ctx.stroke();
          ctx.restore();
          if (e > 0.45) {
            drawSparkle(ctx, cxB - 18 * s, cyB - 16 * s, 3.6 * s * e, "#F59E0B", 1.8 * s);
          }
        },
      }),

      /* 2. look for — crouch + sweep magnifier under desk with "?" until golden key glints */
      makeVerb({
        word: "look for", ipa: "/lʊk fɔː(r)/", zh: "寻找",
        tip: "弯腰探头往桌下四处找，直到发现藏着的钥匙。",
        scene: "寻找钥匙：弯腰在桌下四处搜寻，找到金钥匙",
        cxF: 0.29,
        skin: { outfit: "#FB923C", accent: "#2F80ED", pants: "#334155", shoe: "#FB923C", hat: "cap" },
        pose(G, e, t) {
          const sweep = Math.sin(t * TAU * 2) * 3.5 * e;
          return {
            lean: lerp(0.04, 0.46, e), headTilt: lerp(0, 0.34, e), hipDrop: lerp(0, 5.5, e), footSpread: lerp(8, 10.5, e),
            hand: mixHand(G, e, [G.cx + (23 + sweep) * G.s, G.groundY - 16 * G.s]),
            expr: e > 0.7 ? "joy" : "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const dx0 = G.cx + 22 * s, dx1 = G.cx + 58 * s, topY = gy - 28 * s;
          drawDeskSeg(ctx, G, dx0, dx1, topY);
          drawShadow(ctx, (dx0 + dx1) / 2, gy, 18 * s, 0.12);
          const kx = G.cx + 34 * s, ky = gy - 4.2 * s;
          const keyVis = 0.45 + 0.55 * e;
          ctx.save();
          ctx.globalAlpha = keyVis;
          ctx.translate(kx, ky);
          ctx.rotate(-0.06);
          ctx.strokeStyle = INK; ctx.lineWidth = 3.2 * s;
          ctx.beginPath(); ctx.arc(0, 0, 5.5 * s, 0, TAU); ctx.stroke();
          ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 1.8 * s;
          ctx.beginPath(); ctx.arc(0, 0, 5.5 * s, 0, TAU); ctx.stroke();
          thickLine(ctx, 4.5 * s, 0, 19 * s, 0, "#F59E0B", 3.0 * s);
          inkRect(ctx, 13.5 * s, 0, 2.8 * s, 4.2 * s, "#F59E0B", 1.6 * s, 0.5 * s);
          inkRect(ctx, 17.8 * s, 0, 2.8 * s, 5.5 * s, "#F59E0B", 1.6 * s, 0.5 * s);
          ctx.restore();
          if (e > 0.65) {
            drawSparkle(ctx, kx + 10 * s, ky - 8 * s, 4.2 * s * ((e - 0.65) / 0.35), "#F59E0B", 1.9 * s);
          }
        },
        front(ctx, G, e, hand) {
          const s = G.s;
          const lx = hand[0] + 7 * s, ly = hand[1] + 2 * s, lr = 7.2 * s;
          thickLine(ctx, hand[0], hand[1], lx - lr * 0.55, ly - lr * 0.2, "#8A5A3B", 2.4 * s);
          ctx.save();
          ctx.fillStyle = "rgba(186,230,253,0.45)";
          ctx.strokeStyle = INK; ctx.lineWidth = 2.4 * s;
          ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.restore();
          if (e > 0.15 && e < 0.85) {
            const qAlpha = Math.sin(clamp((e - 0.15) / 0.7, 0, 1) * Math.PI);
            ctx.save();
            ctx.globalAlpha = qAlpha;
            textLines(ctx, G.cx + 32 * s, G.groundY - 40 * s - qAlpha * 3 * s, ["?"], "#FB923C", s, 11, 10);
            ctx.restore();
          }
        },
      }),

      /* 3. look up (dictionary) — warm focused look into a clear open dictionary with highlight */
      makeVerb({
        word: "look up", ipa: "/lʊk ʌp/", zh: "查阅",
        tip: "低头翻开词典，顺着词条找到要查的词。",
        scene: "查阅词典：打开词典定位词条，眼前一亮",
        cxF: 0.30,
        skin: { outfit: "#10B981", accent: "#FFFFFF", pants: "#1E293B", shoe: "#10B981", hat: "beret", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.04, 0.28, e), headTilt: lerp(0, 0.34, e),
            hand: mixHand(G, e, [G.cx + 28 * G.s, G.groundY - 30 * G.s]),
            expr: e > 0.65 ? "joy" : "smile",
          };
        },
        back(ctx, G, e) {
          drawDeskSeg(ctx, G, G.cx + 15 * G.s, G.cx + 60 * G.s, G.groundY - 24 * G.s);
        },
        front(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const x0 = G.cx + 18 * s, y0 = gy - 44 * s, wdt = 38 * s, hgt = 20 * s;
          const mid = x0 + wdt / 2;
          inkRect(ctx, x0 - 1.5 * s, y0 - 1.2 * s, wdt + 3 * s, hgt + 2.6 * s, "#0F766E", 2.2 * s, 1.8 * s);
          inkRect(ctx, x0, y0, wdt / 2, hgt, "#FFFDF5", 1.9 * s, 1 * s);
          inkRect(ctx, mid, y0, wdt / 2, hgt, "#FFFDF5", 1.9 * s, 1 * s);
          ctx.save();
          ctx.fillStyle = "#EF4444"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4 * s;
          ctx.beginPath();
          ctx.moveTo(mid - 1.6 * s, y0 + hgt);
          ctx.lineTo(mid + 1.6 * s, y0 + hgt);
          ctx.lineTo(mid + 1.6 * s, y0 + hgt + 6 * s);
          ctx.lineTo(mid, y0 + hgt + 4 * s);
          ctx.lineTo(mid - 1.6 * s, y0 + hgt + 6 * s);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
          textLines(ctx, x0 + wdt * 0.25, y0 + 5 * s, ["A–Z"], "#0F766E", s, 5.2, 5);
          ctx.save();
          ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 1.4 * s; ctx.lineCap = "round";
          [10, 13.5, 16.5].forEach((dy) => {
            ctx.beginPath(); ctx.moveTo(x0 + 3 * s, y0 + dy * s); ctx.lineTo(mid - 3 * s, y0 + dy * s); ctx.stroke();
          });
          [5, 9, 13, 16.5].forEach((dy) => {
            ctx.beginPath(); ctx.moveTo(mid + 3 * s, y0 + dy * s); ctx.lineTo(x0 + wdt - 3 * s, y0 + dy * s); ctx.stroke();
          });
          ctx.restore();
          const scanY = y0 + lerp(5, 13, clamp(e * 1.25, 0, 1)) * s;
          if (e > 0.15) {
            ctx.save();
            ctx.fillStyle = "rgba(250, 204, 21, 0.55)";
            ctx.strokeStyle = "#F59E0B";
            ctx.lineWidth = 1.5 * s;
            ctx.beginPath();
            ctx.roundRect(mid + 2.5 * s, scanY - 2 * s, wdt / 2 - 5 * s, 4 * s, 1.4 * s);
            ctx.fill(); ctx.stroke();
            ctx.restore();
          }
          if (e > 0.65) {
            drawSparkle(ctx, x0 + wdt - 4 * s, y0 - 6 * s, 4 * s * ((e - 0.65) / 0.35), "#F59E0B", 1.8 * s);
          }
        },
      }),

      /* 4. look up (sky) — head clearly tilted up watching a kite with plenty of headroom */
      makeVerb({
        word: "look up", ipa: "/lʊk ʌp/", zh: "抬头看",
        tip: "仰起头往天上看，风筝高高飘在空中。",
        scene: "抬头看天：仰起头盯着天空飘动的大风筝",
        skin: { outfit: "#F43F5E", accent: "#FFD43B", pants: "#2B3445", shoe: "#F43F5E", hat: "beanie", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.02, -0.14, e), headTilt: lerp(0, -0.46, e),
            hand: mixHand(G, e, [G.cx + 15 * G.s, G.groundY - 48 * G.s]),
            expr: "joy",
          };
        },
        front(ctx, G, e, hand) {
          const s = G.s, gy = G.groundY;
          ctx.save();
          ctx.fillStyle = "rgba(186,230,253,0.55)";
          ctx.beginPath();
          ctx.arc(G.cx + 22 * s, gy - 68 * s, 5.5 * s, 0, TAU);
          ctx.arc(G.cx + 28 * s, gy - 70 * s, 6.5 * s, 0, TAU);
          ctx.arc(G.cx + 34 * s, gy - 68 * s, 5 * s, 0, TAU);
          ctx.fill();
          ctx.restore();
          const bob = Math.sin(G.t * TAU) * 2.2 * s;
          const kx = G.cx + 42 * s + e * 3 * s;
          const ky = gy - 62 * s - e * 4 * s + bob;
          ctx.save();
          ctx.strokeStyle = INK; ctx.lineWidth = 1.9 * s;
          ctx.beginPath();
          ctx.moveTo(hand[0], hand[1]);
          ctx.quadraticCurveTo((hand[0] + kx) / 2, (hand[1] + ky) / 2 + 6 * s, kx, ky + 6 * s);
          ctx.stroke();
          ctx.restore();
          const wave = Math.sin(G.t * TAU * 2) * 2.6 * s;
          ctx.save();
          ctx.strokeStyle = INK; ctx.lineWidth = 1.8 * s;
          ctx.beginPath();
          ctx.moveTo(kx, ky + 12 * s);
          ctx.quadraticCurveTo(kx + wave, ky + 18 * s, kx - wave * 0.7, ky + 24 * s);
          ctx.stroke();
          ctx.restore();
          drawStarShape(ctx, kx + wave * 0.4, ky + 17 * s, 3.2 * s, 1.5 * s, "#FFD43B", 1.3 * s);
          drawStarShape(ctx, kx - wave * 0.6, ky + 23 * s, 2.8 * s, 1.3 * s, "#F43F5E", 1.3 * s);
          ctx.save();
          ctx.translate(kx, ky);
          ctx.rotate(0.14 + Math.sin(G.t * TAU) * 0.06);
          ctx.strokeStyle = INK; ctx.lineWidth = 2.1 * s; ctx.lineJoin = "round";
          ctx.fillStyle = "#FFD43B";
          ctx.beginPath();
          ctx.moveTo(0, -12 * s); ctx.lineTo(10.5 * s, 0); ctx.lineTo(-10.5 * s, 0); ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#F43F5E";
          ctx.beginPath();
          ctx.moveTo(-10.5 * s, 0); ctx.lineTo(10.5 * s, 0); ctx.lineTo(0, 13 * s); ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, -12 * s); ctx.lineTo(0, 13 * s); ctx.stroke();
          ctx.restore();
        },
      }),

      /* 5. look after — hold red umbrella cleanly over smaller child in the rain + warm heart */
      makeVerb({
        word: "look after", ipa: "/lʊk ˈɑːftə(r)/", zh: "照顾",
        tip: "替身边的小朋友稳稳撑伞遮雨，细心照料。",
        scene: "照顾小朋友：下雨天俯身撑伞，把伞向小朋友倾斜",
        cxF: 0.30,
        skin: { outfit: "#14B8A6", accent: "#FFD43B", pants: "#1E293B", shoe: "#14B8A6", hat: "sprout", collar: true },
        pose(G, e) {
          return {
            rigScale: 0.94,
            lean: lerp(0.02, 0.14, e), headTilt: lerp(0, 0.22, e),
            hand: mixHand(G, e, [G.cx + 22 * G.s, G.groundY - 40 * G.s]),
            expr: "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          ctx.save();
          ctx.fillStyle = "rgba(125,211,252,0.45)";
          ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 1.4 * s;
          [[G.cx - 8 * s, 9 * s], [G.cx + 42 * s, 10 * s]].forEach(([px, rx]) => {
            ctx.beginPath(); ctx.ellipse(px, gy + 0.5 * s, rx, 2.2 * s, 0, 0, TAU); ctx.fill(); ctx.stroke();
          });
          ctx.restore();
          const kidX = G.cx + 31 * s, ks = s * 0.62;
          drawShadow(ctx, kidX, gy, 15 * ks, 0.12);
          drawToyRig(ctx, {
            cx: kidX, hipY: gy - 20 * ks, s: ks, facing: -1, t: G.t,
            lean: -0.05, headTilt: -0.18,
            skin: { outfit: "#8B5CF6", accent: "#FFD43B", pants: "#334155", shoe: "#8B5CF6", hat: "hairTuft", expr: e > 0.35 ? "joy" : "smile" },
            pose: {
              lFootTarget: [kidX - 7 * ks, gy],
              rFootTarget: [kidX + 7 * ks, gy],
              lArm: 0.3, lElbow: -0.35, rArm: -0.3, rElbow: -0.35,
            },
          });
        },
        front(ctx, G, e, hand) {
          const s = G.s, gy = G.groundY;
          const ux = lerp(G.cx + 22 * s, G.cx + 31 * s, e);
          const uy = gy - 54 * s;
          thickLine(ctx, hand[0], hand[1], ux, uy + 2 * s, "#8A5A3B", 2.4 * s);
          ctx.save();
          ctx.translate(ux, uy);
          ctx.rotate(lerp(0.05, 0.12, e));
          ctx.fillStyle = "#F43F5E"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2 * s; ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.arc(0, 0, 19 * s, Math.PI, 0);
          ctx.quadraticCurveTo(9.5 * s, -4.5 * s, 0, 0);
          ctx.quadraticCurveTo(-9.5 * s, -4.5 * s, -19 * s, 0);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
          thickLine(ctx, 0, -19 * s, 0, -22 * s, "#FFD43B", 2.0 * s);
          ctx.restore();
          ctx.save();
          ctx.strokeStyle = "#38BDF8"; ctx.lineWidth = 2.0 * s; ctx.lineCap = "round";
          const drops = [[0.14, 0.18], [0.86, 0.24], [0.56, 0.10], [0.76, 0.14], [0.22, 0.48]];
          drops.forEach(([fx, fy], idx) => {
            const prog = (G.t + idx * 0.23) % 1;
            const rx = G.w * fx;
            const ry = G.h * (fy + prog * 0.16);
            ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 1.6 * s, ry + 5 * s); ctx.stroke();
          });
          ctx.restore();
          if (e > 0.35) {
            const hs = (3.2 + 1.2 * e) * s;
            drawHeart(ctx, G.cx + 20 * s, gy - 51 * s - e * 3 * s, hs, "#FB7185", 1.5 * s);
          }
        },
      }),

      /* 6. look like — clear side-by-side puppy & plush teddy bear with "≈" comparison cue */
      makeVerb({
        word: "look like", ipa: "/lʊk laɪk/", zh: "像",
        tip: "指着毛茸茸的小狗和小熊玩偶：它们长得真像！",
        scene: "看起来像：小狗和小熊并排坐着，越看越像",
        cxF: 0.24,
        skin: { outfit: "#EC4899", accent: "#38BDF8", pants: "#334155", shoe: "#EC4899", hat: "beret", collar: true },
        pose(G, e) {
          return {
            rigScale: 0.92,
            lean: lerp(0.02, 0.12, e), headTilt: lerp(0, 0.12, e),
            hand: mixHand(G, e, [G.cx + 18 * G.s, G.groundY - 34 * G.s]),
            expr: e > 0.3 ? "joy" : "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const dogX = G.cx + 28 * s, bearX = G.cx + 58 * s;
          drawShadow(ctx, dogX, gy, 13 * s, 0.11);
          drawShadow(ctx, bearX, gy, 12 * s, 0.11);
          drawDog(ctx, dogX, gy - 1 * s, s * 0.92, false, "#8A5A3B");
          drawTeddyBear(ctx, bearX, gy - 1 * s, s * 0.96);
          if (e > 0.2) {
            const pop = seg(e, 0.2, 0.65);
            const bx = (dogX + bearX) / 2, by = gy - 44 * s - pop * 3 * s;
            ctx.save();
            ctx.translate(bx, by);
            ctx.scale(0.5 + 0.5 * pop, 0.5 + 0.5 * pop);
            inkCircle(ctx, 0, 0, 9.5 * s, "#FEF3C7", 2.1 * s);
            textLines(ctx, 0, 0.6 * s, ["≈"], "#D97706", s, 12, 10);
            ctx.restore();
            if (pop > 0.7) {
              drawSparkle(ctx, bx - 12 * s, by - 9 * s, 3.2 * s * pop, "#F59E0B", 1.6 * s);
              drawSparkle(ctx, bx + 12 * s, by - 8 * s, 3.2 * s * pop, "#F59E0B", 1.6 * s);
            }
          }
        },
      }),

      /* 7. look out — strong recoil + surprised hands + pulsing warning triangle */
      makeVerb({
        word: "look out", ipa: "/lʊk aʊt/", zh: "小心！",
        tip: "吃惊地后仰并举手喊停，提醒前方有危险！",
        scene: "小心提醒：惊讶地举手后仰，提醒当心危险",
        cxF: 0.34,
        skin: { outfit: "#E11D48", accent: "#FFFFFF", pants: "#1E293B", shoe: "#E11D48", hat: "cap", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.03, -0.22, e), headTilt: lerp(0, -0.24, e),
            hand: mixHand(G, e, [G.cx + 18 * G.s, G.groundY - 40 * G.s]),
            farHand: mixHand(G, e, [G.cx + 11 * G.s, G.groundY - 43 * G.s]),
            expr: e > 0.14 ? "surprise" : "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const sx = G.cx + 42 * s, sy = gy - 34 * s;
          const shake = e > 0.2 ? Math.sin(G.t * TAU * 6) * 0.06 * e : 0;
          const pulse = 1 + e * 0.08;
          drawShadow(ctx, sx, gy, 10 * s, 0.10);
          thickLine(ctx, sx, sy + 11 * s, sx, gy - 1 * s, "#8A5A3B", 3.2 * s);
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(shake);
          ctx.scale(pulse, pulse);
          ctx.fillStyle = "#FACC15"; ctx.strokeStyle = INK; ctx.lineWidth = 2.6 * s; ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(0, -21 * s); ctx.lineTo(20 * s, 13 * s); ctx.lineTo(-20 * s, 13 * s); ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = INK;
          ctx.beginPath(); ctx.roundRect(-2.1 * s, -10.5 * s, 4.2 * s, 13 * s, 2 * s); ctx.fill();
          ctx.beginPath(); ctx.arc(0, 7.2 * s, 2.5 * s, 0, TAU); ctx.fill();
          ctx.restore();
          if (e > 0.2) {
            ctx.save();
            ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 2.4 * s; ctx.lineCap = "round";
            const bx = G.cx + 21 * s, by = gy - 44 * s;
            [[-0.9, 6], [-0.45, 7], [0.05, 6]].forEach(([ang, len]) => {
              ctx.beginPath();
              ctx.moveTo(bx + Math.cos(ang) * 4 * s, by + Math.sin(ang) * 4 * s);
              ctx.lineTo(bx + Math.cos(ang) * (4 + len * e) * s, by + Math.sin(ang) * (4 + len * e) * s);
              ctx.stroke();
            });
            ctx.restore();
          }
        },
      }),

      /* 8. look through — smooth multi-page flipping open book (both base pages always intact!) */
      makeVerb({
        word: "look through", ipa: "/lʊk θruː/", zh: "翻看",
        tip: "快速翻动书页浏览一遍，大致看看内容。",
        scene: "翻看浏览：捧着打开的书连续翻页快速查看",
        cxF: 0.30,
        skin: { outfit: "#7C3AED", accent: "#FFD43B", pants: "#2B2440", shoe: "#7C3AED", hat: "hairTuft", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.03, 0.14, e), headTilt: lerp(0, 0.24, e),
            hand: mixHand(G, e, [G.cx + 18 * G.s, G.groundY - 22 * G.s]),
            farHand: mixHand(G, e, [G.cx + 14 * G.s, G.groundY - 23 * G.s]),
            expr: "smile",
          };
        },
        front(ctx, G, e) {
          const s = G.s;
          const x0 = G.cx + 16 * s, y0 = G.groundY - 46 * s, wdt = 40 * s, hgt = 28 * s;
          const mid = x0 + wdt / 2;
          inkRect(ctx, x0 - 1.6 * s, y0 - 1.4 * s, wdt + 3.2 * s, hgt + 2.8 * s, "#F43F5E", 2.2 * s, 1.6 * s);
          inkRect(ctx, x0, y0, wdt / 2, hgt, "#FFFDF5", 2.0 * s, 1 * s);
          inkRect(ctx, mid, y0, wdt / 2, hgt, "#FFFDF5", 2.0 * s, 1 * s);
          drawStarShape(ctx, x0 + wdt * 0.25, y0 + hgt * 0.38, 6.2 * s, 3 * s, "#FFD43B", 1.7 * s);
          ctx.save();
          ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 1.4 * s; ctx.lineCap = "round";
          [0.68, 0.80].forEach((f) => {
            ctx.beginPath(); ctx.moveTo(x0 + 3 * s, y0 + hgt * f); ctx.lineTo(mid - 3 * s, y0 + hgt * f); ctx.stroke();
          });
          ctx.fillStyle = "#34D399";
          ctx.beginPath(); ctx.roundRect(mid + 3.5 * s, y0 + 5 * s, wdt * 0.34, 6 * s, 1.5 * s); ctx.fill();
          [0.52, 0.66, 0.80].forEach((f) => {
            ctx.beginPath(); ctx.moveTo(mid + 3.5 * s, y0 + hgt * f); ctx.lineTo(x0 + wdt - 3.5 * s, y0 + hgt * f); ctx.stroke();
          });
          ctx.restore();
          const flip = (G.t * 2) % 1;
          const flipEase = flip * flip * (3 - 2 * flip);
          const cosA = Math.cos(flipEase * Math.PI);
          const fw = Math.abs(cosA) * (wdt / 2);
          const px = cosA >= 0 ? mid : mid - fw;
          const lift = Math.sin(flipEase * Math.PI) * 3.2 * s;
          ctx.save();
          ctx.fillStyle = cosA >= 0 ? "#FFF8EB" : "#FEF3C7";
          ctx.strokeStyle = INK; ctx.lineWidth = 2.0 * s; ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(mid, y0);
          ctx.lineTo(cosA >= 0 ? mid + fw : mid - fw, y0 - lift);
          ctx.lineTo(cosA >= 0 ? mid + fw : mid - fw, y0 + hgt - lift);
          ctx.lineTo(mid, y0 + hgt);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
          if (fw > 7.5 * s) {
            ctx.fillStyle = cosA >= 0 ? "#38BDF8" : "#F43F5E";
            ctx.beginPath();
            ctx.arc(px + fw / 2, y0 + hgt * 0.42 - lift * 0.5, 4.2 * s, 0, TAU);
            ctx.fill();
          }
          ctx.restore();
          ctx.save();
          ctx.strokeStyle = INK; ctx.lineWidth = 2 * s;
          ctx.beginPath(); ctx.moveTo(mid, y0); ctx.lineTo(mid, y0 + hgt); ctx.stroke();
          ctx.restore();
        },
      }),

      /* 9. look up to — smaller admirer looking up at a clearly taller mentor with zero clipped hat */
      makeVerb({
        word: "look up to", ipa: "/lʊk ʌp tuː/", zh: "敬佩 / 仰望",
        tip: "仰起头满眼敬佩地看着高大的榜样。",
        scene: "敬佩榜样：小个子仰头看着高个子榜样，眼冒星光",
        cxF: 0.27,
        skin: { outfit: "#2DD4BF", accent: "#F43F5E", pants: "#334155", shoe: "#2DD4BF", hat: "sprout", collar: true },
        pose(G, e) {
          return {
            rigScale: 0.80,
            lean: lerp(0.02, -0.14, e), headTilt: lerp(0, -0.44, e),
            hand: mixHand(G, e, [G.cx + 15 * G.s, G.groundY - 40 * G.s]),
            expr: "joy",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const st = s * 1.02;
          const tx = G.cx + 46 * s;
          drawShadow(ctx, tx, gy, 18 * st, 0.12);
          drawToyRig(ctx, {
            cx: tx, hipY: gy - 20 * st, s: st, facing: -1, t: G.t,
            lean: 0.06, headTilt: 0.18,
            skin: { outfit: "#F59E0B", accent: "#1E293B", pants: "#2B2440", shoe: "#1E293B", hat: "tophat", expr: "smile", collar: true },
            pose: {
              lFootTarget: [tx - 8 * st, gy],
              rFootTarget: [tx + 8 * st, gy],
              lArm: 0.35, lElbow: -0.35,
              rArm: -0.35, rElbow: -0.3,
            },
          });
          if (e > 0.2) {
            const stScale = seg(e, 0.2, 0.7);
            drawStarShape(ctx, G.cx + 22 * s, gy - 54 * s - stScale * 3 * s, 5.2 * s * stScale, 2.5 * s * stScale, "#FFD43B", 1.6 * s);
            drawStarShape(ctx, G.cx + 14 * s, gy - 62 * s - stScale * 2 * s, 3.4 * s * stScale, 1.6 * s * stScale, "#FB923C", 1.4 * s);
          }
        },
      }),

      /* 10. look over — friendly check of homework sheet with pencil ticking 3 neat lines */
      makeVerb({
        word: "look over", ipa: "/lʊk ˈəʊvə(r)/", zh: "检查",
        tip: "俯身细心核对作业，一题一题打上对勾。",
        scene: "检查作业：俯身拿着铅笔核对，逐行打勾",
        cxF: 0.30,
        skin: { outfit: "#2563EB", accent: "#FFD43B", pants: "#1E293B", shoe: "#EF4444", hat: "cap", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.04, 0.30, e), headTilt: lerp(0, 0.32, e),
            hand: mixHand(G, e, [G.cx + 24 * G.s, G.groundY - 29 * G.s]),
            expr: e > 0.7 ? "joy" : "smile",
          };
        },
        back(ctx, G, e) {
          drawDeskSeg(ctx, G, G.cx + 14 * G.s, G.cx + 56 * G.s, G.groundY - 21 * G.s);
        },
        front(ctx, G, e, hand) {
          const s = G.s;
          const x0 = G.cx + 18 * s, topY = G.groundY - 21 * s, wdt = 34 * s, hgt = 22 * s;
          ctx.save();
          ctx.translate(x0 + wdt / 2, topY - hgt / 2 + 1 * s);
          ctx.rotate(-0.08);
          inkRect(ctx, -wdt / 2 - 1.5 * s, -hgt / 2 - 1.5 * s, wdt + 3 * s, hgt + 3 * s, "#92400E", 2.0 * s, 2 * s);
          inkRect(ctx, -wdt / 2, -hgt / 2, wdt, hgt, "#FFFDF5", 2.0 * s, 1 * s);
          inkRect(ctx, -5 * s, -hgt / 2 - 3 * s, 10 * s, 4 * s, "#94A3B8", 1.7 * s, 1 * s);
          ctx.strokeStyle = "#94A3B8"; ctx.lineWidth = 1.5 * s; ctx.lineCap = "round";
          for (let i = 0; i < 3; i++) {
            const ly = (-hgt / 2 + 5.5 * s) + i * 5.2 * s;
            ctx.beginPath(); ctx.moveTo(-wdt / 2 + 3.5 * s, ly); ctx.lineTo(wdt / 2 - 10 * s, ly); ctx.stroke();
          }
          ctx.strokeStyle = "#16A34A"; ctx.lineWidth = 2.2 * s;
          const ticks = clamp(Math.floor(e * 3.8), 0, 3);
          for (let i = 0; i < ticks; i++) {
            const tx = wdt / 2 - 6 * s, ty = (-hgt / 2 + 5.2 * s) + i * 5.2 * s;
            ctx.beginPath();
            ctx.moveTo(tx - 2.3 * s, ty + 0.4 * s);
            ctx.lineTo(tx - 0.6 * s, ty + 2.1 * s);
            ctx.lineTo(tx + 2.6 * s, ty - 2.0 * s);
            ctx.stroke();
          }
          ctx.restore();
          const tipY = topY - 15 * s + clamp(e, 0, 1) * 9 * s;
          const tip = [G.cx + 42 * s, tipY];
          thickLine(ctx, hand[0], hand[1], tip[0], tip[1], "#F59E0B", 2.8 * s);
          ctx.save();
          ctx.fillStyle = "#FCE7C8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6 * s;
          ctx.beginPath();
          ctx.moveTo(tip[0] - 2 * s, tip[1] - 3 * s);
          ctx.lineTo(tip[0] + 2 * s, tip[1] - 3 * s);
          ctx.lineTo(tip[0], tip[1]);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
        },
      }),

      /* 11. look forward to — clean wall calendar inside safe margin + excited bounce */
      makeVerb({
        word: "look forward to", ipa: "/lʊk ˈfɔːwəd tuː/", zh: "期待",
        tip: "兴奋地看着日历上标着星星的那一天，满怀期待。",
        scene: "满怀期待：雀跃地看着日历上红圈星标的日子",
        cxF: 0.30,
        skin: { outfit: "#E11D48", accent: "#FFD43B", pants: "#2B2440", shoe: "#FFD43B", hat: "headband", collar: true },
        pose(G, e) {
          const bounce = Math.sin(clamp(e, 0, 1) * Math.PI * 2) * 2.4;
          return {
            lean: lerp(0.02, -0.06, e), headTilt: lerp(0, -0.24, e),
            hipDrop: bounce,
            hand: mixHand(G, e, [G.cx + 18 * G.s, G.groundY - 46 * G.s]),
            expr: e > 0.3 ? "joy" : "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const x0 = G.cx + 26 * s, y0 = gy - 68 * s, wdt = 40 * s, hgt = 35 * s;
          ctx.save();
          ctx.fillStyle = "rgba(49,42,34,0.08)";
          ctx.beginPath(); ctx.roundRect(x0 + 2 * s, y0 + 3 * s, wdt, hgt + 8 * s, 2.5 * s); ctx.fill();
          ctx.restore();
          inkRect(ctx, x0, y0, wdt, 8.5 * s, "#E11D48", 2.2 * s, 2 * s);
          inkRect(ctx, x0, y0 + 8 * s, wdt, hgt, "#FFFDF5", 2.2 * s, 1.8 * s);
          [0.22, 0.5, 0.78].forEach((f) => {
            inkRect(ctx, x0 + wdt * f - 1.5 * s, y0 - 3.2 * s, 3 * s, 6.2 * s, "#E2E8F0", 1.7 * s, 1.4 * s);
          });
          textLines(ctx, x0 + wdt / 2, y0 + 4.8 * s, ["★ BIG DAY ★"], "#FFFFFF", s, 3.5, 3);
          ctx.save();
          ctx.fillStyle = "#CBD5E1";
          for (let r2 = 0; r2 < 3; r2++) {
            for (let c2 = 0; c2 < 5; c2++) {
              ctx.beginPath();
              ctx.roundRect(x0 + 3.5 * s + c2 * 7.2 * s, y0 + 12 * s + r2 * 7.6 * s, 5.4 * s, 5.4 * s, 1.4 * s);
              ctx.fill();
            }
          }
          ctx.restore();
          const starE = seg(e, 0.25, 0.65);
          const scx2 = x0 + 3.5 * s + 3 * 7.2 * s + 2.7 * s;
          const scy2 = y0 + 12 * s + 7.6 * s + 2.7 * s;
          if (starE > 0.02) {
            ctx.save();
            ctx.strokeStyle = "#E11D48"; ctx.lineWidth = 2.2 * s;
            ctx.beginPath(); ctx.arc(scx2, scy2, (4.8 + 1.0 * starE) * s, 0, TAU); ctx.stroke();
            ctx.restore();
            drawStarShape(ctx, scx2, scy2, 5.2 * s * (0.4 + 0.6 * starE), 2.5 * s * (0.4 + 0.6 * starE), "#FFD43B", 1.7 * s);
            if (starE > 0.7) {
              drawSparkle(ctx, x0 + wdt - 3 * s, y0 - 4 * s, 3.8 * s * starE, "#F59E0B", 1.7 * s);
            }
          }
        },
      }),

      /* 12. have a look — raise magnifier onto poster star; magnified star ONLY appears when lens is over it! */
      makeVerb({
        word: "have a look", ipa: "/hæv ə lʊk/", zh: "看一看",
        tip: "拿起放大镜凑近海报，仔细看个清楚。",
        scene: "看一看海报：举起放大镜凑近海报上的星星",
        cxF: 0.29,
        skin: { outfit: "#F59E0B", accent: "#2563EB", pants: "#334155", shoe: "#F59E0B", hat: "beanie", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.02, 0.14, e), headTilt: lerp(0, 0.04, e),
            hand: mixHand(G, e, [G.cx + 26 * G.s, G.groundY - 45 * G.s]),
            expr: e > 0.45 ? "joy" : "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const x0 = G.cx + 28 * s, y0 = gy - 68 * s, wdt = 38 * s, hgt = 44 * s;
          thickLine(ctx, x0 + 5 * s, y0 + hgt, x0 + 2 * s, gy - 1 * s, "#8A5A3B", 2.6 * s);
          thickLine(ctx, x0 + wdt - 5 * s, y0 + hgt, x0 + wdt - 2 * s, gy - 1 * s, "#8A5A3B", 2.6 * s);
          inkRect(ctx, x0, y0, wdt, hgt, "#38BDF8", 2.2 * s, 1.8 * s);
          inkRect(ctx, x0 + 2.5 * s, y0 + 2.5 * s, wdt - 5 * s, hgt - 5 * s, "#E0F2FE", 1.7 * s, 1 * s);
          drawStarShape(ctx, x0 + wdt * 0.5, y0 + hgt * 0.38, 8.8 * s, 4.2 * s, "#F59E0B", 2.0 * s);
          textLines(ctx, x0 + wdt * 0.5, y0 + hgt * 0.68, ["LOOK!"], INK, s, 5.6, 5.6);
          ctx.save();
          ctx.fillStyle = "#F43F5E";
          ctx.beginPath(); ctx.roundRect(x0 + wdt * 0.28, y0 + hgt * 0.78, wdt * 0.44, 3.2 * s, 1.6 * s); ctx.fill();
          ctx.restore();
        },
        front(ctx, G, e, hand) {
          const s = G.s, gy = G.groundY;
          const x0 = G.cx + 28 * s, y0 = gy - 68 * s, wdt = 38 * s, hgt = 44 * s;
          const starX = x0 + wdt * 0.5, starY = y0 + hgt * 0.38;
          const lx = lerp(hand[0] + 7 * s, starX, e);
          const ly = lerp(hand[1] - 4 * s, starY, e);
          const lr = 11.5 * s;
          thickLine(ctx, hand[0], hand[1], lx - lr * 0.6, ly + lr * 0.6, "#8A5A3B", 3.0 * s);
          ctx.save();
          ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU);
          ctx.fillStyle = "rgba(224,242,254,0.68)";
          ctx.fill();
          const dist = Math.hypot(lx - starX, ly - starY);
          if (dist < lr * 1.15) {
            ctx.save();
            ctx.clip();
            const zoom = 1.38;
            drawStarShape(ctx, starX + (starX - lx) * 0.3, starY + (starY - ly) * 0.3, 8.8 * s * zoom, 4.2 * s * zoom, "#F59E0B", 2.2 * s);
            ctx.restore();
          }
          ctx.strokeStyle = INK; ctx.lineWidth = 2.8 * s;
          ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); ctx.stroke();
          ctx.strokeStyle = "#92400E"; ctx.lineWidth = 1.4 * s;
          ctx.beginPath(); ctx.arc(lx, ly, lr - 0.8 * s, 0, TAU); ctx.stroke();
          ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 2.0 * s; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(lx - 6 * s, ly - 6.5 * s); ctx.lineTo(lx - 2.5 * s, ly - 3 * s); ctx.stroke();
          ctx.restore();
        },
      }),
    ],
  };
})(window);
