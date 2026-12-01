// 0.24.0: today's total across midnight, escaped git paths, the limit notice and the new texts.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { addToDay, dayTotal, limitAlerts, parseChanges, segments, unquotePath } from '../hooks/format.ts'
import { LANGS } from '../hooks/lang.ts'
import { EXPLAIN_LANGS, explainText } from '../hooks/explain.ts'

const now = Date.parse('2026-11-26T12:00:00Z')
const BS = String.fromCharCode(92)
const near = (a: number | undefined, b: number) => assert.ok(a !== undefined && Math.abs(a - b) < 1e-9, `${a} is not ${b}`)

test('a session that runs past midnight only adds what comes after', () => {
  let log = addToDay(null, '2026-11-26', 'a', 40)
  log = addToDay(log, '2026-11-26', 'b', 5)
  log = addToDay(log, '2026-11-27', 'a', 43) // first turn after midnight
  near(dayTotal(log, '2026-11-27'), 3)
  log = addToDay(log, '2026-11-27', 'a', 50)
  near(dayTotal(log, '2026-11-27'), 10)
  assert.equal(dayTotal(log, '2026-11-26'), undefined)
})

test('a session from an earlier day that was never seen adds nothing at first', () => {
  let log = addToDay(null, '2026-11-27', 'old', 80, false)
  near(dayTotal(log, '2026-11-27'), 0)
  log = addToDay(log, '2026-11-27', 'old', 82, false)
  near(dayTotal(log, '2026-11-27'), 2)
  // Two days without a turn: yesterday's log no longer knows it either.
  log = addToDay(log, '2026-11-28', 'other', 1)
  log = addToDay(log, '2026-11-29', 'old', 90, false)
  near(dayTotal(log, '2026-11-29'), 0)
})

test('lost writes, restarted counters and data stored before 0.24.0', () => {
  // Another session overwrote the entry: the next turn adds what was missed.
  const first = addToDay(null, '2026-11-26', 'a', 2)
  const lost = addToDay(first, '2026-11-26', 'a', 9)
  near(dayTotal(lost, '2026-11-26'), 9)
  // The session's cost starts again from zero: count it as new spending.
  near(dayTotal(addToDay(lost, '2026-11-26', 'a', 1), '2026-11-26'), 10)
  // Before 0.24.0 only the totals were stored.
  const old = { day: '2026-11-26', sessions: { a: 4, b: 2 } }
  near(dayTotal(addToDay(old, '2026-11-26', 'a', 5), '2026-11-26'), 7)
  // Nothing usable: no entry, no crash, and the input is not changed.
  assert.deepEqual(addToDay(first, '2026-11-26', 'x', NaN).sessions, { a: 2 })
  assert.deepEqual(first.sessions, { a: 2 })
  assert.equal(dayTotal({ day: '2026-11-26', sessions: { a: 1, b: 'junk' as unknown as number } }, '2026-11-26'), 1)
})

test("today's total shows whenever it differs from this session", () => {
  const has = (cost: number, today: number) => segments({ now, detail: 'full', costUsd: cost, todayUsd: today, rateLimits: [] }).some(s => s.key === 'today')
  assert.ok(has(4, 6), 'other sessions today')
  assert.ok(has(50, 10), 'most of this session was yesterday')
  assert.ok(!has(4, 4), 'only this session')
  assert.ok(!has(50, 0), 'nothing added today')
})

test('file names that git escapes', () => {
  assert.equal(unquotePath(`"${BS}303${BS}274ber.md"`), 'über.md')
  assert.equal(unquotePath(`"docs/${BS}346${BS}226${BS}260.ts"`), 'docs/新.ts')
  assert.equal(unquotePath('"neu ordner/über datei.md"'), 'neu ordner/über datei.md')
  assert.equal(unquotePath(`"a${BS}"b${BS}${BS}c${BS}td"`), `a"b${BS}c\td`)
  assert.equal(unquotePath('plain/file.ts'), 'plain/file.ts')
  assert.equal(unquotePath('"'), '"')
  assert.equal(unquotePath(`"${BS}377${BS}376"`), `${BS}377${BS}376`, 'not valid UTF-8: left as it is')
  const files = parseChanges(`3\t1\t"${BS}303${BS}274ber.md"\n`, `?? "neu ordner/datei.md"\n?? "${BS}303${BS}274ber.md"\n`)
  assert.deepEqual(files.map(f => f.path), ['über.md', 'neu ordner/datei.md'])
})

test('limit notice does not repeat when the reset time moves a little', () => {
  const l = { kind: 'five_hour', percentUsed: 80, resetsAt: '2026-11-26T13:20:00Z' }
  const seen = limitAlerts([l], {}).seen
  assert.equal(limitAlerts([{ ...l, resetsAt: '2026-11-26T13:20:07Z' }], seen).alerts.length, 0)
  assert.equal(limitAlerts([{ ...l, resetsAt: '2026-11-26T18:20:00Z' }], seen).alerts.length, 1)
  assert.equal(limitAlerts([{ ...l, resetsAt: 'garbage' }], seen).alerts.length, 1)
  const noTime = { kind: 'seven_day', percentUsed: 90 }
  assert.equal(limitAlerts([noTime], limitAlerts([noTime], {}).seen).alerts.length, 0)
})

test('new texts in every language', () => {
  for (const l of LANGS) {
    assert.ok(l.t.rate && l.t.s4skip, l.code)
    assert.ok(l.t.noRate('ARS').includes('ARS'), l.code)
  }
  for (const code of EXPLAIN_LANGS) {
    const text = explainText(code)
    for (const part of ['today', '$ / line', '75 %']) assert.ok(text.includes(part), `${code}: ${part}`)
  }
})
