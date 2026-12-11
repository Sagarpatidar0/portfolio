import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import { Binding } from './components/Binding'
import { Contact } from './components/Contact'
import { Cover } from './components/Cover'
import { FeaturedSpread } from './components/FeaturedSpread'
import { IndexSpread } from './components/IndexSpread'
import { Manifesto } from './components/Manifesto'
import { Proofs } from './components/Proofs'
import { featured } from './data/projects'
import { reducedMotion } from './lib/type'

export default function App() {
  useEffect(() => {
    if (reducedMotion()) return
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 })
    return () => lenis.destroy()
  }, [])

  const after = featured.length + 3

  return (
    <>
      <a className="skip" href="#work">
        Skip to the work
      </a>
      <Binding />
      <main className="book">
        <Cover />
        <Manifesto />
        {featured.map((p, i) => (
          <FeaturedSpread key={p.id} project={p} index={i} />
        ))}
        <IndexSpread folio={after} />
        <Proofs folio={after + 1} />
        <Contact folio={after + 2} />
      </main>
    </>
  )
}
