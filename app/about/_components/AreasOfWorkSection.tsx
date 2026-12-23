import { Brain, CloudUpload, Server } from 'lucide-react';

export function AreasOfWorkSection() {
  return (
    <section id="areas-of-work" className="border-t border-border/50 py-[42px] pb-[34px] min-[601px]:py-16 min-[601px]:pb-14">
      <div className="mb-[30px] grid grid-cols-[minmax(220px,.8fr)_minmax(0,1.2fr)] items-baseline gap-7 max-[800px]:grid-cols-1 max-[800px]:gap-3">
        <h2 className="m-0 text-section font-semibold tracking-tight text-light">Engineering focus</h2>
        <p className="m-0 max-w-[54ch] text-base leading-[1.65] text-body">Backend development, data and AI integration, and deployment.</p>
      </div>
      <div className="grid grid-cols-1 gap-[18px] min-[601px]:grid-cols-2 min-[601px]:gap-[22px] min-[901px]:grid-cols-3 min-[901px]:gap-[30px]">
        <article className="grid min-w-0 grid-cols-[30px_minmax(0,1fr)] gap-x-3 border-t border-border/70 pt-4 min-[601px]:block min-[601px]:pt-[22px]">
          <Server className="row-span-2 mb-0 mt-0.5 h-[22px] w-[22px] text-accent stroke-[1.6] min-[601px]:mb-4 min-[601px]:mt-0" aria-hidden="true" />
          <h3 className="mb-[6px] text-card font-semibold leading-[1.3] text-light min-[601px]:mb-[10px]">Backend systems</h3>
          <p className="col-start-2 m-0 max-w-[44ch] text-base leading-[1.65] text-body">APIs, data flows, and services built with clear interfaces and maintainable code.</p>
        </article>
        <article className="grid min-w-0 grid-cols-[30px_minmax(0,1fr)] gap-x-3 border-t border-border/70 pt-4 min-[601px]:block min-[601px]:pt-[22px]">
          <Brain className="row-span-2 mb-0 mt-0.5 h-[22px] w-[22px] text-accent stroke-[1.6] min-[601px]:mb-4 min-[601px]:mt-0" aria-hidden="true" />
          <h3 className="mb-[6px] text-card font-semibold leading-[1.3] text-light min-[601px]:mb-[10px]">Applied AI</h3>
          <p className="col-start-2 m-0 max-w-[44ch] text-base leading-[1.65] text-body">Connecting models and AI tools to applications, with attention to input data, evaluation, and useful outputs.</p>
        </article>
        <article className="grid min-w-0 grid-cols-[30px_minmax(0,1fr)] gap-x-3 border-t border-border/70 pt-4 min-[601px]:block min-[601px]:pt-[22px] max-[900px]:min-[601px]:col-span-2 min-[901px]:col-span-1">
          <CloudUpload className="row-span-2 mb-0 mt-0.5 h-[22px] w-[22px] text-accent stroke-[1.6] min-[601px]:mb-4 min-[601px]:mt-0" aria-hidden="true" />
          <h3 className="mb-[6px] text-card font-semibold leading-[1.3] text-light min-[601px]:mb-[10px]">Cloud &amp; delivery</h3>
          <p className="col-start-2 m-0 max-w-[44ch] text-base leading-[1.65] text-body">Containerized services and deployment pipelines for repeatable releases.</p>
        </article>
      </div>
    </section>
  );
}
