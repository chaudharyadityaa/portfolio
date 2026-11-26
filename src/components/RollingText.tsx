interface RollingTextProps {
  text: string
  className?: string
  /** Keep the label colour on hover (for buttons that already have a background). */
  keepColor?: boolean
}

const EASE = 'ease-[cubic-bezier(0.76,0,0.24,1)]'

/** Put the `group/roll` class on the parent link or button. */
export default function RollingText({ text, className = '', keepColor = false }: RollingTextProps) {
  const chars = Array.from(text)

  return (
    <span className={`relative inline-block overflow-hidden align-bottom leading-[1.25] ${className}`}>
      <span className="sr-only">{text}</span>

      <span aria-hidden="true" className="block whitespace-pre">
        {chars.map((char, i) => (
          <span
            key={i}
            style={{ transitionDelay: `${i * 22}ms` }}
            className={`inline-block transition-transform duration-500 ${EASE} group-hover/roll:-translate-y-[120%] group-focus-visible/roll:-translate-y-[120%]`}
          >
            {char === ' ' ? '\u00a0' : char}
          </span>
        ))}
      </span>

      <span
        aria-hidden="true"
        className={`absolute inset-0 block whitespace-pre ${keepColor ? '' : 'text-volt'}`}
      >
        {chars.map((char, i) => (
          <span
            key={i}
            style={{ transitionDelay: `${i * 22}ms` }}
            className={`inline-block translate-y-[120%] transition-transform duration-500 ${EASE} group-hover/roll:translate-y-0 group-focus-visible/roll:translate-y-0`}
          >
            {char === ' ' ? '\u00a0' : char}
          </span>
        ))}
      </span>
    </span>
  )
}