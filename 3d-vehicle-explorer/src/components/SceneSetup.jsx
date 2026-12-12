import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import FordRangerModel from './FordRangerModel.jsx'
import DrivingCourse from './DrivingCourse.jsx'
import VehicleController from './VehicleController.jsx'
import { LabelProjector } from './PartLabels.jsx'

const DEFAULT_CAM_POS = new THREE.Vector3(-4.9, 2.05, 5.15)
const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 0.88, 0.1)

function CameraRig({ resetToken, driving }) {
  const { camera, controls } = useThree()
  const animRef = useRef(null)
  const firstMount = useRef(true)

  useEffect(() => {
    if (firstMount.current) {
      firstMount.current = false
      return
    }
    if (driving) return
    animRef.current = {
      startPos: camera.position.clone(),
      startTarget: controls ? controls.target.clone() : DEFAULT_CAM_TARGET.clone(),
      t: 0,
    }
  }, [resetToken, driving, camera, controls])

  useFrame((_, delta) => {
    if (!animRef.current || driving) return
    animRef.current.t = Math.min(1, animRef.current.t + Math.min(delta, 0.05) / 0.6)
    const ease = 1 - Math.pow(1 - animRef.current.t, 3)

    camera.position.lerpVectors(animRef.current.startPos, DEFAULT_CAM_POS, ease)
    if (controls) {
      controls.target.lerpVectors(animRef.current.startTarget, DEFAULT_CAM_TARGET, ease)
      controls.update()
    } else {
      camera.lookAt(DEFAULT_CAM_TARGET)
    }

    if (animRef.current.t >= 1) {
      animRef.current = null
    }
  })

  return null
}

function ProceduralStudioEnv() {
  return (
    <Environment resolution={256} frames={1}>
      {/* Overhead main softbox */}
      <Lightformer
        form="rect"
        intensity={2.8}
        color="#ffffff"
        position={[0, 6, 1]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[10, 5, 1]}
      />
      {/* Left studio strip */}
      <Lightformer
        form="rect"
        intensity={2.0}
        color="#eef3ff"
        position={[-6, 2, 2]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[8, 2.5, 1]}
      />
      {/* Right warm studio strip */}
      <Lightformer
        form="rect"
        intensity={1.9}
        color="#fff4e4"
        position={[6, 2, 2]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[8, 2.5, 1]}
      />
      {/* Back rim panel */}
      <Lightformer
        form="rect"
        intensity={2.2}
        color="#cfe0ff"
        position={[0, 3, -7]}
        rotation={[0, 0, 0]}
        scale={[9, 2.5, 1]}
      />
      {/* Overhead fill ring */}
      <Lightformer
        form="ring"
        intensity={1.4}
        color="#ffffff"
        position={[0, 5, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={6}
      />
    </Environment>
  )
}

export default function SceneSetup({
  renderMode,
  exploded,
  driving,
  aboutOpen,
  resetToken,
  vehicleRefs,
  telemetryRef,
  labelDomRef,
  onTriggerReset,
}) {
  const explodeProgressRef = useRef(0)

  return (
    <div className="fixed inset-0 z-[1]" aria-label="Interactive 3D Ford Ranger Explorer">
      <Canvas
        shadows="percentage"
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [-4.9, 2.05, 5.15], fov: 40, near: 0.1, far: 140 }}
      >
        <color attach="background" args={['#08090c']} />
        <fog attach="fog" args={['#08090c', 24, 70]} />

        <ambientLight intensity={0.25} />
        <directionalLight
          position={[-6, 9, 7]}
          intensity={1.6}
          color="#fff6e8"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-near={1}
          shadow-camera-far={40}
          shadow-camera-left={-12}
          shadow-camera-right={12}
          shadow-camera-top={12}
          shadow-camera-bottom={-12}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[7, 4, -6]} intensity={0.85} color="#8ab4ff" />

        <Suspense fallback={null}>
          <ProceduralStudioEnv />

          {/* Studio Ground Plane */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[140, 140]} />
            <meshStandardMaterial color="#11141b" roughness={0.95} metalness={0.04} />
          </mesh>

          {/* Subtle Studio Grid (hidden while driving) */}
          <gridHelper
            args={[44, 44, '#2a3345', '#1a202c']}
            position={[0, 0.004, 0]}
            visible={!driving}
          />

          <DrivingCourse visible={driving} />

          <FordRangerModel
            renderMode={renderMode}
            exploded={exploded}
            vehicleRefs={vehicleRefs}
            explodeProgressRef={explodeProgressRef}
          />

          <OrbitControls
            makeDefault
            enableDamping
            dampingFactor={0.07}
            minDistance={2.8}
            maxDistance={16}
            maxPolarAngle={Math.PI * 0.48}
            target={[0, 0.88, 0.1]}
            enabled={!driving}
          />

          <CameraRig resetToken={resetToken} driving={driving} />

          <VehicleController
            driving={driving}
            aboutOpen={aboutOpen}
            resetToken={resetToken}
            vehicleRefs={vehicleRefs}
            telemetryRef={telemetryRef}
            onTriggerReset={onTriggerReset}
          />

          <LabelProjector
            vehicleRefs={vehicleRefs}
            labelDomRef={labelDomRef}
            explodeProgressRef={explodeProgressRef}
            exploded={exploded}
            renderMode={renderMode}
            driving={driving}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
