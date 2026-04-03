import { Member, Objective, KeyResult, WeeklyAction } from './types'

// Pre-generated stable UUIDs for seed data
const M_WILL = 'm-will-sacks'
const M_GARETH = 'm-gareth-hermann'
const M_KEVIN = 'm-kevin-hermann'

const O_WILL_1 = 'o-will-ranch'
const O_WILL_2 = 'o-will-money'
const O_WILL_3 = 'o-will-relationship'
const O_GARETH_1 = 'o-gareth-awareness'
const O_GARETH_2 = 'o-gareth-health'
const O_GARETH_3 = 'o-gareth-sana'
const O_KEVIN_1 = 'o-kevin-gravity'

const KR_WILL_1A = 'kr-will-positions'
const KR_WILL_1B = 'kr-will-living'
const KR_WILL_2A = 'kr-will-debts'
const KR_WILL_2B = 'kr-will-cp'
const KR_WILL_2C = 'kr-will-15k'
const KR_WILL_3A = 'kr-will-date'
const KR_WILL_3B = 'kr-will-10dates'
const KR_GARETH_1A = 'kr-gareth-gboga'
const KR_GARETH_2A = 'kr-gareth-walking'
const KR_GARETH_2B = 'kr-gareth-concussion'
const KR_GARETH_2C = 'kr-gareth-strength'
const KR_GARETH_3A = 'kr-gareth-capital'
const KR_KEVIN_1A = 'kr-kevin-leads'
const KR_KEVIN_1B = 'kr-kevin-creative'
const KR_KEVIN_1C = 'kr-kevin-group'

export const SEED_MEMBERS: Member[] = [
  { id: M_WILL, name: 'Will Sacks', color: '#10b981' },
  { id: M_GARETH, name: 'Gareth Hermann', color: '#f59e0b' },
  { id: M_KEVIN, name: 'Kevin Hermann', color: '#3b82f6' },
]

export const SEED_OBJECTIVES: Objective[] = [
  { id: O_WILL_1, member_id: M_WILL, title: 'Finish V1 of the ranch & open for business', quarter: 'Q1-2026', sort_order: 0 },
  { id: O_WILL_2, member_id: M_WILL, title: 'Build teams, stack cash each month and make money boring', quarter: 'Q1-2026', sort_order: 1 },
  { id: O_WILL_3, member_id: M_WILL, title: 'Be in an inspiring generative relationship', quarter: 'Q1-2026', sort_order: 2 },
  { id: O_GARETH_1, member_id: M_GARETH, title: 'I am awake awareness', quarter: 'Q1-2026', sort_order: 0 },
  { id: O_GARETH_2, member_id: M_GARETH, title: 'I am loving life surfing green waves like a champ', quarter: 'Q1-2026', sort_order: 1 },
  { id: O_GARETH_3, member_id: M_GARETH, title: 'The founding families have rallied together to purchase the land', quarter: 'Q1-2026', sort_order: 2 },
  { id: O_KEVIN_1, member_id: M_KEVIN, title: 'Build the Invitation Gravity Field Through Spacious, Consistent JUICE MAN / Mr. Hermann Creation', quarter: 'Q1-2026', sort_order: 0 },
]

