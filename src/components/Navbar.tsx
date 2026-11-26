import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '../data/profile.ts'
import RollingText from './RollingText.tsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid
          ? 'border-white/10 bg-ink-950/80 backdrop-blur-lg'
          : 'border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5"
      >
        <a
          href="#home"
          className="group/roll shrink-0 font-display text-2xl font-extrabold tracking-tight text-mist-100"
        >
          <RollingText text="<AC/>" />
        </a>

        <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navItems.map((item) => (
            <li key={item.href} className="relative">
              <a
                href={item.href}
                aria-current={active === item.href ? 'true' : undefined}
                className="group/roll font-display text-base font-extrabold tracking-wide text-mist-100 uppercase xl:text-lg"
              >
                <RollingText text={item.label} />
              </a>
              <span
                aria-hidden="true"
                className={`absolute -bottom-2 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-volt transition-all duration-300 ${
                  active === item.href ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}
              />
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="group/roll hidden shrink-0 rounded-full bg-volt px-5 py-2.5 font-display text-sm font-extrabold tracking-wide whitespace-nowrap text-ink-950 uppercase hover:shadow-[0_0_30px_-4px_var(--color-volt)] lg:inline-block xl:px-6 xl:py-3 xl:text-base"
        >
          <RollingText text="Let's talk" keepColor />
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg text-mist-100 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 px-5 pb-6 lg:hidden">
          <ul className="flex flex-col gap-1 pt-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 font-display text-3xl font-extrabold tracking-tight uppercase hover:bg-white/5 hover:text-volt ${
                    active === item.href ? 'text-volt' : 'text-mist-100'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}