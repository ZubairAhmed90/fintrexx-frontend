import SiteShell from "../components/SiteShell";
import styles from "../page.module.css";

export const metadata = {
  title: "Solutions | Fintrexx",
  description:
    "Explore Fintrexx modules: MultiPOS, POS & payments, ERP, CRM, analytics, and extensibility built for POS-first businesses.",
  openGraph: {
    title: "Solutions | Fintrexx",
    description:
      "MultiPOS, payments, ERP, CRM, analytics, and extensibility in one green, modern platform.",
  },
};

const suites = [
  {
    title: "MultiPOS Orchestrator",
    copy: "One catalog and tax spine across kiosks, mobile, web, and store terminals with channel-aware pricing.",
    bullets: ["Real-time inventory sync", "Offline-first tills", "Centralized promotions"],
  },
  {
    title: "POS & Payments",
    copy: "Card-present and online rails with instant settlements, fraud controls, and payout visibility.",
    bullets: ["Tap-to-pay & EMV ready", "Split tender + tipping", "Chargeback workflows"],
  },
  {
    title: "ERP & Supply",
    copy: "Lean ERP that keeps finance, supply, and ops aligned without heavy customization.",
    bullets: ["Smart reorder points", "Procure-to-pay links", "SKU lifecycle tracking"],
  },
  {
    title: "CRM & Loyalty",
    copy: "Trigger journeys from POS events, reward the right moments, and sync to finance.",
    bullets: ["Unified customer timeline", "Personalized offers", "Consent-first data"],
  },
  {
    title: "Analytics & Compliance",
    copy: "Operational analytics plus policy engines for audit-ready controls.",
    bullets: ["Margin & shrinkage watch", "Role-based access", "Automated controls log"],
  },
  {
    title: "Developer Extensibility",
    copy: "Modern APIs, webhooks, and UI extensions to tailor flows without heavy lifts.",
    bullets: ["Evented architecture", "Sandbox environments", "Observability built-in"],
  },
];

const accelerators = [
  {
    title: "Omni checkout",
    copy: "Unified cart, payment routing, and receipts across channels with fallbacks.",
  },
  {
    title: "Reconciliation kit",
    copy: "Auto-match payouts to orders and fees, flag variances, and push to finance.",
  },
  {
    title: "Loyalty journeys",
    copy: "Cohorts, offers, and points triggered by POS events with real-time issuance.",
  },
  {
    title: "Ops command center",
    copy: "Live status for tills, incidents, and compliance controls in one pane.",
  },
];

export default function SolutionsPage() {
  return (
    <SiteShell>
      <section className={`${styles.section} ${styles.sectionIntro}`}>
        <div className={styles.pageHero}>
          <p className={styles.kicker}>Solutions</p>
          <h1>Module-wise control with a green, modern aesthetic.</h1>
          <p className={styles.sectionLead}>
            Fintrexx is a POS-led fintech suite that rivals Odoo: MultiPOS, POS & payments, ERP,
            CRM, analytics, and extensibility—ready to launch faster with elegant defaults.
          </p>
          <div className={styles.pillList}>
            <span className={styles.badge}>MultiPOS</span>
            <span className={styles.badge}>Payments</span>
            <span className={styles.badge}>ERP</span>
            <span className={styles.badge}>CRM</span>
            <span className={styles.badge}>Analytics</span>
            <span className={styles.badge}>APIs</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Suites</p>
          <h2>Pick the modules you need—turn the rest on when you grow.</h2>
        </div>
        <div className={styles.cardsGrid}>
          {suites.map((suite) => (
            <div key={suite.title} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.cardDot} />
                <h3>{suite.title}</h3>
              </div>
              <p>{suite.copy}</p>
              <ul>
                {suite.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Accelerators</p>
          <h2>Prebuilt flows so you can ship faster.</h2>
          <p className={styles.sectionLead}>
            Launch omni checkout, reconciliation, loyalty, and ops monitoring without writing heavy
            workflows from scratch.
          </p>
        </div>
        <div className={styles.featureGrid}>
          {accelerators.map((item) => (
            <div key={item.title} className={styles.featureCard}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.ctaCard}>
          <div>
            <p className={styles.kicker}>Next step</p>
            <h2>See the modules in action.</h2>
            <p className={styles.sectionLead}>
              Tell us your stack and rollout timeline. We&apos;ll tailor a demo across MultiPOS,
              payments, ERP, and CRM in under 45 minutes.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <a className={styles.primaryBtn} href="mailto:hello@fintrexx.com">
              Book a demo
            </a>
            <a className={styles.secondaryBtn} href="/platform">
              View platform
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

