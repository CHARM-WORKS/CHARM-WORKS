// A small, offline reconstruction of one log discrepancy. Run with node --test cross-chat.test.mjs
// All numbers are input tokens. A and B label two requests in the same turn.
import assert from 'node:assert/strict'
import test from 'node:test'

const first = { request: 'A', input: 3962, cached: 3840, includesCached: true }
const next = { request: 'B', input: 6105, cached: 3968, includesCached: true }
const log = { request: 'B', total: 10073 }

function compare(usage, entry) {
  const { request, input, cached, includesCached } = usage
  assert.equal(request, entry.request, 'Different requests')
  assert.equal(typeof includesCached, 'boolean', 'Check the input definition first')
  const total = includesCached ? input : input + cached
  assert.ok(cached <= total, 'Cached tokens cannot exceed total input')
  return { total, uncached: total - cached, difference: entry.total - total }
}

test('A is the first request. It cannot explain a log entry for B', () => {
  assert.throws(() => compare(first, log), /Different requests/)
  assert.equal(first.input - first.cached, 122)
})

test('B has 2,137 uncached tokens. The excess in the log matches the cached portion', () => {
  const result = compare(next, log)
  assert.deepEqual(result, { total: 6105, uncached: 2137, difference: 3968 })
  assert.equal(result.difference, next.cached)
})

test('A corrected log reports 6,105 for B', () => {
  assert.equal(compare(next, { request: 'B', total: 6105 }).difference, 0)
})

// Counterexamples below are hypothetical, so the exercise can rule out false positives.
test('The same numbers balance if input and cached are separate counts', () => {
  const separate = { ...next, includesCached: false }
  assert.deepEqual(compare(separate, log), { total: 10073, uncached: 6105, difference: 0 })
})

test('Without a cache hit, both counting rules would give the same answer', () => {
  const cold = { request: 'C', input: 500, cached: 0 }
  const entry = { request: 'C', total: 500 }
  assert.deepEqual(compare({ ...cold, includesCached: true }, entry),
                   compare({ ...cold, includesCached: false }, entry))
})

test('A missing definition or impossible subtotal should stop the comparison', () => {
  assert.throws(() => compare({ ...next, includesCached: undefined }, log), /definition/)
  assert.throws(() => compare({ ...next, cached: 6106 }, log), /exceed/)
})
