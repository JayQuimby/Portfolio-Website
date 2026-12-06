export default function RackChassis() {
  const W = 18, H = 22, D = 42
  const T = 0.38

  return (
    <group>
      {/* Bottom panel */}
      <mesh position={[0, -H / 2, 0]}>
        <boxGeometry args={[W, T, D]} />
        <meshStandardMaterial color="#101018" metalness={0.82} roughness={0.28} />
      </mesh>
      {/* Top panel */}
      <mesh position={[0, H / 2, 0]}>
        <boxGeometry args={[W, T, D]} />
        <meshStandardMaterial color="#101018" metalness={0.82} roughness={0.28} />
      </mesh>
      {/* Left (solid) side panel */}
      <mesh position={[-W / 2, 0, 0]}>
        <boxGeometry args={[T, H, D]} />
        <meshStandardMaterial color="#0e0e16" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Right (glass) side panel */}
      <mesh position={[W / 2, 0, 0]}>
        <boxGeometry args={[T * 0.5, H, D]} />
        <meshStandardMaterial color="#101028" metalness={0.05} roughness={0.02} transparent opacity={0.18} />
      </mesh>
      {/* Back panel */}
      <mesh position={[0, 0, -D / 2]}>
        <boxGeometry args={[W, H, T]} />
        <meshStandardMaterial color="#0e0e16" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Front frame — top bar */}
      <mesh position={[0, H / 2 - 1.0, D / 2]}>
        <boxGeometry args={[W, 2.0, T]} />
        <meshStandardMaterial color="#18181f" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Front frame — bottom bar */}
      <mesh position={[0, -H / 2 + 1.0, D / 2]}>
        <boxGeometry args={[W, 2.0, T]} />
        <meshStandardMaterial color="#18181f" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Front frame — left pillar */}
      <mesh position={[-W / 2 + 1.0, 0, D / 2]}>
        <boxGeometry args={[2.0, H, T]} />
        <meshStandardMaterial color="#18181f" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Front frame — right pillar */}
      <mesh position={[W / 2 - 1.0, 0, D / 2]}>
        <boxGeometry args={[2.0, H, T]} />
        <meshStandardMaterial color="#18181f" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Front LED strip (left edge) */}
      <mesh position={[-W / 2 + 0.45, 0, D / 2 + 0.1]}>
        <boxGeometry args={[0.12, 14, 0.05]} />
        <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={0.7} />
      </mesh>
      {/* Power button */}
      <mesh position={[0, H / 2 - 2.8, D / 2 + 0.18]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.18, 16]} />
        <meshStandardMaterial color="#1a1a28" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, H / 2 - 2.8, D / 2 + 0.28]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.08, 16]} />
        <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={1.2} />
      </mesh>
    </group>
  )
}
