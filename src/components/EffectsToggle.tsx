import { Sparkles } from 'lucide-react'
import { setEffects, useEffectsEnabled } from '../lib/effects.ts'

export default function EffectsToggle() {
  const enabled = useEffectsEnabled()

  return (
    <button
      type="button"
      aria-pressed={enabled}
      onClick={() => setEffects(!enabled)}
      className="glass fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-mist-100 transition-colors hover:border-volt/50 md:inline-flex"
    >
      <Sparkles size={14} aria-hidden="true" className={enabled ? 'text-volt' : 'text-mist-500'} />
      3D effects: {enabled ? 'on' : 'off'}
    </button>
  )
}