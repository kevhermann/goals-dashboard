'use client'

import { Member, Objective, WeeklyAction, Habit, HabitLog, MEMBER_COLORS, getCurrentWeekStart, getWeekLabel } from '@/lib/types'
import { Target, TrendingUp, CheckCircle2, Flame, ChevronRight } from 'lucide-react'

interface Props {
  members: Member[]
  objectives: Objective[]
  actions: WeeklyAction[]
  habits: Habit[]
  habitLogs: HabitLog[]
  onSelectMember: (m: Member) => void
}

function ProgressRing({ percent, color, size = 80 }: { percent: number; color: string; size?: number }) {
  const r = (size - 8) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (percent / 100) * circ
  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#27272a" strokeWidth="6" />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6"
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round" className="transition-all duration-1000 ease-out"
      />
      <text
        x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central"
        fill="white" fontSize={size * 0.22} fontWeight="700"
        className="transform rotate-90" style={{ transformOrigin: 'center' }}
      >
        {Math.round(percent)}%
      </text>
    </svg>
  )
}

export default function TeamDashboard({ members, objectives, actions, habits, habitLogs, onSelectMember }: Props) {
  const currentWeek = getCurrentWeekStart()

  function getMemberStats(member: Member) {
    const memberObjs = objectives.filter(o => o.member_id === member.id)
    const allKRs = memberObjs.flatMap(o => o.key_results || [])
    const avgProgress = allKRs.length > 0
      ? allKRs.reduce((sum, kr) => sum + Number(kr.percent_complete), 0) / allKRs.length
      : 0

    const weekActions = actions.filter(a => a.member_id === member.id && a.week_start === currentWeek)
    const completedActions = weekActions.filter(a => a.completed === true).length
    const totalActions = weekActions.length

    const memberHabits = habits.filter(h => h.member_id === member.id)
    const weekLogs = habitLogs.filter(l => l.week_start === currentWeek)
    const habitsDone = memberHabits.reduce((sum, h) => {
      const log = weekLogs.find(l => l.habit_id === h.id)
      return sum + (log && log.completed_count >= h.target_per_week ? 1 : 0)
    }, 0)

    // All-time action completion rate
    const allActions = actions.filter(a => a.member_id === member.id && a.completed !== null)
    const allCompleted = allActions.filter(a => a.completed === true).length
    const completionRate = allActions.length > 0 ? (allCompleted / allActions.length) * 100 : 0

    return { avgProgress, completedActions, totalActions, habitsDone, totalHabits: memberHabits.length, completionRate }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Team Dashboard</h1>
        <p className="text-zinc-500 text-lg">Q2 2026 &middot; Week of {getWeekLabel(currentWeek)}</p>
      </div>

      {/* Team overview cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {members.map((member, i) => {
          const colors = MEMBER_COLORS[member.name] || MEMBER_COLORS['Kevin Hermann']
          const stats = getMemberStats(member)
          return (
            <button
              key={member.id}
              onClick={() => onSelectMember(member)}
              className={`glass-card p-6 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-lg fade-in fade-in-delay-${i + 1} group`}
            >
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className={`text-xs font-semibold uppercase tracking-widest ${colors.text} mb-1`}>
                    {member.name.split(' ')[0]}
                  </div>
                  <div className="text-lg font-bold text-white">{member.name}</div>
                </div>
                <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
              </div>

              <div className="flex items-center justify-between mb-6">
                <ProgressRing percent={stats.avgProgress * 100} color={colors.accent} />
                <div className="text-right space-y-2">
                  <div className="flex items-center gap-2 justify-end">
                    <CheckCircle2 className="w-4 h-4 text-zinc-500" />
                    <span className="text-sm text-zinc-400">
                      <span className="text-white font-semibold">{stats.completedActions}</span>/{stats.totalActions} actions
                    </span>
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <Flame className="w-4 h-4 text-zinc-500" />
                    <span className="text-sm text-zinc-400">
                      <span className="text-white font-semibold">{stats.habitsDone}</span>/{stats.totalHabits} habits
                    </span>
                  </div>
                </div>
              </div>

              {/* Completion rate bar */}
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-zinc-500">All-time completion</span>
                  <span className={`font-semibold ${stats.completionRate >= 70 ? 'text-emerald-400' : stats.completionRate >= 40 ? 'text-amber-400' : 'text-red-400'}`}>
                    {Math.round(stats.completionRate)}%
                  </span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full progress-fill bg-gradient-to-r ${colors.gradient}`}
                    style={{ width: `${stats.completionRate}%` }}
                  />
                </div>
              </div>

              {/* OKR Summary */}
              <div className="mt-5 space-y-2">
                {objectives.filter(o => o.member_id === member.id).slice(0, 3).map(obj => (
                  <div key={obj.id} className="flex items-start gap-2">
                    <Target className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${colors.text}`} />
                    <span className="text-xs text-zinc-400 line-clamp-1">{obj.title}</span>
                  </div>
                ))}
              </div>
            </button>
          )
        })}
      </div>

      {/* Quick stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(() => {
          const totalActions = actions.filter(a => a.week_start === currentWeek).length
          const doneActions = actions.filter(a => a.week_start === currentWeek && a.completed === true).length
          const totalHabits = habits.length
          const doneHabits = habits.reduce((sum, h) => {
            const log = habitLogs.find(l => l.habit_id === h.id && l.week_start === currentWeek)
            return sum + (log && log.completed_count >= h.target_per_week ? 1 : 0)
          }, 0)
          const allKRs = objectives.flatMap(o => o.key_results || [])
          const avgKR = allKRs.length > 0 ? allKRs.reduce((s, kr) => s + Number(kr.percent_complete), 0) / allKRs.length : 0

          const stats = [
            { label: 'Weekly Actions', value: `${doneActions}/${totalActions}`, sub: 'completed', icon: CheckCircle2 },
            { label: 'Habits on Track', value: `${doneHabits}/${totalHabits}`, sub: 'this week', icon: Flame },
            { label: 'Avg KR Progress', value: `${Math.round(avgKR * 100)}%`, sub: 'across team', icon: TrendingUp },
            { label: 'Team Members', value: members.length.toString(), sub: 'active', icon: Target },
          ]

          return stats.map((s, i) => (
            <div key={i} className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <s.icon className="w-4 h-4 text-zinc-500" />
                <span className="text-xs text-zinc-500 uppercase tracking-wider">{s.label}</span>
              </div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-xs text-zinc-600 mt-0.5">{s.sub}</div>
            </div>
          ))
        })()}
      </div>
    </div>
  )
}
