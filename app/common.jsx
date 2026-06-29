/* Xentrix — shared components & helpers */

/* ---------- number formatting ---------- */
function won(n) {  // → 312.4억 / 1,280만 etc
  if (n == null) return "—";
  const eok = n / 100000000;
  if (Math.abs(eok) >= 1) {
    const v = eok >= 100 ? eok.toFixed(0) : eok.toFixed(1);
    return `${(+v).toLocaleString()}억`;
  }
  const man = n / 10000;
  return `${Math.round(man).toLocaleString()}만`;
}
function wonFull(n) { return n == null ? "—" : n.toLocaleString() + "원"; }
function comma(n) { return n == null ? "—" : n.toLocaleString(); }

/* ---------- Logo ---------- */
function Logo({ light = false, size = 26 }) {
  const c1 = light ? "#fff" : "#0B1020";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="8" fill={light ? "rgba(255,255,255,.12)" : "#0B1020"} />
        <path d="M10 10 L16 16 L10 22" fill="none" stroke="#2B59FF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 16 L22 10 M16 16 L22 22" fill="none" stroke={light ? "#fff" : "#fff"} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: "-0.03em", color: c1 }}>
          Xentrix
        </div>
      </div>
    </div>
  );
}

/* ---------- Stat ---------- */
function Stat({ label, value, sub, accent, icon, big }) {
  const IconC = icon;
  return (
    <div className="card" style={{ padding: big ? "20px 22px" : "16px 18px", display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, color: "var(--text-3)" }}>
        {IconC && <IconC size={15} sw={1.9} />}
        <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-2)" }}>{label}</span>
      </div>
      <div className="tnum" style={{ fontWeight: 750, fontSize: big ? 28 : 22, letterSpacing: "-0.03em", color: accent || "var(--text)" }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{sub}</div>}
    </div>
  );
}

/* ---------- KeyValue rows ---------- */
function KV({ rows, cols = 1 }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: cols === 2 ? "1fr 1fr" : "1fr", columnGap: 28 }}>
      {rows.map(([k, v], i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "11px 0", borderBottom: "1px solid var(--line)" }}>
          <span style={{ fontSize: 13.5, color: "var(--text-3)", flexShrink: 0 }}>{k}</span>
          <span className="tnum" style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text)", textAlign: "right" }}>{v}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Confidence gauge (semicircle) ---------- */
function Gauge({ value, size = 132, dark = false }) {
  const r = size / 2 - 12;
  const cx = size / 2, cy = size / 2 + 6;
  const a0 = Math.PI, a1 = 0;
  const ang = a0 + (a1 - a0) * (value / 100);
  const x = (an) => cx + r * Math.cos(an);
  const y = (an) => cy + r * Math.sin(an) * -1;
  const arc = (from, to) => {
    const large = Math.abs(to - from) > Math.PI ? 1 : 0;
    const sweep = to > from ? 0 : 1;
    return `M ${x(from)} ${y(from)} A ${r} ${r} 0 ${large} ${sweep} ${x(to)} ${y(to)}`;
  };
  const numFill = dark ? "#fff" : "var(--text)";
  const subFill = dark ? "rgba(255,255,255,.6)" : "var(--text-3)";
  const trackStroke = dark ? "rgba(255,255,255,.16)" : "var(--surface-3)";
  return (
    <svg width={size} height={size * 0.66} viewBox={`0 0 ${size} ${size * 0.72}`}>
      <path d={arc(a0, a1)} fill="none" stroke={trackStroke} strokeWidth="9" strokeLinecap="round" />
      <path d={arc(a0, ang)} fill="none" stroke="var(--gold)" strokeWidth="9" strokeLinecap="round" />
      <text x={cx} y={cy - 6} textAnchor="middle" className="tnum" style={{ fontWeight: 800, fontSize: 30, fill: numFill }}>{value}</text>
      <text x={cx} y={cy + 12} textAnchor="middle" style={{ fontSize: 11, fontWeight: 600, fill: subFill }}>신뢰도</text>
    </svg>
  );
}

/* ---------- Line chart (공시지가 추이) ---------- */
function LineChart({ data, w = 520, h = 150, fmt = won }) {
  const pad = { l: 8, r: 8, t: 14, b: 24 };
  const vals = data.map(d => d.v);
  const min = Math.min(...vals) * 0.96, max = Math.max(...vals) * 1.02;
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const px = (i) => pad.l + (iw * i) / (data.length - 1);
  const py = (v) => pad.t + ih - (ih * (v - min)) / (max - min);
  const line = data.map((d, i) => `${i === 0 ? "M" : "L"} ${px(i)} ${py(d.v)}`).join(" ");
  const area = `${line} L ${px(data.length - 1)} ${pad.t + ih} L ${px(0)} ${pad.t + ih} Z`;
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: "block" }}>
      <defs>
        <linearGradient id="lcg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--cobalt)" stopOpacity="0.16" />
          <stop offset="1" stopColor="var(--cobalt)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#lcg)" />
      <path d={line} fill="none" stroke="var(--cobalt)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={px(i)} cy={py(d.v)} r={i === data.length - 1 ? 4.5 : 3} fill="#fff" stroke="var(--cobalt)" strokeWidth="2" />
          <text x={px(i)} y={h - 7} textAnchor="middle" style={{ fontSize: 11, fontWeight: 600, fill: "var(--text-3)" }}>{d.y}</text>
        </g>
      ))}
      <text x={px(data.length - 1)} y={py(data[data.length - 1].v) - 12} textAnchor="end" className="tnum" style={{ fontSize: 11.5, fontWeight: 700, fill: "var(--cobalt-600)" }}>
        {comma(data[data.length - 1].v / 10000)}만
      </text>
    </svg>
  );
}

/* ---------- Section heading ---------- */
function SecHead({ icon, kicker, title, right }) {
  const IconC = icon;
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 16, gap: 16 }}>
      <div>
        {kicker && <div className="eyebrow" style={{ marginBottom: 7 }}>{kicker}</div>}
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          {IconC && <span style={{ color: "var(--cobalt)" }}><IconC size={20} /></span>}
          <h2 className="section-title" style={{ margin: 0 }}>{title}</h2>
        </div>
      </div>
      {right}
    </div>
  );
}

Object.assign(window, { won, wonFull, comma, Logo, Stat, KV, Gauge, LineChart, SecHead });
