import { createClient, SupabaseClient } from '@supabase/supabase-js'
import { Member, Objective, KeyResult, WeeklyAction, Habit, HabitLog } from './types'

// --- Supabase client (null if env vars missing → localStorage mode) ---
let supabase: SupabaseClient | null = null
const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
if (url && key && url !== 'your-supabase-url') {
  supabase = createClient(url, key)
}

function isLocal() { return !supabase }

// ---------- localStorage helpers ----------
function lsGet<T>(k: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try { return JSON.parse(localStorage.getItem('gd_' + k) || 'null') ?? fallback }
  catch { return fallback }
}
function lsSet(k: string, v: unknown) {
  if (typeof window !== 'undefined') localStorage.setItem('gd_' + k, JSON.stringify(v))
}
function uuid() { return crypto.randomUUID() }

// ---------- Members ----------
export async function getMembers(): Promise<Member[]> {
  if (!isLocal()) {
    const { data } = await supabase!.from('members').select('*').order('name')
    return data || []
  }
  return lsGet<Member[]>('members', [])
}

export async function upsertMember(m: Omit<Member, 'id'> & { id?: string }): Promise<Member> {
  const member = { ...m, id: m.id || uuid() }
  if (!isLocal()) {
    const { data } = await supabase!.from('members').upsert(member).select().single()
    return data!
  }
  const all = await getMembers()
  const idx = all.findIndex(x => x.id === member.id)
  if (idx >= 0) all[idx] = member as Member; else all.push(member as Member)
  lsSet('members', all)
  return member as Member
}

// ---------- Objectives ----------
export async function getObjectives(memberId?: string, quarter?: string): Promise<Objective[]> {
  if (!isLocal()) {
    let q = supabase!.from('objectives').select('*, key_results(*)').order('sort_order')
    if (memberId) q = q.eq('member_id', memberId)
    if (quarter) q = q.eq('quarter', quarter)
    const { data } = await q
    return data || []
  }
  let all = lsGet<Objective[]>('objectives', [])
  const krs = lsGet<KeyResult[]>('key_results', [])
  if (memberId) all = all.filter(o => o.member_id === memberId)
  if (quarter) all = all.filter(o => o.quarter === quarter)
  return all.map(o => ({ ...o, key_results: krs.filter(kr => kr.objective_id === o.id) }))
}

export async function upsertObjective(o: Omit<Objective, 'id' | 'key_results'> & { id?: string }): Promise<Objective> {
  const obj = { ...o, id: o.id || uuid() }
  if (!isLocal()) {
    const { data } = await supabase!.from('objectives').upsert(obj).select().single()
    return data!
  }
  const all = lsGet<Objective[]>('objectives', [])
  const idx = all.findIndex(x => x.id === obj.id)
  if (idx >= 0) all[idx] = obj as Objective; else all.push(obj as Objective)
  lsSet('objectives', all)
  return obj as Objective
}

// ---------- Key Results ----------
export async function getKeyResults(objectiveId?: string): Promise<KeyResult[]> {
  if (!isLocal()) {
    let q = supabase!.from('key_results').select('*').order('sort_order')
    if (objectiveId) q = q.eq('objective_id', objectiveId)
    const { data } = await q
    return data || []
  }
  let all = lsGet<KeyResult[]>('key_results', [])
  if (objectiveId) all = all.filter(kr => kr.objective_id === objectiveId)
  return all
}

export async function upsertKeyResult(kr: Omit<KeyResult, 'id'> & { id?: string }): Promise<KeyResult> {
  const item = { ...kr, id: kr.id || uuid() }
  if (!isLocal()) {
    const { data } = await supabase!.from('key_results').upsert(item).select().single()
    return data!
  }
  const all = lsGet<KeyResult[]>('key_results', [])
  const idx = all.findIndex(x => x.id === item.id)
  if (idx >= 0) all[idx] = item as KeyResult; else all.push(item as KeyResult)
  lsSet('key_results', all)
  return item as KeyResult
}

export async function updateKeyResultProgress(id: string, percent: number) {
  if (!isLocal()) {
    await supabase!.from('key_results').update({ percent_complete: percent }).eq('id', id)
    return
  }
  const all = lsGet<KeyResult[]>('key_results', [])
  const idx = all.findIndex(x => x.id === id)
  if (idx >= 0) { all[idx].percent_complete = percent; lsSet('key_results', all) }
}

// ---------- Weekly Actions ----------
export async function getWeeklyActions(memberId?: string, weekStart?: string): Promise<WeeklyAction[]> {
  if (!isLocal()) {
    let q = supabase!.from('weekly_actions').select('*').order('created_at')
    if (memberId) q = q.eq('member_id', memberId)
    if (weekStart) q = q.eq('week_start', weekStart)
    const { data } = await q
    return data || []
  }
  let all = lsGet<WeeklyAction[]>('weekly_actions', [])
  if (memberId) all = all.filter(a => a.member_id === memberId)
  if (weekStart) all = all.filter(a => a.week_start === weekStart)
  return all
}

export async function addWeeklyAction(a: Omit<WeeklyAction, 'id'>): Promise<WeeklyAction> {
  const item = { ...a, id: uuid() }
  if (!isLocal()) {
    const { data } = await supabase!.from('weekly_actions').insert(item).select().single()
    return data!
  }
  const all = lsGet<WeeklyAction[]>('weekly_actions', [])
  all.push(item)
  lsSet('weekly_actions', all)
  return item
}

export async function updateActionCompleted(id: string, completed: boolean | null) {
  if (!isLocal()) {
    await supabase!.from('weekly_actions').update({ completed }).eq('id', id)
    return
  }
  const all = lsGet<WeeklyAction[]>('weekly_actions', [])
  const idx = all.findIndex(x => x.id === id)
  if (idx >= 0) { all[idx].completed = completed; lsSet('weekly_actions', all) }
}

export async function deleteAction(id: string) {
  if (!isLocal()) {
    await supabase!.from('weekly_actions').delete().eq('id', id)
    return
  }
  const all = lsGet<WeeklyAction[]>('weekly_actions', []).filter(x => x.id !== id)
  lsSet('weekly_actions', all)
}

// ---------- Habits ----------
export async function getHabits(memberId?: string): Promise<Habit[]> {
  if (!isLocal()) {
    let q = supabase!.from('habits').select('*').eq('active', true)
    if (memberId) q = q.eq('member_id', memberId)
    const { data } = await q
    return data || []
  }
  let all = lsGet<Habit[]>('habits', []).filter(h => h.active)
  if (memberId) all = all.filter(h => h.member_id === memberId)
  return all
}

export async function addHabit(h: Omit<Habit, 'id'>): Promise<Habit> {
  const item = { ...h, id: uuid() }
  if (!isLocal()) {
    const { data } = await supabase!.from('habits').insert(item).select().single()
    return data!
  }
  const all = lsGet<Habit[]>('habits', [])
  all.push(item)
  lsSet('habits', all)
  return item
}

export async function deleteHabit(id: string) {
  if (!isLocal()) {
    await supabase!.from('habits').update({ active: false }).eq('id', id)
    return
  }
  const all = lsGet<Habit[]>('habits', [])
  const idx = all.findIndex(x => x.id === id)
  if (idx >= 0) { all[idx].active = false; lsSet('habits', all) }
}

// ---------- Habit Logs ----------
export async function getHabitLogs(habitId?: string, weekStart?: string): Promise<HabitLog[]> {
  if (!isLocal()) {
    let q = supabase!.from('habit_logs').select('*')
    if (habitId) q = q.eq('habit_id', habitId)
    if (weekStart) q = q.eq('week_start', weekStart)
    const { data } = await q
    return data || []
  }
  let all = lsGet<HabitLog[]>('habit_logs', [])
  if (habitId) all = all.filter(l => l.habit_id === habitId)
  if (weekStart) all = all.filter(l => l.week_start === weekStart)
  return all
}

export async function upsertHabitLog(log: Omit<HabitLog, 'id'> & { id?: string }): Promise<HabitLog> {
  const item = { ...log, id: log.id || uuid() }
  if (!isLocal()) {
    const { data } = await supabase!.from('habit_logs').upsert(item, { onConflict: 'habit_id,week_start' }).select().single()
    return data!
  }
  const all = lsGet<HabitLog[]>('habit_logs', [])
  const idx = all.findIndex(x => x.habit_id === item.habit_id && x.week_start === item.week_start)
  if (idx >= 0) { all[idx] = item as HabitLog } else { all.push(item as HabitLog) }
  lsSet('habit_logs', all)
  return item as HabitLog
}
