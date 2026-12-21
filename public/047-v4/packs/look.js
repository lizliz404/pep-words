/* ============================================================================
   PACK_LOOK (V4) — 12 Ways to "Look": gaze direction driven by lean + headTilt,
   the near hand always lands on / points at a LARGE prop placed inside arm reach.
   Scale: s = h/88 on a 4:3 cell -> character ~66s tall (~75% of cell height),
   props ~30-38s wide (~26-32% of cell width). Desk = short segment under the
   prop only (never full width). Every verb plays ONE direction over t=0..1
   (neutral -> gaze/act -> hold result); loop wrap is a hard jump-cut.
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
    ctx.lineWidth = wdt + wdt * 0.55;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.strokeStyle = col;
    ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.restore();
  }
  function textLines(ctx, x, y, lines, col, s, size, lh) {
    ctx.save();
    ctx.fillStyle = col;
    ctx.font = `800 ${Math.round(size * s)}px "Inter", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    lines.forEach((ln, i) => ctx.fillText(ln, x, y + i * lh * s));
    ctx.restore();
  }

  /* Short desk segment: only under the prop, leg at the far end only. */
  function drawDeskSeg(ctx, G, x0, x1, topY) {
    const s = G.s;
    inkRect(ctx, x0, topY, x1 - x0, 2.4 * s, "#C98D5F", 2.2 * s, 0.8 * s);
    inkRect(ctx, x1 - 3.4 * s, topY + 2.4 * s, 3.2 * s, G.groundY - topY - 2.4 * s, "#8A5A3B", 2.1 * s, 0.8 * s);
  }

  function drawDog(ctx, x, y, s, flip, earCol) {
    // Sitting dog, ground contact at (x, y); body ~26s wide.
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -1 : 1, 1);
    // tail
    thickLine(ctx, -9 * s, -6 * s, -15 * s, -14 * s, "#C98D5F", 2.6 * s);
    // body (sitting pear)
    ctx.fillStyle = "#E8B27D";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3 * s;
    ctx.beginPath();
    ctx.ellipse(0, -9 * s, 12 * s, 10 * s, 0, 0, TAU);
    ctx.fill(); ctx.stroke();
    // haunch + front leg
    ctx.beginPath(); ctx.ellipse(-7 * s, -4 * s, 6 * s, 4.5 * s, -0.4, 0, TAU); ctx.fill(); ctx.stroke();
    thickLine(ctx, 7 * s, -9 * s, 9 * s, -1 * s, "#E8B27D", 4.2 * s);
    // head
    ctx.fillStyle = "#F2C894";
    ctx.beginPath(); ctx.arc(3 * s, -22 * s, 9.5 * s, 0, TAU); ctx.fill(); ctx.stroke();
    // snout
    ctx.beginPath(); ctx.ellipse(11 * s, -19 * s, 5.5 * s, 4.2 * s, 0, 0, TAU); ctx.fill(); ctx.stroke();
    inkCircle(ctx, 15.5 * s, -20.5 * s, 1.9 * s, INK, 1.4 * s);
    // ear (floppy, accent colour)
    ctx.fillStyle = earCol;
    ctx.beginPath();
    ctx.ellipse(-3 * s, -24 * s, 4.2 * s, 7.5 * s, 0.5, 0, TAU);
    ctx.fill(); ctx.stroke();
    // eye + tongue
    inkCircle(ctx, 6.5 * s, -24 * s, 1.7 * s, INK, 1.2 * s);
    ctx.fillStyle = "#FF6B81";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5 * s;
    ctx.beginPath();
    ctx.roundRect(10 * s, -16 * s, 3.4 * s, 5 * s, 1.6 * s);
    ctx.fill(); ctx.stroke();
    // collar
    thickLine(ctx, -3 * s, -14.5 * s, 9 * s, -15.5 * s, "#EF4444", 2.2 * s);
    ctx.restore();
  }

  function skinOf(cfg, expr) {
    return Object.assign({}, cfg.skin, { expr: expr || cfg.expr || "smile" });
  }

  /* Generic verb shell. cfg.pose(G,e,t) -> {lean, headTilt, hipDrop, hand, farHand, expr, cx}
     cfg.back(ctx,G,e,t) drawn before main rig; cfg.front(ctx,G,e,t,handPt) after. */
  function makeVerb(cfg) {
    return {
      word: cfg.word, ipa: cfg.ipa, zh: cfg.zh, tip: cfg.tip, scene: cfg.scene,
      duration: cfg.duration || 1.65,
      render(ctx, w, h, t) {
        const s = h / 88;
        const e = seg(t, 0.06, 0.5);
        const G = {
          s, w, h, t, e,
          groundY: h * 0.92,
          cx: w * (cfg.cxF || 0.34),
        };
        const P = cfg.pose(G, e, t);
        if (P.cx) G.cx = P.cx;
        drawGround(ctx, w, h, G.groundY);
        drawShadow(ctx, G.cx, G.groundY, 20 * s, 0.15);
        if (cfg.back) cfg.back(ctx, G, e, t);
        const farPose = {};
        if (P.farHand) farPose.lHandTarget = P.farHand;
        else { farPose.lArm = cfg.farArm !== undefined ? cfg.farArm : -0.3; farPose.lElbow = -0.25; }
        const hipY = G.groundY - (20 - (P.hipDrop || 0)) * s;
        drawToyRig(ctx, {
          cx: G.cx, hipY, s, facing: cfg.facing || 1, t,
          lean: P.lean, headTilt: P.headTilt || 0,
          skin: skinOf(cfg, P.expr),
          pose: Object.assign({
            lFootTarget: [G.cx - (P.footSpread || 8) * s, G.groundY],
            rFootTarget: [G.cx + (P.footSpread || 9) * s, G.groundY],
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
    kicker: "VERB MOTION V4 · 00 LOOK PACK",
    title: "12 种「看」法 · Ways to Look",
    subtitle: "一眼分清 look at / look for / look up×2 / look after / look like / look out / look through / look up to / look over / look forward to / have a look",
    verbs: [

      /* 1. look at — point at a big bird on a branch, head/torso turned up-right */
      makeVerb({
        word: "look at", ipa: "/lʊk æt/", zh: "看向",
        tip: "手臂直直指过去，眼睛跟着手看向小鸟。",
        scene: "看向小鸟：伸手一指，盯着树枝上的小鸟看",
        skin: { outfit: "#2F80ED", accent: "#FFD43B", pants: "#2B3445", shoe: "#2F80ED", hat: "cap", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.02, -0.06, e), headTilt: lerp(0, -0.22, e),
            hand: mixHand(G, e, [G.cx + 16 * G.s, G.groundY - 44 * G.s]),
            expr: "smile",
          };
        },
        front(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const bx = G.cx + 27 * s, by = gy - 53 * s;
          // branch reaching in from the right edge, thick enough to read
          thickLine(ctx, G.w * 0.99, by + 7 * s, bx + 4 * s, by + 2 * s, "#8A5A3B", 3.2 * s);
          thickLine(ctx, bx + 14 * s, by + 3 * s, bx + 20 * s, by - 5 * s, "#8A5A3B", 2.2 * s);
          // leaves
          ctx.save();
          ctx.fillStyle = "#22C55E"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8 * s;
          [[bx + 22 * s, by - 7 * s, -0.6], [bx + 15 * s, by - 8 * s, 0.5], [bx + 27 * s, by - 3 * s, -0.2]].forEach(([x, y, a]) => {
            ctx.beginPath(); ctx.ellipse(x, y, 5.5 * s, 3 * s, a, 0, TAU); ctx.fill(); ctx.stroke();
          });
          ctx.restore();
          // bird: body ~27s wide, sitting on branch, hops (small lift) then settles; beak toward character
          const hop = Math.sin(clamp(e, 0, 1) * Math.PI) * 2.5 * s;
          const cxB = bx + 16 * s, cyB = by - 11 * s - hop;
          ctx.save();
          ctx.translate(cxB, cyB);
          ctx.fillStyle = "#4CC9F0"; ctx.strokeStyle = INK; ctx.lineWidth = 2.3 * s; ctx.lineJoin = "round";
          ctx.beginPath(); ctx.ellipse(0, 0, 13.5 * s, 10 * s, -0.25, 0, TAU); ctx.fill(); ctx.stroke();
          // wing
          ctx.fillStyle = "#2F80ED";
          ctx.beginPath(); ctx.ellipse(3 * s, 1 * s, 8 * s, 5.5 * s, -0.4, 0, TAU); ctx.fill(); ctx.stroke();
          // tail feathers to the right
          ctx.fillStyle = "#2F80ED";
          ctx.beginPath();
          ctx.moveTo(11 * s, -1 * s); ctx.lineTo(20 * s, -6 * s); ctx.lineTo(19 * s, 1 * s); ctx.lineTo(12 * s, 4 * s);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          // head facing LEFT toward the pointing hand
          ctx.fillStyle = "#7DD3FC";
          ctx.beginPath(); ctx.arc(-10 * s, -8 * s, 7.5 * s, 0, TAU); ctx.fill(); ctx.stroke();
          // beak
          ctx.fillStyle = "#F59E0B";
          ctx.beginPath();
          ctx.moveTo(-16.5 * s, -9 * s); ctx.lineTo(-21 * s, -6.5 * s); ctx.lineTo(-16 * s, -4.5 * s);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          inkCircle(ctx, -12 * s, -10 * s, 1.6 * s, INK, 1.2 * s);
          // crest
          ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 2 * s; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(-11 * s, -15 * s); ctx.quadraticCurveTo(-9 * s, -19 * s, -6 * s, -19.5 * s); ctx.stroke();
          // feet gripping branch
          ctx.strokeStyle = INK; ctx.lineWidth = 1.8 * s;
          ctx.beginPath();
          ctx.moveTo(-4 * s, 9 * s); ctx.lineTo(-4 * s, 12.5 * s);
          ctx.moveTo(4 * s, 9 * s); ctx.lineTo(4 * s, 12.5 * s);
          ctx.stroke();
          ctx.restore();
        },
      }),

      /* 2. look for — crouch + bend, reach under a short desk for a big key */
      makeVerb({
        word: "look for", ipa: "/lʊk fɔː(r)/", zh: "寻找",
        tip: "弯腰探头往桌下找，手往钥匙那边伸。",
        scene: "寻找钥匙：弯着腰探到桌底下，伸手够钥匙",
        skin: { outfit: "#FB923C", accent: "#2F80ED", pants: "#334155", shoe: "#FB923C", hat: "cap" },
        pose(G, e) {
          return {
            lean: lerp(0.05, 0.5, e), headTilt: lerp(0, 0.34, e), hipDrop: lerp(0, 6, e), footSpread: lerp(8, 11, e),
            hand: mixHand(G, e, [G.cx + 19 * G.s, G.groundY - 10 * G.s]),
            expr: e > 0.55 ? "determined" : "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s;
          drawDeskSeg(ctx, G, G.cx + 13 * s, G.cx + 48 * s, G.groundY - 27 * s);
          drawShadow(ctx, G.cx + 32 * s, G.groundY, 17 * s, 0.10);
        },
        front(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          // BIG key lying under the desk, bow at left near the reaching hand
          const kx = G.cx + 21 * s, ky = gy - 3.5 * s;
          ctx.save();
          ctx.translate(kx, ky);
          ctx.rotate(-0.08);
          ctx.strokeStyle = INK; ctx.lineWidth = 3.4 * s; ctx.lineCap = "round";
          ctx.beginPath(); ctx.arc(0, 0, 6.5 * s, 0, TAU); ctx.stroke();
          ctx.strokeStyle = "#F59E0B"; ctx.lineWidth = 1.9 * s;
          ctx.beginPath(); ctx.arc(0, 0, 6.5 * s, 0, TAU); ctx.stroke();
          thickLine(ctx, 5 * s, 0, 24 * s, 0, "#F59E0B", 3.4 * s);
          // teeth
          inkRect(ctx, 18 * s, 0, 3.2 * s, 5 * s, "#F59E0B", 1.8 * s, 0.6 * s);
          inkRect(ctx, 23 * s, 0, 3 * s, 6.5 * s, "#F59E0B", 1.8 * s, 0.6 * s);
          ctx.restore();
          // searching wiggle marks near the hand once reached
          if (e > 0.6) {
            ctx.save();
            ctx.strokeStyle = "#FB923C"; ctx.lineWidth = 2.2 * s; ctx.lineCap = "round";
            const hx = G.cx + 19 * s, hy = gy - 13 * s;
            ctx.beginPath();
            ctx.arc(hx, hy, 4 * s, Math.PI * 1.15, Math.PI * 1.7);
            ctx.stroke();
            ctx.restore();
          }
        },
      }),

      /* 3. look up (dictionary) — head down over a big open dictionary on a short desk seg */
      makeVerb({
        word: "look up", ipa: "/lʊk ʌp/", zh: "查阅",
        tip: "低头翻开大词典，手指点在单词那一行上查。",
        scene: "查阅词典：低头看着大词典，手指点在条目上",
        skin: { outfit: "#10B981", accent: "#FFFFFF", pants: "#2B3445", shoe: "#10B981", hat: "beret", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.04, 0.3, e), headTilt: lerp(0, 0.4, e),
            hand: mixHand(G, e, [G.cx + 18 * G.s, G.groundY - 23 * G.s]),
            expr: "determined",
          };
        },
        back(ctx, G, e) {
          drawDeskSeg(ctx, G, G.cx + 10 * G.s, G.cx + 46 * G.s, G.groundY - 18 * G.s);
        },
        front(ctx, G, e) {
          const s = G.s;
          const x0 = G.cx + 15 * s, topY = G.groundY - 18 * s, wdt = 35 * s, hgt = 15 * s;
          // red cover peeking under the open spread
          inkRect(ctx, x0 - 1.5 * s, topY - hgt - 0.5 * s, wdt + 3 * s, hgt + 2 * s, "#EF4444", 2.3 * s, 1.2 * s);
          // open pages
          inkRect(ctx, x0, topY - hgt, wdt, hgt, "#FFFDF5", 2.3 * s, 1 * s);
          const mid = x0 + wdt / 2;
          ctx.save();
          ctx.strokeStyle = INK; ctx.lineWidth = 2 * s; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(mid, topY - hgt + 1 * s); ctx.lineTo(mid, topY - 0.5 * s); ctx.stroke();
          ctx.strokeStyle = "#9AA3B2"; ctx.lineWidth = 1.3 * s;
          for (let i = 0; i < 3; i++) {
            const ly = topY - hgt + (3.4 + i * 3.6) * s;
            ctx.beginPath(); ctx.moveTo(x0 + 3 * s, ly); ctx.lineTo(mid - 2.5 * s, ly); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(mid + 2.5 * s, ly); ctx.lineTo(x0 + wdt - 3 * s, ly); ctx.stroke();
          }
          ctx.restore();
          textLines(ctx, mid - wdt * 0.24, topY - hgt + 3 * s, ["ABC"], INK, s, 4.6, 4);
          // fingertip target ring on the right page entry
          if (e > 0.5) {
            ctx.save();
            ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 1.9 * s;
            ctx.beginPath();
            ctx.ellipse(mid + wdt * 0.22, topY - hgt + 6.8 * s, 6.5 * s, 2.6 * s, 0, 0, TAU);
            ctx.stroke();
            ctx.restore();
          }
        },
      }),

      /* 4. look up (kite) — head thrown back, pointing up at a big kite */
      makeVerb({
        word: "look up", ipa: "/lʊk ʌp/", zh: "抬头看",
        tip: "仰起头，手指顺着线指向上面的风筝。",
        scene: "抬头看风筝：仰着头，指着天上的风筝",
        skin: { outfit: "#F43F5E", accent: "#FFD43B", pants: "#334155", shoe: "#F43F5E", hat: "beanie", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.02, -0.16, e), headTilt: lerp(0, -0.42, e),
            hand: mixHand(G, e, [G.cx + 17 * G.s, G.groundY - 50 * G.s]),
            expr: "joy",
          };
        },
        front(ctx, G, e) {
          const s = G.s;
          const kx = G.cx + 38 * s, ky = G.groundY - 68 * s, hw = 17 * s, hh = 15 * s;
          const hx = lerp2(rest(G), [G.cx + 17 * s, G.groundY - 50 * s], e);
          // string from hand to kite bottom point (drawn first, kite on top)
          ctx.save();
          ctx.strokeStyle = INK; ctx.lineWidth = 2.2 * s; ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(hx[0], hx[1]);
          ctx.quadraticCurveTo((hx[0] + kx) / 2 + 4 * s, (hx[1] + ky) / 2 + 6 * s, kx, ky + hh);
          ctx.stroke();
          ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 1.1 * s;
          ctx.beginPath();
          ctx.moveTo(hx[0], hx[1]);
          ctx.quadraticCurveTo((hx[0] + kx) / 2 + 4 * s, (hx[1] + ky) / 2 + 6 * s, kx, ky + hh);
          ctx.stroke();
          ctx.restore();
          // diamond kite (34s wide)
          ctx.save();
          ctx.translate(kx, ky);
          ctx.rotate(-0.18 + Math.sin(e * Math.PI * 2) * 0.03);
          ctx.fillStyle = "#F43F5E"; ctx.strokeStyle = INK; ctx.lineWidth = 2.3 * s; ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(0, -hh); ctx.lineTo(hw, 0); ctx.lineTo(0, hh); ctx.lineTo(-hw, 0);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#FFD43B";
          ctx.beginPath();
          ctx.moveTo(0, -hh); ctx.lineTo(hw, 0); ctx.lineTo(0, 0); ctx.lineTo(-hw, 0);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = "rgba(30,27,24,0.45)"; ctx.lineWidth = 1.4 * s;
          ctx.beginPath(); ctx.moveTo(-hw, 0); ctx.lineTo(hw, 0); ctx.moveTo(0, -hh); ctx.lineTo(0, hh); ctx.stroke();
          ctx.restore();
          // tail ribbons
          const sway = Math.sin(e * Math.PI * 2) * 2 * s;
          ctx.save();
          ctx.strokeStyle = "#2F80ED"; ctx.lineWidth = 2.4 * s; ctx.lineCap = "round"; ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(kx, ky + hh);
          ctx.quadraticCurveTo(kx + 5 * s + sway, ky + hh + 8 * s, kx + 2 * s + sway, ky + hh + 14 * s);
          ctx.stroke();
          drawStarShape(ctx, kx + 3 * s + sway, ky + hh + 10 * s, 3.6 * s, 1.7 * s, "#FFD43B", 1.6 * s);
          drawStarShape(ctx, kx + 2 * s + sway, ky + hh + 16 * s, 3.2 * s, 1.5 * s, "#F43F5E", 1.5 * s);
          ctx.restore();
        },
      }),

      /* 5. look after — big character holds an umbrella over a small character in the rain, looking after them */
      makeVerb({
        word: "look after", ipa: "/lʊk ˈɑːftə(r)/", zh: "照顾",
        tip: "撑着伞罩住小伙伴，眼睛看着对方，照看着他。",
        scene: "照顾：下雨了，大个子撑伞罩住小个子，看着他",
        cxF: 0.27,
        skin: { outfit: "#14B8A6", accent: "#FDE047", pants: "#2B3445", shoe: "#14B8A6", hat: "sprout", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.04, 0.24, e), headTilt: lerp(0, 0.22, e),
            hand: mixHand(G, e, [G.cx + 18 * G.s, G.groundY - 34 * G.s]),
            expr: "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const smallX = G.cx + 36 * s;
          // puddles where the rain lands
          ctx.save();
          ctx.fillStyle = "rgba(125,211,252,0.55)";
          ctx.strokeStyle = "rgba(30,27,24,0.35)"; ctx.lineWidth = 1.4 * s;
          [[G.cx - 15 * s, 9 * s], [smallX + 15 * s, 10 * s], [G.w - 13 * s, 8 * s]].forEach(([px, pw]) => {
            ctx.beginPath(); ctx.ellipse(px, gy - 1 * s, pw, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.stroke();
          });
          ctx.restore();
          // rain streaks slanting down outside the canopy, looping with t
          ctx.save();
          ctx.strokeStyle = "rgba(56,130,246,0.75)"; ctx.lineWidth = 1.7 * s; ctx.lineCap = "round";
          const fall = (G.t * 46) % 18;
          for (let i = 0; i < 14; i++) {
            const rx = G.cx - 18 * s + i * 6.2 * s;
            const ry = gy - 66 * s + ((i * 7 + fall) % 18) * s;
            // keep the sheltered stretch under the canopy mostly dry
            if (rx > smallX - 13 * s && rx < smallX + 15 * s && ry > gy - 56 * s) continue;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx - 2.2 * s, ry + 6 * s);
            ctx.stroke();
          }
          ctx.restore();
          drawShadow(ctx, smallX, gy, 11 * s, 0.10);
          // small character standing under the umbrella (same rig, ~0.58x, feet planted)
          const s2 = s * 0.58;
          drawToyRig(ctx, {
            cx: smallX, hipY: gy - 20 * s2, s: s2, facing: -1, t: G.t,
            lean: 0.06, headTilt: 0.1,
            skin: { outfit: "#8B5CF6", accent: "#FFD43B", pants: "#475569", shoe: "#8B5CF6", hat: "hairTuft", expr: "smile", collar: true },
            pose: {
              lFootTarget: [smallX - 8 * s2, gy - 1 * s],
              rFootTarget: [smallX + 8 * s2, gy],
              lArm: 0.3, lElbow: -0.35,
              rArm: -0.35, rElbow: -0.3,
            },
          });
          // umbrella canopy (drawn behind the main rig so the main face stays clear):
          // wide tilted dome centred over the small character, scalloped lower edge
          const cX = G.cx + 28 * s, cTop = gy - 69 * s, halfW = 28 * s, edgeY = gy - 52 * s;
          ctx.save();
          ctx.translate(cX, edgeY);
          ctx.rotate(-0.1);
          ctx.fillStyle = "#F43F5E"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4 * s; ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(-halfW, 0);
          ctx.quadraticCurveTo(-halfW * 0.75, -(edgeY - cTop), 0, -(edgeY - cTop));
          ctx.quadraticCurveTo(halfW * 0.75, -(edgeY - cTop), halfW, 0);
          for (let i = 3; i >= 0; i--) {
            const x1 = -halfW + (i * halfW * 2) / 4, x2 = -halfW + ((i + 1) * halfW * 2) / 4;
            ctx.quadraticCurveTo((x1 + x2) / 2, 4.5 * s, x2, 0);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
          // ribs from the apex
          ctx.strokeStyle = "rgba(30,27,24,0.4)"; ctx.lineWidth = 1.5 * s;
          [-0.62, -0.22, 0.22, 0.62].forEach((f) => {
            ctx.beginPath();
            ctx.moveTo(0, -(edgeY - cTop) + 1 * s);
            ctx.quadraticCurveTo(f * halfW * 0.55, -(edgeY - cTop) * 0.55, f * halfW, -1 * s);
            ctx.stroke();
          });
          ctx.restore();
          // drips falling from the canopy edges
          ctx.save();
          ctx.fillStyle = "#38BDF8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.2 * s;
          [[cX - 26 * s, edgeY + 6 * s], [cX + 25 * s, edgeY - 1 * s]].forEach(([dx, dy]) => {
            ctx.beginPath(); ctx.ellipse(dx, dy, 1.6 * s, 2.6 * s, 0, 0, TAU); ctx.fill(); ctx.stroke();
          });
          ctx.restore();
        },
        front(ctx, G, e, hand) {
          const s = G.s, gy = G.groundY;
          // umbrella shaft from the canopy centre down to the gripping hand, handle curve just past the hand
          const apexX = G.cx + 28 * s, apexY = gy - 54 * s;
          thickLine(ctx, apexX, apexY, hand[0], hand[1], "#8A5A3B", 2.6 * s);
          // fist wrapped around the shaft at the hand target, so the grip reads at card size
          inkCircle(ctx, hand[0], hand[1], 3.1 * s, "#FFE4C9", 1.7 * s);
          ctx.save();
          ctx.strokeStyle = INK; ctx.lineWidth = 2.2 * s; ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(hand[0], hand[1]);
          ctx.lineTo(hand[0] - 1 * s, hand[1] + 4 * s);
          ctx.quadraticCurveTo(hand[0] - 1 * s, hand[1] + 7 * s, hand[0] + 3 * s, hand[1] + 7.5 * s);
          ctx.stroke();
          ctx.strokeStyle = "#8A5A3B"; ctx.lineWidth = 1.2 * s;
          ctx.beginPath();
          ctx.moveTo(hand[0], hand[1]);
          ctx.lineTo(hand[0] - 1 * s, hand[1] + 4 * s);
          ctx.quadraticCurveTo(hand[0] - 1 * s, hand[1] + 7 * s, hand[0] + 3 * s, hand[1] + 7.5 * s);
          ctx.stroke();
          ctx.restore();
        },
      }),

      /* 6. look like — gaze into a tall floor mirror; a little dog sits beside it */
      makeVerb({
        word: "look like", ipa: "/lʊk laɪk/", zh: "像",
        tip: "照照镜子，又看看旁边的小狗，像不像它？",
        scene: "看起来像：照着镜子，旁边坐着一只小狗",
        skin: { outfit: "#FB7185", accent: "#2F80ED", pants: "#3B3242", shoe: "#FB7185", hat: "beret", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.03, 0.1, e), headTilt: lerp(0, 0.14, e),
            hand: mixHand(G, e, [G.cx + 13 * G.s, G.groundY - 38 * G.s]),
            expr: "joy",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const mx0 = G.cx + 30 * s, mw = 34 * s, my0 = gy - 66 * s, mh = 48 * s;
          // mirror stand feet
          thickLine(ctx, mx0 + 6 * s, gy - 18 * s, mx0 - 2 * s, gy - 1 * s, "#8A5A3B", 2.6 * s);
          thickLine(ctx, mx0 + mw - 6 * s, gy - 18 * s, mx0 + mw + 2 * s, gy - 1 * s, "#8A5A3B", 2.6 * s);
          // frame + glass
          inkRect(ctx, mx0, my0, mw, mh, "#F59E0B", 2.4 * s, 3 * s);
          inkRect(ctx, mx0 + 3 * s, my0 + 3 * s, mw - 6 * s, mh - 6 * s, "#BAE6FD", 2 * s, 2 * s);
          // shine streaks
          ctx.save();
          ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 2.4 * s; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(mx0 + 8 * s, my0 + 7 * s); ctx.lineTo(mx0 + 15 * s, my0 + 20 * s); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(mx0 + 14 * s, my0 + 5 * s); ctx.lineTo(mx0 + 20 * s, my0 + 16 * s); ctx.stroke();
          ctx.restore();
          // reflection: mini dog head inside the glass (what the character "looks like")
          ctx.save();
          ctx.translate(mx0 + mw * 0.42, my0 + 17 * s);
          ctx.scale(0.62, 0.62);
          drawDog(ctx, 0, 10 * s, s, false, "#8A5A3B");
          ctx.restore();
        },
        front(ctx, G, e) {
          const s = G.s;
          // the real little dog sitting beside / in front of the mirror base
          drawDog(ctx, G.cx + 30 * s, G.groundY - 1 * s, s * 0.92, false, "#8A5A3B");
        },
      }),

      /* 7. look out — surprised, palm up in a stop/warning gesture toward a big warning sign */
      makeVerb({
        word: "look out", ipa: "/lʊk aʊt/", zh: "小心！",
        tip: "吃惊地举起手掌喊停，提醒对方当心。",
        scene: "小心提醒：惊讶地举手掌，喊人当心前面",
        skin: { outfit: "#E11D48", accent: "#FFFFFF", pants: "#1E293B", shoe: "#E11D48", hat: "cap", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.03, -0.12, e), headTilt: lerp(0, -0.18, e),
            hand: mixHand(G, e, [G.cx + 19 * G.s, G.groundY - 38 * G.s]),
            expr: e > 0.18 ? "surprise" : "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          // warning sign board on a post, right side (~38s wide incl. post)
          const sx0 = G.cx + 27 * s;
          thickLine(ctx, sx0 + 17 * s, gy - 22 * s, sx0 + 17 * s, gy - 1 * s, "#8A5A3B", 3 * s);
          // triangle sign
          ctx.save();
          ctx.fillStyle = "#FFD43B"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4 * s; ctx.lineJoin = "round";
          ctx.beginPath();
          ctx.moveTo(sx0 + 17 * s, gy - 58 * s);
          ctx.lineTo(sx0 + 36 * s, gy - 26 * s);
          ctx.lineTo(sx0 - 2 * s, gy - 26 * s);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
          textLines(ctx, sx0 + 17 * s, gy - 36 * s, ["!"], INK, s, 13, 13);
        },
        front(ctx, G, e) {
          // attention bursts by the raised palm once the warning lands
          if (e > 0.55) {
            const s = G.s;
            const hx = G.cx + 19 * s, hy = G.groundY - 41 * s;
            ctx.save();
            ctx.strokeStyle = "#E11D48"; ctx.lineWidth = 2.6 * s; ctx.lineCap = "round";
            [[-1, -0.5], [0.3, -1], [1, -0.4]].forEach(([dx, dy]) => {
              ctx.beginPath();
              ctx.moveTo(hx + dx * 6 * s, hy + dy * 6 * s);
              ctx.lineTo(hx + dx * 10 * s, hy + dy * 10 * s);
              ctx.stroke();
            });
            ctx.restore();
          }
        },
      }),

      /* 8. look through — holding a big magazine with both hands, right page flips over */
      makeVerb({
        word: "look through", ipa: "/lʊk θruː/", zh: "翻看",
        tip: "双手捧着杂志，一页一页往后翻。",
        scene: "翻看杂志：捧着杂志，一页页往后翻看",
        cxF: 0.32,
        skin: { outfit: "#7C3AED", accent: "#FFD43B", pants: "#2B2440", shoe: "#7C3AED", hat: "hairTuft", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.04, 0.16, e), headTilt: lerp(0, 0.32, e),
            hand: mixHand(G, e, [G.cx + 16 * G.s, G.groundY - 20 * G.s]),
            farHand: mixHand(G, e, [G.cx + 13 * G.s, G.groundY - 21 * G.s]),
            expr: "smile",
          };
        },
        front(ctx, G, e) {
          const s = G.s;
          const x0 = G.cx + 14 * s, y0 = G.groundY - 46 * s, wdt = 37 * s, hgt = 27 * s;
          const mid = x0 + wdt / 2;
          const flip = seg(e, 0.35, 0.85); // 0 = right page closed, 1 = flipped to the left
          // cover back plate (colour) slightly larger than the spread
          inkRect(ctx, x0 - 1.2 * s, y0 - 1.2 * s, wdt + 2.4 * s, hgt + 2.4 * s, "#F43F5E", 2.3 * s, 1.4 * s);
          // left page (static content: big star picture)
          inkRect(ctx, x0, y0, wdt / 2, hgt, "#FFFDF5", 2.1 * s, 1 * s);
          drawStarShape(ctx, x0 + wdt * 0.25, y0 + hgt * 0.42, 7 * s, 3.4 * s, "#FFD43B", 1.9 * s);
          ctx.save();
          ctx.strokeStyle = "#9AA3B2"; ctx.lineWidth = 1.4 * s; ctx.lineCap = "round";
          [0.68, 0.8, 0.92].forEach((f) => {
            ctx.beginPath(); ctx.moveTo(x0 + 3 * s, y0 + hgt * f); ctx.lineTo(mid - 3 * s, y0 + hgt * f); ctx.stroke();
          });
          ctx.restore();
          // right page: shrinks to the spine mid-flip, then grows on the left with its back side
          const fw = Math.abs(Math.cos(flip * Math.PI)) * (wdt / 2);
          const px = flip < 0.5 ? mid : mid - fw;
          inkRect(ctx, px, y0, Math.max(fw, 0.8 * s), hgt, flip < 0.5 ? "#FFF6E5" : "#FFE9D6", 2.1 * s, 1 * s);
          if (fw > 7 * s) {
            const ccx = flip < 0.5 ? px + fw / 2 : px + fw / 2;
            if (flip < 0.5) {
              ctx.save();
              ctx.fillStyle = "#38BDF8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8 * s;
              ctx.beginPath(); ctx.arc(ccx, y0 + hgt * 0.4, 5.5 * s, 0, TAU); ctx.fill(); ctx.stroke();
              ctx.restore();
            } else {
              drawStarShape(ctx, px + fw / 2, y0 + hgt * 0.34, 6 * s, 2.9 * s, "#F43F5E", 1.8 * s);
              ctx.save();
              ctx.strokeStyle = "#9AA3B2"; ctx.lineWidth = 1.4 * s; ctx.lineCap = "round";
              [0.58, 0.72, 0.86].forEach((f) => {
                ctx.beginPath(); ctx.moveTo(px + 3 * s, y0 + hgt * f); ctx.lineTo(px + fw - 3 * s, y0 + hgt * f); ctx.stroke();
              });
              ctx.restore();
            }
          }
          // spine line over the flip
          ctx.save();
          ctx.strokeStyle = INK; ctx.lineWidth = 2 * s;
          ctx.beginPath(); ctx.moveTo(mid, y0 + 0.5 * s); ctx.lineTo(mid, y0 + hgt - 0.5 * s); ctx.stroke();
          ctx.restore();
        },
      }),

      /* 9. look up to — gaze up at a tall teacher standing on the right */
      makeVerb({
        word: "look up to", ipa: "/lʊk ʌp tuː/", zh: "仰望",
        tip: "仰起头看着高个子的老师，指着老师表敬佩。",
        scene: "仰望老师：仰着头看着高个老师，伸手指着她",
        cxF: 0.27,
        skin: { outfit: "#2DD4BF", accent: "#F43F5E", pants: "#334155", shoe: "#2DD4BF", hat: "sprout", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.02, -0.14, e), headTilt: lerp(0, -0.4, e),
            hand: mixHand(G, e, [G.cx + 15 * G.s, G.groundY - 50 * G.s]),
            expr: "joy",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const st = s * 1.12;
          const tx = G.cx + 46 * s;
          drawShadow(ctx, tx, gy, 19 * st, 0.12);
          drawToyRig(ctx, {
            cx: tx, hipY: gy - 20 * st, s: st, facing: -1, t: G.t,
            lean: 0.08, headTilt: 0.22,
            skin: { outfit: "#F59E0B", accent: "#1E293B", pants: "#2B2440", shoe: "#1E293B", hat: "tophat", expr: "smile", collar: true },
            pose: {
              lFootTarget: [tx - 8 * st, gy],
              rFootTarget: [tx + 9 * st, gy],
              lArm: 0.35, lElbow: -0.35,
              rArm: -0.4, rElbow: -0.3,
            },
          });
        },
      }),

      /* 10. look over — lean over a short desk checking a big homework sheet with a pencil */
      makeVerb({
        word: "look over", ipa: "/lʊk ˈəʊvə(r)/", zh: "检查",
        tip: "俯身凑近作业纸，拿着笔在上面检查。",
        scene: "检查作业：俯身看着作业纸，手里的笔在上面核对",
        skin: { outfit: "#2563EB", accent: "#FFD43B", pants: "#1E293B", shoe: "#EF4444", hat: "cap", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.05, 0.38, e), headTilt: lerp(0, 0.38, e),
            hand: mixHand(G, e, [G.cx + 20 * G.s, G.groundY - 24 * G.s]),
            expr: "determined",
          };
        },
        back(ctx, G, e) {
          drawDeskSeg(ctx, G, G.cx + 9 * G.s, G.cx + 47 * G.s, G.groundY - 19 * G.s);
        },
        front(ctx, G, e, hand) {
          const s = G.s;
          const x0 = G.cx + 14 * s, topY = G.groundY - 19 * s, wdt = 34 * s, hgt = 17 * s;
          // homework sheet, slightly tilted face-up
          ctx.save();
          ctx.translate(x0 + wdt / 2, topY - hgt / 2);
          ctx.rotate(-0.14);
          inkRect(ctx, -wdt / 2, -hgt / 2, wdt, hgt, "#FFFDF5", 2.3 * s, 1 * s);
          ctx.strokeStyle = "#9AA3B2"; ctx.lineWidth = 1.3 * s; ctx.lineCap = "round";
          for (let i = 0; i < 3; i++) {
            const ly = (-hgt / 2 + 4.5 * s) + i * 4.2 * s;
            ctx.beginPath(); ctx.moveTo(-wdt / 2 + 3 * s, ly); ctx.lineTo(wdt / 2 - 3 * s, ly); ctx.stroke();
          }
          // red ticks appear as the check proceeds
          ctx.strokeStyle = "#EF4444"; ctx.lineWidth = 2 * s;
          const ticks = clamp(Math.floor(e * 4), 0, 3);
          for (let i = 0; i < ticks; i++) {
            const tx = wdt / 2 - 7 * s, ty = (-hgt / 2 + 4.2 * s) + i * 4.2 * s;
            ctx.beginPath();
            ctx.moveTo(tx - 2 * s, ty + 0.4 * s);
            ctx.lineTo(tx - 0.6 * s, ty + 1.8 * s);
            ctx.lineTo(tx + 2.2 * s, ty - 1.8 * s);
            ctx.stroke();
          }
          ctx.restore();
          // pencil from the hand down to the sheet
          const tip = [G.cx + 31 * s, topY - 6 * s];
          thickLine(ctx, hand[0], hand[1], tip[0], tip[1], "#F59E0B", 3 * s);
          ctx.save();
          ctx.fillStyle = "#FCE7C8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7 * s;
          ctx.beginPath();
          ctx.moveTo(tip[0] - 2.2 * s, tip[1] - 3.4 * s);
          ctx.lineTo(tip[0] + 2.2 * s, tip[1] - 3.4 * s);
          ctx.lineTo(tip[0], tip[1]);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
        },
      }),

      /* 11. look forward to — excited gaze at a big calendar with a starred day */
      makeVerb({
        word: "look forward to", ipa: "/lʊk ˈfɔːwəd tuː/", zh: "期待",
        tip: "兴奋地看着日历上圈着星星的那一天，满怀期待。",
        scene: "满怀期待：兴奋地看着日历上星星标出的日子",
        skin: { outfit: "#E11D48", accent: "#FFD43B", pants: "#2B2440", shoe: "#FFD43B", hat: "headband", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.02, -0.08, e), headTilt: lerp(0, -0.3, e),
            hand: mixHand(G, e, [G.cx + 16 * G.s, G.groundY - 48 * G.s]),
            expr: e > 0.4 ? "joy" : "smile",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const x0 = G.cx + 24 * s, y0 = gy - 70 * s, wdt = 38 * s, hgt = 34 * s;
          drawShadow(ctx, x0 + wdt / 2, gy, 16 * s, 0.08);
          // hanging calendar board (top bar + strings)
          ctx.save();
          ctx.strokeStyle = INK; ctx.lineWidth = 2 * s; ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(x0 + 4 * s, y0 + 1 * s); ctx.lineTo(x0 + 10 * s, y0 - 7 * s);
          ctx.moveTo(x0 + wdt - 4 * s, y0 + 1 * s); ctx.lineTo(x0 + wdt - 10 * s, y0 - 7 * s);
          ctx.stroke();
          ctx.restore();
          inkRect(ctx, x0 - 1.5 * s, y0, wdt + 3 * s, 7 * s, "#E11D48", 2.3 * s, 1.5 * s);
          textLines(ctx, x0 + wdt / 2, y0 + 3.6 * s, ["★ BIG DAY ★"], "#FFFFFF", s, 3.4, 3);
          inkRect(ctx, x0, y0 + 7 * s, wdt, hgt, "#FFFDF5", 2.4 * s, 1.2 * s);
          // date grid
          ctx.save();
          ctx.fillStyle = "#CBD5E1";
          for (let r2 = 0; r2 < 3; r2++) {
            for (let c2 = 0; c2 < 5; c2++) {
              ctx.beginPath();
              ctx.roundRect(x0 + 3.5 * s + c2 * 7.2 * s, y0 + 10.5 * s + r2 * 7.4 * s, 5.4 * s, 5.4 * s, 1.4 * s);
              ctx.fill();
            }
          }
          ctx.restore();
          // the awaited day: red circle + star that pops in and holds
          const starE = seg(e, 0.45, 0.75);
          const scx2 = x0 + 3.5 * s + 3 * 7.2 * s + 2.7 * s;
          const scy2 = y0 + 10.5 * s + 7.4 * s + 2.7 * s;
          if (starE > 0.02) {
            ctx.save();
            ctx.strokeStyle = "#E11D48"; ctx.lineWidth = 2.2 * s;
            ctx.beginPath(); ctx.arc(scx2, scy2, (4.6 + 1.2 * starE) * s, 0, TAU); ctx.stroke();
            ctx.restore();
            drawStarShape(ctx, scx2, scy2, 5.2 * s * (0.4 + 0.6 * starE), 2.5 * s * (0.4 + 0.6 * starE), "#FFD43B", 1.8 * s);
          }
          // easel leg under the board's right end
          thickLine(ctx, x0 + wdt - 5 * s, y0 + hgt, x0 + wdt - 2 * s, gy - 1 * s, "#8A5A3B", 2.6 * s);
        },
      }),

      /* 12. have a look — magnifying glass held up to a big poster on a board */
      makeVerb({
        word: "have a look", ipa: "/hæv ə lʊk/", zh: "看一看",
        tip: "拿起放大镜凑近海报，仔细看个清楚。",
        scene: "看一看海报：举着放大镜凑近大海报看",
        skin: { outfit: "#F59E0B", accent: "#2563EB", pants: "#334155", shoe: "#F59E0B", hat: "beanie", collar: true },
        pose(G, e) {
          return {
            lean: lerp(0.03, 0.14, e), headTilt: lerp(0, 0.06, e),
            hand: mixHand(G, e, [G.cx + 16 * G.s, G.groundY - 43 * G.s]),
            expr: "determined",
          };
        },
        back(ctx, G, e) {
          const s = G.s, gy = G.groundY;
          const x0 = G.cx + 26 * s, y0 = gy - 68 * s, wdt = 38 * s, hgt = 46 * s;
          // board legs
          thickLine(ctx, x0 + 4 * s, y0 + hgt, x0 + 1 * s, gy - 1 * s, "#8A5A3B", 2.8 * s);
          thickLine(ctx, x0 + wdt - 4 * s, y0 + hgt, x0 + wdt - 1 * s, gy - 1 * s, "#8A5A3B", 2.8 * s);
          // poster
          inkRect(ctx, x0, y0, wdt, hgt, "#38BDF8", 2.4 * s, 1.5 * s);
          inkRect(ctx, x0 + 2.5 * s, y0 + 2.5 * s, wdt - 5 * s, hgt - 5 * s, "#E0F2FE", 1.8 * s, 1 * s);
          drawStarShape(ctx, x0 + wdt * 0.5, y0 + hgt * 0.38, 10 * s, 4.8 * s, "#F59E0B", 2.2 * s);
          textLines(ctx, x0 + wdt * 0.5, y0 + hgt * 0.68, ["LOOK!"], INK, s, 6, 6);
          ctx.save();
          ctx.fillStyle = "#F43F5E";
          ctx.beginPath(); ctx.roundRect(x0 + wdt * 0.28, y0 + hgt * 0.78, wdt * 0.44, 3.4 * s, 1.7 * s); ctx.fill();
          ctx.restore();
        },
        front(ctx, G, e, hand) {
          const s = G.s;
          // magnifier: handle gripped at the hand, lens ring centred up-right of the hand
          const lx = hand[0] + 10 * s, ly = hand[1] - 5 * s, lr = 11 * s;
          thickLine(ctx, hand[0], hand[1], lx - lr * 0.62, ly + lr * 0.62, "#8A5A3B", 3.2 * s);
          ctx.save();
          ctx.fillStyle = "rgba(186,230,253,0.45)";
          ctx.strokeStyle = INK; ctx.lineWidth = 3 * s;
          ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = "#92400E"; ctx.lineWidth = 1.6 * s;
          ctx.beginPath(); ctx.arc(lx, ly, lr - 0.8 * s, 0, TAU); ctx.stroke();
          // magnified star inside the lens
          drawStarShape(ctx, lx, ly, 6.5 * s, 3.1 * s, "#F59E0B", 1.8 * s);
          ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 2 * s; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(lx - 6 * s, ly - 7 * s); ctx.lineTo(lx - 2.5 * s, ly - 3.5 * s); ctx.stroke();
          ctx.restore();
        },
      }),
    ],
  };
})(window);
