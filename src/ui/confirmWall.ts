import type { Question } from '../types'
import { element } from './dom'

// Replaces questions the reader already passed in the guide before with one screen about today.
export function renderConfirmWall(
  root: HTMLElement,
  questions: Question[],
  checked: string,
  onAnswer: (noneTrue: boolean) => void,
): void {
  const list = element('ul')
  for (const question of questions) list.append(element('li', question.text))
  const buttons = element('div', undefined, 'choices')
  // Both look the same, so skipping isn't the highlighted choice.
  for (const [label, noneTrue] of [['No, none of these', true], ['Yes, not sure, or a different wall', false]] as const) {
    const button = element('button', label, 'choice')
    button.type = 'button'
    button.addEventListener('click', () => {
      onAnswer(noneTrue)
      root.ownerDocument.documentElement.scrollTop = 0 // the address doesn't change, so scroll by hand
    })
    buttons.append(button)
  }
  const back = element('a', 'Back to jobs', 'back')
  back.href = '#/'
  root.replaceChildren(element('h1', 'Same wall? Is any of this true today?'), element('p', checked, 'why'), list, buttons, back)
}
