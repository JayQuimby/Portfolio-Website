import CPU from './components/CPU'
import Motherboard from './components/Motherboard'
import GPU from './components/GPU'
import RAM from './components/RAM'
import Storage from './components/Storage'
import IOPanel from './components/IOPanel'
import RackChassis from './components/RackChassis'
import Particles from './components/Particles'
import STOPS from '../data/stops.config'

// World-space positions for each component mesh
const LAYOUT = [
  { Comp: CPU,         position: [-1,   1,    5],  rotation: [0, 0, 0] },
  { Comp: Motherboard, position: [-8,   -1,   0],  rotation: [0, 0, Math.PI / 2] },
  { Comp: GPU,         position: [-1,   -5,  -5],  rotation: [0, 0, 0] },
  { Comp: RAM,         position: [-4,    5,  -8],  rotation: [0, 0.3, 0] },
  { Comp: Storage,     position: [4,    -8,  -13], rotation: [0, -0.4, 0] },
  { Comp: IOPanel,     position: [0,     0,  -21], rotation: [0, 0, 0] },
]

export default function ServerRack({ activeStop }) {
  return (
    <group>
      <RackChassis />
      <Particles count={150} />
      {LAYOUT.map(({ Comp, position, rotation }, i) => (
        <Comp
          key={STOPS[i].id}
          position={position}
          rotation={rotation}
          accentColor={STOPS[i].accentColor}
          isActive={activeStop === i}
        />
      ))}
    </group>
  )
}
