import { Brain, CloudUpload, Server } from 'lucide-react';

export function AreasOfWorkSection() {
  return (
    <section id="areas-of-work" className="py-16 md:py-20 bg-grid-dark scroll-mt-20">
      <div>
        <div className="mb-8 md:mb-10">
          <h2 className="text-section font-semibold text-light mb-3">Engineering focus</h2>
          <p className="text-copy text-gray-400 max-w-[68ch]">Backend development, data and AI integration, and deployment.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="glass-card p-6">
            <Server className="mb-5 h-7 w-7 text-primary" aria-hidden="true" />
            <h3 className="text-card font-semibold text-light mb-3">Backend systems</h3>
            <p className="text-body">APIs, data flows, and services built with clear interfaces and maintainable code.</p>
          </div>
          <div className="glass-card p-6">
            <Brain className="mb-5 h-7 w-7 text-secondary" aria-hidden="true" />
            <h3 className="text-card font-semibold text-light mb-3">Applied AI</h3>
            <p className="text-body">Connecting models and AI tools to applications, with attention to input data, evaluation, and useful outputs.</p>
          </div>
          <div className="glass-card p-6">
            <CloudUpload className="mb-5 h-7 w-7 text-accent" aria-hidden="true" />
            <h3 className="text-card font-semibold text-light mb-3">Cloud &amp; delivery</h3>
            <p className="text-body">Containerized services and deployment pipelines for repeatable releases.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
