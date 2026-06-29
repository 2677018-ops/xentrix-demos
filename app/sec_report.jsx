/* Xentrix — Report (보고서) section with live A4 preview + generation */
function Report({ D }) {
  const v = D.valuation;
  const [stage, setStage] = React.useState(0); // 0 config, 1 generating, 2 done
  const [prog, setProg] = React.useState(0);
  const [purpose, setPurpose] = React.useState("담보");
  const [opts, setOpts] = React.useState({
    overview: true, land: true, building: true, valuation: true, comps: true, docs: true,
  });
  const toggle = (k) => setOpts(o => ({ ...o, [k]: !o[k] }));

  const steps = ["물건 데이터 수집", "대장·실거래 교차검증", "3대 평가방식 산정", "근거 문장 생성 (YAP)", "PDF 조판"];
  const generate = () => {
    setStage(1); setProg(0);
    let p = 0;
    const t = setInterval(() => {
      p += 4 + Math.random() * 6;
      if (p >= 100) { p = 100; clearInterval(t); setTimeout(() => setStage(2), 350); }
      setProg(Math.min(100, Math.round(p)));
    }, 130);
  };

  const optList = [
    ["overview", "물건 개요 · 입지 분석"],
    ["land", "토지 정보 · 토지이용계획"],
    ["building", "건물 정보 · 층별 현황"],
    ["valuation", "감정평가 의견 · 산정 근거"],
    ["comps", "거래사례 비교표"],
    ["docs", "대장·서류 첨부 (6종)"],
  ];

  return (
    <div className="xfade">
      <SecHead icon={I.report} kicker="REPORT" title="감정평가 보고서" right={
        <span className="badge badge--gold"><I.spark size={13} /> YAP 자동 작성</span>
      } />

      <div style={{ display: "grid", gridTemplateColumns: "360px 1fr", gap: 16, alignItems: "start" }}>
        {/* config panel */}
        <div className="card" style={{ padding: 22, position: "sticky", top: 88 }}>
          <div className="eyebrow" style={{ marginBottom: 14 }}>보고서 설정</div>

          <label style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-2)" }}>평가 목적</label>
          <div style={{ display: "flex", gap: 6, margin: "8px 0 18px" }}>
            {["담보", "매매참고", "자산재평가", "소송"].map(p => (
              <button key={p} onClick={() => setPurpose(p)}
                style={{ flex: 1, padding: "8px 0", borderRadius: 8, fontSize: 12.5, fontWeight: 600, border: "1px solid " + (purpose === p ? "var(--cobalt)" : "var(--line-2)"), background: purpose === p ? "var(--cobalt-50)" : "#fff", color: purpose === p ? "var(--cobalt-600)" : "var(--text-2)" }}>
                {p}
              </button>
            ))}
          </div>

          <label style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-2)" }}>의뢰인</label>
          <input defaultValue="Xent Partners 자산운용본부" style={{ width: "100%", marginTop: 8, marginBottom: 18, height: 40, padding: "0 13px", borderRadius: 9, border: "1px solid var(--line-2)", fontSize: 13.5, outline: "none", color: "var(--text)" }} />

          <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-2)", marginBottom: 9 }}>포함 항목</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {optList.map(([k, label]) => (
              <button key={k} onClick={() => toggle(k)} style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 4px", textAlign: "left" }}>
                <span style={{ width: 20, height: 20, borderRadius: 6, flexShrink: 0, display: "grid", placeItems: "center", background: opts[k] ? "var(--cobalt)" : "#fff", border: "1.5px solid " + (opts[k] ? "var(--cobalt)" : "var(--line-2)"), color: "#fff" }}>
                  {opts[k] && <I.check size={13} sw={2.4} />}
                </span>
                <span style={{ fontSize: 13.5, fontWeight: 500, color: opts[k] ? "var(--text)" : "var(--text-3)" }}>{label}</span>
              </button>
            ))}
          </div>

          <hr className="divider" style={{ margin: "18px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "var(--text-3)", marginBottom: 4 }}>
            <span>예상 분량</span><span className="tnum" style={{ fontWeight: 600, color: "var(--text-2)" }}>약 {12 + Object.values(opts).filter(Boolean).length * 2}p</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "var(--text-3)", marginBottom: 16 }}>
            <span>형식</span><span style={{ fontWeight: 600, color: "var(--text-2)" }}>PDF · A4</span>
          </div>

          {stage !== 1 ? (
            <button className="btn btn--ink" style={{ width: "100%" }} onClick={generate}>
              <I.spark size={16} /> {stage === 2 ? "보고서 재생성" : "보고서 생성"}
            </button>
          ) : (
            <div style={{ width: "100%" }}>
              <div style={{ height: 8, background: "var(--surface-2)", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ height: "100%", width: prog + "%", background: "var(--cobalt)", borderRadius: 99, transition: "width .12s" }} />
              </div>
              <div style={{ fontSize: 12, color: "var(--cobalt-600)", fontWeight: 600, marginTop: 8, textAlign: "center" }} className="tnum">
                {steps[Math.min(steps.length - 1, Math.floor(prog / 20))]} · {prog}%
              </div>
            </div>
          )}
          {stage === 2 && (
            <button className="btn btn--soft" style={{ width: "100%", marginTop: 9 }}><I.download size={15} /> PDF 다운로드</button>
          )}
        </div>

        {/* preview */}
        <div style={{ background: "var(--surface-2)", borderRadius: "var(--r-lg)", padding: 24, border: "1px solid var(--line)" }}>
          {stage === 1 && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 420, gap: 16, color: "var(--text-2)" }}>
              <div className="xspin" style={{ width: 38, height: 38, borderRadius: 99, border: "3px solid var(--surface-3)", borderTopColor: "var(--cobalt)" }} />
              <div style={{ fontSize: 14, fontWeight: 600 }}>YAP이 보고서를 작성하고 있습니다…</div>
            </div>
          )}
          {stage !== 1 && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
              <ReportCover D={D} purpose={purpose} done={stage === 2} />
              <ReportPage D={D} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* A4 cover page */
function ReportCover({ D, purpose, done }) {
  const v = D.valuation, p = D.property;
  return (
    <div style={{ width: 520, aspectRatio: "1 / 1.414", background: "#fff", boxShadow: "var(--sh-3)", borderRadius: 3, padding: "52px 46px", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: "var(--ink)" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <Logo size={28} />
        <div style={{ textAlign: "right", fontSize: 9.5, color: "var(--text-3)", lineHeight: 1.6 }}>
          REPORT NO.<br /><b className="tnum" style={{ color: "var(--text)" }}>XTX-2026-05-0418</b>
        </div>
      </div>

      <div style={{ marginTop: 64 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".22em", color: "var(--gold-ink)" }}>XENTRIX APPRAISAL REPORT</div>
        <div className="display" style={{ fontSize: 33, letterSpacing: "-0.03em", marginTop: 14, lineHeight: 1.25, color: "var(--text)" }}>부동산 감정평가<br />보고서</div>
        <div style={{ fontSize: 12, color: "var(--text-2)", marginTop: 16, lineHeight: 1.7 }}>
          {p.addrJibun}<br />
          <span style={{ color: "var(--text-3)" }}>{p.type} · {p.zone}</span>
        </div>
      </div>

      <div style={{ marginTop: "auto" }}>
        <div style={{ padding: "18px 20px", background: "var(--ink)", borderRadius: 12, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: 10, color: "var(--on-ink-2)", letterSpacing: ".05em" }}>추정 감정가액 · 평가목적 {purpose}</div>
            <div className="display tnum" style={{ fontSize: 30, marginTop: 6 }}>{won(v.estimate)}<span style={{ fontSize: 15, color: "var(--on-ink-2)" }}>원</span></div>
          </div>
          <div style={{ textAlign: "right", fontSize: 10, color: "var(--on-ink-2)", lineHeight: 1.7 }}>
            신뢰도 <b style={{ color: "var(--gold)" }} className="tnum">{v.confidence}</b><br />
            기준일 <span className="tnum">{v.asOf}</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, fontSize: 10, color: "var(--text-3)" }}>
          <span>Xent Partners · Xentrix Valuation Engine (YAP)</span>
          {done && <span className="badge badge--cobalt" style={{ height: 20 }}><I.check size={11} /> 작성완료</span>}
        </div>
      </div>
    </div>
  );
}

/* A4 inner page — valuation opinion */
function ReportPage({ D }) {
  const v = D.valuation;
  return (
    <div style={{ width: 520, aspectRatio: "1 / 1.414", background: "#fff", boxShadow: "var(--sh-3)", borderRadius: 3, padding: "44px 46px", fontSize: 11, color: "var(--text-2)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 12, borderBottom: "2px solid var(--ink)" }}>
        <b style={{ fontSize: 13, color: "var(--text)" }}>Ⅲ. 감정평가 의견</b>
        <span style={{ fontSize: 9, color: "var(--text-3)" }}>XENTRIX · 03</span>
      </div>

      <div style={{ margintop: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, margin: "16px 0" }}>
        {v.methods.map((m, i) => (
          <div key={i} style={{ padding: "10px 11px", background: "var(--surface)", borderRadius: 8 }}>
            <div style={{ fontSize: 8.5, color: "var(--text-3)", fontWeight: 600 }}>{m.key}</div>
            <div className="tnum" style={{ fontSize: 13, fontWeight: 750, color: "var(--text)", marginTop: 3 }}>{won(m.value)}원</div>
            <div style={{ fontSize: 8, color: "var(--cobalt-600)", marginTop: 2 }}>가중 {m.weight}%</div>
          </div>
        ))}
      </div>

      <p style={{ lineHeight: 1.85, margin: "0 0 12px" }}>
        본건은 일반상업지역 내 코너 입지의 상업·업무 복합건물로서, 거래사례비교법을 주방식으로 하고 수익환원법 및 원가법을 병용하여 가중평균하였다.
        인근 반경 600m 이내 최근 12개월 실거래 5건의 평단가는 평균 <b className="tnum" style={{ color: "var(--text)" }}>{won(241400000)}원/평</b> 수준이며, 본건의 입지·규모·노후도를 보정한 결과 …
      </p>
      <div style={{ padding: "14px 16px", background: "var(--gold-soft)", borderRadius: 8, margin: "12px 0" }}>
        <div style={{ fontSize: 9, color: "var(--gold-ink)", fontWeight: 700, letterSpacing: ".05em" }}>최종 감정평가액</div>
        <div className="tnum" style={{ fontSize: 20, fontWeight: 800, color: "var(--gold-ink)", marginTop: 4 }}>{wonFull(v.estimate)} <span style={{ fontSize: 11, fontWeight: 500 }}>(±{v.band}%)</span></div>
      </div>
      {[92, 100, 86, 96, 70].map((w, i) => (
        <div key={i} style={{ height: 5, width: w + "%", background: "var(--surface-2)", borderRadius: 99, marginBottom: 8 }} />
      ))}
    </div>
  );
}

window.Report = Report;
