import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { useWebGL } from '../lib/hooks'
import { FitLine } from './FitLine'
import { Lever } from './Lever'
import { Spread } from './Spread'

const HeroType = lazy(() => import('../three/HeroType'))
const WORDS = [profile.firstName.toUpperCase(), profile.lastName.toUpperCase()]

export function Cover() {
  const webgl = useWebGL()
  const progress = useRef(0)
  const [active, setActive] = useState(true)

  useEffect(() => {
    const el = document.getElementById('cover')
    if (!el) return
    const onScroll = () => {
      progress.current = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting))
    io.observe(el)
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <Spread id="cover" stock="cream" nav="cover" className="cover">
      {webgl ? (
        <>
          <h1 className="sr-only">
            {profile.name}, {profile.title}
          </h1>
          <div className="cover__type">
            <Suspense fallback={null}>
              <HeroType words={WORDS} progress={progress} active={active} />
            </Suspense>
          </div>
        </>
      ) : (
        <h1 className="cover__flat" aria-label={`${profile.name}, ${profile.title}`}>
          <FitLine text={WORDS[0]} max={420} stretch="110%">
            {WORDS[0]}
          </FitLine>
          <FitLine text={WORDS[1]} max={420} stretch="100%" className="red">
            {WORDS[1]}
          </FitLine>
        </h1>
      )}

      <p className="cover__role wood" aria-hidden="true">
        {profile.title}
      </p>

      <div className="cover__copy">
        <p className="cover__pitch">{profile.pitch}</p>
        <Lever href="#contact" variant="lead">
          Start a project
        </Lever>
      </div>
    </Spread>
  )
}
