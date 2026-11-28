import { projects } from '../data/profile';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';
import ProjectVisual from './ProjectVisual';

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Selected work</p>
          <h2 className="display">Featured Projects</h2>
          <p className="sec-sub">Real repositories, from LLM agents to data pipelines. Each links to its source.</p>
        </div>
        <div className="proj-grid">
          {projects.map((p, i) => {
            const label = p.badge ?? (!p.repoUrl && !p.demoUrl ? 'Placeholder' : undefined);
            return (
              <article className="proj-card" key={`${p.title}-${i}`}>
                <div className={`proj-cover proj-cover--${p.cover}`} aria-hidden="true">
                  <span className="mark">{String(i + 1).padStart(2, '0')}</span>
                  {label && <span className="badge">{label}</span>}
                  <ProjectVisual kind={p.visual} />
                </div>
                <div className="proj-body">
                  <h3>{p.title}</h3>
                  <p className="desc">{p.description}</p>
                  <p className="highlight">
                    <span>Key idea</span>
                    {p.highlight}
                  </p>
                  <ul className="proj-tags" aria-label="Tech stack">
                    {p.tags.map((t) => (
                      <li className="proj-tag" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="proj-links">
                    {p.repoUrl && (
                      <a className="proj-link" href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                        <GitHubIcon size={16} />
                        View on GitHub
                        <ArrowUpRightIcon />
                        <span className="sr-only"> — {p.title}</span>
                      </a>
                    )}
                    {p.demoUrl && (
                      <a className="proj-link proj-link--ghost" href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                        Live demo
                        <ArrowUpRightIcon />
                        <span className="sr-only"> — {p.title}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
