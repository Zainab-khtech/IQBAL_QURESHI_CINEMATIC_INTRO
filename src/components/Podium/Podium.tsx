import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { p } from '../../animations/state'

const LAYERS: { r: number; y: number; k: 'a' | 'b' | 'c' }[] = [
  { r: 2.7, y: -1.4, k: 'a' },
  { r: 2.1, y: -1.15, k: 'b' },
  { r: 1.5, y: -0.9, k: 'c' },
]
const H = 0.25

function Layer({ r, y, k }: { r: number; y: number; k: 'a' | 'b' | 'c' }) {
  const g = useRef<THREE.Group>(null!)
  const geo = useMemo(() => {
    const b = 0.05
    const pts = [[0, -H / 2], [r - b, -H / 2], [r, -H / 2 + b], [r, H / 2 - b], [r - b, H / 2], [0, H / 2]]
      .map(([x, yy]) => new THREE.Vector2(x, yy))
    return new THREE.LatheGeometry(pts, 96)
  }, [r])
  const rim = useMemo(() => new THREE.TorusGeometry(r - 0.02, 0.008, 8, 128), [r])
  useEffect(() => () => { geo.dispose(); rim.dispose() }, [geo, rim])
  useFrame(() => {
    const v = p[k]
    g.current.visible = v > 0.001
    g.current.position.y = y - (1 - v) * 2.6
  })
  return (
    <group ref={g}>
      <mesh geometry={geo}>
        <meshStandardMaterial color="#E8DCCF" metalness={0.8} roughness={0.32} envMapIntensity={1.2} />
      </mesh>
      <mesh geometry={rim} position={[0, H / 2 - 0.004, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
    </group>
  )
}

export default function Podium() {
  return <group>{LAYERS.map((l) => <Layer key={l.k} {...l} />)}</group>
}
