import test from 'node:test'
import assert from 'node:assert/strict'
import { changeAddress, labelLine } from './checkout.mjs'

test('changing the address clears the date and leaves the original order intact', () => {
  const order = Object.freeze({ address: 'North Pier', deliveryDate: 'Friday', items: 2 })
  assert.deepEqual(changeAddress(order, 'South Pier'),
    { address: 'South Pier', deliveryDate: null, items: 2 })
  assert.equal(order.deliveryDate, 'Friday')
})

test('a second move also clears a newly selected date', () => {
  const moved = changeAddress({ address: 'East Pier', deliveryDate: null }, 'West Pier')
  moved.deliveryDate = 'Tuesday'
  assert.equal(changeAddress(moved, 'East Pier').deliveryDate, null)
})

test('a label fits on one line with different line endings', () => {
  for (const end of ['\n', '\r', '\r\n']) {
    assert.equal(labelLine([' Garden Pier ', '', ' Gate 3 '].join(end)), 'Garden Pier, Gate 3')
  }
})

test('a one-line label retains punctuation and non-English text', () => {
  assert.equal(labelLine('Île du Port · שער 2'), 'Île du Port · שער 2')
})
