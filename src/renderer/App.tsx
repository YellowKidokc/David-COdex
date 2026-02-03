import './App.css';

export default function App() {
  const downloadFile = (filename: string, contents: string, type: string) => {
    const blob = new Blob([contents], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleExportHtml = () => {
    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Theophysics Vault Export</title>
    <style>
      body { font-family: Inter, system-ui, sans-serif; background: #0f172a; color: #e2e8f0; padding: 32px; }
      h1 { font-size: 32px; margin-bottom: 8px; }
      p { color: #94a3b8; }
      .card { background: #111827; padding: 16px; border-radius: 16px; margin-top: 20px; }
      .link { color: #38bdf8; text-decoration: none; }
    </style>
  </head>
  <body>
    <h1>D1.2 — Bit Definition</h1>
    <p>Exported HTML snapshot. Linked layers and navigation render as standalone pages.</p>
    <div class="card">
      <strong>Quick Summary</strong>
      <p>Bit = minimal unit of distinction (binary choice)</p>
      <p>Bridge Count: 7/10 • Chain Position: 5 of 188</p>
      <a class="link" href="index.html">Back to Master Index</a>
    </div>
  </body>
</html>`;
    downloadFile('theophysics-d1-2.html', html, 'text/html');
  };

  const handleExportBundle = () => {
    const pages = Array.from({ length: 188 }, (_, index) => ({
      id: index + 1,
      slug: `axiom-${String(index + 1).padStart(3, '0')}`,
      title: `Axiom ${index + 1}`,
      exportPath: `axioms/axiom-${String(index + 1).padStart(3, '0')}.html`,
    }));
    const payload = JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        total: pages.length,
        pages,
      },
      null,
      2,
    );
    downloadFile('theophysics-axiom-index.json', payload, 'application/json');
  };

  return (
    <div className="app">
      <aside className="sidebar left">
        <div className="brand">
          <span className="brand-mark">⚛️</span>
          <div>
            <p className="brand-name">Theophysics</p>
            <p className="brand-subtitle">Note Engine</p>
          </div>
        </div>
        <nav className="nav">
          <p className="nav-title">Vault Navigation</p>
          <button type="button" className="nav-item active">
            D1.2 Bit Definition
          </button>
          <button type="button" className="nav-item">
            LN1.1 Matter-bits
          </button>
          <button type="button" className="nav-item">
            LN1.2 It-From-Bit
          </button>
          <button type="button" className="nav-item">
            D1.3 Contrast Laws
          </button>
          <button type="button" className="nav-item">
            Math Simulator
          </button>
          <button type="button" className="nav-item">
            Analytics Hub
          </button>
        </nav>
        <div className="sidebar-card">
          <p className="eyebrow">Chain Position</p>
          <p className="metric">5 of 188</p>
          <p className="muted">Spine: Definition Stage 1</p>
        </div>
        <div className="sidebar-card">
          <p className="eyebrow">Object Type</p>
          <p className="badge">Axiom</p>
        </div>
      </aside>

      <main className="content">
        <header className="hero">
          <div>
            <p className="eyebrow">D1.2 • Bit Definition (Enhanced Template)</p>
            <h1>Minimal unit of distinction, rendered as a live object.</h1>
            <p className="lead">
              This HTML mock demonstrates how your axioms become a rich,
              queryable product: structured, validated, and simulation-ready.
            </p>
            <div className="hero-actions">
              <button type="button" className="primary">
                Run Math Simulation
              </button>
              <button type="button" className="ghost">
                Export Research PDF
              </button>
              <button type="button" className="ghost">
                Validate Structure
              </button>
            </div>
          </div>
          <div className="summary-card">
            <h2>🚀 Quick Summary</h2>
            <ul>
              <li>Formal: Bit = minimal unit of distinction (binary choice)</li>
              <li>Physics: Observables / Contrast ⚛️</li>
              <li>Theology: Genesis 1:4 (light/dark) ✝️</li>
              <li>
                Bridge Count: <strong>7/10</strong> (Auto-validated)
              </li>
            </ul>
          </div>
        </header>

        <section className="panel export-panel">
          <div className="panel-header">
            <div>
              <h3>Publish &amp; Export (Markdown → Website)</h3>
              <p className="muted">
                Turn all 188 axioms into a navigable site with linked layers,
                clickable references, and Obsidian-compatible Markdown exports.
              </p>
            </div>
            <span className="badge secondary">Static Site Ready</span>
          </div>
          <div className="grid-three export-grid">
            <div className="spec-card">
              <p className="eyebrow">Export Mode</p>
              <p className="metric">Markdown + HTML</p>
              <p className="muted">
                Generates clean .md, plus rendered HTML pages for every axiom.
              </p>
            </div>
            <div className="spec-card">
              <p className="eyebrow">Navigation</p>
              <p className="metric">Clickable Graph</p>
              <p className="muted">
                Autolinks Assumes/Enables, spine maps, and back/next chains.
              </p>
            </div>
            <div className="spec-card">
              <p className="eyebrow">Layers</p>
              <p className="metric">Rendered Tabs</p>
              <p className="muted">
                Physics, Math, Objections, and Analytics export as tabs or
                collapsibles.
              </p>
            </div>
          </div>
          <div className="export-actions">
            <button type="button" className="primary" onClick={handleExportHtml}>
              Export HTML Site
            </button>
            <button type="button" className="ghost">
              Preview Site Map
            </button>
            <button type="button" className="ghost" onClick={handleExportBundle}>
              Download 188-Axiom Bundle
            </button>
          </div>
          <div className="alert">
            ✅ Shell-ready: navigation + clickable layers publish even before
            simulation engines are wired.
          </div>
        </section>

        <section className="panel ai-control">
          <div className="panel-header">
            <div>
              <h3>AI Control Deck (3 Assistants)</h3>
              <p className="muted">
                Rotate assistants by task: suggestion, integration logic, and
                conversational guide.
              </p>
            </div>
            <span className="badge">Live Collaboration</span>
          </div>
          <div className="grid-three ai-grid">
            <div className="ai-card">
              <div className="ai-card-header">
                <span className="chip">AI-1 Suggest</span>
                <span className="status warn">Active</span>
              </div>
              <p className="muted">
                Proposes edits, spell-corrects, and suggests new blocks as you
                type.
              </p>
              <ul className="list compact">
                <li>“Add a Quick Summary card?”</li>
                <li>“Clarify Genesis 1:4 note”</li>
                <li>“Fix spelling: distinguishability”</li>
              </ul>
              <button type="button" className="ghost full">
                Switch to AI-2
              </button>
            </div>
            <div className="ai-card">
              <div className="ai-card-header">
                <span className="chip">AI-2 Logic</span>
                <span className="status success">Running</span>
              </div>
              <p className="muted">
                Handles integration/logic checks: bridges, contradictions, and
                schema validation.
              </p>
              <ul className="list compact">
                <li>Bridge count: 7/10 ✅</li>
                <li>Defeat conditions: 3</li>
                <li>Cross-domain coherence: High</li>
              </ul>
              <button type="button" className="ghost full">
                Open Logic Report
              </button>
            </div>
            <div className="ai-card">
              <div className="ai-card-header">
                <span className="chip">AI-3 Guide</span>
                <span className="status success">Listening</span>
              </div>
              <p className="muted">
                Conversational coach. Ask “why” and it teaches the framework in
                plain language.
              </p>
              <div className="chat-preview">
                <p>
                  <strong>You:</strong> “How does this connect to physics?”
                </p>
                <p>
                  <strong>AI-3:</strong> “The Bekenstein bound ties information
                  to area, so bits stay finite.”
                </p>
              </div>
              <button type="button" className="ghost full">
                Talk to AI-3
              </button>
            </div>
          </div>
        </section>

        <section className="grid-two">
          <article className="panel editor-panel">
            <div className="panel-header">
              <h3>Markdown Workspace</h3>
              <span className="badge secondary">Obsidian Overlay</span>
            </div>
            <div className="editor">
              <div className="editor-toolbar">
                <span className="chip">Live Markdown</span>
                <span className="chip">Overlay: AI Hints</span>
              </div>
              <div className="editor-body">
                <pre className="editor-code">
{`# D1.2 — Bit Definition

Bit ≡ min(distinction(binary))

## Physics Layer
N ≤ A / (4 ℓP² ln 2)
E = kT ln 2

## Math Layer
H = −∑ p log₂ p
`}
                </pre>
                <div className="editor-overlay">
                  <div className="overlay-chip">AI Hint: add Defeat Conditions</div>
                  <div className="overlay-chip">Spellcheck: “distinguishability”</div>
                </div>
              </div>
            </div>
          </article>
          <article className="panel">
            <div className="panel-header">
              <h3>Inline Suggestions</h3>
              <span className="badge">AI-1 Live</span>
            </div>
            <ul className="list">
              <li>Insert “Assumes” block after summary</li>
              <li>Add citation for Genesis 1:4</li>
              <li>Link “It-From-Bit” in Enables</li>
            </ul>
            <div className="alert">
              ✅ Suggestions auto-apply when you accept them in the editor.
            </div>
          </article>
        </section>

        <section className="grid-two">
          <article className="panel">
            <h3>Assumes (3/3 ✅)</h3>
            <div className="chip-row">
              <span className="chip">A1.1 Existence</span>
              <span className="chip">A1.2 Binary distinction</span>
              <span className="chip">A1.3 Bit primacy</span>
            </div>
          </article>
          <article className="panel">
            <h3>Formal Statement</h3>
            <p className="mono">Bit ≡ min(distinction(binary))</p>
            <p className="muted">Spine: Definition Stage 1</p>
          </article>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h3>🔗 Spine Master Mappings</h3>
            <span className="badge">Cross-domain score: 7/10</span>
          </div>
          <div className="table">
            <div className="table-row header">
              <span>Domain</span>
              <span>Mapping</span>
              <span>Status</span>
            </div>
            <div className="table-row">
              <span>Physics ⚛️</span>
              <span>Observables / Contrast</span>
              <span className="status success">✅ Grounded (Bekenstein)</span>
            </div>
            <div className="table-row">
              <span>Theology ✝️</span>
              <span>Genesis 1 ordering</span>
              <span className="status success">✅ Scripture</span>
            </div>
            <div className="table-row">
              <span>Consciousness 🧠</span>
              <span>Qualia</span>
              <span className="status warn">🔄 AI Suggest: Binary percept?</span>
            </div>
            <div className="table-row">
              <span>Quantum ⚛️</span>
              <span>Distinguishability</span>
              <span className="status success">✅ Eigenstates</span>
            </div>
            <div className="table-row">
              <span>Scripture 📖</span>
              <span>Gen 1:4 light/dark</span>
              <span className="status success">✅</span>
            </div>
            <div className="table-row">
              <span>Evidence 🔬</span>
              <span>QM expts</span>
              <span className="status success">✅ Stern-Gerlach</span>
            </div>
            <div className="table-row">
              <span>Information 💾</span>
              <span>Distinction = bit</span>
              <span className="status success">✅ Shannon</span>
            </div>
          </div>
        </section>

        <section className="grid-two">
          <article className="panel">
            <h3>➡️ Enables (Forward Links)</h3>
            <ul className="list">
              <li>LN1.1 Matter-bits</li>
              <li>LN1.2 It-From-Bit (Wheeler)</li>
              <li>+4 more auto-linked</li>
            </ul>
          </article>
          <article className="panel">
            <h3>❌ Defeat Conditions</h3>
            <ul className="list">
              <li>Sub-bit information unit</li>
              <li>Non-binary minimal distinction</li>
              <li>Nats &gt; bits (without mapping)</li>
            </ul>
            <p className="muted">AI Logic Check: All testable; no empirical defeat.</p>
          </article>
        </section>

        <section className="grid-two">
          <article className="panel">
            <h3>🔬 Physics Layer</h3>
            <div className="math-block">
              <p>Bekenstein:</p>
              <p className="mono">N ≤ A / (4 ℓP² ln 2)</p>
            </div>
            <div className="math-block">
              <p>Landauer:</p>
              <p className="mono">E = kT ln 2</p>
            </div>
            <button type="button" className="ghost">
              Shade to reveal Planck + Stern-Gerlach
            </button>
          </article>
          <article className="panel">
            <h3>🧮 Math Layer</h3>
            <div className="math-block">
              <p>Shannon:</p>
              <p className="mono">H = −∑ p log₂ p</p>
            </div>
            <div className="math-block">
              <p>Boolean:</p>
              <p className="mono">Bit → NAND universal</p>
            </div>
          </article>
        </section>

        <section className="panel">
          <h3>🛡️ Objections (Interactive)</h3>
          <details>
            <summary>1. Continuous? (Click for Response)</summary>
            <p>
              <strong>Resp:</strong> Bekenstein shows finite bits; reals are
              approximations. AI1 Suggest: cite Planck scale.
            </p>
          </details>
        </section>

        <section className="grid-two">
          <article className="panel">
            <h3>📊 Analytics</h3>
            <div className="stat-row">
              <div>
                <p className="eyebrow">Co-occurs</p>
                <p className="metric">Distinction 85%</p>
              </div>
              <div>
                <p className="eyebrow">It-From-Bit</p>
                <p className="metric">42%</p>
              </div>
            </div>
            <p className="muted">Contradictions: 0 (Validated)</p>
          </article>
          <article className="panel">
            <h3>Next / Prev</h3>
            <p className="mono">A1.2 → LN1.1</p>
            <p className="muted">Category: Information Theory · CR: Critical</p>
            <p className="muted">Source: Theophysics Spine XLSX</p>
          </article>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h3>Math Extraction &amp; Simulation</h3>
            <span className="badge">L4 Workflow</span>
          </div>
          <div className="grid-two">
            <div>
              <p className="eyebrow">Extraction</p>
              <ul className="list">
                <li>Parse vault headers → grab Math Layer blocks</li>
                <li>Collect LaTeX equations across axioms</li>
                <li>Bundle into a unified equation registry</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Simulation</p>
              <ul className="list">
                <li>Dimensional analysis (Pint.js)</li>
                <li>Symbolic simplification (sympy-wasm)</li>
                <li>Conflict alerts + suggested fixes</li>
              </ul>
            </div>
          </div>
          <div className="alert">
            ✅ Sample run: Bekenstein + Landauer validated; no dimensional
            conflicts detected.
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h3>Product Specs</h3>
            <span className="badge secondary">Theophysics Note Engine</span>
          </div>
          <div className="grid-three">
            <div className="spec-card">
              <p className="eyebrow">Input</p>
              <p className="metric">Markdown + XLSX</p>
              <p className="muted">Ingests spine sheets and Obsidian vaults.</p>
            </div>
            <div className="spec-card">
              <p className="eyebrow">Processing</p>
              <p className="metric">L3 + L4 AI</p>
              <p className="muted">Auto-bridges, detects contradictions.</p>
            </div>
            <div className="spec-card">
              <p className="eyebrow">Outputs</p>
              <p className="metric">Cards + Sim Reports</p>
              <p className="muted">Dashboards, PDF exports, query layers.</p>
            </div>
          </div>
        </section>
      </main>

      <aside className="sidebar right">
        <div className="sidebar-card">
          <p className="eyebrow">Auto Checks</p>
          <ul className="list">
            <li>Schema compliance ✅</li>
            <li>Bridge count ≥ 7 ✅</li>
            <li>Assumptions complete ✅</li>
          </ul>
        </div>
        <div className="sidebar-card">
          <p className="eyebrow">AI Layers</p>
          <div className="stack">
            <span className="chip">L1 Parse</span>
            <span className="chip">L2 Organize</span>
            <span className="chip">L3 Validate</span>
            <span className="chip">L4 Simulate</span>
          </div>
        </div>
        <div className="sidebar-card">
          <p className="eyebrow">Actions</p>
          <button type="button" className="ghost full">
            Extract Math Layer
          </button>
          <button type="button" className="ghost full">
            Run Consistency Check
          </button>
          <button type="button" className="ghost full">
            Generate New Template
          </button>
        </div>
      </aside>
    </div>
  );
}
