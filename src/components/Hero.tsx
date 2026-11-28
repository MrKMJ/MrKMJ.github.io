import { codeCard, profile } from '../data/profile';
import Confetti from './Confetti';
import { GitHubIcon, LinkedInIcon } from './Icons';

function CodeWindow() {
  return (
    <div className="code-window" role="img" aria-label={`Code snippet summarising ${profile.name}'s profile`}>
      <div className="win-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="win-title">{codeCard.file}</span>
      </div>
      <pre className="code" aria-hidden="true">
        <span className="c-k">const</span> <span className="c-v">khawaja</span> <span className="c-p">=</span>{' '}
        <span className="c-p">{'{'}</span>
        {'\n  '}
        <span className="c-key">role</span>
        <span className="c-p">:</span> <span className="c-s">"{codeCard.role}"</span>
        <span className="c-p">,</span>
        {'\n  '}
        <span className="c-key">focus</span>
        <span className="c-p">:</span> <span className="c-s">"{codeCard.focus}"</span>
        <span className="c-p">,</span>
        {'\n  '}
        <span className="c-key">education</span>
        <span className="c-p">:</span> <span className="c-s">"{codeCard.education}"</span>
        <span className="c-p">,</span>
        {'\n  '}
        <span className="c-key">stack</span>
        <span className="c-p">: [</span>
        {'\n    '}
        {/* Two items per line so the array never overflows the window. */}
        {codeCard.stack.map((s, i) => {
          const last = i === codeCard.stack.length - 1;
          return (
            <span key={s}>
              <span className="c-s">"{s}"</span>
              <span className="c-p">,</span>
              {last ? '' : i % 2 ? '\n    ' : ' '}
            </span>
          );
        })}
        {'\n  '}
        <span className="c-p">],</span>
        {'\n  '}
        <span className="c-key">openToWork</span>
        <span className="c-p">:</span> <span className="c-b">{String(profile.available)}</span>
        <span className="c-p">,</span>
        {'\n'}
        <span className="c-p">{'}'}</span>
        <span className="cursor" />
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <Confetti />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          {profile.available && (
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              Open to AI &amp; software roles
            </p>
          )}
          <h1 className="display">
            Hi, I'm {profile.firstName} — an <span className="hl">AI engineer</span> who ships full-stack.
          </h1>
          <p className="lede">{profile.lede}</p>
          <div className="cta-row">
            <a className="btn btn--solid" href="#projects">
              View Projects
            </a>
            <a className="btn btn--outline" href="#contact">
              Get in Touch
            </a>
            <span className="icon-links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <GitHubIcon />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <LinkedInIcon />
              </a>
            </span>
          </div>
        </div>
        <CodeWindow />
      </div>
    </section>
  );
}
