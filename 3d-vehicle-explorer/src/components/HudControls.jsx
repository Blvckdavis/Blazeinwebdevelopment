import { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'
import { PAINTS, TRIMS, SPECS } from '../data/showroom.js'

const paths = {
  explore: 'm2 15 7-10h5l-7 10z M12 15l7-10h3l-7 10z',
  layers: 'm12 3 9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',
  reset: 'M3 11a9 9 0 1 1 2 7 M3 4v7h7',
  mouse: 'M12 3c-4 0-7 3-7 7v4a7 7 0 0 0 14 0v-4c0-4-3-7-7-7z M12 3v6',
  arrow: 'M4 12h15 M13 5l7 7-7 7',
}
function Icon({name}) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill={name === 'explore' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
const modes = [['showcase', 'Showcase'], ['wireframe', 'Wireframe'], ['xray', 'X-Ray']]

export function Header({mode, setMode, driving, toggleDrive, onAbout, aboutOpen}) {
  return <header className="toolbar">
    <div className="brand"><Icon name="explore" />3D Vehicle Explorer</div>
    {driving ? <button className="exit" onClick={toggleDrive}>Exit Drive Mode</button> :
      <nav aria-label="Rendering mode">{modes.map(([id,label]) => <button key={id} aria-pressed={mode === id} onClick={() => setMode(id)}>{label}</button>)}</nav>}
    <button className="about" onClick={onAbout} aria-expanded={aboutOpen} aria-controls="about-drawer">About Project</button>
  </header>
}

function Counters({trim}) {
  const refs = useRef([])
  const reduced = useReducedMotion()
  useEffect(() => {
    function update(t) {
      trim.specs.forEach((n, i) => {
        if (!refs.current[i]) return
        refs.current[i].textContent = (n * t).toLocaleString('en-US', {minimumFractionDigits: i === 3 ? 1 : 0, maximumFractionDigits: i === 3 ? 1 : 0})
      })
    }
    if (reduced) { update(1); return }
    const anim = animate(0, 1, {duration: 0.85, ease: 'easeOut', onUpdate: update})
    return () => anim.stop()
  }, [trim, reduced])
  return <aside className="spec-panel rail" aria-label="Illustrative performance specifications">
    <h2>Performance</h2>
    <dl>{SPECS.map(([label, unit], i) => <div key={label}>
      <dt>{label}</dt><dd><span ref={el => { refs.current[i] = el }}>0</span> <small>{unit}</small></dd>
    </div>)}</dl>
  </aside>
}

export function Showroom({paint, setPaint, trim, setTrim, onDrive}) {
  return <>
    <aside className="config rail">
      <h1>Ford Ranger</h1><div className="trim-name">{trim.name}</div>
      <p className="summary">Explore the 2019 Ranger and its 2.3L EcoBoost engine.</p>
      <section aria-label="Exterior paint"><h2>Exterior paint</h2>
        <div className="swatches">{PAINTS.map(p => <button key={p[1]} title={p[0]} aria-label={p[0]} aria-pressed={p === paint} style={{'--paint':p[1]}} onClick={() => setPaint(p)} />)}</div>
        <div className="paint-name">{paint[0]}</div>
      </section>
      <section aria-label="Trim"><div className="section-heading"><h2>Trim</h2><small>Illustrative USD</small></div>
        <div className="trims">{TRIMS.map(t => <button key={t.name} aria-pressed={trim === t} onClick={() => setTrim(t)}>
          <i aria-hidden="true" />{t.name}<span>{t.price}</span>
        </button>)}</div>
      </section>
      <button className="drive-cta" onClick={onDrive}>Drive It <Icon name="arrow" /></button>
    </aside>
    <Counters trim={trim} />
  </>
}

function Speedometer({telemetryRef}) {
  const [reading, setReading] = useState({mph: 0, gear: 'P'})
  useEffect(() => {
    const id = setInterval(() => {
      const {mph, gear} = telemetryRef.current
      setReading(prev => prev.mph === mph && prev.gear === gear ? prev : {mph, gear})
    }, 100)
    return () => clearInterval(id)
  }, [telemetryRef])
  return <div className="speed"><b data-testid="speed-value">{reading.mph}</b> mph <span aria-label={'Gear ' + reading.gear}>{reading.gear}</span></div>
}

export function BottomBar({driving, exploded, inspect, onDrive, onExplode, reset, telemetryRef}) {
  return <footer className="bottom-bar">
    {driving ? <>
      <div className="drive-guide"><b>WASD / Arrows</b> drive <b>Space</b> brake</div>
      <button onClick={reset}><Icon name="reset" />Reset Truck</button>
      <div className="simulation">Simplified physics simulation</div>
      <Speedometer telemetryRef={telemetryRef} />
    </> : <>
      <button onClick={onExplode} aria-pressed={exploded}><Icon name="layers" />Exploded View</button>
      <button onClick={reset}><Icon name="reset" />Reset Camera</button>
      {inspect && <button className="inspect-drive" onClick={onDrive}>Drive It <Icon name="arrow" /></button>}
      <span className="orbit-hint"><Icon name="mouse" />Drag to rotate · Scroll to zoom</span>
    </>}
  </footer>
}
