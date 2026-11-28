import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import Confetti from './Confetti';
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard API unavailable (insecure context, denied permission): fall back.
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  }
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  const onCopy = async () => {
    if (await copyText(profile.email)) setCopied(true);
  };

  return (
    <section id="contact">
      <div className="wrap">
        <div className="contact-banner">
          <Confetti viewBox="0 0 800 300" style={{ opacity: 0.4 }} />
          <p className="eyebrow">Let's talk</p>
          <h2>Have a project or role in mind?</h2>
          <p>
            I'm open to AI engineering and full-stack software roles. Reach out and let's build something.
          </p>
          <div className="cta-row">
            <a className="btn btn--solid" href={`mailto:${profile.email}`}>
              <MailIcon size={18} />
              Email me
            </a>
            <button type="button" className="btn btn--outline" onClick={onCopy}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              {copied ? 'Copied' : 'Copy address'}
            </button>
          </div>
          <p className="sr-only" role="status" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </p>
        </div>
        <div className="sig-grid">
          <a className="sig-cell" href={profile.github} target="_blank" rel="noopener noreferrer">
            <span className="sig-icon">
              <GitHubIcon />
            </span>
            <span>
              <span className="k">GitHub</span>
              <span className="sig-value">{profile.githubHandle}</span>
            </span>
          </a>
          <a className="sig-cell" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <span className="sig-icon">
              <LinkedInIcon />
            </span>
            <span>
              <span className="k">LinkedIn</span>
              <span className="sig-value">{profile.linkedinHandle}</span>
            </span>
          </a>
          <a className="sig-cell" href={`mailto:${profile.email}`}>
            <span className="sig-icon">
              <MailIcon />
            </span>
            <span>
              <span className="k">Email</span>
              <span className="sig-value">{profile.email}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
