import { skills } from '../data/profile';

export default function Skills() {
  return (
    <section id="skills" className="alt">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">What I work with</p>
          <h2 className="display">Skills</h2>
        </div>
        <div className="skill-grid">
          {skills.map((s) => (
            <div className={`skill-card skill-card--${s.accent}`} key={s.category}>
              <h3>{s.category}</h3>
              <ul className="skill-tags">
                {s.items.map((item) => (
                  <li className="skill-tag" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
