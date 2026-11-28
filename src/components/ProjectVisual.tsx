import type { ProjectVisual as Visual } from '../data/profile';
import { CheckIcon } from './Icons';

// Illustrative hourly load profile (not real data) — one bar per hour, with
// the evening peak called out, echoing the app's load-scheduling chart.
const HOURLY_LOAD = [20, 16, 14, 14, 16, 22, 34, 40, 32, 26, 24, 28, 30, 26, 24, 28, 38, 56, 66, 72, 56, 40, 28, 22];
const PEAK = HOURLY_LOAD.indexOf(Math.max(...HOURLY_LOAD));

// Decorative audio waveform for the voice-agent card.
const WAVE = Array.from({ length: 26 }, (_, i) => Math.round(6 + Math.abs(Math.sin(i * 0.85)) * 20 + (i % 3) * 3));

// Illustrative light curve: flat signal, a transit dip, and noisy samples.
const CURVE_X = Array.from({ length: 41 }, (_, i) => i * 6);
function curveY(x: number): number {
  const start = 92;
  const end = 148;
  const dip = x > start && x < end ? 32 * (0.5 - 0.5 * Math.cos((2 * Math.PI * (x - start)) / (end - start))) : 0;
  return 30 + dip;
}
const CURVE_PATH = Array.from({ length: 61 }, (_, i) => i * 4)
  .map((x, i) => `${i === 0 ? 'M' : 'L'}${x} ${curveY(x).toFixed(1)}`)
  .join(' ');

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mini-window">
      <div className="mini-bar">
        <span className="win-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mini-title">{title}</span>
      </div>
      <div className="mini-body">{children}</div>
    </div>
  );
}

function LoadChart() {
  return (
    <Window title="Hourly load">
      <svg viewBox="0 0 240 104" className="load-chart" role="presentation">
        <line x1="0" y1="92.5" x2="240" y2="92.5" className="load-axis" />
        {HOURLY_LOAD.map((h, i) => (
          <rect
            key={i}
            x={i * 10 + 1.5}
            y={92 - h}
            width="7"
            height={h}
            rx="2"
            className={i === PEAK ? 'load-bar load-bar--peak' : 'load-bar'}
          />
        ))}
        <text x={PEAK * 10 + 5} y={92 - HOURLY_LOAD[PEAK] - 6} textAnchor="middle" className="load-label">
          Peak
        </text>
      </svg>
    </Window>
  );
}

function Ledger() {
  const rows = [
    { account: 'Inventory', side: 'Dr', width: 78 },
    { account: 'Accounts payable', side: 'Cr', width: 78 },
    { account: 'Sales revenue', side: 'Cr', width: 46 },
  ];
  return (
    <Window title="General ledger">
      <ul className="ledger">
        {rows.map((r) => (
          <li key={r.account}>
            <span className="ledger-account">{r.account}</span>
            <span className="ledger-side">{r.side}</span>
            <span className="ledger-bar">
              <i style={{ width: `${r.width}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <div className="ai-note">
        <span className="ai-chip">AI</span>
        <span>Suggests a reorder</span>
        <span className="approval">Needs approval</span>
      </div>
    </Window>
  );
}

function Chat() {
  return (
    <Window title="Teaching assistant">
      <div className="chat">
        <p className="bubble bubble--user">Why does ice float on water?</p>
        <p className="bubble bubble--bot">Ice is less dense than liquid water, so it rises to the top.</p>
        <p className="bubble bubble--bot typing" aria-hidden="true">
          <i />
          <i />
          <i />
        </p>
      </div>
    </Window>
  );
}

function Voice() {
  return (
    <Window title="Incoming call">
      <svg viewBox="0 0 234 36" className="wave" role="presentation">
        {WAVE.map((h, i) => (
          <rect key={i} x={i * 9} y={18 - h / 2} width="5" height={h} rx="2.5" />
        ))}
      </svg>
      <ul className="fields">
        {['Name', 'Date of birth', 'Phone'].map((f) => (
          <li key={f}>
            <CheckIcon size={12} />
            {f}
          </li>
        ))}
      </ul>
    </Window>
  );
}

function Curve() {
  return (
    <Window title="Transit signal">
      <svg viewBox="0 0 240 92" className="curve" role="presentation">
        <line x1="0" y1="80.5" x2="240" y2="80.5" className="load-axis" />
        {CURVE_X.map((x, i) => (
          <circle key={x} cx={x} cy={curveY(x) + (((i * 37) % 11) - 5) * 0.7} r="1.5" className="curve-dot" />
        ))}
        <path d={CURVE_PATH} className="curve-line" />
        <text x="120" y="76" textAnchor="middle" className="load-label">
          Transit
        </text>
      </svg>
    </Window>
  );
}

function Finance() {
  const rows = [
    { name: 'Apple', value: '25.3%', width: 74 },
    { name: 'Microsoft', value: '34.1%', width: 100 },
  ];
  return (
    <Window title="10-K analysis">
      <ul className="ledger fin">
        {rows.map((r) => (
          <li key={r.name}>
            <span className="ledger-account">{r.name}</span>
            <span className="ledger-side">{r.value}</span>
            <span className="ledger-bar">
              <i style={{ width: `${r.width}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <div className="chat fin-chat">
        <p className="bubble bubble--bot">Apple's FY2023 net margin was 25.3%.</p>
      </div>
    </Window>
  );
}

export default function ProjectVisual({ kind }: { kind: Visual }) {
  switch (kind) {
    case 'load':
      return <LoadChart />;
    case 'ledger':
      return <Ledger />;
    case 'chat':
      return <Chat />;
    case 'voice':
      return <Voice />;
    case 'curve':
      return <Curve />;
    case 'finance':
      return <Finance />;
  }
}
