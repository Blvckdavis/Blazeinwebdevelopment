import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { snowHeight } from '../three/terrain.js'

// A small contact shadow follows the snow without a second vehicle render pass.
export default function TruckShadow({vehicleRefs}) {
  const previous = useRef([Infinity, Infinity, Infinity])
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(3.4, 7, 10, 16)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    const colors = new Float32Array(pos.count * 4)
    for (let i = 0; i < pos.count; i++) {
      const radius = (pos.getX(i) / 1.7) ** 4 + (pos.getZ(i) / 3.5) ** 4
      colors.set([0.07, 0.12, 0.17, Math.max(0, 1 - radius) ** 2 * 0.32], 4 * i)
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 4))
    geo.userData.local = pos.array.slice()
    return geo
  }, [])
  useFrame(() => {
    const truck = vehicleRefs.current.root
    if (!truck) return
    const {x, z} = truck.position, yaw = truck.rotation.y
    const prev = previous.current
    if (prev[0] === x && prev[1] === z && prev[2] === yaw) return
    prev[0] = x; prev[1] = z; prev[2] = yaw
    const sin = Math.sin(yaw), cos = Math.cos(yaw)
    const pos = geometry.attributes.position
    const local = geometry.userData.local
    for (let i = 0; i < pos.count; i++) {
      const lx = local[i * 3], lz = local[i * 3 + 2]
      const wx = x + lx * cos + lz * sin, wz = z - lx * sin + lz * cos
      pos.setXYZ(i, wx, snowHeight(wx, wz) + 0.035, wz)
    }
    pos.needsUpdate = true
  })
  return <mesh geometry={geometry} frustumCulled={false}>
    <meshBasicMaterial vertexColors transparent depthWrite={false} polygonOffset polygonOffsetFactor={-1} />
  </mesh>
}
