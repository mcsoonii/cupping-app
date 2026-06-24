alter table public.classes
  add column if not exists revealed_at timestamptz,
  add column if not exists revealed_by uuid references auth.users(id) on delete set null;

alter table public.class_participants
  drop constraint if exists class_participants_role_check;

alter table public.class_participants
  add constraint class_participants_role_check
  check (role in ('host', 'admin', 'participant'));

drop function if exists public.join_class_by_invite(text);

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
  revealed_at timestamptz,
  revealed_by uuid,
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
    c.revealed_at,
    c.revealed_by,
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

grant execute on function public.join_class_by_invite(text) to authenticated;

create or replace function public.reveal_class_samples(target_class_id uuid)
returns table (
  class_id uuid,
  revealed_at timestamptz,
  revealed_by uuid
)
language plpgsql
security definer
set search_path = public
as $$
declare
  current_user_id uuid := auth.uid();
begin
  if current_user_id is null then
    raise exception 'Authentication required.';
  end if;

  if not exists (
    select 1
    from public.classes c
    left join public.class_participants cp
      on cp.class_id = c.id
      and cp.user_id = current_user_id
    where c.id = target_class_id
      and (
        c.host_user_id = current_user_id
        or cp.role in ('host', 'admin')
      )
  ) then
    raise exception 'Only class hosts can reveal samples.';
  end if;

  update public.classes c
  set
    revealed_at = coalesce(c.revealed_at, now()),
    revealed_by = coalesce(c.revealed_by, current_user_id)
  where c.id = target_class_id;

  return query
  select c.id, c.revealed_at, c.revealed_by
  from public.classes c
  where c.id = target_class_id;
end;
$$;

grant execute on function public.reveal_class_samples(uuid) to authenticated;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'classes'
  ) then
    alter publication supabase_realtime add table public.classes;
  end if;
end;
$$;
