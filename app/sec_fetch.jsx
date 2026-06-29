/* Xentrix — LedgerFetch : "DOSSIER ASSEMBLY" 자료수집 액션화면 (v3 밀집 그래프)
   - canvas force-directed 별자리: 7공부 × 2중 가지치기 링 = 수백 노드 (옵시디언 그래프뷰)
   - theme "light"(고객 기본) / "dark"(자비스 HUD) 토글
   - 손 모션: 패럴럭스 + 커서 척력 + 클릭 충격파
   - AI 음성 TTS + 음성 호출 STT (ROI/보고서/평가)
   - 클러스터 라벨 + 좌측 터미널 로그 스트림
   - 100% 도달 시 자동종료 안 함 → 탐색 상태로 정지, "분석 시작" CTA로 진행 */

const FETCH_SRC = [
  { key: "토지대장",        gov: "정부24",         tok: 180 },
  { key: "건축물대장",      gov: "세움터",          tok: 210 },
  { key: "토지이용계획",    gov: "토지이음",        tok: 160 },
  { key: "인근 실거래",     gov: "국토부 RTMS",     tok: 240 },
  { key: "개별공시지가",    gov: "공시가격알리미",   tok: 150 },
  { key: "등기·권리관계",   gov: "인터넷등기소",     tok: 170 },
  { key: "인근 호재·인허가", gov: "세움터·고시",     tok: 130 },
];   // Σ tok = 1,240

const F_INTRO = 900, F_STEP = 1080, F_DUR = 900;
const F_DONET = F_INTRO + (FETCH_SRC.length - 1) * F_STEP + F_DUR;   // ≈ 8.3s
const rnd = (a, b) => a + Math.random() * (b - a);

const VOICE_MAP = [
  { kw: ["로이", "알오아이", "아르오아이", "수익", "수익률", "평가", "감정", "value"], route: "valuation" },
  { kw: ["보고서", "리포트", "레포트", "report"], route: "report" },
];