export const SEED_KEY_RESULTS: KeyResult[] = [
  { id: KR_WILL_1A, objective_id: O_WILL_1, title: 'Fill all positions needed at the ranch', strategic_plan: null, percent_complete: 0, sort_order: 0 },
  { id: KR_WILL_1B, objective_id: O_WILL_1, title: 'Living space has no elements that appear unfinished', strategic_plan: null, percent_complete: 0, sort_order: 1 },
  { id: KR_WILL_2A, objective_id: O_WILL_2, title: 'Financial sobriety - all debts at 0% or getting paid off', strategic_plan: null, percent_complete: 0, sort_order: 0 },
  { id: KR_WILL_2B, objective_id: O_WILL_2, title: 'Fill all needed positions at CP, Space8', strategic_plan: null, percent_complete: 0, sort_order: 1 },
  { id: KR_WILL_2C, objective_id: O_WILL_2, title: 'Make $15k/m', strategic_plan: null, percent_complete: 0, sort_order: 2 },
  { id: KR_WILL_3A, objective_id: O_WILL_3, title: 'Take Kat out on a date', strategic_plan: null, percent_complete: 0, sort_order: 0 },
  { id: KR_WILL_3B, objective_id: O_WILL_3, title: 'Go on 10 dates with women here in Nashville who seem like a good match (80%+)', strategic_plan: null, percent_complete: 0, sort_order: 1 },
  { id: KR_GARETH_1A, objective_id: O_GARETH_1, title: '30 Gboga Meditations completed', strategic_plan: '1. Gboga Meditation', percent_complete: 0, sort_order: 0 },
  { id: KR_GARETH_2A, objective_id: O_GARETH_2, title: 'Walking without the boot', strategic_plan: '1. Supplements 2. PT 3. Short walks', percent_complete: 0, sort_order: 0 },
  { id: KR_GARETH_2B, objective_id: O_GARETH_2, title: 'Concussion Recovery Plan Completed', strategic_plan: '1. CNS vagal toning 2. Vision therapy', percent_complete: 0, sort_order: 1 },
  { id: KR_GARETH_2C, objective_id: O_GARETH_2, title: 'Foundational strength training program completed', strategic_plan: '1. Strength training 3 days/week', percent_complete: 0, sort_order: 2 },
  { id: KR_GARETH_3A, objective_id: O_GARETH_3, title: '100% of capital raised that is needed to purchase the land', strategic_plan: null, percent_complete: 0, sort_order: 0 },
  { id: KR_KEVIN_1A, objective_id: O_KEVIN_1, title: '15+ warm leads / 3 workshops delivered with 5+ attendees each', strategic_plan: null, percent_complete: 0.33, sort_order: 0 },
  { id: KR_KEVIN_1B, objective_id: O_KEVIN_1, title: 'One creative project outside client work (content shoot, DJ set, etc.)', strategic_plan: null, percent_complete: 0.4, sort_order: 1 },
  { id: KR_KEVIN_1C, objective_id: O_KEVIN_1, title: 'Group program offer validated by 2 conversations with warm leads', strategic_plan: null, percent_complete: 0.15, sort_order: 2 },
]

// Historical weekly actions from spreadsheet
type ActionSeed = [string, string, string, boolean | null]

