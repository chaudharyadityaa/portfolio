interface ServiceNode {
  label: string
  x: number
  y: number
}

const services: ServiceNode[] = [
  { label: 'Auth', x: 110, y: 85 },
  { label: 'Users', x: 110, y: 275 },
  { label: 'Recharge', x: 320, y: 48 },
  { label: 'Payments', x: 530, y: 85 },
  { label: 'Notify', x: 530, y: 275 },
  { label: 'Plans', x: 320, y: 312 },
]

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace"

export default function MicroservicesArt() {
  return (
    <svg viewBox="0 0 640 360" aria-hidden="true" className="block aspect-video w-full">
      <defs>
        <linearGradient id="ms-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b0d15" />
          <stop offset="100%" stopColor="#12151f" />
        </linearGradient>
        <radialGradient id="ms-glow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#8c7dff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#8c7dff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="360" fill="url(#ms-bg)" />
      <circle cx="320" cy="180" r="170" fill="url(#ms-glow)" />

      <text x="16" y="26" fill="#7b8399" fontSize="10" fontFamily={MONO}>
        Eureka · Config Server · PostgreSQL per service
      </text>

      {services.map((service) => (
        <line
          key={`line-${service.label}`}
          x1="320"
          y1="180"
          x2={service.x}
          y2={service.y}
          stroke="#3ee6d0"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
      ))}

      {services.map((service) => (
        <g key={service.label}>
          <rect
            x={service.x - 52}
            y={service.y - 18}
            width="104"
            height="36"
            rx="10"
            fill="#12151f"
            stroke="#3ee6d0"
            strokeOpacity="0.7"
          />
          <text
            x={service.x}
            y={service.y + 4}
            textAnchor="middle"
            fill="#eef1f8"
            fontSize="13"
            fontFamily={MONO}
          >
            {service.label}
          </text>
        </g>
      ))}

      <circle
        cx="320"
        cy="180"
        r="46"
        fillOpacity="0.15"
        style={{ fill: 'var(--color-volt)' }}
        className="motion-safe:animate-pulse"
      />
      <circle cx="320" cy="180" r="33" style={{ fill: 'var(--color-volt)' }} />
      <text x="320" y="177" textAnchor="middle" fill="#07080d" fontSize="11" fontWeight="700" fontFamily={MONO}>
        API
      </text>
      <text x="320" y="191" textAnchor="middle" fill="#07080d" fontSize="11" fontWeight="700" fontFamily={MONO}>
        Gateway
      </text>
    </svg>
  )
}