/* eslint-disable @next/next/no-img-element -- Manual srcset keeps the static GitHub Pages image variants responsive without a runtime image optimizer. */
import TransitionLink from '../../_shared/TransitionLink';
import { projects, type Project } from '../_content/data';
import { ArrowRight, ExternalLink, GitBranch } from 'lucide-react';

function ProjectPreview({ project }: { project: Project }) {
  const isTracing = project.icon === 'diagram';
  const isAlgorithmDesign = project.icon === 'brain';
  const isDeveloperPlatform = project.icon === 'network';
  const title = project.title;

  return (
    <div className="project-preview" aria-hidden="true">
      <svg viewBox="0 0 480 270" role="presentation" focusable="false">
        <defs>
          <linearGradient id={`preview-${project.icon}-fade`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#172d3a" />
            <stop offset="1" stopColor="#09131d" />
          </linearGradient>
          <marker id={`preview-${project.icon}-arrow`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0 0 8 4 0 8" fill="none" stroke="#b2c5cb" strokeWidth="1.2" />
          </marker>
        </defs>
        <rect x="1" y="1" width="478" height="268" rx="13" fill={`url(#preview-${project.icon}-fade)`} stroke="#395360" />
        <text x="24" y="35" fill="#dce7ea" fontSize="12" fontWeight="600">{title}</text>
        <text x="24" y="55" fill="#7fa0aa" fontSize="10">{isTracing ? 'OBJECTIVE SPACE → DESIGN SPACE' : isAlgorithmDesign ? 'SYNTHESIS AND EVALUATION LOOP' : isDeveloperPlatform ? 'SELF-SERVICE CONTROL PLANE' : 'DOCUMENT INGESTION + QUESTION ANSWERING'}</text>
        {isTracing ? <>
          <path d="M45 218V82M45 218H205" stroke="#78909a" strokeWidth="1" />
          <path d="M59 196C88 166 111 126 146 117S184 91 199 80" fill="none" stroke="#5d9fa1" strokeWidth="2" />
          {[[62,190],[82,171],[105,148],[127,132],[151,111],[177,98],[197,82]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#a7c7c7" />)}
          <circle cx="177" cy="112" r="7" fill="none" stroke="#d5a171" />
          <path d="M220 148H272" stroke="#b2c5cb" strokeWidth="1.5" markerEnd={`url(#preview-${project.icon}-arrow)`} />
          <rect x="294" y="92" width="137" height="118" rx="8" fill="#10202a" stroke="#557784" />
          <text x="312" y="118" fill="#8ebdc0" fontSize="10">CANDIDATE DESIGNS</text>
          {[0,1,2].map((row) => <g key={row}><path d={`M312 ${143 + row * 22}h58m12 0h31`} stroke="#506d78" strokeWidth="5" strokeLinecap="round" /><circle cx="405" cy={143 + row * 22} r="4" fill={row === 0 ? '#d5a171' : '#739da3'} /></g>)}
        </> : isAlgorithmDesign ? <>
          <path d="M150 177C99 129 125 82 182 83M213 83C267 85 290 130 260 172M240 198C195 226 153 212 138 185" fill="none" stroke="#5d9fa1" strokeWidth="2" strokeDasharray="5 5" />
          {[[131,104,'GENERATE'],[245,105,'EXECUTE'],[246,183,'SCORE'],[130,183,'REFINE']].map(([x,y,label]) => <g key={String(label)}><circle cx={Number(x)} cy={Number(y)} r="28" fill="#10232c" stroke="#4e7e88" /><text x={Number(x)} y={Number(y) + 3} textAnchor="middle" fill="#c5d6da" fontSize="10">{label}</text></g>)}
          <circle cx="188" cy="142" r="36" fill="#0c1820" stroke="#536e78" />
          <text x="188" y="146" textAnchor="middle" fill="#d7e3e5" fontSize="10">LLaMEA</text>
          <rect x="320" y="86" width="112" height="118" rx="8" fill="#10202a" stroke="#516c76" />
          <text x="336" y="112" fill="#d8e3e5" fontSize="10">SEPARATE</text><text x="336" y="128" fill="#d8e3e5" fontSize="10">BENCHMARK</text>
          <path d="M340 151h70M340 166h56M340 181h64" stroke="#66818b" strokeWidth="4" strokeLinecap="round" />
        </> : isDeveloperPlatform ? <>
          <rect x="38" y="94" width="104" height="82" rx="8" fill="#12232d" stroke="#5f8792" /><text x="90" y="126" textAnchor="middle" fill="#dbe6e8" fontSize="10">Developer</text><text x="90" y="144" textAnchor="middle" fill="#8eaab2" fontSize="10">resource request</text>
          <path d="M147 135h45M285 135h43" stroke="#b2c5cb" strokeWidth="1.5" markerEnd={`url(#preview-${project.icon}-arrow)`} />
          <rect x="199" y="82" width="86" height="106" rx="8" fill="#15313a" stroke="#73a5a9" /><text x="242" y="119" textAnchor="middle" fill="#dce7e9" fontSize="10">FastAPI</text><text x="242" y="137" textAnchor="middle" fill="#9fb9be" fontSize="10">Identity</text><text x="242" y="152" textAnchor="middle" fill="#9fb9be" fontSize="10">Platform</text>
          <rect x="335" y="77" width="105" height="54" rx="7" fill="#111e28" stroke="#526a75" /><text x="387" y="108" textAnchor="middle" fill="#c9d7da" fontSize="10">PostgreSQL</text>
          <rect x="335" y="145" width="105" height="54" rx="7" fill="#111e28" stroke="#526a75" /><text x="387" y="176" textAnchor="middle" fill="#c9d7da" fontSize="10">Worker → Docker</text>
        </> : <>
          <rect x="34" y="86" width="131" height="129" rx="8" fill="#10212a" stroke="#526f79" /><text x="52" y="111" fill="#cbdadd" fontSize="10">INGESTION</text><path d="M53 133h83m-83 20h70m-70 20h77" stroke="#66818b" strokeWidth="5" strokeLinecap="round" />
          <path d="M167 151h28M285 151h28" stroke="#b2c5cb" strokeWidth="1.5" markerEnd={`url(#preview-${project.icon}-arrow)`} />
          <rect x="202" y="101" width="81" height="100" rx="8" fill="#15313a" stroke="#73a5a9" /><text x="242" y="143" textAnchor="middle" fill="#dce7e9" fontSize="10">VECTOR</text><text x="242" y="160" textAnchor="middle" fill="#dce7e9" fontSize="10">INDEX</text>
          <rect x="320" y="86" width="126" height="129" rx="8" fill="#10212a" stroke="#526f79" /><text x="338" y="111" fill="#cbdadd" fontSize="10">QUESTION</text><path d="M339 135h85m-85 20h67m-67 20h74" stroke="#66818b" strokeWidth="5" strokeLinecap="round" /><text x="338" y="199" fill="#bd986d" fontSize="10">ANSWER + SOURCES</text>
        </>}
      </svg>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-20 bg-dark-lighter scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-14">
          <h1 className="text-page font-semibold mb-4">Projects</h1>
          <p className="text-copy text-gray-400 max-w-[68ch]">Selected projects in backend engineering, software architecture, optimization, and applied AI.</p>
        </div>
        <div className="space-y-20 lg:space-y-28">
          {projects.map((project, index) => {
            return (
            <article key={project.title} className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center" aria-labelledby={`project-${index}`}>
                <div className="browser-frame aspect-video">
                {project.image ? (
                  <img
                    src={`${project.image.replace(/\.[^.]+$/, '')}-1200.webp`}
                    srcSet={[640, 1200, 1920].map(width => `${project.image!.replace(/\.[^.]+$/, '')}-${width}.webp ${width}w`).join(', ')}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    alt={`${project.title} project interface`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ProjectPreview project={project} />
                )}
              </div>
              <div className="min-w-0">
                <span className="text-label font-semibold tracking-[0.12em] text-readable uppercase mb-3 block">{project.category}</span>
                <h2 id={`project-${index}`} className="text-card font-semibold text-white mb-4 leading-[1.3]">{project.title}</h2>
                  {project.note && <p className="mb-4 text-sm font-semibold text-gray-300">{project.note}</p>}
                <p className="text-copy text-gray-400 mb-6 leading-[var(--line-body)] max-w-[68ch]">{project.description}</p>
                <div className="flex flex-wrap gap-3 mb-10">
                  {project.tags.map(tag => <span key={tag} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-label font-medium text-gray-300">{tag}</span>)}
                </div>
                {(project.caseStudyUrl || project.demoUrl) && <div className="flex flex-wrap gap-3">
                  {project.caseStudyUrl && <TransitionLink href={project.caseStudyUrl} className="btn-primary inline-flex items-center">View case study <ArrowRight className="ml-3 h-4 w-4" aria-hidden="true" /></TransitionLink>}
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex items-center">Live demo <ExternalLink className="ml-3 h-4 w-4" aria-hidden="true" /></a>}
                </div>}
                {project.githubUrls.length > 0 && <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm">
                  {project.githubUrls.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><GitBranch className="mr-2 inline-block h-4 w-4" aria-hidden="true" />{link.label === 'Repository' ? 'Source code' : `${link.label} source code`}</a>)}
                </div>}
              </div>
            </article>
          ); })}
        </div>
      </div>
    </section>
  );
}
