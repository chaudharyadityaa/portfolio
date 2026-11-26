import { useSyncExternalStore } from 'react'

export interface Accent {
  id: string
  label: string
  color: string
}

export const ACCENTS: Accent[] = [
  { id: 'lime', label: 'Lime', color: '#c8ff3d' },
  { id: 'coral', label: 'Coral', color: '#ff7a59' },
  { id: 'sky', label: 'Sky', color: '#5cc8ff' },
  { id: 'pink', label: 'Pink', color: '#ff5fa2' },
]

const KEY = 'portfolio:accent'
const listeners = new Set<() => void>()

function readInitial(): Accent {
  try {
    const saved = window.localStorage.getItem(KEY)
    const found = ACCENTS.find((accent) => accent.id === saved)
    if (found) return found
  } catch {
    // Storage can be blocked; use the default.
  }
  return ACCENTS[0]
}

// Tailwind's colour utilities read this CSS variable, so changing it recolours the whole site.
function apply(accent: Accent) {
  document.documentElement.style.setProperty('--color-volt', accent.color)
}

let current = readInitial()
apply(current)

export function setAccent(id: string) {
  const next = ACCENTS.find((accent) => accent.id === id)
  if (!next) return
  current = next
  apply(next)
  try {
    window.localStorage.setItem(KEY, next.id)
  } catch {
    // Ignore: the choice just won't be remembered.
  }
  listeners.forEach((listener) => listener())
}

export function cycleAccent() {
  const index = ACCENTS.findIndex((accent) => accent.id === current.id)
  setAccent(ACCENTS[(index + 1) % ACCENTS.length].id)
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useAccent(): Accent {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => ACCENTS[0],
  )
}