import SiteShell from "../components/SiteShell";
import styles from "../page.module.css";

export const metadata = {
  title: "Why Fintrexx | Fintrexx",
  description:
    "See how Fintrexx outpaces legacy ERPs and Odoo with POS-first design, fintech-grade controls, and modular rollout.",
  openGraph: {
    title: "Why Fintrexx | Fintrexx",
    description:
      "POS-first, fintech-grade controls, modular rollout. An elegant Odoo alternative for fast teams.",
  },
};

const differentiators = [
  {
    title: "Built for POS-first",
    copy: "MultiPOS complexity handled out of the box—no rewiring of commerce flows.",
  },
  {
    title: "Fintech-grade controls",
    copy: "Approval chains, audit trails, and payouts guardrails to satisfy finance and auditors.",
  },
  {
    title: "Composable by design",
    copy: "Turn modules on as you grow: POS, ERP, CRM, payments, loyalty, or APIs only.",
  },
  {
    title: "Enterprise polish, startup speed",
    copy: "Modern UI/UX with the discipline of an ERP—an elegant Odoo competitor.",
  },
  {
    title: "Green, sophisticated UI",
    copy: "White + green contrast that feels premium for operators and customers.",
  },
  {
    title: "Real-time instrumentation",
    copy: "Operations pulse across tills, inventory, payments, and loyalty in one pane.",
  },
];

export default function WhyUsPage() {
  return (
    <SiteShell>
      <section className={`${styles.section} ${styles.sectionIntro}`}>
        <div className={styles.pageHero}>
          <p className={styles.kicker}>Why Fintrexx</p>
          <h1>Elegant, POS-first alternative to sprawling ERPs.</h1>
          <p className={styles.sectionLead}>
            White backgrounds with green contrast, fintech-grade rigor, and modular rollout—built to
            compete with Odoo while feeling lighter for teams.
          </p>
          <div className={styles.metaRow}>
            <span className={styles.metaPill}>POS-led</span>
            <span className={styles.metaPill}>Fintech controls</span>
            <span className={styles.metaPill}>Composable</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Differentiators</p>
          <h2>What sets us apart.</h2>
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

      <section className={styles.section}>
        <div className={styles.ctaStrip}>
          <p className={styles.kicker}>See the difference</p>
          <h3>Get a side-by-side against your current stack.</h3>
          <p className={styles.sectionLead}>
            Share your POS, ERP, and CRM setup and we&apos;ll map the fastest migration path with
            sandboxes you can test today.
          </p>
          <div className={styles.ctaActions}>
            <a className={styles.primaryBtn} href="mailto:hello@fintrexx.com">
              Compare with my stack
            </a>
            <a className={styles.secondaryBtn} href="/solutions">
              Explore solutions
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

