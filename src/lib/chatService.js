import { isSupabaseConfigured, supabase } from './supabaseClient.js';

function formatMessageTime(value) {
  if (!value) return '';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function messageFromRow(row) {
  return {
    id: row.id,
    roomId: row.room_id || row.roomId || null,
    threadId: row.thread_id || row.threadId || null,
    userId: row.author_id || row.userId,
    text: row.body || row.text || '',
    time: formatMessageTime(row.created_at || row.time),
    createdAt: row.created_at || row.createdAt || null,
  };
}

function localMessage(body, currentUser) {
  const createdAt = new Date().toISOString();

  return {
    id: `local-message-${Date.now()}`,
    userId: currentUser.id,
    text: body,
    time: formatMessageTime(createdAt),
    createdAt,
  };
}

export async function fetchClassRoomMessages(roomId, fallbackMessages = []) {
  if (!roomId) return [];

  if (!isSupabaseConfigured) {
    return fallbackMessages;
  }

  const { data, error } = await supabase
    .from('chat_messages')
    .select('id, room_id, thread_id, author_id, body, created_at')
    .eq('room_id', roomId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data || []).map(messageFromRow);
}

export async function fetchThreadMessages(threadId, fallbackMessages = []) {
  if (!threadId) return [];

  if (!isSupabaseConfigured) {
    return fallbackMessages;
  }

  const { data, error } = await supabase
    .from('chat_messages')
    .select('id, room_id, thread_id, author_id, body, created_at')
    .eq('thread_id', threadId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return (data || []).map(messageFromRow);
}

export async function sendClassRoomMessage(roomId, body, currentUser) {
  const text = String(body || '').trim();
  if (!roomId) throw new Error('Class room unavailable.');
  if (!text) throw new Error('Enter a message.');

  if (!isSupabaseConfigured) {
    return localMessage(text, currentUser);
  }

  const { data, error } = await supabase
    .from('chat_messages')
    .insert({ room_id: roomId, author_id: currentUser.id, body: text })
    .select('id, room_id, thread_id, author_id, body, created_at')
    .single();

  if (error) throw error;
  return messageFromRow(data);
}

export async function sendThreadMessage(threadId, body, currentUser) {
  const text = String(body || '').trim();
  if (!threadId) throw new Error('Sample thread unavailable.');
  if (!text) throw new Error('Enter a message.');

  if (!isSupabaseConfigured) {
    return localMessage(text, currentUser);
  }

  const { data, error } = await supabase
    .from('chat_messages')
    .insert({ thread_id: threadId, author_id: currentUser.id, body: text })
    .select('id, room_id, thread_id, author_id, body, created_at')
    .single();

  if (error) throw error;
  return messageFromRow(data);
}

export function subscribeToClassRoomMessages(roomId, onMessage) {
  if (!roomId || !isSupabaseConfigured) return () => {};

  const channel = supabase
    .channel(`class-room-messages:${roomId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'chat_messages',
        filter: `room_id=eq.${roomId}`,
      },
      (payload) => onMessage(messageFromRow(payload.new)),
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

export function subscribeToThreadMessages(threadIds, onMessage) {
  const ids = [...new Set((threadIds || []).filter(Boolean))];
  if (ids.length === 0 || !isSupabaseConfigured) return () => {};

  const channels = ids.map((threadId) => supabase
    .channel(`sample-thread-messages:${threadId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'chat_messages',
        filter: `thread_id=eq.${threadId}`,
      },
      (payload) => onMessage(messageFromRow(payload.new)),
    )
    .subscribe());

  return () => {
    channels.forEach((channel) => {
      supabase.removeChannel(channel);
    });
  };
}
