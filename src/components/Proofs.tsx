import type { CSSProperties } from 'react'
import { lab } from '../data/projects'
import { FitLine } from './FitLine'
import { Stack } from './Stack'
import { Spread } from './Spread'

/* Prototypes and experiments, pinned up like printer's proofs. */
export function Proofs({ folio }: { folio: number }) {
  return (
    <Spread id="proofs" stock="ink" nav="proofs" folio={folio} className="proofs">
      <div className="proofs__top">
        <h2 className="proofs__title">
          <FitLine text="PROOFS" stretch="140%" max={260} className="slam inked" style={{ '--i': 0 } as CSSProperties}>
            Proofs
          </FitLine>
        </h2>
        <p className="proofs__note">
          Prototypes, experiments and trial runs. Smaller and rougher, and often where an idea in one of the bigger
          systems was tried first.
        </p>
      </div>
      <ul className="slips">
        {lab.map((p, i) => (
          <li key={p.id} className="slip stock-cream" style={{ '--turn': `${((i * 5) % 7) - 3}deg` } as CSSProperties}>
            <h3 className="slip__title wood">{p.title}</h3>
            <p className="slip__summary">{p.summary}</p>
            <div className="slip__foot">
              <p className="slip__meta label">
                <span className="status" data-status={p.status}>
                  {p.status}
                </span>
                <span>{p.year}</span>
              </p>
              <Stack items={p.stack} />
            </div>
          </li>
        ))}
      </ul>
    </Spread>
  )
}
