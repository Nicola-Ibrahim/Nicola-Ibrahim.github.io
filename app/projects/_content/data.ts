export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string | null;
  icon: 'diagram' | 'brain' | 'network' | 'book' | 'bot' | 'shield';
  demoUrl: string | null;
  githubUrls: { label: string; url: string }[];
  caseStudyUrl: string | null;
  note: string;
};

export const projects: Project[] = [
  {
    title: 'Ownlayer',
    category: 'Developer platform',
    description: 'A platform for customer-owned application delivery, with separate Next.js frontend and FastAPI backend for repository integration and reviewed hosting setup.',
    tags: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    image: null,
    icon: 'network',
    demoUrl: null,
    githubUrls: [
      { label: 'Backend', url: 'https://github.com/Nicola-Ibrahim/ownlayer-backend' },
      { label: 'Frontend', url: 'https://github.com/Nicola-Ibrahim/ownlayer-frontend' },
    ],
    caseStudyUrl: '/projects/developers-hub',
    note: '',
  },
  {
    title: 'Tracing Objectives Backwards',
    category: 'AI / Optimization',
    description: 'A multi-objective inverse-design system that maps desired objective values back to candidate design parameters, with feasibility checks and a FastAPI interface.',
    tags: ['Python', 'FastAPI', 'PyTorch', 'Multi-objective optimization', 'Docker'],
    image: '/images/projects/trace_engine.png',
    icon: 'diagram',
    demoUrl: 'https://tracing-objectives-backwards-frontend.onrender.com/',
    githubUrls: [
      { label: 'Backend', url: 'https://github.com/Nicola-Ibrahim/Tracing-Objectives-Backwards' },
      { label: 'Frontend', url: 'https://github.com/Nicola-Ibrahim/Tracing-Objectives-Backwards-front' },
    ],
    caseStudyUrl: '/projects/tracing-objectives-backwards',
    note: '',
  },
  {
    title: 'LLM Algorithm Design',
    category: 'AI / Optimization research',
    description: 'A research framework that uses language models and evolutionary feedback to design optimization algorithms for noisy black-box problems.',
    tags: ['Python', 'LLMs', 'BBOB', 'SQLite'],
    image: null,
    icon: 'brain',
    demoUrl: null,
    githubUrls: [{ label: 'Repository', url: 'https://github.com/Nicola-Ibrahim/AAD_LLM' }],
    caseStudyUrl: '/projects/aad-llm',
    note: '',
  },
  /* Keep these case studies available; re-enable them when ready to feature them.
  {
    title: 'Bot System',
    category: 'AI integration / Backend',
    description: 'A FastAPI prototype for calling several AI providers through one API. Adapters bring their different responses into a common format.',
    tags: ['FastAPI', 'LLM APIs', 'PostgreSQL', 'Docker'],
    image: null,
    icon: 'bot',
    demoUrl: null,
    githubUrls: [{ label: 'Repository', url: 'https://github.com/Nicola-Ibrahim/Bot-Chatting' }],
    caseStudyUrl: '/projects/bot-system',
    note: 'Architecture prototype',
  },
  {
    title: 'IAM Identity Service',
    category: 'Backend / Identity',
    description: 'A Django REST Framework project that brings login, JWT handling, and logout into one service for other applications to use.',
    tags: ['Django', 'JWT', 'Python'],
    image: null,
    icon: 'shield',
    demoUrl: null,
    githubUrls: [{ label: 'Repository', url: 'https://github.com/Nicola-Ibrahim/User-Authenticator' }],
    caseStudyUrl: '/projects/iam-identity-service',
    note: 'Concept project',
  },
  */
];
