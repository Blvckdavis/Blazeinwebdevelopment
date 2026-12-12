import { useEffect, useState } from 'react'
import Button from './Button.jsx'

export default function Nav({ onOpenPreorder }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-30 transition-colors duration-300 ${
        scrolled
          ? 'bg-ink/75 backdrop-blur-xl border-b border-line'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 md:px-10">
        <a
          href="#"
          className="inline-flex items-baseline gap-2 text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span className="text-sm font-semibold tracking-[0.14em] uppercase">AETHER</span>
          <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
            ONE
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-6 md:gap-8">
          <a
            href="#features"
            className="hidden sm:inline-block text-sm text-muted hover:text-fg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Features
          </a>
          <a
            href="#specs"
            className="hidden sm:inline-block text-sm text-muted hover:text-fg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Specs
          </a>
          <Button variant="primary" size="sm" onClick={(e) => onOpenPreorder(e.currentTarget)}>
            Pre-order
          </Button>
        </nav>
      </div>
    </header>
  )
}
