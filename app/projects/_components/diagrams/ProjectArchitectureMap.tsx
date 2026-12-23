import styles from './ProjectArchitectureMap.module.css';

type ProjectKind = 'tracing' | 'aad' | 'ownlayer' | 'rag';
type Context = {
  system: string;
  description: string;
  person: { title: string; detail: string };
  external: { title: string; detail: string }[];
  personLink: string;
  systemLink: string;
};

const contexts: Record<ProjectKind, Context> = {
  tracing: {
    system: 'Tracing Objectives Backwards',
    description: 'Separate Next.js dashboard and FastAPI inverse-design backend.',
    person: { title: 'Engineer', detail: 'Explores target outcomes and candidate designs.' },
    external: [{ title: 'Problem evaluator', detail: 'Optional ground-truth evaluation.' }],
    personLink: 'Uses',
    systemLink: 'Optional evaluation with',
  },
  aad: {
    system: 'LLM Algorithm Design',
    description: 'Notebook-led generation and evaluation of optimization algorithms.',
    person: { title: 'Researcher', detail: 'Configures experiments and reviews results.' },
    external: [{ title: 'LLM provider', detail: 'Generates candidate algorithms.' }],
    personLink: 'Uses',
    systemLink: 'Requests from',
  },
  ownlayer: {
    system: 'Ownlayer',
    description: 'Separate Next.js frontend and FastAPI control plane for customer-owned app delivery.',
    person: { title: 'Project administrator', detail: 'Connects source and manages application delivery.' },
    external: [
      { title: 'GitHub', detail: 'Source access, reviewed configuration and customer-owned Actions.' },
      { title: 'Customer infrastructure', detail: 'Docker resources and VPS hosting.' },
      { title: 'OPA', detail: 'Backend policy decisions.' },
    ],
    personLink: 'Manages',
    systemLink: 'Connects to',
  },
  rag: {
    system: 'Document Q&A with RAG · concept',
    description: 'Proposed retrieval and answer-generation system; not implemented.',
    person: { title: 'Developer', detail: 'Asks questions about technical documents.' },
    external: [
      { title: 'Document sources', detail: 'Technical guides and reference files.' },
      { title: 'LLM provider', detail: 'Generates an answer from retrieved context.' },
    ],
    personLink: 'Asks',
    systemLink: 'Reads / calls',
  },
};

export default function ProjectArchitectureMap({ kind }: { kind: ProjectKind }) {
  const context = contexts[kind];

  return (
    <div className={styles.context} role="group" aria-label={`${context.system} C4 system context diagram`}>
      <header className={styles.heading}>
        <p>C4 · System context</p>
        <h3>{context.system}</h3>
      </header>
      <div className={styles.diagram}>
        <section className={`${styles.node} ${styles.person}`} aria-label={`Person: ${context.person.title}`}>
          <span>Person</span>
          <h4>{context.person.title}</h4>
          <p>{context.person.detail}</p>
        </section>
        <div className={styles.connection} aria-hidden="true"><span>{context.personLink}</span><b>→</b></div>
        <section className={`${styles.node} ${styles.system}`} aria-label={`Software system: ${context.system}`}>
          <span>System boundary</span>
          <h4>{context.system}</h4>
          <p>{context.description}</p>
        </section>
        <div className={styles.connection} aria-hidden="true"><span>{context.systemLink}</span><b>→</b></div>
        <section className={styles.externalGroup} aria-label="External systems">
          <span className={styles.groupLabel}>External systems</span>
          {context.external.map(system => <div className={`${styles.node} ${styles.external}`} key={system.title}>
            <span>External system</span>
            <h4>{system.title}</h4>
            <p>{system.detail}</p>
          </div>)}
        </section>
      </div>
    </div>
  );
}