const actionData: ActionSeed[] = [
  // Will - Week 2/2/2026
  [M_WILL, KR_WILL_1B, '2026-02-02', null], // placeholder - data shows: Build roster of handymen → Yes
  // Actual data from spreadsheet:
  // Week 2/2
  [M_WILL, KR_WILL_1A, '2026-02-02', true],  // Build roster of handymen
  [M_WILL, KR_WILL_1B, '2026-02-02', true],  // Have house meeting & get buy in, organize ranch
  [M_WILL, KR_WILL_2A, '2026-02-02', false], // Set up transfers to Canadian LOC
  [M_WILL, KR_WILL_2B, '2026-02-02', true],  // Finalize CP and S8 Accountability charts
  [M_WILL, KR_WILL_2C, '2026-02-02', true],  // Give Robert CP deal
  [M_WILL, KR_WILL_3A, '2026-02-02', true],  // Do a call with her this week
  [M_WILL, KR_WILL_3B, '2026-02-02', false], // Find someone to take photos
  [M_WILL, KR_WILL_1B, '2026-02-02', false], // Check paint supplies and assemble all tools

  // Week 2/8
  [M_WILL, KR_WILL_1B, '2026-02-09', null],  // Create accountability chart
  [M_WILL, KR_WILL_2A, '2026-02-09', null],  // Set up transfers to Canadian LOC
  [M_WILL, KR_WILL_2C, '2026-02-09', null],  // Get Robert buyin
  [M_WILL, KR_WILL_3B, '2026-02-09', null],  // Get new pictures taken

  // Week 2/16
  [M_WILL, KR_WILL_2C, '2026-02-16', true],  // Create/ship 2x content
  [M_WILL, KR_WILL_2A, '2026-02-16', false], // Email list 2x RE: workshop

  // Week 2/23
  // No data for Will

  // Week 3/2
  [M_WILL, KR_WILL_2C, '2026-03-02', false], // Shoot + post long form YouTube video
  [M_WILL, KR_WILL_1A, '2026-03-02', false], // Gboga Meditation: 5
  [M_WILL, KR_WILL_2B, '2026-03-02', null],  // Set up meeting with Jesse → Yes mapped wrong

  // Week 3/9
  [M_WILL, KR_WILL_1B, '2026-03-09', null],  // Message Handymen directly
  [M_WILL, KR_WILL_2A, '2026-03-09', true],  // Do finances and go over books with Nipun
  [M_WILL, KR_WILL_2B, '2026-03-09', true],  // Make a one page producer agreement
  [M_WILL, KR_WILL_2C, '2026-03-09', true],  // Make a new version of agreement with Robert
  [M_WILL, KR_WILL_1B, '2026-03-09', null],  // Spend Saturday staffing & paint
  [M_WILL, KR_WILL_1B, '2026-03-09', true],  // Have uncomfortable convo with Lucien
  [M_WILL, KR_WILL_1B, '2026-03-09', null],  // Put covers on all electrical boxes
  [M_WILL, KR_WILL_3A, '2026-03-09', true],  // Plan something special + partner dancing

  // Week 3/16
  [M_WILL, KR_WILL_1A, '2026-03-16', false], // Make Loveable App for Ranch Management
  [M_WILL, KR_WILL_2C, '2026-03-16', true],  // Aggressively apply for jobs - 20 conversations
  [M_WILL, KR_WILL_3A, '2026-03-16', true],  // Journal about experience with Kat
  [M_WILL, KR_WILL_3A, '2026-03-16', false], // Go partner dancing with Kat

  // Week 3/30
  [M_WILL, KR_WILL_1A, '2026-03-30', null],  // Make a Loveable App for Ranch Management
  [M_WILL, KR_WILL_2A, '2026-03-30', null],  // Spend 30 hours on job hunting
  [M_WILL, KR_WILL_2B, '2026-03-30', null],  // Call Sol, Maris & Shaun about production
  [M_WILL, KR_WILL_2C, '2026-03-30', null],  // Set aside 4 hours & ranch website
  [M_WILL, KR_WILL_2C, '2026-03-30', null],  // Set aside 4 hours and do taxes
  [M_WILL, KR_WILL_2C, '2026-03-30', null],  // Write ranch hand & intern posting
  [M_WILL, KR_WILL_3A, '2026-03-30', true],  // Go dancing with Kat

  // Gareth - Week 2/2
  [M_GARETH, KR_GARETH_1A, '2026-02-02', false], // Figure out how to track this
  [M_GARETH, KR_GARETH_2A, '2026-02-02', true],  // Create foot/ankle rehab protocol
  [M_GARETH, KR_GARETH_2B, '2026-02-02', true],  // Research and define protocol
  [M_GARETH, KR_GARETH_2C, '2026-02-02', false], // Research strength training program
  [M_GARETH, KR_GARETH_3A, '2026-02-02', true],  // Re-work key results

  // Gareth - Week 2/9
  [M_GARETH, KR_GARETH_1A, '2026-02-09', false], // Gboga Meditation: 1 complete
  [M_GARETH, KR_GARETH_2A, '2026-02-09', true],  // Complete first PT session
  [M_GARETH, KR_GARETH_2B, '2026-02-09', true],  // CNS: 6/7 days VT: 2 days
  [M_GARETH, KR_GARETH_2C, '2026-02-09', true],  // Research strength training program
  [M_GARETH, KR_GARETH_3A, '2026-02-09', false], // Create strategic plan for Sana Village
  [M_GARETH, KR_GARETH_3A, '2026-02-09', true],  // Send invites for next land tour

  // Gareth - Week 2/16
  [M_GARETH, KR_GARETH_1A, '2026-02-16', false], // Gboga Meditation: 5
  [M_GARETH, KR_GARETH_2A, '2026-02-16', true],  // PT: 3x/day
  [M_GARETH, KR_GARETH_2B, '2026-02-16', false], // CNS: 6x VT: 5x
  [M_GARETH, KR_GARETH_2C, '2026-02-16', true],  // Strength Training: 3x
  [M_GARETH, KR_GARETH_3A, '2026-02-16', true],  // Set up next workshop

  // Gareth - Week 3/2
  [M_GARETH, KR_GARETH_1A, '2026-03-02', false], // Gboga Meditation: 5
  [M_GARETH, KR_GARETH_2A, '2026-03-02', true],  // PT: 4x/day
  [M_GARETH, KR_GARETH_2B, '2026-03-02', false], // CNS: 6x VT: 5x
  [M_GARETH, KR_GARETH_2C, '2026-03-02', false], // Strength Training: 3x
  [M_GARETH, KR_GARETH_3A, '2026-03-02', true],  // Set up meeting with Jesse

  // Gareth - Week 3/9
  [M_GARETH, KR_GARETH_1A, '2026-03-09', null],  // Gboga Meditation: 5
  [M_GARETH, KR_GARETH_2A, '2026-03-09', null],  // PT: 3x/day
  [M_GARETH, KR_GARETH_2B, '2026-03-09', null],  // CNS: 6x VT: 5x
  [M_GARETH, KR_GARETH_2C, '2026-03-09', null],  // Strength Training: 2x
  [M_GARETH, KR_GARETH_3A, '2026-03-09', null],  // Update investor CRM

  // Gareth - Week 3/16
  [M_GARETH, KR_GARETH_1A, '2026-03-16', false], // Gboga Meditation: 5
  [M_GARETH, KR_GARETH_2A, '2026-03-16', false], // PT: 3x/day
  [M_GARETH, KR_GARETH_2B, '2026-03-16', false], // CNS: 6x VT: 5x
  [M_GARETH, KR_GARETH_2C, '2026-03-16', true],  // Strength Training: 2x
  [M_GARETH, KR_GARETH_3A, '2026-03-16', false], // Update investor CRM

  // Gareth - Week 3/23
  [M_GARETH, KR_GARETH_1A, '2026-03-23', true],  // Gboga meditation 3x/week
  [M_GARETH, KR_GARETH_2A, '2026-03-23', true],  // Scheduled strength
  [M_GARETH, KR_GARETH_2C, '2026-03-23', true],  // Strength Training
  [M_GARETH, KR_GARETH_3A, '2026-03-23', false], // Put together financial model

  // Kevin - Week 2/2
  [M_KEVIN, KR_KEVIN_1A, '2026-02-02', true],  // Put next workshop on calendar + create flyer
  [M_KEVIN, KR_KEVIN_1B, '2026-02-02', true],  // Set up email list/CRM
  [M_KEVIN, KR_KEVIN_1C, '2026-02-02', false], // budget to join Paige's course

  // Kevin - Week 2/9
  [M_KEVIN, KR_KEVIN_1A, '2026-02-09', false], // Email list 2x RE: workshop
  [M_KEVIN, KR_KEVIN_1C, '2026-02-09', false], // Hearts desire brainstorm for course

  // Kevin - Week 2/16
  [M_KEVIN, KR_KEVIN_1A, '2026-02-16', true],  // Create/ship 2x pieces of content
  [M_KEVIN, KR_KEVIN_1C, '2026-02-16', false], // Hearts desire brainstorm for course

  // Kevin - Week 3/2
  [M_KEVIN, KR_KEVIN_1A, '2026-03-02', false], // Shoot + post long form YouTube video
  [M_KEVIN, KR_KEVIN_1B, '2026-03-02', true],  // 5x JW practice to get into heart
  [M_KEVIN, KR_KEVIN_1C, '2026-03-02', true],  // journal on hearts desire for group program

  // Kevin - Week 3/9
  [M_KEVIN, KR_KEVIN_1A, '2026-03-09', false], // Create + share capsule wardrobe w email
  [M_KEVIN, KR_KEVIN_1B, '2026-03-09', true],  // Continue to shoot spoken word / dance
  [M_KEVIN, KR_KEVIN_1C, '2026-03-09', false], // Journal on capsule group program

  // Kevin - Week 3/16
  [M_KEVIN, KR_KEVIN_1A, '2026-03-16', true],  // put next workshop on cal + send to list + IG
  [M_KEVIN, KR_KEVIN_1B, '2026-03-16', true],  // 1x+ vid for project
  [M_KEVIN, KR_KEVIN_1C, '2026-03-16', false], // sounding board on group program

  // Kevin - Week 3/30
  [M_KEVIN, KR_KEVIN_1A, '2026-03-30', null],  // Host workshop - post more on IG
  [M_KEVIN, KR_KEVIN_1B, '2026-03-30', null],  // set up photo shoot or edit dance video
  [M_KEVIN, KR_KEVIN_1C, '2026-03-30', null],  // SB group program w/ Dan
]

