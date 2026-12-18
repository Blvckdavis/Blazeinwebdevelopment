import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { CELLS, TERRAIN_SIZE, rocks, snowHeight, trailX } from '../three/terrain.js'

const markers = []
for (let z = -70; z <= 70; z += 10) {
  for (const side of [-1, 1]) markers.push([trailX(z) + side * 4.4, z])
}

export default function DrivingCourse() {
  const stoneRef = useRef()
  const poleRef = useRef()
  const tipRef = useRef()
  const terrain = useMemo(() => {
    const geo = new THREE.PlaneGeometry(TERRAIN_SIZE, TERRAIN_SIZE, CELLS, CELLS)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    const colors = new Float32Array(pos.count * 3)
    const snow = new THREE.Color('#e7f1fa')
    const track = new THREE.Color('#a9c0d0')
    const color = new THREE.Color()
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i)
      pos.setY(i, snowHeight(x, z))
      const distance = Math.abs(x - trailX(z))
      const rut = Math.exp(-((distance - 1.05) ** 2) / 0.6)
      const blend = 0.52 * rut + 0.23 * Math.exp(-distance * distance / 12)
      color.copy(snow).lerp(track, blend).multiplyScalar(0.98 + 0.02 * Math.sin(x + z)).toArray(colors, i * 3)
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    return geo
  }, [])

  useLayoutEffect(() => {
    const stamp = new THREE.Object3D()
    const place = (mesh, i, x, y, z) => {
      stamp.position.set(x, y, z)
      stamp.updateMatrix()
      mesh.setMatrixAt(i, stamp.matrix)
    }
    rocks.forEach(({x, z, r, angle}, i) => {
      stamp.rotation.set(0.12, angle, 0.19)
      stamp.scale.set(r, r * 0.7, r * 0.88)
      place(stoneRef.current, i, x, snowHeight(x, z) + r * 0.14, z)
    })
    stamp.scale.setScalar(1)
    stamp.rotation.set(0, 0, 0)
    markers.forEach(([x, z], i) => {
      const h = snowHeight(x, z)
      place(poleRef.current, i, x, h + 0.45, z)
      place(tipRef.current, i, x, h + 0.91, z)
    })
    for (const mesh of [stoneRef.current, poleRef.current, tipRef.current]) {
      mesh.instanceMatrix.needsUpdate = true
      mesh.computeBoundingSphere()
    }
  }, [])

  return <group>
    <mesh geometry={terrain} receiveShadow><meshStandardMaterial vertexColors roughness={1} /></mesh>
    <instancedMesh ref={stoneRef} args={[null, null, rocks.length]}><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial flatShading color="#677989" /></instancedMesh>
    <instancedMesh ref={poleRef} args={[null, null, markers.length]}><cylinderGeometry args={[0.046, 0.057, 1, 6]} /><meshStandardMaterial color="#596774" /></instancedMesh>
    <instancedMesh ref={tipRef} args={[null, null, markers.length]}><cylinderGeometry args={[0.052, 0.052, 0.22, 6]} /><meshStandardMaterial color="#ec7432" /></instancedMesh>
  </group>
}
