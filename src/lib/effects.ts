import { useSyncExternalStore } from 'react'

const KEY = 'portfolio:effects'
const listeners = new Set<() => void>()

function readInitial(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const saved = window.localStorage.getItem(KEY)
    if (saved === 'on') return true
    if (saved === 'off') return false
  } catch {
    // Storage can be blocked; fall back to the defaults below.
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const cores = navigator.hardwareConcurrency
  return cores === undefined || cores > 2
}

let enabled = readInitial()

export function setEffects(value: boolean) {
  enabled = value
  try {
    window.localStorage.setItem(KEY, value ? 'on' : 'off')
  } catch {
    // Ignore: the choice just won't be remembered.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useEffectsEnabled(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => enabled,
    () => false,
  )
}