function fetchTheme(name) {
  if (name === "dark") return {
    bg: "#070B18", trail: "rgba(7,11,24,0.30)",
    linkIdle: "120,140,190", linkIdleA: 0.06, linkLive: "43,89,255", linkDone: "184,137,59",
    nodeIdle: "#2c3656", satLive: "#8fa4dc", satGlow: "rgba(43,89,255,0.55)",
    harv: "#E3C285", harvGlow: "rgba(184,137,59,0.7)",
    srcLive: "#5B82FF", srcLiveGlow: "rgba(43,89,255,0.9)", srcDone: "#E3C285", srcDoneGlow: "rgba(184,137,59,0.85)",
    hubFill: "#0B1020", hubRing: "#2B59FF", hubArc: "#E3C285", hubText: "#EEF2FB", hubGlow: "rgba(43,89,255,0.9)",
    label: "#cbd3e8", labelDim: "#5f6a87",
    glow: true, vignette: "radial-gradient(ellipse 72% 64% at 50% 50%, transparent 38%, rgba(5,8,18,.82) 100%)", sweepGrad: true,
    uiText: "#EEF2FB", uiMuted: "#9BA6C2", uiFaint: "#6b7591",
    panelLive: "rgba(43,89,255,.14)", panelLiveB: "rgba(43,89,255,.4)",
    panelDone: "rgba(184,137,59,.10)", panelDoneB: "rgba(184,137,59,.28)",
    panelIdle: "rgba(255,255,255,.025)", panelIdleB: "rgba(255,255,255,.06)", panelShadow: "none",
    chip: "rgba(255,255,255,.06)", chipB: "rgba(255,255,255,.14)",
    tok: "#fff", gold: "#E3C285", cobaltText: "#9db4ff",
    barTrack: "rgba(255,255,255,.08)", barGlow: "0 0 12px rgba(43,89,255,.7)",
    dotDone: "#B8893B", dotLive: "rgba(43,89,255,.25)", dotIdle: "rgba(255,255,255,.06)", dotInner: "#6b7591", dotGlow: "0 0 8px #E3C285",
    logBg: "rgba(10,15,32,.55)", logB: "rgba(255,255,255,.07)", logText: "#9fb0d8", logHi: "#E3C285",
    ctaBg: "#2B59FF", ctaText: "#fff", ctaGlow: "0 0 28px rgba(43,89,255,.6)",
  };
  return {  // light (고객 기본)
    bg: "#F5F1E8", trail: "rgba(245,241,232,0.40)",
    linkIdle: "160,150,128", linkIdleA: 0.12, linkLive: "43,89,255", linkDone: "184,137,59",
    nodeIdle: "#cdc4b1", satLive: "#2B59FF", satGlow: "rgba(43,89,255,0.26)",
    harv: "#B8893B", harvGlow: "rgba(184,137,59,0.32)",
    srcLive: "#1E45E0", srcLiveGlow: "rgba(43,89,255,0.4)", srcDone: "#B8893B", srcDoneGlow: "rgba(184,137,59,0.4)",
    hubFill: "#FFFFFF", hubRing: "#2B59FF", hubArc: "#B8893B", hubText: "#0B1020", hubGlow: "rgba(43,89,255,0.3)",
    label: "#3a3f4a", labelDim: "#a1a4ab",
    glow: false, vignette: null, sweepGrad: false,
    uiText: "#1d1d1f", uiMuted: "#6e7280", uiFaint: "#a1a4ab",
    panelLive: "rgba(43,89,255,.07)", panelLiveB: "rgba(43,89,255,.32)",
    panelDone: "rgba(184,137,59,.10)", panelDoneB: "rgba(184,137,59,.30)",
    panelIdle: "#ffffff", panelIdleB: "#e6e0d2", panelShadow: "0 1px 3px rgba(90,75,40,.07)",
    chip: "#ffffff", chipB: "#e0d9c8",
    tok: "#0B1020", gold: "#7A5A22", cobaltText: "#1E45E0",
    barTrack: "#e6e0d2", barGlow: "none",
    dotDone: "#B8893B", dotLive: "rgba(43,89,255,.18)", dotIdle: "#ece6d8", dotInner: "#a1a4ab", dotGlow: "none",
    logBg: "rgba(255,255,255,.72)", logB: "#e6e0d2", logText: "#5a5346", logHi: "#7A5A22",
    ctaBg: "#0B1020", ctaText: "#fff", ctaGlow: "0 8px 24px rgba(11,16,32,.22)",
  };
}

