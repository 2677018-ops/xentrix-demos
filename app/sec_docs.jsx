/* Xentrix — Documents (대장·서류) section */
function FauxDoc({ title, gov }) {
  return (
    <div style={{ position: "relative", height: 116, borderRadius: 9, background: "#fff", border: "1px solid var(--line)", overflow: "hidden", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.5)" }}>
      <div style={{ padding: "11px 12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ width: 44, height: 5, borderRadius: 99, background: "var(--ink)" }} />
          <div style={{ fontSize: 7, color: "var(--text-3)", fontWeight: 700 }}>{gov}</div>
        </div>
        <div style={{ height: 1, background: "var(--line)", margin: "8px 0" }} />
        {[100, 82, 92, 64, 88, 50].map((w, i) => (
          <div key={i} style={{ height: 3.5, width: w + "%", borderRadius: 99, background: i % 3 === 0 ? "#D5DCE8" : "#E6EBF2", marginBottom: 5 }} />
        ))}
      </div>
      <div style={{ position: "absolute", right: 8, bottom: 8, width: 30, height: 30, borderRadius: 6, border: "1.5px dashed var(--line-2)", display: "grid", placeItems: "center", color: "var(--text-3)", fontSize: 7, fontWeight: 700, transform: "rotate(-8deg)" }}>직인</div>
    </div>
  );
}

function Documents({ D }) {
  const [issued, setIssued] = React.useState({});
  const [bulk, setBulk] = React.useState(0); // 0 idle, 1 running, 2 done
  const allIssued = D.docs.every(d => issued[d.id]);

  const issueOne = (id) => setIssued(s => ({ ...s, [id]: true }));
  const runBulk = () => {
    setBulk(1);
    D.docs.forEach((d, i) => setTimeout(() => {
      setIssued(s => ({ ...s, [d.id]: true }));
      if (i === D.docs.length - 1) setBulk(2);
    }, 350 * (i + 1)));
  };

  return (
    <div className="xfade">
      <SecHead icon={I.doc} kicker="DOCUMENTS" title="대장 · 서류 발급" right={
        <button className="btn btn--ink btn--sm" onClick={runBulk} disabled={bulk === 1}>
          {bulk === 1 ? <>발급 중…</> : bulk === 2 ? <><I.check size={15} /> 발급 완료</> : <><I.download size={15} /> 6종 일괄 발급</>}
        </button>
      } />

      {/* status strip */}
      <div className="card" style={{ padding: "16px 20px", marginBottom: 16, display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ width: 40, height: 40, borderRadius: 10, background: "var(--cobalt-50)", color: "var(--cobalt)", display: "grid", placeItems: "center" }}><I.layers size={20} /></span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>공공기관 연계 발급</div>
          <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 2 }}>정부24 · 세움터 · 인터넷등기소 · 토지이음에서 실시간 발급되어 보고서에 자동 첨부됩니다.</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="tnum" style={{ fontSize: 20, fontWeight: 750 }}>{Object.values(issued).filter(Boolean).length}<span style={{ color: "var(--text-3)", fontWeight: 500 }}>/{D.docs.length}</span></div>
          <div style={{ fontSize: 11.5, color: "var(--text-3)" }}>발급 완료</div>
        </div>
      </div>

      {/* doc grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {D.docs.map((d, i) => {
          const done = issued[d.id];
          return (
            <div key={i} className="card" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 13, transition: "box-shadow .2s, transform .2s", ...(done ? { borderColor: "var(--cobalt-100)" } : {}) }}>
              <FauxDoc title={d.name} gov={d.gov} />
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700 }}>{d.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 3, lineHeight: 1.45 }}>{d.desc}</div>
                </div>
                {done
                  ? <span className="badge badge--cobalt" style={{ flexShrink: 0 }}><I.check size={12} /> 발급</span>
                  : <span className="badge badge--pos" style={{ flexShrink: 0 }}>{d.status}</span>}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 11.5, color: "var(--text-3)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><I.doc size={13} /> {d.pages}p</span>
                <span>{d.gov}</span>
                <span style={{ marginLeft: "auto" }}>{d.fee === 0 ? "무료" : comma(d.fee) + "원"}</span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn--ghost btn--sm" style={{ flex: 1 }}><I.external size={14} /> 미리보기</button>
                <button className={`btn btn--sm ${done ? "btn--soft" : "btn--primary"}`} style={{ flex: 1 }} onClick={() => issueOne(d.id)}>
                  {done ? <><I.download size={14} /> 다운로드</> : <>발급</>}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {allIssued && (
        <div className="card xfade" style={{ marginTop: 16, padding: "18px 22px", display: "flex", alignItems: "center", gap: 14, background: "var(--ink)", border: "none", color: "#fff" }}>
          <span style={{ color: "var(--gold)" }}><I.checkCircle size={24} /></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>6종 서류가 모두 발급되었습니다</div>
            <div style={{ fontSize: 12.5, color: "var(--on-ink-2)", marginTop: 2 }}>감정평가 보고서에 자동 첨부할 준비가 완료되었습니다.</div>
          </div>
          <button className="btn btn--sm" style={{ background: "var(--gold)", color: "#fff" }}><I.download size={15} /> ZIP 다운로드</button>
        </div>
      )}
    </div>
  );
}

window.Documents = Documents;
window.FauxDoc = FauxDoc;
