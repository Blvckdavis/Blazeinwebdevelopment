import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import { COLORWAYS } from './data/colorways.js'
import Scene from './three/Scene.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import SpecSheet from './components/SpecSheet.jsx'
import PreorderCTA from './components/PreorderCTA.jsx'
import PreorderModal from './components/PreorderModal.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [colorwayId, setColorwayId] = useState(COLORWAYS[0].id)
  const [modalOpen, setModalOpen] = useState(false)
  const triggerRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const colorway = COLORWAYS.find((c) => c.id === colorwayId) ?? COLORWAYS[0]

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', colorway.accent)
  }, [colorway.accent])

  const handleOpenPreorder = useCallback((el) => {
    if (el) triggerRef.current = el
    setModalOpen(true)
  }, [])

  const handleClosePreorder = useCallback(() => {
    setModalOpen(false)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-ink text-fg">
        <Scene colorway={colorway} reducedMotion={Boolean(prefersReduced)} />

        <div className="relative z-10">
          <Nav onOpenPreorder={handleOpenPreorder} />
          <main>
            <Hero
              colorwayId={colorwayId}
              onSelectColorway={setColorwayId}
              onOpenPreorder={handleOpenPreorder}
            />
            <Features />
            <SpecSheet />
            <PreorderCTA onOpenPreorder={handleOpenPreorder} />
          </main>
          <Footer />
        </div>

        <PreorderModal
          open={modalOpen}
          onClose={handleClosePreorder}
          colorwayId={colorwayId}
          onSelectColorway={setColorwayId}
          triggerRef={triggerRef}
        />
      </div>
    </MotionConfig>
  )
}
