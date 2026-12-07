import { Brain, CloudUpload, Server } from 'lucide-react';

export function AreasOfWorkSection() {
  return (
    <section id="areas-of-work" className="py-16 md:py-20 bg-grid-dark scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-lg bg-primary/10 text-readable text-label font-semibold tracking-wider uppercase mb-4">Engineering focus</span>
          <h2 className="text-section font-semibold text-light mb-4">Engineering focus</h2>
          <p className="text-copy text-gray-400 max-w-[68ch] mx-auto">Backend development, data and AI integration, and deployment.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-8">
            <Server className="mb-6 h-8 w-8 text-primary" aria-hidden="true" />
            <h3 className="text-card font-semibold text-light mb-3">Backend systems</h3>
            <p className="text-body">APIs, data flows, and services built with clear interfaces and maintainable code.</p>
          </div>
          <div className="glass-card p-8">
            <Brain className="mb-6 h-8 w-8 text-secondary" aria-hidden="true" />
            <h3 className="text-card font-semibold text-light mb-3">Applied AI</h3>
            <p className="text-body">Connecting models and AI tools to applications, with attention to input data, evaluation, and useful outputs.</p>
          </div>
          <div className="glass-card p-8">
            <CloudUpload className="mb-6 h-8 w-8 text-accent" aria-hidden="true" />
            <h3 className="text-card font-semibold text-light mb-3">Cloud &amp; delivery</h3>
            <p className="text-body">Containerized services and deployment pipelines for repeatable releases.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
