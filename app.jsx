// app.jsx — main report widget assembly
const { useState, useEffect, useRef, useMemo } = React;

const SECTIONS = [
  { id: "intro",       num: "01", short: "Intro",          label: "The state of play" },
  { id: "ladder",      num: "02", short: "Ladder",         label: "The AI maturity ladder" },
  { id: "moves",       num: "03", short: "Five moves",     label: "Five moves that move the needle", children: [
    { id: "move-0", label: "Define the outcome" },
    { id: "move-1", label: "Map AI to the jobs" },
    { id: "move-2", label: "Beyond time savings" },
    { id: "move-3", label: "Build in trust" },
    { id: "move-4", label: "Build capability" },
  ]},
  { id: "worksheet",   num: "04", short: "Worksheet",      label: "The AI ROI worksheet" },
  { id: "conclusion",  num: "05", short: "Takeaway",       label: "The takeaway" },
];

// ----- Animated counter ----------------------------------------------------
function useInView(ref, threshold = 0.25) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setSeen(true); });
    }, { threshold });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, seen, threshold]);
  return seen;
}

function Counter({ target, suffix = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const start = performance.now();
    const dur = 1100;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, target]);
  return (
    <span ref={ref} className="rw-stat-num">
      {val}<span className="pct">{suffix}</span>
    </span>
  );
}

