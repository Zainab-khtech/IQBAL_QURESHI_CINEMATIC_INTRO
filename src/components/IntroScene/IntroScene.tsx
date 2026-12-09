import { useCallback, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { SkipForward } from 'lucide-react'
import gsap from 'gsap'
import { buildIntroTimeline } from '../../animations/introTimeline'
import { p, resetState } from '../../animations/state'
import { useIsMobile } from '../../hooks/useIsMobile'
import Podium from '../Podium/Podium'
import IQLogo from '../IQLogo/IQLogo'
import Particles from '../Particles/Particles'
import OrbitalRings from '../OrbitalRings/OrbitalRings'
import FloatingIcons from '../FloatingIcons/FloatingIcons'
import NameReveal from '../NameReveal/NameReveal'
import ReplayButton from '../ReplayButton/ReplayButton'

function CameraRig() {
  const { camera, size } = useThree()
  useFrame(({ clock }) => {
    const aspect = size.width / size.height
    const zFinal = Math.max(11, 10.5 / aspect)
    const k = p.cam
    const sway = p.reduced ? 0 : (1 - k) * Math.sin(clock.elapsedTime * 0.5) * 1.2
    camera.position.set(sway, 0.6 + (1 - k) * 0.8, zFinal * (1.25 - 0.25 * k))
    camera.lookAt(0, -0.4, 0)
  })
  return null
}

export default function IntroScene() {
  const mobile = useIsMobile()
  const tl = useRef<gsap.core.Timeline | null>(null)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    p.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = buildIntroTimeline()
    t.eventCallback('onComplete', () => setPlaying(false))
    tl.current = t
    if (p.reduced) t.progress(1)
    else t.play(0)
    return () => { t.kill(); tl.current = null; resetState() }
  }, [])

  const replay = useCallback(() => {
    const t = tl.current
    if (!t) return
    if (p.reduced) { t.progress(1); return }
    setPlaying(true)
    t.restart() // same timeline instance: never overlaps
  }, [])
  const skip = useCallback(() => { tl.current?.progress(1) }, [])

  return (
    <div className="stage">
      <div className="bg-dots" />
      <div className="canvas-wrap">
        <Canvas dpr={mobile ? [1, 1.5] : [1, 2]} camera={{ fov: 35, position: [0, 1, 14] }} gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}>
          <CameraRig />
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 6, 5]} intensity={1.6} color="#fff1e0" />
          <directionalLight position={[-5, 3, -4]} intensity={0.8} color="#ffffff" />
          <Environment resolution={256} frames={1}>
            <Lightformer form="rect" intensity={3} position={[0, 5, 3]} scale={[10, 4, 1]} color="#fff4e6" />
            <Lightformer form="rect" intensity={2} position={[-6, 1, 2]} scale={[2, 6, 1]} color="#ffffff" />
            <Lightformer form="rect" intensity={1.5} position={[6, 0, -2]} scale={[2, 6, 1]} color="#e8dccf" />
            <Lightformer form="ring" intensity={2} position={[0, -2, -6]} scale={6} color="#ffe9d0" />
            <Lightformer form="rect" intensity={0.7} position={[0, 0, -9]} scale={[30, 30, 1]} color="#F8F5F0" />
            <Lightformer form="rect" intensity={0.7} position={[0, 0, 9]} scale={[30, 30, 1]} color="#F8F5F0" />
          </Environment>
          <Podium />
          <IQLogo />
          <Particles count={mobile ? 160 : 420} />
          <OrbitalRings count={mobile ? 2 : 4} />
          <FloatingIcons mobile={mobile} />
          <ContactShadows position={[0, -1.53, 0]} opacity={0.35} scale={12} blur={2.6} far={3} resolution={256} />
        </Canvas>
      </div>
      <div className="light-sweep" />
      <NameReveal />
      <ReplayButton onReplay={replay} />
      {playing && !p.reduced && (
        <button type="button" className="ctrl skip-btn" onClick={skip}>
          <SkipForward size={14} aria-hidden="true" /> SKIP INTRO
        </button>
      )}
    </div>
  )
}
