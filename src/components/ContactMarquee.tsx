const phrases = ["Let's talk", 'Open to work', 'Full-stack', 'Software developer', 'Data analyst', 'Say hello']

interface RowProps {
  reverse?: boolean
  outline?: boolean
}

function Row({ reverse = false, outline = false }: RowProps) {
  const half = (
    <div className="flex shrink-0 items-center">
      {phrases.map((phrase) => (
        <span key={phrase} className="flex items-center pr-8">
          <span
            className="font-display text-5xl font-extrabold uppercase sm:text-7xl"
            style={
              outline
                ? { color: 'transparent', WebkitTextStroke: '1.5px rgba(180, 187, 208, 0.55)' }
                : undefined
            }
          >
            {phrase}
          </span>
          <span className="pl-8 text-3xl text-volt">✦</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className="marquee overflow-hidden">
      <div className={`marquee-track ${reverse ? 'marquee-rev' : ''}`}>
        {half}
        {half}
      </div>
    </div>
  )
}

export default function ContactMarquee() {
  return (
    <div aria-hidden="true" className="space-y-3 overflow-hidden py-10">
      <Row />
      <Row reverse outline />
    </div>
  )
}