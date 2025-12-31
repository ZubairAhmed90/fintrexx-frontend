import SiteShell from "./components/SiteShell";
import styles from "./page.module.css";

const suites = [
  {
    title: "MultiPOS Orchestrator",
    description:
      "One catalog, one tax spine, one inventory view across kiosks, mobile, web, and store terminals.",
    bullets: ["Real-time inventory sync", "Offline-first tills", "Channel-aware pricing"],
  },
  {
    title: "POS & Payments",
    description:
      "Card-present and online rails with instant settlement visibility, fraud controls, and payouts.",
    bullets: ["Tap-to-pay & EMV ready", "Split tender + tipping", "Chargeback workflows"],
  },
  {
    title: "ERP & Supply",
    description: "Lean ERP that keeps finance, supply, and ops aligned without heavy customization.",
    bullets: ["Smart reorder points", "Procure-to-pay links", "SKU lifecycle tracking"],
  },
  {
    title: "CRM & Loyalty",
    description: "Trigger journeys from POS events, reward the right moments, and sync to finance.",
    bullets: ["Unified customer timeline", "Personalized offers", "Consent-first data"],
  },
  {
    title: "Analytics & Compliance",
    description: "Operational analytics plus policy engines for audit-ready controls.",
    bullets: ["Margin & shrinkage watch", "Role-based access", "Automated controls log"],
  },
  {
    title: "Developer Extensibility",
    description: "Modern APIs, webhooks, and UI extensions to tailor flows without heavy lifts.",
    bullets: ["Evented architecture", "Sandbox environments", "Observability built-in"],
  },
];

const pillars = [
  {
    label: "Unified spine",
    title: "Single source of truth",
    copy: "Customers, orders, inventory, and payments share one model so decisions land instantly.",
  },
  {
    label: "Operational rigor",
    title: "Controls finance trusts",
    copy: "Approvals, settlements, and permissions keep risk tight while teams move fast.",
  },
  {
    label: "Velocity",
    title: "Launch and iterate",
    copy: "Composable modules, prebuilt journeys, and live sandboxes shorten go-live cycles.",
  },
];

const differentiators = [
  {
    title: "Built for POS-first",
    copy: "Native MultiPOS and in-store complexity handled out of the box—no rewiring of commerce flows.",
  },
  {
    title: "Fintech-grade controls",
    copy: "Approval chains, audit trails, and payouts guardrails so CFOs sleep well and auditors smile.",
  },
  {
    title: "Composable by design",
    copy: "Turn modules on as you grow: POS, ERP, CRM, payments, loyalty, or APIs only.",
  },
  {
    title: "Enterprise polish, startup speed",
    copy: "Modern UI/UX with the discipline of an ERP—an elegant Odoo alternative for fast teams.",
  },
];

const process = [
  {
    title: "Connect",
    copy: "Plug in catalog, locations, roles, payment providers, and existing data sources.",
  },
  {
    title: "Orchestrate",
    copy: "Model your flows for checkout, refunds, settlements, and multi-warehouse inventory.",
  },
  {
    title: "Automate",
    copy: "Policies close the loop on reconciliations, loyalty issuance, approvals, and alerts.",
  },
  {
    title: "Optimize",
    copy: "Dashboards track conversion, shrinkage, SLA drift, and uptime with real-time signals.",
  },
];

export default function Home() {
  return (
    <SiteShell>
      <section className={styles.hero} id="hero">
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>Fintech OS for POS-led businesses</div>
            <h1>The elegant fintech OS for POS-led brands.</h1>
            <p>
              Fintrexx unifies MultiPOS, payments, ERP, and CRM into one elegant platform. Launch new
              channels faster, keep risk tight, and give every team clarity on each transaction.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryBtn} href="#cta">
                Book a walkthrough
              </a>
              <a className={styles.secondaryBtn} href="#services">
                Explore solutions
              </a>
            </div>
            <div className={styles.badgeRow}>
              <span className={styles.badge}>MultiPOS</span>
              <span className={styles.badge}>POS + Payments</span>
              <span className={styles.badge}>ERP spine</span>
              <span className={styles.badge}>CRM + Loyalty</span>
            </div>
            <div className={styles.heroStats}>
              <div>
                <span className={styles.statNumber}>High uptime</span>
                <p>Across POS channels with active monitoring.</p>
              </div>
              <div>
                <span className={styles.statNumber}>Faster rollouts</span>
                <p>Launch locations with prebuilt playbooks.</p>
              </div>
              <div>
                <span className={styles.statNumber}>Shrinkage control</span>
                <p>Live controls and alerts reduce losses.</p>
              </div>
            </div>
          </div>
          <div className={styles.heroPanel}>
            <div className={styles.panelHeader}>
              <span>Operations Pulse</span>
              <div className={styles.statusPill}>Live</div>
            </div>
            <div className={styles.pulseGrid}>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Today&apos;s GMV</span>
              <span className={styles.metricValue}>Visible in console</span>
              <p>Live values stream inside your dashboard.</p>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Payment success</span>
              <span className={styles.metricValue}>Monitored</span>
              <p>Incidents auto-resolve with configured playbooks.</p>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Inventory health</span>
              <span className={styles.metricValue}>Live by SKU</span>
              <p>Reorder points and aging tracked per location.</p>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Loyalty issuance</span>
              <span className={styles.metricValue}>Event-driven</span>
              <p>Issuance triggered directly from POS events.</p>
              </div>
            </div>
          </div>
        </section>

      <section className={styles.section} id="services">
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>What&apos;s inside</p>
            <h2>POS-first fintech suite designed to replace patchwork stacks.</h2>
            <p className={styles.sectionLead}>
              Everything you need to sell anywhere, reconcile instantly, and keep teams aligned —
              without the heavy customizations legacy ERPs demand.
            </p>
          </div>
          <div className={styles.cardsGrid}>
            {suites.map((service) => (
              <div key={service.title} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.cardDot} />
                  <h3>{service.title}</h3>
                </div>
                <p>{service.description}</p>
                <ul>
                  {service.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
      </section>

      <section className={styles.section} id="platform">
          <div className={styles.sectionColumns}>
            <div className={styles.subtlePanel}>
              <p className={styles.kicker}>Platform spine</p>
              <h2>One model across POS, ERP, and CRM.</h2>
              <p className={styles.sectionLead}>
                We combine the polish of a consumer-grade interface with the discipline of enterprise
                controls. Every module speaks the same language: customers, orders, inventory, and
                payments.
              </p>
              <div className={styles.pillars}>
                {pillars.map((pillar) => (
                  <div key={pillar.title} className={styles.pillarCard}>
                    <span>{pillar.label}</span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.copy}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <span>Guardrails & governance</span>
                <div className={styles.statusPill}>Secure</div>
              </div>
              <div className={styles.list}>
                <div>
                  <strong>Access & roles</strong>
                  <p>Granular RBAC down to action-level controls for every module.</p>
                </div>
                <div>
                  <strong>Audit & trails</strong>
                  <p>Immutable logs across POS, ERP, and CRM actions with exports on demand.</p>
                </div>
                <div>
                  <strong>Extensible by design</strong>
                  <p>APIs, webhooks, and UI extensions keep partners and teams in sync.</p>
                </div>
                <div>
                  <strong>Global-ready</strong>
                  <p>Multi-currency, tax rules, and location-aware compliance baked in.</p>
                </div>
              </div>
              <div className={styles.tagList}>
                <span className={styles.tag}>Sandboxes</span>
                <span className={styles.tag}>Audit exports</span>
                <span className={styles.tag}>Data residency</span>
                <span className={styles.tag}>Payments orchestration</span>
              </div>
            </div>
          </div>
      </section>

      <section className={styles.section} id="differentiators">
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Fintrexx vs legacy</p>
            <h2>An elegant alternative to Odoo and sprawling ERPs.</h2>
            <p className={styles.sectionLead}>
              Move faster with green, modern design and fintech-grade rigor that keeps every till,
              warehouse, and customer touchpoint in sync.
            </p>
          </div>
          <div className={styles.comparisonGrid}>
            {differentiators.map((item) => (
              <div key={item.title} className={styles.comparisonCard}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
      </section>

      <section className={styles.section} id="process">
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>How it works</p>
            <h2>A clear path from idea to live tills.</h2>
            <p className={styles.sectionLead}>
              We guide teams through setup, testing, and go-live with reliable support and
              instrumentation built-in.
            </p>
          </div>
          <div className={styles.processGrid}>
            {process.map((step, index) => (
              <div key={step.title} className={styles.processCard}>
                <div className={styles.processIndex}>0{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            ))}
          </div>
      </section>

      <section className={styles.section} id="cta">
          <div className={styles.ctaCard}>
            <div>
              <p className={styles.kicker}>Let&apos;s talk</p>
              <h2>See how Fintrexx can replace your patchwork stack.</h2>
              <p className={styles.sectionLead}>
                Share your current setup and rollout goals. We&apos;ll map a tailored path across
                MultiPOS, payments, ERP, and CRM in under 45 minutes.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a className={styles.primaryBtn} href="mailto:hello@fintrexx.com">
                hello@fintrexx.com
              </a>
              <a className={styles.secondaryBtn} href="#hero">
                Back to top
              </a>
            </div>
          </div>
      </section>
    </SiteShell>
  );
}
