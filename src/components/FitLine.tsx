import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { stretchFor } from '../lib/type'

type Props = {
  children: ReactNode
  /** Plain text of the line, used to pick the width axis. */
  text?: string
  /** Largest font size in px. */
  max?: number
  min?: number
  stretch?: string
  /** Share of the column this line fills, 0 to 1. */
  fill?: number
  className?: string
  style?: CSSProperties
}

/**
 * One line of wood type, scaled so it fills the width of its container,
 * the way a poster compositor picks a size per line.
 */
export function FitLine({ children, text, max = 360, min = 12, stretch, fill = 1, className = '', style }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return
    let last = -1
    const fit = (force = false) => {
      const avail = parent.clientWidth
      if (!avail || (!force && avail === last)) return
      last = avail
      el.style.fontSize = '100px'
      const natural = el.offsetWidth
      if (!natural) return
      const size = Math.max(min, Math.min(max, ((avail * fill) / natural) * 100))
      el.style.fontSize = `${size.toFixed(2)}px`
    }
    fit(true)
    const ro = new ResizeObserver(() => fit())
    ro.observe(parent)
    document.fonts?.ready.then(() => fit(true))
    return () => ro.disconnect()
  }, [children, max, min, stretch, fill, text])

  const label = text ?? (typeof children === 'string' ? children : '')
  return (
    <span
      ref={ref}
      className={`fit wood ${className}`}
      style={{ fontStretch: stretch ?? stretchFor(label), ...style }}
    >
      {children}
    </span>
  )
}
