import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Motherboard({ position = [0, 0, 0], rotation = [0, 0, 0], accentColor = '#4fc3f7', isActive }) {
  const lightRef = useRef()
  const ledRef = useRef()

  const traceGeo = useMemo(() => {
    const pts = []
    for (let i = 0; i < 30; i++) {
      const x1 = (Math.random() - 0.5) * 20
      const z1 = (Math.random() - 0.5) * 14
      const len = 1.5 + Math.random() * 3
      const horiz = Math.random() > 0.5
      pts.push(new THREE.Vector3(x1, 0.17, z1))
      pts.push(new THREE.Vector3(x1 + (horiz ? len : 0), 0.17, z1 + (horiz ? 0 : len)))
    }
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [])

  useFrame(({ clock }) => {
    if (lightRef.current) {
      lightRef.current.intensity = isActive ? 0.8 + Math.sin(clock.elapsedTime * 1.5) * 0.2 : 0.1
    }
    if (ledRef.current) {
      ledRef.current.material.emissiveIntensity = isActive ? 2.5 : 0.4
    }
  })

  return (
    <group position={position} rotation={rotation}>
      {/* Main PCB */}
      <mesh>
        <boxGeometry args={[22, 0.28, 16]} />
        <meshStandardMaterial color="#091608" metalness={0.1} roughness={0.72} />
      </mesh>
      {/* Traces */}
      <lineSegments geometry={traceGeo}>
        <lineBasicMaterial color={accentColor} transparent opacity={isActive ? 0.6 : 0.15} />
      </lineSegments>
      {/* PCIe slots */}
      {[0, 1, 2].map(i => (
        <mesh key={i} position={[3, 0.22, -2.5 + i * 3.2]}>
          <boxGeometry args={[9, 0.18, 0.45]} />
          <meshStandardMaterial color="#c8a84b" metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      {/* RAM slots */}
      {[0, 1, 2, 3].map(i => (
        <mesh key={i} position={[-7.5, 0.22, -5 + i * 1.1]}>
          <boxGeometry args={[0.35, 0.28, 6.5]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {/* CPU socket */}
      <mesh position={[-4.5, 0.22, 0]}>
        <boxGeometry args={[5.2, 0.14, 5.2]} />
        <meshStandardMaterial color="#181818" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Capacitors */}
      {[[-1.5, 5.5], [4, 4.8], [7, -3], [-6, -5.5], [9, 1.5]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.45, z]}>
          <cylinderGeometry args={[0.18, 0.18, 0.65, 8]} />
          <meshStandardMaterial color="#1c221c" metalness={0.3} roughness={0.75} />
        </mesh>
      ))}
      {/* Status LED */}
      <mesh ref={ledRef} position={[-9.5, 0.28, 6.5]}>
        <boxGeometry args={[0.38, 0.14, 0.38]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.4} />
      </mesh>
      <pointLight ref={lightRef} position={[0, 2, 0]} color={accentColor} intensity={0.1} distance={14} decay={2} />
    </group>
  )
}