// ----- Rail (sticky left nav) ---------------------------------------------
function Rail({ activeId, sectionProgress, onNav }) {
  const flatList = SECTIONS.flatMap(s => [s.id, ...(s.children?.map(c => c.id) || [])]);
  const activeIdx = flatList.indexOf(activeId);
  const progressPct = Math.max(0, Math.min(100, ((activeIdx + 1) / flatList.length) * 100));

  return (
    <aside className="rw-rail">
      <div className="rw-rail-brand">
        <img src={(window.__resources && window.__resources.brandmark) || "ds/assets/brandmark-color.png"} alt="Rival Technologies brandmark" />
        <span className="rw-rail-eyebrow">Rival Tech / Insights</span>
      </div>
      <div className="rw-rail-title">The researcher's guide to AI ROI</div>
      <div className="rw-rail-progress" aria-label={`Reading progress ${Math.round(progressPct)}%`}>
        <div className="rw-rail-progress-fill" style={{ right: `${100 - progressPct}%` }}></div>
      </div>
      <ul className="rw-rail-nav">
        {SECTIONS.map((s, i) => {
          const isActive = activeId === s.id || (s.children && s.children.some(c => c.id === activeId));
          const isDone = SECTIONS.slice(0, i).some(prev => prev.id === activeId)
            ? false
            : SECTIONS.findIndex(x => x.id === (SECTIONS.find(y => y.id === activeId || y.children?.some(c => c.id === activeId)) || {}).id) > i;
          return (
            <li key={s.id}>
              <button
                className={`rw-rail-nav-item ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`}
                onClick={() => onNav(s.id)}
              >
                <span className="num">{i + 1}</span>
                <span>{s.label}</span>
              </button>
              {s.children && (
                <ul className={`rw-rail-nav-sub ${isActive ? "is-open" : ""}`}>
                  {s.children.map(c => (
                    <li key={c.id}>
                      <button
                        className={activeId === c.id ? "is-active" : ""}
                        onClick={() => onNav(c.id)}
                      >
                        {c.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className="rw-rail-meta">
        <span>8 min read</span>
        <span>Updated 2025</span>
      </div>
    </aside>
  );
}

// ----- Hero ----------------------------------------------------------------
function Hero() {
  const d = REPORT_DATA.hero;
  return (
    <section id="intro" className="rw-section rw-hero" data-screen-label="01 Intro">
      <span className="rw-hero-eyebrow">{d.eyebrow}</span>
      <h1>The researcher's guide to <em>AI ROI</em></h1>
      <p className="rw-hero-lead">{d.lead}</p>
      <div className="rw-hero-meta">
        {d.meta.map(m => (
          <div className="rw-hero-meta-item" key={m.label}>
            <span>{m.label}:</span>
            <strong>{m.value}</strong>
          </div>
        ))}
      </div>

      <div className="rw-statband">
        {REPORT_DATA.stats.map((s, i) => (
          <div className="rw-stat" key={i}>
            <Counter target={s.num} suffix={s.suffix} />
            <div className="rw-stat-label">{s.label}</div>
            <div className="rw-stat-source">Source: {s.source}</div>
          </div>
        ))}
      </div>

      <div className="rw-pullout" style={{ marginTop: 48 }}>
        <div className="mark">↗</div>
        <div className="body">
          <h3>The path to ROI is less straightforward than adoption</h3>
          <p>Widespread usage doesn't automatically create measurable value. The AI maturity ladder gives teams a way to think about progress over time — from early wins and efficiency gains to stronger quality, better workflow integration and broader business impact.</p>
        </div>
      </div>
    </section>
  );
}

// ----- Ladder --------------------------------------------------------------
function Ladder() {
  const d = REPORT_DATA.ladder;
  const [active, setActive] = useState(0);
  const step = d.steps[active];
  return (
    <section id="ladder" className="rw-section" data-screen-label="02 Ladder">
      <div className="rw-eyebrow">02 — A framework</div>
      <h2>The AI maturity ladder</h2>
      <p>{d.intro}</p>

      <div className="rw-ladder">
        <div className="rw-ladder-stage">
          <div className="rw-ladder-steps">
            {d.steps.map((s, i) => (
              <button
                key={i}
                type="button"
                className={`rw-ladder-step ${i === active ? "is-active" : ""}`}
                style={{ marginLeft: `${(d.steps.length - 1 - i) * 14}px` }}
                onClick={() => setActive(i)}
              >
                <span className="rung">{i + 1}</span>
                <span className="rung-label">{s.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rw-ladder-detail">
          <div className="label rw-eyebrow" style={{ margin: 0 }}>{step.tag}</div>
          <h3>{step.title}</h3>
          <p>{step.blurb}</p>
          <ul className="rw-ladder-detail-bullets">
            {step.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
          <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid var(--border)" }}>
            <button className="btn btn-ghost" disabled={active === 0} onClick={() => setActive(a => Math.max(0, a - 1))} style={{ opacity: active === 0 ? 0.35 : 1 }}>← Previous</button>
            <button className="btn btn-ghost" disabled={active === d.steps.length - 1} onClick={() => setActive(a => Math.min(d.steps.length - 1, a + 1))} style={{ opacity: active === d.steps.length - 1 ? 0.35 : 1 }}>Next →</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ----- Five moves ----------------------------------------------------------
function Moves({ openMoveId, onMoveSeen }) {
  const [openIdx, setOpenIdx] = useState(0);

  useEffect(() => {
    if (openMoveId !== null && openMoveId !== undefined) {
      setOpenIdx(openMoveId);
    }
  }, [openMoveId]);

  return (
    <section id="moves" className="rw-section" data-screen-label="03 Moves">
      <div className="rw-eyebrow">03 — The playbook</div>
      <h2>Five moves that move the needle</h2>
      <div className="rw-moves-intro">
        <span className="big">5</span>
        <p>Moves that help insights teams connect AI use to clearer priorities, better measurement and stronger returns.</p>
      </div>

      {REPORT_DATA.moves.map((m, i) => (
        <article id={`move-${i}`} className={`rw-move ${openIdx === i ? "is-open" : ""}`} key={i}>
          <header className="rw-move-head" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
            <span className="rw-move-num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="rw-move-title">{m.title}</h3>
            <span className="rw-move-toggle" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </header>
          <div className="rw-move-body">
            <div className="rw-move-body-inner">
              <div className="rw-move-body-content">
                <p>{m.body}</p>
                <div className="rw-move-checklist">
                  <div className="rw-move-checklist-label">{m.checklistLabel}</div>
                  <ul>
                    {m.checklist.map((c, j) => <li key={j}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

// ----- Worksheet wrapper section ------------------------------------------
function WorksheetSection() {
  return (
    <section id="worksheet" className="rw-section full" data-screen-label="04 Worksheet" style={{ maxWidth: 1080 }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div className="rw-eyebrow">04 — Apply it</div>
        <h2>The AI ROI worksheet</h2>
        <p>A working canvas for a single AI use case — from the workflow you want to improve to what you'll do after the test. Fill it in here and your answers save in this browser; print or download when you're ready to share with your team.</p>
      </div>
      <Worksheet />
    </section>
  );
}

// ----- Conclusion ---------------------------------------------------------
function Conclusion({ onWorksheet }) {
  const d = REPORT_DATA.conclusion;
  return (
    <section id="conclusion" className="rw-section full" data-screen-label="05 Conclusion">
      <div className="rw-conclusion">
        <span className="eyebrow">{d.eyebrow}</span>
        <h2>{d.title}</h2>
        <p>{d.body}</p>
        <p style={{ marginBottom: 28 }}>{d.cta}</p>
        <div className="actions">
          <button className="btn btn-primary" onClick={onWorksheet}>
            Open the worksheet
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </button>
          <button className="btn btn-ghost" style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.25)", whiteSpace: "nowrap" }} onClick={() => window.print()}>
            Print the report
          </button>
        </div>
      </div>
    </section>
  );
}

// ----- App shell -----------------------------------------------------------
function App() {
  const [activeId, setActiveId] = useState("intro");

  // Watch sections to set the active rail item — uses viewport as root
  useEffect(() => {
    const sectionEls = [];
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) sectionEls.push(el);
      if (s.children) {
        s.children.forEach(c => {
          const ce = document.getElementById(c.id);
          if (ce) sectionEls.push(ce);
        });
      }
    });

    const visibility = new Map();
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => visibility.set(e.target.id, e.intersectionRatio));
      let bestId = null, best = 0;
      visibility.forEach((ratio, id) => {
        if (ratio > best) { best = ratio; bestId = id; }
      });
      if (bestId) setActiveId(bestId);
    }, { rootMargin: "-20% 0px -40% 0px", threshold: [0, 0.2, 0.5, 1] });

    sectionEls.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 12;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="report-widget">
      <div className="rw-layout">
        <Rail activeId={activeId} onNav={goTo} />
        <main className="rw-main">
          <Hero />
          <Ladder />
          <Moves />
          <WorksheetSection />
          <Conclusion onWorksheet={() => goTo("worksheet")} />
        </main>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
