create extension if not exists pgcrypto;

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  session_id uuid,
  chat_room_id uuid unique,
  invite_code text unique,
  name text not null check (length(trim(name)) > 0),
  host_user_id uuid not null references auth.users(id) on delete cascade,
  starts_at timestamptz,
  status text not null default 'upcoming' check (status in ('draft', 'upcoming', 'active', 'past', 'archived')),
  sample_count integer not null default 0 check (sample_count >= 0),
  completed_sample_count integer not null default 0 check (completed_sample_count >= 0),
  average_score numeric(5, 2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (completed_sample_count <= sample_count)
);

create table if not exists public.class_participants (
  class_id uuid not null references public.classes(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'participant' check (role in ('host', 'participant')),
  joined_at timestamptz not null default now(),
  primary key (class_id, user_id)
);

create table if not exists public.class_invites (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  code text not null unique check (code = upper(code) and length(trim(code)) >= 4),
  token text not null unique default replace(gen_random_uuid()::text, '-', ''),
  active boolean not null default true,
  expires_at timestamptz,
  max_uses integer check (max_uses is null or max_uses > 0),
  use_count integer not null default 0 check (use_count >= 0),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  check (max_uses is null or use_count <= max_uses)
);

create table if not exists public.class_chat_rooms (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null unique references public.classes(id) on delete cascade,
  title text not null check (length(trim(title)) > 0),
  pinned jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.classes
  add constraint classes_chat_room_id_fkey
  foreign key (chat_room_id) references public.class_chat_rooms(id)
  on delete set null;

create table if not exists public.sample_threads (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  sample_id text not null check (length(trim(sample_id)) > 0),
  title text not null check (length(trim(title)) > 0),
  participant_count integer not null default 0 check (participant_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (class_id, sample_id)
);

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  room_id uuid references public.class_chat_rooms(id) on delete cascade,
  thread_id uuid references public.sample_threads(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (length(trim(body)) > 0),
  created_at timestamptz not null default now(),
  edited_at timestamptz,
  check (num_nonnulls(room_id, thread_id) = 1)
);

create index if not exists class_participants_user_id_idx on public.class_participants(user_id);
create index if not exists class_invites_class_id_idx on public.class_invites(class_id);
create index if not exists class_chat_rooms_class_id_idx on public.class_chat_rooms(class_id);
create index if not exists sample_threads_class_id_idx on public.sample_threads(class_id);
create index if not exists chat_messages_class_created_idx on public.chat_messages(class_id, created_at);
create index if not exists chat_messages_room_created_idx on public.chat_messages(room_id, created_at) where room_id is not null;
create index if not exists chat_messages_thread_created_idx on public.chat_messages(thread_id, created_at) where thread_id is not null;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_classes_updated_at
before update on public.classes
for each row execute function public.set_updated_at();

create trigger set_class_chat_rooms_updated_at
before update on public.class_chat_rooms
for each row execute function public.set_updated_at();

create trigger set_sample_threads_updated_at
before update on public.sample_threads
for each row execute function public.set_updated_at();

create or replace function public.add_class_host_as_participant()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.class_participants (class_id, user_id, role)
  values (new.id, new.host_user_id, 'host')
  on conflict (class_id, user_id) do update
  set role = 'host';

  return new;
end;
$$;

create trigger add_class_host_as_participant
after insert on public.classes
for each row execute function public.add_class_host_as_participant();

create or replace function public.is_class_participant(check_class_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.class_participants cp
    where cp.class_id = check_class_id
      and cp.user_id = auth.uid()
  );
$$;

create or replace function public.set_chat_message_class_id()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  target_class_id uuid;
begin
  if new.room_id is not null then
    select class_id into target_class_id
    from public.class_chat_rooms
    where id = new.room_id;
  else
    select class_id into target_class_id
    from public.sample_threads
    where id = new.thread_id;
  end if;

  if target_class_id is null then
    raise exception 'Message target not found.';
  end if;

  if new.class_id is not null and new.class_id <> target_class_id then
    raise exception 'Message class does not match its target.';
  end if;

  new.class_id = target_class_id;
  return new;
end;
$$;

create trigger set_chat_messages_class_id
before insert or update on public.chat_messages
for each row execute function public.set_chat_message_class_id();

alter table public.classes enable row level security;
alter table public.class_participants enable row level security;
alter table public.class_invites enable row level security;
alter table public.class_chat_rooms enable row level security;
alter table public.sample_threads enable row level security;
alter table public.chat_messages enable row level security;

create policy "participants can read their classes"
on public.classes
for select
to authenticated
using (public.is_class_participant(id));

create policy "hosts can create classes"
on public.classes
for insert
to authenticated
with check (host_user_id = auth.uid());

create policy "participants can read class participants"
on public.class_participants
for select
to authenticated
using (public.is_class_participant(class_id));

create policy "participants can read class invites"
on public.class_invites
for select
to authenticated
using (public.is_class_participant(class_id));

create policy "hosts can create class invites"
on public.class_invites
for insert
to authenticated
with check (
  exists (
    select 1
    from public.classes c
    where c.id = class_id
      and c.host_user_id = auth.uid()
  )
);

create policy "hosts can update class invites"
on public.class_invites
for update
to authenticated
using (
  exists (
    select 1
    from public.classes c
    where c.id = class_id
      and c.host_user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.classes c
    where c.id = class_id
      and c.host_user_id = auth.uid()
  )
);

create policy "participants can read class chat rooms"
on public.class_chat_rooms
for select
to authenticated
using (public.is_class_participant(class_id));

create policy "hosts can create class chat rooms"
on public.class_chat_rooms
for insert
to authenticated
with check (
  exists (
    select 1
    from public.classes c
    where c.id = class_id
      and c.host_user_id = auth.uid()
  )
);

create policy "participants can read sample threads"
on public.sample_threads
for select
to authenticated
using (public.is_class_participant(class_id));

create policy "hosts can create sample threads"
on public.sample_threads
for insert
to authenticated
with check (
  exists (
    select 1
    from public.classes c
    where c.id = class_id
      and c.host_user_id = auth.uid()
  )
);

create policy "participants can read class chat messages"
on public.chat_messages
for select
to authenticated
using (public.is_class_participant(class_id));

create policy "participants can insert their own chat messages"
on public.chat_messages
for insert
to authenticated
with check (
  author_id = auth.uid()
  and public.is_class_participant(class_id)
);

create or replace function public.join_class_by_invite(invite_input text)
returns table (
  id uuid,
  session_id uuid,
  chat_room_id uuid,
  invite_code text,
  name text,
  host_user_id uuid,
  starts_at timestamptz,
  status text,
  sample_count integer,
  completed_sample_count integer,
  average_score numeric,
  participants uuid[],
  role text,
  already_joined boolean
)
language plpgsql
security definer
set search_path = public
as $$
declare
  raw_input text := trim(coalesce(invite_input, ''));
  normalized_input text := upper(trim(coalesce(invite_input, '')));
  current_user_id uuid := auth.uid();
  matched_invite public.class_invites%rowtype;
  was_member boolean;
begin
  if current_user_id is null then
    raise exception 'Authentication required.';
  end if;

  if raw_input = '' then
    raise exception 'Enter an invite code or link.';
  end if;

  select *
  into matched_invite
  from public.class_invites ci
  where ci.active = true
    and (ci.expires_at is null or ci.expires_at > now())
    and (ci.max_uses is null or ci.use_count < ci.max_uses)
    and (
      upper(ci.code) = normalized_input
      or normalized_input like '%' || upper(ci.code) || '%'
      or ci.token = raw_input
      or raw_input like '%' || ci.token || '%'
    )
  order by ci.created_at desc
  limit 1
  for update;

  if matched_invite.id is null then
    raise exception 'Invite not found.';
  end if;

  select exists (
    select 1
    from public.class_participants cp
    where cp.class_id = matched_invite.class_id
      and cp.user_id = current_user_id
  )
  into was_member;

  if not was_member then
    insert into public.class_participants (class_id, user_id, role)
    values (matched_invite.class_id, current_user_id, 'participant');

    update public.class_invites
    set use_count = use_count + 1
    where class_invites.id = matched_invite.id;
  end if;

  return query
  select
    c.id,
    c.session_id,
    c.chat_room_id,
    c.invite_code,
    c.name,
    c.host_user_id,
    c.starts_at,
    c.status,
    c.sample_count,
    c.completed_sample_count,
    c.average_score,
    array(
      select cp.user_id
      from public.class_participants cp
      where cp.class_id = c.id
      order by cp.joined_at
    ) as participants,
    coalesce((
      select cp.role
      from public.class_participants cp
      where cp.class_id = c.id
        and cp.user_id = current_user_id
    ), 'participant') as role,
    was_member as already_joined
  from public.classes c
  where c.id = matched_invite.class_id;
end;
$$;

grant select on public.classes to authenticated;
grant select on public.class_participants to authenticated;
grant select on public.class_invites to authenticated;
grant select on public.class_chat_rooms to authenticated;
grant select on public.sample_threads to authenticated;
grant insert on public.classes to authenticated;
grant insert, update on public.class_invites to authenticated;
grant insert on public.class_chat_rooms to authenticated;
grant insert on public.sample_threads to authenticated;
grant select, insert on public.chat_messages to authenticated;
grant execute on function public.join_class_by_invite(text) to authenticated;
revoke all on function public.is_class_participant(uuid) from public;
grant execute on function public.is_class_participant(uuid) to authenticated;
