import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, PresentationControls } from '@react-three/drei'
import { easing } from 'maath'
import * as THREE from 'three'

function createBrushedRoughnessMap() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#9a9a9a'
  ctx.fillRect(0, 0, 256, 256)

  for (let y = 0; y < 256; y++) {
    const shade = 125 + Math.floor(Math.random() * 80)
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`
    ctx.fillRect(0, y, 256, 1)
  }

  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const w = 16 + Math.random() * 64
    const shade = 100 + Math.floor(Math.random() * 120)
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.35)`
    ctx.fillRect(x, y, w, 1)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(4, 2)
  tex.needsUpdate = true
  return tex
}

function Earcup({ side, cupMat, ringMat, cushionMat, accentMat }) {
  const tilt = -side * 0.09

  return (
    <group position={[side * 1.05, -0.56, 0]}>
      {/* Machined C-Yoke */}
      <mesh
        material={ringMat}
        rotation={[0, Math.PI / 2, 0]}
        castShadow
      >
        <torusGeometry args={[0.57, 0.022, 16, 48, Math.PI]} />
      </mesh>

      {/* Yoke pivot pins */}
      <mesh position={[0, 0, 0.56]} rotation={[0, 0, Math.PI / 2]} material={ringMat}>
        <cylinderGeometry args={[0.028, 0.028, 0.09, 16]} />
      </mesh>
      <mesh position={[0, 0, -0.56]} rotation={[0, 0, Math.PI / 2]} material={ringMat}>
        <cylinderGeometry args={[0.028, 0.028, 0.09, 16]} />
      </mesh>

      {/* Tilted Earcup Assembly */}
      <group rotation={[0, 0, tilt]} scale={[1, 1.08, 0.92]}>
        {/* Main Matte Earcup Housing */}
        <mesh rotation={[0, 0, Math.PI / 2]} material={cupMat} castShadow receiveShadow>
          <cylinderGeometry args={[0.52, 0.54, 0.28, 64]} />
        </mesh>

        {/* Sculpted Outer Cap */}
        <mesh
          position={[side * 0.145, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={cupMat}
          castShadow
        >
          <cylinderGeometry args={[0.45, 0.51, 0.06, 64]} />
        </mesh>

        {/* Outer Anodized Center Disc */}
        <mesh
          position={[side * 0.178, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={ringMat}
        >
          <cylinderGeometry args={[0.16, 0.17, 0.015, 48]} />
        </mesh>

        {/* Metallic Outer Trim Ring */}
        <mesh
          position={[side * 0.145, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          material={ringMat}
        >
          <torusGeometry args={[0.485, 0.018, 16, 64]} />
        </mesh>

        {/* Glowing Accent Rim */}
        <mesh
          position={[side * 0.04, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          material={accentMat}
        >
          <torusGeometry args={[0.542, 0.008, 12, 96]} />
        </mesh>

        {/* Inner Acoustic Grille Plate */}
        <mesh
          position={[-side * 0.145, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={ringMat}
        >
          <cylinderGeometry args={[0.36, 0.36, 0.02, 48]} />
        </mesh>

        {/* Memory Foam Ear Cushion */}
        <mesh
          position={[-side * 0.165, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          material={cushionMat}
        >
          <torusGeometry args={[0.39, 0.135, 24, 64]} />
        </mesh>

        {/* Precision Control Dial on Right Earcup */}
        {side === 1 && (
          <mesh position={[0.02, -0.34, -0.44]} rotation={[Math.PI / 4, 0, 0]} material={ringMat}>
            <cylinderGeometry args={[0.048, 0.048, 0.06, 24]} />
          </mesh>
        )}
      </group>
    </group>
  )
}

export default function Headphones({ colorway, modelOffsetRef, reducedMotion }) {
  const offsetGroupRef = useRef()
  const pointerGroupRef = useRef()
  const [hovered, setHovered] = useState(false)

  const brushedMap = useMemo(() => createBrushedRoughnessMap(), [])

  const materials = useMemo(() => {
    const band = new THREE.MeshStandardMaterial({
      color: colorway.band,
      metalness: 0.92,
      roughness: 0.36,
      roughnessMap: brushedMap,
    })
    const cup = new THREE.MeshStandardMaterial({
      color: colorway.cup,
      metalness: 0.22,
      roughness: 0.78,
    })
    const ring = new THREE.MeshStandardMaterial({
      color: colorway.ring,
      metalness: 0.95,
      roughness: 0.24,
      roughnessMap: brushedMap,
    })
    const cushion = new THREE.MeshStandardMaterial({
      color: colorway.cushion,
      metalness: 0.05,
      roughness: 0.9,
    })
    const accent = new THREE.MeshStandardMaterial({
      color: colorway.accent,
      emissive: new THREE.Color(colorway.accent),
      emissiveIntensity: 2.5,
      roughness: 0.2,
      metalness: 0.1,
      toneMapped: false,
    })
    return { band, cup, ring, cushion, accent }
    // Materials are created once and smoothly damped via useFrame.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brushedMap])

  useEffect(() => {
    return () => {
      brushedMap.dispose()
      Object.values(materials).forEach((mat) => mat.dispose())
    }
  }, [brushedMap, materials])

  useEffect(() => {
    document.body.style.cursor = hovered ? 'grab' : 'auto'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hovered])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)

    // Smoothly interpolate colorway materials
    easing.dampC(materials.band.color, colorway.band, 0.25, dt)
    easing.dampC(materials.cup.color, colorway.cup, 0.25, dt)
    easing.dampC(materials.ring.color, colorway.ring, 0.25, dt)
    easing.dampC(materials.cushion.color, colorway.cushion, 0.25, dt)
    easing.dampC(materials.accent.color, colorway.accent, 0.25, dt)
    easing.dampC(materials.accent.emissive, colorway.accent, 0.25, dt)

    // Hover scale & emissive glow
    const targetEmissive = hovered ? 3.5 : 2.5
    easing.damp(materials.accent, 'emissiveIntensity', targetEmissive, 0.2, dt)

    if (offsetGroupRef.current) {
      const targetX = modelOffsetRef?.current?.x ?? 0
      easing.damp(offsetGroupRef.current.position, 'x', targetX, 0.35, dt)
    }

    if (pointerGroupRef.current) {
      const targetScale = hovered && !reducedMotion ? 1.03 : 1
      easing.damp3(pointerGroupRef.current.scale, [targetScale, targetScale, targetScale], 0.22, dt)

      if (!reducedMotion) {
        const targetRotY = state.pointer.x * 0.25
        const targetRotX = -state.pointer.y * 0.15
        easing.dampE(pointerGroupRef.current.rotation, [targetRotX, targetRotY, 0], 0.28, dt)
      }
    }
  })

  return (
    <group ref={offsetGroupRef}>
      <PresentationControls
        global={false}
        cursor={true}
        snap={false}
        speed={1.4}
        zoom={1}
        polar={[-0.35, 0.35]}
        azimuth={[-Math.PI, Math.PI]}
      >
        <Float
          speed={reducedMotion ? 0 : 1.2}
          rotationIntensity={reducedMotion ? 0 : 0.15}
          floatIntensity={reducedMotion ? 0 : 0.35}
          floatingRange={[-0.08, 0.08]}
        >
          <group
            ref={pointerGroupRef}
            onPointerOver={(e) => {
              e.stopPropagation()
              setHovered(true)
            }}
            onPointerOut={() => setHovered(false)}
          >
            {/* Outer Brushed Titanium Headband Arc */}
            <mesh position={[0, 0.25, 0]} material={materials.band} castShadow receiveShadow>
              <torusGeometry args={[1.08, 0.062, 24, 96, Math.PI]} />
            </mesh>

            {/* Inner Headband Cushion */}
            <mesh
              position={[0, 0.23, 0]}
              rotation={[0, 0, Math.PI * 0.1]}
              material={materials.cushion}
            >
              <torusGeometry args={[1.01, 0.052, 20, 72, Math.PI * 0.8]} />
            </mesh>

            {/* Left & Right Headband End Collars + Slider Stems */}
            {[-1, 1].map((side) => (
              <group key={side}>
                <mesh position={[side * 1.08, 0.22, 0]} material={materials.ring}>
                  <cylinderGeometry args={[0.072, 0.072, 0.12, 32]} />
                </mesh>
                <mesh position={[side * 1.05, 0.06, 0]} material={materials.band}>
                  <cylinderGeometry args={[0.032, 0.032, 0.34, 24]} />
                </mesh>
                <mesh position={[side * 1.05, -0.02, 0]} material={materials.ring}>
                  <boxGeometry args={[0.064, 0.05, 0.09]} />
                </mesh>
              </group>
            ))}

            {/* Left & Right Earcups */}
            <Earcup
              side={-1}
              cupMat={materials.cup}
              ringMat={materials.ring}
              cushionMat={materials.cushion}
              accentMat={materials.accent}
            />
            <Earcup
              side={1}
              cupMat={materials.cup}
              ringMat={materials.ring}
              cushionMat={materials.cushion}
              accentMat={materials.accent}
            />
          </group>
        </Float>
      </PresentationControls>
    </group>
  )
}
