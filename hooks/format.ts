// Pure formatting helpers: no engine access, easy to test.

export type Level = 'ok' | 'good' | 'warn' | 'alert'

export type Limit = { kind: string; percentUsed: number; resetsAt?: string }

export type Segment = {
  key: string
  text: string
  level: Level
  hint?: string
}

export type Input = {
  now: number
  startedAt?: number
  costUsd?: number
  hasUnknownPrice?: boolean
  rateLimits: readonly Limit[]
  contextPercent?: number
  model?: string
  project?: string
  branch?: string | null
  dirty?: boolean
  added?: number
  removed?: number
  detail: 'compact' | 'full'
  currency?: string
  rate?: number
  /** Shown instead of "@ rate" in full mode, e.g. "ECB 2026-11-26". */
  rateSource?: string
  /** false hides "resets in …" behind the limits (default: shown unless compact). */
  resets?: boolean
  /** Session cost in USD at which the cost turns yellow △ / red ▲. */
  costWarn?: number | null
  costAlert?: number | null
  /** What all sessions on this computer added today, in USD. Shown when it differs from this session's cost. */
  todayUsd?: number
  /** The Fable weekly limit (opt-in), shown behind the model name while the model is Fable. */
  fableWeek?: FableWeek | null
  /** false hides every limit, the Fable weekly limit included (default: shown). */
  limits?: boolean
}

/** The Fable weekly window, as Anthropic's usage answer reports it. */
export type FableWeek = { percentUsed: number; resetsAt?: string }

/** "1h59m", "3d11h", "42m", "<1m". */
export function duration(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) return ''
  const min = Math.floor(ms / 60000)
  if (min < 1) return '<1m'
  const d = Math.floor(min / 1440)
  const h = Math.floor((min % 1440) / 60)
  const m = min % 60
  if (d > 0) return `${d}d${h}h`
  if (h > 0) return `${h}h${String(m).padStart(2, '0')}m`
  return `${m}m`
}

export function money(usd: number): string {
  return `$${usd.toFixed(2)}`
}

/** Traffic light for anything that can run out: up to 50 % green, up to 75 % yellow, above red. */
export function trafficLight(p: number): Level {
  return p > 75 ? 'alert' : p > 50 ? 'warn' : 'good'
}

export const limitLevel = trafficLight
export const contextLevel = trafficLight

/** Symbol added to the text so a warning never relies on colour alone. */
export function mark(level: Level): string {
  return level === 'alert' ? '▲ ' : level === 'warn' ? '△ ' : ''
}

/** Basename of a path, Windows or POSIX. */
export function baseName(path: string): string {
  const parts = path.split(/[\\/]+/).filter(Boolean)
  return parts[parts.length - 1] ?? path
}

/** "claude-opus-5-5" -> "Opus 5.5"; anything else passes through. */
export function modelName(id: string): string {
  const m = /claude-(opus|sonnet|haiku|fable)-(\d+)(?:-(\d+))?/i.exec(id)
  if (!m) return id
  const fam = m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase()
  return m[3] ? `${fam} ${m[2]}.${m[3]}` : `${fam} ${m[2]}`
}

const LIMIT_LABEL: Record<string, string> = { five_hour: '5h', seven_day: '7d' }
/** Limits the notice knows; the Fable weekly window is not in rateLimits, it comes from the opt-in usage request. */
export const FABLE_KIND = 'fable_week'
const NOTICE_LABEL: Record<string, string> = { ...LIMIT_LABEL, [FABLE_KIND]: 'Fable 7d' }

