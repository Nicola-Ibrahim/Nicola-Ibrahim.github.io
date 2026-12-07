import type { Metadata } from 'next';
import PortfolioSubpage from '../_shared/PortfolioSubpage';
import common from '../_shared/SpaceContent.module.css';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Connect on LinkedIn, explore project source code on GitHub, or send an email.',
};

export default function ContactPage() {
  const links = [
    { label: 'GitHub', detail: 'Projects and source code', href: 'https://github.com/Nicola-Ibrahim' },
    { label: 'LinkedIn', detail: 'Professional background and experience', href: 'https://linkedin.com/in/nicola-ibrahim/' },
    { label: 'Email', detail: 'Direct contact', href: 'mailto:nicolaibrahim969@gmail.com' },
  ];
  return <PortfolioSubpage planetId="contact">
    <section className={common.hero} aria-labelledby="contact-title">
      <h1 id="contact-title" className={common.title}>Get in touch</h1>
      <p className={common.intro}>Connect with me on LinkedIn, explore my work on GitHub, or reach out by email.</p>
      <div className={styles.links}>{links.map((link, index) => <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined} className={styles.link}>
        <span className={styles.number}>0{index + 1}</span><strong>{link.label}</strong><span className={styles.detail}>{link.detail}</span><span className={styles.arrow} aria-hidden="true">↗</span>
      </a>)}</div>
    </section>
  </PortfolioSubpage>;
}
