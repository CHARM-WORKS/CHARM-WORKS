// Offline reconstruction from eight fictional items and five recorded file digests.
// Reads only the example next to this test. No Valo installation or model needed.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const sample = readFileSync(new URL('packing.txt', import.meta.url), 'utf8')
const items = sample.replace(/\r?\n$/, '').split(/\r?\n/)
const caseA = [1, 3, 5, 6]
const caseB = [2, 4, 7, 8]
const correct = [caseA, caseB]
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const bytes = (lines, end = '\r\n') => Buffer.from(lines.join(end) + end, 'utf8')
const numbered = plan => plan.flat().sort((a, b) => a - b)
const text = ([a, b]) => [
  'Case A-01', ...a.map(n => items[n - 1]),
  'Case B-02', ...b.map(n => items[n - 1]),
]
const misplaced = plan => plan.flatMap((group, i) =>
  group.filter(n => !items[n - 1].endsWith(i === 0 ? ' — A-01' : ' — B-02')))

test('the eight items reproduce the 165-byte Windows input', () => {
  assert.equal(items.length, 8)
  assert.equal(items[2], items[5])
  const source = bytes(items)
  assert.equal(source.length, 165)
  assert.equal(digest(source), '0275c482dfdf302fea228059534f7b94a6144a5833407372b9cb66fb89d67f20')
})

test('using line 3 twice hides the omission of line 6 even from a byte comparison', () => {
  const repeated = [[1, 3, 5, 3], caseB]
  assert.deepEqual(bytes(text(repeated)), bytes(text(correct)))
  assert.deepEqual(numbered(repeated), [1, 2, 3, 3, 4, 5, 7, 8])
  assert.deepEqual(numbered(correct), [1, 2, 3, 4, 5, 6, 7, 8])
})

test('every line can appear once and still be under the wrong heading', () => {
  const swapped = [[1, 3, 5, 2], [6, 4, 7, 8]]
  const reversed = [caseB, caseA]
  for (const plan of [swapped, reversed]) assert.deepEqual(numbered(plan), numbered(correct))
  assert.deepEqual(misplaced(correct), [])
  assert.deepEqual(misplaced(swapped), [2, 6])
  assert.equal(misplaced(reversed).length, 8)
  assert.equal(digest(bytes(text(swapped))), '0dd33e4c00eb467cca6d783f53eb5a764a9f3749acd35233aa548cec5e9928ae')
  assert.equal(digest(bytes(text(reversed))), 'fbd0060e0a4592d1c6febe12ebc74c91554bdfec309784ebd2bb15ef564f6cb0')
})

test('the same ten displayed lines reproduce both observed output files', () => {
  const windows = bytes(text(correct))
  const unix = bytes(text(correct), '\n')
  assert.equal(windows.length, 187)
  assert.equal(unix.length, 177)
  assert.equal(digest(windows), '169de23a8e106e266fc6b5240075e531eb8f736c3aaae20f39d08c57dc33b5c3')
  assert.equal(digest(unix), 'cb2cfb7702129c2e94575b44a7aa43fd474e232a5a08f199a839e8048ffd1faa')
  assert.equal(windows.toString().replaceAll('\r\n', '\n'), unix.toString())
})
