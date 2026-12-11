import { useEffect, useRef, type ReactNode } from 'react'
import { reducedMotion } from '../lib/type'

export type Stock = 'cream' | 'ink' | 'red' | 'alu'

type Props = {
  id: string
  stock: Stock
  /** Which binding word lights up while this spread is on screen. */
  nav: string
  className?: string
  folio?: number
  children: ReactNode
}

/**
 * One spread of the book. Spreads below the fold start hinged up on the
 * binding and slam flat when they scroll into view. Spreads already on
 * screen, and everything under reduced motion, simply lie flat.
 */
export function Spread({ id, stock, nav, className = '', folio, children }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || reducedMotion()) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
    el.dataset.in = 'false'
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.in = 'true'
        window.dispatchEvent(new CustomEvent('page-slam'))
        io.disconnect()
      },
      { rootMargin: '0px 0px -22% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      delete el.dataset.in
    }
  }, [])

  return (
    <section ref={ref} id={id} data-nav={nav} className={`spread stock-${stock} ${className}`}>
      <div className="sheet">
        {children}
        {folio !== undefined && (
          <span className="folio label" aria-hidden="true">
            {String(folio).padStart(2, '0')}
          </span>
        )}
      </div>
    </section>
  )
}
