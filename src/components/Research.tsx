import { literature, publications, reports, thesis } from '../data/profile';
import { ArrowUpRightIcon, DocumentIcon } from './Icons';

// Illustrative EEG trace (not real data): a few summed oscillations whose
// amplitude grows toward the right, standing in for the pre-ictal phase.
const TRACE = Array.from({ length: 121 }, (_, i) => i * 2).map((x, i) => {
  const grow = x > 150 ? 1 + 1.7 * Math.min(1, (x - 150) / 60) : 1;
  const y = 36 + grow * (9 * Math.sin(x * 0.12) + 5 * Math.sin(x * 0.47) + 3 * Math.sin(x * 1.1));
  return `${i === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`;
});
const TRACE_PATH = TRACE.join(' ');

function SignalCard() {
  return (
    <div className="signal-card" role="img" aria-label="Diagram of the FDSP model: EEG signal passes through four stages to a pre-ictal or normal decision">
      <div className="mini-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mini-title">FDSP model</span>
      </div>
      <div className="signal-body" aria-hidden="true">
        <svg viewBox="0 0 240 72" className="eeg">
          <rect x="160" y="0" width="80" height="72" className="eeg-zone" />
          <line x1="0" y1="36.5" x2="240" y2="36.5" className="load-axis" />
          <path d={TRACE_PATH} className="curve-line" />
          <text x="200" y="11" textAnchor="middle" className="load-label">
            Pre-ictal
          </text>
        </svg>
        <ol className="stages">
          {thesis.pipeline.map((p, i) => (
            <li key={p.name}>
              <span className="stage-dot">{i + 1}</span>
              <span>
                <strong>{p.name}</strong>
                <span className="stage-note">{p.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function Research() {
  return (
    <section id="research" className="alt">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Research &amp; study</p>
          <h2 className="display">Thesis &amp; research</h2>
          <p className="sec-sub">
            My published paper, master's research, written reports, and the literature behind them.
          </p>
        </div>

        <ul className="pub-list">
          {publications.map((p) => (
            <li className="pub-card" key={p.title}>
              <span className="pub-icon">
                <DocumentIcon />
              </span>
              <div className="pub-body">
                <p className="thesis-kicker">
                  {p.kind} · {p.date}
                </p>
                <h3>{p.title}</h3>
                <p className="pub-venue">{p.venue}</p>
                <p className="pub-summary">{p.summary}</p>
                <ul className="cred-skills" aria-label="Topics">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <a className="proj-link" href={p.url} target="_blank" rel="noopener noreferrer">
                Read the paper
                <ArrowUpRightIcon />
                <span className="sr-only"> — {p.title}</span>
              </a>
            </li>
          ))}
        </ul>

        <article className="thesis-card">
          <div className="thesis-main">
            <p className="thesis-kicker">{thesis.kicker}</p>
            <h3>{thesis.title}</h3>
            <p className="thesis-summary">{thesis.summary}</p>

            <dl className="thesis-meta">
              <div>
                <dt>Program</dt>
                <dd>
                  {thesis.program}, {thesis.school}
                </dd>
              </div>
              <div>
                <dt>Period</dt>
                <dd>{thesis.period}</dd>
              </div>
              <div>
                <dt>Supervisor</dt>
                <dd>{thesis.supervisor}</dd>
              </div>
              <div>
                <dt>Data</dt>
                <dd>{thesis.dataset}</dd>
              </div>
            </dl>

            <div className="thesis-cols">
              <div>
                <h4>Research questions</h4>
                <ul className="bullets">
                  {thesis.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>How it is validated</h4>
                <ul className="bullets">
                  {thesis.validation.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </div>
            </div>

            <ul className="proj-tags" aria-label="Built with">
              {thesis.stack.map((s) => (
                <li className="proj-tag" key={s}>
                  {s}
                </li>
              ))}
            </ul>
            <p className="thesis-scope">{thesis.scope}</p>
          </div>
          <SignalCard />
        </article>

        <div className="research-grid">
          <div>
            <h3 className="sub-head">Reports</h3>
            <ul className="report-list">
              {reports.map((r) => (
                <li className="report-card" key={r.title}>
                  <p className="report-kind">{r.kind}</p>
                  <h4>{r.title}</h4>
                  <p>{r.summary}</p>
                  <ul className="cred-skills" aria-label="Topics">
                    {r.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {r.url && (
                    <a className="cred-link" href={r.url} target="_blank" rel="noopener noreferrer">
                      Read report
                      <ArrowUpRightIcon size={14} />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="sub-head">Literature studied</h3>
            <ul className="reading-list">
              {literature.map((l) => (
                <li key={l.citation}>
                  <span className="reading-theme">{l.theme}</span>
                  <span className="reading-cite">{l.citation}</span>
                  <span className="reading-venue">
                    {l.venue}, {l.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
