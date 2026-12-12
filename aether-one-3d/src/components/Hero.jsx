import { motion } from 'framer-motion'
import Button from './Button.jsx'
import ColorwayPills from './ColorwayPills.jsx'
import SpecsBar from './SpecsBar.jsx'

export default function Hero({ colorwayId, onSelectColorway, onOpenPreorder }) {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-between pt-24 pb-8 md:pb-10 pointer-events-none">
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="max-w-md"
        >
          <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.14em] text-muted">
            Spatial audio, re-machined
          </p>
          <h1
            className="mt-3 font-semibold tracking-[-0.04em] leading-[0.88] text-fg select-none"
            style={{ fontSize: 'clamp(2.85rem, 7.2vw, 6.5rem)' }}
          >
            AETHER
            <span className="block text-fg/90">ONE</span>
          </h1>
        </motion.div>
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10 mt-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28, delay: 0.08 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="pointer-events-auto space-y-4 max-w-[440px]">
            <p className="text-sm md:text-base text-muted leading-relaxed max-w-[38ch] drop-shadow-[0_2px_10px_rgba(7,7,9,0.95)]">
              Forty millimetres of beryllium. One continuous field of sound.
            </p>
            <ColorwayPills
              selectedId={colorwayId}
              onSelect={onSelectColorway}
              scope="hero"
            />
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button variant="primary" onClick={(e) => onOpenPreorder(e.currentTarget)}>
                Pre-order — $549
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Explore
              </Button>
            </div>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted self-start md:self-end pb-1">
            Drag to rotate
          </p>
        </motion.div>

        <SpecsBar />
      </div>
    </section>
  )
}
