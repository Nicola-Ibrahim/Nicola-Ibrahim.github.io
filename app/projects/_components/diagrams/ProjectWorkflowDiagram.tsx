import { ArrowDown, ArrowRight, RotateCcw } from 'lucide-react';
import styles from './ProjectWorkflowDiagram.module.css';

type ProjectKind = 'aad' | 'developers-hub' | 'rag';
type Stage = { title: string; detail: string };
type FlowGroup = { label: string; stages: Stage[] };

const flows: Record<ProjectKind, { title: string; summary: string; groups: FlowGroup[]; feedback?: string }> = {
  aad: {
    title: 'Generate, evaluate, and refine an optimizer',
    summary: 'LLaMEA uses candidate scores and execution feedback to guide the next generation.',
    groups: [{ label: 'Evolution loop', stages: [
      { title: 'Generate', detail: 'LLM proposes a Python optimizer.' },
      { title: 'Execute', detail: 'Run against noisy BBOB conditions.' },
      { title: 'Score', detail: 'Record fitness and diagnostics.' },
      { title: 'Refine', detail: 'Feed results into the next generation.' },
    ] }],
    feedback: 'Repeat within the configured budget; save candidate code and experiment records.',
  },
  'developers-hub': {
    title: 'Provision a temporary PostgreSQL resource',
    summary: 'A request is authorized and committed before a separate worker performs the provider effect.',
    groups: [
      { label: 'Request and durable dispatch', stages: [
      { title: 'Submit', detail: 'Request a temporary database.' },
      { title: 'Authorize', detail: 'Check identity, project access and policy.' },
      { title: 'Commit', detail: 'Save operation and outbox intent together.' },
      { title: 'Process outbox', detail: 'Dispatch durable work for the worker.' },
      ] },
      { label: 'Worker execution and completion', stages: [
      { title: 'Execute', detail: 'Worker provisions the database through Docker.' },
      { title: 'Record result', detail: 'Persist outcome and resource state.' },
      { title: 'Available', detail: 'Authorized reads expose operation status.' },
      ] },
    ],
  },
  rag: {
    title: 'Prepare documents, then answer with retrieved context',
    summary: 'Conceptual workflow only; the public repository currently contains no implementation.',
    groups: [
      { label: 'Ingestion pipeline · planned', stages: [
        { title: 'Load', detail: 'Parse documents and retain source IDs.' },
        { title: 'Chunk', detail: 'Split text into retrievable passages.' },
        { title: 'Index', detail: 'Embed and store passages with sources.' },
      ] },
      { label: 'Question pipeline · planned', stages: [
        { title: 'Ask', detail: 'Submit a document-specific question.' },
        { title: 'Retrieve', detail: 'Find relevant indexed passages.' },
        { title: 'Build context', detail: 'Combine question and evidence.' },
        { title: 'Answer', detail: 'Generate an answer with source links.' },
      ] },
    ],
  },
};

export default function ProjectWorkflowDiagram({ kind }: { kind: ProjectKind }) {
  const flow = flows[kind];

  return (
    <div className={styles.workflow} role="group" aria-label={`${flow.title} animated workflow diagram`}>
      <header className={styles.heading}>
        <p>Workflow</p>
        <h3>{flow.title}</h3>
        <span>{flow.summary}</span>
      </header>
      <div className={styles.groups}>
        {flow.groups.map(group => (
          <section className={styles.group} key={group.label} aria-label={group.label}>
            <h4>{group.label}</h4>
            <ol className={styles.stages} style={{ '--stage-count': group.stages.length } as React.CSSProperties}>
              {group.stages.map((stage, index) => (
                <li className={styles.stage} key={stage.title}>
                  <span className={styles.step}>0{index + 1}</span>
                  <strong>{stage.title}</strong>
                  <span className={styles.detail}>{stage.detail}</span>
                  {index < group.stages.length - 1 && <ArrowRight className={styles.rightArrow} aria-hidden="true" />}
                  {index < group.stages.length - 1 && <ArrowDown className={styles.downArrow} aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      {flow.feedback && <p className={styles.feedback}><RotateCcw aria-hidden="true" />{flow.feedback}</p>}
    </div>
  );
}
