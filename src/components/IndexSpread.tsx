import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState, type CSSProperties } from 'react'
import { caseStudies, sectors, type Project, type Sector } from '../data/projects'
import { FitLine } from './FitLine'
import { Stack } from './Stack'
import { Spread } from './Spread'

type Filter = Sector | 'All'

function Row({ p, open, onToggle }: { p: Project; open: boolean; onToggle: () => void }) {
  const bodyId = `row-${p.id}`
  return (
    <li className="row" data-open={open}>
      <button type="button" className="row__head" aria-expanded={open} aria-controls={bodyId} onClick={onToggle}>
        <span className="row__title wood">{p.title}</span>
        <span className="row__client">{p.client}</span>
        <span className="row__kind">{p.kind}</span>
        <span className="row__status status" data-status={p.status}>
          {p.status}
        </span>
        <span className="row__mark" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={bodyId}
            className="row__body"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="row__inner">
              <p className="row__summary">{p.summary}</p>
              <ul className="row__points">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="row__side">
                {p.figures.length > 0 && (
                  <ul className="row__figs">
                    {p.figures.map((f) => (
                      <li key={f.label} className="fig">
                        <span className="fig__n wood">{f.value}</span>
                        <span className="fig__l label">{f.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <Stack items={p.stack} />
                <p className="label row__when">
                  {p.sector} · {p.year}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function IndexSpread({ folio }: { folio: number }) {
  const [filter, setFilter] = useState<Filter>('All')
  const [open, setOpen] = useState<string | null>(null)

  const counts = useMemo(() => {
    const c = new Map<Filter, number>([['All', caseStudies.length]])
    for (const p of caseStudies) c.set(p.sector, (c.get(p.sector) ?? 0) + 1)
    return c
  }, [])
  const rows = useMemo(() => caseStudies.filter((p) => filter === 'All' || p.sector === filter), [filter])
  const filters: Filter[] = ['All', ...sectors.filter((s) => counts.has(s))]

  return (
    <Spread id="index" stock="cream" nav="index" folio={folio} className="index">
      <div className="index__top">
        <h2 className="index__title">
          <FitLine text="EVERY JOB" stretch="122%" max={190} className="slam inked" style={{ '--i': 0 } as CSSProperties}>
            Every job
          </FitLine>
          <FitLine text="IN THE BOOK" stretch="70%" max={230} className="slam inked red" style={{ '--i': 2 } as CSSProperties}>
            in the book
          </FitLine>
        </h2>
        <p className="index__note">
          {caseStudies.length} systems across {filters.length - 1} industries. Client names are withheld; the work is
          not. Open any line for what it does and how it is built.
        </p>
      </div>

      <div className="index__filters" role="group" aria-label="Filter by industry">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className="chip"
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f)
              setOpen(null)
            }}
          >
            {f}
            <span className="chip__n">{counts.get(f)}</span>
          </button>
        ))}
      </div>

      <ol className="index__list">
        {rows.map((p) => (
          <Row key={p.id} p={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} />
        ))}
      </ol>
    </Spread>
  )
}
