# ARTiculate Trusted Advisor annotation prototype

This prototype collects independent, timestamped free-text observations. Facilitators do not see the existing signal catalogue, rubric, model suggestions or examples. Researchers can review saved sessions and export the filtered shared data as an Excel workbook.

## Current configuration state

The frontend includes Supabase integration, but shared saving is inactive until a Supabase project is configured. If no Vite Supabase variables are present, the app opens a clearly labelled local preview mode. Preview data is not authenticated, shared, or suitable for research collection.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set these values in `.env.local`:

```text
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-anon-key
```

Only the public Supabase URL and publishable/anon key belong in frontend environment variables. Never put a service-role key in `.env.local`, source code, or a deployed frontend.

## Configure Supabase

1. Create a Supabase project.
2. In the Supabase SQL editor, run [`supabase/migrations/20261211000000_trusted_advisor_annotations.sql`](</Users/glorylion/Web Development/ARTiculate/supabase/migrations/20261211000000_trusted_advisor_annotations.sql>) and then [`supabase/migrations/20261212000000_private_recording_videos.sql`](</Users/glorylion/Web Development/ARTiculate/supabase/migrations/20261212000000_private_recording_videos.sql>). The second migration creates the private `trusted-advisor-videos` bucket, recording metadata fields and storage policies.
3. Enable Email/Password in Authentication > Sign In / Providers. Disable public sign-up if the research team will provision accounts manually.
4. Create approved users in Authentication > Users. The migration creates a facilitator profile automatically for a new Auth user.
5. Promote a coordinator by setting their profile role to `researcher`.
6. Add rows to `recordings` and `recording_assignments` for each facilitator. Facilitators only see ready recordings assigned to their authenticated user ID. Researchers can also create recordings and upload videos from the Researcher dashboard.

Example provisioning statements are included at the bottom of the migration. Run them from the Supabase SQL editor with real UUIDs.

## Workflow

Facilitators sign in, choose an assigned Recording ID, and the associated private video loads automatically. They add timestamped observations and press **Save session**. A session is unique per Recording ID and authenticated facilitator. Draft and Completed status are stored in the database. Preview mode still supports local video selection, but it is not shared.

Researchers sign in with a profile whose role is `researcher`, open the Researcher dashboard, add a unique Recording ID and display name, and upload a video. Upload progress is shown; larger files use chunked resumable Storage upload. The recording is not marked ready until the private Storage object and metadata update both succeed. Failed uploads remain marked failed and can be retried without replacing a ready recording. Researchers can then filter saved sessions by Recording ID, facilitator and status, and export the visible sessions. The workbook contains `Notes`, `Sessions`, and `Summary` sheets. Sessions with zero notes remain visible and are not interpreted as negative evidence.

## Security model

Row Level Security and Storage policies are included in the migrations. Facilitators can read and write only their own sessions and notes for assigned recordings, and can request signed playback only for ready videos assigned to them. Researchers can read the combined data and manage recordings/video objects. The facilitator identity comes from Supabase Auth and cannot be changed by editing an Assessor ID field because the workflow does not expose one. The bucket is private; no public video URL or service-role key is used.

## Deployment

Build the frontend with `npm run build` and deploy the generated `dist/` directory to a static host. Add the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` values to the host’s build environment, and add the deployed URL to Supabase Authentication > URL Configuration if email links are enabled.

## Tested versus requiring external setup

The React production build and the unauthenticated/local-preview interface can be verified without external credentials. Supabase authentication, RLS permissions, shared saves, private signed playback, researcher uploads, conflict detection and researcher exports require a configured Supabase project, provisioned users, recordings and assignments; those cannot be claimed as tested until those credentials and records are supplied. The current local preview verifies the UI and note workflow but has no shared video storage.
