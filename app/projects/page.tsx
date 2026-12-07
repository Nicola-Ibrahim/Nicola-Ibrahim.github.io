import type { Metadata } from 'next';
import PortfolioSubpage from '../_shared/PortfolioSubpage';
import { ProjectsSection } from './_components/WorkSections';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Selected projects in backend engineering, software architecture, optimization, and applied AI.',
};

export default function ProjectsPage() {
  return <PortfolioSubpage planetId="projects"><div className={styles.work}><ProjectsSection /></div></PortfolioSubpage>;
}
