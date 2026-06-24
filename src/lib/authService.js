import { supabase, isSupabaseConfigured } from './supabaseClient.js';

const LOCAL_AUTH_KEYS = {
  records: 'cupr.fallback.auth.records',
  session: 'cupr.fallback.auth.session',
};

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  }
  return supabase;
}

function readJSON(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function initialsFor(name, email) {
  const source = name || email || 'User';
  return source
    .split(/[ @._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'U';
}

async function digest(value) {
  if (window.crypto?.subtle) {
    const bytes = new TextEncoder().encode(value);
    const hash = await window.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(hash)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  return btoa(value);
}

function createFallbackUser({ emailOrPhone, displayName, country, regionCity, language, genderIdentity, ageBand, role, experienceLevel, certification, setupPreferences }) {
  const email = normalizeEmail(emailOrPhone);
  const name = displayName || email.split('@')[0] || 'Cupper';

  return {
    id: `local-${email}`,
    emailOrPhone: email,
    displayName: name,
    country: country || 'United States',
    regionCity: regionCity || '',
    language: language || 'English',
    genderIdentity: genderIdentity || 'Prefer not to say',
    ageBand: ageBand || 'Prefer not to say',
    role: role || 'Enthusiast',
    experienceLevel: experienceLevel || '1-3 years',
    certification: certification || 'None',
    setupPreferences: setupPreferences || {},
    profileCompleted: true,
    profileImage: null,
    initials: initialsFor(name, email),
  };
}

async function seedFallbackRecords() {
  const records = readJSON(LOCAL_AUTH_KEYS.records, {});
  if (Object.keys(records).length > 0) return records;

  const demoUser = createFallbackUser({
    emailOrPhone: 'you@example.com',
    displayName: 'You',
    country: 'United States',
    regionCity: 'Los Angeles',
    language: 'English',
    genderIdentity: 'Prefer not to say',
    ageBand: '25-34',
    role: 'Enthusiast',
    experienceLevel: '1-3 years',
    certification: 'Internal calibration experience',
  });

  const seeded = {
    [demoUser.emailOrPhone]: {
      user: demoUser,
      passwordHash: await digest('password'),
    },
  };

  writeJSON(LOCAL_AUTH_KEYS.records, seeded);
  return seeded;
}

export function userFromSupabase(authUser) {
  if (!authUser) return null;

  const meta = authUser.user_metadata || {};
  const displayName = meta.displayName || meta.display_name || authUser.email?.split('@')[0] || 'Cupper';

  return {
    id: authUser.id,
    emailOrPhone: authUser.email || '',
    displayName,
    country: meta.country || 'United States',
    regionCity: meta.regionCity || '',
    language: meta.language || 'English',
    genderIdentity: meta.genderIdentity || 'Prefer not to say',
    ageBand: meta.ageBand || 'Prefer not to say',
    role: meta.role || 'Enthusiast',
    experienceLevel: meta.experienceLevel || '1-3 years',
    certification: meta.certification || 'None',
    setupPreferences: meta.setupPreferences || {},
    profileCompleted: Boolean(meta.profileCompleted),
    profileImage: meta.avatar_url || null,
    initials: meta.initials || initialsFor(displayName, authUser.email),
  };
}

export async function restoreAuthSession() {
  if (!isSupabaseConfigured) {
    await seedFallbackRecords();
    const session = readJSON(LOCAL_AUTH_KEYS.session, null);
    return { currentUser: session?.user || null, session };
  }

  const client = requireSupabase();
  const { data, error } = await client.auth.getSession();
  if (error) throw error;

  return {
    currentUser: userFromSupabase(data.session?.user),
    session: data.session,
  };
}

export async function signInWithPassword({ emailOrPhone, password }) {
  if (!isSupabaseConfigured) {
    const records = await seedFallbackRecords();
    const record = records[normalizeEmail(emailOrPhone)];
    if (!record || record.passwordHash !== await digest(password)) {
      throw new Error('Email or password does not match.');
    }

    writeJSON(LOCAL_AUTH_KEYS.session, { user: record.user, signedInAt: new Date().toISOString() });
    return record.user;
  }

  const client = requireSupabase();
  const { data, error } = await client.auth.signInWithPassword({
    email: emailOrPhone.trim(),
    password,
  });

  if (error) throw error;
  return userFromSupabase(data.user);
}

export async function signUpWithProfile({ draft, makeUser }) {
  if (!isSupabaseConfigured) {
    const records = await seedFallbackRecords();
    const email = normalizeEmail(draft.emailOrPhone);
    if (records[email]) throw new Error('This email already has an account.');

    const localUser = createFallbackUser({ ...makeUser(), emailOrPhone: email });
    records[email] = {
      user: localUser,
      passwordHash: await digest(draft.password),
    };

    writeJSON(LOCAL_AUTH_KEYS.records, records);
    writeJSON(LOCAL_AUTH_KEYS.session, { user: localUser, signedInAt: new Date().toISOString() });
    return localUser;
  }

  const client = requireSupabase();
  const localUser = makeUser();
  const { data, error } = await client.auth.signUp({
    email: draft.emailOrPhone.trim(),
    password: draft.password,
    options: {
      data: {
        displayName: localUser.displayName,
        country: localUser.country,
        regionCity: localUser.regionCity,
        language: localUser.language,
        genderIdentity: localUser.genderIdentity,
        ageBand: localUser.ageBand,
        role: localUser.role,
        experienceLevel: localUser.experienceLevel,
        certification: localUser.certification,
        profileCompleted: true,
        initials: localUser.initials,
      },
    },
  });

  if (error) throw error;

  if (!data.session) {
    throw new Error('Check your email to confirm this account before logging in.');
  }

  const user = userFromSupabase(data.user);
  if (!user) throw new Error('Account created, but no user session was returned. Check your email confirmation settings.');

  return user;
}

export async function signOut() {
  if (!isSupabaseConfigured) {
    window.localStorage.removeItem(LOCAL_AUTH_KEYS.session);
    return;
  }

  const client = requireSupabase();
  const { error } = await client.auth.signOut();
  if (error) throw error;
}

export async function updateUserProfile(user) {
  if (!isSupabaseConfigured) {
    const records = await seedFallbackRecords();
    const email = normalizeEmail(user.emailOrPhone);
    const nextUser = { ...user, emailOrPhone: email };
    if (records[email]) {
      records[email] = { ...records[email], user: nextUser };
      writeJSON(LOCAL_AUTH_KEYS.records, records);
    }

    const session = readJSON(LOCAL_AUTH_KEYS.session, null);
    if (session?.user?.id === user.id) {
      writeJSON(LOCAL_AUTH_KEYS.session, { ...session, user: nextUser });
    }
    return nextUser;
  }

  const client = requireSupabase();
  const { data, error } = await client.auth.updateUser({
    data: {
      displayName: user.displayName,
      country: user.country,
      regionCity: user.regionCity,
      language: user.language,
      genderIdentity: user.genderIdentity,
      ageBand: user.ageBand,
      role: user.role,
      experienceLevel: user.experienceLevel,
      certification: user.certification,
      setupPreferences: user.setupPreferences || {},
      profileCompleted: true,
      initials: user.initials,
    },
  });

  if (error) throw error;
  return userFromSupabase(data.user);
}

export function subscribeToAuthChanges(onChange) {
  if (!isSupabaseConfigured) return () => {};

  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    onChange(userFromSupabase(session?.user), session);
  });

  return () => data.subscription.unsubscribe();
}
