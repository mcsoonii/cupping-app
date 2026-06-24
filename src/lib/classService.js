import { classes as mockClasses, classChatRooms as mockChatRooms, sampleThreads as mockSampleThreads, users as mockUsers } from '../data/mockData.js';
import { isSupabaseConfigured, supabase } from './supabaseClient.js';

const LOCAL_CLASS_KEY = 'cupr.data.classes';

function readJSON(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function normalizeInvite(input) {
  return String(input || '').trim().toUpperCase();
}

function readLocalClassCatalog() {
  const persistedClasses = readJSON(LOCAL_CLASS_KEY, []);
  const classesById = new Map(mockClasses.map((cls) => [cls.id, cls]));

  persistedClasses.forEach((cls) => {
    classesById.set(cls.id, { ...(classesById.get(cls.id) || {}), ...cls });
  });

  return Array.from(classesById.values());
}

function classFromRow(row, currentUserId) {
  const cls = row.classes || row.class || row;
  const participants = cls.participants || row.participants || [];
  const participantIds = participants.map((item) => item.user_id || item.userId || item.id || item).filter(Boolean);
  const role = row.role || participants.find((item) => (item.user_id || item.userId) === currentUserId)?.role || 'participant';

  return {
    id: cls.id,
    sessionId: cls.session_id || cls.sessionId || cls.id,
    chatRoomId: cls.chat_room_id || cls.chatRoomId || `chat-${cls.id}`,
    inviteCode: cls.invite_code || cls.inviteCode || '',
    name: cls.name || cls.title || 'Untitled class',
    hostUserId: cls.host_user_id || cls.hostUserId,
    adminUserIds: cls.admin_user_ids || cls.adminUserIds || [],
    date: cls.date || cls.starts_at || cls.created_at || 'Scheduled',
    status: cls.status || 'upcoming',
    inputLevel: cls.input_level || cls.inputLevel || 'standard',
    blindMode: cls.blind_mode ?? cls.blindMode,
    samples: cls.sample_count || cls.samples || 0,
    done: cls.completed_sample_count || cls.done || 0,
    participants: participantIds,
    role,
    avg: cls.average_score || cls.avg || null,
    revealedAt: cls.revealed_at || cls.revealedAt || null,
    revealedBy: cls.revealed_by || cls.revealedBy || null,
  };
}

function chatRoomFromRow(row) {
  return {
    id: row.id,
    classId: row.class_id || row.classId,
    title: row.title || 'Class room',
    pinned: row.pinned || null,
    messages: row.messages || [],
  };
}

function threadFromRow(row) {
  return {
    id: row.id,
    classId: row.class_id || row.classId,
    sampleId: row.sample_id || row.sampleId,
    title: row.title || `Sample ${row.sample_id || row.sampleId} discussion`,
    participants: row.participant_count || row.participants || 0,
    unread: false,
    messages: row.messages || [],
  };
}

function ensureMockAccess(classes, user) {
  if (!user) return [];
  return classes
    .map((cls) => {
      if (cls.id !== 'c1') return cls;

      return {
        ...cls,
        participants: cls.participants.includes(user.id) ? cls.participants : [...cls.participants, user.id],
        adminUserIds: [...new Set([...(cls.adminUserIds || []), user.id])],
      };
    })
    .filter((cls) => cls.participants.includes(user.id));
}

export async function fetchMemberClasses(user) {
  if (!user) return [];

  if (!isSupabaseConfigured) {
    return ensureMockAccess(readLocalClassCatalog(), user);
  }

  const { data, error } = await supabase
    .from('class_participants')
    .select(`
      role,
      classes (
        id,
        session_id,
        chat_room_id,
        invite_code,
        name,
        host_user_id,
        starts_at,
        status,
        input_level,
        sample_count,
        completed_sample_count,
        average_score,
        blind_mode,
        revealed_at,
        revealed_by,
        participants:class_participants ( user_id, role )
      )
    `)
    .eq('user_id', user.id);

  if (error) throw error;
  return (data || []).map((row) => classFromRow(row, user.id));
}

export async function joinClassByInvite(input, user) {
  const normalized = normalizeInvite(input);
  if (!normalized) throw new Error('Enter an invite code or link.');

  if (!isSupabaseConfigured) {
    const match = readLocalClassCatalog().find((cls) => normalized.includes(normalizeInvite(cls.inviteCode)));
    if (!match) throw new Error('Invite not found.');
    if (match.participants.includes(user.id)) return { class: match, alreadyJoined: true };
    return { class: { ...match, participants: [...match.participants, user.id] }, alreadyJoined: false };
  }

  const { data, error } = await supabase.rpc('join_class_by_invite', { invite_input: String(input || '').trim() });
  if (error) throw error;

  const joined = Array.isArray(data) ? data[0] : data;
  if (!joined) throw new Error('Invite not found.');

  return {
    class: classFromRow(joined, user.id),
    alreadyJoined: Boolean(joined.already_joined || joined.alreadyJoined),
  };
}

export async function fetchClassCollaboration(classId) {
  if (!isSupabaseConfigured) {
    return {
      chatRoom: Object.values(mockChatRooms).find((room) => room.classId === classId) || null,
      sampleThreads: Object.fromEntries(Object.entries(mockSampleThreads).filter(([, thread]) => thread.classId === classId)),
      users: mockUsers,
    };
  }

  const [{ data: roomData, error: roomError }, { data: threadData, error: threadError }] = await Promise.all([
    supabase
      .from('class_chat_rooms')
      .select('id, class_id, title, pinned')
      .eq('class_id', classId)
      .maybeSingle(),
    supabase
      .from('sample_threads')
      .select('id, class_id, sample_id, title, participant_count')
      .eq('class_id', classId),
  ]);

  if (roomError) throw roomError;
  if (threadError) throw threadError;

  return {
    chatRoom: roomData ? chatRoomFromRow(roomData) : null,
    sampleThreads: Object.fromEntries((threadData || []).map((row) => [row.id, threadFromRow(row)])),
    users: {},
  };
}

export async function revealClassSamples(classId, user) {
  if (!classId) throw new Error('Class unavailable.');

  if (!isSupabaseConfigured) {
    return {
      classId,
      revealedAt: new Date().toISOString(),
      revealedBy: user.id,
    };
  }

  const { data, error } = await supabase.rpc('reveal_class_samples', { target_class_id: classId });
  if (error) throw error;

  const reveal = Array.isArray(data) ? data[0] : data;
  if (!reveal) throw new Error('Could not reveal samples.');

  return {
    classId: reveal.class_id || reveal.classId || classId,
    revealedAt: reveal.revealed_at || reveal.revealedAt,
    revealedBy: reveal.revealed_by || reveal.revealedBy,
  };
}

export function subscribeToClassReveal(classId, onReveal) {
  if (!classId || !isSupabaseConfigured) return () => {};

  const channel = supabase
    .channel(`class-reveal:${classId}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'classes',
        filter: `id=eq.${classId}`,
      },
      (payload) => {
        const row = payload.new;
        if (!row?.revealed_at) return;
        onReveal({
          classId: row.id,
          revealedAt: row.revealed_at,
          revealedBy: row.revealed_by,
        });
      },
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}
