/* Xentrix — App shell, nav, loading transition, render */
const { useState, useEffect } = React;

/* ---------- analysis / loading transition ---------- */
function Analyzing({ query, onDone }) {
  const steps = [
    { t: "지번 → PNU 변환", d: "행정 표준 코드 매칭" },
    { t: "토지대장 · 건축물대장 조회", d: "정부24 · 세움터 연계" },
    { t: "실거래 · 공시지가 수집", d: "국토부 실거래가 API" },
    { t: "YAP 가치평가 엔진 실행", d: "3대 평가방식 가중 산정" },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i < steps.length) { const t = setTimeout(() => setI(i + 1), 620); return () => clearTimeout(t); }
    const t = setTimeout(onDone, 480); return () => clearTimeout(t);
  }, [i]);
  return (
    <div style={{ minHeight: "100vh", background: "var(--ink)", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}>
      <div className="xspin" style={{ width: 46, height: 46, borderRadius: 99, border: "3px solid rgba(255,255,255,.14)", borderTopColor: "var(--cobalt)" }} />
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 13, color: "var(--on-ink-2)" }}>분석 중</div>
        <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>{query}</div>
      </div>
      <div style={{ width: 380, display: "flex", flexDirection: "column", gap: 4 }}>
        {steps.map((s, idx) => {
          const state = idx < i ? "done" : idx === i ? "active" : "todo";
          return (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 13, padding: "11px 14px", borderRadius: 11, background: state === "active" ? "rgba(43,89,255,.14)" : "transparent", opacity: state === "todo" ? 0.4 : 1, transition: "opacity .3s, background .3s" }}>
              <span style={{ width: 22, height: 22, borderRadius: 99, flexShrink: 0, display: "grid", placeItems: "center", background: state === "done" ? "var(--cobalt)" : state === "active" ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.06)", color: "#fff" }}>
                {state === "done" ? <I.check size={13} sw={2.6} /> : state === "active" ? <span className="xspin" style={{ width: 12, height: 12, borderRadius: 99, border: "2px solid rgba(255,255,255,.3)", borderTopColor: "#fff" }} /> : <span style={{ width: 5, height: 5, borderRadius: 99, background: "rgba(255,255,255,.4)" }} />}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{s.t}</div>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--on-ink-2)" }}>{s.d}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- dashboard ---------- */
const NAV = [
  { id: "overview", label: "개요", icon: I.grid },
  { id: "land", label: "토지", icon: I.land },
  { id: "building", label: "건물", icon: I.building },
  { id: "valuation", label: "감정평가", icon: I.scale, star: true },
  { id: "docs", label: "대장·서류", icon: I.doc },
  { id: "report", label: "보고서", icon: I.report },
];

const GATED = new Set(["valuation", "report"]);   // 첫 진입 시 자료수집 액션화면 게이팅

function Dashboard({ D, onHome }) {
  const [sec, setSec] = useState("overview");
  const [fetched, setFetched] = useState(() => new Set());   // 이미 수집 완료한 섹션
  const [fetching, setFetching] = useState(null);            // 수집 액션화면 표시 중인 타깃
  const p = D.property;
  const toTop = () => document.querySelector("#xmain")?.scrollTo({ top: 0, behavior: "smooth" });
  const go = (s) => {
    if (GATED.has(s) && !fetched.has(s)) { setFetching(s); return; }   // 게이트 → 액션화면
    setSec(s); toTop();
  };

  const Section = { overview: Overview, land: Land, building: Building, valuation: Valuation, docs: Documents, report: Report }[sec];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* top bar */}
      <header style={{ height: 60, borderBottom: "1px solid var(--line)", background: "rgba(255,255,255,.86)", backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 30, display: "flex", alignItems: "center", gap: 18, padding: "0 22px" }}>
        <button onClick={onHome} style={{ display: "flex" }}><Logo /></button>
        {/* compact search */}
        <button onClick={onHome} style={{ display: "flex", alignItems: "center", gap: 10, height: 38, padding: "0 14px", borderRadius: 10, border: "1px solid var(--line-2)", background: "var(--surface)", color: "var(--text-2)", minWidth: 340, maxWidth: 420 }}>
          <I.search size={16} style={{ flexShrink: 0 }} />
          <span style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.addrJibun}</span>
          <span style={{ marginLeft: "auto", fontSize: 11.5, color: "var(--text-3)", flexShrink: 0, whiteSpace: "nowrap" }}>변경</span>
        </button>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <span className="badge badge--gold"><I.spark size={13} /> YAP</span>
          <button className="btn btn--ghost btn--sm"><I.bell size={16} /></button>
          <button className="btn btn--ink btn--sm" onClick={() => go("report")}><I.download size={15} /> 보고서</button>
          <span style={{ width: 32, height: 32, borderRadius: 99, background: "var(--ink)", color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700 }}>XP</span>
        </div>
      </header>

      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        {/* nav rail */}
        <nav style={{ width: 224, flexShrink: 0, borderRight: "1px solid var(--line)", background: "var(--paper)", padding: "20px 14px", position: "sticky", top: 60, alignSelf: "flex-start", height: "calc(100vh - 60px)", display: "flex", flexDirection: "column" }}>
          {/* property mini-card */}
          <div style={{ padding: "13px 14px", borderRadius: 12, background: "var(--ink)", color: "#fff", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 7 }}>
              <span className="badge" style={{ background: "var(--gold)", color: "#fff", height: 20 }}>{p.grade}급</span>
              <span style={{ fontSize: 11, color: "var(--on-ink-2)" }}>{p.type}</span>
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.4 }}>{p.aliasName}</div>
            <div style={{ fontSize: 11, color: "var(--on-ink-2)", marginTop: 3 }}>{p.jibun} · {p.zone}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {NAV.map(n => {
              const IconC = n.icon, on = sec === n.id;
              return (
                <button key={n.id} onClick={() => go(n.id)}
                  style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: 10, background: on ? "var(--cobalt-50)" : "transparent", color: on ? "var(--cobalt-600)" : "var(--text-2)", fontWeight: on ? 700 : 500, fontSize: 14, transition: "background .15s" }}>
                  <IconC size={18} sw={on ? 2 : 1.7} />
                  <span>{n.label}</span>
                  {n.star && <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: 99, background: "var(--gold)" }} />}
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: "auto", padding: "13px 14px", borderRadius: 12, background: "var(--gold-soft)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: "var(--gold-ink)" }}>
              <I.spark size={14} /> YAP 추정가
            </div>
            <div className="tnum" style={{ fontSize: 20, fontWeight: 800, color: "var(--gold-ink)", marginTop: 5 }}>{won(D.valuation.estimate)}원</div>
            <div style={{ fontSize: 11, color: "var(--gold-ink)", opacity: 0.8, marginTop: 2 }}>신뢰도 {D.valuation.confidence} · ±{D.valuation.band}%</div>
          </div>
        </nav>

        {/* main content */}
        <main id="xmain" style={{ flex: 1, minWidth: 0, overflowY: "auto", height: "calc(100vh - 60px)" }}>
          <div style={{ maxWidth: 1080, margin: "0 auto", padding: "28px 32px 80px" }}>
            <Section D={D} go={go} />
          </div>
        </main>
      </div>

      {/* 자료수집 액션화면 (감정평가·보고서 게이트) */}
      {fetching && window.LedgerFetch && (
        <LedgerFetch
          D={D}
          target={fetching}
          theme="light"
          onDone={(route) => {
            const dest = route || fetching;
            setFetched(prev => new Set(prev).add(fetching));
            setSec(dest); setFetching(null); toTop();
          }}
          onCancel={() => setFetching(null)}
        />
      )}
    </div>
  );
}

/* ---------- root ---------- */
function App() {
  const [view, setView] = useState("search"); // search | loading | dash
  const [query, setQuery] = useState("");
  const search = (q) => { setQuery(q); setView("loading"); };
  return (
    <>
      {view === "search" && <SearchScreen onSearch={search} />}
      {view === "loading" && <Analyzing query={query} onDone={() => setView("dash")} />}
      {view === "dash" && <Dashboard D={window.XDATA} onHome={() => setView("search")} />}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
