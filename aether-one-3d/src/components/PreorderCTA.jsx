import Button from './Button.jsx'

export default function PreorderCTA({ onOpenPreorder }) {
  return (
    <section className="relative bg-ink/95 backdrop-blur-md border-t border-line py-32 md:py-40">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              First Production Run
            </p>
            <h2
              className="mt-4 font-semibold tracking-[-0.04em] leading-[0.95] text-fg"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.25rem)' }}
            >
              Hear the room disappear.
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-5 shrink-0">
            <div className="flex items-baseline gap-4">
              <span className="text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-fg">
                $549
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Ships Spring 2027
              </span>
            </div>
            <Button variant="primary" onClick={(e) => onOpenPreorder(e.currentTarget)}>
              Reserve AETHER ONE
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
