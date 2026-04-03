export interface Member {
  id: string
  name: string
  color: string
}

export interface Objective {
  id: string
  member_id: string
  title: string
  quarter: string
  sort_order: number
  key_results?: KeyResult[]
}

export interface KeyResult {
  id: string
  objective_id: string
  title: string
  strategic_plan: string | null
  percent_complete: number
  sort_order: number
}

export interface WeeklyAction {
  id: string
  key_result_id: string
  member_id: string
  week_start: string
  description: string
  completed: boolean | null
}

export interface Habit {
  id: string
  member_id: string
  name: string
  frequency: string
  target_per_week: number
  active: boolean
}

export interface HabitLog {
  id: string
  habit_id: string
  week_start: string
  completed_count: number
}

export type View = 'team' | 'member'

export const MEMBER_COLORS: Record<string, { bg: string; text: string; ring: string; accent: string; gradient: string }> = {
  'Will Sacks': {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    ring: 'ring-emerald-500/30',
    accent: '#10b981',
    gradient: 'from-emerald-500 to-emerald-600',
  },
  'Gareth Hermann': {
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    ring: 'ring-amber-500/30',
    accent: '#f59e0b',
    gradient: 'from-amber-500 to-amber-600',
  },
  'Kevin Hermann': {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    ring: 'ring-blue-500/30',
    accent: '#3b82f6',
    gradient: 'from-blue-500 to-blue-600',
  },
}

export function getWeekLabel(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function getCurrentWeekStart(): string {
  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? -6 : 1)
  const monday = new Date(now.setDate(diff))
  return monday.toISOString().split('T')[0]
}

export function getWeeksInRange(start: string, end: string): string[] {
  const weeks: string[] = []
  const current = new Date(start + 'T00:00:00')
  const endDate = new Date(end + 'T00:00:00')
  while (current <= endDate) {
    weeks.push(current.toISOString().split('T')[0])
    current.setDate(current.getDate() + 7)
  }
  return weeks
}
