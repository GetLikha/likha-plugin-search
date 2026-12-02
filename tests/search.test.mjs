import test from 'node:test'
import assert from 'node:assert/strict'
import { parseHashtags, querySearchIndex } from '../src/index.mjs'

test('parseHashtags extracts valid tags and ignores CSS hex colors', () => {
  assert.deepEqual(parseHashtags('Try #espresso and #cold-brew in #ce1126 and #fff'), ['espresso', 'cold-brew'])
})

test('querySearchIndex ranks exact #hashtag matches first', () => {
  const index = {
    version: 1,
    tags: ['coffee', 'tea'],
    documents: [
      { id: '1', kind: 'product', title: 'Iced Latte', url: 'index.html#product-latte', excerpt: 'Smooth espresso', tags: ['coffee'] },
      { id: '2', kind: 'product', title: 'Matcha Latte', url: 'index.html#product-matcha', excerpt: 'Ceremonial tea', tags: ['tea'] },
    ],
  }
  const hits = querySearchIndex(index, '#coffee latte')
  assert.equal(hits.length, 1)
  assert.equal(hits[0].document.id, '1')
})
