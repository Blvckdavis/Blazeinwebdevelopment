import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import FordRangerModel from './FordRangerModel.jsx'
import TruckShadow from './TruckShadow.jsx'
import SnowSpray from './SnowSpray.jsx'
import DrivingCourse from './DrivingCourse.jsx'
import VehicleController from './VehicleController.jsx'
import { LabelProjector } from './PartLabels.jsx'

const DEFAULT_CAM_POS = new THREE.Vector3(-4.75, 2.32, 4.95)
const DEFAULT_CAM_TARGET = new THREE.Vector3(0, 0.88, 0.1)

function CameraRig({ resetToken, driving, exploded, explodeProgressRef }) {
  const { camera, controls, size } = useThree()
  const aspect = size.width / Math.max(1, size.height)
  const fitted = useRef(new THREE.Vector3())
  const target = useRef(new THREE.Vector3())
  const animRef = useRef(null)

  useEffect(() => {
    if (driving) return
    target.current.copy(DEFAULT_CAM_TARGET)
    if (exploded) target.current.y = 2.15
    const explodedFit = Math.max(1.45, 1.65 / aspect)
    const distance = exploded ? explodedFit : Math.max(0.88, 1.22 / aspect)
    fitted.current.copy(DEFAULT_CAM_POS).sub(DEFAULT_CAM_TARGET).multiplyScalar(distance).add(target.current)
    animRef.current = {
      startPos: camera.position.clone(),
      startTarget: controls ? controls.target.clone() : DEFAULT_CAM_TARGET.clone(),
      reassembling: !exploded && explodeProgressRef.current > 0,
      t: 0,
    }
  }, [resetToken, driving, camera, controls, aspect, exploded, explodeProgressRef])

  useFrame((_, delta) => {
    if (!animRef.current || driving) return
    animRef.current.t = Math.min(1, animRef.current.t + Math.min(delta, 0.05) / 0.6)
    const ease = animRef.current.reassembling
      ? 1 - THREE.MathUtils.smoothstep(explodeProgressRef.current, 0, 1)
      : 1 - Math.pow(1 - animRef.current.t, 3)

    camera.position.lerpVectors(animRef.current.startPos, fitted.current, ease)
    if (controls) {
      controls.target.lerpVectors(animRef.current.startTarget, target.current, ease)
      controls.update()
    } else {
      camera.lookAt(target.current)
    }

    if (ease >= 1) {
      animRef.current = null
    }
  })

  return null
}

export default function SceneSetup({
  renderMode,
  paint,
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
    <div className="scene" aria-label="Interactive 3D Ford Ranger Explorer">
      <Canvas
        shadows="percentage"
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: [-4.9, 2.05, 5.15], fov: 40, near: 0.1, far: 140 }}
      >
        <color attach="background" args={[driving ? '#c6d9e5' : '#0b0d12']} />
        <fog attach="fog" args={driving ? ['#c6d9e5', 24, 82] : ['#0b0d12', 9, 38]} />

        <ambientLight intensity={driving ? 0.4 : 0.24} />
        <hemisphereLight args={[driving ? "#deefff" : "#ffffff", "#535053", 0.75]} />
        <directionalLight
          position={[-6, 9, 7]}
          intensity={driving ? 1.25 : 1.8}
          color="#fff6e8"
          castShadow={!driving}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-near={1}
          shadow-camera-far={40}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={5}
          shadow-camera-bottom={-5}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[7, 4, -6]} intensity={0.85} color="#8ab4ff" />

        <Suspense fallback={null}>
          <Environment
            preset="studio"
            extensions={loader => loader.setPath('/models/')}
            environmentRotation={[0, 0.65, 0]}
            environmentIntensity={driving ? 0.08 : 0.23}
          />

          {!driving && <pointLight position={[0, 4, 0]} intensity={20} color="#dae7ff" />}
          <mesh visible={!driving} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[140, 140]} />
            <meshPhongMaterial color="#0b0d12" specular="#373b43" shininess={9} toneMapped={false} />
          </mesh>

          {driving && <DrivingCourse />}

          <FordRangerModel
            renderMode={renderMode}
            driving={driving}
            paint={paint}
            exploded={exploded}
            vehicleRefs={vehicleRefs}
            explodeProgressRef={explodeProgressRef}
          />

          <OrbitControls
            makeDefault
            enableDamping
            dampingFactor={0.07}
            minDistance={2.8}
            maxDistance={32}
            maxPolarAngle={Math.PI * 0.48}
            target={[0, 0.88, 0.1]}
            enabled={!driving}
          />

          <CameraRig explodeProgressRef={explodeProgressRef} exploded={exploded} resetToken={resetToken} driving={driving} />

          <VehicleController
            driving={driving}
            aboutOpen={aboutOpen}
            resetToken={resetToken}
            vehicleRefs={vehicleRefs}
            telemetryRef={telemetryRef}
            onTriggerReset={onTriggerReset}
          />

          {driving && <TruckShadow vehicleRefs={vehicleRefs} />}
          {driving && <SnowSpray key={resetToken} vehicleRefs={vehicleRefs} telemetryRef={telemetryRef} />}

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
