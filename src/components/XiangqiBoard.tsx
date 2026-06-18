export function XiangqiBoard({ paths = [] }: { paths?: number[][] }) {
  return (
    <svg viewBox="0 0 400 440" className="h-full w-full" role="img" aria-label="Xiangqi movement diagram">
      <defs>
        <radialGradient id="boardGlow" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#F8F1E7" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="400" height="440" rx="12" fill="#F8F1E7" />
      <rect width="400" height="440" rx="12" fill="url(#boardGlow)" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={`v-${i}`} x1={50 + i * 75} x2={50 + i * 75} y1="45" y2="395" stroke="#B8893A" strokeOpacity=".45" />
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={`h-${i}`} y1={50 + i * 85} y2={50 + i * 85} x1="50" x2="350" stroke="#B8893A" strokeOpacity=".45" />
      ))}
      <rect x="50" y="178" width="300" height="84" fill="#385F50" opacity=".28" />
      <text x="200" y="230" textAnchor="middle" className="fill-[#C3974C] font-serif text-2xl">River</text>
      <circle cx="200" cy="220" r="24" fill="#B92626" stroke="#FFFFFF" strokeOpacity=".85" />
      {paths.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <line x1="200" y1="220" x2={50 + x * 75} y2={50 + y * 85} stroke="#C3974C" strokeWidth="3" strokeDasharray="6 7" />
          <circle cx={50 + x * 75} cy={50 + y * 85} r="13" fill="#C3974C" filter="drop-shadow(0 0 10px rgba(195,151,76,.65))" />
        </g>
      ))}
    </svg>
  );
}
