-- Twyne MVP schema
-- Run this in the Supabase SQL Editor (Project > SQL Editor > New query).

-- ---------------------------------------------------------------------
-- profiles: extends Supabase's built-in auth.users with app-specific fields.
-- One row is created automatically for every new auth user (see trigger below).
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  first_name text,
  profile_photo text,
  role text not null default 'member' check (role in ('member', 'admin')),
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Auto-create a profile row whenever someone signs up via Supabase Auth.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, first_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ---------------------------------------------------------------------
-- sessions: one weekly Twyne. One group per session for MVP — no
-- separate `groups` table yet (see SCOPE.md for why).
-- ---------------------------------------------------------------------
create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  start_time time not null,
  prompt text,
  zoom_url text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.sessions enable row level security;

create policy "Anyone signed in can view published sessions"
  on public.sessions for select
  using (published = true or auth.uid() is not null);

create policy "Only admins can modify sessions"
  on public.sessions for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- ---------------------------------------------------------------------
-- reflections: session-level feedback (not per-person — see SCOPE.md).
-- ---------------------------------------------------------------------
create table if not exists public.reflections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  session_id uuid references public.sessions(id) on delete cascade,
  rating int check (rating between 1 and 5),
  attend_again text check (attend_again in ('yes', 'maybe', 'no')),
  comments text,
  created_at timestamptz not null default now()
);

alter table public.reflections enable row level security;

create policy "Users can insert their own reflections"
  on public.reflections for insert
  with check (auth.uid() = user_id);

create policy "Users can view their own reflections"
  on public.reflections for select
  using (auth.uid() = user_id);

create policy "Admins can view all reflections"
  on public.reflections for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );
