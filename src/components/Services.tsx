import { services } from '../data/profile';
import type { IconKey } from '../data/profile';
import { ChatIcon, LayoutIcon, ServerIcon, ShieldCheckIcon } from './Icons';

const icons: Record<IconKey, () => React.JSX.Element> = {
  chat: () => <ChatIcon />,
  layout: () => <LayoutIcon />,
  shield: () => <ShieldCheckIcon />,
  server: () => <ServerIcon />,
};

export default function Services() {
  return (
    <section id="services" className="alt">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">What I do</p>
          <h2 className="display">From model to interface</h2>
        </div>
        <ul className="services-grid">
          {services.map((s) => (
            <li className="service-card" key={s.title}>
              <span className="service-icon">{icons[s.icon]()}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
