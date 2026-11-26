import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile.ts'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm sm:flex-row">
        <p className="text-center text-mist-500 sm:text-left">
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript, Tailwind CSS,
          GSAP and Three.js.
        </p>
        <a
          href="#home"
          className="inline-flex items-center gap-1 text-mist-300 transition-colors hover:text-volt"
        >
          Back to top <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}