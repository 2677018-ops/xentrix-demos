/* Xentrix — Valuation (감정평가) section — the centerpiece */
function Valuation({ D }) {
  const v = D.valuation;
  const maxUnit = Math.max(...D.unitCompare.map(u => u.value));
  const maxMethod = Math.max(...v.methods.map(m => m.value));
  // range bar geometry
  const lo = v.low, hi = v.high, est = v.estimate;
  const span = hi - lo;
  const estPct = ((est - lo) / span) * 100;

  return (
    <div className="xfade">
      <SecHead icon={I.scale} kicker="APPRAISAL" title="감정평가" right={
        <div style={{ display: "flex", gap: 8 }}>
          <span className="badge badge--gold"><I.spark size={13} /> YAP 평가엔진 v2.4</span>
          <button className="btn btn--ghost btn--sm"><I.copy size={14} /> 근거 복사</button>
        </div>
      } />

      {/* HERO valuation */}
      <div className="card" style={{ padding: 0, overflow: "hidden", marginBottom: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr" }}>
          {/* left: figure + range */}
          <div style={{ padding: "28px 30px", borderRight: "1px solid var(--line)" }}>
            <div className="eyebrow" style={{ color: "var(--gold-ink)" }}>XENTRIX 추정 감정가 · 기준일 {v.asOf}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 10 }}>
              <div className="display tnum" style={{ fontSize: 56, letterSpacing: "-0.035em", lineHeight: 1, color: "var(--text)" }}>{won(est)}<span style={{ fontSize: 26, color: "var(--text-3)", fontWeight: 400 }}>원</span></div>
              <span className="badge badge--gold" style={{ height: 28 }}>±{v.band}%</span>
            </div>
            <div className="tnum" style={{ fontSize: 14, color: "var(--text-3)", marginTop: 8 }}>{wonFull(est)}</div>

            {/* range bar */}
            <div style={{ marginTop: 28 }}>
              <div style={{ position: "relative", height: 10, borderRadius: 99, background: "linear-gradient(90deg, var(--surface-3), var(--gold-soft), var(--surface-3))" }}>
                <div style={{ position: "absolute", left: `${estPct}%`, top: "50%", transform: "translate(-50%,-50%)", width: 18, height: 18, borderRadius: 99, background: "var(--gold)", border: "3px solid #fff", boxShadow: "var(--sh-2)" }} />
              </div>
              <div className="tnum" style={{ display: "flex", justifyContent: "space-between", marginTop: 9, fontSize: 12.5, color: "var(--text-3)" }}>
                <span>하한 {won(lo)}</span>
                <span style={{ color: "var(--gold-ink)", fontWeight: 700 }}>추정 {won(est)}</span>
                <span>상한 {won(hi)}</span>
              </div>
            </div>
          </div>
          {/* right: confidence + income */}
          <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", background: "linear-gradient(160deg,#FBFAF6,#F6F2E9)" }}>
            <Gauge value={v.confidence} size={150} />
            <div style={{ fontSize: 12.5, color: "var(--text-2)", textAlign: "center", marginTop: 4, lineHeight: 1.5 }}>
              실거래 6건 · 공시가 · 수익자료 기반<br />교차검증 신뢰도
            </div>
          </div>
        </div>
        {/* method weights footer */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid var(--line)" }}>
          {v.methods.map((m, i) => (
            <div key={i} style={{ padding: "18px 24px", borderRight: i < 2 ? "1px solid var(--line)" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{m.key}</span>
                <span className="badge badge--cobalt">가중 {m.weight}%</span>
              </div>
              <div className="tnum" style={{ fontSize: 22, fontWeight: 750, marginTop: 8 }}>{won(m.value)}<span style={{ fontSize: 13, color: "var(--text-3)", fontWeight: 400 }}>원</span></div>
              {/* weight bar */}
              <div style={{ height: 5, background: "var(--surface-2)", borderRadius: 99, marginTop: 9, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${m.weight / 50 * 100}%`, background: "var(--cobalt)", borderRadius: 99 }} />
              </div>
              <div style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 8 }}>{m.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* unit price comparison */}
        <div className="card" style={{ padding: 22 }}>
          <div className="eyebrow" style={{ marginBottom: 4 }}>대지 단가 비교 (원/평)</div>
          <div style={{ fontSize: 12.5, color: "var(--text-3)", marginBottom: 18 }}>공시지가 대비 실거래·추정 단가</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {D.unitCompare.map((u, i) => {
              const col = u.tone === "gold" ? "var(--gold)" : u.tone === "line" ? "var(--cobalt)" : "#AAB4C8";
              return (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: u.tone === "gold" ? "var(--gold-ink)" : "var(--text-2)" }}>{u.label}</span>
                    <span className="tnum" style={{ fontSize: 13.5, fontWeight: 700 }}>{won(u.value)}</span>
                  </div>
                  <div style={{ height: 12, background: "var(--surface-2)", borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(u.value / maxUnit) * 100}%`, background: col, borderRadius: 99, transition: "width .6s" }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 18, padding: "12px 14px", background: "var(--gold-soft)", borderRadius: 10, fontSize: 12.5, color: "var(--gold-ink)", lineHeight: 1.55 }}>
            추정 단가는 인근 실거래 평균 대비 <b>+2.9%</b> 수준으로, 코너 입지·역세권 프리미엄이 반영되었습니다.
          </div>
        </div>

        {/* income approach */}
        <div className="card" style={{ padding: 22 }}>
          <div className="eyebrow" style={{ marginBottom: 18 }}>수익환원법 상세</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <IncomeBox label="유효총수익 (GPI)" value={won(D.income.grossRent) + "원"} />
            <IncomeBox label="순영업소득 (NOI)" value={won(D.income.noi) + "원"} hi />
            <IncomeBox label="환원이율 (Cap)" value={D.income.capRate + "%"} />
            <IncomeBox label="임대 점유율" value={D.income.occupancy + "%"} />
          </div>
          <div style={{ marginTop: 16, padding: "14px 16px", background: "var(--ink)", borderRadius: 12, color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 11.5, color: "var(--on-ink-2)" }}>수익가액 = NOI ÷ 환원이율</div>
              <div className="tnum" style={{ fontSize: 14, color: "var(--on-ink-2)", marginTop: 3 }}>14.2억 ÷ 4.6%</div>
            </div>
            <div className="tnum display" style={{ fontSize: 26, color: "#fff" }}>{won(v.methods[1].value)}원</div>
          </div>
        </div>
      </div>

      {/* comparable transactions */}
      <div className="card" style={{ padding: 22 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 5 }}>거래사례 비교 · 인근 실거래</div>
            <span style={{ fontSize: 12.5, color: "var(--text-3)" }}>반경 600m 이내 상업·업무용 5건 · 최근 12개월</span>
          </div>
          <button className="btn btn--ghost btn--sm"><I.filter size={14} /> 사례 필터</button>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ color: "var(--text-3)", fontSize: 12, textAlign: "left" }}>
                {["소재지", "유형", "거리", "대지면적", "거래금액", "평단가", "거래시점", "규모"].map((h, i) => (
                  <th key={i} style={{ padding: "0 12px 10px", fontWeight: 600, textAlign: i >= 2 && i <= 6 ? "right" : "left", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {D.comps.map((c, i) => (
                <tr key={i} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: "12px", fontWeight: 600 }}>{c.addr}</td>
                  <td style={{ padding: "12px", color: "var(--text-2)" }}>{c.type}</td>
                  <td className="tnum" style={{ padding: "12px", textAlign: "right", color: "var(--text-2)" }}>{c.dist}km</td>
                  <td className="tnum" style={{ padding: "12px", textAlign: "right" }}>{comma(c.area)}㎡</td>
                  <td className="tnum" style={{ padding: "12px", textAlign: "right", fontWeight: 700 }}>{won(c.price)}</td>
                  <td className="tnum" style={{ padding: "12px", textAlign: "right" }}>{won(c.perPy)}</td>
                  <td className="tnum" style={{ padding: "12px", textAlign: "right", color: "var(--text-2)" }}>{c.date}</td>
                  <td style={{ padding: "12px", color: "var(--text-3)" }}>{c.floors}</td>
                </tr>
              ))}
              <tr style={{ borderTop: "2px solid var(--ink)", background: "var(--gold-soft)" }}>
                <td style={{ padding: "12px", fontWeight: 800, color: "var(--gold-ink)" }}>본 물건 (추정)</td>
                <td style={{ padding: "12px", color: "var(--gold-ink)" }}>상업·업무</td>
                <td className="tnum" style={{ padding: "12px", textAlign: "right", color: "var(--gold-ink)" }}>—</td>
                <td className="tnum" style={{ padding: "12px", textAlign: "right", color: "var(--gold-ink)", fontWeight: 700 }}>{comma(D.land.area)}㎡</td>
                <td className="tnum" style={{ padding: "12px", textAlign: "right", color: "var(--gold-ink)", fontWeight: 800 }}>{won(v.estimate)}</td>
                <td className="tnum" style={{ padding: "12px", textAlign: "right", color: "var(--gold-ink)", fontWeight: 700 }}>{won(v.perPyeong)}</td>
                <td className="tnum" style={{ padding: "12px", textAlign: "right", color: "var(--gold-ink)" }}>2026.05</td>
                <td style={{ padding: "12px", color: "var(--gold-ink)" }}>B2/12F</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function IncomeBox({ label, value, hi }) {
  return (
    <div style={{ padding: "13px 15px", borderRadius: 10, background: hi ? "var(--cobalt-50)" : "var(--surface)", border: hi ? "1px solid var(--cobalt-100)" : "1px solid var(--line)" }}>
      <div style={{ fontSize: 11.5, color: hi ? "var(--cobalt-600)" : "var(--text-3)", fontWeight: 600 }}>{label}</div>
      <div className="tnum" style={{ fontSize: 18, fontWeight: 750, marginTop: 4, color: hi ? "var(--cobalt-600)" : "var(--text)" }}>{value}</div>
    </div>
  );
}

window.Valuation = Valuation;
window.IncomeBox = IncomeBox;
