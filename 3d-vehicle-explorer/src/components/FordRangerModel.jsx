import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { easing } from 'maath'
import { PARTS, WHEEL_SPECS } from '../data/parts.js'
import { applyRenderMode, createMaterials, disposeMaterials } from '../three/materials.js'
import Exterior from './model/Exterior.jsx'
import Internals from './model/Internals.jsx'
import Wheel from './model/Wheel.jsx'

export default function FordRangerModel({
  renderMode,
  exploded,
  vehicleRefs,
  explodeProgressRef,
}) {
  const mats = useMemo(() => createMaterials(), [])
  const liftGroupRef = useRef()

  useEffect(() => {
    return () => disposeMaterials(mats)
  }, [mats])

  useEffect(() => {
    applyRenderMode(mats, renderMode)
  }, [mats, renderMode])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const target = exploded ? 1 : 0
    easing.damp(explodeProgressRef, 'current', target, 0.35, dt)

    const p = explodeProgressRef.current
    const e = 1 - Math.pow(1 - p, 3)

    if (liftGroupRef.current) {
      liftGroupRef.current.position.y = 0.55 * e
    }

    for (const part of PARTS) {
      const group = vehicleRefs.current.parts[part.id]
      if (!group || part.id === 'wheels') continue
      group.position.set(
        part.explodeOffset[0] * e,
        part.explodeOffset[1] * e,
        part.explodeOffset[2] * e
      )
    }

    for (const spec of WHEEL_SPECS) {
      const mount = vehicleRefs.current.wheelMounts[spec.id]
      if (!mount) continue
      mount.position.set(
        spec.x + spec.explodeOffset[0] * e,
        0.41 + spec.explodeOffset[1] * e,
        spec.z + spec.explodeOffset[2] * e
      )
    }
  })

  return (
    <group ref={(el) => (vehicleRefs.current.root = el)}>
      <ContactShadows
        position={[0, 0.01, 0]}
        scale={7.2}
        blur={2.4}
        far={2.2}
        resolution={256}
        opacity={0.55}
        color="#000000"
      />

      <group ref={(el) => (vehicleRefs.current.suspension = el)}>
        <group ref={liftGroupRef}>
          <Exterior mats={mats} partRefs={{ current: vehicleRefs.current.parts }} />
          <Internals mats={mats} partRefs={{ current: vehicleRefs.current.parts }} />

          <group ref={(el) => (vehicleRefs.current.parts.wheels = el)}>
            {WHEEL_SPECS.map((spec) => (
              <Wheel
                key={spec.id}
                spec={spec}
                mats={mats}
                mountRef={(el) => (vehicleRefs.current.wheelMounts[spec.id] = el)}
                steerRef={(el) => {
                  vehicleRefs.current.wheelSteers[spec.id] = el
                }}
                spinRef={(el) => {
                  vehicleRefs.current.wheelSpins[spec.id] = el
                }}
              />
            ))}
          </group>
        </group>
      </group>
    </group>
  )
}
