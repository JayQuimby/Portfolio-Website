import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Storage({ position = [0, 0, 0], rotation = [0, 0, 0], accentColor = '#ff1744', isActive }) {
  const lightRef = useRef()
  const ledRef = useRef()

  useFrame(({ clock }) => {
    if (lightRef.current) lightRef.current.intensity = isActive ? 0.6 : 0.08
    if (ledRef.current) {
      ledRef.current.material.emissiveIntensity = isActive
        ? 3.5 + Math.sin(clock.elapsedTime * 4) * 1.0
        : 0.3
    }
  })

  return (
    <group position={position} rotation={rotation}>
      {/* M.2 PCB */}
      <mesh>
        <boxGeometry args={[8.0, 0.1, 2.2]} />
        <meshStandardMaterial color="#0c1a09" metalness={0.1} roughness={0.78} />
      </mesh>
      {/* NAND chips */}
      {[[-2.2, 0], [0.6, 0.5], [0.6, -0.5], [2.6, 0]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.11, z]}>
          <boxGeometry args={[1.5, 0.1, 0.85]} />
          <meshStandardMaterial color="#090909" metalness={0.45} roughness={0.62} />
        </mesh>
      ))}
      {/* Controller */}
      <mesh position={[-3.0, 0.11, 0]}>
        <boxGeometry args={[1.1, 0.12, 1.1]} />
        <meshStandardMaterial color="#0d0d0d" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Activity LED */}
      <mesh ref={ledRef} position={[3.7, 0.14, 0]}>
        <boxGeometry args={[0.18, 0.08, 0.18]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.3} />
      </mesh>
      {/* M.2 edge connector */}
      <mesh position={[4.1, -0.04, 0]}>
        <boxGeometry args={[0.25, 0.07, 2.2]} />
        <meshStandardMaterial color="#c8a84b" metalness={0.96} roughness={0.08} />
      </mesh>
      <pointLight ref={lightRef} position={[0, 0.8, 0]} color={accentColor} intensity={0.08} distance={5} decay={2} />
    </group>
  )
}
