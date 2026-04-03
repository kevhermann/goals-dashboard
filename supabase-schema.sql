-- Goals Dashboard Schema
-- Run this in your Supabase SQL editor

create table members (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  color text not null,
  created_at timestamptz default now()
);

create table objectives (
  id uuid primary key default gen_random_uuid(),
  member_id uuid references members(id) on delete cascade,
  title text not null,
  quarter text not null,
  sort_order int default 0
);

create table key_results (
  id uuid primary key default gen_random_uuid(),
  objective_id uuid references objectives(id) on delete cascade,
  title text not null,
  strategic_plan text,
  percent_complete numeric default 0,
  sort_order int default 0
);

create table weekly_actions (
  id uuid primary key default gen_random_uuid(),
  key_result_id uuid references key_results(id) on delete cascade,
  member_id uuid references members(id) on delete cascade,
  week_start date not null,
  description text not null,
  completed boolean,
  created_at timestamptz default now()
);

create table habits (
  id uuid primary key default gen_random_uuid(),
  member_id uuid references members(id) on delete cascade,
  name text not null,
  frequency text not null,
  target_per_week int not null default 1,
  active boolean default true
);

create table habit_logs (
  id uuid primary key default gen_random_uuid(),
  habit_id uuid references habits(id) on delete cascade,
  week_start date not null,
  completed_count int default 0,
  unique(habit_id, week_start)
);

-- Row Level Security (open for team use)
alter table members enable row level security;
alter table objectives enable row level security;
alter table key_results enable row level security;
alter table weekly_actions enable row level security;
alter table habits enable row level security;
alter table habit_logs enable row level security;

create policy "Public access" on members for all using (true) with check (true);
create policy "Public access" on objectives for all using (true) with check (true);
create policy "Public access" on key_results for all using (true) with check (true);
create policy "Public access" on weekly_actions for all using (true) with check (true);
create policy "Public access" on habits for all using (true) with check (true);
create policy "Public access" on habit_logs for all using (true) with check (true);
