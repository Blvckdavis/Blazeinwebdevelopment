import { useMemo } from 'react'
import * as THREE from 'three'

export const OBSTACLES = [
  { type: 'bump', x: 0, z: 7.2, width: 5.4, length: 1.15, height: 0.16, label: 'Speed Bump 1' },
  { type: 'bump', x: 0, z: 12.6, width: 5.4, length: 1.15, height: 0.18, label: 'Speed Bump 2' },
  { type: 'ramp', x: -8.5, z: 7.5, width: 4.4, length: 6.4, height: 0.48, label: 'Suspension Ramp' },
]

export function sampleTerrain(wx, wz) {
  let maxH = 0
  let hitLabel = 'Flat Track'

  for (const ob of OBSTACLES) {
    const dx = Math.abs(wx - ob.x)
    const dz = Math.abs(wz - ob.z)
    if (dx <= ob.width * 0.5 && dz <= ob.length * 0.5) {
      let h = 0
      if (ob.type === 'bump') {
        const norm = dz / (ob.length * 0.5)
        h = ob.height * Math.cos(norm * Math.PI * 0.5)
      } else if (ob.type === 'ramp') {
        const halfL = ob.length * 0.5
        const deckHalf = halfL * 0.28
        if (dz <= deckHalf) {
          h = ob.height
        } else {
          const t = 1 - (dz - deckHalf) / (halfL - deckHalf)
          h = ob.height * Math.max(0, t)
        }
      }
      if (h > maxH) {
        maxH = h
        hitLabel = ob.label
      }
    }
  }
  return { height: maxH, label: hitLabel }
}

const LANE_STRIPS = Array.from({ length: 9 }, (_, i) => -4 + i * 3.2)
const CONE_COORDS = [
  [-14, -8],
  [10, -8],
  [-14, 24],
  [10, 24],
  [-14, 8],
  [10, 8],
  [-2, -8],
  [-2, 24],
]

export default function DrivingCourse({ visible }) {
  const rampGeo = useMemo(() => {
    const ob = OBSTACLES[2]
    const shape = new THREE.Shape()
    const halfL = ob.length / 2
    const deckHalf = halfL * 0.28
    shape.moveTo(-halfL, 0)
    shape.lineTo(-deckHalf, ob.height)
    shape.lineTo(deckHalf, ob.height)
    shape.lineTo(halfL, 0)
    shape.closePath()

    const geo = new THREE.ExtrudeGeometry(shape, { depth: ob.width, bevelEnabled: false })
    geo.translate(0, 0, -ob.width / 2)
    geo.rotateY(Math.PI / 2)
    geo.computeVertexNormals()
    return geo
  }, [])

  const bumpGeos = useMemo(() => {
    return OBSTACLES.filter((o) => o.type === 'bump').map((ob) => {
      const segW = ob.width / 6
      const g = new THREE.CylinderGeometry(ob.height, ob.height, segW, 12, 1, false, 0, Math.PI)
      g.rotateZ(Math.PI / 2)
      g.scale(1, 1, (ob.length * 0.5) / ob.height)
      return { ob, segW, geo: g }
    })
  }, [])

  return (
    <group visible={visible}>
      {/* Asphalt Pad */}
      <mesh position={[-2, 0.005, 8]} receiveShadow>
        <boxGeometry args={[36, 0.02, 42]} />
        <meshStandardMaterial color="#181c24" roughness={0.88} metalness={0.05} />
      </mesh>

      {/* Dashed Lane Guide */}
      {LANE_STRIPS.map((z, i) => (
        <mesh key={i} position={[0, 0.012, z]} receiveShadow>
          <boxGeometry args={[0.14, 0.015, 1.5]} />
          <meshStandardMaterial color="#dce3ee" roughness={0.7} />
        </mesh>
      ))}

      {/* Segmented Yellow & Black Speed Bumps */}
      {bumpGeos.map(({ ob, segW, geo }, bIdx) =>
        Array.from({ length: 6 }, (_, i) => (
          <mesh
            key={`bump-${bIdx}-${i}`}
            geometry={geo}
            position={[ob.x - ob.width / 2 + segW * (i + 0.5), 0.015, ob.z]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={i % 2 === 0 ? '#f0b429' : '#20242d'} roughness={0.6} />
          </mesh>
        ))
      )}

      {/* Suspension Ramp + Yellow Side Rails */}
      <mesh geometry={rampGeo} position={[-8.5, 0.012, 7.5]} castShadow receiveShadow>
        <meshStandardMaterial color="#374051" roughness={0.72} metalness={0.2} />
      </mesh>
      {[-2.12, 2.12].map((ox, i) => (
        <mesh key={i} position={[-8.5 + ox, 0.51, 7.5]}>
          <boxGeometry args={[0.1, 0.04, 2.15]} />
          <meshStandardMaterial color="#f0b429" roughness={0.55} />
        </mesh>
      ))}

      {/* Perimeter Safety Cones */}
      {CONE_COORDS.map(([cx, cz], i) => (
        <group key={i} position={[cx, 0.01, cz]}>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.4, 0.05, 0.4]} />
            <meshStandardMaterial color="#20242d" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.3, 0]} castShadow>
            <coneGeometry args={[0.18, 0.52, 12]} />
            <meshStandardMaterial color="#e85d1a" roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
