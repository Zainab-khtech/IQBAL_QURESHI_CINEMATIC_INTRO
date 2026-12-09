import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { p } from '../../animations/state'
import { LOGO_Y } from '../../config/layout'

const DEPTH = 0.45

export default function IQLogo() {
  const g = useRef<THREE.Group>(null!)
  const { iGeo, qGeo, tailGeo } = useMemo(() => {
    const opts: THREE.ExtrudeGeometryOptions = {
      depth: DEPTH, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 6, curveSegments: 48,
    }
    const i = new THREE.Shape()
    i.moveTo(-0.18, -0.95); i.lineTo(0.18, -0.95); i.lineTo(0.18, 0.95); i.lineTo(-0.18, 0.95); i.closePath()
    const q = new THREE.Shape()
    q.absellipse(0, 0, 0.8, 0.95, 0, Math.PI * 2, false, 0)
    const hole = new THREE.Path()
    hole.absellipse(0, 0, 0.43, 0.58, 0, Math.PI * 2, true, 0)
    q.holes.push(hole)
    const t = new THREE.Shape()
    t.moveTo(-0.34, -0.1); t.lineTo(0.34, -0.1); t.lineTo(0.34, 0.1); t.lineTo(-0.34, 0.1); t.closePath()
    const mk = (s: THREE.Shape) => { const geo = new THREE.ExtrudeGeometry(s, opts); geo.translate(0, 0, -DEPTH / 2); return geo }
    return { iGeo: mk(i), qGeo: mk(q), tailGeo: mk(t) }
  }, [])
  useEffect(() => () => { iGeo.dispose(); qGeo.dispose(); tailGeo.dispose() }, [iGeo, qGeo, tailGeo])

  useFrame(({ clock }) => {
    const k = p.logo
    const t = clock.elapsedTime
    const idle = p.idle && !p.reduced
    g.current.visible = k > 0.01
    g.current.scale.setScalar(0.001 + 0.999 * k)
    g.current.position.y = LOGO_Y + (1 - k) * 0.5
    g.current.rotation.y = (1 - k) * -0.9 + (idle ? Math.sin(t * 0.5) * 0.06 : 0)
  })

  const mat = <meshStandardMaterial color="#C7B29F" metalness={0.92} roughness={0.28} envMapIntensity={1.4} />
  return (
    <group ref={g}>
      <mesh geometry={iGeo} position={[-1.15, 0, 0]}>{mat}</mesh>
      <group position={[0.35, 0, 0]}>
        <mesh geometry={qGeo}>{mat}</mesh>
        <mesh geometry={tailGeo} position={[0.52, -0.66, 0]} rotation={[0, 0, -Math.PI / 4]}>{mat}</mesh>
      </group>
    </group>
  )
}
