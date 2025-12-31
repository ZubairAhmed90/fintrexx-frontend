import SiteShell from "../components/SiteShell";
import styles from "../page.module.css";

export const metadata = {
  title: "Platform | Fintrexx",
  description:
    "Fintrexx platform spine: unified model across POS, ERP, and CRM with guardrails, sandboxes, and extensibility.",
  openGraph: {
    title: "Platform | Fintrexx",
    description:
      "Unified spine for POS, ERP, CRM. Guardrails, sandboxes, payments orchestration, and APIs.",
  },
};

const guardrails = [
  {
    title: "Access & roles",
    copy: "Granular RBAC down to action-level controls for every module.",
  },
  {
    title: "Audit & trails",
    copy: "Immutable logs across POS, ERP, and CRM actions with exports on demand.",
  },
  {
    title: "Extensible by design",
    copy: "APIs, webhooks, and UI extensions keep partners and teams in sync.",
  },
  {
    title: "Global-ready",
    copy: "Multi-currency, tax rules, and location-aware compliance baked in.",
  },
];

const spine = [
  { title: "Data model", copy: "Customers, orders, inventory, payments share one schema." },
  { title: "Payments", copy: "Route, retry, and reconcile payouts with live visibility." },
  { title: "Inventory", copy: "Multi-location, reorder points, and SKU lifecycle management." },
  { title: "Customer", copy: "Unified timeline syncing POS events to CRM and loyalty." },
  { title: "Observability", copy: "Health, incidents, and alerting surfaced in real time." },
  { title: "Compliance", copy: "Controls log, exports, and data residency options." },
];

export default function PlatformPage() {
  return (
    <SiteShell>
      <section className={`${styles.section} ${styles.sectionIntro}`}>
        <div className={styles.pageHero}>
          <p className={styles.kicker}>Platform</p>
          <h1>One spine across POS, ERP, and CRM.</h1>
          <p className={styles.sectionLead}>
            Fintrexx combines a unified data model, payments orchestration, and enterprise guardrails
            so you ship fast without losing control.
          </p>
          <div className={styles.metaRow}>
            <span className={styles.metaPill}>Sandboxes included</span>
            <span className={styles.metaPill}>Audit exports</span>
            <span className={styles.metaPill}>Data residency</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Spine</p>
          <h2>The shared language for every module.</h2>
          <p className={styles.sectionLead}>
            Customers, orders, inventory, and payments stay consistent across channels, so ops and
            finance see the same truth.
          </p>
        </div>
        <div className={styles.featureGrid}>
          {spine.map((item) => (
            <div key={item.title} className={styles.featureCard}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionColumns}>
          <div className={styles.subtlePanel}>
            <p className={styles.kicker}>Guardrails</p>
            <h2>Governed by default.</h2>
            <p className={styles.sectionLead}>
              Approvals, permissions, and trails are wired in, so compliance rides along with your
              launch velocity.
            </p>
            <div className={styles.featureGrid}>
              {guardrails.map((item) => (
                <div key={item.title} className={styles.featureCard}>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span>Platform guardrails</span>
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

      <section className={styles.section}>
        <div className={styles.ctaCard}>
          <div>
            <p className={styles.kicker}>Ready to explore?</p>
            <h2>Get a platform tour tailored to your stack.</h2>
            <p className={styles.sectionLead}>
              We&apos;ll map your catalog, roles, payments, and compliance needs into a live sandbox.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <a className={styles.primaryBtn} href="mailto:hello@fintrexx.com">
              Schedule a tour
            </a>
            <a className={styles.secondaryBtn} href="/solutions">
              See solutions
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

