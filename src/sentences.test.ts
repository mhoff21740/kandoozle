import { expect, test } from 'vitest'
import { splitSentences } from './sentences'

test('splits after a full stop, question or exclamation mark, but never inside a number', () => {
  expect(splitSentences('Cut 1.5 inches. Then stop! Is it "dry."  Yes?')).toEqual(['Cut 1.5 inches.', 'Then stop!', 'Is it "dry."', 'Yes?'])
})
