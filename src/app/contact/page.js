import SiteShell from "../components/SiteShell";
import styles from "../page.module.css";

export const metadata = {
  title: "Contact | Fintrexx",
  description:
    "Contact Fintrexx for demos, pricing, and rollout guidance across MultiPOS, payments, ERP, and CRM.",
  openGraph: {
    title: "Contact | Fintrexx",
    description:
      "Book a demo or talk with Fintrexx about MultiPOS, POS & payments, ERP, and CRM rollouts.",
  },
};

const contacts = [
  {
    title: "Sales & demos",
    copy: "Tailored walkthroughs and pricing for your stack.",
    link: "mailto:hello@fintrexx.com",
    label: "hello@fintrexx.com",
  },
  {
    title: "Partners",
    copy: "System integrators and payment providers—let’s co-build.",
    link: "mailto:partners@fintrexx.com",
    label: "partners@fintrexx.com",
  },
  {
    title: "Support",
    copy: "Customers can reach our support pod and SLAs here.",
    link: "mailto:support@fintrexx.com",
    label: "support@fintrexx.com",
  },
];

export default function ContactPage() {
  return (
    <SiteShell>
      <section className={`${styles.section} ${styles.sectionIntro}`}>
        <div className={styles.pageHero}>
          <p className={styles.kicker}>Contact</p>
          <h1>Talk with Fintrexx.</h1>
          <p className={styles.sectionLead}>
            Share your current setup and rollout goals. We&apos;ll map a tailored path across
            MultiPOS, payments, ERP, and CRM in under 45 minutes.
          </p>
          <div className={styles.metaRow}>
            <span className={styles.metaPill}>Sandboxes</span>
            <span className={styles.metaPill}>Migration help</span>
            <span className={styles.metaPill}>Pricing guidance</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.contactGrid}>
          {contacts.map((item) => (
            <div key={item.title} className={styles.contactCard}>
              <p className={styles.kicker}>{item.title}</p>
              <h3>{item.title}</h3>
              <p className={styles.sectionLead}>{item.copy}</p>
              <a className={styles.primaryBtn} href={item.link}>
                {item.label}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <p className={styles.kicker}>Send a note</p>
          <h2>Tell us about your rollout.</h2>
          <p className={styles.sectionLead}>
            Share locations, channels, and current tools. We&apos;ll reply with a tailored path and
            sandbox access.
          </p>
        </div>
        <form
          className={styles.formCard}
          action="mailto:hello@fintrexx.com"
          method="post"
          encType="text/plain"
        >
          <div className={styles.formGrid}>
            <label>
              Full name
              <input name="name" type="text" placeholder="Ada Lovelace" required />
            </label>
            <label>
              Work email
              <input name="email" type="email" placeholder="you@company.com" required />
            </label>
            <label>
              Company
              <input name="company" type="text" placeholder="Fintrexx Retail Group" required />
            </label>
            <label>
              Use case
              <input name="useCase" type="text" placeholder="MultiPOS + payments + ERP spine" />
            </label>
          </div>
          <label className={styles.blockLabel}>
            Message
            <textarea
              name="message"
              rows={4}
              placeholder="Share channels, locations, and timeline."
              required
            />
          </label>
          <label className={styles.checkboxRow}>
            <input name="updates" type="checkbox" />
            <span>Keep me updated on product releases.</span>
          </label>
          <div className={styles.ctaActions}>
            <button type="submit" className={styles.primaryBtn}>
              Send message
            </button>
            <a className={styles.secondaryBtn} href="mailto:hello@fintrexx.com">
              Email instead
            </a>
          </div>
        </form>
      </section>

      <section className={styles.section}>
        <div className={styles.ctaStrip}>
          <h3>Prefer a quick email?</h3>
          <p className={styles.sectionLead}>
            Send context on locations, channels, and current tools—we&apos;ll reply with a
            recommended path and sandbox access.
          </p>
          <div className={styles.ctaActions}>
            <a className={styles.primaryBtn} href="mailto:hello@fintrexx.com">
              Email the team
            </a>
            <a className={styles.secondaryBtn} href="/solutions">
              View solutions
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

