import { ArrowDown, ArrowRight } from 'lucide-react';
import styles from './ProjectWorkflowDiagram.module.css';

type ProjectKind = 'aad' | 'ownlayer' | 'rag';
type Stage = { title: string; detail: string };

const ragFlows: { label: string; stages: Stage[] }[] = [
  { label: 'Ingestion · planned', stages: [
    { title: 'Load documents', detail: 'Keep source identity and metadata.' },
    { title: 'Parse and chunk', detail: 'Prepare passages for retrieval.' },
    { title: 'Create embeddings', detail: 'Represent each passage for search.' },
  ] },
  { label: 'Question · planned', stages: [
    { title: 'Embed question', detail: 'Convert the query for retrieval.' },
    { title: 'Retrieve passages', detail: 'Search the shared vector index.' },
    { title: 'Build context', detail: 'Attach relevant source passages.' },
    { title: 'Generate answer', detail: 'Return an answer with references.' },
  ] },
];

const renderStages = (stages: Stage[]) => (
  <ol className={styles.stages} style={{ '--stage-count': stages.length } as React.CSSProperties}>
    {stages.map((stage, index) => <li className={styles.stage} key={stage.title}>
      <span className={styles.step}>0{index + 1}</span>
      <strong>{stage.title}</strong>
      <span className={styles.detail}>{stage.detail}</span>
      {index < stages.length - 1 && <ArrowRight className={styles.rightArrow} aria-hidden="true" />}
      {index < stages.length - 1 && <ArrowDown className={styles.downArrow} aria-hidden="true" />}
    </li>)}
  </ol>
);

export default function ProjectWorkflowDiagram({ kind }: { kind: ProjectKind }) {
  if (kind === 'aad') return (
    <div className={styles.workflow} role="group" aria-label="Animated LLaMEA optimizer evolution and independent benchmark workflow">
      <header className={styles.heading}>
        <p>Evolution loop</p>
        <h3>Generate, test, and refine an optimizer</h3>
        <span>Measured candidate performance feeds the next generation; independent benchmarking is a separate step.</span>
      </header>
      <div className={styles.evolution}>
        <svg className={styles.loop} viewBox="0 0 520 320" aria-hidden="true" focusable="false">
          <defs><marker id="aad-loop-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 8 4 0 8" fill="none" stroke="currentColor" strokeWidth="1.5" /></marker></defs>
          <path d="M190 54 C254 34 315 68 336 119 M352 146 C364 213 323 260 271 273 M236 276 C172 291 115 253 100 204 M86 171 C72 109 116 62 169 51" markerEnd="url(#aad-loop-arrow)" />
        </svg>
        <div className={`${styles.loopNode} ${styles.generate}`}><span>01</span><strong>Generate</strong><small>LLM proposes Python code</small></div>
        <div className={`${styles.loopNode} ${styles.execute}`}><span>02</span><strong>Execute</strong><small>Noisy BBOB objective</small></div>
        <div className={`${styles.loopNode} ${styles.score}`}><span>03</span><strong>Evaluate</strong><small>Score by the configured protocol</small></div>
        <div className={`${styles.loopNode} ${styles.refine}`}><span>04</span><strong>Select + refine</strong><small>Feedback guides the next candidates</small></div>
        <div className={styles.loopCenter}><strong>LLaMEA</strong><span>candidate search</span></div>
        <div className={styles.orbitPacket} aria-hidden="true"><i /></div>
      </div>
      <div className={styles.benchmark}>
        <span>Separate workflow</span><strong>Independent benchmark</strong>
        <p>Saved candidates and classical baselines are compared after synthesis; benchmark results do not feed the generation loop.</p>
      </div>
    </div>
  );

  if (kind === 'ownlayer') return (
    <div className={styles.workflow} role="group" aria-label="Animated Ownlayer application setup and delivery workflow">
      <header className={styles.heading}>
        <p>Application delivery</p>
        <h3>Set up and deliver an application</h3>
        <span>A separate Next.js frontend and FastAPI control plane coordinate setup, review and delivery on customer-owned infrastructure.</span>
      </header>
      <div className={styles.platformFlow}>
        <section className={styles.flowLane} aria-label="Connect a project and review its hosting configuration">
          <h4>Connect and configure</h4>
          <div className={styles.flowRow}>
            <div className={styles.flowNode}><span>Next.js frontend</span><strong>Project dashboard</strong><small>Connect a source repository</small></div>
            <ArrowRight className={styles.flowArrow} aria-hidden="true" />
            <div className={styles.flowNode}><span>FastAPI backend</span><strong>Prepare hosting setup</strong><small>Authorize project operations</small></div>
            <ArrowRight className={styles.flowArrow} aria-hidden="true" />
            <div className={styles.transaction}>
              <span className={styles.transactionLabel}>Hosting proposal</span>
              <div><strong>Versioned blueprint</strong><small>hosting configuration</small></div>
              <b aria-hidden="true">→</b>
              <div><strong>GitHub review</strong><small>configuration change</small></div>
              <em>review before delivery setup</em>
            </div>
          </div>
        </section>
        <div className={styles.asyncLink}><span>Build and release</span><ArrowDown aria-hidden="true" /></div>
        <section className={styles.flowLane} aria-label="Build an application and deliver it to customer-owned infrastructure">
          <h4>Deliver and operate</h4>
          <div className={styles.flowRow}>
            <div className={styles.flowNode}><span>GitHub Actions</span><strong>Build application</strong><small>Customer-owned workflow</small></div>
            <ArrowRight className={styles.flowArrow} aria-hidden="true" />
            <div className={styles.flowNode}><span>OCI artifact</span><strong>Publish image</strong><small>Immutable release artifact</small></div>
            <ArrowRight className={styles.flowArrow} aria-hidden="true" />
            <div className={styles.flowNode}><span>Customer VPS</span><strong>Run application</strong><small>Infrastructure stays customer-owned</small></div>
            <ArrowRight className={styles.flowArrow} aria-hidden="true" />
            <div className={styles.flowNode}><span>Ownlayer</span><strong>Track delivery</strong><small>Workflow status and logs</small></div>
          </div>
        </section>
      </div>
      <p className={styles.implementationNote}>The frontend and backend are separate repositories and can be deployed independently.</p>
    </div>
  );

  return (
    <div className={styles.workflow} role="group" aria-label="Conceptual animated document ingestion and RAG question answering workflow">
      <header className={styles.heading}>
        <p>Concept workflow</p>
        <h3>Index documents once; retrieve evidence per question</h3>
        <span>Proposed design only. The public repository has no implementation.</span>
      </header>
      <div className={styles.ragFlow}>
        {ragFlows.map(({ label, stages }) => <section className={styles.group} key={label} aria-label={label}>
          <h4>{label}</h4>{renderStages(stages)}
        </section>)}
        <div className={styles.vectorIndex}><span>Shared index</span><strong>Vector store</strong><small>Store document vectors<br />Retrieve relevant passages</small></div>
      </div>
    </div>
  );
}
