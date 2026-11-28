import type { IssuerKey } from '../data/profile';
import { COURSERA_PATH, issuers } from '../data/issuers';

// Official logos can be dropped into src/assets/logos/ and named after the
// issuer key (e.g. pwc.svg, hpe.png). Any file found there replaces the
// fallback tile automatically.
const dropIns = import.meta.glob<string>('../assets/logos/*.{svg,png,webp,jpg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

function dropInFor(key: IssuerKey): string | undefined {
  for (const [path, url] of Object.entries(dropIns)) {
    const file = path.split('/').pop()?.replace(/\.[^.]+$/, '');
    if (file === key) return url;
  }
  return undefined;
}

export default function IssuerLogo({ issuer }: { issuer: IssuerKey }) {
  const info = issuers[issuer];
  const src = dropInFor(issuer);

  if (src) {
    return (
      <span className="logo-tile logo-tile--img">
        <img src={src} alt="" loading="lazy" />
      </span>
    );
  }

  return (
    <span className="logo-tile" style={{ background: info.bg, color: info.fg }} aria-hidden="true">
      {info.glyph ? (
        <svg viewBox="0 0 24 24" width="62%" height="62%" fill="currentColor">
          <path d={info.glyph} />
        </svg>
      ) : (
        info.text
      )}
    </span>
  );
}

// Small platform mark shown next to the platform name.
export function PlatformMark({ platform }: { platform: string }) {
  if (!platform.toLowerCase().includes('coursera')) return null;
  return (
    <svg className="platform-mark" viewBox="0 0 24 24" width="14" height="14" fill="#0056d2" aria-hidden="true">
      <path d={COURSERA_PATH} />
    </svg>
  );
}
