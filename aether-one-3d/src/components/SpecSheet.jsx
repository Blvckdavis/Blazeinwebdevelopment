import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SPEC_TABS } from '../data/specs.js'

export default function SpecSheet() {
  const [activeTab, setActiveTab] = useState(SPEC_TABS[0].id)
  const current = SPEC_TABS.find((t) => t.id === activeTab) ?? SPEC_TABS[0]

  return (
    <section
      id="specs"
      className="relative min-h-screen flex flex-col justify-center"
    >
      {/* Smooth gradient transition so the 3D canvas dissolves instead of clipping along a hard line */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-40 w-full bg-gradient-to-b from-transparent via-ink/80 to-ink/95"
      />
      <div className="flex-1 flex items-center bg-ink/95 backdrop-blur-md pt-12 pb-32">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-line">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Technical Specifications
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-fg">
              Machined tolerances.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Specification categories"
            className="flex flex-wrap items-center gap-2 md:gap-6"
          >
            {SPEC_TABS.map((tab) => {
              const selected = tab.id === activeTab
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`spec-panel-${tab.id}`}
                  id={`spec-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-[44px] px-3 py-2 text-sm font-medium cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    selected ? 'text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {tab.label}
                  {selected && (
                    <motion.span
                      layoutId="spec-tab-underline"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-x-3 bottom-1 h-[2px] rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-4 min-h-[340px]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.dl
              key={current.id}
              id={`spec-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`spec-tab-${current.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="divide-y divide-line border-b border-line"
            >
              {current.rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 px-3 py-5 transition-colors duration-150 [@media(hover:hover)]:hover:bg-white/[0.03]"
                >
                  <dt className="sm:col-span-4 font-mono text-[11px] md:text-xs uppercase tracking-[0.14em] text-muted self-center">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm md:text-base text-fg font-medium">
                    {row.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </AnimatePresence>
        </div>
        </div>
      </div>
    </section>
  )
}
