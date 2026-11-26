import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'

interface CopyButtonProps {
  value: string
  label: string
}

export default function CopyButton({ value, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Copy ${label}`}
      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-mist-100 transition-colors hover:border-volt/50 hover:text-volt"
    >
      {copied ? (
        <Check size={14} aria-hidden="true" className="text-volt" />
      ) : (
        <Copy size={14} aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? 'Copied!' : 'Copy'}</span>
    </button>
  )
}