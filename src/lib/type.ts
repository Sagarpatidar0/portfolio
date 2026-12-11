/** Breaks a title into at most `max` poster lines, keeping "and" with the word after it. */
export function posterLines(title: string, max = 3): string[] {
  const words = title.split(' ')
  const lines: string[] = []
  for (let i = 0; i < words.length; i++) {
    const w = words[i]
    if (/^(and|of|for|to)$/i.test(w) && i < words.length - 1) {
      lines.push(`${w} ${words[i + 1]}`)
      i++
    } else {
      lines.push(w)
    }
  }
  while (lines.length > max) {
    let best = 0
    let bestLen = Infinity
    for (let i = 0; i < lines.length - 1; i++) {
      const len = lines[i].length + lines[i + 1].length
      if (len < bestLen) {
        bestLen = len
        best = i
      }
    }
    lines.splice(best, 2, `${lines[best]} ${lines[best + 1]}`)
  }
  return lines
}

/** Width axis for a poster line: short words set wide, long words set condensed. */
export function stretchFor(text: string): string {
  const n = text.length
  if (n <= 3) return '150%'
  if (n <= 5) return '128%'
  if (n <= 8) return '100%'
  if (n <= 11) return '76%'
  return '56%'
}

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
