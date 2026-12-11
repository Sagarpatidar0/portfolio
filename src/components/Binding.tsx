import { lazy, Suspense, useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useMedia, useWebGL } from '../lib/hooks'

const Bolts = lazy(() => import('../three/Bolts'))

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'index', label: 'Index' },
  { id: 'proofs', label: 'Proofs' },
  { id: 'contact', label: 'Write' },
]

/** The bound edge of the book: two bolts, the name, and the section words. */
export function Binding() {
  const horizontal = useMedia('(max-width: 820px)')
  const webgl = useWebGL()
  const [active, setActive] = useState('cover')

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.nav ?? 'cover')
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('[data-nav]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className="binding">
      <div className={`binding__bolts${webgl ? '' : ' binding__bolts--flat'}`} aria-hidden="true">
        {webgl && (
          <Suspense fallback={null}>
            <Bolts horizontal={horizontal} />
          </Suspense>
        )}
      </div>
      <a className="binding__name wood" href="#cover">
        {profile.name}
      </a>
      <nav className="binding__nav" aria-label="Sections">
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className="binding__link wood"
            aria-current={active === n.id ? 'true' : undefined}
          >
            {n.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
