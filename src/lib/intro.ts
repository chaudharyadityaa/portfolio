const KEY = 'portfolio:intro-seen'

function shouldPlay(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    if (window.sessionStorage.getItem(KEY)) return false
  } catch {
    // Storage can be blocked; just play the intro.
  }
  return true
}

// Evaluated once when the app loads.
export const playIntro = shouldPlay()

// Total length of the intro animation, in seconds.
export const INTRO_DURATION = 2

export function markIntroSeen() {
  try {
    window.sessionStorage.setItem(KEY, '1')
  } catch {
    // Ignore: the intro may simply play again next time.
  }
}