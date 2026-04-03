'use client'

import { useState, useEffect, useCallback } from 'react'
import { Member, Objective, KeyResult, WeeklyAction, Habit, HabitLog } from '@/lib/types'
import { getMembers, getObjectives, getWeeklyActions, getHabits, getHabitLogs, upsertMember, upsertObjective, upsertKeyResult, addWeeklyAction } from '@/lib/store'
import { SEED_MEMBERS, SEED_OBJECTIVES, SEED_KEY_RESULTS, buildSeedActions } from '@/lib/seed'
import TeamDashboard from '@/components/TeamDashboard'
import MemberView from '@/components/MemberView'
import { ArrowLeft, Loader2, Users } from 'lucide-react'

export default function Home() {
  const [members, setMembers] = useState<Member[]>([])
  const [objectives, setObjectives] = useState<Objective[]>([])
  const [actions, setActions] = useState<WeeklyAction[]>([])
  const [habits, setHabits] = useState<Habit[]>([])
  const [habitLogs, setHabitLogs] = useState<HabitLog[]>([])
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)
  const [loading, setLoading] = useState(true)
  const [seeding, setSeeding] = useState(false)

  const loadData = useCallback(async () => {
    const [m, o, a, h, hl] = await Promise.all([
      getMembers(),
      getObjectives(),
      getWeeklyActions(),
      getHabits(),
      getHabitLogs(),
    ])
    setMembers(m)
    setObjectives(o)
    setActions(a)
    setHabits(h)
    setHabitLogs(hl)
    setLoading(false)
  }, [])

  useEffect(() => { loadData() }, [loadData])

  async function seedData() {
    setSeeding(true)
    try {
      // Seed members
      for (const m of SEED_MEMBERS) await upsertMember(m)
      // Seed objectives
      for (const o of SEED_OBJECTIVES) await upsertObjective(o)
      // Seed key results
      for (const kr of SEED_KEY_RESULTS) await upsertKeyResult(kr)
      // Seed actions
      const seedActions = buildSeedActions()
      for (const a of seedActions) await addWeeklyAction(a)
      await loadData()
    } catch (e) {
      console.error('Seed error:', e)
    }
    setSeeding(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-zinc-500 animate-spin" />
      </div>
    )
  }

  // If no data, show seed prompt
  if (members.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="glass-card p-10 max-w-md text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mx-auto">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold mb-2">Goals Dashboard</h1>
            <p className="text-zinc-500">Load your Q1 2026 data from the team spreadsheet to get started.</p>
          </div>
          <button
            onClick={seedData}
            disabled={seeding}
            className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {seeding ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Loading data...</>
            ) : (
              'Load Spreadsheet Data'
            )}
          </button>
          <p className="text-xs text-zinc-600">This will import all OKRs and weekly actions from your spreadsheet.</p>
        </div>
      </div>
    )
  }

  const memberObjectives = selectedMember
    ? objectives.filter(o => o.member_id === selectedMember.id)
    : objectives

  const memberActions = selectedMember
    ? actions.filter(a => a.member_id === selectedMember.id)
    : actions

  const memberHabits = selectedMember
    ? habits.filter(h => h.member_id === selectedMember.id)
    : habits

  return (
    <div className="min-h-screen">
      {/* Nav bar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-zinc-950/80 border-b border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {selectedMember ? (
              <button
                onClick={() => setSelectedMember(null)}
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Team</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">G</span>
                </div>
                <span className="text-sm font-semibold text-white">Goals</span>
              </div>
            )}
          </div>

          {/* Member quick-switch */}
          <div className="flex items-center gap-2">
            {members.map(m => {
              const isActive = selectedMember?.id === m.id
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedMember(isActive ? null : m)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    isActive
                      ? 'ring-2 ring-offset-2 ring-offset-zinc-950 scale-110'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                  style={{
                    background: m.color,
                    ...(isActive ? { ringColor: m.color } : {}),
                  }}
                  title={m.name}
                >
                  {m.name.split(' ').map(n => n[0]).join('')}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {selectedMember ? (
          <MemberView
            member={selectedMember}
            objectives={memberObjectives}
            actions={memberActions}
            habits={memberHabits}
            habitLogs={habitLogs}
            allActions={actions}
            onRefresh={loadData}
          />
        ) : (
          <TeamDashboard
            members={members}
            objectives={objectives}
            actions={actions}
            habits={habits}
            habitLogs={habitLogs}
            onSelectMember={setSelectedMember}
          />
        )}
      </main>
    </div>
  )
}
