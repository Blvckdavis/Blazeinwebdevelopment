import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { extrudeSideProfile } from '../../three/geometry.js'

export default function Exterior({ mats, partRefs }) {
  const geos = useMemo(() => {
    // 1. Lower Body Shell & Cab (with front wheel-arch cutout at z = 1.58)
    const bodyShell = extrudeSideProfile(
      (s) => {
        s.moveTo(2.62, 0.52)
        s.lineTo(2.66, 0.8)
        s.lineTo(2.6, 1.02)
        s.lineTo(2.45, 1.1)
        s.lineTo(1.0, 1.17)
        s.lineTo(0.98, 1.2)
        s.lineTo(-0.62, 1.22)
        s.lineTo(-0.62, 0.46)
        s.lineTo(1.05, 0.41)
        s.absarc(1.58, 0.41, 0.53, Math.PI, 0, true)
        s.lineTo(2.62, 0.52)
      },
      1.84,
      0.03
    )

    // 2. Greenhouse Tinted Glazing
    const greenhouse = extrudeSideProfile(
      (s) => {
        s.moveTo(0.98, 1.2)
        s.lineTo(0.22, 1.78)
        s.lineTo(-0.52, 1.8)
        s.lineTo(-0.6, 1.22)
        s.lineTo(0.98, 1.2)
      },
      1.48,
      0.02
    )

    // 3. Painted Cab Roof Cap
    const roofCap = extrudeSideProfile(
      (s) => {
        s.moveTo(0.24, 1.78)
        s.lineTo(-0.54, 1.8)
        s.lineTo(-0.54, 1.86)
        s.lineTo(0.18, 1.84)
        s.lineTo(0.24, 1.78)
      },
      1.5,
      0.02
    )

    // 4. Sculpted Hood Plate
    const hood = extrudeSideProfile(
      (s) => {
        s.moveTo(2.48, 1.1)
        s.lineTo(1.02, 1.18)
        s.lineTo(1.02, 1.23)
        s.lineTo(2.46, 1.15)
        s.lineTo(2.48, 1.1)
      },
      1.72,
      0.025
    )

    // 5. Pickup Bed Side Panel (with rear wheel-arch cutout at z = -1.64)
    const bedSide = extrudeSideProfile(
      (s) => {
        s.moveTo(-0.66, 1.24)
        s.lineTo(-2.54, 1.24)
        s.lineTo(-2.54, 0.5)
        s.lineTo(-2.17, 0.41)
        s.absarc(-1.64, 0.41, 0.53, Math.PI, 0, true)
        s.lineTo(-1.11, 0.41)
        s.lineTo(-0.66, 0.5)
        s.lineTo(-0.66, 1.24)
      },
      0.14,
      0.02
    )

    return { bodyShell, greenhouse, roofCap, hood, bedSide }
  }, [])

  return (
    <>
      {/* 1. Sculpted Hood */}
      <group ref={(el) => (partRefs.current.hood = el)}>
        <mesh geometry={geos.hood} material={mats.paint} castShadow receiveShadow />
        {/* Raised Center Power Dome */}
        <RoundedBox
          args={[0.92, 0.045, 1.32]}
          radius={0.02}
          smoothness={3}
          position={[0, 1.21, 1.72]}
          rotation={[0.055, 0, 0]}
          material={mats.paint}
          castShadow
        />
      </group>

      {/* 2. Front Fascia, Slatted Grille, Headlights, Skid Plate & Tow Hooks */}
      <group ref={(el) => (partRefs.current.fascia = el)}>
        {/* Dark Gray Hex Grille Surround */}
        <RoundedBox
          args={[1.12, 0.42, 0.1]}
          radius={0.03}
          smoothness={3}
          position={[0, 0.98, 2.66]}
          material={mats.grilleGray}
          castShadow
        />
        {/* 6 Horizontal Grille Slats */}
        {[-0.12, -0.07, -0.02, 0.03, 0.08, 0.13].map((dy, idx) => (
          <mesh key={idx} position={[0, 0.98 + dy, 2.695]} material={mats.trimBlack}>
            <boxGeometry args={[0.98, 0.022, 0.04]} />
          </mesh>
        ))}

        {/* Ford Blue Oval + Chrome Ring */}
        <mesh
          position={[0, 0.98, 2.715]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1.55, 1, 0.85]}
          material={mats.chrome}
        >
          <cylinderGeometry args={[0.1, 0.1, 0.024, 24]} />
        </mesh>
        <mesh
          position={[0, 0.98, 2.72]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1.5, 1, 0.8]}
          material={mats.fordBlue}
        >
          <cylinderGeometry args={[0.085, 0.085, 0.026, 24]} />
        </mesh>

        {/* Recessed Headlights, LED DRL Strips, Amber Markers & Fog Lights */}
        {[-1, 1].map((side) => (
          <group key={`front-${side}`}>
            <RoundedBox
              args={[0.34, 0.2, 0.18]}
              radius={0.025}
              smoothness={2}
              position={[side * 0.72, 1.0, 2.57]}
              rotation={[0, side * -0.12, 0]}
              material={mats.trimBlack}
            />
            <mesh
              position={[side * 0.73, 0.99, 2.64]}
              rotation={[0, side * -0.12, 0]}
              material={mats.headlightLens}
            >
              <boxGeometry args={[0.28, 0.13, 0.04]} />
            </mesh>
            {/* Top LED DRL Signature */}
            <mesh
              position={[side * 0.73, 1.075, 2.645]}
              rotation={[0, side * -0.12, 0]}
              material={mats.drl}
            >
              <boxGeometry args={[0.29, 0.022, 0.045]} />
            </mesh>
            {/* Amber Fender Side Marker */}
            <mesh position={[side * 0.925, 0.9, 2.24]} material={mats.amber}>
              <boxGeometry args={[0.03, 0.1, 0.13]} />
            </mesh>
            {/* Bumper Fog Light Pod */}
            <RoundedBox
              args={[0.2, 0.11, 0.07]}
              radius={0.02}
              smoothness={2}
              position={[side * 0.72, 0.67, 2.67]}
              material={mats.headlightLens}
            />
          </group>
        ))}

        {/* Black Lower Front Bumper */}
        <RoundedBox
          args={[1.88, 0.25, 0.26]}
          radius={0.04}
          smoothness={3}
          position={[0, 0.68, 2.56]}
          material={mats.trimBlack}
          castShadow
        />

        {/* Silver FX4 Front Skid Plate */}
        <RoundedBox
          args={[1.14, 0.18, 0.12]}
          radius={0.025}
          smoothness={2}
          position={[0, 0.52, 2.59]}
          rotation={[0.24, 0, 0]}
          material={mats.skidSilver}
          castShadow
        />

        {/* Twin Front Tow Hooks */}
        {[-1, 1].map((side) => (
          <mesh
            key={`hook-${side}`}
            position={[side * 0.4, 0.49, 2.7]}
            rotation={[Math.PI / 2, 0, 0]}
            material={mats.trimBlack}
          >
            <torusGeometry args={[0.048, 0.015, 8, 16, Math.PI]} />
          </mesh>
        ))}

        {/* Yellow New York-style Front License Plate */}
        <mesh position={[0, 0.7, 2.695]} material={mats.plateYellow}>
          <boxGeometry args={[0.34, 0.17, 0.025]} />
        </mesh>
      </group>

      {/* 3. Body Shell, SuperCab Greenhouse, Mirrors, Handles, Running Boards & Front Flares */}
      <group ref={(el) => (partRefs.current.body = el)}>
        <mesh geometry={geos.bodyShell} material={mats.paint} castShadow receiveShadow />
        <mesh geometry={geos.greenhouse} material={mats.glass} />
        <mesh geometry={geos.roofCap} material={mats.paint} castShadow />

        {/* Raked A-Pillars, B-Pillar, C-Pillars, Side Seams, Mirrors, Handles, Running Boards & Front Flares */}
        {[-1, 1].map((side) => (
          <group key={`cab-${side}`}>
            {/* A-Pillar */}
            <mesh
              position={[side * 0.715, 1.49, 0.6]}
              rotation={[-0.92, 0, side * 0.12]}
              material={mats.paint}
              castShadow
            >
              <boxGeometry args={[0.085, 0.94, 0.1]} />
            </mesh>
            {/* Black B-Pillar Divider */}
            <mesh
              position={[side * 0.735, 1.5, -0.08]}
              rotation={[0, 0, side * 0.12]}
              material={mats.trimBlack}
            >
              <boxGeometry args={[0.075, 0.58, 0.11]} />
            </mesh>
            {/* C-Pillar */}
            <mesh
              position={[side * 0.725, 1.5, -0.53]}
              rotation={[0, 0, side * 0.12]}
              material={mats.paint}
              castShadow
            >
              <boxGeometry args={[0.095, 0.58, 0.15]} />
            </mesh>

            {/* Front Door Seam & SuperCab Half-Door Seam */}
            <mesh position={[side * 0.925, 0.84, -0.05]} material={mats.trimBlack}>
              <boxGeometry args={[0.015, 0.74, 0.015]} />
            </mesh>
            <mesh position={[side * 0.925, 0.84, -0.42]} material={mats.trimBlack}>
              <boxGeometry args={[0.015, 0.72, 0.015]} />
            </mesh>

            {/* XLT Side Fender Vent Badge */}
            <RoundedBox
              args={[0.04, 0.12, 0.22]}
              radius={0.015}
              smoothness={2}
              position={[side * 0.925, 1.07, 1.04]}
              material={mats.trimBlack}
            />

            {/* Matte Black Door Handle */}
            <RoundedBox
              args={[0.05, 0.048, 0.18]}
              radius={0.014}
              smoothness={2}
              position={[side * 0.935, 1.03, -0.08]}
              material={mats.trimBlack}
            />

            {/* Side Mirror Housing & Stalk */}
            <RoundedBox
              args={[0.19, 0.135, 0.12]}
              radius={0.03}
              smoothness={2}
              position={[side * 1.03, 1.28, 0.62]}
              material={mats.trimBlack}
              castShadow
            />
            <mesh position={[side * 0.9, 1.24, 0.64]} material={mats.trimBlack}>
              <boxGeometry args={[0.14, 0.045, 0.055]} />
            </mesh>

            {/* Black Running Board + Mounting Brackets */}
            <RoundedBox
              args={[0.16, 0.045, 1.98]}
              radius={0.015}
              smoothness={2}
              position={[side * 0.98, 0.34, -0.05]}
              material={mats.trimBlack}
              castShadow
              receiveShadow
            />
            {[0.55, -0.55].map((bz, idx) => (
              <mesh key={idx} position={[side * 0.84, 0.36, bz]} material={mats.frameSteel}>
                <boxGeometry args={[0.24, 0.035, 0.06]} />
              </mesh>
            ))}

            {/* Black Rocker Trim */}
            <mesh position={[side * 0.915, 0.48, 0.18]} material={mats.trimBlack}>
              <boxGeometry args={[0.04, 0.07, 1.56]} />
            </mesh>

            {/* Front FX4 Black Wheel Arch Flare */}
            <mesh
              position={[side * 0.93, 0.41, 1.58]}
              rotation={[0, Math.PI / 2, 0]}
              material={mats.trimBlack}
              castShadow
            >
              <torusGeometry args={[0.53, 0.052, 10, 28, Math.PI]} />
            </mesh>
          </group>
        ))}

        {/* Roof Shark-Fin & Whip Antenna */}
        <mesh position={[0, 1.87, -0.36]} material={mats.trimBlack}>
          <boxGeometry args={[0.07, 0.06, 0.13]} />
        </mesh>
        <mesh position={[0, 2.0, -0.41]} rotation={[-0.35, 0, 0]} material={mats.trimBlack}>
          <cylinderGeometry args={[0.007, 0.012, 0.24, 8]} />
        </mesh>
      </group>

      {/* 4. Pickup Bed, Bedliner, Tailgate, Vertical Taillights & Rear Step Bumper (Estimated Rear) */}
      <group ref={(el) => (partRefs.current.bed = el)}>
        {[-1, 1].map((side) => (
          <group key={`bed-${side}`}>
            {/* Extruded Bed Side Panel */}
            <mesh
              geometry={geos.bedSide}
              material={mats.paint}
              position={[side * 0.85, 0, 0]}
              castShadow
              receiveShadow
            />
            {/* Black Bed-Rail Cap */}
            <RoundedBox
              args={[0.16, 0.045, 1.9]}
              radius={0.012}
              smoothness={2}
              position={[side * 0.85, 1.255, -1.6]}
              material={mats.trimBlack}
            />
            {/* Inner Bedliner Side Wall */}
            <mesh position={[side * 0.77, 0.98, -1.6]} material={mats.bedliner}>
              <boxGeometry args={[0.04, 0.52, 1.84]} />
            </mesh>
            {/* Rear FX4 Black Wheel Arch Flare */}
            <mesh
              position={[side * 0.93, 0.41, -1.64]}
              rotation={[0, Math.PI / 2, 0]}
              material={mats.trimBlack}
              castShadow
            >
              <torusGeometry args={[0.53, 0.052, 10, 28, Math.PI]} />
            </mesh>
            {/* Vertical Rear Taillight + White Reverse Strip */}
            <RoundedBox
              args={[0.12, 0.4, 0.11]}
              radius={0.02}
              smoothness={2}
              position={[side * 0.86, 0.98, -2.52]}
              material={mats.tailRed}
            />
            <mesh position={[side * 0.87, 0.96, -2.578]} material={mats.reverseWhite}>
              <boxGeometry args={[0.055, 0.14, 0.02]} />
            </mesh>
          </group>
        ))}

        {/* Bedliner Floor & Front Bulkhead */}
        <mesh position={[0, 0.72, -1.6]} material={mats.bedliner} receiveShadow>
          <boxGeometry args={[1.56, 0.08, 1.86]} />
        </mesh>
        <mesh position={[0, 0.98, -0.68]} material={mats.bedliner}>
          <boxGeometry args={[1.56, 0.52, 0.06]} />
        </mesh>

        {/* Tailgate + Handle + Ford Oval */}
        <RoundedBox
          args={[1.62, 0.62, 0.08]}
          radius={0.025}
          smoothness={3}
          position={[0, 0.93, -2.52]}
          material={mats.paint}
          castShadow
          receiveShadow
        />
        <RoundedBox
          args={[0.24, 0.065, 0.04]}
          radius={0.012}
          smoothness={2}
          position={[0, 1.13, -2.57]}
          material={mats.trimBlack}
        />
        <mesh
          position={[0, 0.98, -2.568]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1.45, 1, 0.8]}
          material={mats.chrome}
        >
          <cylinderGeometry args={[0.085, 0.085, 0.022, 20]} />
        </mesh>
        <mesh
          position={[0, 0.98, -2.572]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1.4, 1, 0.76]}
          material={mats.fordBlue}
        >
          <cylinderGeometry args={[0.072, 0.072, 0.024, 20]} />
        </mesh>

        {/* Black Rear Step Bumper + Grooved Step Pads + Rear Plate */}
        <RoundedBox
          args={[1.88, 0.22, 0.26]}
          radius={0.035}
          smoothness={3}
          position={[0, 0.56, -2.59]}
          material={mats.trimBlack}
          castShadow
        />
        {[-0.58, 0, 0.58].map((px, idx) => (
          <mesh key={idx} position={[px, 0.675, -2.6]} material={mats.grilleGray}>
            <boxGeometry args={[0.38, 0.018, 0.16]} />
          </mesh>
        ))}
        <mesh position={[0, 0.72, -2.565]} material={mats.plateYellow}>
          <boxGeometry args={[0.32, 0.16, 0.02]} />
        </mesh>
      </group>
    </>
  )
}
