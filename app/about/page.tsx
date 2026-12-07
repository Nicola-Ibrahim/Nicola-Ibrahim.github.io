import type { Metadata } from 'next';
import PortfolioSubpage from '../_shared/PortfolioSubpage';
import { AboutSection, EducationSection } from './_components/AboutSections';
import { AreasOfWorkSection } from './_components/AreasOfWorkSection';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About',
  description: 'Backend software engineering, system architecture, and applied AI.',
};

export default function AboutPage() {
  return <PortfolioSubpage planetId="about"><div className={styles.about}><AboutSection /><AreasOfWorkSection /><EducationSection /></div></PortfolioSubpage>;
}
