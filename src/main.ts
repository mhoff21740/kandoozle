import './style.css'
import { renderApp } from './app'
import { jobs } from './jobs'
import { themeButton } from './theme'
import { element } from './ui/dom'

const root = document.querySelector<HTMLDivElement>('#app')
if (root) {
  const header = element('header') // outside #app, so changing screens never redraws it
  const name = element('a', 'Kandoozle', 'app-name')
  name.href = '#/'
  header.append(name, themeButton())
  root.before(header)
  const draw = () => renderApp(root, window.location.hash, jobs)
  window.addEventListener('hashchange', () => {
    window.scrollTo(0, 0) // a link near the bottom of a long guide must open the next screen at its top
    draw() // after the scroll, so a returning reader can be taken to their place
  })
  draw()
}
