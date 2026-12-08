import type { Metadata } from 'next';
import PortfolioSubpage from '../_shared/PortfolioSubpage';
import { skillGroups } from './_content/data';
import common from '../_shared/SpaceContent.module.css';
import styles from './page.module.css';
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
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" precedence="default" />
    <section className={`${common.hero} ${styles.hero}`} aria-labelledby="skills-title">
      <h1 id="skills-title" className={common.title}>Technical skills</h1>
      <p className={common.intro}>Technologies and engineering practices I use to design, build, and deploy software systems.</p>
      <div className={styles.domains}>{skillGroups.map(domain => <div key={domain.title} className={styles.domain}>
        <span className={styles.accent} aria-hidden="true" />
        <h2>{domain.title}</h2>
        <div className={styles.chips}>{domain.skills.map(skill => {
          const Icon = skillIcons[skill.icon as keyof typeof skillIcons];
          return <span key={skill.name}>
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
