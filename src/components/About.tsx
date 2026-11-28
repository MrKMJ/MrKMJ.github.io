import { about } from '../data/profile';

export default function About() {
  return (
    <section id="about">
      <div className="wrap about-grid">
        <div>
          <p className="eyebrow">About</p>
          <h2 className="display about-title">{about.heading}</h2>
          <p>{about.paragraph}</p>
        </div>
        <div className="spec-grid">
          {about.specs.map((s) => (
            <div className="spec-card" key={s.k}>
              <span className="k">{s.k}</span>
              <span className="v">{s.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
