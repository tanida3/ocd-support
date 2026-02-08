-- profiles
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text not null default '',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', ''));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- mood_logs
create table public.mood_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  anxiety_level int not null check (anxiety_level >= 0 and anxiety_level <= 10),
  mood int not null check (mood >= 1 and mood <= 5),
  note text,
  created_at timestamptz not null default now()
);

alter table public.mood_logs enable row level security;
create policy "Users can manage own mood_logs" on public.mood_logs for all using (auth.uid() = user_id);

-- erp_tasks
create table public.erp_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text not null default '',
  expected_anxiety int not null check (expected_anxiety >= 0 and expected_anxiety <= 100),
  created_at timestamptz not null default now()
);

alter table public.erp_tasks enable row level security;
create policy "Users can manage own erp_tasks" on public.erp_tasks for all using (auth.uid() = user_id);

-- erp_logs
create table public.erp_logs (
  id uuid primary key default gen_random_uuid(),
  task_id uuid references public.erp_tasks(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  actual_anxiety int not null check (actual_anxiety >= 0 and actual_anxiety <= 100),
  note text,
  completed_at timestamptz not null default now()
);

alter table public.erp_logs enable row level security;
create policy "Users can manage own erp_logs" on public.erp_logs for all using (auth.uid() = user_id);

-- thought_records
create table public.thought_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  intrusive_thought text not null,
  emotion text not null,
  anxiety_level int not null check (anxiety_level >= 0 and anxiety_level <= 10),
  cognitive_distortion text[] not null default '{}',
  rational_response text not null default '',
  created_at timestamptz not null default now()
);

alter table public.thought_records enable row level security;
create policy "Users can manage own thought_records" on public.thought_records for all using (auth.uid() = user_id);

-- compulsion_types
create table public.compulsion_types (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  created_at timestamptz not null default now()
);

alter table public.compulsion_types enable row level security;
create policy "Users can manage own compulsion_types" on public.compulsion_types for all using (auth.uid() = user_id);

-- compulsion_logs
create table public.compulsion_logs (
  id uuid primary key default gen_random_uuid(),
  type_id uuid references public.compulsion_types(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  count int not null default 0,
  date date not null default current_date,
  created_at timestamptz not null default now()
);

alter table public.compulsion_logs enable row level security;
create policy "Users can manage own compulsion_logs" on public.compulsion_logs for all using (auth.uid() = user_id);
