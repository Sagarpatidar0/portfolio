import {
  type AnchorHTMLAttributes,
  type AnimationEvent,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react'

type Common = {
  children: ReactNode
  /** `lead` is the one main action on a spread: accent ink, display size. */
  variant?: 'plain' | 'lead'
  size?: 'md' | 'xl'
  className?: string
}
type AsLink = Common & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>
type AsButton = Common & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>

/** Replays the printed shockwave ring each time the word is pressed. */
function strike(e: SyntheticEvent<HTMLElement>) {
  const el = e.currentTarget
  el.classList.remove('is-struck')
  void el.offsetWidth
  el.classList.add('is-struck')
}
const strikeOnKey = (e: KeyboardEvent<HTMLElement>) => {
  if (e.key === 'Enter' || e.key === ' ') strike(e)
}
const settle = (e: AnimationEvent<HTMLElement>) => e.currentTarget.classList.remove('is-struck')

/** A word set in wood type that you press. */
export function Lever(props: AsLink | AsButton) {
  const { children, variant = 'plain', size = 'md', className = '', ...rest } = props
  const cls = `lever${variant === 'lead' ? ' lever--lead' : ''}${size === 'xl' ? ' lever--xl' : ''} ${className}`
  const hits = { onPointerDown: strike, onKeyDown: strikeOnKey, onAnimationEnd: settle }
  if (rest.href !== undefined) {
    return (
      <a className={cls} {...hits} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...hits} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
