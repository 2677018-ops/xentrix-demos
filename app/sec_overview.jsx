/* Xentrix — Parcel map (stylized cadastral diagram) */
function ParcelMap({ height = 300, showLabels = true, accent = "var(--cobalt)" }) {
  return (
    <div style={{ position: "relative", height, borderRadius: "var(--r)", overflow: "hidden", background: "#EAF0F8", border: "1px solid var(--line)" }}>
      <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
        {/* block fill */}
        <rect x="0" y="0" width="400" height="300" fill="#E9EEF6" />
        {/* roads */}
        <rect x="0" y="118" width="400" height="34" fill="#fff" />
        <rect x="170" y="0" width="26" height="300" fill="#fff" />
        <line x1="0" y1="135" x2="400" y2="135" stroke="#D6DEEA" strokeWidth="1" strokeDasharray="7 7" />
        <line x1="183" y1="0" x2="183" y2="300" stroke="#D6DEEA" strokeWidth="1" strokeDasharray="7 7" />
        {/* neighbor parcels */}
        {[
          [206,30,70,80],[284,30,86,80],[206,118,70,0], // placeholder
        ].length ? null : null}
        <g fill="#DCE4F0" stroke="#C3CFE0" strokeWidth="1">
          <rect x="206" y="22" width="74" height="84" />
          <rect x="288" y="22" width="84" height="84" />
          <rect x="206" y="160" width="78" height="56" />
          <rect x="206" y="222" width="78" height="56" />
          <rect x="292" y="160" width="80" height="118" />
          <rect x="28" y="22" width="60" height="84" />
          <rect x="96" y="22" width="66" height="84" />
          <rect x="28" y="160" width="68" height="118" />
          <rect x="104" y="160" width="58" height="118" />
        </g>
        {/* subject parcel */}
        <g>
          <rect x="206" y="160" width="78" height="56" fill="rgba(43,89,255,.16)" stroke={accent} strokeWidth="2.4" />
          <rect x="206" y="160" width="78" height="56" fill="none" stroke={accent} strokeWidth="2.4" strokeDasharray="0" />
          <circle cx="245" cy="188" r="5.5" fill={accent} />
          <circle cx="245" cy="188" r="11" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.5" />
        </g>
        {showLabels && (
          <>
            <text x="245" y="150" textAnchor="middle" style={{ fontSize: 10.5, fontWeight: 800, fill: "var(--cobalt-600)" }}>503-15</text>
            <text x="88" y="138" textAnchor="middle" style={{ fontSize: 9, fontWeight: 600, fill: "#9AA6BC", letterSpacing: ".05em" }}>중앙대로</text>
          </>
        )}
      </svg>
      <div style={{ position: "absolute", left: 12, bottom: 12, display: "flex", gap: 6 }}>
        <span className="badge" style={{ background: "rgba(11,16,32,.82)", color: "#fff", backdropFilter: "blur(4px)" }}><I.pin size={13} /> 지적 경계</span>
      </div>
      <div style={{ position: "absolute", right: 12, top: 12, display: "flex", flexDirection: "column", gap: 6 }}>
        {["지적도", "위성", "거리뷰"].map((t, i) => (
          <span key={i} className="badge badge--line" style={{ background: i === 0 ? "var(--ink)" : "#fff", color: i === 0 ? "#fff" : "var(--text-2)", cursor: "pointer" }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   OVERVIEW
   ========================================================= */
function Overview({ D, go }) {
  const v = D.valuation, p = D.property;
  return (
    <div className="xfade">
      <SecHead icon={I.grid} kicker="OVERVIEW" title="물건 개요" right={
        <span className="badge badge--gold"><I.spark size={13} /> YAP 분석 완료 · {D.updated}</span>
      } />

      {/* hero band: valuation + map */}
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 16, marginBottom: 16 }}>
        <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(160deg, #0B1020, #18233e)", color: "#fff", border: "none" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div className="eyebrow" style={{ color: "rgba(227,194,133,.9)" }}>XENTRIX 추정 감정가</div>
              <div className="display tnum" style={{ fontSize: 46, letterSpacing: "-0.03em", marginTop: 8, color: "#fff" }}>
                {won(v.estimate)}<span style={{ fontSize: 22, color: "rgba(255,255,255,.6)", fontWeight: 400 }}>원</span>
              </div>
              <div className="tnum" style={{ fontSize: 13.5, color: "var(--on-ink-2)", marginTop: 6 }}>
                {won(v.low)} ~ {won(v.high)} · ±{v.band}%
              </div>
            </div>
            <Gauge value={v.confidence} size={120} dark />
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 18, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,.1)" }}>
            <MiniMetric label="대지 평당" value={won(v.perPyeong)} light />
            <MiniMetric label="환원이율" value={D.income.capRate + "%"} light />
            <MiniMetric label="연 NOI" value={won(D.income.noi)} light />
            <button className="btn btn--sm" onClick={() => go("valuation")} style={{ marginLeft: "auto", alignSelf: "center", background: "var(--gold)", color: "#fff" }}>
              평가 근거 보기 <I.chevron size={15} />
            </button>
          </div>
        </div>
        <ParcelMap height={268} />
      </div>

      {/* key facts row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 16 }}>
        <Stat icon={I.land} label="대지면적" value={comma(D.land.area) + "㎡"} sub={D.land.areaPyeong + "평"} />
        <Stat icon={I.building} label="연면적" value={comma(D.building.floorArea) + "㎡"} sub={`지하${D.building.floors.down}/지상${D.building.floors.up}층`} />
        <Stat icon={I.layers} label="용도지역" value={p.zone} sub={`용적률 한도 ${D.land.use.far}%`} />
        <Stat icon={I.coins} label="개별공시지가" value={comma(D.land.officialPrice / 10000) + "만"} sub="원/㎡ · 2026" />
      </div>

      {/* summary + quick docs */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
        <div className="card" style={{ padding: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <span style={{ width: 26, height: 26, borderRadius: 8, background: "var(--gold-soft)", color: "var(--gold-ink)", display: "grid", placeItems: "center" }}><I.spark size={15} /></span>
            <b style={{ fontSize: 14.5 }}>YAP 핵심 요약</b>
          </div>
          <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.72, color: "var(--text-2)" }}>
            서면 중심 상업지구 내 <b style={{ color: "var(--text)" }}>일반상업지역</b> 코너 입지로, 서면역 도보 3분의 환승 역세권입니다.
            연면적 {comma(D.building.floorArea)}㎡ 규모의 근린생활·업무 복합빌딩이며, 임대 점유율 {D.income.occupancy}%로 현금흐름이 안정적입니다.
            준공 17년 경과에 따른 설비 노후를 감안해도, 인근 실거래 단가 대비 적정 범위에 위치합니다.
            <b style={{ color: "var(--text)" }}> 추정 감정가 {won(v.estimate)}원(신뢰도 {v.confidence})</b>로 산정되었습니다.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 16 }}>
            {v.drivers.map((d, i) => (
              <span key={i} className="badge" style={{ background: d.impact === "+" ? "var(--pos-soft)" : "var(--neg-soft)", color: d.impact === "+" ? "var(--pos)" : "var(--neg)" }}>
                {d.impact === "+" ? <I.arrowUp size={12} /> : <I.arrowUp size={12} style={{ transform: "rotate(180deg)" }} />} {d.label}
              </span>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <b style={{ fontSize: 14.5 }}>대장·서류 발급</b>
            <button className="btn btn--sm btn--soft" onClick={() => go("docs")}>전체 보기</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {D.docs.slice(0, 4).map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 11 }}>
                <span style={{ color: "var(--cobalt)" }}><I.doc size={17} /></span>
                <span style={{ flex: 1, fontSize: 13.5, fontWeight: 600 }}>{d.name}</span>
                <span className="badge badge--pos"><I.check size={12} />{d.status}</span>
              </div>
            ))}
          </div>
          <button className="btn btn--ink btn--sm" onClick={() => go("docs")} style={{ width: "100%", marginTop: 16 }}>
            <I.download size={15} /> 6종 일괄 발급
          </button>
        </div>
      </div>
    </div>
  );
}

function MiniMetric({ label, value, light }) {
  return (
    <div>
      <div style={{ fontSize: 11.5, color: light ? "var(--on-ink-2)" : "var(--text-3)", fontWeight: 500 }}>{label}</div>
      <div className="tnum" style={{ fontSize: 17, fontWeight: 700, color: light ? "#fff" : "var(--text)", marginTop: 3 }}>{value}</div>
    </div>
  );
}

window.ParcelMap = ParcelMap;
window.Overview = Overview;
window.MiniMetric = MiniMetric;
