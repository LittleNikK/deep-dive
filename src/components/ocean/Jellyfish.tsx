type Props = { glow?: boolean; className?: string; title?: string };

/** Custom flat-cute jellyfish mascot: "Blip". */
export function Jellyfish({ glow = false, className, title = "Blip the jellyfish" }: Props) {
  return (
    <svg
      viewBox="0 0 120 170"
      role="img"
      aria-label={title}
      className={className}
      style={glow ? { filter: "drop-shadow(0 0 22px rgba(140,240,255,0.75))" } : undefined}
    >
      <title>{title}</title>
      <defs>
        <radialGradient id="bell" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor={glow ? "#d9fbff" : "#fff3fb"} />
          <stop offset="55%" stopColor={glow ? "#79e7ff" : "#ffb9e3"} />
          <stop offset="100%" stopColor={glow ? "#8d6bff" : "#f083c7"} />
        </radialGradient>
      </defs>
      <g>
        <path
          d="M8 66C8 33 31 10 60 10s52 23 52 56c0 9-6 12-14 9-7-3-11 3-19 3s-11-6-19-6-11 6-19 6-13-6-19-3C14 78 8 75 8 66Z"
          fill="url(#bell)"
        />
        <ellipse cx="43" cy="26" rx="10" ry="7" fill="#ffffff" opacity="0.55" />
        <circle cx="45" cy="55" r="5.4" fill="#2b2050" />
        <circle cx="75" cy="55" r="5.4" fill="#2b2050" />
        <circle cx="46.8" cy="53" r="1.8" fill="#fff" />
        <circle cx="76.8" cy="53" r="1.8" fill="#fff" />
        <path d="M54 66q6 6 12 0" stroke="#2b2050" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="33" cy="63" r="4" fill="#ff9ec9" opacity="0.7" />
        <circle cx="87" cy="63" r="4" fill="#ff9ec9" opacity="0.7" />
        {[22, 38, 54, 70, 86, 98].map((x, i) => (
          <path
            key={x}
            d={`M${x} 78 q ${i % 2 ? 10 : -10} 22 ${i % 2 ? -4 : 4} 40 q ${i % 2 ? -9 : 9} 20 ${i % 2 ? 5 : -5} 34`}
            stroke={glow ? "#8ef0ff" : "#ffa8d8"}
            strokeWidth={i % 2 ? 4 : 5}
            strokeLinecap="round"
            fill="none"
            opacity={0.9}
            style={{
              transformOrigin: `${x}px 78px`,
              animation: `current-sway ${5 + i * 0.6}s ease-in-out infinite`,
            }}
          />
        ))}
      </g>
    </svg>
  );
}