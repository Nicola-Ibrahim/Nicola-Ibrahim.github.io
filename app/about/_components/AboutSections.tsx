import { GraduationCap, Quote } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-20 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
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
    <section id="education" className="py-16 md:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-section font-semibold text-light mb-6"><GraduationCap className="mr-3 inline-block text-primary" aria-hidden="true" />Education</h2>
          <p className="text-label text-readable font-medium mb-1">2023 – 2026</p>
          <h3 className="text-card font-semibold text-light">M.Sc. Computer Engineering</h3>
          <p className="text-body">Paderborn University, Germany</p>
          <p className="text-muted mt-2 text-small">Thesis: Tracing the Objectives Backwards</p>
        </div>
        <div>
          <h2 className="text-section font-semibold text-light mb-6"><Quote className="mr-3 inline-block text-secondary" aria-hidden="true" />Testimonial</h2>
          <blockquote className="glass-card">
            <p className="text-copy text-gray-300 italic mb-4 leading-[var(--line-body)]">“Nicola is a brilliant engineer who quickly grasped our complex requirements and delivered a scalable solution.”</p>
            <footer><strong className="text-light">Raphael Meyer-Alten</strong><span className="block text-small text-gray-300">CEO at Choyze Company</span></footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
