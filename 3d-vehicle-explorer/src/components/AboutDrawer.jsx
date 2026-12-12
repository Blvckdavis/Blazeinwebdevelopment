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
                  1. Procedural 3D Scene &amp; Rendering
                </h3>
                <p className="mt-1.5">
                  Built with React, Three.js, and React Three Fiber. The Saber Metallic Orange body shell,
                  SuperCab greenhouse, hood, and bed sides are extruded from 2D side-profile{' '}
                  <code className="text-fg">THREE.Shape</code> curves with beveled edges and physical
                  clearcoat materials (<code className="text-fg">clearcoat: 1.0</code>). Studio reflections
                  are generated procedurally with <code className="text-fg">Lightformer</code> panels
                  instead of external HDR downloads so zero network textures or <code className="text-fg">.glb</code>{' '}
                  assets are needed.
                </p>
              </section>

              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-fg">
                  2. View Switching &amp; Exploded Assembly
                </h3>
                <p className="mt-1.5">
                  <strong>Shaded</strong>, <strong>Wireframe</strong>, and <strong>X-Ray</strong> dynamically
                  toggle material wireframe and outer-shell transparency to reveal internal mechanicals.{' '}
                  <strong>Exploded View</strong> smoothly damps each subsystem along its assembly vector and
                  projects 3D anchor coordinates into collision-free left/right screen-space callouts.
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
                  simulation while querying a procedural obstacle heightmap under each wheel to animate
                  chassis pitch, roll, heave, and a trailing follow camera.
                </p>
              </section>

              <div className="rounded-xl border border-est/30 bg-est/10 p-3.5 text-[#f4dcb1]">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-est">
                  Single-Photo &amp; Estimated-Part Limitation
                </p>
                <p className="mt-1 text-[13px]">
                  Because the primary reference is a single front-three-quarter photograph, hidden and
                  internal components — including the rear bed/tailgate details, brake rotors/calipers,
                  ladder frame, coilovers, 2.3L EcoBoost engine, battery, exhaust, fuel tank, driveshaft,
                  and cabin seats — are <strong>estimated</strong> and marked with an{' '}
                  <strong className="text-est">ESTIMATED</strong> badge.
                </p>
              </div>

              <div className="rounded-xl border border-line bg-white/[0.03] p-3.5 text-xs text-fg">
                <p className="font-semibold">Reference Photo Credit</p>
                <p className="mt-1 text-muted">
                  Kevauto, Wikimedia Commons, CC BY-SA 4.0.
                </p>
                <p className="mt-1.5 text-[11.5px] text-muted">
                  Additional side-profile, rear-detail, and blueprint views were used solely for
                  overall proportion reference; all 3D geometry remains 100% procedural.
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
