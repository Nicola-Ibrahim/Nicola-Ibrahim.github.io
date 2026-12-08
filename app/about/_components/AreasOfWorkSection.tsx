import { Brain, CloudUpload, Server } from 'lucide-react';
import styles from './AreasOfWorkSection.module.css';

export function AreasOfWorkSection() {
  return (
    <section id="areas-of-work" className={styles.section}>
      <div className={styles.heading}>
        <h2>Engineering focus</h2>
        <p>Backend development, data and AI integration, and deployment.</p>
      </div>
      <div className={styles.focusGrid}>
        <article className={styles.focusItem}>
          <Server aria-hidden="true" />
          <h3>Backend systems</h3>
          <p>APIs, data flows, and services built with clear interfaces and maintainable code.</p>
        </article>
        <article className={styles.focusItem}>
          <Brain aria-hidden="true" />
          <h3>Applied AI</h3>
          <p>Connecting models and AI tools to applications, with attention to input data, evaluation, and useful outputs.</p>
        </article>
        <article className={styles.focusItem}>
          <CloudUpload aria-hidden="true" />
          <h3>Cloud &amp; delivery</h3>
          <p>Containerized services and deployment pipelines for repeatable releases.</p>
        </article>
      </div>
    </section>
  );
}
