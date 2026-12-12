import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { easing } from 'maath'
import * as THREE from 'three'

const KEYFRAMES = [
  { p: 0.0, cam: [0, 0.18, 5.85], look: [0, -0.18, 0], modelX: 0.85 },
  { p: 0.25, cam: [2.35, 0.25, 4.75], look: [-0.05, -0.22, 0], modelX: 0.98 },
  { p: 0.5, cam: [-1.55, 0.72, 5.15], look: [0.35, -0.15, 0], modelX: -1.35 },
  { p: 0.72, cam: [0.65, 2.35, 5.2], look: [-0.45, 0.02, 0], modelX: 1.35 },
  { p: 0.88, cam: [0, 0.4, 8.2], look: [0, -0.2, 0], modelX: 0 },
  { p: 1.0, cam: [0, 0.4, 8.2], look: [0, -0.2, 0], modelX: 0 },
]

function sampleKeyframes(p, targetCam, targetLook) {
  const clamped = Math.max(0, Math.min(1, p))
  let a = KEYFRAMES[0]
  let b = KEYFRAMES[KEYFRAMES.length - 1]

  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (clamped >= KEYFRAMES[i].p && clamped <= KEYFRAMES[i + 1].p) {
      a = KEYFRAMES[i]
      b = KEYFRAMES[i + 1]
      break
    }
  }

  const span = b.p - a.p || 1
  const t = (clamped - a.p) / span
  const smooth = t * t * (3 - 2 * t)

  targetCam.set(
    THREE.MathUtils.lerp(a.cam[0], b.cam[0], smooth),
    THREE.MathUtils.lerp(a.cam[1], b.cam[1], smooth),
    THREE.MathUtils.lerp(a.cam[2], b.cam[2], smooth)
  )
  targetLook.set(
    THREE.MathUtils.lerp(a.look[0], b.look[0], smooth),
    THREE.MathUtils.lerp(a.look[1], b.look[1], smooth),
    THREE.MathUtils.lerp(a.look[2], b.look[2], smooth)
  )
  return THREE.MathUtils.lerp(a.modelX, b.modelX, smooth)
}

export default function CameraRig({ modelOffsetRef }) {
  const scrollProgressRef = useRef(0)
  const lookCurrent = useRef(new THREE.Vector3(0, -0.18, 0))
  const camTarget = useRef(new THREE.Vector3(0, 0.18, 5.85))
  const lookTarget = useRef(new THREE.Vector3(0, -0.18, 0))
  const { size } = useThree()

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const isMobile = size.width < 768
    const rawModelX = sampleKeyframes(
      scrollProgressRef.current,
      camTarget.current,
      lookTarget.current
    )

    if (isMobile) {
      camTarget.current.z += 2.15
      camTarget.current.x *= 0.45
      lookTarget.current.x = 0
      lookTarget.current.y -= 0.08
    }

    if (modelOffsetRef?.current) {
      modelOffsetRef.current.x = isMobile ? 0 : rawModelX
    }

    easing.damp3(state.camera.position, camTarget.current, 0.35, dt)
    easing.damp3(lookCurrent.current, lookTarget.current, 0.35, dt)
    state.camera.lookAt(lookCurrent.current)
  })

  return null
}
