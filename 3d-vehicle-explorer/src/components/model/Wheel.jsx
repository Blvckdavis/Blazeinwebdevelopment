import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const SPOKE_ANGLES = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2)
const VENT_ANGLES = Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2)

export default function Wheel({ spec, mats, spinRef, steerRef, mountRef }) {
  const { x, z, side } = spec
  const inboardX = -side * 0.09

  const shared = useMemo(() => {
    const tyre = new THREE.CylinderGeometry(0.41, 0.41, 0.27, 32)
    tyre.rotateZ(Math.PI / 2)

    const treadGroove = new THREE.TorusGeometry(0.408, 0.008, 6, 32)
    treadGroove.rotateY(Math.PI / 2)

    const barrel = new THREE.CylinderGeometry(0.255, 0.255, 0.275, 24)
    barrel.rotateZ(Math.PI / 2)

    const lip = new THREE.TorusGeometry(0.255, 0.018, 8, 28)
    lip.rotateY(Math.PI / 2)

    const spoke = new THREE.BoxGeometry(0.285, 0.215, 0.025)
    const hub = new THREE.CylinderGeometry(0.068, 0.068, 0.29, 16)
    hub.rotateZ(Math.PI / 2)

    const rotorDisc = new THREE.CylinderGeometry(0.19, 0.19, 0.012, 24)
    rotorDisc.rotateZ(Math.PI / 2)

    const ventFin = new THREE.BoxGeometry(0.014, 0.055, 0.012)

    return { tyre, treadGroove, barrel, lip, spoke, hub, rotorDisc, ventFin }
  }, [])

  return (
    <group ref={mountRef} position={[x, 0.41, z]}>
      <group ref={steerRef}>
        {/* Spinning wheel + ventilated rotor */}
        <group ref={spinRef}>
          <mesh geometry={shared.tyre} material={mats.tyre} castShadow receiveShadow />
          <mesh
            geometry={shared.treadGroove}
            material={mats.trimBlack}
            position={[-0.06, 0, 0]}
          />
          <mesh
            geometry={shared.treadGroove}
            material={mats.trimBlack}
            position={[0.06, 0, 0]}
          />

          {/* Alloy Barrel & Outer Machined Rim Lips */}
          <mesh geometry={shared.barrel} material={mats.rimPocket} />
          <mesh geometry={shared.lip} material={mats.chrome} position={[0.132, 0, 0]} />
          <mesh geometry={shared.lip} material={mats.chrome} position={[-0.132, 0, 0]} />

          {/* 6 Twin Machined Alloy Spokes (12 spokes total) */}
          {SPOKE_ANGLES.map((angle, idx) =>
            [-0.07, 0.07].map((delta, j) => {
              const a = angle + delta
              return (
                <mesh
                  key={`${idx}-${j}`}
                  geometry={shared.spoke}
                  material={mats.chrome}
                  position={[0, Math.cos(a) * 0.13, Math.sin(a) * 0.13]}
                  rotation={[a, 0, 0]}
                />
              )
            })
          )}

          {/* Center Hub Cap */}
          <mesh geometry={shared.hub} material={mats.rimPocket} />

          {/* Estimated Ventilated Brake Rotor (spins with wheel) */}
          <mesh
            geometry={shared.rotorDisc}
            material={mats.rotor}
            position={[inboardX - 0.012, 0, 0]}
          />
          <mesh
            geometry={shared.rotorDisc}
            material={mats.rotor}
            position={[inboardX + 0.012, 0, 0]}
          />
          {VENT_ANGLES.map((a, idx) => (
            <mesh
              key={`vent-${idx}`}
              geometry={shared.ventFin}
              material={mats.rimPocket}
              position={[inboardX, Math.cos(a) * 0.145, Math.sin(a) * 0.145]}
              rotation={[a, 0, 0]}
            />
          ))}
        </group>

        {/* Estimated Fixed Brake Caliper (attached to steerPivot, does not spin) */}
        <RoundedBox
          args={[0.056, 0.115, 0.072]}
          radius={0.012}
          smoothness={2}
          position={[inboardX, 0.115, -0.11]}
          material={mats.caliper}
        />
      </group>
    </group>
  )
}
