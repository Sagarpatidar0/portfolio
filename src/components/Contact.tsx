import type { CSSProperties } from 'react'
import { profile } from '../data/profile'
import { projects, sectors } from '../data/projects'
import { FitLine } from './FitLine'
import { Lever } from './Lever'
import { Spread } from './Spread'

export function Contact({ folio }: { folio: number }) {
  const { email, phone, github, linkedin } = profile.contact
  return (
    <Spread id="contact" stock="red" nav="contact" folio={folio} className="contact">
      <h2 className="contact__shout">
        <FitLine text="BRING ME YOUR" stretch="118%" max={170} className="slam inked" style={{ '--i': 0 } as CSSProperties}>
          Bring me your
        </FitLine>
        <FitLine text="SPREADSHEET." stretch="62%" max={460} className="slam inked red" style={{ '--i': 2 } as CSSProperties}>
          spreadsheet.
        </FitLine>
      </h2>

      <div className="contact__body">
        <p className="contact__pitch">
          Tell me about the sheet your business runs on, or the routine that eats your team’s day, and we can work out
          what the system that replaces it looks like.
        </p>
        <div className="contact__levers">
          <Lever
            href={`mailto:${email}`}
            variant="lead"
            size="xl"
            style={{ '--chars': email.length } as CSSProperties}
          >
            {email}
          </Lever>
          <div className="contact__links">
            {phone && (
              <Lever href={`tel:${phone.replace(/\s+/g, '')}`}>
                {phone}
              </Lever>
            )}
            {github && (
              <Lever href={github} target="_blank" rel="noreferrer">
                GitHub
              </Lever>
            )}
            {linkedin && (
              <Lever href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </Lever>
            )}
          </div>
        </div>
      </div>

      <footer className="colophon label">
        <span>
          Vol. {new Date().getFullYear()} · {projects.length} projects · {sectors.length} industries
        </span>
        <span>Set in Anybody and Archivo</span>
        <span>Bound with two bolts</span>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
      </footer>
    </Spread>
  )
}
