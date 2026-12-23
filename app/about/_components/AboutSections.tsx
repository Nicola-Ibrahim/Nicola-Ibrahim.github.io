import { GraduationCap } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 bg-transparent py-[40px] min-[701px]:py-[52px] min-[901px]:pt-[76px] min-[901px]:pb-16">
      <div className="max-w-[790px]">
        <h1 className="mb-[18px] text-page font-semibold leading-[1.1] tracking-tight text-light">About me</h1>
        <p className="text-copy text-gray-400 leading-[var(--line-body)]">
          I'm a software engineer focused on backend development, system architecture, and applied AI. I build APIs, developer platforms, and maintainable software systems, with an emphasis on reliability and practical engineering.
        </p>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="border-t border-border/50 py-10 pb-[50px] min-[701px]:py-14 min-[701px]:pb-[72px]">
      <div>
        <h2 className="mb-[18px] flex items-center gap-3 text-section font-semibold tracking-tight text-light min-[701px]:mb-6"><GraduationCap className="h-[21px] w-[21px] text-accent stroke-[1.6]" aria-hidden="true" />Education</h2>
        <h3 className="mb-[7px] text-card font-semibold text-light">M.Sc. Computer Engineering</h3>
        <p className="m-0 text-base leading-[1.65] text-body">Paderborn University, Germany</p>
      </div>
    </section>
  );
}
