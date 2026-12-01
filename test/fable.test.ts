// 0.25.0: the Fable weekly limit behind the model name.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { currentFableWeek, FABLE_KIND, isFable, limitAlerts, limitNotice, onSubscription, parseFableUsage, segments } from '../hooks/format.ts'
import { LANGS } from '../hooks/lang.ts'
import { EXPLAIN_LANGS, explainText } from '../hooks/explain.ts'

const now = Date.parse('2026-12-01T12:00:00Z')
const week = { percentUsed: 42, resetsAt: '2026-12-04T23:00:00Z' }
const sub = [{ kind: 'five_hour', percentUsed: 10 }]
const model = (id: string, extra: object = {}) =>
  segments({ now, detail: 'full', rateLimits: sub, model: id, fableWeek: week, ...extra }).find(s => s.key === 'model')

test('Fable shows its weekly limit behind the model name', () => {
  const s = model('claude-fable-5-2')
  assert.equal(s?.text, 'Fable 5.2 · 7d limit 42% · resets in 3d11h')
  assert.equal(s?.level, 'good')
  assert.equal(model('claude-fable-5-2[1m]')?.text.startsWith('Fable 5.2 · 7d limit 42%'), true)
})

test('other models show only their name', () => {
  for (const id of ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5', 'my-fabled-model']) {
    const s = model(id)
    assert.ok(s && !s.text.includes('limit'), id)
    assert.equal(s?.level, 'ok', id)
  }
})

test('traffic light, symbols and switches', () => {
  assert.equal(model('claude-fable-5-2', { fableWeek: { percentUsed: 60 } })?.text, 'Fable 5.2 · △ 7d limit 60%')
  const red = model('claude-fable-5-2', { fableWeek: { percentUsed: 80, resetsAt: week.resetsAt } })
  assert.equal(red?.level, 'alert')
  assert.match(red?.text ?? '', /▲ 7d limit 80%/)
  assert.equal(model('claude-fable-5-2', { resets: false })?.text, 'Fable 5.2 · 7d limit 42%')
  assert.equal(model('claude-fable-5-2', { limits: false })?.text, 'Fable 5.2', 'limits hidden')
  assert.equal(model('claude-fable-5-2', { fableWeek: null })?.text, 'Fable 5.2', 'no reading yet')
  assert.equal(model('claude-fable-5-2', { rateLimits: [] })?.text, 'Fable 5.2', 'API key or other provider: no subscription, no Fable weekly limit')
  assert.ok(onSubscription([{ kind: 'seven_day', percentUsed: 1 }]))
  assert.ok(!onSubscription([{ kind: 'spend_limit', percentUsed: 1 }]))
  const compact = segments({ now, detail: 'compact', rateLimits: [], model: 'claude-fable-5-2', fableWeek: week })
  assert.ok(!compact.some(s => s.key === 'model'), 'compact shows no model')
})

test('a reading from a week that has reset is not shown', () => {
  assert.equal(currentFableWeek({ percentUsed: 90, resetsAt: '2026-12-01T11:59:00Z' }, now), null)
  assert.deepEqual(currentFableWeek(week, now), week)
  assert.deepEqual(currentFableWeek({ percentUsed: 5 }, now), { percentUsed: 5 })
  for (const bad of [null, 'x', {}, { percentUsed: -1 }, { percentUsed: NaN }, { percentUsed: '5' }]) {
    assert.equal(currentFableWeek(bad, now), null, JSON.stringify(bad))
  }
})

test("reading Anthropic's usage answer", () => {
  const row = (name: string, percent: unknown, resets: unknown = '2026-12-04T23:00:00Z', kind = 'weekly_scoped') =>
    ({ kind, group: 'weekly', percent, resets_at: resets, severity: 'normal', is_active: false, scope: { model: { display_name: name } } })
  const answer = (...limits: unknown[]) => JSON.stringify({ five_hour: { utilization: 12 }, limits })
  assert.deepEqual(parseFableUsage(answer(row('Opus', 10), row('Fable', 42.37))), { percentUsed: 42.4, resetsAt: '2026-12-04T23:00:00.000Z' })
  assert.deepEqual(parseFableUsage(answer(row('fable 5.2', 130, null))), { percentUsed: 100 })
  assert.deepEqual(parseFableUsage(answer(row('Fable', 0, 'soon'))), { percentUsed: 0 })
  // A readable answer without a Fable row: the account has no Fable weekly limit.
  assert.equal(parseFableUsage(answer(row('Fable', 50, null, 'session'))), 'none', 'not a weekly row')
  assert.equal(parseFableUsage(answer(row('Fabled', 50))), 'none')
  assert.equal(parseFableUsage(answer({ kind: 'weekly_scoped', percent: 5, scope: null })), 'none')
  assert.equal(parseFableUsage(answer()), 'none')
  assert.equal(parseFableUsage('{"limits":[null,1,"x"]}'), 'none')
  // Unreadable: keep the last reading.
  assert.equal(parseFableUsage(answer(row('Fable', '50'))), null)
  assert.equal(parseFableUsage(answer(row('Fable', -1))), null)
  for (const bad of [undefined, 3, '', 'not json', '{}', '{"limits":null}', 'null', '[]']) {
    assert.equal(parseFableUsage(bad), null, String(bad))
  }
})

test('setup and explain texts for the Fable weekly limit', () => {
  for (const l of LANGS) {
    assert.ok(l.t.s7.includes('5') && l.t.s7.includes('/usage'), l.code)
    assert.ok(l.t.fableLimit.length > 0 && l.t.fableLimit.length <= 12, `${l.code} header fits`)
  }
  for (const code of EXPLAIN_LANGS) assert.ok(explainText(code).includes('Fable'), code)
})

test('recognising Fable', () => {
  for (const id of ['claude-fable-5-2', 'claude-fable-5', 'Fable 5.2', 'claude-fable-5-2[1m]']) assert.ok(isFable(id), id)
  for (const id of ['claude-opus-5-5', 'fabled', 'unfable', '', undefined]) assert.ok(!isFable(id), String(id))
})

test('limit notice for the Fable weekly limit', () => {
  const l = { kind: FABLE_KIND, percentUsed: 78, resetsAt: '2026-12-01T14:00:00Z' }
  const first = limitAlerts([l], {})
  assert.equal(first.alerts.length, 1)
  assert.equal(limitAlerts([l], first.seen).alerts.length, 0)
  assert.equal(limitNotice(l, now), '▲ Fable 7d limit 78% · resets in 2h00m')
})
