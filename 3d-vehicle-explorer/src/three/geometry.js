import * as THREE from 'three'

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
