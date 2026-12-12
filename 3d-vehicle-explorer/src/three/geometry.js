import * as THREE from 'three'

/**
 * Extrudes a 2D side-profile shape (drawn in shape X = vehicle Z, Y = height)
 * centered symmetrically along world X.
 */
export function extrudeSideProfile(buildShape, width, bevel = 0.03) {
  const shape = new THREE.Shape()
  buildShape(shape)

  const depth = Math.max(0.02, width - 2 * bevel)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 24,
  })

  geo.translate(0, 0, -depth / 2)
  geo.rotateY(-Math.PI / 2)
  geo.computeVertexNormals()
  return geo
}

/**
 * Parametric helical curve used for procedural coilover suspension springs.
 */
export class HelixCurve extends THREE.Curve {
  constructor(radius = 0.07, height = 0.34, turns = 6) {
    super()
    this.radius = radius
    this.height = height
    this.turns = turns
  }

  getPoint(t, optionalTarget = new THREE.Vector3()) {
    const angle = t * this.turns * Math.PI * 2
    const x = Math.cos(angle) * this.radius
    const z = Math.sin(angle) * this.radius
    const y = t * this.height
    return optionalTarget.set(x, y, z)
  }
}
