
-- ROLES
create type public.app_role as enum ('owner');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "users read own roles" on public.user_roles
  for select to authenticated using (auth.uid() = user_id);

-- updated_at helper
create or replace function public.tg_updated_at() returns trigger language plpgsql
set search_path = public as $$ begin new.updated_at = now(); return new; end; $$;

-- ENGINEERING PROJECTS
create table public.engineering_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text,
  software_used text[] default '{}',
  duration text,
  client text,
  thumbnail_url text,
  cover_url text,
  gallery_urls text[] default '{}',
  before_url text,
  after_url text,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.engineering_projects to anon, authenticated;
grant insert, update, delete on public.engineering_projects to authenticated;
grant all on public.engineering_projects to service_role;
alter table public.engineering_projects enable row level security;
create policy "public read published engineering" on public.engineering_projects
  for select using (is_published or public.has_role(auth.uid(), 'owner'));
create policy "owner insert engineering" on public.engineering_projects
  for insert to authenticated with check (public.has_role(auth.uid(), 'owner'));
create policy "owner update engineering" on public.engineering_projects
  for update to authenticated using (public.has_role(auth.uid(), 'owner'));
create policy "owner delete engineering" on public.engineering_projects
  for delete to authenticated using (public.has_role(auth.uid(), 'owner'));
create trigger t_eng_upd before update on public.engineering_projects
  for each row execute function public.tg_updated_at();

-- GRAPHIC PROJECTS
create table public.graphic_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  description text,
  software_used text[] default '{}',
  duration text,
  client text,
  thumbnail_url text,
  cover_url text,
  gallery_urls text[] default '{}',
  before_url text,
  after_url text,
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.graphic_projects to anon, authenticated;
grant insert, update, delete on public.graphic_projects to authenticated;
grant all on public.graphic_projects to service_role;
alter table public.graphic_projects enable row level security;
create policy "public read published graphic" on public.graphic_projects
  for select using (is_published or public.has_role(auth.uid(), 'owner'));
create policy "owner insert graphic" on public.graphic_projects
  for insert to authenticated with check (public.has_role(auth.uid(), 'owner'));
create policy "owner update graphic" on public.graphic_projects
  for update to authenticated using (public.has_role(auth.uid(), 'owner'));
create policy "owner delete graphic" on public.graphic_projects
  for delete to authenticated using (public.has_role(auth.uid(), 'owner'));
create trigger t_gfx_upd before update on public.graphic_projects
  for each row execute function public.tg_updated_at();

-- REVIEWS
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rating int not null check (rating between 1 and 5),
  review text not null,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);
grant select on public.reviews to anon, authenticated;
grant insert on public.reviews to anon, authenticated;
grant update, delete on public.reviews to authenticated;
grant all on public.reviews to service_role;
alter table public.reviews enable row level security;
create policy "public read approved reviews" on public.reviews
  for select using (is_approved or public.has_role(auth.uid(), 'owner'));
create policy "anyone submit review" on public.reviews
  for insert with check (
    length(trim(name)) between 1 and 80
    and length(trim(review)) between 1 and 1000
    and rating between 1 and 5
    and is_approved = false
  );
create policy "owner update reviews" on public.reviews
  for update to authenticated using (public.has_role(auth.uid(), 'owner'));
create policy "owner delete reviews" on public.reviews
  for delete to authenticated using (public.has_role(auth.uid(), 'owner'));

-- CONTACT MESSAGES
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
grant select, update, delete on public.contact_messages to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant all on public.contact_messages to service_role;
alter table public.contact_messages enable row level security;
create policy "anyone can submit contact" on public.contact_messages
  for insert with check (
    length(trim(name)) between 1 and 120
    and length(trim(email)) between 3 and 255
    and length(trim(message)) between 1 and 4000
  );
create policy "owner read contact" on public.contact_messages
  for select to authenticated using (public.has_role(auth.uid(), 'owner'));
create policy "owner update contact" on public.contact_messages
  for update to authenticated using (public.has_role(auth.uid(), 'owner'));
create policy "owner delete contact" on public.contact_messages
  for delete to authenticated using (public.has_role(auth.uid(), 'owner'));
