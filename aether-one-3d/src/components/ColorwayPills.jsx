import { motion } from 'framer-motion'
import { COLORWAYS } from '../data/colorways.js'

export default function ColorwayPills({
  selectedId,
  onSelect,
  scope = 'hero',
  className = '',
}) {
  return (
    <div
      role="group"
      aria-label="Finish colorway"
      className={`inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md ${className}`}
    >
      {COLORWAYS.map((cw) => {
        const active = cw.id === selectedId
        return (
          <motion.button
            key={cw.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(cw.id)}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className={`relative flex min-h-[38px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs md:text-[13px] font-medium cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              active ? 'text-ink' : 'text-muted hover:text-fg'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`colorway-pill-${scope}`}
                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                className="absolute inset-0 rounded-full bg-fg"
                aria-hidden="true"
              />
            )}
            <span
              className="relative z-10 h-2.5 w-2.5 rounded-full border border-black/30 shrink-0"
              style={{
                background: `linear-gradient(135deg, ${cw.band} 0%, ${cw.accent} 100%)`,
              }}
              aria-hidden="true"
            />
            <span className="relative z-10 whitespace-nowrap">{cw.label}</span>
          </motion.button>
        )
      })}
    </div>
  )
}
