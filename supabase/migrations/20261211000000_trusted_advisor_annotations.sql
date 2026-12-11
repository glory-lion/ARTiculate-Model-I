create extension if not exists pgcrypto;

create type public.app_role as enum ('facilitator', 'researcher');
create type public.session_status as enum ('draft', 'completed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  role public.app_role not null default 'facilitator',
  created_at timestamptz not null default now()
);

create table public.recordings (
  id uuid primary key default gen_random_uuid(),
  recording_code text not null unique,
  expected_video_filename text,
  created_at timestamptz not null default now()
);

create table public.recording_assignments (
  recording_id uuid not null references public.recordings(id) on delete cascade,
  facilitator_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (recording_id, facilitator_id)
);

create table public.annotation_sessions (
  id uuid primary key default gen_random_uuid(),
  recording_id uuid not null references public.recordings(id) on delete cascade,
  facilitator_id uuid not null references public.profiles(id) on delete cascade,
  status public.session_status not null default 'draft',
  video_filename text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (recording_id, facilitator_id)
);

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.annotation_sessions(id) on delete cascade,
  timestamp_seconds numeric(12, 3) not null check (timestamp_seconds >= 0),
  note_text text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index recordings_code_idx on public.recordings(recording_code);
create index assignments_facilitator_idx on public.recording_assignments(facilitator_id);
create index sessions_facilitator_idx on public.annotation_sessions(facilitator_id);
create index sessions_recording_idx on public.annotation_sessions(recording_id);
create index notes_session_timestamp_idx on public.notes(session_id, timestamp_seconds, created_at);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger annotation_sessions_set_updated_at
before update on public.annotation_sessions
for each row execute function public.set_updated_at();

create trigger notes_set_updated_at
before update on public.notes
for each row execute function public.set_updated_at();

create or replace function public.is_researcher()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid() and role = 'researcher'
  );
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.recordings enable row level security;
alter table public.recording_assignments enable row level security;
alter table public.annotation_sessions enable row level security;
alter table public.notes enable row level security;

create policy profiles_select_self_or_researcher
on public.profiles for select to authenticated
using (id = auth.uid() or public.is_researcher());

create policy recordings_select_assigned_or_researcher
on public.recordings for select to authenticated
using (
  public.is_researcher()
  or exists (
    select 1 from public.recording_assignments assignment
    where assignment.recording_id = recordings.id
      and assignment.facilitator_id = auth.uid()
  )
);

create policy assignments_select_owner_or_researcher
on public.recording_assignments for select to authenticated
using (facilitator_id = auth.uid() or public.is_researcher());

create policy sessions_select_owner_or_researcher
on public.annotation_sessions for select to authenticated
using (facilitator_id = auth.uid() or public.is_researcher());

create policy sessions_insert_assigned_facilitator
on public.annotation_sessions for insert to authenticated
with check (
  facilitator_id = auth.uid()
  and exists (
    select 1 from public.recording_assignments assignment
    where assignment.recording_id = annotation_sessions.recording_id
      and assignment.facilitator_id = auth.uid()
  )
);

create policy sessions_update_owner
on public.annotation_sessions for update to authenticated
using (facilitator_id = auth.uid())
with check (facilitator_id = auth.uid());

create policy sessions_delete_owner
on public.annotation_sessions for delete to authenticated
using (facilitator_id = auth.uid());

create policy notes_select_session_owner_or_researcher
on public.notes for select to authenticated
using (
  exists (
    select 1 from public.annotation_sessions session
    where session.id = notes.session_id
      and (session.facilitator_id = auth.uid() or public.is_researcher())
  )
);

create policy notes_insert_session_owner
on public.notes for insert to authenticated
with check (
  exists (
    select 1 from public.annotation_sessions session
    where session.id = notes.session_id and session.facilitator_id = auth.uid()
  )
);

create policy notes_update_session_owner
on public.notes for update to authenticated
using (
  exists (
    select 1 from public.annotation_sessions session
    where session.id = notes.session_id and session.facilitator_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.annotation_sessions session
    where session.id = notes.session_id and session.facilitator_id = auth.uid()
  )
);

create policy notes_delete_session_owner
on public.notes for delete to authenticated
using (
  exists (
    select 1 from public.annotation_sessions session
    where session.id = notes.session_id and session.facilitator_id = auth.uid()
  )
);

-- Provision approved accounts and assignments from the Supabase SQL editor.
-- Replace the placeholders with auth.users IDs and recording IDs.
-- update public.profiles set role = 'researcher' where email = 'researcher@example.com';
-- insert into public.recordings (recording_code, expected_video_filename) values ('TA-001', 'interaction.mp4');
-- insert into public.recording_assignments (recording_id, facilitator_id) values ('<recording-uuid>', '<facilitator-user-uuid>');
