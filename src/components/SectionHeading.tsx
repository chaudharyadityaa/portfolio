interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  description?: string
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs tracking-widest text-aqua uppercase">
        {index} — {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-lg">{description}</p>}
    </div>
  )
}