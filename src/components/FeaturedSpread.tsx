import type { CSSProperties } from 'react'
import type { Project } from '../data/projects'
import { useMedia, useViewportHeight } from '../lib/hooks'
import { posterLines } from '../lib/type'
import { FitLine } from './FitLine'
import { Stack } from './Stack'
import { Spread, type Stock } from './Spread'

type Variant = 'a' | 'b' | 'c' | 'd' | 'e'
type Composition = { variant: Variant; stock: Stock; tilt: number; flip?: boolean; cap: number }

/*
  No two spreads are composed alike. Each featured job gets its own
  arrangement, stock and angle:
    a  banner title against one huge numeral (steep diagonal on phones)
    b  title running up the page edge like a spine (kept vertical on phones)
    c  centred poster, every line a different size
    d  a numeral struck inside a printed ring (ring leads on phones)
    e  the facts first, then a flush-right staircase title at the foot
       (on phones the staircase leads, so the job is named first)
*/
const COMPOSITIONS: Composition[] = [
  { variant: 'a', stock: 'cream', tilt: -7, cap: 300 },
  { variant: 'b', stock: 'ink', tilt: 0, cap: 112 },
  { variant: 'c', stock: 'red', tilt: -4, cap: 280 },
  { variant: 'd', stock: 'alu', tilt: 6, cap: 210 },
  { variant: 'a', stock: 'ink', tilt: 6, flip: true, cap: 300 },
  { variant: 'e', stock: 'cream', tilt: 5, cap: 250 },
  { variant: 'b', stock: 'red', tilt: 0, flip: true, cap: 112 },
  { variant: 'd', stock: 'alu', tilt: -6, flip: true, cap: 210 },
]

const STAIR = [1, 0.84, 0.68]

export function FeaturedSpread({ project: p, index }: { project: Project; index: number }) {
  const c = COMPOSITIONS[index % COMPOSITIONS.length]
  const vh = useViewportHeight()
  const narrow = useMedia('(max-width: 979px)')
  const lines = posterLines(p.title)
  const spine = c.variant === 'b'
  const max = spine ? (narrow ? 60 : c.cap) : Math.min(c.cap, (vh * 0.56) / lines.length / 0.86)
  const shortest = lines.reduce((best, l, i) => (l.length < lines[best].length ? i : best), 0)

  const splitLead = c.variant === 'a' || c.variant === 'd'
  const lead = splitLead ? p.figures[0] : undefined
  const figures = splitLead ? p.figures.slice(1) : p.figures

  const vars = {
    '--tilt': `${c.tilt}deg`,
    '--up': c.tilt < 0 ? -c.tilt : 0,
    '--down': c.tilt > 0 ? c.tilt : 0,
    '--tw': `${lines.length * (narrow ? 54 : 100)}px`,
  } as CSSProperties

  return (
    <Spread
      id={index === 0 ? 'work' : `work-${p.id}`}
      stock={c.stock}
      nav="work"
      folio={index + 3}
      className={`fs fs--${c.variant}${c.flip ? ' fs--flip' : ''}`}
    >
      <article className="fs__grid" style={vars}>
        <h2 className="fs__title" aria-label={p.title}>
          <span className="fs__title-in">
            {lines.map((line, i) => (
              <FitLine
                key={line}
                text={line}
                max={max}
                fill={c.variant === 'e' ? STAIR[i] : 1}
                className={`slam inked${i === shortest ? ' red' : ''}`}
                style={{ '--i': i } as CSSProperties}
              >
                {line}
              </FitLine>
            ))}
          </span>
        </h2>

        {lead && (
          <p className="fs__lead" style={{ '--n': lead.value.length } as CSSProperties}>
            <span className="fs__lead-n wood">{lead.value}</span>
            <span className="fs__lead-l label">{lead.label}</span>
          </p>
        )}

        <div className="fs__text">
          <p className="fs__meta label">
            <span>{p.sector}</span>
            <span>{p.client}</span>
            <span>{p.year}</span>
            <span className="status" data-status={p.status}>
              {p.status}
            </span>
          </p>
          <p className="fs__summary">{p.summary}</p>
        </div>

        <ul className="fs__points">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="fs__side">
          {figures.length > 0 && (
            <ul className="fs__figs">
              {figures.map((f) => (
                <li key={f.label} className="fig">
                  <span className="fig__n wood">{f.value}</span>
                  <span className="fig__l label">{f.label}</span>
                </li>
              ))}
            </ul>
          )}
          <Stack items={p.stack} />
        </div>
      </article>
    </Spread>
  )
}
