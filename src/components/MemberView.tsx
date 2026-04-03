'use client'

import { useState, useEffect } from 'react'
import { Member, Objective, KeyResult, WeeklyAction, Habit, HabitLog, MEMBER_COLORS, getCurrentWeekStart, getWeekLabel, getWeeksInRange } from '@/lib/types'
import { addWeeklyAction, updateActionCompleted, deleteAction, addHabit, deleteHabit, upsertHabitLog, updateKeyResultProgress } from '@/lib/store'
import { Target, Plus, Trash2, CheckCircle2, XCircle, Circle, Flame, BarChart3, ChevronLeft, ChevronRight, Minus } from 'lucide-react'

type Tab = 'okrs' | 'actions' | 'habits' | 'scorecard'

interface Props {
  member: Member
  objectives: Objective[]
  actions: WeeklyAction[]
  habits: Habit[]
  habitLogs: HabitLog[]
  allActions: WeeklyAction[]
  onRefresh: () => void
}

export default function MemberView({ member, objectives, actions, habits, habitLogs, allActions, onRefresh }: Props) {
  const [tab, setTab] = useState<Tab>('okrs')
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeekStart())
  const [newAction, setNewAction] = useState('')
  const [newActionKR, setNewActionKR] = useState('')
  const [newHabitName, setNewHabitName] = useState('')
  const [newHabitFreq, setNewHabitFreq] = useState('')
  const [newHabitTarget, setNewHabitTarget] = useState(3)

  const colors = MEMBER_COLORS[member.name] || MEMBER_COLORS['Kevin Hermann']
  const allKRs = objectives.flatMap(o => o.key_results || [])
  const weekActions = actions.filter(a => a.week_start === selectedWeek)
  const memberAllActions = allActions.filter(a => a.member_id === member.id)

  // Weeks navigation
  const weeks = getWeeksInRange('2026-02-02', '2026-12-28')
  const weekIdx = weeks.indexOf(selectedWeek)

  function prevWeek() { if (weekIdx > 0) setSelectedWeek(weeks[weekIdx - 1]) }
  function nextWeek() { if (weekIdx < weeks.length - 1) setSelectedWeek(weeks[weekIdx + 1]) }

  // Scorecard calculations
  function getWeekScore(week: string) {
    const wa = memberAllActions.filter(a => a.week_start === week)
    const done = wa.filter(a => a.completed === true).length
    const total = wa.length
    const actionPct = total > 0 ? (done / total) * 100 : 0

    const memberHabits = habits
    const weekLogs = habitLogs.filter(l => l.week_start === week)
    let habitsDone = 0
    memberHabits.forEach(h => {
      const log = weekLogs.find(l => l.habit_id === h.id)
      if (log && log.completed_count >= h.target_per_week) habitsDone++
    })
    const habitPct = memberHabits.length > 0 ? (habitsDone / memberHabits.length) * 100 : 0

    return { actionPct, habitPct, combined: (actionPct + habitPct) / 2, done, total, habitsDone, totalHabits: memberHabits.length }
  }

  const currentScore = getWeekScore(selectedWeek)

  async function handleAddAction() {
    if (!newAction.trim()) return
    await addWeeklyAction({
      key_result_id: newActionKR || allKRs[0]?.id || '',
      member_id: member.id,
      week_start: selectedWeek,
      description: newAction.trim(),
      completed: null,
    })
    setNewAction('')
    onRefresh()
  }

  async function handleToggleAction(action: WeeklyAction) {
    const next = action.completed === null ? true : action.completed === true ? false : null
    await updateActionCompleted(action.id, next)
    onRefresh()
  }

  async function handleDeleteAction(id: string) {
    await deleteAction(id)
    onRefresh()
  }

  async function handleAddHabit() {
    if (!newHabitName.trim()) return
    await addHabit({
      member_id: member.id,
      name: newHabitName.trim(),
      frequency: newHabitFreq || `${newHabitTarget}x/week`,
      target_per_week: newHabitTarget,
      active: true,
    })
    setNewHabitName('')
    setNewHabitFreq('')
    setNewHabitTarget(3)
    onRefresh()
  }

  async function handleHabitLog(habit: Habit, delta: number) {
    const existing = habitLogs.find(l => l.habit_id === habit.id && l.week_start === selectedWeek)
    const current = existing?.completed_count || 0
    const next = Math.max(0, current + delta)
    await upsertHabitLog({
      id: existing?.id,
      habit_id: habit.id,
      week_start: selectedWeek,
      completed_count: next,
    })
    onRefresh()
  }

  async function handleUpdateKRProgress(kr: KeyResult, value: number) {
    await updateKeyResultProgress(kr.id, Math.min(1, Math.max(0, value)))
    onRefresh()
  }

  const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: 'okrs', label: 'OKRs', icon: Target },
    { key: 'actions', label: 'Actions', icon: CheckCircle2 },
    { key: 'habits', label: 'Habits', icon: Flame },
    { key: 'scorecard', label: 'Scorecard', icon: BarChart3 },
  ]

  return (
    <div className="space-y-6">
      {/* Member header */}
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center text-white font-bold text-lg`}>
          {member.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h2 className="text-2xl font-bold">{member.name}</h2>
          <p className="text-zinc-500 text-sm">Q2 2026</p>
        </div>
      </div>

      {/* Quick scorecard */}
      <div className="grid grid-cols-4 gap-3">
        <div className="glass-card p-3 text-center">
          <div className={`text-2xl font-bold ${currentScore.combined >= 70 ? 'text-emerald-400' : currentScore.combined >= 40 ? 'text-amber-400' : 'text-red-400'}`}>
            {Math.round(currentScore.combined)}%
          </div>
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-0.5">Week Score</div>
        </div>
        <div className="glass-card p-3 text-center">
          <div className="text-2xl font-bold text-white">{currentScore.done}/{currentScore.total}</div>
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-0.5">Actions</div>
        </div>
        <div className="glass-card p-3 text-center">
          <div className="text-2xl font-bold text-white">{currentScore.habitsDone}/{currentScore.totalHabits}</div>
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-0.5">Habits</div>
        </div>
        <div className="glass-card p-3 text-center">
          <div className={`text-2xl font-bold ${colors.text}`}>
            {Math.round(allKRs.reduce((s, kr) => s + Number(kr.percent_complete), 0) / Math.max(allKRs.length, 1) * 100)}%
          </div>
          <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-0.5">OKR Avg</div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-1 border-b border-zinc-800 pb-px">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors rounded-t-lg ${
              tab === t.key
                ? `${colors.text} tab-active`
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Week selector (for actions & habits) */}
      {(tab === 'actions' || tab === 'habits' || tab === 'scorecard') && (
        <div className="flex items-center justify-center gap-4">
          <button onClick={prevWeek} className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400"><ChevronLeft className="w-5 h-5" /></button>
          <div className="text-sm font-medium text-zinc-300 min-w-[140px] text-center">
            Week of {getWeekLabel(selectedWeek)}
          </div>
          <button onClick={nextWeek} className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400"><ChevronRight className="w-5 h-5" /></button>
        </div>
      )}

      {/* OKRs Tab */}
      {tab === 'okrs' && (
        <div className="space-y-6">
          {objectives.length === 0 && (
            <div className="glass-card p-8 text-center text-zinc-500">No objectives set for this quarter yet.</div>
          )}
          {objectives.map(obj => (
            <div key={obj.id} className="glass-card p-5 space-y-4 fade-in">
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <Target className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white text-lg leading-tight">{obj.title}</h3>
                  <p className="text-xs text-zinc-500 mt-1">Objective</p>
                </div>
              </div>

              <div className="space-y-3 ml-11">
                {(obj.key_results || []).map(kr => {
                  const pct = Number(kr.percent_complete) * 100
                  return (
                    <div key={kr.id} className="space-y-2">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-sm text-zinc-300">{kr.title}</p>
                          {kr.strategic_plan && (
                            <p className="text-xs text-zinc-600 mt-0.5 italic">{kr.strategic_plan}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min="0" max="100" step="5"
                            value={pct}
                            onChange={(e) => handleUpdateKRProgress(kr, parseInt(e.target.value) / 100)}
                            className="w-20 h-1.5 accent-current cursor-pointer"
                            style={{ accentColor: colors.accent }}
                          />
                          <span className={`text-sm font-semibold ${colors.text} min-w-[36px] text-right`}>{Math.round(pct)}%</span>
                        </div>
                      </div>
                      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full progress-fill bg-gradient-to-r ${colors.gradient}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Actions Tab */}
      {tab === 'actions' && (
        <div className="space-y-4">
          {/* Add action */}
          <div className="glass-card p-4">
            <div className="flex gap-3">
              <select
                value={newActionKR}
                onChange={e => setNewActionKR(e.target.value)}
                className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-300 max-w-[200px]"
              >
                <option value="">Link to KR...</option>
                {allKRs.map(kr => (
                  <option key={kr.id} value={kr.id}>{kr.title.slice(0, 40)}</option>
                ))}
              </select>
              <input
                type="text"
                value={newAction}
                onChange={e => setNewAction(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddAction()}
                placeholder="Add a weekly action..."
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
              />
              <button
                onClick={handleAddAction}
                className={`px-4 py-2 rounded-lg bg-gradient-to-r ${colors.gradient} text-white text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-1.5`}
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
          </div>

          {/* Actions list */}
          {weekActions.length === 0 ? (
            <div className="glass-card p-8 text-center text-zinc-500">No actions for this week yet.</div>
          ) : (
            <div className="space-y-2">
              {weekActions.map(action => {
                const kr = allKRs.find(k => k.id === action.key_result_id)
                return (
                  <div key={action.id} className="glass-card p-4 flex items-center gap-4 group fade-in">
                    <button
                      onClick={() => handleToggleAction(action)}
                      className="flex-shrink-0"
                    >
                      {action.completed === true ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                      ) : action.completed === false ? (
                        <XCircle className="w-6 h-6 text-red-400" />
                      ) : (
                        <Circle className="w-6 h-6 text-zinc-600 hover:text-zinc-400" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${action.completed === true ? 'text-zinc-500 line-through' : 'text-white'}`}>
                        {action.description}
                      </p>
                      {kr && (
                        <p className="text-xs text-zinc-600 mt-0.5 flex items-center gap-1">
                          <Target className="w-3 h-3" /> {kr.title.slice(0, 50)}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleDeleteAction(action.id)}
                      className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )
              })}
            </div>
          )}

          {/* Action completion hint */}
          <p className="text-xs text-zinc-600 text-center">
            Click: pending → done → not done → pending
          </p>
        </div>
      )}

      {/* Habits Tab */}
      {tab === 'habits' && (
        <div className="space-y-4">
          {/* Add habit */}
          <div className="glass-card p-4">
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <label className="text-xs text-zinc-500 mb-1 block">Habit name</label>
                <input
                  type="text"
                  value={newHabitName}
                  onChange={e => setNewHabitName(e.target.value)}
                  placeholder="e.g. Meditation"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500"
                />
              </div>
              <div className="w-28">
                <label className="text-xs text-zinc-500 mb-1 block">Target/week</label>
                <input
                  type="number"
                  value={newHabitTarget}
                  onChange={e => setNewHabitTarget(parseInt(e.target.value) || 1)}
                  min={1} max={7}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-zinc-500"
                />
              </div>
              <button
                onClick={handleAddHabit}
                className={`px-4 py-2.5 rounded-lg bg-gradient-to-r ${colors.gradient} text-white text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-1.5`}
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>
          </div>

          {/* Habits list */}
          {habits.length === 0 ? (
            <div className="glass-card p-8 text-center text-zinc-500">No habits tracked yet. Add your Q2 habits above.</div>
          ) : (
            <div className="space-y-2">
              {habits.map(habit => {
                const log = habitLogs.find(l => l.habit_id === habit.id && l.week_start === selectedWeek)
                const count = log?.completed_count || 0
                const met = count >= habit.target_per_week
                const pct = Math.min(100, (count / habit.target_per_week) * 100)
                return (
                  <div key={habit.id} className="glass-card p-4 fade-in">
                    <div className="flex items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <Flame className={`w-4 h-4 ${met ? 'text-emerald-400' : 'text-zinc-600'}`} />
                          <span className="text-sm font-medium text-white">{habit.name}</span>
                          <span className="text-xs text-zinc-500">{habit.frequency}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full progress-fill ${met ? 'bg-emerald-500' : 'bg-zinc-600'}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className={`text-xs font-mono ${met ? 'text-emerald-400' : 'text-zinc-500'}`}>
                            {count}/{habit.target_per_week}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleHabitLog(habit, -1)}
                          className="w-8 h-8 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleHabitLog(habit, 1)}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center text-white bg-gradient-to-r ${colors.gradient} hover:opacity-90`}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteHabit(habit.id).then(onRefresh)}
                          className="w-8 h-8 rounded-lg hover:bg-zinc-800 flex items-center justify-center text-zinc-600 hover:text-red-400 ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Scorecard Tab */}
      {tab === 'scorecard' && (
        <div className="space-y-4">
          {/* Current week card */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold mb-4">Weekly Scorecard</h3>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className={`text-4xl font-bold ${currentScore.actionPct >= 70 ? 'text-emerald-400' : currentScore.actionPct >= 40 ? 'text-amber-400' : 'text-red-400'}`}>
                  {Math.round(currentScore.actionPct)}%
                </div>
                <div className="text-xs text-zinc-500 mt-1">Actions ({currentScore.done}/{currentScore.total})</div>
              </div>
              <div className="text-center">
                <div className={`text-4xl font-bold ${currentScore.habitPct >= 70 ? 'text-emerald-400' : currentScore.habitPct >= 40 ? 'text-amber-400' : 'text-red-400'}`}>
                  {Math.round(currentScore.habitPct)}%
                </div>
                <div className="text-xs text-zinc-500 mt-1">Habits ({currentScore.habitsDone}/{currentScore.totalHabits})</div>
              </div>
              <div className="text-center">
                <div className={`text-4xl font-bold ${colors.text}`}>
                  {Math.round(currentScore.combined)}%
                </div>
                <div className="text-xs text-zinc-500 mt-1">Combined Score</div>
              </div>
            </div>
          </div>

          {/* Overcommit indicator */}
          <div className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-zinc-300">Overcommit Check</h4>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {currentScore.total} actions this week &middot;{' '}
                  {currentScore.total > 7 ? (
                    <span className="text-amber-400">Consider reducing — more than 7 actions per week</span>
                  ) : currentScore.total > 5 ? (
                    <span className="text-yellow-400">Moderate load</span>
                  ) : (
                    <span className="text-emerald-400">Healthy load</span>
                  )}
                </p>
              </div>
              <div className={`text-2xl ${currentScore.total > 7 ? '⚠️' : currentScore.total > 5 ? '🔶' : '✅'}`} />
            </div>
          </div>

          {/* Historical scores */}
          <div className="glass-card p-5">
            <h4 className="text-sm font-medium text-zinc-300 mb-3">Weekly History</h4>
            <div className="space-y-2">
              {weeks.filter(w => {
                const wa = memberAllActions.filter(a => a.week_start === w)
                return wa.length > 0
              }).reverse().slice(0, 12).map(week => {
                const score = getWeekScore(week)
                const isCurrentWeek = week === selectedWeek
                return (
                  <button
                    key={week}
                    onClick={() => setSelectedWeek(week)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-lg transition-colors ${isCurrentWeek ? 'bg-zinc-800' : 'hover:bg-zinc-800/50'}`}
                  >
                    <span className="text-xs text-zinc-500 min-w-[80px]">{getWeekLabel(week)}</span>
                    <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full progress-fill ${score.combined >= 70 ? 'bg-emerald-500' : score.combined >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${score.combined}%` }}
                      />
                    </div>
                    <span className={`text-xs font-mono min-w-[36px] text-right ${score.combined >= 70 ? 'text-emerald-400' : score.combined >= 40 ? 'text-amber-400' : 'text-red-400'}`}>
                      {Math.round(score.combined)}%
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
