alter table public.recordings
  add column if not exists display_name text,
  add column if not exists storage_path text,
  add column if not exists original_filename text,
  add column if not exists uploaded_at timestamptz,
  add column if not exists video_duration_seconds numeric(12, 3),
  add column if not exists video_status text not null default 'pending',
  add column if not exists upload_error text;

alter table public.recordings
  drop constraint if exists recordings_video_status_check;

alter table public.recordings
  add constraint recordings_video_status_check
  check (video_status in ('pending', 'ready', 'failed'));

create index if not exists recordings_video_status_idx on public.recordings(video_status);

create policy recordings_insert_researcher
on public.recordings for insert to authenticated
with check (public.is_researcher());

create policy recordings_update_researcher
on public.recordings for update to authenticated
using (public.is_researcher())
with check (public.is_researcher());

insert into storage.buckets (id, name, public)
values ('trusted-advisor-videos', 'trusted-advisor-videos', false)
on conflict (id) do update set public = false;

create policy video_objects_select_researcher_or_assigned
on storage.objects for select to authenticated
using (
  bucket_id = 'trusted-advisor-videos'
  and (
    public.is_researcher()
    or exists (
      select 1
      from public.recordings recording
      join public.recording_assignments assignment on assignment.recording_id = recording.id
      where recording.storage_path = storage.objects.name
        and assignment.facilitator_id = auth.uid()
        and recording.video_status = 'ready'
    )
  )
);

create policy video_objects_insert_researcher
on storage.objects for insert to authenticated
with check (
  bucket_id = 'trusted-advisor-videos'
  and public.is_researcher()
);

create policy video_objects_update_researcher
on storage.objects for update to authenticated
using (bucket_id = 'trusted-advisor-videos' and public.is_researcher())
with check (bucket_id = 'trusted-advisor-videos' and public.is_researcher());

create policy video_objects_delete_researcher
on storage.objects for delete to authenticated
using (bucket_id = 'trusted-advisor-videos' and public.is_researcher());

-- Existing recordings, if any, remain pending until a researcher uploads a video
-- and the frontend records the storage path and metadata.
