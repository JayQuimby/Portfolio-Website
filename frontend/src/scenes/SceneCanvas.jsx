import { Canvas } from '@react-three/fiber'
import { ScrollControls } from '@react-three/drei'
import CameraRig from './CameraRig'
import ServerRack from './ServerRack'

export default function SceneCanvas({ activeStop, onActiveStopChange, scrollElRef }) {
  const isMobile = window.innerWidth < 768

  return (
    <Canvas
      frameloop="demand"
      camera={{ position: [0, 2, 22], fov: 65, near: 0.1, far: 180 }}
      gl={{ antialias: !isMobile, alpha: false }}
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      style={{ position: 'fixed', inset: 0 }}
    >
      <color attach="background" args={['#050508']} />
      <ambientLight intensity={2.5} color="#ffffff" />
      <directionalLight position={[4, 14, 18]} intensity={3.0} color="#e8eeff" />
      <directionalLight position={[-8, -10, -12]} intensity={1.5} color="#8090ff" />
      <directionalLight position={[0, 0, 20]} intensity={2.0} color="#ffffff" />

      <ScrollControls pages={7} damping={0.3} distance={1}>
        <CameraRig
          onActiveStopChange={onActiveStopChange}
          scrollElRef={scrollElRef}
        />
        <ServerRack activeStop={activeStop} />
      </ScrollControls>
    </Canvas>
  )
}
