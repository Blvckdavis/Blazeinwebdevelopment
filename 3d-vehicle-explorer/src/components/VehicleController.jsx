import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { LIMIT, rocks, snowHeight } from '../three/terrain.js'

const DRIVE_KEYS = new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','Space'])
const initial = () => ({x: 0, z: 0, heading: 0, speed: 0, steer: 0, pitch: 0, roll: 0, heave: 0})
const slow = (v, amount) => Math.sign(v) * Math.max(0, Math.abs(v) - amount)

export default function VehicleController({ driving, aboutOpen, resetToken, vehicleRefs, telemetryRef, onTriggerReset }) {
  const { camera, controls } = useThree()
  const keys = useRef(new Set())
  const drive = useRef(initial())
  const heights = useRef(new Float32Array(4))
  const cam = useRef(new THREE.Vector3())
  const look = useRef(new THREE.Vector3())

  useEffect(() => {
    keys.current.clear()
    const d = drive.current = initial()
    const refs = vehicleRefs.current
    refs.root?.position.set(0, 0, 0)
    refs.root?.rotation.set(0, 0, 0)
    refs.suspension?.rotation.set(0, 0, 0)
    for (const spec of refs.ranger.wheels) {
      refs.wheelSteers[spec.id]?.rotation.set(0, 0, 0)
      refs.wheelSpins[spec.id]?.rotation.set(0, 0, 0)
    }
    Object.assign(telemetryRef.current, {speed: 0, mph: 0, gear: 'P'})
    if (driving) {
      d.heave = snowHeight(0, 0)
      camera.position.set(0, d.heave + 3.05, -8.8)
      controls?.target.set(0, d.heave + 1, 0)
    }
  }, [driving, resetToken, camera, controls, vehicleRefs, telemetryRef])

  useEffect(() => {
    const pressed = keys.current
    const down = e => {
      if (aboutOpen || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.code === 'KeyR' && !e.repeat) onTriggerReset()
      if (!driving || !DRIVE_KEYS.has(e.code)) return
      if (e.code === 'Space' && e.target.closest?.('button')) return
      e.preventDefault()
      pressed.add(e.code)
    }
    const up = e => pressed.delete(e.code)
    const clear = () => pressed.clear()
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', clear)
    return () => {
      clear()
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', clear)
    }
  }, [aboutOpen, driving, onTriggerReset])

  useFrame((_, delta) => {
    if (!driving || aboutOpen) return
    const refs = vehicleRefs.current
    const { wheels, wheelbase, track } = refs.ranger
    const dt = Math.min(delta, 0.05)
    const d = drive.current
    const k = keys.current
    const forward = k.has('KeyW') || k.has('ArrowUp')
    const backward = k.has('KeyS') || k.has('ArrowDown')
    const throttle = Number(forward) - Number(backward)
    if (k.has('Space')) d.speed = slow(d.speed, 18 * dt)
    else if (throttle) d.speed += throttle * (throttle > 0 ? 6.4 : 5) * dt
    else d.speed = slow(d.speed, 2.4 * dt)
    d.speed = THREE.MathUtils.clamp(d.speed, -5.5, 15)
    const steering = Number(k.has('KeyA') || k.has('ArrowLeft')) - Number(k.has('KeyD') || k.has('ArrowRight'))
    d.steer = THREE.MathUtils.damp(d.steer, steering * 0.48, 9, dt)
    const heading = d.heading + d.speed / wheelbase * Math.tan(d.steer) * dt
    let sin = Math.sin(heading), cos = Math.cos(heading)
    const x = d.x + sin * d.speed * dt, z = d.z + cos * d.speed * dt
    const blocked = Math.abs(x) > LIMIT || Math.abs(z) > LIMIT || rocks.some(rock => {
      const dx = rock.x - x, dz = rock.z - z
      const across = Math.max(0, Math.abs(dx * cos - dz * sin) - 0.9)
      const along = Math.max(0, Math.abs(dx * sin + dz * cos) - 2.48)
      return across * across + along * along < (rock.r * 0.84) ** 2
    })
    if (blocked) {
      d.speed = 0
      sin = Math.sin(d.heading)
      cos = Math.cos(d.heading)
    } else {
      d.x = x
      d.z = z
      d.heading = heading
    }

    const h = heights.current
    wheels.forEach((w, i) => {
      h[i] = snowHeight(d.x + w.x * cos + w.z * sin, d.z - w.x * sin + w.z * cos)
    })
    const pitch = -Math.atan2((h[0] + h[1] - h[2] - h[3]) / 2, wheelbase)
    const roll = Math.atan2((h[0] + h[2] - h[1] - h[3]) / 2, track)
    d.pitch = THREE.MathUtils.damp(d.pitch, pitch - throttle * 0.014, 10, dt)
    d.roll = THREE.MathUtils.damp(d.roll, roll - d.steer * d.speed * 0.005, 10, dt)
    d.heave = THREE.MathUtils.damp(d.heave, (h[0] + h[1] + h[2] + h[3]) / 4, 14, dt)
    refs.root.position.set(d.x, d.heave, d.z)
    refs.root.rotation.y = d.heading
    refs.suspension.rotation.set(d.pitch, 0, d.roll)
    // Resolve each contact height in the tilted chassis's local coordinates.
    const cp = Math.cos(d.pitch), sp = Math.sin(d.pitch)
    const cr = Math.cos(d.roll), sr = Math.sin(d.roll)
    wheels.forEach((w, i) => {
      const y = (h[i] + w.radius - d.heave - cp * sr * w.x + sp * w.z) / (cp * cr)
      refs.wheelMounts[w.id].position.set(w.x, y, w.z)
      refs.wheelSpins[w.id].rotation.x += d.speed * dt / w.radius
      if (w.front) refs.wheelSteers[w.id].rotation.y = d.steer
    })

    cam.current.set(d.x - sin * 8.8, d.heave + 3.05, d.z - cos * 8.8)
    cam.current.y = Math.max(cam.current.y, snowHeight(cam.current.x, cam.current.z) + 1.9)
    camera.position.lerp(cam.current, 1 - Math.exp(-5.2 * dt))
    look.current.set(d.x + sin * 1.3, d.heave + 0.8, d.z + cos * 1.3)
    if (controls) {
      controls.target.lerp(look.current, 1 - Math.exp(-8 * dt))
      camera.lookAt(controls.target)
    } else camera.lookAt(look.current)
    const telemetry = telemetryRef.current
    telemetry.speed = d.speed
    telemetry.mph = Math.round(Math.abs(d.speed) * 2.23694)
    telemetry.gear = d.speed > 0.1 ? 'D' : d.speed < -0.1 ? 'R' : 'P'
  })
  return null
}
