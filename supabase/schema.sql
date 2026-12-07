create table if not exists public.learning_state (
 user_id uuid primary key references auth.users(id) on delete cascade,
 completed boolean not null default false,
 score integer check (score between 0 and 3),
 updated_at timestamptz not null default now()
);
alter table public.learning_state enable row level security;
create policy "Read own" on public.learning_state for select to authenticated using (auth.uid() = user_id);
create policy "Insert own" on public.learning_state for insert to authenticated with check (auth.uid() = user_id);
create policy "Update own" on public.learning_state for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
