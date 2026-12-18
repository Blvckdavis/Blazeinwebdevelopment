export default function Wheel({ wheel, refs, children }) {
  const { id, x, radius, z } = wheel
  return (
    <group position={[x, radius, z]} ref={el => { refs.wheelMounts[id] = el }}>
      <group ref={el => { refs.wheelSteers[id] = el }}>
        <group ref={el => { refs.wheelSpins[id] = el }}>
          {children}
        </group>
      </group>
    </group>
  )
}
