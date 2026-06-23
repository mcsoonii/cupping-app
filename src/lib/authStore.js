const STORAGE_KEYS = {
  authRecords: 'cupr.auth.records',
  session: 'cupr.auth.session',
  users: 'cupr.data.users',
  classes: 'cupr.data.classes',
  sessionSetups: 'cupr.data.sessionSetups',
};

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

function normalizeUsers(users) {
  return Object.fromEntries(
    Object.entries(users).map(([userId, user]) => [
      userId,
      {
        profileCompleted: true,
        ...user,
      },
    ]),
  );
}

export function normalizeLogin(value) {
  return value.trim().toLowerCase();
}

async function digest(value) {
  if (window.crypto?.subtle) {
    const bytes = new TextEncoder().encode(value);
    const hash = await window.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(hash)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  return btoa(value);
}

export async function initializeLocalAuth({ initialUsers, initialClasses, initialSessionSetups }) {
  const users = normalizeUsers(readJSON(STORAGE_KEYS.users, initialUsers));
  const classes = readJSON(STORAGE_KEYS.classes, initialClasses);
  const sessionSetups = readJSON(STORAGE_KEYS.sessionSetups, initialSessionSetups);
  let authRecords = readJSON(STORAGE_KEYS.authRecords, null);

  if (!authRecords) {
    authRecords = {};
    for (const user of Object.values(initialUsers)) {
      authRecords[normalizeLogin(user.emailOrPhone)] = {
        userId: user.id,
        login: normalizeLogin(user.emailOrPhone),
        passwordHash: await digest('password'),
      };
    }
    writeJSON(STORAGE_KEYS.authRecords, authRecords);
  }

  writeJSON(STORAGE_KEYS.users, users);
  writeJSON(STORAGE_KEYS.classes, classes);
  writeJSON(STORAGE_KEYS.sessionSetups, sessionSetups);

  const session = readJSON(STORAGE_KEYS.session, null);
  const currentUser = session?.userId ? users[session.userId] : null;

  return { users, classes, sessionSetups, currentUser };
}

export async function loginWithPassword({ emailOrPhone, password }) {
  const login = normalizeLogin(emailOrPhone);
  const authRecords = readJSON(STORAGE_KEYS.authRecords, {});
  const record = authRecords[login];

  if (!record || record.passwordHash !== await digest(password)) {
    throw new Error('Email or password does not match.');
  }

  const users = readJSON(STORAGE_KEYS.users, {});
  const currentUser = users[record.userId];
  if (!currentUser) throw new Error('Account profile was not found.');

  writeJSON(STORAGE_KEYS.session, { userId: currentUser.id, signedInAt: new Date().toISOString() });
  return currentUser;
}

export async function createAccountWithProfile({ draft, makeUser }) {
  const login = normalizeLogin(draft.emailOrPhone);
  const authRecords = readJSON(STORAGE_KEYS.authRecords, {});

  if (authRecords[login]) {
    throw new Error('This email already has an account.');
  }

  const user = makeUser();
  const users = {
    ...readJSON(STORAGE_KEYS.users, {}),
    [user.id]: user,
  };

  authRecords[login] = {
    userId: user.id,
    login,
    passwordHash: await digest(draft.password),
  };

  writeJSON(STORAGE_KEYS.authRecords, authRecords);
  writeJSON(STORAGE_KEYS.users, users);
  writeJSON(STORAGE_KEYS.session, { userId: user.id, signedInAt: new Date().toISOString() });

  return { user, users };
}

export function persistUsers(users) {
  writeJSON(STORAGE_KEYS.users, users);
}

export function persistClasses(classes) {
  writeJSON(STORAGE_KEYS.classes, classes);
}

export function persistSessionSetups(sessionSetups) {
  writeJSON(STORAGE_KEYS.sessionSetups, sessionSetups);
}

export function logout() {
  window.localStorage.removeItem(STORAGE_KEYS.session);
}
