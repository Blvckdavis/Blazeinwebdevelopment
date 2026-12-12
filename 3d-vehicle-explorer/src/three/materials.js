import * as THREE from 'three'

export const SHELL_KEYS = new Set([
  'paint',
  'glass',
  'trimBlack',
  'grilleGray',
  'skidSilver',
  'headlightLens',
  'drl',
  'amber',
  'tailRed',
  'reverseWhite',
  'fordBlue',
  'plateYellow',
  'bedliner',
])

export function createMaterials() {
  const mats = {
    // Saber Metallic Orange clearcoat automotive finish
    paint: new THREE.MeshPhysicalMaterial({
      color: '#c4651a',
      metalness: 0.55,
      roughness: 0.32,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    }),
    // Tinted reflective automotive glazing
    glass: new THREE.MeshPhysicalMaterial({
      color: '#0b121b',
      metalness: 0.65,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.72,
    }),
    // Matte exterior trim, bumpers, flares, mirrors, running boards
    trimBlack: new THREE.MeshStandardMaterial({
      color: '#1b1e24',
      metalness: 0.15,
      roughness: 0.7,
    }),
    grilleGray: new THREE.MeshStandardMaterial({
      color: '#2a2e36',
      metalness: 0.3,
      roughness: 0.58,
    }),
    skidSilver: new THREE.MeshStandardMaterial({
      color: '#b9c0ca',
      metalness: 0.8,
      roughness: 0.3,
    }),
    chrome: new THREE.MeshStandardMaterial({
      color: '#cfd5de',
      metalness: 0.9,
      roughness: 0.22,
    }),
    rimPocket: new THREE.MeshStandardMaterial({
      color: '#2b3039',
      metalness: 0.6,
      roughness: 0.45,
    }),
    tyre: new THREE.MeshStandardMaterial({
      color: '#16181c',
      metalness: 0.05,
      roughness: 0.92,
    }),
    headlightLens: new THREE.MeshStandardMaterial({
      color: '#fff2d8',
      emissive: '#ffd28e',
      emissiveIntensity: 0.6,
      metalness: 0.2,
      roughness: 0.15,
    }),
    drl: new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#ffffff',
      emissiveIntensity: 2.5,
      toneMapped: false,
    }),
    amber: new THREE.MeshStandardMaterial({
      color: '#ff7b00',
      emissive: '#ff6200',
      emissiveIntensity: 0.5,
      roughness: 0.3,
    }),
    tailRed: new THREE.MeshStandardMaterial({
      color: '#b81822',
      emissive: '#6e0a12',
      emissiveIntensity: 0.5,
      roughness: 0.24,
    }),
    reverseWhite: new THREE.MeshStandardMaterial({
      color: '#eef2f7',
      emissive: '#c8d2e0',
      emissiveIntensity: 0.3,
      roughness: 0.22,
    }),
    fordBlue: new THREE.MeshStandardMaterial({
      color: '#12479b',
      metalness: 0.5,
      roughness: 0.25,
    }),
    plateYellow: new THREE.MeshStandardMaterial({
      color: '#d99b1e',
      metalness: 0.1,
      roughness: 0.45,
    }),
    bedliner: new THREE.MeshStandardMaterial({
      color: '#121418',
      metalness: 0.06,
      roughness: 0.95,
    }),

    // Internal / Estimated Mechanical Components (stay opaque in X-Ray)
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
    rotor: new THREE.MeshStandardMaterial({
      color: '#8f969f',
      metalness: 0.85,
      roughness: 0.28,
    }),
    caliper: new THREE.MeshStandardMaterial({
      color: '#c23b22',
      metalness: 0.4,
      roughness: 0.38,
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

  for (const [key, mat] of Object.entries(mats)) {
    mat.userData.orig = {
      transparent: mat.transparent,
      opacity: mat.opacity,
      depthWrite: mat.depthWrite,
    }
    mat.userData.isShell = SHELL_KEYS.has(key)
  }

  return mats
}

export function applyRenderMode(mats, mode) {
  for (const mat of Object.values(mats)) {
    const orig = mat.userData.orig
    mat.wireframe = mode === 'wireframe'

    if (mode === 'xray' && mat.userData.isShell) {
      mat.transparent = true
      mat.opacity = 0.12
      mat.depthWrite = false
    } else {
      mat.transparent = orig.transparent
      mat.opacity = orig.opacity
      mat.depthWrite = orig.depthWrite
    }
    mat.needsUpdate = true
  }
}

export function disposeMaterials(mats) {
  for (const mat of Object.values(mats)) {
    mat.dispose()
  }
}
