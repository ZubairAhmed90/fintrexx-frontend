import Link from "next/link";
import styles from "../page.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/platform", label: "Platform" },
  { href: "/why-us", label: "Why us" },
  { href: "/process", label: "How it works" },
  { href: "/contact", label: "Contact" },
];

export default function SiteShell({ children }) {
  return (
    <div className={styles.page}>
      <header className={styles.navbar}>
        <div className={styles.brand}>
          <span className={styles.brandText}>
            Fintre<span className={styles.brandAccent}>xx</span>
          </span>
        </div>
        <nav className={styles.links}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.actions}>
          <Link className={styles.linkGhost} href="/platform">
            Platform overview
          </Link>
          <Link className={styles.primaryBtn} href="/contact">
            Request demo
          </Link>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <div className={styles.brandFoot}>
          <span className={styles.brandText}>
            Fintre<span className={styles.brandAccent}>xx</span>
          </span>
        </div>
        <p>Fintech-grade control for POS-first businesses.</p>
        <div className={styles.footerLinks}>
          <Link href="/solutions">Solutions</Link>
          <Link href="/platform">Platform</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </footer>
    </div>
  );
}

