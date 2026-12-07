import { GraduationCap, Quote } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-8 leading-tight">About me</h1>
          <p className="text-lg text-gray-400 leading-relaxed">
            I'm a software engineer focused on backend development, system architecture, and applied AI. I build APIs, developer platforms, and maintainable software systems, with an emphasis on reliability and practical engineering.
          </p>
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-bold mb-8"><GraduationCap className="mr-4 inline-block text-primary" aria-hidden="true" />Education</h2>
          <p className="text-sm text-readable font-medium mb-1">2023 – 2026</p>
          <h3 className="text-xl font-bold">M.Sc. Computer Engineering</h3>
          <p className="text-gray-400">Paderborn University, Germany</p>
          <p className="text-gray-400 mt-2 text-sm">Thesis: Tracing the Objectives Backwards</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-8"><Quote className="mr-4 inline-block text-secondary" aria-hidden="true" />Testimonial</h2>
          <blockquote className="glass-card">
            <p className="text-lg text-gray-300 italic mb-6 leading-relaxed">“Nicola is a brilliant engineer who quickly grasped our complex requirements and delivered a scalable solution.”</p>
            <footer><strong className="text-white">Raphael Meyer-Alten</strong><span className="block text-sm text-gray-300">CEO at Choyze Company</span></footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
