import { useEffect, useRef } from 'react'

function canTilt() {
  if (typeof window === 'undefined') return false
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return false
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Tilts an element in 3D toward the pointer and writes --rx / --ry / --mx / --my
// so child layers can sit at different depths and catch a moving light glare.
export function usePointerTilt({ max = 9, scale = 1.015, enabled = true } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled || !canTilt()) return undefined
    let frame = 0
    let px = 0
    let py = 0

    const apply = () => {
      frame = 0
      el.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`)
      el.style.setProperty('--mx', `${((px + 1) * 50).toFixed(1)}%`)
      el.style.setProperty('--my', `${((py + 1) * 50).toFixed(1)}%`)
    }
    const onMove = (event) => {
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      px = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1))
      py = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1))
      el.dataset.tilting = 'true'
      if (!frame) frame = window.requestAnimationFrame(apply)
    }
    const onLeave = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      delete el.dataset.tilting
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }

    el.style.setProperty('--tilt-scale', String(scale))
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [max, scale, enabled])

  return ref
}

// Writes pointer position (-1..1) to --hx / --hy on an element so inner layers drift at different depths.
export function usePointerParallax() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !canTilt()) return undefined
    let frame = 0
    let px = 0
    let py = 0

    const apply = () => {
      frame = 0
      el.style.setProperty('--hx', px.toFixed(3))
      el.style.setProperty('--hy', py.toFixed(3))
    }
    const onMove = (event) => {
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      px = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1))
      py = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1))
      if (!frame) frame = window.requestAnimationFrame(apply)
    }
    const onLeave = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      el.style.setProperty('--hx', '0')
      el.style.setProperty('--hy', '0')
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return ref
}
