// worksheet.jsx — interactive AI ROI worksheet
// All copy lifted directly from the source doc.

const { useState, useEffect, useMemo, useRef } = React;

const WORKSHEET_QUESTIONS = [
  { id: "q1", num: "1", label: "What workflow are we trying to improve?", sub: "What specific task or workflow is this for?", kind: "text", placeholder: "e.g., open-end coding for the Q3 brand tracker" },
  { id: "q2", num: "2", label: "Why does this matter?", sub: "What problem are we trying to solve?", kind: "textarea", placeholder: "The drag on time, cost, or quality this addresses" },
  { id: "q3", num: "3", label: "What is the goal?", sub: "Check all that apply.", kind: "checks", options: [
    "Save time", "Reduce cost", "Improve quality",
    "Speed up delivery", "Support better stakeholder communication"
  ], hasOther: true },
  { id: "q4", num: "4", label: "What does the current process look like?", sub: "How is this work done today?", kind: "textarea", placeholder: "Walk through the steps as they happen now" },
  { id: "q5", num: "5", label: "What is the baseline?", sub: "Capture today's effort so you have something to compare against.", kind: "baseline" },
  { id: "q6", num: "6", label: "What kind of AI opportunity is this?", sub: "Choose one.", kind: "radio", options: [
    { value: "try", label: "Try", desc: "A low-risk experiment" },
    { value: "pilot", label: "Pilot", desc: "A live test in a real workflow" },
    { value: "adopt", label: "Adopt", desc: "Ready for broader rollout" },
  ]},
  { id: "q7", num: "7", label: "What inputs will the AI need?", sub: "Data, reports, templates, examples or context to provide.", kind: "textarea", placeholder: "Source materials and structured context" },
  { id: "q8", num: "8", label: "What could go wrong?", sub: "Risks to quality, trust, privacy or accuracy.", kind: "textarea", placeholder: "Where would you not trust the output?" },
  { id: "q9", num: "9", label: "Who will review the output?", sub: "Who is responsible for checking the work before it is shared?", kind: "text", placeholder: "Name + role" },
  { id: "q10", num: "10", label: "How will we measure success?", sub: "What should improve if this works?", kind: "checks", options: [
    "Time saved", "Cost saved", "Better quality",
    "Better consistency", "Faster turnaround", "Better stakeholder usefulness"
  ], hasOther: true },
  { id: "q11", num: "11", label: "What happened after the test?", sub: "Record what changed against your baseline.", kind: "measures" },
  { id: "q12", num: "12", label: "What should we do next?", sub: "Choose one.", kind: "radio", options: [
    { value: "stop", label: "Stop", desc: "Not worth the lift" },
    { value: "refine", label: "Refine", desc: "Promising — iterate" },
    { value: "scale", label: "Scale", desc: "Roll it out broadly" },
  ], whyField: true },
];

const STORAGE_KEY = "rival-ai-roi-worksheet-v1";

