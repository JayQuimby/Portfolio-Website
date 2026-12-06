import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function RAM({ position = [0, 0, 0], rotation = [0, 0, 0], accentColor = '#ff6d00', isActive }) {
  const lightRef = useRef()
  const ledMeshes = useRef([])

  useFrame(({ clock }) => {
    if (lightRef.current) {
      lightRef.current.intensity = isActive ? 0.8 + Math.sin(clock.elapsedTime * 3) * 0.3 : 0.1
    }
    ledMeshes.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.material.emissiveIntensity = isActive
          ? 1.8 + Math.sin(clock.elapsedTime * 3 + i * 0.5) * 0.6
          : 0.2
      }
    })
  })

  return (
    <group position={position} rotation={rotation}>
      {[0, 1, 2, 3].map(i => (
        <group key={i} position={[i * 1.15 - 1.725, 0, 0]}>
          {/* PCB */}
          <mesh>
            <boxGeometry args={[0.8, 8.5, 0.18]} />
            <meshStandardMaterial color="#090910" metalness={0.18} roughness={0.72} />
          </mesh>
          {/* Heatspreader */}
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[0.88, 7.2, 0.32]} />
            <meshStandardMaterial color="#18182a" metalness={0.82} roughness={0.18} />
          </mesh>
          {/* Top LED */}
          <mesh ref={el => { ledMeshes.current[i] = el }} position={[0, 4.3, 0]}>
            <boxGeometry args={[0.85, 0.28, 0.35]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.2} />
          </mesh>
          {/* Memory chips */}
          {[0, 1, 2].map(j => (
            <mesh key={j} position={[0.45, -1.8 + j * 1.9, 0]}>
              <boxGeometry args={[0.08, 1.1, 0.55]} />
              <meshStandardMaterial color="#0a0a0a" metalness={0.3} roughness={0.8} />
            </mesh>
          ))}
          {/* Gold edge connector */}
          <mesh position={[0, -4.5, 0]}>
            <boxGeometry args={[0.85, 0.55, 0.14]} />
            <meshStandardMaterial color="#c8a84b" metalness={0.94} roughness={0.12} />
          </mesh>
        </group>
      ))}
      <pointLight ref={lightRef} position={[1.5, 3, 0]} color={accentColor} intensity={0.1} distance={8} decay={2} />
    </group>
  )
}
