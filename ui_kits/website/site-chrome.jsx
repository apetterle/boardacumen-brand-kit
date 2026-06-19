/* Website UI kit — shared chrome (Nav + Footer).
   Composes BoardAcumen design-system primitives. Exports to window. */

const { Button } = window.BoardAcumenDesignSystem_8e8e82;

function Nav({ onNav, current }) {
  const links = [
    { id: "methodology", label: "Methodology", view: "landing" },
    { id: "what-you-get", label: "What You Get", view: "assessment" },
    { id: "pricing", label: "Pricing", view: "request" },
    { id: "faq", label: "FAQ", view: "landing" },
  ];
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 500,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "var(--nav-height)", padding: "0 40px",
      background: "rgba(248,251,253,0.82)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border-subtle)",
    }}>
      <img
        src="../../assets/logo/mono-black.png" alt="BoardAcumen"
        style={{ height: 28, cursor: "pointer" }} onClick={() => onNav("landing")}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {links.map((l) => (
          <button key={l.id} onClick={() => onNav(l.view)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "var(--font-body)", fontSize: 15, fontWeight: 500,
            padding: "8px 16px", borderRadius: "var(--radius-md)",
            color: current === l.view ? "var(--color-primary)" : "var(--text-body)",
          }}>{l.label}</button>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={() => onNav("request")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 15, fontWeight: 500, color: "var(--text-body)" }}>Sign In</button>
        <button onClick={() => onNav("request")} style={{ background: "none", border: "1px solid var(--border-strong)", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500, color: "var(--text-body)", padding: "8px 16px", borderRadius: "var(--radius-md)" }}>Get Pricing</button>
        <Button variant="primary" size="sm" onClick={() => onNav("request")}>Book a Demo →</Button>
      </div>
    </nav>
  );
}

function Footer({ onNav }) {
  const cols = [
    { h: "Platform", items: ["Assessment", "Six competencies", "Maturity tiers", "Director reports"] },
    { h: "Research", items: ["Academic foundation", "Methodology", "Rubric v2.1", "MIT CISR"] },
    { h: "Contact", items: ["hello@boardacumen.com", "Advisory desk", "boardacumen.com"] },
  ];
  return (
    <footer style={{ background: "var(--ba-field)", color: "var(--text-on-dark)", padding: "64px 40px 40px" }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40 }}>
        <div>
          <img src="../../assets/logo/mono-white.png" alt="BoardAcumen" style={{ height: 30 }} />
          <p style={{ color: "var(--text-on-dark-muted)", maxWidth: 280, marginTop: 18, fontSize: 14, lineHeight: 1.6 }}>
            A directional, evidence-based signal to open development conversations — never an automated verdict on a person.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--ba-cyan-bright)", marginBottom: 16 }}>{c.h}</div>
            {c.items.map((i) => (
              <p key={i} style={{ margin: "0 0 10px", fontSize: 14, color: "var(--text-on-dark-muted)" }}>{i}</p>
            ))}
          </div>
        ))}
      </div>
      <div style={{ maxWidth: "var(--container-max)", margin: "40px auto 0", paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-on-dark-muted)", fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}>
        <span>© 2026 BoardAcumen · Board Intelligence with Discernment</span>
        <span>Directional · Human-interpreted · Version-pinned · Never a verdict</span>
      </div>
    </footer>
  );
}

Object.assign(window, { Nav, Footer });
