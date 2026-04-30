create table if not exists notifications (
  id          uuid primary key default gen_random_uuid(),
  user_id     text not null,           -- Clerk user ID
  type        text not null,           -- e.g. CLAIM_APPROVED, CLAIM_REJECTED, MATCH_FOUND
  title       text not null,
  body        text not null,
  item_id     uuid references items(id) on delete set null,
  read        boolean not null default false,
  created_at  timestamptz not null default now()
);

-- RLS: users can only read their own notifications
alter table notifications enable row level security;

create policy "Users read own notifications"
  on notifications for select
  using (user_id = (auth.jwt() ->> 'sub'));

create policy "Service role inserts notifications"
  on notifications for insert
  with check (true);
