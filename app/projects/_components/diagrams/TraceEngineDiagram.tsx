import styles from './TraceEngineDiagram.module.css';

const paretoPoints = [[48,158],[68,130],[89,113],[112,99],[136,84],[161,76],[186,65],[211,55],[238,46],[263,34]];
const candidates = [[72,136],[119,101],[165,75],[208,59],[250,42]];

export default function TraceEngineDiagram() {
  return (
    <div className={styles.workflow} role="group" aria-label="Illustrative inverse design workflow diagram from objective-space target to multiple candidate designs">
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>Inverse design workflow · illustrative</p>
          <h3>From target objectives to candidate designs</h3>
        </div>
        <p className={styles.tools}>Check feasibility, then map back to decision space.</p>
      </header>

      <div className={styles.flow}>
        <section className={styles.spacePanel} aria-labelledby="trace-objectives-title">
          <div className={styles.panelTitle}><span>01</span><h4 id="trace-objectives-title">Objective space</h4></div>
          <p>Choose a target outcome and compare it with the observed Pareto front.</p>
          <div className={styles.plot}>
            <svg viewBox="0 0 300 190" role="img" aria-label="Illustrative Pareto front with a selected target objective">
              <defs>
                <pattern id="trace-objective-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="var(--space-border)" strokeWidth=".7" opacity=".38" /></pattern>
              </defs>
              <rect x="34" y="16" width="242" height="145" fill="url(#trace-objective-grid)" />
              <path d="M34 16V161H276" className={styles.axis} />
              <text x="38" y="13" className={styles.axisLabel}>Objective 2</text><text x="218" y="179" className={styles.axisLabel}>Objective 1</text>
              <path d="M48 158C71 125 96 107 126 88S190 60 263 34" className={styles.pareto} />
              {paretoPoints.map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3" className={styles.frontPoint} />)}
              <circle cx="161" cy="76" r="12" className={styles.targetHalo} />
              <circle cx="161" cy="76" r="5" className={styles.targetPoint} />
              <text x="172" y="72" className={styles.targetLabel}>Selected target</text>
            </svg>
          </div>
          <div className={styles.feasibility}><span aria-hidden="true">✓</span><strong>Feasibility check</strong><small>Observed range + Pareto proximity</small></div>
        </section>

        <div className={styles.inverseBridge} aria-hidden="true"><span>Inverse mapping</span><b>→</b></div>

        <section className={styles.spacePanel} aria-labelledby="trace-decisions-title">
          <div className={styles.panelTitle}><span>02</span><h4 id="trace-decisions-title">Decision space</h4></div>
          <p>Inverse estimators propose more than one design that may reach the target.</p>
          <div className={`${styles.plot} ${styles.decisionPlot}`}>
            <svg viewBox="0 0 300 190" role="img" aria-label="Illustrative candidate design parameters returned by the inverse mapping">
              <defs><pattern id="trace-decision-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="var(--space-border)" strokeWidth=".7" opacity=".38" /></pattern></defs>
              <rect x="34" y="16" width="242" height="145" fill="url(#trace-decision-grid)" />
              <path d="M34 16V161H276" className={styles.axis} />
              <text x="38" y="13" className={styles.axisLabel}>Parameter B</text><text x="222" y="179" className={styles.axisLabel}>Parameter A</text>
              <path d="M70 142C111 116 145 100 171 78S220 51 254 38" className={styles.mapping} />
              {candidates.map(([x,y], index) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r={index === 2 ? 7 : 5} className={index === 2 ? styles.candidateChosen : styles.candidate} /><text x={x + 8} y={y + 3} className={styles.candidateLabel}>C{index + 1}</text></g>)}
            </svg>
          </div>
          <div className={styles.validation}><span>Optional</span><p>Forward-check a candidate or suggest a nearby feasible target.</p></div>
        </section>
      </div>
    </div>
  );
}
