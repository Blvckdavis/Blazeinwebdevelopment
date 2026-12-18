import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function AboutDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-20 bg-black/65 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            id="about-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-y-0 right-0 z-30 flex w-[min(440px,92vw)] flex-col border-l border-line bg-panel shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 id="about-title" className="text-base font-semibold text-fg">
                About This Project
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close About drawer"
                className="min-h-[36px] rounded-lg border border-line bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-fg hover:border-white/25 hover:bg-white/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Close
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 text-[13.5px] leading-relaxed text-muted">
              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-fg">
                  1. 3D Model &amp; Rendering
                </h3>
                <p className="mt-1.5">
                  React Three Fiber loads the 2019 Ranger from a local GLB. The viewer separates
                  the four wheels, fits the body over the estimated chassis and applies clearcoat
                  to painted areas of the shared texture. A studio HDR lights the truck.
                </p>
              </section>

              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-fg">
                  2. View Switching &amp; Exploded Assembly
                </h3>
                <p className="mt-1.5">
                  <strong>Showcase</strong>, <strong>Wireframe</strong>, and <strong>X-Ray</strong> dynamically
                  switch between clearcoat paint, blue edge outlines and a translucent shell with orange mechanical highlights.{' '}
                  <strong>Exploded View</strong> lifts the shell and separates the mechanical parts, then
                  connects each assembly to its label with a thin line.
                </p>
              </section>

              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-fg">
                  3. Input Handling &amp; Simplified Driving Physics
                </h3>
                <p className="mt-1.5">
                  Inspection uses damped <code className="text-fg">OrbitControls</code> with one-click camera
                  reset. In <strong>Drive Mode</strong>, keyboard listeners (<code className="text-fg">WASD</code> /
                  Arrow keys / <code className="text-fg">Space</code>) drive a simplified kinematic bicycle
                  simulation while querying a snowy trail heightmap under each wheel to animate
                  chassis pitch, roll, heave, and a trailing follow camera.
                </p>
              </section>

              <div className="rounded-xl border border-est/30 bg-est/10 p-3.5 text-[#f4dcb1]">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-est">
                  Estimated internal parts
                </p>
                <p className="mt-1 text-[13px]">
                  The engine, suspension, wiring, battery, fuel tank, drivetrain, exhaust and
                  cabin are procedural approximations. Their labels carry an{' '}
                  <strong className="text-est">ESTIMATED</strong> badge.
                </p>
              </div>

              <div className="rounded-xl border border-line bg-white/[0.03] p-3.5 text-xs text-fg">
                <p className="font-semibold">Model and reference credits</p>
                <p className="mt-1 text-muted">
                  <a className="underline" href="https://sketchfab.com/3d-models/2019-ford-ranger-602aa36a40344070985a65b52e066b33">
                    2019 Ford Ranger
                  </a> by asian3dmodel, licensed under{' '}
                  <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
                  The viewer adjusts scale, materials and wheel pivots at runtime.
                </p>
                <p className="mt-1 text-muted">
                  Original photo reference by Kevauto, Wikimedia Commons, CC BY-SA 4.0.
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
