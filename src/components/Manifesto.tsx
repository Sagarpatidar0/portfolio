import type { CSSProperties } from 'react'
import { profile, services } from '../data/profile'
import { FitLine } from './FitLine'
import { Spread } from './Spread'

const step = (i: number) => ({ '--i': i }) as CSSProperties

export function Manifesto() {
  return (
    <Spread id="manifesto" stock="ink" nav="cover" folio={2} className="manifesto">
      <h2 className="manifesto__shout">
        <FitLine text="SPREADSHEETS OUT." stretch="150%" max={150} className="slam inked" style={step(0)}>
          Spreadsheets out.
        </FitLine>
        <FitLine text="SYSTEMS IN." stretch="66%" max={440} className="slam inked red" style={step(2)}>
          Systems in.
        </FitLine>
      </h2>
      <div className="manifesto__body">
        <p className="manifesto__about">{profile.about}</p>
        <ul className="trades">
          {services.map((s) => (
            <li key={s.name} className="trade">
              <h3 className="trade__name wood">{s.name}</h3>
              <p className="trade__detail">{s.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </Spread>
  )
}
