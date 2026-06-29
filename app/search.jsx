/* Xentrix — Search / entry screen */
function SearchScreen({ onSearch }) {
  const D = window.XDATA;
  const [q, setQ] = React.useState("");
  const [focus, setFocus] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const sugg = D.suggestions.filter(s => !q || s.jibun.replace(/\s/g, "").includes(q.replace(/\s/g, "")));
  const submit = (val) => { const v = val || q || D.query; onSearch(v); };

  return (
    <div style={{ minHeight: "100vh", background: "var(--ink)", color: "var(--on-ink)", position: "relative", overflow: "hidden" }}>
      {/* bg grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)", backgroundSize: "64px 64px", maskImage: "radial-gradient(ellipse 90% 70% at 50% 28%, #000 40%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: "-18%", left: "50%", transform: "translateX(-50%)", width: 900, height: 520, background: "radial-gradient(ellipse at center, rgba(43,89,255,.28), transparent 65%)", filter: "blur(20px)", pointerEvents: "none" }} />

      {/* top bar */}
      <header style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 32px", maxWidth: 1180, margin: "0 auto" }}>
        <Logo light />
        <nav style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 13.5, color: "var(--on-ink-2)", fontWeight: 500 }}>
          <span>가치평가</span><span>대장·서류</span><span>데이터</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--on-ink)" }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, background: "var(--gold)" }} />YAP AI
          </span>
          <button className="btn btn--sm" style={{ background: "rgba(255,255,255,.1)", color: "#fff", border: "1px solid rgba(255,255,255,.16)" }}>로그인</button>
        </nav>
      </header>

      {/* hero */}
      <main style={{ position: "relative", maxWidth: 760, margin: "0 auto", padding: "76px 24px 64px", textAlign: "center" }}>
        <div className="xfade" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 13px", borderRadius: 99, background: "rgba(184,137,59,.14)", border: "1px solid rgba(184,137,59,.3)", color: "#E3C285", fontSize: 12.5, fontWeight: 600, marginBottom: 28 }}>
          <I.shield size={14} /> 주거 외 부동산 가치평가의 표준
        </div>
        <h1 className="display xfade" style={{ fontSize: 52, lineHeight: 1.12, letterSpacing: "-0.035em", margin: "0 0 18px", color: "#fff", animationDelay: ".05s" }}>
          지번 하나로<br />부동산의 <span style={{ color: "var(--cobalt)" }}>객관적 가치</span>를.
        </h1>
        <p className="xfade" style={{ fontSize: 16.5, color: "var(--on-ink-2)", margin: "0 auto 38px", maxWidth: 520, lineHeight: 1.6, animationDelay: ".1s" }}>
          토지·건물 정보부터 감정평가, 대장·서류 발급, 보고서까지.<br />
          <b style={{ color: "var(--on-ink)", fontWeight: 600 }}>YAP</b>이 데이터로 증명하는 가치를 한 번에 만들어드립니다.
        </p>

        {/* search box */}
        <div className="xfade" style={{ position: "relative", maxWidth: 600, margin: "0 auto", animationDelay: ".14s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#fff", borderRadius: 16, padding: "8px 8px 8px 18px", boxShadow: focus ? "0 0 0 4px rgba(43,89,255,.35), var(--sh-3)" : "var(--sh-3)", transition: "box-shadow .2s" }}>
            <I.search size={21} style={{ color: "var(--text-3)", flexShrink: 0 }} />
            <input
              value={q}
              onChange={e => { setQ(e.target.value); setActive(-1); }}
              onFocus={() => setFocus(true)}
              onBlur={() => setTimeout(() => setFocus(false), 150)}
              onKeyDown={e => {
                if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => Math.min(a + 1, sugg.length - 1)); }
                else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => Math.max(a - 1, -1)); }
                else if (e.key === "Enter") submit(active >= 0 ? sugg[active].jibun : null);
              }}
              placeholder="지번 또는 도로명 주소 입력  ·  예) 부산 부산진구 부전동 503-15"
              style={{ flex: 1, border: "none", outline: "none", fontSize: 16, color: "var(--text)", background: "transparent", letterSpacing: "-0.01em" }}
            />
            <button className="btn btn--primary" style={{ height: 46, padding: "0 22px", borderRadius: 11 }} onClick={() => submit()}>
              조회 <I.chevron size={17} />
            </button>
          </div>

          {/* suggestions dropdown */}
          {focus && sugg.length > 0 && (
            <div style={{ position: "absolute", top: "calc(100% + 10px)", left: 0, right: 0, background: "#fff", borderRadius: 14, boxShadow: "var(--sh-3)", overflow: "hidden", zIndex: 20, textAlign: "left" }}>
              {sugg.map((s, i) => (
                <button key={i} onMouseDown={() => submit(s.jibun)} onMouseEnter={() => setActive(i)}
                  style={{ display: "flex", alignItems: "center", gap: 13, width: "100%", padding: "12px 16px", background: active === i ? "var(--surface)" : "#fff", borderBottom: i < sugg.length - 1 ? "1px solid var(--line)" : "none", textAlign: "left" }}>
                  <span style={{ color: "var(--cobalt)", flexShrink: 0 }}><I.pin size={17} /></span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: "block", fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{s.jibun}</span>
                  </span>
                  {s.tag && <span className="badge badge--cobalt">{s.tag}</span>}
                  <span className="badge badge--line">{s.type}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* sample chips */}
        <div className="xfade" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 22, animationDelay: ".2s" }}>
          <span style={{ fontSize: 12.5, color: "var(--on-ink-2)", alignSelf: "center" }}>샘플</span>
          {["부전동 503-15", "전포동 668-21", "해운대구 우동 1411"].map((c, i) => (
            <button key={i} onClick={() => submit(D.suggestions[0].jibun)}
              style={{ padding: "7px 13px", borderRadius: 99, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.13)", color: "var(--on-ink)", fontSize: 13, fontWeight: 500 }}>
              {c}
            </button>
          ))}
        </div>
      </main>

      {/* trust footer strip */}
      <div style={{ position: "relative", borderTop: "1px solid rgba(255,255,255,.08)", marginTop: 24 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "26px 32px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {[
            { icon: I.layers, t: "공공데이터 연계", d: "토지·건축물대장·실거래·공시지가" },
            { icon: I.scale, t: "3대 평가방식", d: "거래사례·수익환원·원가법 가중" },
            { icon: I.doc, t: "대장·서류 일괄", d: "정부24·세움터·등기소 원클릭" },
            { icon: I.report, t: "감정평가 보고서", d: "근거가 담긴 PDF 자동 생성" },
          ].map((f, i) => {
            const IconC = f.icon;
            return (
              <div key={i} style={{ display: "flex", gap: 12 }}>
                <span style={{ color: "var(--cobalt)", flexShrink: 0, marginTop: 1 }}><IconC size={20} /></span>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--on-ink)" }}>{f.t}</div>
                  <div style={{ fontSize: 12.5, color: "var(--on-ink-2)", marginTop: 3, lineHeight: 1.5 }}>{f.d}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

window.SearchScreen = SearchScreen;
