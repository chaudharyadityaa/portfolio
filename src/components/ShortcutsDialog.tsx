import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

interface ShortcutsDialogProps {
  open: boolean
  onClose: () => void
}

const rows: [string, string][] = [
  ['1 – 6', 'Jump to Home, About, Experience, Skills, Projects or Contact'],
  ['T', 'Turn the 3D effects on or off'],
  ['C', 'Change the accent colour'],
  ['?', 'Show or hide this list'],
  ['Esc', 'Close this window'],
]

export default function ShortcutsDialog({ open, onClose }: ShortcutsDialogProps) {
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    closeButton.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      // Only one control in this dialog, so keep keyboard focus on it.
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center bg-ink-950/70 p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-title"
        onClick={(event) => event.stopPropagation()}
        className="glass w-full max-w-md rounded-2xl p-6"
      >
        <div className="flex items-center justify-between">
          <h2 id="shortcuts-title" className="text-xl font-bold">
            Keyboard shortcuts
          </h2>
          <button
            ref={closeButton}
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full text-mist-300 transition-colors hover:text-volt"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <dl className="mt-5 space-y-3">
          {rows.map(([keys, label]) => (
            <div key={keys} className="flex items-start gap-4">
              <dt className="w-16 shrink-0">
                <kbd className="rounded-md border border-white/15 bg-white/5 px-2 py-1 font-mono text-xs text-mist-100">
                  {keys}
                </kbd>
              </dt>
              <dd className="text-sm leading-relaxed">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}