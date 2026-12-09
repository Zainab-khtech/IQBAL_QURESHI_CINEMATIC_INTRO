import { useEffect, useState } from 'react'
export function useIsMobile(bp = 700) {
  const [m, setM] = useState(() => window.innerWidth < bp)
  useEffect(() => {
    const f = () => setM(window.innerWidth < bp)
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [bp])
  return m
}
