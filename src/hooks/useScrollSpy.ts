import { useEffect, useState } from 'react';

// Returns the id of the section currently crossing the middle of the viewport.
export function useScrollSpy(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          // Clear only if this section is still the active one, so a section
          // entering in the same batch is never wiped out by one leaving.
          else setActive((current) => (current === id ? null : current));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // The id list is static for this page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return active;
}
