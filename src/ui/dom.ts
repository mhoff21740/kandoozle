// A fraction with its whole number and unit, such as 1-1/4 inch. Split over two lines, it could be misread as 1/4 inch.
const MEASURE = /((?:\d+-)?\d+\/\d+(?:[ -]inch(?:es)?)?)/

// Makes a page element, optionally with plain text inside it.
// Using text nodes (not innerHTML) means job text can never be treated as page code.
export function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text?: string,
  className?: string,
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag)
  // Splitting on a captured group puts the measurements at the odd positions.
  text?.split(MEASURE).forEach((piece, i) => {
    if (i % 2 === 0) return el.append(piece)
    const measure = document.createElement('span')
    measure.className = 'measure'
    measure.textContent = piece
    el.append(measure)
  })
  if (className) el.className = className
  return el
}

// A lazy-loaded picture from public/. BASE_URL because the live site sits in a subfolder.
export function picture(path: string, alt: string, className?: string): HTMLImageElement {
  const image = element('img', undefined, className)
  image.src = import.meta.env.BASE_URL + path
  image.alt = alt
  image.width = 1200
  image.height = 900
  image.setAttribute('loading', 'lazy')
  return image
}

export function backToJobs(): HTMLAnchorElement {
  const link = element('a', 'Back to jobs', 'back')
  link.href = '#/'
  return link
}
