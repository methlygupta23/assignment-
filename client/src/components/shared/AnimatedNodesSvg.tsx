export function AnimatedNodesSvg({ className = 'w-48 h-40 text-foreground' }: { className?: string }) {
  const outerAngles = [0, 60, 120, 180, 240, 300];
  const radius = 48;
  const cx = 96;
  const cy = 80;

  return (
    <svg
      viewBox="0 0 192 160"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx={cx}
        cy={cy}
        r="20"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      >
        <animate attributeName="r" values="20;60" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0" dur="2.4s" repeatCount="indefinite" />
      </circle>

      {outerAngles.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const x = cx + Math.cos(rad) * radius;
        const y = cy + Math.sin(rad) * radius;
        const begin = `${(idx * 0.3).toFixed(1)}s`;

        return (
          <g key={deg}>
            <line
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.3"
            >
              <animate
                attributeName="opacity"
                values="0.3;0.8;0.3"
                dur="2s"
                begin={begin}
                repeatCount="indefinite"
              />
            </line>
            <circle cx={x} cy={y} r="6" fill="currentColor" opacity="0.85">
              <animate
                attributeName="r"
                values="6;8;6"
                dur="2s"
                begin={begin}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        );
      })}

      <circle cx={cx} cy={cy} r="12" fill="currentColor">
        <animate attributeName="r" values="12;14;12" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function EmptyNodesSvg({ className = 'w-48 h-40 text-foreground' }: { className?: string }) {
  return (
    <svg viewBox="0 0 192 160" fill="none" aria-hidden="true" className={className}>
      <rect x="36" y="28" width="120" height="104" rx="8" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
      <line x1="56" y1="58" x2="136" y2="58" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      <line x1="56" y1="78" x2="120" y2="78" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      <line x1="56" y1="98" x2="104" y2="98" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      <circle cx="144" cy="112" r="10" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1">
        <animate attributeName="r" values="10;13;10" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="144" cy="112" r="3" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function StepInputSvg() {
  const rows = [34, 52, 70, 88, 106];
  return (
    <svg viewBox="0 0 192 160" fill="none" aria-hidden="true" className="w-48 h-40 text-foreground">
      {rows.map((y, idx) => (
        <g key={y}>
          <rect x="24" y={y} width="64" height="10" rx="2" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          <rect x="100" y={y} width="68" height="10" rx="2" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="30" y1={y + 5} x2="80" y2={y + 5} stroke="currentColor" strokeOpacity="0.25" strokeWidth="1">
            <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2.4s" begin={`${idx * 0.25}s`} repeatCount="indefinite" />
          </line>
        </g>
      ))}
    </svg>
  );
}

export function StepReadSvg() {
  return (
    <svg viewBox="0 0 192 160" fill="none" aria-hidden="true" className="w-48 h-40 text-foreground">
      <circle cx="96" cy="80" r="46" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
      <circle cx="96" cy="80" r="28" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="32" y1="80" x2="160" y2="80" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1">
        <animate attributeName="y1" values="46;114;46" dur="3.6s" repeatCount="indefinite" />
        <animate attributeName="y2" values="46;114;46" dur="3.6s" repeatCount="indefinite" />
      </line>
      <circle cx="96" cy="80" r="7" fill="currentColor">
        <animate attributeName="r" values="7;9;7" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function StepDistillSvg() {
  const starts = [28, 54, 80, 106, 132];
  return (
    <svg viewBox="0 0 192 160" fill="none" aria-hidden="true" className="w-48 h-40 text-foreground">
      {starts.map((y, idx) => (
        <line
          key={y}
          x1="28"
          y1={y}
          x2="132"
          y2="80"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="1"
        >
          <animate
            attributeName="stroke-opacity"
            values="0.15;0.75;0.15"
            dur="2.2s"
            begin={`${idx * 0.2}s`}
            repeatCount="indefinite"
          />
        </line>
      ))}
      <circle cx="144" cy="80" r="16" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="144" cy="80" r="6" fill="currentColor">
        <animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function StepHistorySvg() {
  const cards = [28, 62, 96];
  return (
    <svg viewBox="0 0 192 160" fill="none" aria-hidden="true" className="w-48 h-40 text-foreground">
      {cards.map((y, idx) => (
        <g key={y}>
          <rect x="36" y={y} width="120" height="24" rx="4" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="48" cy={y + 12} r="3" fill="currentColor" opacity="0.6">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" begin={`${idx * 0.4}s`} repeatCount="indefinite" />
          </circle>
          <line x1="60" y1={y + 12} x2="140" y2={y + 12} stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}
