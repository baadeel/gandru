-- Admin panel storage: blog posts, contact requests (leads) and site settings.
-- Authorization: a signed-in user is an admin only when their app_metadata.role is 'admin'
-- (app_metadata is set server-side; user_metadata is user-editable and never trusted).

-- Blog posts ----------------------------------------------------------------
create table public.posts (
  id text primary key,
  slug text not null,
  locale text not null check (locale in ('es', 'en')),
  translation_key text not null,
  title text not null,
  excerpt text not null default '',
  body jsonb not null default '[]'::jsonb,
  category text not null,
  cover_image jsonb not null,
  author text not null,
  published_at timestamptz not null,
  reading_minutes integer not null default 1 check (reading_minutes >= 1),
  status text not null check (status in ('draft', 'published')),
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint posts_locale_slug_key unique (locale, slug)
);

create index posts_public_listing_idx on public.posts (locale, status, published_at desc);
create index posts_translation_key_idx on public.posts (translation_key);

alter table public.posts enable row level security;

create policy "Published posts are public; admins see all"
  on public.posts for select
  to anon, authenticated
  using (
    status = 'published'
    or coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false)
  );

create policy "Admins insert posts"
  on public.posts for insert
  to authenticated
  with check (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false));

create policy "Admins update posts"
  on public.posts for update
  to authenticated
  using (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false))
  with check (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false));

create policy "Admins delete posts"
  on public.posts for delete
  to authenticated
  using (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false));

revoke all on public.posts from anon, authenticated;
grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;

-- Contact requests (leads) --------------------------------------------------
create table public.contact_messages (
  id text primary key,
  received_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  phone text not null check (char_length(phone) between 1 and 30),
  email text check (email is null or char_length(email) <= 254),
  municipality text check (municipality is null or char_length(municipality) <= 100),
  work_type text not null check (char_length(work_type) between 1 and 200),
  message text not null check (char_length(message) between 1 and 5000)
);

create index contact_messages_received_at_idx on public.contact_messages (received_at desc);

alter table public.contact_messages enable row level security;

-- Visitors may only add a request; they can never read one back.
create policy "Anyone can send a contact request"
  on public.contact_messages for insert
  to anon, authenticated
  with check (
    char_length(name) between 1 and 100
    and char_length(message) between 1 and 5000
  );

create policy "Admins read contact requests"
  on public.contact_messages for select
  to authenticated
  using (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false));

create policy "Admins delete contact requests"
  on public.contact_messages for delete
  to authenticated
  using (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false));

revoke all on public.contact_messages from anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, delete on public.contact_messages to authenticated;

-- Site settings (single row) ------------------------------------------------
create table public.site_settings (
  id smallint primary key default 1 check (id = 1),
  phone text not null default '' check (char_length(phone) <= 30),
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id) values (1);

alter table public.site_settings enable row level security;

create policy "Site settings are public"
  on public.site_settings for select
  to anon, authenticated
  using (true);

create policy "Admins update site settings"
  on public.site_settings for update
  to authenticated
  using (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false))
  with check (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false));

revoke all on public.site_settings from anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant update (phone, updated_at) on public.site_settings to authenticated;
