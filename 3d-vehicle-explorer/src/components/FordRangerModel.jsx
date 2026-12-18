import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { ContactShadows, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { PARTS } from '../data/parts.js'
import { applyRenderMode, createMaterials, disposeMaterials } from '../three/materials.js'
import { prepareRanger } from '../three/ranger.js'
import Exterior from './model/Exterior.jsx'
import Internals from './model/Internals.jsx'

useGLTF.preload('/models/ford-ranger.glb')

export default function FordRangerModel({
  renderMode, exploded, driving, paint, vehicleRefs, explodeProgressRef,
}) {
  const { scene } = useGLTF('/models/ford-ranger.glb')
  const ranger = useMemo(() => prepareRanger(scene), [scene])
  const mats = useMemo(createMaterials, [])
  const [assembled, setAssembled] = useState(true)
  const lift = useRef()
  const internals = useRef()
  const refs = vehicleRefs.current

  useLayoutEffect(() => {
    refs.ranger = ranger
    return () => { refs.ranger = null }
  }, [refs, ranger])

  useEffect(() => () => {
    ranger.shell.dispose()
    for (const wheel of ranger.wheels) wheel.geometry.dispose()
    disposeMaterials(mats)
  }, [mats, ranger])

  useLayoutEffect(() => {
    applyRenderMode(mats, renderMode)
  }, [mats, renderMode])

  useFrame((_, delta) => {
    const direction = exploded ? 1 : -1
    const p = driving ? 0 : THREE.MathUtils.clamp(explodeProgressRef.current + direction * delta / 2, 0, 1)
    if (assembled !== (p === 0)) setAssembled(p === 0)
    explodeProgressRef.current = p
    const e = p * p * (3 - 2 * p)
    lift.current.position.y = 0.55 * e
    internals.current.visible = renderMode === 'xray' || p > 0

    for (const part of PARTS) {
      const group = refs.parts[part.id]
      if (group) group.position.fromArray(part.explodeOffset).multiplyScalar(e)
    }
    if (driving) return
    for (const wheel of ranger.wheels) {
      const mount = refs.wheelMounts[wheel.id]
      mount.position.fromArray(wheel.explodeOffset).multiplyScalar(e)
      mount.position.x += wheel.x
      mount.position.y += wheel.radius
      mount.position.z += wheel.z
    }
  })

  // Bind the estimated chassis's original axle locations to the GLB wheel hubs.
  const chassisScale = ranger.wheelbase / 3.22
  const chassisZ = ranger.wheels[0].z - 1.58 * chassisScale
  return (
    <group ref={el => { refs.root = el }}>
      {!driving && !exploded && assembled && renderMode === 'showcase' && (
        <ContactShadows frames={1} position={[0, 0.005, 0]} scale={7.2}
          blur={2.4} far={1.4} resolution={512} opacity={0.82} color="#000000" />
      )}
      <group ref={el => { refs.suspension = el }}>
        <group ref={lift}>
          <Exterior ranger={ranger} mode={renderMode} paint={paint} vehicleRefs={vehicleRefs} />
          <group ref={internals} position={[0, 0, chassisZ]} scale={[0.94, 0.94, chassisScale]}>
            <Internals mats={mats} partRefs={{ current: refs.parts }} />
          </group>
        </group>
      </group>
    </group>
  )
}
