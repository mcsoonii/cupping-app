drop policy if exists "participants can read class chat messages"
on public.chat_messages;

drop policy if exists "participants can insert their own chat messages"
on public.chat_messages;

create policy "participants can read class chat messages"
on public.chat_messages
for select
to authenticated
using (
  public.is_class_participant(class_id)
  and (
    thread_id is null
    or exists (
      select 1
      from public.classes c
      where c.id = chat_messages.class_id
        and c.revealed_at is not null
    )
  )
);

create policy "participants can insert their own chat messages"
on public.chat_messages
for insert
to authenticated
with check (
  author_id = auth.uid()
  and public.is_class_participant(class_id)
  and (
    thread_id is null
    or exists (
      select 1
      from public.classes c
      where c.id = chat_messages.class_id
        and c.revealed_at is not null
    )
  )
);
