import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  HeartPulse,
  MapPinned,
  Phone,
  Settings2,
  ShieldCheck,
} from 'lucide-react';
import Footer from './components/Footer';
import styles from './page.module.css';

const ROLES = [
  {
    href: '/login/responder',
    title: 'Police / SDRF',
    text: 'Incident queue and dispatch',
    Icon: ShieldCheck,
  },
  {
    href: '/login/hospital',
    title: 'Hospital',
    text: 'Patient identity and records',
    Icon: HeartPulse,
  },
  {
    href: '/login/tourism',
    title: 'Tourism Authority',
    text: 'Analytics and zone broadcasting',
    Icon: MapPinned,
  },
  {
    href: '/login/admin',
    title: 'System Admin',
    text: 'System health and configuration',
    Icon: Settings2,
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.badge}>
          <Building2 size={14} aria-hidden="true" /> Authority Command Center
        </span>
        <h1 className={styles.title}>Yatri Shield</h1>
        <p className={styles.lead}>
          Offline-first tourist safety for India. Choose your role to sign in and coordinate trips,
          zones and SOS response.
        </p>
      </section>

      <nav className={styles.grid} aria-label="Sign in by role">
        {ROLES.map(({ href, title, text, Icon }) => (
          <Link key={href} href={href} className={`glass ${styles.card}`}>
            <span className={styles.icon} aria-hidden="true">
              <Icon size={24} />
            </span>
            <h2 className={styles.cardTitle}>{title}</h2>
            <p className={styles.cardText}>{text}</p>
            <span className={styles.go}>
              Sign in <ArrowRight size={16} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </nav>

      <p className={`glass ${styles.notice}`}>
        <Phone size={18} aria-hidden="true" />
        <span>
          In an emergency, call <strong>112</strong> first. This portal complements, and never
          replaces, emergency services.
        </span>
      </p>
      <Footer />
    </main>
  );
}