export function segments(i: Input): Segment[] {
  const out: Segment[] = []
  const subscription = onSubscription(i.rateLimits)
  const full = i.detail === 'full'
  const compact = i.detail === 'compact'

  if (typeof i.costUsd === 'number' && Number.isFinite(i.costUsd) && i.costUsd >= 0) {
    let value = money(i.costUsd)
    if (i.currency && i.rate && i.rate > 0) {
      const rateNote = i.rateSource ? ` · ${i.rateSource}` : ` @ ${i.rate}`
      value += ` (≈ ${(i.costUsd * i.rate).toFixed(2)} ${i.currency}${full ? rateNote : ''})`
    }
    if (i.hasUnknownPrice) value += '*'
    const label = subscription
      ? compact ? 'API value' : 'API value this session'
      : compact ? 'API cost' : 'API cost this session'
    const note = subscription && !compact ? ' · covered by subscription' : ''
    const hint = subscription
      ? 'Estimate at API list prices for this session only. On a subscription this is not billed: your plan price is not subtracted, so it is not a "saving".'
      : 'Client-side estimate at API list prices for this session. Your invoice is the final authority.'
    const level = costLevel(i.costUsd, i.costWarn, i.costAlert)
    out.push({ key: 'cost', text: `${mark(level)}${label}: ${value}${note}`, level, hint })
  }

  for (const l of i.rateLimits) {
    const label = LIMIT_LABEL[l.kind]
    if (!label || !Number.isFinite(l.percentUsed) || l.percentUsed < 0) continue
    const level = limitLevel(l.percentUsed)
    let text = `${mark(level)}${label} limit ${Math.round(l.percentUsed)}%`
    if (l.resetsAt && !compact && i.resets !== false) {
      const left = Date.parse(l.resetsAt) - i.now
      const d = duration(left)
      if (d) text += ` · resets in ${d}`
    }
    out.push({ key: `limit-${l.kind}`, text, level })
  }

  if (typeof i.contextPercent === 'number' && Number.isFinite(i.contextPercent) && i.contextPercent >= 0) {
    const level = contextLevel(i.contextPercent)
    out.push({ key: 'context', text: `${mark(level)}context ${Math.round(i.contextPercent)}%`, level })
  }

  if (compact) return out

  if (i.model) {
    // "Fable 5.2 · 7d limit 42%": only while Fable is the model, on a subscription, with a current reading.
    const week = isFable(i.model) && subscription && i.limits !== false ? currentFableWeek(i.fableWeek, i.now) : null
    if (week) {
      const level = limitLevel(week.percentUsed)
      let text = `${modelName(i.model)} · ${mark(level)}7d limit ${Math.round(week.percentUsed)}%`
      if (week.resetsAt && i.resets !== false) {
        const d = duration(Date.parse(week.resetsAt) - i.now)
        if (d) text += ` · resets in ${d}`
      }
      out.push({ key: 'model', text, level, hint: 'Fable weekly limit, as /usage shows it' })
    } else {
      out.push({ key: 'model', text: modelName(i.model), level: 'ok' })
    }
  }

  if (i.project) {
    let text = i.project
    if (i.branch) text += ` · ${i.branch}`
    if (i.dirty) text += ' ✗'
    out.push({ key: 'repo', text, level: 'ok', hint: i.dirty ? 'Uncommitted changes' : undefined })
  }

  if (typeof i.added === 'number' && typeof i.removed === 'number' && (i.added || i.removed)) {
    out.push({
      key: 'lines',
      text: `+${i.added} / −${i.removed} lines`,
      level: 'ok',
      hint: 'Uncommitted lines in the working copy (git diff against HEAD)',
    })
    const lines = i.added + i.removed
    if (typeof i.costUsd === 'number' && Number.isFinite(i.costUsd) && i.costUsd > 0 && lines > 0) {
      const per = i.costUsd / lines
      out.push({ key: 'perline', text: `$${per < 0.01 ? per.toFixed(4) : per.toFixed(2)} / line`, level: 'ok' })
    }
  }

  if (
    typeof i.todayUsd === 'number' && Number.isFinite(i.todayUsd) && i.todayUsd > 0.005 &&
    Math.abs(i.todayUsd - (typeof i.costUsd === 'number' && Number.isFinite(i.costUsd) ? i.costUsd : 0)) > 0.005
  ) {
    out.push({ key: 'today', text: `today ${money(i.todayUsd)}`, level: 'ok', hint: 'What all sessions on this computer added today' })
  }

  if (typeof i.startedAt === 'number') {
    const d = duration(i.now - i.startedAt)
    if (d) out.push({ key: 'duration', text: d, level: 'ok' })
  }

  return out
}

export function parseRate(s: unknown): number | undefined {
  if (typeof s !== 'string' || !s.trim()) return undefined
  const n = Number(s.trim().replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? n : undefined
}

/** Sums `git diff --numstat` output ("12<TAB>3<TAB>file"); binary files ("-") count as 0. */
export function parseNumstat(out: string): { added: number; removed: number } {
  let added = 0
  let removed = 0
  for (const line of out.split(/\r?\n/)) {
    const [a, r] = line.split('\t')
    if (a === undefined || r === undefined) continue
    added += Number(a) || 0
    removed += Number(r) || 0
  }
  return { added, removed }
}

export type ChangedFile = { path: string; added: number; removed: number; isNew: boolean; isBinary: boolean }

/**
 * Git wraps a path with unusual characters in quotes and writes them as escape codes.
 * This turns such a path back into plain text; any other path passes through.
 */
export function unquotePath(p: string): string {
  if (p.length < 2 || !p.startsWith('"') || !p.endsWith('"')) return p
  const bytes: number[] = []
  const body = p.slice(1, -1)
  const BS = String.fromCharCode(92)
  const simple: Record<string, number> = { n: 10, t: 9, r: 13, a: 7, b: 8, f: 12, v: 11, '"': 34 }
  for (let k = 0; k < body.length; k++) {
    const c = body[k]
    if (c !== BS) {
      for (const b of new TextEncoder().encode(c)) bytes.push(b)
      continue
    }
    const oct = /^[0-7]{3}/.exec(body.slice(k + 1))
    if (oct) {
      bytes.push(parseInt(oct[0], 8) & 255)
      k += 3
    } else if (body[k + 1] in simple) {
      bytes.push(simple[body[k + 1]])
      k += 1
    } else if (body[k + 1] === BS) {
      bytes.push(92)
      k += 1
    } else {
      bytes.push(92)
    }
  }
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(bytes))
  } catch {
    return body
  }
}

