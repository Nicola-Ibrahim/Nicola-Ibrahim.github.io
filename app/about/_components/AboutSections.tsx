import { GraduationCap, Quote } from 'lucide-react';
import styles from './AboutSections.module.css';

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-20 relative scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="max-w-[68ch]">
          <h1 className="text-page font-semibold text-light tracking-tight mb-6 leading-[1.1]">About me</h1>
          <p className="text-copy text-gray-400 leading-[var(--line-body)]">
            I'm a software engineer focused on backend development, system architecture, and applied AI. I build APIs, developer platforms, and maintainable software systems, with an emphasis on reliability and practical engineering.
          </p>
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className={styles.education}>
      <div className={styles.educationGrid}>
        <div className={styles.educationItem}>
          <h2><GraduationCap aria-hidden="true" />Education</h2>
          <h3>M.Sc. Computer Engineering</h3>
          <p>Paderborn University, Germany</p>
          <p className={styles.thesis}>Thesis: Tracing the Objectives Backwards</p>
        </div>
        <div className={styles.testimonial}>
          <h2><Quote aria-hidden="true" />Testimonial</h2>
          <blockquote>
            <p>“Nicola is a brilliant engineer who quickly grasped our complex requirements and delivered a scalable solution.”</p>
            <footer><strong>Raphael Meyer-Alten</strong><span>CEO at Choyze Company</span></footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
