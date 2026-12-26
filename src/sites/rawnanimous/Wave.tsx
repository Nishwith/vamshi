export default function Wave() {
  return (
    <svg className="wave" aria-hidden viewBox="0 0 900 720" fill="none">
      <defs>
        <linearGradient id="signal" x1="0" x2="1" y1="0" y2=".4">
          <stop stopColor="#4934fc" />
          <stop offset=".48" stopColor="#bb78ff" />
          <stop offset=".72" stopColor="#ffab41" />
          <stop offset="1" stopColor="#ff5c2d" />
        </linearGradient>
      </defs>
      <g stroke="url(#signal)" strokeWidth="1.6">
        {Array.from({ length: 106 }, (_, i) => {
          const t = i / 105;
          return (
            <path
              key={i}
              d={`M-20 ${520 + t * 112} C 230 ${810 - 600 * t}, ${240 + 350 * t} ${-440 + 750 * t}, ${490 + 160 * t} ${288 + 285 * t} S 760 ${-94 + 540 * t}, 940 ${125 + t * 150}`}
            />
          );
        })}
      </g>
    </svg>
  );
}
