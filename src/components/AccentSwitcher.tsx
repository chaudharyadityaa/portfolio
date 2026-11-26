import { useEffect, useRef, useState } from 'react'
import { Palette } from 'lucide-react'
import { ACCENTS, setAccent, useAccent } from '../lib/accent.ts'

export default function AccentSwitcher() {
  const accent = useAccent()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (root.current && !root.current.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Choose accent colour"
        onClick={() => setOpen((value) => !value)}
        className="glass inline-flex size-10 items-center justify-center rounded-full text-mist-100 transition-colors hover:border-volt/50"
      >
        <Palette size={16} aria-hidden="true" />
      </button>

      {open && (
        <div
          role="radiogroup"
          aria-label="Accent colour"
          className="glass absolute bottom-full left-0 mb-3 flex gap-2 rounded-full p-2"
        >
          {ACCENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={item.id === accent.id}
              aria-label={item.label}
              onClick={() => setAccent(item.id)}
              style={{ backgroundColor: item.color }}
              className={`size-7 rounded-full ring-offset-2 ring-offset-ink-900 transition-shadow hover:ring-2 hover:ring-white/60 ${
                item.id === accent.id ? 'ring-2 ring-white' : ''
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}