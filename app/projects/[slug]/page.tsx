import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getProjectContent, getAllProjectSlugs } from '../_lib/mdx';
import { ArchitectureDiagram } from '../_components/mdx/ArchitectureDiagram';
import TraceEngineDiagram from '../_components/diagrams/TraceEngineDiagram';
import BotSystemDiagram from '../_components/diagrams/BotSystemDiagram';
import IAMServiceDiagram from '../_components/diagrams/IAMServiceDiagram';
import ProjectArchitectureMap from '../_components/diagrams/ProjectArchitectureMap';
import ProjectWorkflowDiagram from '../_components/diagrams/ProjectWorkflowDiagram';

const components = {
  ArchitectureDiagram,
  TraceEngineDiagram,
  BotSystemDiagram,
  IAMServiceDiagram,
  ProjectArchitectureMap,
  ProjectWorkflowDiagram,
  h1: (props: React.ComponentPropsWithoutRef<'h1'>) => <h1 className="text-page font-semibold text-light mb-6 tracking-tight leading-[1.1]" {...props} />,
  h2: (props: React.ComponentPropsWithoutRef<'h2'>) => <h2 className="text-section font-semibold text-light mt-12 mb-4 border-l-2 border-primary pl-5" {...props} />,
  h3: (props: React.ComponentPropsWithoutRef<'h3'>) => <h3 className="text-card font-semibold text-light mt-8 mb-4 tracking-normal" {...props} />,
  p: (props: React.ComponentPropsWithoutRef<'p'>) => <p className="max-w-[68ch] text-copy text-body mb-4" {...props} />,
  ul: (props: React.ComponentPropsWithoutRef<'ul'>) => <ul className="max-w-[68ch] list-disc pl-6 mb-6 space-y-2 text-copy text-body" {...props} />,
  li: (props: React.ComponentPropsWithoutRef<'li'>) => <li className="text-copy leading-[var(--line-body)]" {...props} />,
  strong: (props: React.ComponentPropsWithoutRef<'strong'>) => <strong className="font-semibold text-light" {...props} />,
  blockquote: (props: React.ComponentPropsWithoutRef<'blockquote'>) => <blockquote className="max-w-[68ch] border-l-2 border-primary pl-5 italic text-copy text-body my-6" {...props} />,
};

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectContent(slug);
  if (!project) return { title: 'Project Not Found' };

  const title = `${project.frontmatter.title} | Project`;
  const description = project.frontmatter.description;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `https://nicola-ibrahim.github.io/projects/${slug}`,
      publishedTime: project.frontmatter.date,
      authors: ['Nicola Ibrahim'],
      tags: project.frontmatter.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectContent(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="max-w-none">
      <header className="mb-12 sm:mb-14">
        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-readable text-label font-semibold tracking-wider uppercase mb-4">
          {project.frontmatter.category}
        </span>
        <h1 className="text-page font-semibold text-light mb-6 tracking-tight leading-[1.1]">
          {project.frontmatter.title}
        </h1>
        <p className="text-[clamp(1.125rem,1.35vw,1.25rem)] text-body max-w-[68ch] font-normal leading-[var(--line-body)] mb-8">
          {project.frontmatter.description}
        </p>
      </header>

      <div className="max-w-none">
        <MDXRemote source={project.source} components={components} />
      </div>


    </article>
  );
}
