import type { Metadata } from 'next';
import PortfolioSubpage from '../_shared/PortfolioSubpage';
import { AboutSection, EducationSection } from './_components/AboutSections';
import { AreasOfWorkSection } from './_components/AreasOfWorkSection';

export const metadata: Metadata = {
  title: 'About',
  description: 'Backend software engineering, system architecture, and applied AI.',
};

export default function AboutPage() {
  return <PortfolioSubpage planetId="about"><div className="relative bg-transparent"><AboutSection /><AreasOfWorkSection /><EducationSection /></div></PortfolioSubpage>;
}