const actionDescriptions: Record<string, string[]> = {
  // Will Week 2/2
  'w-2026-02-02-will': [
    'Build roster of handymen',
    'Have house meeting & get buy in, organize ranch this weekend',
    'Set up transfers to Canadian LOC',
    'Finalize CP and S8 Accountability charts',
    'Give Robert CP deal',
    'Do a call with her this week',
    'Find someone to take photos',
    'Check paint supplies and assemble all tools',
  ],
  'w-2026-02-09-will': [
    'Make accountability chart',
    'Set up transfers to Canadian LOC',
    'Get Robert buyin',
    'Get new pictures taken',
  ],
  'w-2026-02-16-will': [
    'Create/ship 2x pieces of content (IG or email)',
    'Email list 2x RE: workshop',
  ],
  'w-2026-03-02-will': [
    'Shoot + post long form YouTube video (and share to email list)',
    'Gboga Meditation: 5',
    'Set up meeting with Jesse',
  ],
  'w-2026-03-09-will': [
    'Message Handymen directly',
    'Do finances and go over books with Nipun',
    'Make a one page producer agreement for today',
    'Make a new version of the agreement with Robert for CP',
    'Spend this Saturday staffing & assembling supplies & paint',
    'Have uncomfortable convo with Lucien about drywall fix',
    'Put covers on all electrical boxes',
    'Plan something special for us and enroll her in it',
  ],
  'w-2026-03-16-will': [
    'Make a Loveable App for Ranch Management with an accountability chart',
    'Aggressively apply for jobs - have 20 conversations',
    'Journal about my experience so far with Kat',
    'Go partner dancing with Kat',
  ],
  'w-2026-03-30-will': [
    'Make a Loveable App for Ranch Management with an accountability chart',
    'Spend 30 hours on job hunting',
    'Call Sol, Maris & Shaun about production retreats',
    'Set aside 4 hours & Get ranch website V1 up',
    'Set aside 4 hours and do my taxes',
    'Write ranch hand & intern posting and post it',
    'Go dancing with Kat',
  ],
  // Gareth
  'w-2026-02-02-gareth': [
    'Figure out how to track this',
    'Create a foot and ankle rehab protocol for first two weeks',
    'Research and define what my protocol will be',
    'Research and define what my strength training program will be',
    'Re-work these two key results',
  ],
  'w-2026-02-09-gareth': [
    'Gboga Meditation: 1 complete',
    'Complete first PT session',
    'CNS: 6/7 days, VT: 2 days',
    'Research and define strength training program',
    'Create a strategic plan for Sana Village',
    'Send invites for next land tour',
  ],
  'w-2026-02-16-gareth': [
    'Gboga Meditation: 5x, need to schedule',
    'PT: 3x/day',
    'CNS: 6x, VT: 5x',
    'Strength Training: 3x',
    'Set up next workshop',
  ],
  'w-2026-03-02-gareth': [
    'Gboga Meditation: 5',
    'PT: 4x/day',
    'CNS: 6x, VT: 5x',
    'Strength Training: 3x',
    'Set up meeting with Jesse',
  ],
  'w-2026-03-09-gareth': [
    'Gboga Meditation: 5x, need to schedule',
    'PT: 3x/day',
    'CNS: 6x, VT: 5x',
    'Strength Training: 2x',
    'Update investor CRM',
  ],
  'w-2026-03-16-gareth': [
    'Gboga Meditation: 5x, need to schedule',
    'PT: 3x/day',
    'CNS: 6x, VT: 5x',
    'Strength Training: 2x',
    'Update investor CRM',
  ],
  'w-2026-03-23-gareth': [
    'Gboga meditation 3x/week',
    'Scheduled strength training',
    'Strength Training: 3x',
    'Put together financial model for land + spec homes',
  ],
  // Kevin
  'w-2026-02-02-kevin': [
    'Put next workshop on calendar + create flyer',
    'Set up email list/CRM',
    'Budget to join Paige\'s course',
  ],
  'w-2026-02-09-kevin': [
    'Email list 2x RE: workshop',
    'Hearts desire brainstorm for course + outline doc',
  ],
  'w-2026-02-16-kevin': [
    'Create/ship 2x pieces of content (IG or email)',
    'Hearts desire brainstorm for course + outline doc',
  ],
  'w-2026-03-02-kevin': [
    'Shoot + post long form YouTube video (and share to email list)',
    '5x JW practice to get into heart',
    'Journal on hearts desire for group program',
  ],
  'w-2026-03-09-kevin': [
    'Create + share about capsule wardrobe w email list',
    'Continue to shoot spoken word / dance 1x+',
    'Journal on capsule group program and if that would work',
  ],
  'w-2026-03-16-kevin': [
    'Put next workshop on the cal + send to list + IG',
    '1x+ vid for project',
    'Sounding board on group program vs. 1:1 offer',
  ],
  'w-2026-03-30-kevin': [
    'Host workshop - post more on IG / email about it',
    'Set up photo shoot or edit dance video before 4/1',
    'SB group program w/ Dan',
  ],
}

export function buildSeedActions(): WeeklyAction[] {
  const results: WeeklyAction[] = []
  let idx = 0

  for (const [memberId, krId, weekStart, completed] of actionData) {
    const memberKey = memberId === M_WILL ? 'will' : memberId === M_GARETH ? 'gareth' : 'kevin'
    const descKey = `w-${weekStart}-${memberKey}`
    const descs = actionDescriptions[descKey] || []
    const descIdx = results.filter(r => r.member_id === memberId && r.week_start === weekStart).length
    const description = descs[descIdx] || `Action ${descIdx + 1}`

    results.push({
      id: `seed-action-${idx++}`,
      key_result_id: krId,
      member_id: memberId,
      week_start: weekStart,
      description,
      completed,
    })
  }

  return results
}
