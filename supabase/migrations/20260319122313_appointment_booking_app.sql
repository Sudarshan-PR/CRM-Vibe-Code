-- Extensions
create extension if not exists "pgcrypto";
create extension if not exists "btree_gist";

-- Enum
DO $$ BEGIN
CREATE TYPE public.appointment_status AS ENUM ('booked','confirmed','completed','cancelled','no_show');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
return new;
end;
$$;

-- Tables
create table if not exists public.clients (
                                              id uuid primary key default gen_random_uuid(),
    name text not null,
    phone_number text not null,
    email text unique,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
    );

create table if not exists public.artists (
                                              id uuid primary key default gen_random_uuid(),
    name text not null,
    phone_number text not null,
    email text unique,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
    );

create table if not exists public.appointments (
                                                   id uuid primary key default gen_random_uuid(),
    client_id uuid not null references public.clients(id) on delete restrict,
    artist_id uuid not null references public.artists(id) on delete restrict,
    start_time timestamptz not null,
    end_time timestamptz not null,
    duration_minutes integer not null default 60,
    status public.appointment_status not null default 'booked',
    created_by uuid references auth.users(id) on delete set null default auth.uid(),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint appointments_duration_minutes_positive check (duration_minutes > 0),
    constraint appointments_time_order check (end_time > start_time)
    );

create table if not exists public.client_notes (
                                                   id uuid primary key default gen_random_uuid(),
    client_id uuid not null references public.clients(id) on delete cascade,
    note text not null,
    created_by uuid references auth.users(id) on delete set null default auth.uid(),
    created_at timestamptz not null default now()
    );

create table if not exists public.appointment_notes (
                                                        id uuid primary key default gen_random_uuid(),
    appointment_id uuid not null references public.appointments(id) on delete cascade,
    note text not null,
    created_by uuid references auth.users(id) on delete set null default auth.uid(),
    created_at timestamptz not null default now()
    );

create table if not exists public.appointment_images (
                                                         id uuid primary key default gen_random_uuid(),
    appointment_id uuid not null references public.appointments(id) on delete cascade,
    storage_path text not null,
    original_filename text,
    mime_type text,
    created_by uuid references auth.users(id) on delete set null default auth.uid(),
    created_at timestamptz not null default now()
    );

-- Triggers
DROP TRIGGER IF EXISTS set_clients_updated_at ON public.clients;
CREATE TRIGGER set_clients_updated_at BEFORE UPDATE ON public.clients FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS set_artists_updated_at ON public.artists;
CREATE TRIGGER set_artists_updated_at BEFORE UPDATE ON public.artists FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS set_appointments_updated_at ON public.appointments;
CREATE TRIGGER set_appointments_updated_at BEFORE UPDATE ON public.appointments FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Prevent overlap per artist
alter table public.appointments
    add constraint appointments_no_overlap_per_artist
    exclude using gist (
    artist_id with =,
    tstzrange(start_time, end_time, '[)') with &&
  );

-- Indexes
create index if not exists idx_appointments_client_id on public.appointments(client_id);
create index if not exists idx_appointments_artist_id on public.appointments(artist_id);
create index if not exists idx_appointments_start_time on public.appointments(start_time);
create index if not exists idx_appointments_status on public.appointments(status);
create index if not exists idx_client_notes_client_id on public.client_notes(client_id);
create index if not exists idx_appointment_notes_appointment_id on public.appointment_notes(appointment_id);
create index if not exists idx_appointment_images_appointment_id on public.appointment_images(appointment_id);

-- RLS
alter table public.clients enable row level security;
alter table public.artists enable row level security;
alter table public.appointments enable row level security;
alter table public.client_notes enable row level security;
alter table public.appointment_notes enable row level security;
alter table public.appointment_images enable row level security;

-- Simple authenticated policies
create policy "authenticated read clients" on public.clients for select to authenticated using (true);
create policy "authenticated write clients" on public.clients for insert to authenticated with check (true);
create policy "authenticated update clients" on public.clients for update to authenticated using (true) with check (true);
create policy "authenticated delete clients" on public.clients for delete to authenticated using (true);

create policy "authenticated read artists" on public.artists for select to authenticated using (true);
create policy "authenticated write artists" on public.artists for insert to authenticated with check (true);
create policy "authenticated update artists" on public.artists for update to authenticated using (true) with check (true);
create policy "authenticated delete artists" on public.artists for delete to authenticated using (true);

create policy "authenticated read appointments" on public.appointments for select to authenticated using (true);
create policy "authenticated write appointments" on public.appointments for insert to authenticated with check (true);
create policy "authenticated update appointments" on public.appointments for update to authenticated using (true) with check (true);
create policy "authenticated delete appointments" on public.appointments for delete to authenticated using (true);

create policy "authenticated read client notes" on public.client_notes for select to authenticated using (true);
create policy "authenticated write client notes" on public.client_notes for insert to authenticated with check (true);
create policy "authenticated update client notes" on public.client_notes for update to authenticated using (true) with check (true);
create policy "authenticated delete client notes" on public.client_notes for delete to authenticated using (true);

create policy "authenticated read appointment notes" on public.appointment_notes for select to authenticated using (true);
create policy "authenticated write appointment notes" on public.appointment_notes for insert to authenticated with check (true);
create policy "authenticated update appointment notes" on public.appointment_notes for update to authenticated using (true) with check (true);
create policy "authenticated delete appointment notes" on public.appointment_notes for delete to authenticated using (true);

create policy "authenticated read appointment images" on public.appointment_images for select to authenticated using (true);
create policy "authenticated write appointment images" on public.appointment_images for insert to authenticated with check (true);
create policy "authenticated update appointment images" on public.appointment_images for update to authenticated using (true) with check (true);
create policy "authenticated delete appointment images" on public.appointment_images for delete to authenticated using (true);

-- Storage bucket
insert into storage.buckets (id, name, public)
values ('appointment-images', 'appointment-images', false)
    on conflict (id) do nothing;

create policy "authenticated read appointment image files" on storage.objects for select to authenticated using (bucket_id = 'appointment-images');
create policy "authenticated write appointment image files" on storage.objects for insert to authenticated with check (bucket_id = 'appointment-images');
create policy "authenticated update appointment image files" on storage.objects for update to authenticated using (bucket_id = 'appointment-images') with check (bucket_id = 'appointment-images');
create policy "authenticated delete appointment image files" on storage.objects for delete to authenticated using (bucket_id = 'appointment-images');
