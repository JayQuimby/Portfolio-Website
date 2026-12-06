import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function IOPanel({ position = [0, 0, 0], rotation = [0, 0, 0], accentColor = '#00e5ff', isActive }) {
  const lightRef = useRef()
  const ethLedRef = useRef()

  useFrame(({ clock }) => {
    if (lightRef.current) {
      lightRef.current.intensity = isActive ? 1.2 + Math.sin(clock.elapsedTime * 1.8) * 0.3 : 0.15
    }
    if (ethLedRef.current) {
      ethLedRef.current.material.emissiveIntensity = isActive
        ? 2.5 + Math.sin(clock.elapsedTime * 5) * 1.2
        : 0.3
    }
  })

  return (
    <group position={position} rotation={rotation}>
      {/* IO shield plate */}
      <mesh>
        <boxGeometry args={[13, 7.5, 0.28]} />
        <meshStandardMaterial color="#0e0e18" metalness={0.72} roughness={0.28} />
      </mesh>
      {/* USB-A cluster (2x2) */}
      {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([col, row], i) => (
        <mesh key={i} position={[-4.2 + col * 1.5, 1.2 - row * 1.3, 0.2]}>
          <boxGeometry args={[1.1, 0.95, 0.15]} />
          <meshStandardMaterial color="#080808" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
      {/* USB-C */}
      <mesh position={[-0.6, 1.2, 0.2]}>
        <boxGeometry args={[0.85, 0.42, 0.15]} />
        <meshStandardMaterial color="#080808" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Ethernet */}
      <mesh position={[1.5, 1.2, 0.2]}>
        <boxGeometry args={[1.3, 1.1, 0.15]} />
        <meshStandardMaterial color="#080808" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Ethernet activity LED */}
      <mesh ref={ethLedRef} position={[1.2, 1.6, 0.3]}>
        <boxGeometry args={[0.18, 0.14, 0.1]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.3} />
      </mesh>
      {/* Audio jacks */}
      {[-0.9, 0, 0.9].map((offset, i) => (
        <mesh key={i} position={[3.8 + offset, -1.5, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.28, 12]} />
          <meshStandardMaterial color="#040404" metalness={0.65} roughness={0.4} />
        </mesh>
      ))}
      {/* DisplayPort */}
      <mesh position={[-1.5, -1.5, 0.2]}>
        <boxGeometry args={[1.7, 0.65, 0.15]} />
        <meshStandardMaterial color="#080808" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* HDMI */}
      <mesh position={[0.5, -1.5, 0.2]}>
        <boxGeometry args={[1.3, 0.55, 0.15]} />
        <meshStandardMaterial color="#080808" metalness={0.5} roughness={0.5} />
      </mesh>
      <pointLight ref={lightRef} position={[0, 0, 2.5]} color={accentColor} intensity={0.15} distance={9} decay={2} />
    </group>
  )
}
