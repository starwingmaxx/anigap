create table public.titles (
  id text primary key,
  english_title text not null,
  anilist_id integer unique
);

create table public.weekly_scores (
  title_id text not null references public.titles(id) on delete cascade,
  source text not null check (source in ('ac', 'at')),
  week_ending date not null,
  rank integer check (rank > 0),
  previous_rank integer check (previous_rank > 0),
  vote_share numeric(5,2) check (vote_share between 0 and 100),
  primary key (title_id, source, week_ending)
);

create table public.watchlist (
  user_id text not null default auth.uid() references auth."user"(id) on delete cascade,
  title_id text not null references public.titles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, title_id)
);

create index watchlist_title_idx on public.watchlist (title_id);

alter table public.titles enable row level security;
alter table public.weekly_scores enable row level security;
alter table public.watchlist enable row level security;

grant select on public.titles, public.weekly_scores to anon, authenticated;
grant select, insert, delete on public.watchlist to authenticated;

create policy titles_read on public.titles for select to anon, authenticated using (true);
create policy weekly_scores_read on public.weekly_scores for select to anon, authenticated using (true);
create policy watchlist_read on public.watchlist for select to authenticated
  using (user_id = (select auth.uid()));
create policy watchlist_add on public.watchlist for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy watchlist_remove on public.watchlist for delete to authenticated
  using (user_id = (select auth.uid()));
