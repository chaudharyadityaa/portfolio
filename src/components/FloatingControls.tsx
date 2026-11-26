import { useCallback, useState } from 'react'
import AccentSwitcher from './AccentSwitcher.tsx'
import EffectsToggle from './EffectsToggle.tsx'
import ShortcutsDialog from './ShortcutsDialog.tsx'
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts.ts'

export default function FloatingControls() {
  const [helpOpen, setHelpOpen] = useState(false)
  const toggleHelp = useCallback(() => setHelpOpen((value) => !value), [])
  const closeHelp = useCallback(() => setHelpOpen(false), [])

  useKeyboardShortcuts(toggleHelp)

  return (
    <>
      <div className="fixed bottom-5 left-5 z-40 flex items-center gap-3">
        <AccentSwitcher />
        <EffectsToggle />
        <button
          type="button"
          aria-label="Keyboard shortcuts"
          onClick={toggleHelp}
          className="glass hidden size-10 items-center justify-center rounded-full font-mono text-sm text-mist-100 transition-colors hover:border-volt/50 md:inline-flex"
        >
          ?
        </button>
      </div>
      <ShortcutsDialog open={helpOpen} onClose={closeHelp} />
    </>
  )
}