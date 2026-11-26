import type Lenis from 'lenis'

let lenis: Lenis | null = null

export function registerLenis(instance: Lenis | null) {
  lenis = instance
}

export function scrollToTarget(target: HTMLElement) {
  if (lenis) {
    lenis.scrollTo(target, { offset: -72, duration: 1.4 })
  } else {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}