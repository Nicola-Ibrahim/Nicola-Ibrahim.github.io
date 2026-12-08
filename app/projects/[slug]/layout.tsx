import React from 'react';
import TransitionLink from '../../_shared/TransitionLink';
import styles from './layout.module.css';

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.page}>
      <TransitionLink href="/projects" className="return-link return-link--page"><span aria-hidden="true">←</span> Back to Projects</TransitionLink>

      <main className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Nicola Ibrahim.</p>
        <TransitionLink href="/roadmap">Roadmap</TransitionLink>
      </footer>
    </div>
  );
}
