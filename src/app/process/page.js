import SiteShell from "../components/SiteShell";
import styles from "../page.module.css";

export const metadata = {
  title: "How it works | Fintrexx",
  description:
    "See the Fintrexx rollout path: connect, orchestrate, automate, and optimize across MultiPOS, ERP, CRM, and payments.",
  openGraph: {
    title: "How it works | Fintrexx",
    description:
      "Connect data, orchestrate flows, automate policies, and optimize with real-time signals.",
  },
};

const steps = [
  {
    title: "Connect",
    copy: "Plug in catalog, locations, roles, payment providers, and data sources.",
  },
  {
    title: "Orchestrate",
    copy: "Model checkout, refunds, settlements, and multi-warehouse inventory.",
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

const enablement = [
  { title: "Implementation pods", copy: "Specialists for POS, payments, and ERP to speed rollout." },
  { title: "Migration kits", copy: "Templates to map SKUs, tax, and roles from legacy systems." },
  { title: "Sandboxes", copy: "Safe environments to test guardrails, flows, and loyalty journeys." },
  { title: "Support SLAs", copy: "Clear timelines, incident response, and go-live readiness." },
];

export default function ProcessPage() {
  return (
    <SiteShell>
      <section className={`${styles.section} ${styles.sectionIntro}`}>
        <div className={styles.pageHero}>
          <p className={styles.kicker}>How it works</p>
          <h1>A clear path from idea to live tills.</h1>
          <p className={styles.sectionLead}>
            We guide teams through setup, testing, and go-live with reliable support and
            instrumentation built-in.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Steps</p>
          <h2>From zero to live.</h2>
        </div>
        <div className={styles.processGrid}>
          {steps.map((step, index) => (
            <div key={step.title} className={styles.processCard}>
              <div className={styles.processIndex}>0{index + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Enablement</p>
          <h2>We launch with you.</h2>
        </div>
        <div className={styles.featureGrid}>
          {enablement.map((item) => (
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
            <p className={styles.kicker}>Talk to us</p>
            <h2>Plan your rollout.</h2>
            <p className={styles.sectionLead}>
              Share your stack and timeline. We&apos;ll outline the migration, testing, and go-live
              steps for your locations.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

