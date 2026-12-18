import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import SceneSetup from './components/SceneSetup.jsx'
import { PartLabelsOverlay } from './components/PartLabels.jsx'
import { Header, Showroom, BottomBar } from './components/HudControls.jsx'
import AboutDrawer from './components/AboutDrawer.jsx'
import { PAINTS, TRIMS } from './data/showroom.js'

export default function App() {
  const [mode, setMode] = useState('showcase')
  const [rendered, setRendered] = useState('showcase')
  const [exploded, setExploded] = useState(false)
  const [driving, setDriving] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [resetToken, setResetToken] = useState(0)
  const [paint, setPaint] = useState(PAINTS[0])
  const [trim, setTrim] = useState(TRIMS[1])
  const vehicleRefs = useRef({root: null, suspension: null, parts: {}, wheelMounts: {}, wheelSteers: {}, wheelSpins: {}})
  const telemetryRef = useRef({speed: 0, mph: 0, gear: 'P'})
  const labelDomRef = useRef({})
  const reset = useCallback(() => setResetToken(t => t + 1), [])
  useEffect(() => {
    if (mode === rendered) return
    const id = setTimeout(() => setRendered(mode), 135)
    return () => clearTimeout(id)
  }, [mode, rendered])
  function toggleDrive() {
    setExploded(false)
    setMode('showcase')
    setRendered('showcase')
    setDriving(!driving)
    reset()
  }
  const inspect = exploded || rendered === 'xray'
  return <MotionConfig reducedMotion="user">
    <div className={'explorer' + (driving ? ' driving' : '')}>
      <Header {...{mode, setMode, driving, toggleDrive, aboutOpen}} onAbout={() => setAboutOpen(true)} />
      <main className={'workspace' + (driving || inspect ? ' wide' : '')}>
        <div className={'stage' + (mode !== rendered ? ' fading' : '')}>
          <SceneSetup renderMode={rendered} {...{paint: paint[1], exploded, driving, aboutOpen, resetToken, vehicleRefs, telemetryRef, labelDomRef}} onTriggerReset={reset} />
          <PartLabelsOverlay labelDomRef={labelDomRef} />
          {rendered === 'xray' && <div className="legend"><span><i />Outer shell</span><span><i />Mechanical assemblies</span></div>}
        </div>
        {!driving && !inspect && <Showroom {...{paint, setPaint, trim, setTrim}} onDrive={toggleDrive} />}
      </main>
      <BottomBar {...{driving, exploded, reset, telemetryRef}} inspect={inspect} onDrive={toggleDrive} onExplode={() => setExploded(!exploded)} />
      <AboutDrawer open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  </MotionConfig>
}
