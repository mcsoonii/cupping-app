const STORAGE_KEYS = {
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

export function initializeLocalData({ initialUsers, initialClasses, initialSessionSetups }) {
  const users = normalizeUsers(readJSON(STORAGE_KEYS.users, initialUsers));
  const classes = readJSON(STORAGE_KEYS.classes, initialClasses);
  const sessionSetups = readJSON(STORAGE_KEYS.sessionSetups, initialSessionSetups);

  writeJSON(STORAGE_KEYS.users, users);
  writeJSON(STORAGE_KEYS.classes, classes);
  writeJSON(STORAGE_KEYS.sessionSetups, sessionSetups);

  return { users, classes, sessionSetups };
}

export function persistClasses(classes) {
  writeJSON(STORAGE_KEYS.classes, classes);
}

export function persistUsers(users) {
  writeJSON(STORAGE_KEYS.users, users);
}

export function persistSessionSetups(sessionSetups) {
  writeJSON(STORAGE_KEYS.sessionSetups, sessionSetups);
}
