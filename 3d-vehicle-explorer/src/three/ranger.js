import * as THREE from 'three'
import { WHEEL_SPECS } from '../data/parts.js'

// Bumper-to-bumper length of the original v3 assembly, in meters.
const LENGTH = 5.45

// The supplied OBJ export merges every surface into one indexed mesh. The
// tread, rim and inner wheel cap occupy distinct islands in its 1024px atlas.
function isWheelFace(u, v) {
  const treadOrRim = u >= 213 && u <= 499 && v < 327
  const innerCap = u >= 507 && u <= 576 && v >= 112 && v <= 183
  const rimBarrel = u > 500 && u < 610 && v > 200 && v < 310
  return treadOrRim || innerCap || rimBarrel
}

function extractGeometry(source, indices) {
  const geometry = new THREE.BufferGeometry()
  for (const key of ['position', 'normal', 'uv']) {
    const attr = source.getAttribute(key)
    const values = new Float32Array(indices.length * attr.itemSize)
    const subset = new THREE.BufferAttribute(values, attr.itemSize)
    indices.forEach((index, i) => subset.copyAt(i, attr, index))
    geometry.setAttribute(key, subset)
  }
  geometry.computeBoundingBox()
  return geometry
}

export function prepareRanger(scene) {
  scene.updateMatrixWorld(true)
  const bounds = new THREE.Box3().setFromObject(scene, true)
  const center = bounds.getCenter(new THREE.Vector3())
  const scale = LENGTH / (bounds.max.z - bounds.min.z)
  const transform = new THREE.Matrix4()
    .makeTranslation(-center.x, -bounds.min.y, -center.z)
    .premultiply(new THREE.Matrix4().makeScale(scale, scale, scale))

  let truck
  scene.traverse(node => {
    if (node.isMesh && node.material.map) truck = node
  })
  // Bake the file's Z-up conversion before calculating wheel pivots. Keep
  // drei's cached geometry, texture and source material reusable and untouched.
  const geometry = truck.geometry.clone().applyMatrix4(truck.matrixWorld).applyMatrix4(transform)
  const { position, uv } = geometry.attributes
  const indices = geometry.index.array
  const body = []
  const rims = WHEEL_SPECS.map(() => [])
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i], b = indices[i + 1], c = indices[i + 2]
    const u = (uv.getX(a) + uv.getX(b) + uv.getX(c)) * 1024 / 3
    const v = (uv.getY(a) + uv.getY(b) + uv.getY(c)) * 1024 / 3
    if (isWheelFace(u, v)) {
      const front = position.getZ(a) > 0
      const side = Math.sign(position.getX(a))
      const wheel = WHEEL_SPECS.findIndex(spec => spec.front === front && spec.side === side)
      rims[wheel].push(a, b, c)
    } else {
      body.push(a, b, c)
    }
  }

  const wheels = WHEEL_SPECS.map((spec, i) => {
    const wheel = extractGeometry(geometry, rims[i])
    const hub = wheel.boundingBox.getCenter(new THREE.Vector3())
    const radius = hub.y - wheel.boundingBox.min.y
    wheel.translate(-hub.x, -hub.y, -hub.z)
    return { ...spec, geometry: wheel, x: hub.x, z: hub.z, radius }
  })
  const shell = extractGeometry(geometry, body)
  geometry.dispose()
  return {
    shell, wheels, source: truck.material,
    wheelbase: wheels[0].z - wheels[2].z,
    track: wheels[0].x - wheels[1].x,
  }
}
