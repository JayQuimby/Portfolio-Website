import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function GPU({ position = [0, 0, 0], rotation = [0, 0, 0], accentColor = '#aa00ff', isActive }) {
  const lightRef = useRef()
  const rgbRef = useRef()

  useFrame(({ clock }) => {
    if (lightRef.current) {
      lightRef.current.intensity = isActive ? 1.0 + Math.sin(clock.elapsedTime * 2) * 0.3 : 0.15
    }
    if (rgbRef.current) {
      rgbRef.current.material.emissiveIntensity = isActive ? 2.0 + Math.sin(clock.elapsedTime * 2) * 0.5 : 0.25
    }
  })

  return (
    <group position={position} rotation={rotation}>
      {/* PCB */}
      <mesh>
        <boxGeometry args={[20, 0.22, 4.2]} />
        <meshStandardMaterial color="#0c0c18" metalness={0.2} roughness={0.65} />
      </mesh>
      {/* Shroud */}
      <mesh position={[-2.5, 1.1, 0]}>
        <boxGeometry args={[15, 2.0, 4.8]} />
        <meshStandardMaterial color="#141422" metalness={0.55} roughness={0.35} />
      </mesh>
      {/* Fan 1 housing */}
      <mesh position={[-6.5, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.28, 24]} />
        <meshStandardMaterial color="#1c1c2c" metalness={0.4} roughness={0.55} />
      </mesh>
      {/* Fan 2 housing */}
      <mesh position={[-0.5, 1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.28, 24]} />
        <meshStandardMaterial color="#1c1c2c" metalness={0.4} roughness={0.55} />
      </mesh>
      {/* Fan 1 blades */}
      {[0, 1, 2, 3, 4].map(i => (
        <mesh key={`f1-${i}`} position={[-6.5, 1.2, 0]} rotation={[Math.PI / 2, (i * Math.PI * 2) / 5, 0]}>
          <boxGeometry args={[0.14, 1.1, 0.06]} />
          <meshStandardMaterial color="#252538" />
        </mesh>
      ))}
      {/* Fan 2 blades */}
      {[0, 1, 2, 3, 4].map(i => (
        <mesh key={`f2-${i}`} position={[-0.5, 1.2, 0]} rotation={[Math.PI / 2, (i * Math.PI * 2) / 5 + 0.3, 0]}>
          <boxGeometry args={[0.14, 1.1, 0.06]} />
          <meshStandardMaterial color="#252538" />
        </mesh>
      ))}
      {/* Backplate */}
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[20, 0.18, 4.2]} />
        <meshStandardMaterial color="#090910" metalness={0.92} roughness={0.08} />
      </mesh>
      {/* RGB strip on top edge of shroud */}
      <mesh ref={rgbRef} position={[-2.5, 2.2, -2.45]}>
        <boxGeometry args={[14, 0.14, 0.07]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.25} />
      </mesh>
      {/* PCIe connector */}
      <mesh position={[9, -0.45, 0]}>
        <boxGeometry args={[2.5, 0.7, 0.5]} />
        <meshStandardMaterial color="#c8a84b" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Power connectors */}
      <mesh position={[-9.5, 0.6, -1.5]}>
        <boxGeometry args={[1.8, 0.9, 1.3]} />
        <meshStandardMaterial color="#181818" metalness={0.4} roughness={0.65} />
      </mesh>
      <pointLight ref={lightRef} position={[0, 3, 0]} color={accentColor} intensity={0.15} distance={10} decay={2} />
    </group>
  )
}
