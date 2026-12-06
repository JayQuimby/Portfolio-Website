import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function CPU({ position = [0, 0, 0], accentColor = '#00ff88', isActive }) {
  const lightRef = useRef()
  const ledRef = useRef()

  useFrame(({ clock }) => {
    if (lightRef.current) {
      lightRef.current.intensity = isActive
        ? 1.2 + Math.sin(clock.elapsedTime * 2.5) * 0.4
        : 0.2
    }
    if (ledRef.current) {
      ledRef.current.material.emissiveIntensity = isActive
        ? 1.8 + Math.sin(clock.elapsedTime * 2.5) * 0.6
        : 0.3
    }
  })

  const finCount = 14
  const finSpacing = 3.8 / finCount

  return (
    <group position={position}>
      {/* Motherboard socket */}
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[4.8, 0.25, 4.8]} />
        <meshStandardMaterial color="#141414" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* CPU IHS */}
      <mesh position={[0, -0.22, 0]}>
        <boxGeometry args={[4.0, 0.28, 4.0]} />
        <meshStandardMaterial color="#b8b8b8" metalness={0.95} roughness={0.08} />
      </mesh>
      {/* Heatsink base */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[4.4, 0.5, 4.4]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Heatsink fins */}
      {Array.from({ length: finCount }, (_, i) => (
        <mesh key={i} position={[(i - finCount / 2 + 0.5) * finSpacing, 1.7, 0]}>
          <boxGeometry args={[0.1, 2.8, 3.8]} />
          <meshStandardMaterial color="#3a3a3a" metalness={0.85} roughness={0.15} />
        </mesh>
      ))}
      {/* Fan housing */}
      <mesh position={[0, 3.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.9, 1.9, 0.35, 24]} />
        <meshStandardMaterial color="#1c1c1c" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Fan blades */}
      {[0, 1, 2, 3, 4].map(i => (
        <mesh key={i} position={[0, 3.3, 0]} rotation={[Math.PI / 2, (i * Math.PI * 2) / 5, 0]}>
          <boxGeometry args={[0.18, 1.5, 0.06]} />
          <meshStandardMaterial color="#282828" metalness={0.4} roughness={0.6} />
        </mesh>
      ))}
      {/* LED strip */}
      <mesh ref={ledRef} position={[0, 1.5, -2.1]}>
        <boxGeometry args={[4.0, 0.18, 0.06]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.3} />
      </mesh>
      <pointLight ref={lightRef} position={[0, 2, 0]} color={accentColor} intensity={0.2} distance={9} decay={2} />
    </group>
  )
}
