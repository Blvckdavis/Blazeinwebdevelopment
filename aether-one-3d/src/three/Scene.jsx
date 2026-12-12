import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { easing } from 'maath'
import Headphones from './Headphones.jsx'
import CameraRig from './CameraRig.jsx'

function StudioLights({ colorway }) {
  const rimLightRef = useRef()
  const accentPointRef = useRef()

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    if (rimLightRef.current) {
      easing.dampC(rimLightRef.current.color, colorway.accent, 0.25, dt)
    }
    if (accentPointRef.current) {
      easing.dampC(accentPointRef.current.color, colorway.accent, 0.25, dt)
    }
  })

  return (
    <>
      <ambientLight intensity={0.18} />
      <directionalLight position={[3, 4, 5]} intensity={2.1} color="#f5f5f3" />
      <directionalLight ref={rimLightRef} position={[-4, 2, -4]} intensity={2.4} color={colorway.accent} />
      <pointLight ref={accentPointRef} position={[0, -0.5, 2.4]} intensity={1.5} distance={7} color={colorway.accent} />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#ffffff"
          position={[0, 4, 2]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[8, 2.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#e8ecf2"
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ffffff"
          position={[5, 1, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#cfd4dc"
          position={[0, -2, -4]}
          rotation={[0, 0, 0]}
          scale={[6, 2, 1]}
        />
      </Environment>
    </>
  )
}

export default function Scene({ colorway, reducedMotion }) {
  const modelOffsetRef = useRef({ x: 0 })
  const [eventSource, setEventSource] = useState(null)

  useEffect(() => {
    setEventSource(document.getElementById('root'))
  }, [])

  return (
    <div
      className="fixed inset-0 z-0"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0.18, 5.85], fov: 35, near: 0.1, far: 50 }}
        eventSource={eventSource || undefined}
        eventPrefix="client"
      >
        <color attach="background" args={['#070709']} />
        <Suspense fallback={null}>
          <StudioLights colorway={colorway} />
          <Headphones
            colorway={colorway}
            modelOffsetRef={modelOffsetRef}
            reducedMotion={reducedMotion}
          />
          <ContactShadows
            position={[0, -1.35, 0]}
            resolution={256}
            blur={2.5}
            opacity={0.4}
            far={3}
            scale={7}
            color="#000000"
          />
          <CameraRig modelOffsetRef={modelOffsetRef} />
        </Suspense>
      </Canvas>
    </div>
  )
}
