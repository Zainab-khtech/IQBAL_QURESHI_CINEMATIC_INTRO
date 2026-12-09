import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { p } from '../../animations/state'
import { LOGO_Y } from '../../config/layout'

type Cfg = { r: number; tilt: [number, number, number]; speed: number; dir: 1 | -1; dotted?: boolean; sphere?: boolean }
const RINGS: Cfg[] = [
  { r: 3.1, tilt: [0.5, 0, 0.3], speed: 0.25, dir: 1, sphere: true },
  { r: 3.5, tilt: [0.4, 0, -0.4], speed: 0.18, dir: -1, dotted: true },
  { r: 2.85, tilt: [0.6, 0.5, 0.2], speed: 0.32, dir: -1, sphere: true },
  { r: 3.9, tilt: [0.35, -0.6, -0.15], speed: 0.12, dir: 1, dotted: true, sphere: true },
]

function Ring({ cfg }: { cfg: Cfg }) {
  const outer = useRef<THREE.Group>(null!)
  const spin = useRef<THREE.Group>(null!)
  const torus = useMemo(() => new THREE.TorusGeometry(cfg.r, 0.012, 8, 160), [cfg.r])
  const dots = useMemo(() => {
    const n = 140, a = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; a[i * 3] = Math.cos(t) * cfg.r; a[i * 3 + 2] = Math.sin(t) * cfg.r }
    return a
  }, [cfg.r])
  useEffect(() => () => torus.dispose(), [torus])
  useFrame(({ clock }) => {
    const k = p.rings
    outer.current.visible = k > 0.001
    outer.current.scale.setScalar(0.4 + 0.6 * k)
    spin.current.rotation.y = clock.elapsedTime * cfg.speed * cfg.dir
  })
  return (
    <group ref={outer} position={[0, LOGO_Y, 0]} rotation={cfg.tilt}>
      <group ref={spin} scale={[1, 1, 0.85]}>
        {cfg.dotted ? (
          <points>
            <bufferGeometry><bufferAttribute attach="attributes-position" count={dots.length / 3} array={dots} itemSize={3} /></bufferGeometry>
            <pointsMaterial color="#806B5C" size={0.045} sizeAttenuation transparent opacity={0.8} depthWrite={false} />
          </points>
        ) : (
          <mesh geometry={torus} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#C7B29F" metalness={0.9} roughness={0.3} transparent opacity={0.85} />
          </mesh>
        )}
        {cfg.sphere && (
          <mesh position={[cfg.r, 0, 0]}>
            <sphereGeometry args={[0.07, 20, 20]} />
            <meshStandardMaterial color="#E8DCCF" metalness={1} roughness={0.2} envMapIntensity={1.5} />
          </mesh>
        )}
      </group>
    </group>
  )
}

export default function OrbitalRings({ count }: { count: number }) {
  return <>{RINGS.slice(0, count).map((c, i) => <Ring key={i} cfg={c} />)}</>
}
