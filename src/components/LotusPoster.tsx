interface LotusPosterProps {
  className?: string;
  bloom?: number; // 0 = bud, 1 = open
}

export function LotusPoster({ className = '', bloom = 0.75 }: LotusPosterProps) {
  const spread = Math.max(0.2, Math.min(1, bloom));
  const outerAngle = 22 + spread * 46;
  const midAngle = 12 + spread * 30;
  const innerAngle = 6 + spread * 16;

  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-label="Minimalist Lotus Blush flower with Brass core"
      fill="none"
    >
      {/* Subtle concentric ripple rings */}
      <circle
        cx="160"
        cy="176"
        r={72 + spread * 38}
        stroke="#EFC9C3"
        strokeOpacity={0.14 + spread * 0.08}
        strokeWidth="1"
      />
      <circle
        cx="160"
        cy="176"
        r={96 + spread * 48}
        stroke="#E6EEE9"
        strokeOpacity={0.08 + spread * 0.06}
        strokeWidth="1"
      />

      {/* Outer petals */}
      <g transform="translate(160 218)">
        <path
          d="M0 0 C-26 -38 -24 -94 0 -122 C24 -94 26 -38 0 0 Z"
          fill="#EFC9C3"
          fillOpacity="0.48"
          transform={`rotate(${-outerAngle})`}
        />
        <path
          d="M0 0 C-26 -38 -24 -94 0 -122 C24 -94 26 -38 0 0 Z"
          fill="#EFC9C3"
          fillOpacity="0.48"
          transform={`rotate(${outerAngle})`}
        />
        {/* Mid petals */}
        <path
          d="M0 0 C-28 -40 -26 -98 0 -130 C26 -98 28 -40 0 0 Z"
          fill="#EFC9C3"
          fillOpacity="0.72"
          transform={`rotate(${-midAngle})`}
        />
        <path
          d="M0 0 C-28 -40 -26 -98 0 -130 C26 -98 28 -40 0 0 Z"
          fill="#EFC9C3"
          fillOpacity="0.72"
          transform={`rotate(${midAngle})`}
        />
        {/* Inner petals */}
        <path
          d="M0 0 C-24 -38 -22 -92 0 -124 C22 -92 24 -38 0 0 Z"
          fill="#F4D8D3"
          fillOpacity="0.9"
          transform={`rotate(${-innerAngle})`}
        />
        <path
          d="M0 0 C-24 -38 -22 -92 0 -124 C22 -92 24 -38 0 0 Z"
          fill="#F4D8D3"
          fillOpacity="0.9"
          transform={`rotate(${innerAngle})`}
        />
        {/* Center petal */}
        <path
          d="M0 0 C-22 -42 -20 -104 0 -138 C20 -104 22 -42 0 0 Z"
          fill="#EFC9C3"
        />
        {/* Brass core */}
        <circle cx="0" cy="-34" r="10" fill="#B68A4C" fillOpacity="0.95" />
        <circle cx="0" cy="-34" r="16" stroke="#B68A4C" strokeOpacity="0.45" strokeWidth="1" />
      </g>
    </svg>
  );
}
