-- Sigue Learn - Supabase Schema
-- Çalıştırma: Supabase Dashboard > SQL Editor

-- ─────────────────────────────────────────────
-- Extensions
-- ─────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────────
-- Tables
-- ─────────────────────────────────────────────

create table if not exists public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  username      text unique not null,
  display_name  text not null,
  level         text not null default 'A1'
                  check (level in ('A1','A2','B1','B2','C1','C2')),
  daily_goal    int not null default 10
                  check (daily_goal between 1 and 100),
  created_at    timestamptz not null default now()
);

create table if not exists public.vocabulary (
  id               uuid primary key default uuid_generate_v4(),
  es_word          text not null,
  tr_translation   text not null,
  es_examples      text[] not null default '{}',
  tr_examples      text[] not null default '{}',
  part_of_speech   text not null
                     check (part_of_speech in (
                       'noun','verb','adjective','adverb','phrase',
                       'conjunction','preposition','pronoun','interjection'
                     )),
  category         text not null,
  audio_url        text,
  difficulty_level int not null default 1
                     check (difficulty_level between 1 and 6),
  created_at       timestamptz not null default now()
);

create table if not exists public.user_progress (
  id               uuid primary key default uuid_generate_v4(),
  user_id          uuid not null references public.profiles(id) on delete cascade,
  word_id          uuid not null references public.vocabulary(id) on delete cascade,
  repetitions      int not null default 0,
  ease_factor      float not null default 2.5,
  interval_days    int not null default 0,
  due_date         timestamptz not null default now(),
  last_reviewed_at timestamptz,
  status           text not null default 'new'
                     check (status in ('new','learning','review','mastered')),
  unique(user_id, word_id)
);

create table if not exists public.learning_sessions (
  id               uuid primary key default uuid_generate_v4(),
  user_id          uuid not null references public.profiles(id) on delete cascade,
  words_reviewed   int not null default 0,
  words_correct    int not null default 0,
  duration_seconds int not null default 0,
  completed_at     timestamptz not null default now()
);

create table if not exists public.session_reviews (
  id               uuid primary key default uuid_generate_v4(),
  session_id       uuid not null references public.learning_sessions(id) on delete cascade,
  word_id          uuid not null references public.vocabulary(id) on delete cascade,
  quality_score    int not null
                     check (quality_score between 0 and 5),
  response_time_ms int not null default 0
);

-- ─────────────────────────────────────────────
-- Indexes
-- ─────────────────────────────────────────────

create index if not exists idx_user_progress_due
  on public.user_progress (user_id, due_date);

create index if not exists idx_user_progress_lookup
  on public.user_progress (user_id, word_id);

create index if not exists idx_vocabulary_category
  on public.vocabulary (category, difficulty_level);

create index if not exists idx_learning_sessions_user
  on public.learning_sessions (user_id, completed_at desc);

-- ─────────────────────────────────────────────
-- Row Level Security
-- ─────────────────────────────────────────────

alter table public.profiles       enable row level security;
alter table public.vocabulary     enable row level security;
alter table public.user_progress  enable row level security;
alter table public.learning_sessions enable row level security;
alter table public.session_reviews   enable row level security;

-- profiles: kullanıcı kendi profilini okuyup güncelleyebilir
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

-- vocabulary: tüm giriş yapmış kullanıcılar okuyabilir, sadece service_role yazabilir
create policy "vocabulary_select_authenticated"
  on public.vocabulary for select
  to authenticated
  using (true);

-- user_progress: kullanıcı sadece kendi kayıtlarını yönetir
create policy "progress_select_own"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "progress_insert_own"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "progress_update_own"
  on public.user_progress for update
  using (auth.uid() = user_id);

-- learning_sessions
create policy "sessions_select_own"
  on public.learning_sessions for select
  using (auth.uid() = user_id);

create policy "sessions_insert_own"
  on public.learning_sessions for insert
  with check (auth.uid() = user_id);

-- session_reviews: oturum sahibi okuyabilir ve ekleyebilir
create policy "reviews_select_own"
  on public.session_reviews for select
  using (
    exists (
      select 1 from public.learning_sessions ls
      where ls.id = session_reviews.session_id
        and ls.user_id = auth.uid()
    )
  );

create policy "reviews_insert_own"
  on public.session_reviews for insert
  with check (
    exists (
      select 1 from public.learning_sessions ls
      where ls.id = session_reviews.session_id
        and ls.user_id = auth.uid()
    )
  );

-- ─────────────────────────────────────────────
-- Helper: auto-create profile on signup
-- ─────────────────────────────────────────────
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
