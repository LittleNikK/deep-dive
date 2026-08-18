type FishProps = { className?: string; body?: string; fin?: string; label: string };

export function Fish({ className, body = "#ffb27a", fin = "#ff8f5c", label }: FishProps) {
  return (
    <svg viewBox="0 0 120 70" role="img" aria-label={label} className={className}>
      <title>{label}</title>
      <path d="M104 35c0 12-19 24-42 24S18 47 18 35 39 11 62 11s42 12 42 24Z" fill={body} />
      <path d="M18 35 2 16v38l16-19Z" fill={fin} />
      <path d="M62 11q6 -10 16 -6 -4 8 -10 12Z" fill={fin} />
      <circle cx="88" cy="30" r="5" fill="#fff" />
      <circle cx="89" cy="30" r="2.6" fill="#2b2050" />
      <path d="M70 24q10 8 0 20" stroke={fin} strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Crab({ className, label = "A little crab" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 120 80" role="img" aria-label={label} className={className}>
      <title>{label}</title>
      <ellipse cx="60" cy="46" rx="34" ry="22" fill="#ff7d6b" />
      <circle cx="48" cy="40" r="5" fill="#fff" />
      <circle cx="72" cy="40" r="5" fill="#fff" />
      <circle cx="48" cy="40" r="2.5" fill="#3a1d2a" />
      <circle cx="72" cy="40" r="2.5" fill="#3a1d2a" />
      <path d="M52 54q8 6 16 0" stroke="#3a1d2a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M26 40 10 26q8-8 16 2" fill="#ff6a55" />
      <path d="M94 40 110 26q-8-8-16 2" fill="#ff6a55" />
      {[34, 48, 72, 86].map((x) => (
        <path key={x} d={`M${x} 64 l${x < 60 ? -8 : 8} 12`} stroke="#ff6a55" strokeWidth="5" strokeLinecap="round" />
      ))}
    </svg>
  );
}

export function Coral({ className, color = "#ffb3c7", label }: { className?: string; color?: string; label: string }) {
  return (
    <svg viewBox="0 0 120 140" role="img" aria-label={label} className={className}>
      <title>{label}</title>
      <path
        d="M60 138V80m0 0L34 52m26 28 26-30M34 52 24 20M34 52 46 26m40 22 12-28M86 50 74 24"
        stroke={color}
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="24" cy="18" r="9" fill={color} />
      <circle cx="46" cy="24" r="8" fill={color} />
      <circle cx="98" cy="20" r="9" fill={color} />
      <circle cx="74" cy="22" r="8" fill={color} />
    </svg>
  );
}

export function Anemone({ className, open = true, label }: { className?: string; open?: boolean; label: string }) {
  return (
    <svg viewBox="0 0 140 120" role="img" aria-label={label} className={className}>
      <title>{label}</title>
      <g style={{ transformOrigin: "70px 110px", transform: `scale(${open ? 1 : 0.45})`, transition: "transform 1.4s cubic-bezier(.2,.9,.2,1)" }}>
        {Array.from({ length: 11 }).map((_, i) => {
          const a = -160 + i * 14;
          return (
            <path
              key={i}
              d={`M70 108 q ${Math.cos((a * Math.PI) / 180) * 40} ${Math.sin((a * Math.PI) / 180) * 40} ${Math.cos((a * Math.PI) / 180) * 52} ${Math.sin((a * Math.PI) / 180) * 58}`}
              stroke="#d79bff"
              strokeWidth="9"
              strokeLinecap="round"
              fill="none"
              style={{ transformOrigin: "70px 108px", animation: `current-sway ${4 + (i % 4)}s ease-in-out infinite` }}
            />
          );
        })}
      </g>
      <ellipse cx="70" cy="112" rx="30" ry="12" fill="#b877e6" />
    </svg>
  );
}

export function Octopus({ className, label = "A shy octopus" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 140 130" role="img" aria-label={label} className={className}>
      <title>{label}</title>
      <path d="M22 70c0-28 21-48 48-48s48 20 48 48c0 16-8 22-16 18s-12 6-20 6-12-8-20-8-12 8-20 6-20-6-20-22Z" fill="#c58cff" />
      <circle cx="56" cy="60" r="7" fill="#fff" />
      <circle cx="84" cy="60" r="7" fill="#fff" />
      <circle cx="57" cy="61" r="3.4" fill="#33204d" />
      <circle cx="85" cy="61" r="3.4" fill="#33204d" />
      <path d="M62 76q8 7 16 0" stroke="#33204d" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      {[30, 50, 70, 90, 110].map((x, i) => (
        <path
          key={x}
          d={`M${x} 96 q ${i % 2 ? 12 : -12} 16 ${i % 2 ? -6 : 6} 28`}
          stroke="#b06fff"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          style={{ transformOrigin: `${x}px 96px`, animation: `current-sway ${4 + i * 0.4}s ease-in-out infinite` }}
        />
      ))}
    </svg>
  );
}

export function Ray({ className, label = "A distant manta ray" }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 220 110" role="img" aria-label={label} className={className}>
      <title>{label}</title>
      <path d="M110 18c26 0 46 16 74 30 14 7 16 16-4 16-22 0-40-6-70-6s-48 6-70 6c-20 0-18-9-4-16C64 34 84 18 110 18Z" fill="currentColor" />
      <path d="M104 60h12l6 44c0 6-8 6-9 0l-9-44Z" fill="currentColor" />
    </svg>
  );
}

export function TreasureChest({ className, open = false }: { className?: string; open?: boolean }) {
  return (
    <svg viewBox="0 0 140 110" role="img" aria-label="A hidden treasure chest" className={className}>
      <title>A hidden treasure chest</title>
      <rect x="18" y="52" width="104" height="46" rx="8" fill="#8a5a35" />
      <g style={{ transformOrigin: "70px 54px", transform: `rotate(${open ? -34 : 0}deg)`, transition: "transform .9s cubic-bezier(.2,.9,.2,1)" }}>
        <path d="M18 54c0-18 14-30 52-30s52 12 52 30H18Z" fill="#a76d3f" />
        <rect x="18" y="46" width="104" height="10" fill="#f0c96b" />
      </g>
      <rect x="62" y="56" width="16" height="20" rx="4" fill="#f0c96b" />
      {open && (
        <g>
          <circle cx="52" cy="46" r="7" fill="#ffe9a8" opacity="0.9" />
          <circle cx="88" cy="42" r="6" fill="#bff3ff" opacity="0.9" />
          <circle cx="70" cy="36" r="5" fill="#ffd2f0" opacity="0.9" />
        </g>
      )}
    </svg>
  );
}