import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { HelixCurve } from '../../three/geometry.js'

const COILOVER_POSITIONS = [
  [0.62, 0.44, 1.58],
  [-0.62, 0.44, 1.58],
  [0.62, 0.44, -1.64],
  [-0.62, 0.44, -1.64],
]

const FAN_BLADES = Array.from({ length: 7 }, (_, i) => (i / 7) * Math.PI * 2)

export default function Internals({ mats, partRefs }) {
  const geom = useMemo(() => {
    const spring = new THREE.TubeGeometry(new HelixCurve(0.07, 0.34, 6), 96, 0.012, 6, false)

    const exhaustPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.2, 0.55, 1.4),
      new THREE.Vector3(-0.35, 0.36, 0.4),
      new THREE.Vector3(-0.42, 0.36, -1.2),
      new THREE.Vector3(-0.55, 0.38, -2.3),
      new THREE.Vector3(-0.62, 0.4, -2.62),
    ])
    const exhaustPipe = new THREE.TubeGeometry(exhaustPath, 48, 0.028, 10, false)

    const runners = [-0.22, -0.07, 0.08, 0.23].map((rz) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.14, 1.0, 1.72 + rz),
        new THREE.Vector3(0.32, 0.99, 1.72 + rz),
        new THREE.Vector3(0.36, 0.86, 1.72 + rz),
      ])
      return new THREE.TubeGeometry(curve, 14, 0.022, 8, false)
    })

    const cables = [-0.51, -0.65].map((x, i) => {
      const path = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, 1.05, 1.95), new THREE.Vector3(x, 1.12, 1.77),
        new THREE.Vector3(-0.43, 1.02, 1.47 - i * 0.09), new THREE.Vector3(-0.22, 0.91, 1.47 - i * 0.09),
      ])
      return new THREE.TubeGeometry(path, 16, 0.016, 6, false)
    })
    return { spring, exhaustPipe, runners, cables }
  }, [])

  return (
    <>
      {/* 2.3L EcoBoost Engine Assembly (ESTIMATED) */}
      <group ref={(el) => (partRefs.current.engine = el)}>
        <RoundedBox
          args={[0.56, 0.42, 0.66]}
          radius={0.03}
          smoothness={2}
          position={[0, 0.82, 1.72]}
          material={mats.engineAlloy}
          castShadow
        />
        <RoundedBox
          args={[0.42, 0.11, 0.58]}
          radius={0.025}
          smoothness={2}
          position={[0, 1.08, 1.72]}
          material={mats.valveCover}
          castShadow
        />
        {/* Intake Plenum + 4 Curved Runners (+X side) */}
        <RoundedBox
          args={[0.14, 0.13, 0.56]}
          radius={0.02}
          smoothness={2}
          position={[0.36, 0.84, 1.72]}
          material={mats.engineIntake}
        />
        {geom.runners.map((geo, i) => (
          <mesh key={i} geometry={geo} material={mats.engineIntake} />
        ))}
        {/* Compact Turbocharger Snail (-X side) */}
        <mesh position={[-0.35, 0.82, 1.72]} rotation={[0, Math.PI / 2, 0]} material={mats.engineAlloy}>
          <torusGeometry args={[0.08, 0.035, 10, 20]} />
        </mesh>
        <mesh position={[-0.35, 0.82, 1.78]} rotation={[Math.PI / 2, 0, 0]} material={mats.engineIntake}>
          <cylinderGeometry args={[0.06, 0.06, 0.1, 14]} />
        </mesh>
      </group>

      {/* Radiator & Cooling Fan (ESTIMATED) */}
      <group ref={(el) => (partRefs.current.radiator = el)}>
        <mesh position={[0, 0.86, 2.42]} material={mats.radiator} castShadow>
          <boxGeometry args={[1.1, 0.42, 0.05]} />
        </mesh>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh
            key={i}
            position={[-0.45 + i * 0.1, 0.86, 2.45]}
            material={mats.frameSteel}
          >
            <boxGeometry args={[0.015, 0.38, 0.015]} />
          </mesh>
        ))}
        {/* Fan Shroud & 7 Blades */}
        <mesh position={[0, 0.86, 2.34]} rotation={[Math.PI / 2, 0, 0]} material={mats.intake}>
          <cylinderGeometry args={[0.06, 0.06, 0.05, 14]} />
        </mesh>
        {FAN_BLADES.map((a, i) => (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.12, 0.86 + Math.sin(a) * 0.12, 2.34]}
            rotation={[0, 0, a]}
            material={mats.trimBlack}
          >
            <boxGeometry args={[0.14, 0.035, 0.015]} />
          </mesh>
        ))}
      </group>

      {/* 12V Battery with Terminals (ESTIMATED) */}
      <group ref={(el) => (partRefs.current.battery = el)}>
        <RoundedBox
          args={[0.26, 0.22, 0.3]}
          radius={0.018}
          smoothness={2}
          position={[-0.58, 0.9, 2.02]}
          material={mats.battery}
          castShadow
        />
        {geom.cables.map((cable, i) => <mesh key={i} geometry={cable} material={mats.cable} />)}
        <mesh position={[-0.51, 1.03, 1.95]} material={mats.termRed}>
          <cylinderGeometry args={[0.022, 0.022, 0.045, 10]} />
        </mesh>
        <mesh position={[-0.65, 1.03, 1.95]} material={mats.termBlack}>
          <cylinderGeometry args={[0.022, 0.022, 0.045, 10]} />
        </mesh>
      </group>

      {/* Ladder Frame, Control Arms, Coilovers & Leaf Springs (ESTIMATED) */}
      <group ref={(el) => (partRefs.current.frame = el)}>
        {[-1, 1].map((side) => (
          <mesh
            key={`rail-${side}`}
            position={[side * 0.46, 0.43, 0.02]}
            material={mats.frameSteel}
            castShadow
          >
            <boxGeometry args={[0.1, 0.14, 4.8]} />
          </mesh>
        ))}
        {[-2.15, -1.1, 0.05, 1.15, 2.25].map((cz, i) => (
          <mesh key={`xm-${i}`} position={[0, 0.43, cz]} material={mats.frameSteel}>
            <boxGeometry args={[0.96, 0.09, 0.12]} />
          </mesh>
        ))}
        {/* Front Upper/Lower Control Arms */}
        {[-1, 1].map((side) => (
          <mesh
            key={`arm-${side}`}
            position={[side * 0.62, 0.42, 1.58]}
            material={mats.suspensionSteel}
          >
            <boxGeometry args={[0.36, 0.05, 0.18]} />
          </mesh>
        ))}
        {/* 4 Helical Coilover Springs + Dampers */}
        {COILOVER_POSITIONS.map(([cx, cy, cz], i) => (
          <group key={`coil-${i}`} position={[cx, cy, cz]}>
            <mesh geometry={geom.spring} material={mats.spring} />
            <mesh position={[0, 0.17, 0]} material={mats.suspensionSteel}>
              <cylinderGeometry args={[0.028, 0.028, 0.36, 10]} />
            </mesh>
          </group>
        ))}
        {/* Rear Leaf-Spring Stacks */}
        {[-1, 1].map((side) =>
          [0, 1, 2].map((layer) => (
            <mesh
              key={`leaf-${side}-${layer}`}
              position={[side * 0.56, 0.42 - layer * 0.018, -1.64]}
              material={mats.suspensionSteel}
            >
              <boxGeometry args={[0.06, 0.014, 0.95 - layer * 0.18]} />
            </mesh>
          ))
        )}
      </group>

      {/* Driveshaft, Rear Differential & Axle Tube (ESTIMATED) */}
      <group ref={(el) => (partRefs.current.driveshaft = el)}>
        <mesh position={[0, 0.47, -0.18]} rotation={[Math.PI / 2, 0, 0]} material={mats.driveshaft}>
          <cylinderGeometry args={[0.038, 0.038, 2.75, 14]} />
        </mesh>
        <mesh position={[0, 0.43, -1.64]} material={mats.driveshaft}>
          <sphereGeometry args={[0.16, 14, 12]} />
        </mesh>
        <mesh position={[0, 0.42, -1.64]} rotation={[0, 0, Math.PI / 2]} material={mats.frameSteel}>
          <cylinderGeometry args={[0.05, 0.05, 1.62, 14]} />
        </mesh>
      </group>

      {/* Exhaust Pipe & Muffler (ESTIMATED) */}
      <group ref={(el) => (partRefs.current.exhaust = el)}>
        <mesh geometry={geom.exhaustPipe} material={mats.exhaust} castShadow />
        <mesh
          position={[-0.41, 0.36, -1.0]}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.exhaust}
        >
          <cylinderGeometry args={[0.105, 0.105, 0.55, 16]} />
        </mesh>
      </group>

      {/* Fuel Tank (ESTIMATED) */}
      <group ref={(el) => (partRefs.current.fuelTank = el)}>
        <RoundedBox
          args={[0.46, 0.24, 0.92]}
          radius={0.04}
          smoothness={2}
          position={[0.4, 0.52, -0.65]}
          material={mats.fuelTank}
          castShadow
        />
      </group>

      {/* Cabin Seats, Rear Jump Bench, Console & Steering Wheel (ESTIMATED) */}
      <group ref={(el) => (partRefs.current.cabin = el)}>
        {[-0.38, 0.38].map((sx, idx) => (
          <group key={idx}>
            <RoundedBox
              args={[0.46, 0.13, 0.46]}
              radius={0.03}
              smoothness={2}
              position={[sx, 0.84, 0.18]}
              material={mats.seat}
            />
            <RoundedBox
              args={[0.44, 0.52, 0.12]}
              radius={0.03}
              smoothness={2}
              position={[sx, 1.13, -0.02]}
              rotation={[-0.18, 0, 0]}
              material={mats.seat}
            />
            <RoundedBox
              args={[0.2, 0.15, 0.09]}
              radius={0.025}
              smoothness={2}
              position={[sx, 1.46, -0.08]}
              material={mats.seat}
            />
          </group>
        ))}
        {/* SuperCab Rear Jump Bench */}
        <RoundedBox
          args={[1.26, 0.12, 0.34]}
          radius={0.025}
          smoothness={2}
          position={[0, 0.84, -0.35]}
          material={mats.seat}
        />
        <RoundedBox
          args={[1.26, 0.42, 0.09]}
          radius={0.02}
          smoothness={2}
          position={[0, 1.09, -0.49]}
          material={mats.seat}
        />
        {/* Center Console & Dash */}
        <RoundedBox
          args={[0.26, 0.28, 0.72]}
          radius={0.02}
          smoothness={2}
          position={[0, 0.92, 0.28]}
          material={mats.intake}
        />
        <RoundedBox
          args={[1.44, 0.25, 0.34]}
          radius={0.03}
          smoothness={2}
          position={[0, 1.12, 0.68]}
          material={mats.trimBlack}
        />
        {/* Steering Wheel & Column (+X = US Driver Side) */}
        <mesh position={[0.38, 1.21, 0.46]} rotation={[0.38, 0, 0]} material={mats.trimBlack}>
          <torusGeometry args={[0.16, 0.022, 10, 22]} />
        </mesh>
        <mesh position={[0.38, 1.16, 0.56]} rotation={[1.2, 0, 0]} material={mats.intake}>
          <cylinderGeometry args={[0.028, 0.028, 0.26, 10]} />
        </mesh>
      </group>
    </>
  )
}
