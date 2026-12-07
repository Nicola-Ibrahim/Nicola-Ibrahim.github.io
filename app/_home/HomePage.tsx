import TransitionLink from '../_shared/TransitionLink';
import BlackholeCanvas from './BlackholeCanvas';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section id="home" className={styles.hero} aria-labelledby="home-title">
        <div className={styles.canvas} aria-hidden="true">
          <BlackholeCanvas />
        </div>

        <header className={styles.header}>
          <TransitionLink href="/" className={styles.brand} aria-label="N / I, Nicola Ibrahim home">N / I</TransitionLink>
        </header>

        <div className={styles.content}>
          <p className={styles.eyebrow}>SOFTWARE ENGINEER</p>
          <h1 id="home-title" className={styles.title} aria-label="Nicola Ibrahim."><span>Nicola</span><span>Ibrahim.</span></h1>
          <p className={styles.description}>
            Backend systems, software architecture,<br />and applied AI.
          </p>
          <nav className={styles.actions} aria-label="Explore the portfolio">
            <TransitionLink href="/about" className={styles.primaryAction}>Explore portfolio <span aria-hidden="true">↗</span></TransitionLink>
          </nav>
        </div>

      </section>
    </main>
  );
}
