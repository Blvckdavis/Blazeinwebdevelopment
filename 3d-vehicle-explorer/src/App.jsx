import { useCallback, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import SceneSetup from './components/SceneSetup.jsx'
import { PartLabelsOverlay } from './components/PartLabels.jsx'
import HudControls from './components/HudControls.jsx'
import AboutDrawer from './components/AboutDrawer.jsx'

export default function App() {
  const [renderMode, setRenderMode] = useState('shaded')
  const [exploded, setExploded] = useState(false)
  const [driving, setDriving] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [resetToken, setResetToken] = useState(0)

  const vehicleRefs = useRef({
    root: null,
    suspension: null,
    parts: {},
    wheelMounts: {},
    wheelSteers: {},
    wheelSpins: {},
  })

  const telemetryRef = useRef({
    speedKmh: 0,
    gear: 'P',
    terrain: 'Flat Track',
  })

  const labelDomRef = useRef({})

  const handleToggleExploded = useCallback(() => {
    setExploded((prev) => {
      const next = !prev
      if (next) setDriving(false)
      return next
    })
  }, [])

  const handleToggleDriving = useCallback(() => {
    setDriving((prev) => {
      const next = !prev
      if (next) {
        setExploded(false)
        setRenderMode('shaded')
      } else {
        setResetToken((t) => t + 1)
      }
      return next
    })
  }, [])

  const handleReset = useCallback(() => {
    setResetToken((t) => t + 1)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-full w-full overflow-hidden bg-ink text-fg">
        <SceneSetup
          renderMode={renderMode}
          exploded={exploded}
          driving={driving}
          aboutOpen={aboutOpen}
          resetToken={resetToken}
          vehicleRefs={vehicleRefs}
          telemetryRef={telemetryRef}
          labelDomRef={labelDomRef}
          onTriggerReset={handleReset}
        />

        <PartLabelsOverlay labelDomRef={labelDomRef} />

        <HudControls
          renderMode={renderMode}
          onChangeRenderMode={setRenderMode}
          exploded={exploded}
          onToggleExploded={handleToggleExploded}
          driving={driving}
          onToggleDriving={handleToggleDriving}
          onReset={handleReset}
          onOpenAbout={() => setAboutOpen(true)}
          aboutOpen={aboutOpen}
          telemetryRef={telemetryRef}
        />

        <AboutDrawer open={aboutOpen} onClose={() => setAboutOpen(false)} />
      </div>
    </MotionConfig>
  )
}
