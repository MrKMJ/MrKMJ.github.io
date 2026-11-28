import { stats } from '../data/profile';

export default function Stats() {
  return (
    <div className="wrap stats-wrap">
      <ul className="stats">
        {stats.map((s) => (
          <li className="stat" key={s.label}>
            <span className="stat-value display">{s.value}</span>
            <span className="stat-label">{s.label}</span>
            <span className="stat-detail">{s.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
