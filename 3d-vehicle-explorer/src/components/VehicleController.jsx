import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { WHEEL_SPECS } from '../data/parts.js'
import { sampleTerrain } from './DrivingCourse.jsx'

export default function VehicleController({
  driving,
  aboutOpen,
  resetToken,
  vehicleRefs,
  telemetryRef,
  onTriggerReset,
}) {
  const { camera, controls } = useThree()

  const keysRef = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    brake: false,
  })

  const driveRef = useRef({
    x: 0,
    z: 0,
    heading: 0,
    speed: 0,
    steerAngle: 0,
    pitch: 0,
    roll: 0,
    heave: 0,
  })

  const desiredCam = useRef(new THREE.Vector3())
  const desiredLook = useRef(new THREE.Vector3())

  const resetPose = () => {
    const d = driveRef.current
    d.x = 0
    d.z = 0
    d.heading = 0
    d.speed = 0
    d.steerAngle = 0
    d.pitch = 0
    d.roll = 0
    d.heave = 0

    if (vehicleRefs.current.root) {
      vehicleRefs.current.root.position.set(0, 0, 0)
      vehicleRefs.current.root.rotation.set(0, 0, 0)
    }
    if (vehicleRefs.current.suspension) {
      vehicleRefs.current.suspension.position.set(0, 0, 0)
      vehicleRefs.current.suspension.rotation.set(0, 0, 0)
    }
    Object.values(vehicleRefs.current.wheelSteers).forEach((p) => {
      if (p) p.rotation.y = 0
    })

    telemetryRef.current = { speedKmh: 0, gear: 'P', terrain: 'Flat Track' }
  }

  useEffect(() => {
    resetPose()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [driving, resetToken])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (aboutOpen) return
      const k = e.key.toLowerCase()
      if (k === 'w' || e.key === 'ArrowUp') {
        keysRef.current.forward = true
        if (driving) e.preventDefault()
      }
      if (k === 's' || e.key === 'ArrowDown') {
        keysRef.current.backward = true
        if (driving) e.preventDefault()
      }
      if (k === 'a' || e.key === 'ArrowLeft') {
        keysRef.current.left = true
        if (driving) e.preventDefault()
      }
      if (k === 'd' || e.key === 'ArrowRight') {
        keysRef.current.right = true
        if (driving) e.preventDefault()
      }
      if (e.code === 'Space') {
        keysRef.current.brake = true
        if (driving) e.preventDefault()
      }
      if (k === 'r') {
        onTriggerReset()
      }
    }

    const onKeyUp = (e) => {
      const k = e.key.toLowerCase()
      if (k === 'w' || e.key === 'ArrowUp') keysRef.current.forward = false
      if (k === 's' || e.key === 'ArrowDown') keysRef.current.backward = false
      if (k === 'a' || e.key === 'ArrowLeft') keysRef.current.left = false
      if (k === 'd' || e.key === 'ArrowRight') keysRef.current.right = false
      if (e.code === 'Space') keysRef.current.brake = false
    }

    const clearKeys = () => {
      keysRef.current.forward = false
      keysRef.current.backward = false
      keysRef.current.left = false
      keysRef.current.right = false
      keysRef.current.brake = false
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', clearKeys)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', clearKeys)
    }
  }, [aboutOpen, driving, onTriggerReset])

  useFrame((_, delta) => {
    if (!driving) return
    const dt = Math.min(delta, 0.05)
    const keys = keysRef.current
    const d = driveRef.current

    const accelRate = 9.5
    const reverseRate = 6.0
    const brakeRate = 18.0
    const drag = 2.4
    const maxForward = 14.5
    const maxReverse = -5.5

    if (keys.brake) {
      if (Math.abs(d.speed) < 0.25) {
        d.speed = 0
      } else {
        d.speed -= Math.sign(d.speed) * brakeRate * dt
      }
    } else if (keys.forward) {
      d.speed += accelRate * dt
    } else if (keys.backward) {
      d.speed -= reverseRate * dt
    } else {
      if (Math.abs(d.speed) < 0.08) {
        d.speed = 0
      } else {
        d.speed -= Math.sign(d.speed) * drag * dt
      }
    }

    d.speed = THREE.MathUtils.clamp(d.speed, maxReverse, maxForward)

    const targetSteer = (keys.left ? 1 : 0) - (keys.right ? 1 : 0)
    d.steerAngle = THREE.MathUtils.lerp(d.steerAngle, targetSteer * 0.44, Math.min(1, dt * 10))

    const wheelbase = 3.22
    if (Math.abs(d.speed) > 0.05) {
      const angularVel = (d.speed / wheelbase) * Math.tan(d.steerAngle)
      d.heading += angularVel * dt
    }

    d.x += Math.sin(d.heading) * d.speed * dt
    d.z += Math.cos(d.heading) * d.speed * dt
    d.x = THREE.MathUtils.clamp(d.x, -17.5, 13.5)
    d.z = THREE.MathUtils.clamp(d.z, -11, 27)

    const sinH = Math.sin(d.heading)
    const cosH = Math.cos(d.heading)
    let activeTerrain = 'Flat Track'
    const wheelHeights = []

    for (const spec of WHEEL_SPECS) {
      const wx = d.x + spec.x * cosH + spec.z * sinH
      const wz = d.z - spec.x * sinH + spec.z * cosH
      const sample = sampleTerrain(wx, wz)
      wheelHeights.push(sample.height)
      if (sample.height > 0.01) activeTerrain = sample.label
    }

    const frontAvg = (wheelHeights[0] + wheelHeights[1]) * 0.5
    const rearAvg = (wheelHeights[2] + wheelHeights[3]) * 0.5
    const leftAvg = (wheelHeights[0] + wheelHeights[2]) * 0.5
    const rightAvg = (wheelHeights[1] + wheelHeights[3]) * 0.5

    const targetHeave = (frontAvg + rearAvg) * 0.5
    const terrainPitch = -Math.atan2(frontAvg - rearAvg, wheelbase) * 1.15
    const accelSquat = (keys.forward ? -0.024 : 0) + (keys.brake && d.speed > 1 ? 0.036 : 0)
    const targetPitch = terrainPitch + accelSquat

    const terrainRoll = Math.atan2(leftAvg - rightAvg, 1.72) * 1.1
    const cornerRoll = -d.steerAngle * (d.speed / maxForward) * 0.075
    const targetRoll = terrainRoll + cornerRoll

    const damp = Math.min(1, dt * 12)
    d.heave = THREE.MathUtils.lerp(d.heave, targetHeave, damp)
    d.pitch = THREE.MathUtils.lerp(d.pitch, targetPitch, damp)
    d.roll = THREE.MathUtils.lerp(d.roll, targetRoll, damp)

    if (vehicleRefs.current.root) {
      vehicleRefs.current.root.position.set(d.x, d.heave, d.z)
      vehicleRefs.current.root.rotation.y = d.heading
    }
    if (vehicleRefs.current.suspension) {
      vehicleRefs.current.suspension.rotation.x = d.pitch
      vehicleRefs.current.suspension.rotation.z = d.roll
    }

    const spinDelta = (d.speed * dt) / 0.41
    for (const spec of WHEEL_SPECS) {
      const spin = vehicleRefs.current.wheelSpins[spec.id]
      if (spin) spin.rotation.x += spinDelta
      if (spec.front) {
        const steer = vehicleRefs.current.wheelSteers[spec.id]
        if (steer) steer.rotation.y = d.steerAngle
      }
    }

    // Smooth follow camera trailing behind the truck
    desiredCam.current.set(d.x - sinH * 7.4, 2.85 + d.heave * 0.5, d.z - cosH * 7.4)
    desiredLook.current.set(d.x + sinH * 1.8, 1.05 + d.heave, d.z + cosH * 1.8)
    camera.position.lerp(desiredCam.current, Math.min(1, dt * 5.2))
    if (controls) {
      controls.target.lerp(desiredLook.current, Math.min(1, dt * 7.5))
      camera.lookAt(controls.target)
    } else {
      camera.lookAt(desiredLook.current)
    }

    telemetryRef.current = {
      speedKmh: Math.round(Math.abs(d.speed) * 3.6),
      gear: d.speed > 0.15 ? 'D' : d.speed < -0.15 ? 'R' : 'P',
      terrain: activeTerrain,
    }
  })

  return null
}
