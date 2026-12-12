export default function Footer() {
  return (
    <footer className="relative bg-ink border-t border-line py-10">
      <div className="mx-auto flex max-w-[1280px] flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 md:px-10">
        <div className="inline-flex items-baseline gap-2">
          <span className="text-sm font-semibold tracking-[0.14em] uppercase text-fg">
            AETHER
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
            ONE
          </span>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Fictional product concept.
        </p>
      </div>
    </footer>
  )
}
