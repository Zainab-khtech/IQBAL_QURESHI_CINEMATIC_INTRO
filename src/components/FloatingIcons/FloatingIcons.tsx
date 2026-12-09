import { ReactNode, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { p } from '../../animations/state'
import { LOGO_Y } from '../../config/layout'
import { socialLinks } from '../../config/socialLinks'

type Place = { angle: number; rad: number; y: number; i: number }

function Floater({ angle, rad, y, i, children }: Place & { children: ReactNode }) {
  const g = useRef<THREE.Group>(null!)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, k = p.icons
    g.current.visible = k > 0.001
    g.current.scale.setScalar(0.001 + 0.999 * k)
    const bob = p.reduced ? 0 : Math.sin(t * 0.6 + i * 1.7) * 0.12
    g.current.position.set(Math.cos(angle) * rad, y + bob, Math.sin(angle) * rad * 0.7)
    g.current.rotation.y = p.reduced ? 0 : t * 0.3 * (i % 2 ? 1 : -1)
    g.current.rotation.x = p.reduced ? 0 : t * 0.15
  })
  return <group ref={g}>{children}</group>
}

/** DOM label floating in 3D space; opacity follows the icons progress. */
function Label({ place, children }: { place: Place; children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null)
  useFrame(() => { if (el.current) el.current.style.opacity = String(p.icons) })
  return (
    <Floater {...place}>
      <Html ref={el} center zIndexRange={[5, 0]}>{children}</Html>
    </Floater>
  )
}

const metal = <meshStandardMaterial color="#C7B29F" metalness={0.9} roughness={0.28} envMapIntensity={1.3} />
const glass = <meshPhysicalMaterial color="#F8F5F0" metalness={0} roughness={0.05} transparent opacity={0.55} clearcoat={1} envMapIntensity={1.6} />
const wire = <meshBasicMaterial color="#806B5C" wireframe transparent opacity={0.7} />

export default function FloatingIcons({ mobile }: { mobile: boolean }) {
  const root = useRef<THREE.Group>(null!)
  useFrame(({ clock }) => { root.current.rotation.y = p.reduced ? 0 : clock.elapsedTime * 0.04 })
  const pl = (angle: number, rad: number, y: number, i: number): Place => ({ angle, rad, y, i })
  return (
    <group ref={root} position={[0, LOGO_Y, 0]}>
      {/* scientific / technology objects */}
      <Floater {...pl(0.3, 3.3, 1.7, 1)}><mesh><boxGeometry args={[0.28, 0.28, 0.28]} />{metal}</mesh></Floater>
      <Floater {...pl(2.6, 3.4, 1.2, 2)}><mesh><sphereGeometry args={[0.18, 24, 24]} />{glass}</mesh></Floater>
      <Floater {...pl(4.1, 3.2, 1.9, 3)}><mesh><icosahedronGeometry args={[0.25, 0]} />{wire}</mesh></Floater>
      <Floater {...pl(5.2, 3.5, -0.4, 4)}><mesh><octahedronGeometry args={[0.22, 0]} />{wire}</mesh></Floater>
      <Floater {...pl(1.3, 3.6, -0.6, 5)}><mesh><boxGeometry args={[0.2, 0.2, 0.2]} />{glass}</mesh></Floater>
      {!mobile && <Floater {...pl(3.4, 3.3, -0.9, 6)}><mesh><torusKnotGeometry args={[0.15, 0.04, 64, 8]} />{wire}</mesh></Floater>}
      <Label place={pl(0.9, 3.0, 2.3, 7)}><div className="glyph">{'</>'}</div></Label>
      <Label place={pl(3.0, 3.1, 2.2, 8)}><div className="glyph">{'{ }'}</div></Label>
      {!mobile && <Label place={pl(4.7, 3.3, 0.9, 9)}><div className="glyph">{'▦ ▤ ▥'}</div></Label>}
      {!mobile && <Label place={pl(5.8, 3.2, 1.6, 10)}><div className="glyph">{'○─○─○'}</div></Label>}
      {/* social icons on the outer orbit */}
      {socialLinks.map((s, n) => (
        <Label key={s.key} place={pl(0.6 + n * 1.25, 4.1, 0.2 + ((n % 3) - 1) * 0.8, 20 + n)}>
          {s.url
            ? <a className="badge" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>{s.glyph}</a>
            : <span className="badge" aria-hidden="true">{s.glyph}</span>}
        </Label>
      ))}
    </group>
  )
}
