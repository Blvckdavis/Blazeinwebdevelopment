import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const RENDER_MODES = [
  { id: 'shaded', label: 'Shaded', testId: 'mode-shaded' },
  { id: 'wireframe', label: 'Wireframe', testId: 'mode-wireframe' },
  { id: 'xray', label: 'X-Ray', testId: 'mode-xray' },
]

export default function HudControls({
  renderMode,
  onChangeRenderMode,
  exploded,
  onToggleExploded,
  driving,
  onToggleDriving,
  onReset,
  onOpenAbout,
  aboutOpen,
  telemetryRef,
}) {
  const [telemetry, setTelemetry] = useState({
    speedKmh: 0,
    gear: 'P',
    terrain: 'Flat Track',
  })

  useEffect(() => {
    if (!driving) return
    const id = window.setInterval(() => {
      setTelemetry({ ...telemetryRef.current })
    }, 100)
    return () => window.clearInterval(id)
  }, [driving, telemetryRef])

  return (
    <>
      {/* Top HUD Bar */}
      <header className="pointer-events-none fixed inset-x-3 sm:inset-x-4 top-3 sm:top-4 z-10 flex items-start justify-between gap-2 sm:gap-3">
        <div className="pointer-events-auto rounded-2xl border border-line bg-panel/85 px-3.5 sm:px-4 py-2 sm:py-2.5 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[13px] sm:text-sm md:text-[15px] font-semibold tracking-[-0.01em] text-fg whitespace-nowrap">
              Ford Ranger XLT FX4
            </h1>
            <span className="rounded-full border border-accent/35 bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-accent whitespace-nowrap">
              3D Explorer
            </span>
          </div>
          <p className="mt-0.5 hidden sm:block text-xs text-muted">
            Saber Metallic Orange · Procedural SuperCab Reference
          </p>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 shrink-0">
          <motion.button
            type="button"
            data-testid="btn-reset"
            onClick={onReset}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            title="Reset view or truck position (R)"
            className="min-h-[38px] sm:min-h-[40px] rounded-xl border border-line bg-panel/85 px-2.5 sm:px-3.5 py-2 text-xs md:text-[13px] font-semibold text-fg shadow-lg backdrop-blur-xl transition-colors hover:border-white/25 hover:bg-white/10 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {driving ? 'Reset Truck' : 'Reset Camera'}
          </motion.button>

          <motion.button
            type="button"
            data-testid="btn-about"
            onClick={onOpenAbout}
            aria-expanded={aboutOpen}
            aria-controls="about-drawer"
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="min-h-[38px] sm:min-h-[40px] rounded-xl border border-line bg-panel/85 px-2.5 sm:px-3.5 py-2 text-xs md:text-[13px] font-semibold text-fg shadow-lg backdrop-blur-xl transition-colors hover:border-white/25 hover:bg-white/10 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            About Project
          </motion.button>
        </div>
      </header>

      {/* Subtle Orbit Hint (hidden in Drive Mode & narrow screens) */}
      {!driving && (
        <div className="pointer-events-none fixed bottom-[84px] right-4 z-[8] hidden md:block rounded-full border border-line bg-ink/70 px-3 py-1.5 font-mono text-[11px] text-muted backdrop-blur-md">
          Drag to rotate · Scroll to zoom
        </div>
      )}

      {/* Driving Mode HUD: Keyboard Guide + Simplified Telemetry */}
      <AnimatePresence>
        {driving && (
          <motion.section
            aria-label="Driving controls and telemetry"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-none fixed inset-x-4 bottom-[118px] sm:bottom-[84px] z-10 flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between"
          >
            <div className="pointer-events-auto hidden sm:block rounded-2xl border border-line bg-panel/85 px-4 py-3 shadow-2xl backdrop-blur-xl">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
                Driving Controls
              </p>
              <div className="mt-2 space-y-1.5 text-xs text-fg">
                <div className="flex items-center gap-2">
                  <span className="inline-flex gap-1">
                    <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                      W
                    </kbd>
                    <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                      S
                    </kbd>
                  </span>
                  <span className="text-muted">or ↑ ↓ Accelerate / Reverse</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex gap-1">
                    <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                      A
                    </kbd>
                    <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold">
                      D
                    </kbd>
                  </span>
                  <span className="text-muted">or ← → Steer · Space Brake · R Reset</span>
                </div>
              </div>
            </div>

            <div className="pointer-events-auto self-end min-w-[186px] rounded-2xl border border-line bg-panel/85 px-4 py-2.5 sm:py-3 text-right shadow-2xl backdrop-blur-xl">
              <span className="inline-block rounded-full border border-est/30 bg-est/15 px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-est">
                Simplified Simulation
              </span>
              <div className="mt-1 flex items-baseline justify-end gap-1.5">
                <span
                  data-testid="speed-value"
                  className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-fg"
                >
                  {telemetry.speedKmh}
                </span>
                <span className="font-mono text-xs uppercase text-muted">km/h</span>
              </div>
              <div className="mt-1 flex items-center justify-end gap-3 text-xs text-muted">
                <span>
                  Gear: <strong className="text-accent">{telemetry.gear}</strong>
                </span>
                <span>{telemetry.terrain}</span>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Bottom Mode Switcher Dock */}
      <nav
        aria-label="3D view and interaction modes"
        className="fixed bottom-4 left-1/2 z-10 flex max-w-[calc(100vw-20px)] -translate-x-1/2 flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl border border-line bg-panel/88 p-1.5 sm:p-2 shadow-2xl backdrop-blur-xl"
      >
        <div
          role="group"
          aria-label="Rendering mode"
          className="inline-flex items-center gap-0.5 sm:gap-1 rounded-xl border border-white/[0.07] bg-white/[0.04] p-1"
        >
          {RENDER_MODES.map((m) => {
            const active = renderMode === m.id
            return (
              <motion.button
                key={m.id}
                type="button"
                data-testid={m.testId}
                aria-pressed={active}
                onClick={() => onChangeRenderMode(m.id)}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className={`relative min-h-[34px] rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active ? 'text-ink' : 'text-muted hover:text-fg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="render-mode-pill"
                    transition={{ type: 'spring', bounce: 0.16, duration: 0.38 }}
                    className="absolute inset-0 rounded-lg bg-fg"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{m.label}</span>
              </motion.button>
            )
          })}
        </div>

        <div className="hidden sm:block h-6 w-px bg-line shrink-0" aria-hidden="true" />

        <motion.button
          type="button"
          data-testid="btn-explode"
          aria-pressed={exploded}
          onClick={onToggleExploded}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={`min-h-[36px] rounded-full border px-3 sm:px-3.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            exploded
              ? 'border-accent bg-accent text-ink'
              : 'border-line bg-white/[0.04] text-fg hover:border-white/25 hover:bg-white/10'
          }`}
        >
          Exploded View
        </motion.button>

        <motion.button
          type="button"
          data-testid="btn-drive"
          aria-pressed={driving}
          onClick={onToggleDriving}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={`min-h-[36px] rounded-full border px-3 sm:px-3.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            driving
              ? 'border-accent bg-accent text-ink'
              : 'border-line bg-white/[0.04] text-fg hover:border-white/25 hover:bg-white/10'
          }`}
        >
          Drive Mode
        </motion.button>
      </nav>
    </>
  )
}
