type ConfettiProps = {
  viewBox?: string;
  style?: React.CSSProperties;
};

// Scattered outlined-diamond pattern used as decorative texture on the
// coral accent surfaces (hero, contact banner).
export default function Confetti({ viewBox = '0 0 1000 500', style }: ConfettiProps) {
  const diamonds: Array<[number, number, number, number]> = [
    [73, 73, 26, 0.55],
    [158, 228, 16, 0.4],
    [277, 57, 34, 0.35],
    [50, 340, 20, 0.45],
    [349, 159, 18, 0.5],
    [715, 85, 30, 0.4],
    [831, 211, 22, 0.5],
    [908, 68, 16, 0.4],
    [633, 313, 26, 0.35],
    [950, 340, 20, 0.5],
    [489, 39, 18, 0.4],
    [782, 412, 24, 0.4],
    [130, 430, 20, 0.35],
    [448, 388, 16, 0.45],
  ];

  return (
    <svg
      className="confetti"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={style}
    >
      <g fill="none" stroke="#ffffff" strokeWidth="2.5">
        {diamonds.map(([cx, cy, size, opacity], i) => (
          <rect
            key={i}
            x={cx - size / 2}
            y={cy - size / 2}
            width={size}
            height={size}
            transform={`rotate(45 ${cx} ${cy})`}
            opacity={opacity}
          />
        ))}
      </g>
    </svg>
  );
}