/**
 * Files changed since the last commit, from `git diff --numstat HEAD` (tracked files)
 * and `git status --porcelain` (new, untracked files: lines "?? path").
 */
export function parseChanges(numstat: string, status: string): ChangedFile[] {
  const files: ChangedFile[] = []
  for (const line of numstat.split(/\r?\n/)) {
    const [a, r, ...rest] = line.split('\t')
    const path = unquotePath(rest.join('\t'))
    if (a === undefined || r === undefined || !path) continue
    const isBinary = a === '-' && r === '-'
    files.push({ path, added: Number(a) || 0, removed: Number(r) || 0, isNew: false, isBinary })
  }
  for (const line of status.split(/\r?\n/)) {
    if (!line.startsWith('?? ')) continue
    const path = unquotePath(line.slice(3))
    if (path && !files.some(f => f.path === path)) files.push({ path, added: 0, removed: 0, isNew: true, isBinary: false })
  }
  return files.sort((x, y) => y.added + y.removed - (x.added + x.removed) || x.path.localeCompare(y.path))
}

/**
 * Reads the European Central Bank's daily reference rates (eurofxref-daily.xml, euro based)
 * and returns how much 1 USD is in `currency`, with the ECB's date. Null when missing.
 */
export function parseEcbRate(xml: string, currency: string): { rate: number; date: string } | null {
  const date = /time=['"](\d{4}-\d{2}-\d{2})['"]/.exec(xml)?.[1]
  const rateOf = (cur: string): number | null => {
    if (cur === 'EUR') return 1
    const m = new RegExp(`currency=['"]${cur}['"][\\s]+rate=['"]([0-9.]+)['"]`).exec(xml)
    const n = m ? Number(m[1]) : NaN
    return Number.isFinite(n) && n > 0 ? n : null
  }
  const usd = rateOf('USD')
  const target = /^[A-Z]{3}$/.test(currency) ? rateOf(currency) : null
  if (!date || !usd || !target) return null
  return { rate: Math.round((target / usd) * 10000) / 10000, date }
}

/** Cost warning: yellow at `warn`, red at `alert` (both USD, optional). */
export function costLevel(cost: number, warn?: number | null, alert?: number | null): Level {
  if (alert && cost >= alert) return 'alert'
  if (warn && cost >= warn) return 'warn'
  return 'ok'
}

/** "10/25", "10 25", "$5 - $20", "8" -> thresholds; null if unusable. One number = yellow only. */
export function parseThresholds(s: unknown): { warn: number; alert: number | null } | null {
  if (typeof s !== 'string') return null
  const nums = (s.replace(/,/g, '.').match(/\d+(?:\.\d+)?/g) ?? []).map(Number).filter(n => Number.isFinite(n) && n > 0)
  if (nums.length === 0 || nums.length > 2) return null
  if (nums.length === 1) return { warn: nums[0], alert: null }
  const [a, b] = nums
  return a < b ? { warn: a, alert: b } : null
}

/**
 * Today's total. `sessions` holds what each session added today, `last` the session's
 * total cost when it was last seen, so that only the growth since then is added.
 */
export type DayLog = { day: string; sessions: Record<string, number>; last?: Record<string, number> }

/** Local calendar day, "2026-11-26". */
export function localDay(ms: number): string {
  const d = new Date(ms)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function amounts(o: unknown): Record<string, number> {
  const out: Record<string, number> = {}
  if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) if (typeof v === 'number' && Number.isFinite(v) && v >= 0) out[k] = v
  }
  return out
}

/**
 * Adds what a session cost since it was last seen to the day. `cost` is the session's total
 * so far. A new day starts empty but remembers yesterday's sessions, so one that runs past
 * midnight only adds what comes after. A session from an earlier day that was never seen
 * (`startedToday` false) adds nothing the first time. Bad stored data is dropped.
 */
