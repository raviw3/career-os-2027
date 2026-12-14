-- Career OS: one JSON state document per authenticated account.
-- Run this migration in the Supabase SQL Editor.
create table if not exists public.career_os_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.career_os_state enable row level security;

drop policy if exists "Users can read their own Career OS state" on public.career_os_state;
create policy "Users can read their own Career OS state"
  on public.career_os_state for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own Career OS state" on public.career_os_state;
create policy "Users can insert their own Career OS state"
  on public.career_os_state for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own Career OS state" on public.career_os_state;
create policy "Users can update their own Career OS state"
  on public.career_os_state for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create or replace function public.set_career_os_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists career_os_state_updated_at on public.career_os_state;
create trigger career_os_state_updated_at
before update on public.career_os_state
for each row execute function public.set_career_os_updated_at();

grant select, insert, update on public.career_os_state to authenticated;
revoke all on public.career_os_state from anon;
