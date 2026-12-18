import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { snowHeight } from '../three/terrain.js'

const COUNT = 128
export default function SnowSpray({ vehicleRefs, telemetryRef }) {
  const points = useRef()
  const pool = useMemo(() => ({
    positions: new Float32Array(COUNT * 3).fill(-500),
    velocities: new Float32Array(COUNT * 3),
    life: new Float32Array(COUNT), index: 0, carry: 0
  }), [])
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const truck = vehicleRefs.current.root
    if (!truck || !points.current) return
    const speed = telemetryRef.current.speed
    const sin = Math.sin(truck.rotation.y), cos = Math.cos(truck.rotation.y)
    pool.carry += Math.abs(speed) * 6 * dt
    const { positions, velocities, life } = pool
    while (pool.carry >= 1) {
      pool.carry--
      const i = pool.index
      pool.index = (i + 1) % COUNT
      const wheel = vehicleRefs.current.ranger.wheels[2 + i % 2]
      const k = i * 3
      const x = truck.position.x + wheel.x * cos + wheel.z * sin
      const z = truck.position.z - wheel.x * sin + wheel.z * cos
      positions[k] = x
      positions[k + 1] = snowHeight(x, z) + 0.12
      positions[k + 2] = z
      velocities[k] = -sin * speed * 0.28 + (Math.random() - 0.5) * 2
      velocities[k + 1] = 0.8 + Math.random() * (1 + Math.abs(speed) * 0.09)
      velocities[k + 2] = -cos * speed * 0.28 + (Math.random() - 0.5) * 2
      life[i] = 0.25 + Math.random() * 0.4
    }
    for (let i = 0; i < COUNT; i++) {
      if (life[i] <= 0) continue
      life[i] -= dt
      const k = i * 3
      velocities[k + 1] -= 5 * dt
      for (let axis = 0; axis < 3; axis++) positions[k + axis] += velocities[k + axis] * dt
      if (life[i] <= 0) positions[k + 1] = -500
    }
    points.current.geometry.attributes.position.needsUpdate = true
  })
  return <points ref={points} frustumCulled={false}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[pool.positions, 3]} usage={THREE.DynamicDrawUsage} /></bufferGeometry>
    <pointsMaterial size={0.095} color="#ffffff" transparent opacity={0.78} depthWrite={false} />
  </points>
}