export function addToDay(raw: unknown, day: string, session: string, cost: number, startedToday = true): DayLog {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<DayLog>
  const before = amounts(r.sessions)
  const beforeLast = amounts(r.last)
  const sessions = r.day === day ? before : {}
  const last: Record<string, number> = {}
  // Entries stored before 0.24.0 have no `last`; there the stored number was the total.
  for (const k of Object.keys(before)) last[k] = beforeLast[k] ?? before[k]
  if (Number.isFinite(cost) && cost >= 0) {
    const known = last[session]
    const base = known === undefined ? (startedToday ? 0 : cost) : cost >= known ? known : 0
    sessions[session] = (sessions[session] ?? 0) + (cost - base)
    last[session] = cost
  }
  return { day, sessions, last }
}

export function dayTotal(log: DayLog | null, day: string): number | undefined {
  if (!log || log.day !== day) return undefined
  return Object.values(amounts(log.sessions)).reduce((a, b) => a + b, 0)
}

/** On a Claude subscription Claude Code reports the 5-hour and 7-day limits; on API billing none. */
export function onSubscription(limits: readonly Limit[]): boolean {
  return limits.some(l => l.kind === 'five_hour' || l.kind === 'seven_day')
}

/** A Fable model id, e.g. "claude-fable-5-2" or "claude-fable-5-2[1m]". */
export function isFable(model: string | undefined): boolean {
  return typeof model === 'string' && /(^|[^a-z])fable([^a-z]|$)/i.test(model)
}

/**
 * The Fable weekly window from Anthropic's usage answer (what /usage shows): the row of
 * `limits` with kind "weekly_scoped" whose model is Fable. Percent 0 to 100, reset time
 * ISO 8601. 'none' when the answer is readable but has no such row (the account has no Fable
 * weekly limit); null when it cannot be read, so the last reading stays.
 */
export function parseFableUsage(text: unknown): FableWeek | 'none' | null {
  if (typeof text !== 'string' || !text.trim()) return null
  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    return null
  }
  const limits = body && typeof body === 'object' ? (body as { limits?: unknown }).limits : undefined
  if (!Array.isArray(limits)) return null
  for (const row of limits) {
    if (!row || typeof row !== 'object') continue
    const r = row as { kind?: unknown; percent?: unknown; resets_at?: unknown; scope?: { model?: { display_name?: unknown } } }
    const name = r.scope && typeof r.scope === 'object' ? r.scope.model?.display_name : undefined
    if (r.kind !== 'weekly_scoped' || typeof name !== 'string' || !/^fable\b/i.test(name.trim())) continue
    if (typeof r.percent !== 'number' || !Number.isFinite(r.percent) || r.percent < 0) return null
    const week: FableWeek = { percentUsed: Math.min(Math.round(r.percent * 10) / 10, 100) }
    if (typeof r.resets_at === 'string' && Number.isFinite(Date.parse(r.resets_at))) week.resetsAt = new Date(Date.parse(r.resets_at)).toISOString()
    return week
  }
  return 'none'
}

/** A stored reading, or null when it is unusable or its week has already reset. */
export function currentFableWeek(raw: unknown, now: number): FableWeek | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Partial<FableWeek>
  if (typeof r.percentUsed !== 'number' || !Number.isFinite(r.percentUsed) || r.percentUsed < 0) return null
  const week: FableWeek = { percentUsed: r.percentUsed }
  if (typeof r.resetsAt === 'string') {
    const at = Date.parse(r.resetsAt)
    if (Number.isFinite(at)) {
      if (at <= now) return null // the week is over: wait for the next reading
      week.resetsAt = r.resetsAt
    }
  }
  return week
}

/** The same reset time, allowing for a reported time that moves by a few minutes. */
function samePeriod(a: string | undefined, b: string): boolean {
  if (a === undefined) return false
  if (a === b) return true
  const d = Math.abs(Date.parse(a) - Date.parse(b))
  return Number.isFinite(d) && d < 30 * 60000
}

/**
 * Limits that just went above `threshold` and were not announced yet in this reset period.
 * `seen` maps limit kind -> the reset time already announced.
 */
export function limitAlerts(limits: readonly Limit[], seen: Record<string, string>, threshold = 75): { alerts: Limit[]; seen: Record<string, string> } {
  const next = { ...seen }
  const alerts: Limit[] = []
  for (const l of limits) {
    if (!NOTICE_LABEL[l.kind] || !Number.isFinite(l.percentUsed) || l.percentUsed <= threshold) continue
    const period = l.resetsAt ?? 'unknown'
    if (samePeriod(next[l.kind], period)) continue
    next[l.kind] = period
    alerts.push(l)
  }
  return { alerts, seen: next }
}

/** "▲ 5h limit 78% · resets in 1h20m" for the notice. */
export function limitNotice(l: Limit, now: number): string {
  let text = `▲ ${NOTICE_LABEL[l.kind] ?? l.kind} limit ${Math.round(l.percentUsed)}%`
  const d = l.resetsAt ? duration(Date.parse(l.resetsAt) - now) : ''
  if (d) text += ` · resets in ${d}`
  return text
}
