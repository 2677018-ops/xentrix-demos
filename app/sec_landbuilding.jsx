/* Xentrix — Land (토지대장) & Building (건축물대장) sections */

function Land({ D }) {
  const l = D.land;
  const trend = l.officialPriceTrend;
  const delta = ((trend[trend.length - 1].v / trend[0].v - 1) * 100).toFixed(1);
  return (
    <div className="xfade">
      <SecHead icon={I.land} kicker="LAND LEDGER" title="토지 정보 · 토지대장" right={
        <button className="btn btn--ghost btn--sm"><I.doc size={15} /> 토지대장 원본</button>
      } />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* ledger table */}
        <div className="card" style={{ padding: 22 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>토지 표제부</div>
          <KV rows={l.ledger} />
        </div>
        {/* land use plan */}
        <div className="card" style={{ padding: 22 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>토지이용계획</div>
          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            <div style={{ flex: 1, background: "var(--cobalt-50)", borderRadius: 10, padding: "13px 15px" }}>
              <div style={{ fontSize: 12, color: "var(--cobalt-600)", fontWeight: 600 }}>용도지역</div>
              <div style={{ fontSize: 18, fontWeight: 750, color: "var(--cobalt-600)", marginTop: 4 }}>{l.use.zone}</div>
            </div>
            <div style={{ flex: 1, background: "var(--surface-2)", borderRadius: 10, padding: "13px 15px" }}>
              <div style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 600 }}>용적률 / 건폐율</div>
              <div className="tnum" style={{ fontSize: 18, fontWeight: 750, marginTop: 4 }}>{l.use.far}% / {l.use.bcr}%</div>
            </div>
          </div>
          <div style={{ fontSize: 12.5, color: "var(--text-3)", fontWeight: 600, marginBottom: 9 }}>지구·구역 / 행위제한</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {[...D.property.district, ...l.use.regs].map((r, i) => (
              <span key={i} className="badge badge--line">{r}</span>
            ))}
          </div>
        </div>
      </div>

      {/* official price trend */}
      <div className="card" style={{ padding: 22 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 8 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 6 }}>개별공시지가 추이 (원/㎡)</div>
            <div className="tnum" style={{ fontSize: 24, fontWeight: 750 }}>{comma(l.officialPrice)}<span style={{ fontSize: 14, color: "var(--text-3)", fontWeight: 500 }}> 원/㎡</span></div>
          </div>
          <span className="badge badge--pos"><I.arrowUp size={13} /> 5년 +{delta}%</span>
        </div>
        <LineChart data={trend} h={150} />
      </div>
    </div>
  );
}

function Building({ D }) {
  const b = D.building;
  const maxArea = Math.max(...b.floorDetail.map(f => f.area));
  const tone = (use) => use.includes("업무") ? "var(--cobalt)" : use.includes("주차") ? "#9AA6BC" : "var(--gold)";
  return (
    <div className="xfade">
      <SecHead icon={I.building} kicker="BUILDING LEDGER" title="건물 정보 · 건축물대장" right={
        <button className="btn btn--ghost btn--sm"><I.doc size={15} /> 건축물대장 원본</button>
      } />

      {/* spec stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 16 }}>
        <Stat icon={I.building} label="주구조" value={b.structure.replace("구조", "")} sub="구조" />
        <Stat icon={I.ruler} label="연면적" value={comma(b.floorArea) + "㎡"} sub={`건폐율 ${b.bcrActual}% · 용적률 ${b.farActual}%`} />
        <Stat icon={I.layers} label="규모" value={`B${b.floors.down}/${b.floors.up}F`} sub={`최고 ${b.height}m`} />
        <Stat icon={I.clock} label="사용승인" value={b.approved.slice(0, 4)} sub={b.approved} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 16 }}>
        {/* 표제부 */}
        <div className="card" style={{ padding: 22 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>건축물 표제부</div>
          <KV rows={[
            ["대지위치", "부전동 503-15"],
            ["주용도", b.mainUse],
            ["주구조", b.structure],
            ["건축면적", comma(b.buildingArea) + " ㎡"],
            ["연면적", comma(b.floorArea) + " ㎡"],
            ["건폐율 / 용적률", `${b.bcrActual}% / ${b.farActual}%`],
            ["주차 / 승강기", `${b.parking}대 / ${b.elevator}기`],
            ["허가 / 사용승인", `${b.permit} / ${b.approved}`],
          ]} />
        </div>

        {/* 층별 현황 */}
        <div className="card" style={{ padding: 22, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div className="eyebrow">층별 현황</div>
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>{b.floorDetail.length}개 층 · 단위 ㎡</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3, overflowY: "auto", maxHeight: 360, paddingRight: 4 }}>
            {b.floorDetail.map((f, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "42px 1fr 64px", alignItems: "center", gap: 10, padding: "7px 0" }}>
                <span className="tnum" style={{ fontSize: 13, fontWeight: 700, color: f.f.startsWith("B") ? "var(--text-3)" : "var(--text)" }}>{f.f}</span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <span style={{ width: 7, height: 7, borderRadius: 2, background: tone(f.use), flexShrink: 0 }} />
                    <span style={{ fontSize: 12.5, fontWeight: 600 }}>{f.use}</span>
                    <span style={{ fontSize: 11.5, color: "var(--text-3)" }}>· {f.tenant}</span>
                  </div>
                  <div style={{ height: 4, background: "var(--surface-2)", borderRadius: 99, marginTop: 5, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(f.area / maxArea) * 100}%`, background: tone(f.use), borderRadius: 99, opacity: 0.6 }} />
                  </div>
                </div>
                <span className="tnum" style={{ fontSize: 12.5, fontWeight: 600, textAlign: "right", color: "var(--text-2)" }}>{comma(f.area)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.Land = Land;
window.Building = Building;
