import { useState } from 'react';
import { credentials } from '../data/profile';
import type { CredentialKind } from '../data/profile';
import { ArrowUpRightIcon } from './Icons';
import { issuerName } from '../data/issuers';
import IssuerLogo, { PlatformMark } from './IssuerLogo';

type Filter = 'all' | CredentialKind;

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'degree', label: 'Degree' },
  { id: 'simulation', label: 'Job simulations' },
  { id: 'course', label: 'Courses' },
];

const kindLabel: Record<CredentialKind, string> = {
  degree: 'Degree',
  simulation: 'Job simulation',
  course: 'Course',
};

export default function Credentials() {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = credentials.filter((c) => filter === 'all' || c.kind === filter);

  const count = (id: Filter) => (id === 'all' ? credentials.length : credentials.filter((c) => c.kind === id).length);

  return (
    <section id="credentials">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Learning &amp; credentials</p>
          <h2 className="display">Certifications &amp; Courses</h2>
          <p className="sec-sub">
            Virtual job experiences, courses and my degree, each linked to the work I produced for it.
          </p>
        </div>

        <div className="seg" role="group" aria-label="Filter credentials">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className="seg-btn"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <span className="seg-count">{count(f.id)}</span>
            </button>
          ))}
        </div>

        <ul className="cred-grid">
          {shown.map((c) => (
            <li className="cred-card" key={`${c.issuer}-${c.title}`}>
              <div className="cred-head">
                <IssuerLogo issuer={c.issuer} />
                <div>
                  <p className="cred-issuer">{issuerName(c.issuer)}</p>
                  <h3 className="cred-title">{c.title}</h3>
                </div>
              </div>
              <p className="cred-summary">{c.summary}</p>
              <ul className="cred-skills" aria-label="Skills">
                {c.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="cred-foot">
                <span className="cred-meta">
                  <span className="cred-kind">{kindLabel[c.kind]}</span>
                  <PlatformMark platform={c.platform} />
                  <span>{c.year ? `${c.platform} · ${c.year}` : c.platform}</span>
                </span>
                {c.url && (
                  <a className="cred-link" href={c.url} target="_blank" rel="noopener noreferrer">
                    View work
                    <ArrowUpRightIcon size={14} />
                    <span className="sr-only"> — {c.title}, {issuerName(c.issuer)}</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
