import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'
import STOPS from '../data/stops.config'

// Camera path: entry point, then one waypoint per stop
const ENTRY = new THREE.Vector3(0, 2, 22)

export default function CameraRig({ onActiveStopChange, scrollElRef }) {
  const { camera } = useThree()
  const scroll = useScroll()
  const prevActive = useRef(-2)
  const smoothLook = useRef(new THREE.Vector3(0, 0, 5))
  const dummyObj = useRef(new THREE.Object3D())
  const camLightRef = useRef()

  // Capture scroll element ref for nav programmatic scrolling
  useEffect(() => {
    if (scrollElRef) scrollElRef.current = scroll.el
  }, [scroll.el, scrollElRef])

  // Build CatmullRom curve: entry → stop0 cam pos → stop1 cam pos → ...
  const curve = useMemo(() => {
    const pts = [ENTRY, ...STOPS.map(s => new THREE.Vector3(...s.cameraPosition))]
    return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.35)
  }, [])

  // Look-at positions per stop (component world positions)
  const lookTargets = useMemo(() =>
    STOPS.map(s => new THREE.Vector3(...s.lookAt))
  , [])

  useFrame(() => {
    const t = scroll.offset  // 0 to 1

    // Map scroll [0,1] to curve t:
    // scroll=0 → curve t=0 (entry point)
    // scroll=1 → curve t=1 (last stop cam position)
    // The curve has (STOPS.length + 1) points, so each segment is 1/(STOPS.length)
    // But we only use scroll, not raw curve fraction, for the camera position:
    const curveT = Math.min(t, 0.9999)
    const targetPos = curve.getPointAt(curveT)
    camera.position.lerp(targetPos, 0.08)

    // Active stop detection:
    // Divide [0,1] scroll range into STOPS.length equal buckets.
    // bucket i covers [i/N, (i+1)/N).
    // Within the bucket, "docked" means > 30% into the bucket (past the midpoint of approach).
    const N = STOPS.length
    const bucketF = t * N          // float bucket index
    const bucketIdx = Math.min(Math.floor(bucketF), N - 1)
    const bucketProgress = bucketF - bucketIdx   // 0-1 within bucket

    // We're "at" the stop once we're 30% into its bucket
    const newActive = (bucketProgress >= 0.3 || bucketIdx === N - 1) ? bucketIdx : (bucketIdx > 0 ? bucketIdx - 1 : 0)

    if (newActive !== prevActive.current) {
      prevActive.current = newActive
      onActiveStopChange(newActive)
    }

    // Look-at: when at a stop, look at its component; otherwise look slightly ahead on curve
    const lookTarget = lookTargets[newActive]
      || curve.getPointAt(Math.min(curveT + 0.05, 0.9999))
    smoothLook.current.lerp(lookTarget, 0.055)

    dummyObj.current.position.copy(camera.position)
    dummyObj.current.lookAt(smoothLook.current)
    camera.quaternion.slerp(dummyObj.current.quaternion, 0.065)

    // Camera flashlight follows the camera
    if (camLightRef.current) {
      camLightRef.current.position.copy(camera.position)
    }
  })

  return (
    <pointLight
      ref={camLightRef}
      intensity={8}
      distance={60}
      decay={1.0}
      color="#ffffff"
    />
  )
}
