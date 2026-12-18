import Wheel from './Wheel.jsx'

// The orange body, glass, trim and decals share one base-color texture.
// Restrict the paint mask to the body islands, away from the amber lamps.
// Sampling in the shader keeps the original shading and avoids texture uploads
// or CPU pixel scans on each swatch change.
function maskPaint(shader) {
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <map_fragment>', `
      vec3 texel = texture2D(map, vMapUv).rgb;
      vec2 atlas = vMapUv * 1024.0;
      bool panel = atlas.y > 640.0 ||
        (atlas.x > 610.0 && atlas.y > 416.0 && atlas.y < 570.0);
      float paintMask = panel ? smoothstep(0.01, 0.09, texel.r - max(texel.g, texel.b)) : 0.0;
      diffuseColor.rgb = mix(texel, diffuseColor.rgb * texel.r, paintMask);
    `)
    .replace('#include <roughnessmap_fragment>', `
      float roughnessFactor = mix(0.73, roughness, paintMask);
    `)
    .replace('#include <metalnessmap_fragment>', `
      float metalnessFactor = metalness * paintMask;
    `)
    .replace('#include <lights_physical_fragment>', `
      #include <lights_physical_fragment>
      material.clearcoat *= paintMask;
    `)
}

function Surface({ geometry, source, mode, paint }) {
  if (mode === 'wireframe') {
    return <mesh key={mode} geometry={geometry}>
      <meshBasicMaterial wireframe color="#38bdf8" toneMapped={false} />
    </mesh>
  }
  if (mode === 'xray') {
    return <mesh key={mode} geometry={geometry}>
      <meshStandardMaterial color="#a1bbcb" transparent opacity={0.15} depthWrite={false} />
      <lineSegments>
        <edgesGeometry args={[geometry, 25]} />
        <lineBasicMaterial color="#b4d6ee" transparent opacity={0.22} depthWrite={false} />
      </lineSegments>
    </mesh>
  }
  return <mesh key={mode} geometry={geometry} castShadow receiveShadow>
    {paint ? <meshPhysicalMaterial
      map={source.map}
      side={source.side}
      color={paint}
      metalness={0.43}
      roughness={0.29}
      clearcoat={1}
      clearcoatRoughness={0.12}
      onBeforeCompile={maskPaint}
    /> : <meshStandardMaterial map={source.map} roughness={0.78} side={source.side} />}
  </mesh>
}

export default function Exterior({ ranger, mode, paint, vehicleRefs }) {
  const { shell, wheels, source } = ranger
  const refs = vehicleRefs.current
  return <>
    <group ref={el => { refs.parts.body = el }}>
      <Surface geometry={shell} source={source} mode={mode} paint={paint} />
    </group>
    <group ref={el => { refs.parts.wheels = el }}>
      {wheels.map(wheel => (
        <Wheel key={wheel.id} wheel={wheel} refs={refs}>
          <Surface geometry={wheel.geometry} source={source} mode={mode} />
        </Wheel>
      ))}
    </group>
  </>
}