function LedgerFetch({ D, target = "valuation", theme = "light", onDone, onCancel }) {
  const R = React;
  const cvs = R.useRef(null), sim = R.useRef(null), raf = R.useRef(0);
  const mouse = R.useRef({ x: 0, y: 0, on: false, burst: null });
  const spoke = R.useRef(new Set()), logged = R.useRef(new Set());
  const doneRef = R.useRef(false), endedRef = R.useRef(false), voiceRef = R.useRef(true);
  const recog = R.useRef(null), finishRef = R.useRef(null), micRef = R.useRef(false);

  const [th, setTh] = R.useState(theme); const thRef = R.useRef(theme);
  const [voice, setVoice] = R.useState(true);
  const [mic, setMic] = R.useState(false); const [heard, setHeard] = R.useState("");
  const [hud, setHud] = R.useState({ tok: 0, dp: 0, prog: 0, st: FETCH_SRC.map(() => "idle"), narr: "수집 준비", done: false, log: [] });

  const p = D.property;
  const tgtLabel = target === "report" ? "보고서" : "감정평가";

  const speak = (t) => {
    if (!voiceRef.current || !window.speechSynthesis) return;
    try { const u = new SpeechSynthesisUtterance(t); u.lang = "ko-KR"; u.rate = 1.08; u.volume = 0.9; window.speechSynthesis.speak(u); } catch (e) {}
  };

  const build = (w, h) => {
    const cx = w / 2, cy = h / 2;
    const nodes = [], links = [];
    const hub = { x: cx, y: cy, vx: 0, vy: 0, r: 26, kind: "hub", depth: 0 };
    nodes.push(hub);
    const ring = Math.min(w, h) * 0.31;
    let totalSat = 0;
    FETCH_SRC.forEach((s, i) => {
      const ang = -Math.PI / 2 + (i / FETCH_SRC.length) * Math.PI * 2;
      const ax = cx + Math.cos(ang) * ring, ay = cy + Math.sin(ang) * ring;
      const src = { x: ax + rnd(-16, 16), y: ay + rnd(-16, 16), vx: 0, vy: 0, ax, ay, r: 11, kind: "src", si: i, depth: 0.016, name: s.key, gov: s.gov, lx: Math.cos(ang), ly: Math.sin(ang) };
      nodes.push(src);
      links.push({ a: hub, b: src, base: ring, kind: "spoke", si: i });
      // 1차 가지(가까운 마디) — 트리 분기
      const inner = 5 + (Math.random() * 3 | 0);
      const branch = [];
      for (let b = 0; b < inner; b++) {
        const a1 = ang + rnd(-0.5, 0.5), r1 = ring + rnd(40, 92);
        const bx = cx + Math.cos(a1) * r1, by = cy + Math.sin(a1) * r1;
        const nd = { x: bx, y: by, vx: 0, vy: 0, ax: bx, ay: by, r: rnd(3.2, 5), kind: "sat", si: i, k: totalSat++, harv: false, dead: false, depth: rnd(0.035, 0.06), hstart: 0 };
        nodes.push(nd); branch.push(nd);
        links.push({ a: src, b: nd, base: rnd(40, 82), kind: "twig", si: i });
      }
      // 2차 잎(바깥 점들) — 가까운 1차 마디에 매달림
      const leaves = 14 + (Math.random() * 12 | 0);
      const all = branch.slice();
      for (let l = 0; l < leaves; l++) {
        const a2 = ang + rnd(-0.72, 0.72), r2 = ring + rnd(95, 210);
        const lx = cx + Math.cos(a2) * r2, ly = cy + Math.sin(a2) * r2;
        const nd = { x: lx, y: ly, vx: 0, vy: 0, ax: lx, ay: ly, r: rnd(1.7, 3.6), kind: "sat", si: i, k: totalSat++, harv: false, dead: false, depth: rnd(0.06, 0.1), hstart: 0 };
        nodes.push(nd); all.push(nd);
        const par = branch[(Math.random() * branch.length) | 0];
        links.push({ a: par, b: nd, base: rnd(34, 78), kind: "twig", si: i });
      }
      // 클러스터 내 거미줄
      for (let x = 0; x < 6; x++) {
        const a = all[(Math.random() * all.length) | 0], b = all[(Math.random() * all.length) | 0];
        if (a !== b) links.push({ a, b, base: 58, kind: "web", si: i });
      }
      // 수집 흡수 순서(hstart) — 잎부터 안쪽으로
      const mine = nodes.filter(n => n.kind === "sat" && n.si === i);
      mine.forEach((n, idx) => { n.hstart = F_INTRO + i * F_STEP + (idx / mine.length) * F_DUR; });
    });
    return { nodes, links, hub, cx, cy, w, h, totalSat };
  };

  const srcState = (i, t) => { const s0 = F_INTRO + i * F_STEP; return t < s0 ? "idle" : t < s0 + F_DUR ? "live" : "done"; };

  const step = (S, t) => {
    const { nodes, links, hub } = S, n = nodes.length, m = mouse.current;
    // 클릭 충격파
    let burst = null;
    if (m.burst && !m.burst.used) { burst = m.burst; m.burst.used = true; }
    for (let i = 0; i < n; i++) {
      const a = nodes[i]; if (a.dead) continue;
      for (let j = i + 1; j < n; j++) {
        const b = nodes[j]; if (b.dead) continue;
        let dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 < 1) d2 = 1; if (d2 > 20000) continue;
        const d = Math.sqrt(d2), f = 1150 / d2, ux = dx / d, uy = dy / d;
        if (a.kind !== "hub") { a.vx += ux * f; a.vy += uy * f; }
        if (b.kind !== "hub") { b.vx -= ux * f; b.vy -= uy * f; }
      }
    }
    for (const L of links) {
      const a = L.a, b = L.b;
      if (a.dead || b.dead || (L.kind === "twig" && b.harv)) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
      const f = (d - L.base) * 0.012, ux = dx / d, uy = dy / d;
      if (a.kind !== "hub") { a.vx += ux * f; a.vy += uy * f; }
      if (b.kind !== "hub") { b.vx -= ux * f; b.vy -= uy * f; }
    }
    for (const nd of nodes) {
      if (nd.kind === "hub" || nd.dead) continue;
      if (nd.kind === "src") { nd.vx += (nd.ax - nd.x) * 0.02 + rnd(-0.05, 0.05); nd.vy += (nd.ay - nd.y) * 0.02 + rnd(-0.05, 0.05); }
      else {
        if (!nd.harv && t > nd.hstart) nd.harv = true;
        if (nd.harv) {
          const dx = hub.x - nd.x, dy = hub.y - nd.y, d = Math.hypot(dx, dy) || 1;
          nd.vx += (dx / d) * 0.9; nd.vy += (dy / d) * 0.9; nd.r *= 0.976;
          if (d < hub.r + 5 || nd.r < 0.6) nd.dead = true;
        } else { nd.vx += (nd.ax - nd.x) * 0.009 + rnd(-0.13, 0.13); nd.vy += (nd.ay - nd.y) * 0.009 + rnd(-0.13, 0.13); }
      }
      if (m.on && nd.kind !== "hub") {
        const dx = nd.x - m.x, dy = nd.y - m.y, d2 = dx * dx + dy * dy;
        if (d2 < 22000 && d2 > 1) { const d = Math.sqrt(d2), f = (1 - d / 148) * 3.4; if (f > 0) { nd.vx += (dx / d) * f; nd.vy += (dy / d) * f; } }
      }
      if (burst) {
        const dx = nd.x - burst.x, dy = nd.y - burst.y, d2 = dx * dx + dy * dy;
        if (d2 < 90000 && d2 > 1) { const d = Math.sqrt(d2), f = (1 - d / 300) * 16; if (f > 0) { nd.vx += (dx / d) * f; nd.vy += (dy / d) * f; } }
      }
      nd.vx *= 0.86; nd.vy *= 0.86; nd.x += nd.vx; nd.y += nd.vy;
    }
  };

  const draw = (S, t, ctx, T) => {
    const { nodes, links, hub, w, h, cx, cy } = S, m = mouse.current;
    const ox = m.on ? (m.x - cx) : 0, oy = m.on ? (m.y - cy) : 0;
    const PX = (nd) => nd.x + ox * nd.depth, PY = (nd) => nd.y + oy * nd.depth;
    ctx.fillStyle = T.trail; ctx.fillRect(0, 0, w, h);

    for (const L of links) {
      const a = L.a, b = L.b; if (a.dead || b.dead) continue;
      const st = srcState(L.si, t); let col, al;
      if (st === "live") { col = T.linkLive; al = L.kind === "spoke" ? 0.5 : 0.26; }
      else if (st === "done") { col = T.linkDone; al = L.kind === "spoke" ? 0.4 : 0.15; }
      else { col = T.linkIdle; al = T.linkIdleA; }
      ctx.strokeStyle = `rgba(${col},${al})`; ctx.lineWidth = L.kind === "spoke" ? 1.4 : 0.7;
      ctx.beginPath(); ctx.moveTo(PX(a), PY(a)); ctx.lineTo(PX(b), PY(b)); ctx.stroke();
    }
    for (const nd of nodes) {
      if (nd.dead || nd.kind === "hub") continue;
      const st = srcState(nd.si, t); let col, glow;
      if (nd.kind === "src") { if (st === "live") { col = T.srcLive; glow = T.srcLiveGlow; } else if (st === "done") { col = T.srcDone; glow = T.srcDoneGlow; } else { col = T.nodeIdle; glow = null; } }
      else { if (st === "idle") { col = T.nodeIdle; glow = null; } else if (nd.harv) { col = T.harv; glow = T.harvGlow; } else { col = T.satLive; glow = T.satGlow; } }
      const pulse = st === "live" ? 1 + 0.35 * Math.sin(t / 90 + nd.si) : 1;
      ctx.shadowBlur = !glow ? 0 : (nd.kind === "src" ? (T.glow ? 22 : 8) : (T.glow ? 8 : 2.5));
      ctx.shadowColor = glow || "rgba(0,0,0,0)"; ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(PX(nd), PY(nd), Math.max(0.6, nd.r * pulse), 0, 7); ctx.fill();
    }
    ctx.shadowBlur = 0;
    // 클러스터 라벨
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (const nd of nodes) {
      if (nd.kind !== "src") continue;
      const st = srcState(nd.si, t);
      const px = PX(nd) + nd.lx * 16, py = PY(nd) + nd.ly * 16 - 14;
      ctx.font = "700 12px Paperlogy, sans-serif";
      ctx.fillStyle = st === "idle" ? T.labelDim : T.label;
      ctx.fillText(nd.name, px, py);
      ctx.font = "600 10px Paperlogy, sans-serif"; ctx.fillStyle = T.labelDim;
      ctx.fillText(st === "done" ? `+${FETCH_SRC[nd.si].tok} tok` : nd.gov, px, py + 13);
    }
    // 스윕
    const sa = (t / 760) % (Math.PI * 2), sR = Math.min(w, h) * 0.42;
    const ex = hub.x + Math.cos(sa) * sR, ey = hub.y + Math.sin(sa) * sR;
    if (T.sweepGrad) { const g = ctx.createLinearGradient(hub.x, hub.y, ex, ey); g.addColorStop(0, "rgba(43,89,255,0.4)"); g.addColorStop(1, "rgba(43,89,255,0)"); ctx.strokeStyle = g; }
    else ctx.strokeStyle = "rgba(43,89,255,0.16)";
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hub.x, hub.y); ctx.lineTo(ex, ey); ctx.stroke();
    // 허브
    const hp = 1 + 0.12 * Math.sin(t / 240);
    ctx.shadowBlur = T.glow ? 38 : 14; ctx.shadowColor = T.hubGlow; ctx.fillStyle = T.hubFill;
    ctx.beginPath(); ctx.arc(hub.x, hub.y, hub.r * hp + 6, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    ctx.lineWidth = 2; ctx.strokeStyle = T.hubRing; ctx.beginPath(); ctx.arc(hub.x, hub.y, hub.r * hp, 0, 7); ctx.stroke();
    const arcA = (t / 500) % (Math.PI * 2); ctx.lineWidth = 2.4; ctx.strokeStyle = T.hubArc;
    ctx.beginPath(); ctx.arc(hub.x, hub.y, hub.r * hp + 10, arcA, arcA + 1.1); ctx.stroke();
    ctx.fillStyle = T.hubText; ctx.font = "700 13px Paperlogy, sans-serif"; ctx.fillText("XP", hub.x, hub.y);
  };

  R.useEffect(() => {
    const c = cvs.current, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w, h, ctx;
    const setup = () => {
      const r = c.getBoundingClientRect(); w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr; ctx = c.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sim.current = build(w, h); ctx.fillStyle = fetchTheme(thRef.current).bg; ctx.fillRect(0, 0, w, h);
    };
    setup();
    const onResize = () => setup(); window.addEventListener("resize", onResize);
    const t0 = performance.now();
    speak(`${tgtLabel} 자료 수집을 시작합니다.`);
    let lastHud = 0; let logArr = [`▸ PNU ${D.pnu} 확인`, `▸ ${p.addrJibun} 좌표 매핑`];
    const loop = (now) => {
      const t = now - t0, S = sim.current, T = fetchTheme(thRef.current);
      step(S, t); draw(S, t, ctx, T);
      for (let i = 0; i < FETCH_SRC.length; i++) {
        const ss = srcState(i, t);
        if (ss === "live" && !logged.current.has("L" + i)) { logged.current.add("L" + i); logArr.push(`▸ ${FETCH_SRC[i].gov} 연계 · ${FETCH_SRC[i].key} 요청`); }
        if (ss === "done" && !spoke.current.has(i)) { spoke.current.add(i); speak(`${FETCH_SRC[i].key} 확보.`); logArr.push(`  ✓ ${FETCH_SRC[i].key} 수신 (+${FETCH_SRC[i].tok} tok)`); }
      }
      if (t >= F_DONET && !endedRef.current) { endedRef.current = true; speak("자료 수집 완료. 분석을 시작할 수 있습니다."); logArr.push("▸ DOSSIER 정합성 검증 완료 · 대기"); }
      if (t - lastHud > 70) {
        lastHud = t;
        let tok = 0, dp = 0;
        const stArr = FETCH_SRC.map((s, i) => { const ss = srcState(i, t); if (ss === "done") tok += s.tok; else if (ss === "live") tok += s.tok * Math.min(1, (t - (F_INTRO + i * F_STEP)) / F_DUR); return ss; });
        for (const nd of S.nodes) if (nd.kind === "sat" && (nd.harv || nd.dead)) dp++;
        const prog = Math.min(100, Math.round((t / F_DONET) * 100));
        const liveI = stArr.indexOf("live");
        const done = t >= F_DONET;
        const narr = done ? "수집 완료 · 분석 대기"
          : t < F_INTRO ? "공부(公簿) 노드 탐색 중"
          : liveI >= 0 ? `${FETCH_SRC[liveI].key} 수집 중 · ${FETCH_SRC[liveI].gov}` : "정합성 검증 중";
        setHud({ tok: Math.round(tok), dp, prog, st: stArr, narr, done, log: logArr.slice(-9) });
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf.current); window.removeEventListener("resize", onResize); if (window.speechSynthesis) window.speechSynthesis.cancel(); if (recog.current) try { recog.current.stop(); } catch (e) {} };
  }, []);

  const finish = (route) => {
    if (doneRef.current) return; doneRef.current = true;
    cancelAnimationFrame(raf.current);
    if (recog.current) try { recog.current.stop(); } catch (e) {}
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    onDone && onDone(route || (target === "report" ? "report" : "valuation"));
  };
  finishRef.current = finish;
  const skip = () => finish();
  const toggleVoice = () => { const v = !voice; setVoice(v); voiceRef.current = v; if (!v && window.speechSynthesis) window.speechSynthesis.cancel(); };
  const toggleTheme = () => { const v = th === "dark" ? "light" : "dark"; setTh(v); thRef.current = v; };

  const toggleMic = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setHeard("이 브라우저는 음성 호출 미지원 (크롬 권장)"); return; }
    if (mic) { micRef.current = false; try { recog.current && recog.current.stop(); } catch (e) {} setMic(false); return; }
    const r = new SR(); r.lang = "ko-KR"; r.continuous = true; r.interimResults = true;
    r.onresult = (e) => {
      let txt = ""; for (let i = e.resultIndex; i < e.results.length; i++) txt += e.results[i][0].transcript;
      setHeard(txt); const norm = txt.toLowerCase().replace(/\s/g, "");
      if (/(건너|스킵|넘어)/.test(norm)) { finishRef.current(); return; }
      for (const v of VOICE_MAP) if (v.kw.some(k => norm.includes(k.toLowerCase()))) { finishRef.current(v.route); return; }
    };
    r.onend = () => { if (micRef.current && !doneRef.current) try { r.start(); } catch (e) {} };
    try { r.start(); recog.current = r; micRef.current = true; setMic(true); setHeard("듣는 중… “ROI · 보고서 · 평가”라고 말해보세요"); } catch (e) { setHeard("마이크 시작 실패"); }
  };

  const T = fetchTheme(th);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 120, background: T.bg, color: T.uiText, overflow: "hidden", cursor: "crosshair" }}
      onMouseMove={(e) => { const r = cvs.current.getBoundingClientRect(); const mm = mouse.current; mm.x = e.clientX - r.left; mm.y = e.clientY - r.top; mm.on = true; }}
      onMouseLeave={() => { mouse.current.on = false; }}
      onMouseDown={(e) => { const r = cvs.current.getBoundingClientRect(); mouse.current.burst = { x: e.clientX - r.left, y: e.clientY - r.top, used: false }; }}>
      <canvas ref={cvs} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      {T.vignette && <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: T.vignette }} />}

      {/* 상단 바 */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, display: "flex", alignItems: "flex-start", justifyContent: "space-between", padding: "26px 30px", pointerEvents: "none" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 11.5, fontWeight: 700, letterSpacing: ".16em", color: T.uiMuted, textTransform: "uppercase" }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, background: T.gold, boxShadow: T.dotGlow }} />XENT · DOSSIER ASSEMBLY
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em", marginTop: 9, color: T.uiText }}>{tgtLabel} 자료 수집</div>
          <div style={{ fontSize: 13, color: T.uiMuted, marginTop: 4 }}>{p.aliasName} · {p.addrJibun}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, pointerEvents: "auto", flexWrap: "wrap", justifyContent: "flex-end", maxWidth: 360 }}>
          <Pill T={T} on={th === "dark"} onClick={toggleTheme} dot={false}>{th === "dark" ? "다크" : "라이트"}</Pill>
          <Pill T={T} on={mic} onClick={toggleMic}>음성 호출 {mic ? "ON" : "OFF"}</Pill>
          <Pill T={T} on={voice} onClick={toggleVoice}>AI 음성 {voice ? "ON" : "OFF"}</Pill>
          <Pill T={T} on={false} onClick={skip}>건너뛰기</Pill>
        </div>
      </div>

      {/* 음성 호출 자막 */}
      {mic && (
        <div style={{ position: "absolute", top: 120, left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 9, padding: "9px 18px", borderRadius: 99, background: T.panelLive, border: `1px solid ${T.panelLiveB}`, color: T.cobaltText, fontSize: 13.5, fontWeight: 600, maxWidth: "60%", pointerEvents: "none" }}>
          <span className="xspin" style={{ width: 9, height: 9, borderRadius: 99, border: "2px solid rgba(43,89,255,.35)", borderTopColor: "#2B59FF", flexShrink: 0 }} />{heard}
        </div>
      )}

      {/* 좌측 터미널 로그 */}
      <div style={{ position: "absolute", left: 30, top: "50%", transform: "translateY(-50%)", width: 270, padding: "14px 15px", borderRadius: 12, background: T.logBg, border: `1px solid ${T.logB}`, backdropFilter: "blur(6px)", pointerEvents: "none" }}>
        <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: ".14em", color: T.uiFaint, textTransform: "uppercase", marginBottom: 9 }}>FETCH LOG</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 5, fontFamily: "ui-monospace, Menlo, monospace", fontSize: 11, lineHeight: 1.35 }}>
          {hud.log.map((l, i) => (
            <div key={i} style={{ color: l.startsWith("  ✓") ? T.logHi : T.logText, opacity: 0.45 + 0.55 * (i + 1) / hud.log.length, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{l}</div>
          ))}
        </div>
      </div>

      {/* 우측 트랙 패널 */}
      <div style={{ position: "absolute", top: "50%", right: 30, transform: "translateY(-50%)", width: 286, display: "flex", flexDirection: "column", gap: 5 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".12em", color: T.uiFaint, textTransform: "uppercase", marginBottom: 6, paddingLeft: 2 }}>수집 트랙 · 7</div>
        {FETCH_SRC.map((s, i) => {
          const st = hud.st[i], on = st !== "idle";
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 13px", borderRadius: 11,
              background: st === "live" ? T.panelLive : st === "done" ? T.panelDone : T.panelIdle,
              border: `1px solid ${st === "live" ? T.panelLiveB : st === "done" ? T.panelDoneB : T.panelIdleB}`,
              boxShadow: on ? T.panelShadow : "none", opacity: on ? 1 : 0.55, transition: "all .3s" }}>
              <span style={{ width: 19, height: 19, borderRadius: 99, flexShrink: 0, display: "grid", placeItems: "center", background: st === "done" ? T.dotDone : st === "live" ? T.dotLive : T.dotIdle }}>
                {st === "done" ? <I.check size={11} sw={2.8} style={{ color: "#fff" }} />
                  : st === "live" ? <span className="xspin" style={{ width: 11, height: 11, borderRadius: 99, border: "2px solid rgba(43,89,255,.35)", borderTopColor: "#2B59FF" }} />
                  : <span style={{ width: 4, height: 4, borderRadius: 99, background: T.dotInner }} />}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: on ? T.uiText : T.uiMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.key}</div>
                <div style={{ fontSize: 10, color: T.uiFaint }}>{s.gov}</div>
              </div>
              <span className="tnum" style={{ fontSize: 12, fontWeight: 700, color: st === "done" ? T.gold : st === "live" ? T.cobaltText : T.uiFaint, flexShrink: 0 }}>{st === "idle" ? "—" : `+${s.tok}`}</span>
            </div>
          );
        })}
      </div>

      {/* 하단 바 */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 30px 30px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24, pointerEvents: "none" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, fontWeight: 700, letterSpacing: ".1em", color: T.gold, textTransform: "uppercase" }}><I.spark size={14} /> 확보 토큰</div>
          <div className="tnum" style={{ fontSize: 52, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 8, color: T.tok }}>{hud.tok.toLocaleString()}</div>
          <div style={{ fontSize: 12, color: T.uiMuted, marginTop: 6 }}>데이터 포인트 <b className="tnum" style={{ color: T.uiText }}>{hud.dp.toLocaleString()}</b> 수집</div>
        </div>
        <div style={{ flex: 1, maxWidth: 460, marginBottom: 6, pointerEvents: "auto" }}>
          {!hud.done ? (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9 }}>
                <span style={{ fontSize: 13, color: T.uiText, fontWeight: 500 }}>{hud.narr}</span>
                <span className="tnum" style={{ fontSize: 15, fontWeight: 800, color: T.cobaltText }}>{hud.prog}%</span>
              </div>
              <div style={{ height: 6, borderRadius: 99, background: T.barTrack, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${hud.prog}%`, borderRadius: 99, background: "#2B59FF", boxShadow: T.barGlow, transition: "width .25s" }} />
              </div>
            </>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 16 }}>
              <span style={{ fontSize: 13.5, color: T.uiMuted, fontWeight: 500 }}>7개 공부 · 1,240 토큰 확보 완료</span>
              <button onClick={() => finish()} style={{ display: "flex", alignItems: "center", gap: 9, height: 52, padding: "0 28px", borderRadius: 13, background: T.ctaBg, color: T.ctaText, fontSize: 16, fontWeight: 700, boxShadow: T.ctaGlow }}>
                분석 시작 <I.chevron size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Pill({ T, on, onClick, children, dot = true }) {
  return (
    <button onClick={onClick} style={{ display: "flex", alignItems: "center", gap: 7, height: 34, padding: "0 13px", borderRadius: 99,
      background: on ? T.panelLive : T.chip, border: `1px solid ${on ? T.panelLiveB : T.chipB}`, color: on ? T.cobaltText : T.uiMuted, fontSize: 12.5, fontWeight: 600 }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 99, background: on ? "#2B59FF" : T.dotInner }} />}{children}
    </button>
  );
}

window.LedgerFetch = LedgerFetch;