function Worksheet() {
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  });
  const [savedAt, setSavedAt] = useState(null);
  const saveTimer = useRef(null);

  // Persist on change (debounced)
  useEffect(() => {
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        setSavedAt(new Date());
      } catch {}
    }, 400);
    return () => clearTimeout(saveTimer.current);
  }, [data]);

  const set = (id, value) => setData(d => ({ ...d, [id]: value }));

  // Progress: count of questions with any value
  const progress = useMemo(() => {
    let filled = 0;
    for (const q of WORKSHEET_QUESTIONS) {
      const v = data[q.id];
      if (q.kind === "checks") {
        if (v && ((v.opts && v.opts.length) || (v.other && v.other.trim()))) filled++;
      } else if (q.kind === "radio") {
        if (v && v.value) filled++;
      } else if (q.kind === "baseline") {
        if (v && (v.time || v.who || v.cost)) filled++;
      } else if (q.kind === "measures") {
        if (v && (v.time || v.cost || v.quality || v.stake)) filled++;
      } else if (v && typeof v === "string" && v.trim()) {
        filled++;
      }
    }
    return Math.round((filled / WORKSHEET_QUESTIONS.length) * 100);
  }, [data]);

  const handlePrint = () => window.print();
  const handleReset = () => {
    if (confirm("Clear all worksheet answers? This can't be undone.")) {
      setData({});
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
    }
  };
  const handleDownload = () => {
    // Build a plain-text export
    const lines = ["AI ROI Worksheet — Rival Tech", "Generated " + new Date().toLocaleString(), ""];
    for (const q of WORKSHEET_QUESTIONS) {
      lines.push(`${q.num}. ${q.label}`);
      const v = data[q.id];
      if (q.kind === "checks") {
        const opts = (v && v.opts) || [];
        const other = (v && v.other) || "";
        lines.push("   " + (opts.length ? opts.map(o => "[x] " + o).join(", ") : "—"));
        if (other) lines.push("   Other: " + other);
      } else if (q.kind === "radio") {
        const choice = q.options.find(o => o.value === (v && v.value));
        lines.push("   " + (choice ? choice.label + " — " + choice.desc : "—"));
        if (q.whyField) lines.push("   Why: " + ((v && v.why) || "—"));
      } else if (q.kind === "baseline") {
        const b = v || {};
        lines.push("   Time today: " + (b.time || "—"));
        lines.push("   Who's involved: " + (b.who || "—"));
        lines.push("   Cost / effort: " + (b.cost || "—"));
      } else if (q.kind === "measures") {
        const m = v || {};
        lines.push("   Time: " + (m.time || "—"));
        lines.push("   Cost: " + (m.cost || "—"));
        lines.push("   Quality: " + (m.quality || "—"));
        lines.push("   Stakeholder value: " + (m.stake || "—"));
      } else {
        lines.push("   " + (v || "—"));
      }
      lines.push("");
    }
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-roi-worksheet.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rw-worksheet" id="worksheet-card">
      <div className="rw-worksheet-head">
        <div>
          <h3>AI ROI worksheet for insights teams</h3>
          <p>Use this to evaluate an AI use case before you test, adopt or scale it. Your answers save automatically.</p>
        </div>
        <div className="rw-worksheet-actions">
          <button className="btn btn-ghost" onClick={handleDownload} title="Download as text file">
            <DownloadIcon /> Download
          </button>
          <button className="btn btn-primary" onClick={handlePrint} title="Print or save to PDF">
            <PrintIcon /> Print / PDF
          </button>
        </div>
      </div>
      <div className="rw-ws-progress" aria-label={`Worksheet ${progress}% complete`}>
        <div className="rw-ws-progress-fill" style={{ right: `${100 - progress}%` }}></div>
      </div>
      <div className="rw-worksheet-body">
        {WORKSHEET_QUESTIONS.map(q => (
          <div className="rw-ws-q" key={q.id}>
            <div className="num">{q.num}.</div>
            <div>
              <div className="rw-ws-q-label">{q.label}</div>
              <div className="rw-ws-q-sub">{q.sub}</div>
              <Field q={q} value={data[q.id]} onChange={v => set(q.id, v)} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding: "16px 32px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ fontSize: 13, color: "var(--fg-subtle)" }}>
          {savedAt ? `Saved ${savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} — your answers stay in this browser.` : "Your answers save automatically."}
        </div>
        <button onClick={handleReset} style={{ appearance: "none", border: 0, background: "transparent", color: "var(--fg-subtle)", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>
          Reset worksheet
        </button>
      </div>
    </div>
  );
}

function Field({ q, value, onChange }) {
  if (q.kind === "text") {
    return <input className="rw-ws-input" type="text" placeholder={q.placeholder} value={value || ""} onChange={e => onChange(e.target.value)} />;
  }
  if (q.kind === "textarea") {
    return <textarea className="rw-ws-input" rows={3} placeholder={q.placeholder} value={value || ""} onChange={e => onChange(e.target.value)} />;
  }
  if (q.kind === "checks") {
    const v = value || { opts: [], other: "" };
    const toggle = (opt) => {
      const set = new Set(v.opts || []);
      if (set.has(opt)) set.delete(opt); else set.add(opt);
      onChange({ ...v, opts: Array.from(set) });
    };
    return (
      <div>
        <div className="rw-ws-checks">
          {q.options.map(opt => {
            const checked = (v.opts || []).includes(opt);
            return (
              <label key={opt} className={`rw-ws-check ${checked ? "is-checked" : ""}`}>
                <input type="checkbox" checked={checked} onChange={() => toggle(opt)} />
                {opt}
              </label>
            );
          })}
        </div>
        {q.hasOther && (
          <input
            className="rw-ws-input"
            type="text"
            style={{ marginTop: 10 }}
            placeholder="Other…"
            value={v.other || ""}
            onChange={e => onChange({ ...v, other: e.target.value })}
          />
        )}
      </div>
    );
  }
  if (q.kind === "radio") {
    const v = value || {};
    return (
      <div>
        <div className="rw-ws-radio-grid">
          {q.options.map(opt => (
            <button
              key={opt.value}
              type="button"
              className={`rw-ws-radio ${v.value === opt.value ? "is-active" : ""}`}
              onClick={() => onChange({ ...v, value: opt.value })}
            >
              <div className="opt"><span className="opt-dot"></span>{opt.label}</div>
              <div className="desc">{opt.desc}</div>
            </button>
          ))}
        </div>
        {q.whyField && (
          <input
            className="rw-ws-input"
            type="text"
            style={{ marginTop: 12 }}
            placeholder="Why?"
            value={v.why || ""}
            onChange={e => onChange({ ...v, why: e.target.value })}
          />
        )}
      </div>
    );
  }
  if (q.kind === "baseline") {
    const v = value || {};
    const upd = (key) => (e) => onChange({ ...v, [key]: e.target.value });
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <input className="rw-ws-input" placeholder="How long does this task take today?" value={v.time || ""} onChange={upd("time")} />
        <input className="rw-ws-input" placeholder="Who is involved?" value={v.who || ""} onChange={upd("who")} />
        <input className="rw-ws-input" placeholder="Current cost in time or effort" value={v.cost || ""} onChange={upd("cost")} />
      </div>
    );
  }
  if (q.kind === "measures") {
    const v = value || {};
    const upd = (key) => (e) => onChange({ ...v, [key]: e.target.value });
    return (
      <div className="rw-ws-measures">
        <div className="row"><label>Time</label><input className="rw-ws-input" value={v.time || ""} onChange={upd("time")} placeholder="What changed?" /></div>
        <div className="row"><label>Cost</label><input className="rw-ws-input" value={v.cost || ""} onChange={upd("cost")} placeholder="What changed?" /></div>
        <div className="row"><label>Quality</label><input className="rw-ws-input" value={v.quality || ""} onChange={upd("quality")} placeholder="What changed?" /></div>
        <div className="row"><label>Stakeholder</label><input className="rw-ws-input" value={v.stake || ""} onChange={upd("stake")} placeholder="What changed?" /></div>
      </div>
    );
  }
  return null;
}

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12M6 11l6 6 6-6M5 21h14" />
    </svg>
  );
}
function PrintIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z" />
    </svg>
  );
}

window.Worksheet = Worksheet;
