import * as THREE from 'three'

export function createMaterials() {
  const mats = {
    trimBlack: new THREE.MeshStandardMaterial({
      color: '#1b1e24',
      metalness: 0.15,
      roughness: 0.7,
    }),
    frameSteel: new THREE.MeshStandardMaterial({
      color: '#3a404c',
      metalness: 0.62,
      roughness: 0.55,
    }),
    engineAlloy: new THREE.MeshStandardMaterial({
      color: '#9aa6b8',
      metalness: 0.78,
      roughness: 0.35,
    }),
    valveCover: new THREE.MeshStandardMaterial({
      color: '#b0262c',
      metalness: 0.35,
      roughness: 0.42,
    }),
    intake: new THREE.MeshStandardMaterial({
      color: '#2b3340',
      metalness: 0.25,
      roughness: 0.65,
    }),
    radiator: new THREE.MeshStandardMaterial({
      color: '#4a5363',
      metalness: 0.7,
      roughness: 0.45,
    }),
    battery: new THREE.MeshStandardMaterial({
      color: '#1d2533',
      roughness: 0.6,
    }),
    termRed: new THREE.MeshStandardMaterial({
      color: '#c92a2a',
      roughness: 0.4,
    }),
    termBlack: new THREE.MeshStandardMaterial({
      color: '#15181e',
      roughness: 0.5,
    }),
    spring: new THREE.MeshStandardMaterial({
      color: '#e0b324',
      metalness: 0.55,
      roughness: 0.32,
    }),
    exhaust: new THREE.MeshStandardMaterial({
      color: '#9a9fa6',
      metalness: 0.82,
      roughness: 0.3,
    }),
    fuelTank: new THREE.MeshStandardMaterial({
      color: '#3f5e54',
      metalness: 0.2,
      roughness: 0.68,
    }),
    seat: new THREE.MeshStandardMaterial({
      color: '#3b3e47',
      metalness: 0.05,
      roughness: 0.88,
    }),
    driveshaft: new THREE.MeshStandardMaterial({
      color: '#5c8fd6',
      metalness: 0.75,
      roughness: 0.3,
    }),
  }

  mats.cable = mats.termBlack.clone()
  mats.engineIntake = mats.intake.clone()
  mats.suspensionSteel = mats.frameSteel.clone()
  for (const mat of Object.values(mats)) mat.userData.base = mat.color.clone()
  return mats
}

export function applyRenderMode(mats, mode) {
  const wireframe = mode === 'wireframe'
  const highlight = mode === 'xray'
  for (const [key, mat] of Object.entries(mats)) {
    const mechanical = !['seat', 'trimBlack', 'intake'].includes(key)
    mat.color.copy(mat.userData.base)
    if (highlight && mechanical) mat.color.set('#532000')
    mat.wireframe = wireframe
    mat.emissive.set(wireframe ? '#38bdf8' : highlight && mechanical ? '#f97316' : '#000000')
    mat.emissiveIntensity = 1
    mat.toneMapped = !highlight && !wireframe
    mat.needsUpdate = true
  }
}

export function disposeMaterials(mats) {
  for (const mat of Object.values(mats)) {
    mat.dispose()
  }
}
