import { useEffect, useRef, useState } from 'react'
import { usePointerTilt } from '../hooks/useTilt.js'

// Fades content in as it scrolls into view. Optional tilt adds pointer-driven 3D.
// Falls back to visible with reduced motion.
export default function Reveal({
  children,
  delay = 0,
  className = '',
  tilt = false,
  tiltMax = 6,
  tiltScale = 1,
}) {
  const ref = useRef(null)
  const tiltRef = usePointerTilt({ max: tiltMax, scale: tiltScale })
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={(node) => {
        ref.current = node
        tiltRef.current = node
      }}
      className={`reveal ${shown ? 'is-visible' : ''} ${tilt ? 'tilt' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
