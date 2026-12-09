import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { p } from '../../animations/state'
import { LOGO_Y } from '../../config/layout'

const rnd = Math.random
function sampleLogo(): THREE.Vector3 {
  const r = rnd()
  const z = (rnd() - 0.5) * 0.4
  if (r < 0.2) return new THREE.Vector3(-1.15 + (rnd() - 0.5) * 0.36, LOGO_Y + (rnd() - 0.5) * 1.9, z)
  if (r < 0.88) {
    const a = rnd() * Math.PI * 2, t = rnd()
    return new THREE.Vector3(0.35 + Math.cos(a) * (0.43 + 0.37 * t), LOGO_Y + Math.sin(a) * (0.58 + 0.37 * t), z)
  }
  const t = rnd()
  return new THREE.Vector3(0.87 + t * 0.45, LOGO_Y - 0.66 - t * 0.45 + (rnd() - 0.5) * 0.15, z)
}

export default function Particles({ count }: { count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const dust = useRef<THREE.Points>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const data = useMemo(() => Array.from({ length: count }, () => ({
    s: new THREE.Vector3((rnd() - 0.5) * 14, (rnd() - 0.5) * 8 + 1, (rnd() - 0.5) * 10 - 2),
    t: sampleLogo(),
    side: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(3),
    delay: rnd() * 0.35,
    size: 0.02 + rnd() * 0.035,
  })), [count])
  const dustPos = useMemo(() => {
    const n = Math.round(count * 0.4)
    const a = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { a[i * 3] = (rnd() - 0.5) * 14; a[i * 3 + 1] = (rnd() - 0.5) * 8; a[i * 3 + 2] = (rnd() - 0.5) * 8 }
    return a
  }, [count])
  useEffect(() => () => { mesh.current?.dispose() }, [])

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    const drift = p.idle && !p.reduced ? 1 : 0
    for (let i = 0; i < data.length; i++) {
      const d = data[i]
      const e = Math.min(1, Math.max(0, (p.part - d.delay) / 0.65))
      const k = e * e * (3 - 2 * e)
      const sw = Math.sin(Math.PI * k)
      dummy.position.set(
        d.s.x + (d.t.x - d.s.x) * k + d.side.x * sw + Math.sin(t + i) * 0.02 * drift,
        d.s.y + (d.t.y - d.s.y) * k + d.side.y * sw + Math.cos(t * 0.8 + i) * 0.02 * drift,
        d.s.z + (d.t.z - d.s.z) * k + d.side.z * sw,
      )
      dummy.scale.setScalar(e <= 0 ? 0 : d.size * (1 - 0.7 * p.logo))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
    const m = dust.current.material as THREE.PointsMaterial
    m.opacity = 0.6 * p.env
    if (!p.reduced) dust.current.rotation.y += dt * 0.01
  })

  return (
    <>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#D9C6B2" metalness={0.9} roughness={0.25} envMapIntensity={1.3} />
      </instancedMesh>
      <points ref={dust} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={dustPos.length / 3} array={dustPos} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#C7B29F" size={0.035} sizeAttenuation transparent opacity={0} depthWrite={false} />
      </points>
    </>
  )
}
