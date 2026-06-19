/* Website UI kit — page screens. Composes BoardAcumen primitives + chrome.
   Exports Landing / Assessment / Request to window for index.html. */

const { Button, Badge, Card, Stat, Avatar, Kicker } = window.BoardAcumenDesignSystem_8e8e82;

const WRAP = { maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 40px" };

/* Six governance competencies — the product's signal dimensions */
const COMPETENCIES = [
  { n: "01", h: "Digital fluency", d: "Reading technology risk and opportunity with the same ease as financial statements." },
  { n: "02", h: "Data governance", d: "Knowing what is collected, how it is stewarded, and where accountability sits." },
  { n: "03", h: "AI oversight", d: "Distinguishing capability from claim, and supervision from automation." },
  { n: "04", h: "Cyber posture", d: "Treating resilience as a standing agenda item, not an incident response." },
  { n: "05", h: "Transformation", d: "Sponsoring change with judgment about pace, sequence, and second-order effect." },
  { n: "06", h: "Talent & culture", d: "Assessing whether the organisation can absorb the strategy it has set." },
];

const TIERS = [
  { label: "Emerging", v: 34, tone: "warning" },
  { label: "Developing", v: 58, tone: "navy" },
  { label: "Established", v: 76, tone: "accent" },
  { label: "Distinguished", v: 91, tone: "success" },
];

/* ---------- Sample readiness gauge, built from primitives ---------- */
function SignalGauge({ onDark = false }) {
  const rows = [
    { k: "Digital fluency", v: 82 },
    { k: "Data governance", v: 71 },
    { k: "AI oversight", v: 58 },
    { k: "Cyber posture", v: 77 },
  ];
  const labelColor = onDark ? "var(--text-on-dark)" : "var(--text-body)";
  const trackBg = onDark ? "rgba(255,255,255,0.12)" : "var(--surface-sunken)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {rows.map((r) => (
        <div key={r.k}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
            <span style={{ fontSize: 14, color: labelColor, fontWeight: 500 }}>{r.k}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: onDark ? "var(--ba-cyan-bright)" : "var(--color-primary)" }}>{r.v}</span>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: trackBg, overflow: "hidden" }}>
            <div style={{ width: r.v + "%", height: "100%", borderRadius: 999, background: "var(--gradient-ribbon)" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ============================ LANDING ============================ */
function Landing({ onNav }) {
  return (
    <div>
      {/* Hero */}
      <section style={{ ...WRAP, paddingTop: 88, paddingBottom: 96, display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 64, alignItems: "center" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--surface-sunken)", border: "1px solid var(--border-default)", borderRadius: 999, padding: "6px 14px", marginBottom: 20 }}>
            <span style={{ fontSize: 12, color: "var(--ba-cyan)", fontFamily: "var(--font-mono)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Invitation-only platform</span>
          </div>
          <h1 style={{ fontSize: 56, lineHeight: 1.06, letterSpacing: "-0.02em", margin: "0 0 0", maxWidth: 560 }}>
            The benchmark for digital and AI acumen on the board.
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-muted)", maxWidth: 500, margin: "20px 0 0" }}>
            BoardAcumen measures how prepared your directors are to govern in a world shaped by AI, data, and digital risk — across six domains, with evidence your board can defend.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 24 }}>
            {["Scenario-based board dilemmas", "Explainable scoring anchored in rubrics", "Board + individual analytics", "Continuous learning rhythm"].map(t => (
              <span key={t} style={{ background: "var(--surface-sunken)", border: "1px solid var(--border-default)", borderRadius: 999, padding: "5px 14px", fontSize: 13, color: "var(--text-body)" }}>{t}</span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
            <Button variant="primary" onClick={() => onNav("request")}>Request a board assessment →</Button>
            <Button variant="secondary" onClick={() => onNav("assessment")}>See a sample report</Button>
          </div>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 14 }}>Read the research →</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 32px", marginTop: 32 }}>
            {[{n:"6",l:"Core Competencies"},{n:"30%",l:"Performance Advantage*"},{n:"3",l:"Research Pillars"},{n:"100%",l:"Scenario-Based"}].map(s => (
              <div key={s.l}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 600, color: "var(--color-primary)", lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{s.l}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 11, color: "var(--text-faint)", fontFamily: "var(--font-mono)", marginTop: 8 }}>*MIT CISR research: digitally-savvy boards outperform peers</p>
        </div>
        <div style={{ borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-lg)", border: "1px solid var(--border-subtle)" }}>
          <img src="../../assets/mockups/chatgpt_insights_mac.png" alt="BoardAcumen platform — My Insights dashboard" style={{ width: "100%", display: "block" }} />
        </div>
      </section>

      {/* Logo / trust strip */}
      <section style={{ borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)", background: "var(--surface-card)" }}>
        <div style={{ ...WRAP, padding: "26px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-faint)" }}>Applied across</span>
          {["Audit committees", "Nominating boards", "Advisory firms", "Family offices", "Public bodies"].map((x) => (
            <span key={x} style={{ fontFamily: "var(--font-display)", fontSize: 21, color: "var(--text-muted)" }}>{x}</span>
          ))}
        </div>
      </section>

      {/* Competencies */}
      <section style={{ ...WRAP, paddingTop: 88, paddingBottom: 40 }}>
        <div style={{ maxWidth: 640 }}>
          <Kicker>The six competencies</Kicker>
          <h2 style={{ fontSize: 44, lineHeight: 1.1, margin: "16px 0 0" }}>A structured read on governance maturity.</h2>
          <p style={{ fontSize: 18, color: "var(--text-muted)", marginTop: 16 }}>
            Each dimension is scored against a published rubric, then interpreted by an advisor.
            The output is a signal to open a conversation — never an automated judgment of a person.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginTop: 48 }}>
          {COMPETENCIES.map((c) => (
            <Card key={c.n} variant="flat" interactive padding="lg">
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-accent)", letterSpacing: "0.1em" }}>{c.n}</span>
              <h3 style={{ fontSize: 24, margin: "12px 0 8px" }}>{c.h}</h3>
              <p style={{ fontSize: 15, color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>{c.d}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Maturity tiers band */}
      <section style={{ ...WRAP, paddingTop: 72, paddingBottom: 96 }}>
        <Card variant="sunken" padding="lg" style={{ padding: 48 }}>
          <div style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 48, alignItems: "center" }}>
            <div>
              <Kicker>Maturity ladder</Kicker>
              <h2 style={{ fontSize: 36, margin: "14px 0 0" }}>Four tiers, plainly defined.</h2>
              <p style={{ fontSize: 16, color: "var(--text-muted)", marginTop: 14 }}>
                Boards rarely move in leaps. The ladder names where a board stands today and what
                distinguished practice looks like — so development has a direction.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {TIERS.map((t) => (
                <div key={t.label} style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <span style={{ width: 132, fontFamily: "var(--font-display)", fontSize: 22, color: "var(--text-strong)" }}>{t.label}</span>
                  <div style={{ flex: 1, height: 10, borderRadius: 999, background: "var(--surface-card)", border: "1px solid var(--border-default)", overflow: "hidden" }}>
                    <div style={{ width: t.v + "%", height: "100%", background: "var(--gradient-ribbon)" }} />
                  </div>
                  <Badge tone={t.tone} variant="soft">{t.v}</Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>

      {/* Closing CTA */}
      <section style={{ background: "var(--gradient-deep)" }}>
        <div style={{ ...WRAP, padding: "80px 40px", textAlign: "center" }}>
          <h2 style={{ fontSize: 48, color: "#fff", margin: 0, lineHeight: 1.1 }}>Bring discernment to the board table.</h2>
          <p style={{ fontSize: 18, color: "var(--text-on-dark-muted)", maxWidth: 560, margin: "18px auto 0" }}>
            A measured, evidence-based read on governance readiness — ready in two weeks.
          </p>
          <div style={{ marginTop: 34, display: "flex", gap: 14, justifyContent: "center" }}>
            <Button variant="inverse" onClick={() => onNav("request")}>Schedule a review</Button>
            <Button variant="ghost" onClick={() => onNav("assessment")} style={{ color: "#fff" }}>How the signal works</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================ ASSESSMENT ============================ */
function Assessment({ onNav }) {
  const steps = [
    { n: "01", h: "Calibrate", d: "Agree the rubric and scope with the chair. No surprises, no hidden weighting." },
    { n: "02", h: "Gather", d: "Structured self-assessment, board materials, and observed deliberation." },
    { n: "03", h: "Interpret", d: "An advisor reads the evidence against the rubric — judgment, not a formula." },
    { n: "04", h: "Present", d: "A composed signal and a development conversation the board will respect." },
  ];
  return (
    <div>
      <section style={{ ...WRAP, paddingTop: 80, paddingBottom: 24 }}>
        <div style={{ maxWidth: 720 }}>
          <Kicker rule>The Signal</Kicker>
          <h1 style={{ fontSize: 56, lineHeight: 1.05, margin: "20px 0 0", letterSpacing: "-0.02em" }}>
            Evidence in. Judgment applied. A signal out.
          </h1>
          <p style={{ fontSize: 20, color: "var(--text-muted)", marginTop: 20, lineHeight: 1.6 }}>
            The assessment is a published rubric interpreted by a human advisor. It is directional
            and version-pinned — built to open a conversation, never to rank an individual.
          </p>
        </div>
      </section>

      <section style={{ ...WRAP, paddingBottom: 72 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "var(--border-default)", border: "1px solid var(--border-default)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
          {steps.map((s) => (
            <div key={s.n} style={{ background: "var(--surface-card)", padding: 28 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-accent)", letterSpacing: "0.1em" }}>{s.n}</span>
              <h3 style={{ fontSize: 22, margin: "12px 0 8px" }}>{s.h}</h3>
              <p style={{ fontSize: 14.5, color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sample report */}
      <section style={{ ...WRAP, paddingBottom: 96 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "stretch" }}>
          <Card variant="raised" accentBar padding="lg" style={{ padding: 40 }}>
            <Kicker>Sample composite</Kicker>
            <h3 style={{ fontSize: 28, margin: "12px 0 24px" }}>Acme Holdings — Audit Committee</h3>
            <SignalGauge />
            <div style={{ display: "flex", gap: 10, marginTop: 26, flexWrap: "wrap" }}>
              <Badge tone="navy">Composite 58</Badge>
              <Badge tone="accent" variant="outline">Developing</Badge>
              <Badge tone="neutral" variant="outline">Rubric v2.1</Badge>
            </div>
          </Card>
          <Card variant="inverse" padding="lg" style={{ padding: 40, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Kicker tone="onDark">What it is not</Kicker>
            <ul style={{ listStyle: "none", padding: 0, margin: "20px 0 0", display: "flex", flexDirection: "column", gap: 16 }}>
              {["Not a pass/fail grade on a director", "Not an automated verdict", "Not a benchmark league table", "Not a substitute for the board's own judgment"].map((x) => (
                <li key={x} style={{ display: "flex", gap: 12, alignItems: "flex-start", color: "var(--text-on-dark)", fontSize: 16 }}>
                  <span style={{ color: "var(--ba-cyan-bright)", fontFamily: "var(--font-mono)" }}>—</span>{x}
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <div style={{ textAlign: "center", marginTop: 56 }}>
          <Button variant="primary" onClick={() => onNav("request")}>Request the full methodology</Button>
        </div>
      </section>
    </div>
  );
}

/* ============================ REQUEST ============================ */
function Request({ onNav, Input, Select, Checkbox }) {
  return (
    <div>
      <section style={{ ...WRAP, paddingTop: 80, paddingBottom: 96, display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 72, alignItems: "start" }}>
        <div>
          <Kicker rule>Advisory desk</Kicker>
          <h1 style={{ fontSize: 48, lineHeight: 1.08, margin: "20px 0 0", letterSpacing: "-0.02em" }}>Schedule a review.</h1>
          <p style={{ fontSize: 18, color: "var(--text-muted)", marginTop: 18, lineHeight: 1.6 }}>
            Tell us about the board. An advisor responds within two working days to agree scope and
            the rubric before any assessment begins.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 40 }}>
            <Avatar name="Andiara Petterle" tone="navy" />
            <div>
              <div style={{ fontWeight: 600, color: "var(--text-strong)" }}>Andiara Petterle</div>
              <div style={{ fontSize: 14, color: "var(--text-muted)" }}>Lead advisor, Board Intelligence</div>
            </div>
          </div>
          <Card variant="sunken" padding="md" style={{ marginTop: 32, padding: 22 }}>
            <p style={{ margin: 0, fontStyle: "italic", fontFamily: "var(--font-display)", fontSize: 20, color: "var(--text-body)", lineHeight: 1.5 }}>
              “Write like a trusted advisor, not a promoter. Let insight land with space around it.”
            </p>
          </Card>
        </div>

        <Card variant="raised" padding="lg" style={{ padding: 40 }}>
          <FormBody Input={Input} Select={Select} Checkbox={Checkbox} />
        </Card>
      </section>
    </div>
  );
}

function FormBody({ Input, Select, Checkbox }) {
  const [sent, setSent] = React.useState(false);
  const [consent, setConsent] = React.useState(true);
  if (sent) {
    return (
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <div style={{ width: 56, height: 56, borderRadius: 999, background: "var(--surface-sunken)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
          <span style={{ color: "var(--ba-success)", fontSize: 28 }}>✓</span>
        </div>
        <h3 style={{ fontSize: 28, margin: "0 0 8px" }}>Request received.</h3>
        <p style={{ color: "var(--text-muted)", margin: 0 }}>An advisor will respond within two working days.</p>
        <div style={{ marginTop: 24 }}>
          <Button variant="secondary" onClick={() => setSent(false)}>Submit another</Button>
        </div>
      </div>
    );
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Input label="Full name" placeholder="Jane Director" required />
        <Input label="Work email" type="email" placeholder="jane@board.org" required />
      </div>
      <Input label="Organisation" placeholder="Acme Holdings plc" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Select label="Board type" options={["Audit committee", "Nominating board", "Full board", "Advisory board"]} />
        <Select label="Timeframe" options={["This quarter", "Next quarter", "Exploratory"]} />
      </div>
      <Input label="What prompts the review?" placeholder="A short note on context" />
      <Checkbox checked={consent} onChange={setConsent} label="I have authority to schedule a board review" />
      <Button variant="primary" fullWidth type="submit" style={{ marginTop: 6 }}>Send to the advisory desk</Button>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-faint)", textAlign: "center", margin: 0, letterSpacing: "0.04em" }}>
        De-identified · Consent-based · No automated verdicts
      </p>
    </form>
  );
}

Object.assign(window, { Landing, Assessment, Request });
