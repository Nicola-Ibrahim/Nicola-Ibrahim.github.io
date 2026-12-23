import type { Metadata } from 'next';
import PortfolioSubpage from '../_shared/PortfolioSubpage';
import { skillGroups } from './_content/data';
import { Boxes, ChartLine, Code2, Cpu, FlaskConical, Gauge, Layers, RefreshCw, Users, Workflow } from 'lucide-react';

const skillIcons = {
  code: Code2,
  cpu: Cpu,
  chart: ChartLine,
  refresh: RefreshCw,
  boxes: Boxes,
  workflow: Workflow,
  layers: Layers,
  gauge: Gauge,
  flask: FlaskConical,
  users: Users,
};

export const metadata: Metadata = {
  title: 'Skills',
  description: 'Technologies and engineering practices used to design, build, and deploy software systems.',
};

export default function SkillsPage() {
  return <PortfolioSubpage planetId="skills">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/devicon@2.18.0/devicon.min.css" precedence="default" />
    <section className="w-full pb-[46px] pt-10 min-[701px]:pb-16 min-[701px]:pt-16" aria-labelledby="skills-title">
      <h1 id="skills-title" className="max-w-[720px] text-page font-semibold leading-[1.1] tracking-tight text-light">Technical skills</h1>
      <p className="mt-4 max-w-[68ch] text-base leading-[1.65] text-body">Technologies and engineering practices I use to design, build, and deploy software systems.</p>
      <div className="mt-8 grid w-full grid-cols-1 items-start gap-3 min-[701px]:mt-[46px] min-[701px]:grid-cols-2 min-[701px]:gap-7 min-[1001px]:grid-cols-3 min-[1001px]:gap-[30px]">{skillGroups.map(domain => <div key={domain.title} className="min-h-0 min-w-0 border-t border-border/70 bg-transparent py-[18px] pb-[22px] min-[701px]:py-6 min-[701px]:pb-3">
        <span className="mb-[18px] block h-0.5 w-7 rounded-sm bg-accent" aria-hidden="true" />
        <h2 className="text-card font-semibold leading-[1.3] tracking-tight text-light">{domain.title}</h2>
        <div className="mt-3.5 flex flex-wrap gap-x-[18px] gap-y-[7px]">{domain.skills.map(skill => {
          const Icon = skillIcons[skill.icon as keyof typeof skillIcons];
          return <span key={skill.name} className="inline-flex max-w-full min-w-0 items-center gap-2 px-1 py-[3px] text-xs leading-[1.4] text-body [overflow-wrap:anywhere]">
            {Icon
              ? <Icon className="h-[13px] w-[13px] shrink-0" style={{ color: skill.color }} aria-hidden="true" />
              : <i className={skill.icon} style={{ color: skill.color }} aria-hidden="true" />}
            {skill.name}
          </span>;
        })}</div>
      </div>)}</div>
    </section>
  </PortfolioSubpage>;
}
