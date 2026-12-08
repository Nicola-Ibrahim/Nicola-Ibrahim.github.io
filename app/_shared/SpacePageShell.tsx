import type { ReactNode } from 'react';
import TransitionLink from './TransitionLink';
import styles from './SpacePageShell.module.css';

type World = 'projects' | 'about' | 'skills' | 'contact';

const scenes: Record<World, string> = {
  projects: 'work-blue',
  about: 'about-teal',
  skills: 'skills-purple',
  contact: 'contact-amber',
};

const links = [
  { href: '/about', label: 'About', id: 'about' },
  { href: '/projects', label: 'Projects', id: 'projects' },
  { href: '/skills', label: 'Skills', id: 'skills' },
  { href: '/contact', label: 'Contact', id: 'contact' },
] as const;

export function SpaceNav({ active }: { active?: World }) {
  return <header className={styles.header}>
    <div className={styles.brand}><TransitionLink href="/" aria-label="N / I, Nicola Ibrahim home">N / I</TransitionLink><span>SOFTWARE ENGINEER</span></div>
    <nav aria-label="Main navigation" className={styles.nav}>
      {links.map(link => <TransitionLink key={link.id} href={link.href} aria-current={active === link.id ? 'page' : undefined} className={active === link.id ? styles.active : undefined}>{link.label}</TransitionLink>)}
    </nav>
  </header>;
}

export default function SpacePageShell({ world, children }: { world: World; children: ReactNode }) {
  return <div className={styles.page} data-world={world}>
    <picture className={styles.scene} aria-hidden="true">
      <img
        src={`/images/space/${scenes[world]}-1600.webp`}
        srcSet={[640, 1024, 1600].map(width => `/images/space/${scenes[world]}-${width}.webp ${width}w`).join(', ')}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        decoding="async"
        className={styles.sceneImage}
      />
    </picture>
    <div className={styles.fade} aria-hidden="true" />
    <div className={styles.content}>
      <SpaceNav active={world} />
      <main>{children}</main>
      {(world === 'about' || world === 'projects') && <footer className={styles.siteFooter}><TransitionLink href="/roadmap">Roadmap</TransitionLink></footer>}
    </div>
  </div>;
}
