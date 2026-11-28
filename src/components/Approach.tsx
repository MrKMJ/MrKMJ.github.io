import { principles } from '../data/profile';

export default function Approach() {
  return (
    <section id="approach">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">How I work</p>
          <h2 className="display">Principles I build by</h2>
        </div>
        <ul className="approach-grid">
          {principles.map((p) => (
            <li className="approach-card" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <p className="seen-in">
                <span>Seen in</span> {p.seenIn}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
