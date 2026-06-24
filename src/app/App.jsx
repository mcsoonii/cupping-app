import { useEffect, useState } from 'react';
import { AppShell } from '../components/AppShell.jsx';
import { FlavorPicker } from '../components/FlavorPicker.jsx';
import { analyticsByClass, attrs, classChatRooms as initialChatRooms, classes as initialClasses, evaluationRecords, history, samplesByClass, sampleThreads as initialSampleThreads, sessionSetups as initialSessionSetups, setupOptions, timerLogs, timerPresets, users as initialUsers } from '../data/mockData.js';
import { initializeLocalData, persistClasses, persistSessionSetups, persistUsers } from '../lib/authStore.js';
import { restoreAuthSession, signInWithPassword, signOut, signUpWithProfile, subscribeToAuthChanges, updateUserProfile } from '../lib/authService.js';
import { fetchClassRoomMessages, fetchThreadMessages, sendClassRoomMessage, sendThreadMessage, subscribeToClassRoomMessages, subscribeToThreadMessages } from '../lib/chatService.js';
import { fetchClassCollaboration, fetchMemberClasses, joinClassByInvite, revealClassSamples, subscribeToClassReveal } from '../lib/classService.js';
import { isSupabaseConfigured } from '../lib/supabaseClient.js';
import { hasErrors, validateLogin, validateProfile, validateSessionSetup, validateSignup } from '../lib/validation.js';
import { ArchiveScreen } from '../screens/ArchiveScreen.jsx';
import { LoginScreen, ProfileSetupScreen, SignupScreen, WelcomeScreen } from '../screens/AuthScreens.jsx';
import { ChatScreen } from '../screens/ChatScreen.jsx';
import { ClassesScreen } from '../screens/ClassesScreen.jsx';
import { EvaluationScreen } from '../screens/EvaluationScreen.jsx';
import { ProfileEditScreen } from '../screens/ProfileEditScreen.jsx';
import { ResultsScreen } from '../screens/ResultsScreen.jsx';
import { SamplesScreen } from '../screens/SamplesScreen.jsx';
import { SessionScreen } from '../screens/SessionScreen.jsx';
import { SetupScreen } from '../screens/SetupScreen.jsx';
import { ThreadScreen } from '../screens/ThreadScreen.jsx';
import './app.css';

const initialScores = {
  fragrance: 8,
  flavor: 8.25,
  aftertaste: 7.75,
  acidity: 8,
  body: 7.5,
  balance: 7.25,
  overall: 8.25,
};

const classScopedScreens = ['session', 'samples', 'evaluation', 'chat', 'thread', 'results'];
const PRIVATE_THREAD_NOTES_KEY = 'cupr.data.privateThreadNotes';
const CLASS_REVEALS_KEY = 'cupr.data.classReveals';

const emptyClass = {
  id: '',
  sessionId: '',
  chatRoomId: '',
  inviteCode: '',
  name: 'No class selected',
  hostUserId: '',
  date: '',
  status: 'upcoming',
  inputLevel: 'standard',
  samples: 0,
  done: 0,
  participants: [],
  role: 'participant',
};

function initialsFor(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'Y';
}

function mergeAuthUser(users, user) {
  return user ? { ...users, [user.id]: user } : users;
}

function isClassParticipant(cls, user) {
  return Boolean(user && cls?.participants?.includes(user.id));
}

function nextActiveClassId(memberClasses, currentClassId, user) {
  if (memberClasses.some((cls) => cls.id === currentClassId && isClassParticipant(cls, user))) {
    return currentClassId;
  }

  return memberClasses.find((cls) => isClassParticipant(cls, user))?.id || '';
}

function membershipRoleFor(cls, user) {
  if (!cls || !user) return 'participant';
  if (cls.hostUserId === user.id) return 'host';
  if (cls.adminUserIds?.includes(user.id)) return 'admin';
  return isSupabaseConfigured && ['host', 'admin'].includes(cls.role) ? cls.role : 'participant';
}

function messageDedupeKey(message) {
  if (!message) return '';
  if (message.id) return `id:${message.id}`;
  return `fallback:${message.userId || ''}:${message.createdAt || message.time || ''}:${message.text || ''}`;
}

function appendMessage(messages = [], message) {
  const key = messageDedupeKey(message);
  if (!key || messages.some((item) => messageDedupeKey(item) === key)) {
    return messages;
  }

  return [...messages, message];
}

function mergeMessages(messages = [], nextMessages = []) {
  return [...messages, ...nextMessages]
    .reduce((merged, message) => appendMessage(merged, message), [])
    .sort((a, b) => {
      if (!a.createdAt || !b.createdAt) return 0;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
}

function readPrivateThreadNotes() {
  try {
    const value = window.localStorage.getItem(PRIVATE_THREAD_NOTES_KEY);
    return value ? JSON.parse(value) : {};
  } catch {
    return {};
  }
}

function persistPrivateThreadNotes(notes) {
  window.localStorage.setItem(PRIVATE_THREAD_NOTES_KEY, JSON.stringify(notes));
}

function readClassReveals() {
  try {
    const value = window.localStorage.getItem(CLASS_REVEALS_KEY);
    return value ? JSON.parse(value) : {};
  } catch {
    return {};
  }
}

function persistClassReveals(reveals) {
  window.localStorage.setItem(CLASS_REVEALS_KEY, JSON.stringify(reveals));
}

function revealFromClass(cls) {
  return cls?.revealedAt ? { revealedAt: cls.revealedAt, revealedBy: cls.revealedBy } : null;
}

function classHasBlindMode(cls, samples = [], evaluationRecordList = []) {
  if (!cls?.id) return false;
  if (typeof cls.blindMode === 'boolean') return cls.blindMode;
  if (evaluationRecordList.length > 0) {
    return evaluationRecordList.some((record) => record.blindMode !== false);
  }
  if (samples.some((sample) => typeof sample.blindMode === 'boolean')) {
    return samples.some((sample) => sample.blindMode !== false);
  }

  return cls.status !== 'past' && samples.length > 0;
}

function RevealConfirmSheet({ onCancel, onConfirm }) {
  return (
    <div className="sheet-backdrop" onClick={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="confirm-sheet">
        <div className="grabber" />
        <div className="sheet-head">
          <div>
            <h2>Reveal samples?</h2>
            <p>Sample identities, results, and sample discussions will become visible to participants. This cannot be undone.</p>
          </div>
        </div>
        <div className="confirm-actions">
          <button type="button" onClick={onCancel}>Cancel</button>
          <button type="button" onClick={onConfirm}>Reveal Samples</button>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authFieldErrors, setAuthFieldErrors] = useState({});
  const [profileSaveStatus, setProfileSaveStatus] = useState('');
  const [users, setUsers] = useState(initialUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [accountDraft, setAccountDraft] = useState({
    emailOrPhone: '',
    password: '',
    displayName: '',
    country: 'United States',
    regionCity: '',
    language: 'English',
    genderIdentity: 'Prefer not to say',
    ageBand: 'Prefer not to say',
    role: 'Enthusiast',
    experienceLevel: '1-3 years',
    certification: 'None',
  });
  const [classes, setClasses] = useState(isSupabaseConfigured ? [] : initialClasses);
  const [chatRooms, setChatRooms] = useState(isSupabaseConfigured ? {} : initialChatRooms);
  const [sampleThreads, setSampleThreads] = useState(isSupabaseConfigured ? {} : initialSampleThreads);
  const [sessionSetups, setSessionSetups] = useState(initialSessionSetups);
  const [activeClassId, setActiveClassId] = useState('c1');
  const [inviteCode, setInviteCode] = useState('');
  const [inviteStatus, setInviteStatus] = useState('');
  const [inviteError, setInviteError] = useState('');
  const [chatSendError, setChatSendError] = useState('');
  const [threadSendError, setThreadSendError] = useState('');
  const [privateThreadNotes, setPrivateThreadNotes] = useState(readPrivateThreadNotes);
  const [classReveals, setClassReveals] = useState(readClassReveals);
  const [setupErrors, setSetupErrors] = useState({});
  const [setupFormError, setSetupFormError] = useState('');
  const [activeSample, setActiveSample] = useState('C');
  const [activeThreadId, setActiveThreadId] = useState('thread-c1-B');
  const [scores, setScores] = useState(initialScores);
  const [qualities, setQualities] = useState({ acidity: 'Bright', body: 'Round' });
  const [selectedFlavors, setSelectedFlavors] = useState([
    { name: 'Black Cherry', intensity: 2 },
    { name: 'Dark Chocolate', intensity: 3 },
    { name: 'Bergamot', intensity: 1 },
  ]);
  const [revealConfirmOpen, setRevealConfirmOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [picker, setPicker] = useState({ search: '', category: null, subcategory: null });

  const total = (Object.values(scores).reduce((sum, value) => sum + value, 0) + 36).toFixed(2);
  const scoreColor = (score) => !score ? 'var(--text-3)' : score >= 85 ? 'var(--olive)' : score >= 80 ? 'var(--amber)' : 'rgba(200,80,70,0.9)';

  useEffect(() => {
    let active = true;
    let unsubscribe = () => {};

    async function restoreSession() {
      try {
        const localData = initializeLocalData({ initialUsers, initialClasses, initialSessionSetups });
        const { currentUser: restoredUser } = await restoreAuthSession();
        if (!active) return;

        const nextUsers = mergeAuthUser(localData.users, restoredUser);
        const memberClasses = restoredUser ? await fetchMemberClasses(restoredUser) : [];
        setUsers(nextUsers);
        setClasses(memberClasses);
        setActiveClassId((current) => nextActiveClassId(memberClasses, current, restoredUser));
        setSessionSetups(localData.sessionSetups);
        setCurrentUser(restoredUser);
        setScreen(restoredUser ? 'classes' : 'welcome');
        setAuthReady(true);

        unsubscribe = subscribeToAuthChanges((nextUser) => {
          if (!active) return;
          setCurrentUser(nextUser);
          setUsers((current) => mergeAuthUser(current, nextUser));
          if (nextUser) {
            fetchMemberClasses(nextUser).then((memberClasses) => {
              if (!active) return;
              setClasses(memberClasses);
              setActiveClassId((current) => nextActiveClassId(memberClasses, current, nextUser));
              persistClasses(memberClasses);
            }).catch((error) => setInviteError(error.message || 'Could not load classes.'));
          } else {
            setClasses([]);
            setActiveClassId('');
          }
          setScreen(nextUser ? 'classes' : 'welcome');
        });
      } catch (error) {
        if (!active) return;
        setAuthError(error.message || 'Could not restore your session.');
        setAuthReady(true);
      }
    }

    restoreSession();

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!authReady || !currentUser) return;

    let active = true;
    setUsers((current) => mergeAuthUser(current, currentUser));
    fetchMemberClasses(currentUser).then((memberClasses) => {
      if (!active) return;
      setClasses(memberClasses);
      setActiveClassId((current) => nextActiveClassId(memberClasses, current, currentUser));
      persistClasses(memberClasses);
    }).catch((error) => setInviteError(error.message || 'Could not load classes.'));

    return () => {
      active = false;
    };
  }, [authReady, currentUser]);

  useEffect(() => {
    if (!currentUser || !activeClassId) return;

    const memberClass = classes.find((cls) => cls.id === activeClassId && isClassParticipant(cls, currentUser));
    if (!memberClass) return;

    let active = true;
    let unsubscribeRealtime = () => {};
    fetchClassCollaboration(activeClassId).then(async (collaboration) => {
      if (!active) return;

      const threadIds = Object.values(collaboration.sampleThreads).map((thread) => thread.id);
      const unsubscribeRoom = subscribeToClassRoomMessages(collaboration.chatRoom?.id, (message) => {
        if (!active || message.roomId !== collaboration.chatRoom?.id) return;

        setChatRooms((current) => {
          const room = current[message.roomId];
          const baseRoom = room || collaboration.chatRoom;
          if (!baseRoom || baseRoom.classId !== activeClassId) return current;

          return {
            ...current,
            [message.roomId]: {
              ...baseRoom,
              ...room,
              messages: appendMessage(room?.messages || baseRoom.messages, message),
            },
          };
        });
      });
      const unsubscribeThreads = subscribeToThreadMessages(threadIds, (message) => {
        if (!active || !collaboration.sampleThreads[message.threadId]) return;

        setSampleThreads((current) => {
          const thread = current[message.threadId];
          const baseThread = thread || collaboration.sampleThreads[message.threadId];
          if (!baseThread || baseThread.classId !== activeClassId) return current;

          return {
            ...current,
            [message.threadId]: {
              ...baseThread,
              ...thread,
              messages: appendMessage(thread?.messages || baseThread.messages, message),
            },
          };
        });
      });

      unsubscribeRealtime = () => {
        unsubscribeRoom();
        unsubscribeThreads();
      };

      const roomMessages = collaboration.chatRoom
        ? await fetchClassRoomMessages(collaboration.chatRoom.id, collaboration.chatRoom.messages)
        : [];
      const threadsWithMessages = Object.fromEntries(await Promise.all(
        Object.entries(collaboration.sampleThreads).map(async ([threadId, thread]) => [
          threadId,
          {
            ...thread,
            messages: await fetchThreadMessages(thread.id, thread.messages),
          },
        ]),
      ));

      if (!active) return;

      if (collaboration.chatRoom) {
        setChatRooms((current) => ({
          ...current,
          [collaboration.chatRoom.id]: {
            ...collaboration.chatRoom,
            messages: mergeMessages(current[collaboration.chatRoom.id]?.messages, roomMessages),
          },
        }));
      }
      setSampleThreads((current) => {
        const nextThreads = { ...current };
        Object.entries(threadsWithMessages).forEach(([threadId, thread]) => {
          nextThreads[threadId] = {
            ...thread,
            messages: mergeMessages(current[threadId]?.messages, thread.messages),
          };
        });
        return nextThreads;
      });
      setUsers((current) => ({ ...current, ...collaboration.users }));
    }).catch((error) => setInviteError(error.message || 'Could not load class room.'));

    return () => {
      active = false;
      unsubscribeRealtime();
    };
  }, [activeClassId, classes, currentUser]);

  useEffect(() => {
    const activeClass = classes.find((cls) => cls.id === activeClassId && isClassParticipant(cls, currentUser));
    if (!activeClass) return undefined;

    return subscribeToClassReveal(activeClass.id, (reveal) => {
      setClasses((current) => current.map((cls) => cls.id === reveal.classId
        ? { ...cls, revealedAt: reveal.revealedAt, revealedBy: reveal.revealedBy }
        : cls));
    });
  }, [activeClassId, classes, currentUser]);

  function navigate(next) {
    setAuthError('');
    setScreen(next);
  }

  function updateAccountDraft(field, value) {
    setAccountDraft((current) => ({ ...current, [field]: value }));
    setAuthFieldErrors((current) => {
      if (!current[field]) return current;
      const { [field]: _removed, ...rest } = current;
      return rest;
    });
    setAuthError('');
  }

  function startSignup() {
    const fieldErrors = validateSignup(accountDraft);

    if (hasErrors(fieldErrors)) {
      setAuthFieldErrors(fieldErrors);
      setAuthError('Check the highlighted fields.');
      return;
    }

    setAuthFieldErrors({});
    setAuthError('');
    setAccountDraft((current) => ({
      ...current,
      displayName: current.emailOrPhone.includes('@') ? current.emailOrPhone.split('@')[0] : '',
    }));
    setScreen('profile');
  }

  async function finishProfile() {
    const fieldErrors = validateProfile(accountDraft);

    if (hasErrors(fieldErrors)) {
      setAuthFieldErrors(fieldErrors);
      setAuthError('Complete the required profile fields.');
      return;
    }

    const id = `u${Date.now()}`;
    const displayName = accountDraft.displayName.trim() || 'Guest Cupper';

    try {
      const user = await signUpWithProfile({
        draft: accountDraft,
        makeUser: () => ({
          id,
          emailOrPhone: accountDraft.emailOrPhone,
          displayName,
          country: accountDraft.country,
          regionCity: accountDraft.regionCity,
          language: accountDraft.language,
          genderIdentity: accountDraft.genderIdentity,
          ageBand: accountDraft.ageBand,
          role: accountDraft.role,
          experienceLevel: accountDraft.experienceLevel,
          certification: accountDraft.certification,
          profileCompleted: true,
          profileImage: null,
          initials: initialsFor(displayName),
        }),
      });
      const nextUsers = mergeAuthUser(users, user);
      const nextClasses = await fetchMemberClasses(user);

      setUsers(nextUsers);
      setCurrentUser(user);
      setClasses(nextClasses);
      persistClasses(nextClasses);
      setAuthFieldErrors({});
      setAuthError('');
      setScreen('classes');
    } catch (error) {
      setAuthError(error.message || 'Could not create account.');
    }
  }

  async function login() {
    const fieldErrors = validateLogin(accountDraft);

    if (hasErrors(fieldErrors)) {
      setAuthFieldErrors(fieldErrors);
      setAuthError('Check the highlighted fields.');
      return;
    }

    try {
      const found = await signInWithPassword(accountDraft);
      setCurrentUser(found);
      setAuthFieldErrors({});
      setAuthError('');
      setScreen('classes');
    } catch (error) {
      setAuthError(error.message || 'Could not log in.');
    }
  }

  async function logout() {
    try {
      await signOut();
      setCurrentUser(null);
      setAuthError('');
      setScreen('welcome');
    } catch (error) {
      setAuthError(error.message || 'Could not log out.');
    }
  }

  async function saveProfileEdit(nextProfile) {
    const displayName = nextProfile.displayName.trim() || currentUser.displayName;
    const nextUser = {
      ...currentUser,
      displayName,
      country: nextProfile.country,
      regionCity: nextProfile.regionCity,
      language: nextProfile.language,
      genderIdentity: nextProfile.genderIdentity,
      ageBand: nextProfile.ageBand,
      role: nextProfile.role,
      experienceLevel: nextProfile.experienceLevel,
      certification: nextProfile.certification,
      setupPreferences: nextProfile.setupPreferences,
      initials: initialsFor(displayName),
    };

    setProfileSaveStatus('Saving...');
    try {
      const savedUser = await updateUserProfile(nextUser);
      const mergedUser = { ...nextUser, ...savedUser, setupPreferences: nextUser.setupPreferences };
      const nextUsers = mergeAuthUser(users, mergedUser);
      setCurrentUser(mergedUser);
      setUsers(nextUsers);
      persistUsers(nextUsers);
      setProfileSaveStatus('Saved.');
    } catch (error) {
      setProfileSaveStatus(error.message || 'Could not save profile.');
    }
  }

  function openClass(cls) {
    if (!isClassParticipant(cls, currentUser)) {
      setInviteError('Join a class before opening that room.');
      setScreen('classes');
      return;
    }

    setActiveClassId(cls.id);
    const nextSamples = samplesByClass[cls.id] || [];
    setActiveSample(nextSamples.find((sample) => sample.status === 'active')?.id || nextSamples[0]?.id || 'A');
    setScreen(cls.status === 'active' || cls.status === 'upcoming' ? 'session' : 'results');
  }

  async function joinClass() {
    if (!inviteCode.trim()) {
      setInviteError('Enter an invite code or link.');
      setInviteStatus('');
      return;
    }

    try {
      const result = await joinClassByInvite(inviteCode, currentUser);
      const joinedClass = result.class;
      const nextClasses = classes.some((cls) => cls.id === joinedClass.id)
        ? classes.map((cls) => cls.id === joinedClass.id ? joinedClass : cls)
        : [...classes, joinedClass];

      setClasses(nextClasses);
      persistClasses(nextClasses);
      setActiveClassId(joinedClass.id);
      setActiveSample((samplesByClass[joinedClass.id] || [])[0]?.id || 'A');
      setInviteError('');
      setInviteStatus(result.alreadyJoined ? `Already joined ${joinedClass.name}` : `Joined ${joinedClass.name}`);
      setInviteCode('');
      setScreen(joinedClass.status === 'past' ? 'results' : 'session');
    } catch (error) {
      setInviteError(error.message || 'Invite not found.');
      setInviteStatus('');
    }
  }

  function updateInviteCode(value) {
    setInviteCode(value);
    setInviteError('');
    setInviteStatus('');
  }

  function validateActiveSetup() {
    const fieldErrors = validateSessionSetup(activeSetup, activeClass.inputLevel);
    setSetupErrors(fieldErrors);

    if (hasErrors(fieldErrors)) {
      setSetupFormError('Complete required setup fields before evaluation.');
      return false;
    }

    setSetupFormError('');
    return true;
  }

  function navigateWithSetupValidation(next) {
    if (classScopedScreens.includes(next) && !classes.some((cls) => cls.id === activeClassId && isClassParticipant(cls, currentUser))) {
      setInviteError('Join a class before opening that room.');
      setScreen('classes');
      return;
    }

    if ((next === 'samples' || next === 'evaluation') && !validateActiveSetup()) {
      setScreen('setup');
      return;
    }

    navigate(next);
  }

  function updateSessionSetup(field, value) {
    const key = `${activeClassId}:${currentUser.id}`;
    setSetupErrors((current) => {
      const relatedFields = ['grinderBrand', 'grinderModel'].includes(field) ? ['grinderBrand', 'grinderModel'] : [field];
      if (!relatedFields.some((item) => current[item])) return current;
      const rest = { ...current };
      relatedFields.forEach((item) => {
        delete rest[item];
      });
      return rest;
    });
    setSetupFormError('');
    setSessionSetups((current) => {
      const next = {
        ...current,
        [key]: {
          ...(current[key] || { classId: activeClassId, userId: currentUser.id, waterChemistry: {}, timing: {} }),
          [field]: value,
        },
      };
      persistSessionSetups(next);
      return next;
    });
  }

  function updateSessionNested(group, field, value) {
    const key = `${activeClassId}:${currentUser.id}`;
    setSetupErrors((current) => {
      if (!current[field]) return current;
      const { [field]: _removed, ...rest } = current;
      return rest;
    });
    setSetupFormError('');
    setSessionSetups((current) => {
      const next = {
        ...current,
        [key]: {
          ...(current[key] || { classId: activeClassId, userId: currentUser.id, waterChemistry: {}, timing: {} }),
          [group]: {
            ...((current[key] || {})[group] || {}),
            [field]: value,
          },
        },
      };
      persistSessionSetups(next);
      return next;
    });
  }

  function submitSetup() {
    if (validateActiveSetup()) {
      setScreen('samples');
    }
  }

  function openThread(threadId) {
    const thread = sampleThreads[threadId];
    const activeClass = classes.find((cls) => cls.id === activeClassId && isClassParticipant(cls, currentUser));
    if (!activeClass || thread?.classId !== activeClass.id) {
      setInviteError('Join a class before opening that room.');
      setScreen('classes');
      return;
    }

    setActiveThreadId(threadId);
    setScreen('thread');
  }

  async function sendActiveClassMessage(text) {
    const activeClass = classes.find((cls) => cls.id === activeClassId && isClassParticipant(cls, currentUser));
    const room = activeClass ? chatRooms[activeClass.chatRoomId] || Object.values(chatRooms).find((item) => item.classId === activeClass.id) : null;

    setChatSendError('');

    if (!activeClass || !room) {
      const message = 'Join a class before opening that room.';
      setChatSendError(message);
      throw new Error(message);
    }

    try {
      const message = await sendClassRoomMessage(room.id, text, currentUser);
      setChatRooms((current) => ({
        ...current,
        [room.id]: {
          ...room,
          messages: appendMessage(current[room.id]?.messages || room.messages, message),
        },
      }));
      setChatSendError('');
    } catch (error) {
      setChatSendError(error.message || 'Could not send message.');
      throw error;
    }
  }

  async function sendActiveThreadMessage(text) {
    const activeClass = classes.find((cls) => cls.id === activeClassId && isClassParticipant(cls, currentUser));
    const selectedThread = sampleThreads[activeThreadId];
    const thread = selectedThread?.classId === activeClass?.id
      ? selectedThread
      : Object.values(sampleThreads).find((item) => item.classId === activeClass?.id);

    setThreadSendError('');

    if (activeClassBlindLocked) {
      const message = 'Sample discussion is locked until reveal.';
      setThreadSendError(message);
      throw new Error(message);
    }

    if (!activeClass || !thread || thread.classId !== activeClass.id) {
      const message = 'Join a class before opening that room.';
      setThreadSendError(message);
      throw new Error(message);
    }

    try {
      const message = await sendThreadMessage(thread.id, text, currentUser);
      setSampleThreads((current) => ({
        ...current,
        [thread.id]: {
          ...thread,
          messages: appendMessage(current[thread.id]?.messages || thread.messages, message),
        },
      }));
      setThreadSendError('');
    } catch (error) {
      setThreadSendError(error.message || 'Could not send message.');
      throw error;
    }
  }

  function setScore(id, value) {
    setScores((current) => ({ ...current, [id]: value }));
  }

  function setQuality(attrId, quality) {
    setQualities((current) => ({ ...current, [attrId === 'acidity' ? 'acidity' : 'body']: quality }));
  }

  function toggleFlavor(name) {
    setSelectedFlavors((current) => current.some((flavor) => flavor.name === name)
      ? current.filter((flavor) => flavor.name !== name)
      : [...current, { name, intensity: 2 }]);
  }

  function setFlavorIntensity(name, intensity) {
    setSelectedFlavors((current) => current.map((flavor) => flavor.name === name ? { ...flavor, intensity } : flavor));
  }

  function removeFlavor(name) {
    setSelectedFlavors((current) => current.filter((flavor) => flavor.name !== name));
  }

  function requestRevealActiveClass() {
    if (!activeClass.id || !currentUser || !canRevealActiveClass) return;
    setRevealConfirmOpen(true);
  }

  async function revealActiveClass() {
    if (!activeClass.id || !currentUser) return;

    try {
      const reveal = await revealClassSamples(activeClass.id, currentUser);
      setClasses((current) => current.map((cls) => cls.id === reveal.classId
        ? { ...cls, revealedAt: reveal.revealedAt, revealedBy: reveal.revealedBy }
        : cls));

      if (!isSupabaseConfigured) {
        setClassReveals((current) => {
          const next = {
            ...current,
            [reveal.classId]: {
              revealedAt: reveal.revealedAt,
              revealedBy: reveal.revealedBy,
            },
          };
          persistClassReveals(next);
          return next;
        });
      }
    } catch (error) {
      setInviteError(error.message || 'Could not reveal samples.');
    }
  }

  async function confirmRevealActiveClass() {
    setRevealConfirmOpen(false);
    await revealActiveClass();
  }

  function updatePrivateThreadNote(key, value) {
    if (!key) return;

    setPrivateThreadNotes((current) => {
      const next = { ...current, [key]: value };
      persistPrivateThreadNotes(next);
      return next;
    });
  }

  const visibleClasses = classes
    .filter((cls) => isClassParticipant(cls, currentUser))
    .map((cls) => ({
      ...cls,
      host: users[cls.hostUserId]?.displayName || 'Host',
      parts: cls.participants.map((userId) => users[userId]?.initials).filter(Boolean),
      role: membershipRoleFor(cls, currentUser),
      inputLevel: cls.inputLevel || 'standard',
    }));
  const activeClass = visibleClasses.find((cls) => cls.id === activeClassId) || visibleClasses[0] || emptyClass;
  const activeSamples = samplesByClass[activeClass.id] || [];
  const activeSampleRecord = activeSamples.find((sample) => sample.id === activeSample) || activeSamples[0];
  const activeEvaluation = currentUser ? evaluationRecords[`${activeClass.id}:${activeSample}:${currentUser.id}`] : null;
  const activeSetupKey = currentUser ? `${activeClass.id}:${currentUser.id}` : '';
  const activeSetup = sessionSetups[activeSetupKey] || {};
  const activeAnalytics = analyticsByClass[activeClass.id] || null;
  const activeClassReveal = revealFromClass(activeClass) || (!isSupabaseConfigured ? classReveals[activeClass.id] : null);
  const activeClassEvaluationRecords = Object.values(evaluationRecords).filter((record) => record.classId === activeClass.id);
  const activeClassHasBlindMode = isSupabaseConfigured
    ? activeClass.blindMode === true
    : classHasBlindMode(activeClass, activeSamples, activeClassEvaluationRecords);
  const localEvaluationReveal = activeClassEvaluationRecords.some((record) => record.blindMode !== false && record.revealTime);
  const activeClassBlindLocked = activeClassHasBlindMode && !activeClassReveal && (
    isSupabaseConfigured ? true : !localEvaluationReveal
  );
  const activeEvaluationWithReveal = activeEvaluation && activeClassReveal
    ? { ...activeEvaluation, revealTime: activeClassReveal.revealedAt, revealedBy: activeClassReveal.revealedBy }
    : activeEvaluation;
  const canRevealActiveClass = Boolean(
    currentUser
    && activeClassBlindLocked
    && ['host', 'admin'].includes(membershipRoleFor(activeClass, currentUser)),
  );
  const activeChatRoom = chatRooms[activeClass.chatRoomId] || Object.values(chatRooms).find((room) => room.classId === activeClass.id);
  const activeThread = sampleThreads[activeThreadId]?.classId === activeClass.id
    ? sampleThreads[activeThreadId]
    : Object.values(sampleThreads).find((thread) => thread.classId === activeClass.id);
  const activePrivateNoteKey = currentUser && activeThread ? `${currentUser.id}:${activeThread.id}` : '';
  const activePrivateNote = activePrivateNoteKey ? privateThreadNotes[activePrivateNoteKey] || '' : '';

  const authScreens = {
    welcome: <WelcomeScreen onNavigate={navigate} />,
    signup: <SignupScreen form={accountDraft} error={authError} fieldErrors={authFieldErrors} onChange={updateAccountDraft} onSubmit={startSignup} onNavigate={navigate} />,
    login: <LoginScreen form={accountDraft} error={authError} fieldErrors={authFieldErrors} onChange={updateAccountDraft} onSubmit={login} onNavigate={navigate} />,
    profile: <ProfileSetupScreen form={accountDraft} error={authError} fieldErrors={authFieldErrors} onChange={updateAccountDraft} onSubmit={finishProfile} />,
  };

  const screens = {
    classes: <ClassesScreen classes={visibleClasses} currentUser={currentUser} inviteCode={inviteCode} inviteStatus={inviteStatus} inviteError={inviteError} scoreColor={scoreColor} onInviteCode={updateInviteCode} onJoinClass={joinClass} onLogout={logout} onOpenClass={openClass} onNavigate={navigate} />,
    session: <SessionScreen activeClass={activeClass} users={users} samples={activeSamples} scoreColor={scoreColor} timerPresets={timerPresets} blindLocked={activeClassBlindLocked} canReveal={canRevealActiveClass} revealedAt={activeClassReveal?.revealedAt} revealedBy={activeClassReveal?.revealedBy} onReveal={requestRevealActiveClass} setActiveSample={setActiveSample} onNavigate={navigateWithSetupValidation} />,
    setup: <SetupScreen setup={activeSetup} setupOptions={setupOptions} errors={setupErrors} formError={setupFormError} onSetupChange={updateSessionSetup} onNestedChange={updateSessionNested} onSubmit={submitSetup} onNavigate={navigate} />,
    samples: <SamplesScreen activeClass={activeClass} samples={activeSamples} blindModeActive={activeClassHasBlindMode} blindLocked={activeClassBlindLocked} canReveal={canRevealActiveClass} revealedAt={activeClassReveal?.revealedAt} revealedBy={activeClassReveal?.revealedBy} users={users} scoreColor={scoreColor} setActiveSample={setActiveSample} onNavigate={navigate} onReveal={requestRevealActiveClass} />,
    evaluation: <EvaluationScreen activeClass={activeClass} activeSample={activeSample} sample={activeSampleRecord} evaluation={activeEvaluationWithReveal} blindLocked={activeClassBlindLocked} attrs={attrs} scores={scores} selectedFlavors={selectedFlavors} qualities={qualities} total={total} scoreColor={scoreColor} onScore={setScore} onQuality={setQuality} onRemoveFlavor={removeFlavor} onOpenFlavorPicker={() => setPickerOpen(true)} onNavigate={navigate} />,
    chat: <ChatScreen chatRoom={activeChatRoom} sampleThreads={sampleThreads} users={users} currentUser={currentUser} sendError={chatSendError} onClearSendError={() => setChatSendError('')} onOpenThread={openThread} onSendMessage={sendActiveClassMessage} />,
    thread: <ThreadScreen thread={activeThread} users={users} currentUser={currentUser} blindLocked={activeClassBlindLocked} privateNote={activePrivateNote} onPrivateNoteChange={(value) => updatePrivateThreadNote(activePrivateNoteKey, value)} sendError={threadSendError} onClearSendError={() => setThreadSendError('')} onSendMessage={sendActiveThreadMessage} />,
    results: <ResultsScreen activeClass={activeClass} analytics={activeAnalytics} timerLog={timerLogs[activeClass.id] || []} users={users} currentUser={currentUser} scoreColor={scoreColor} blindLocked={activeClassBlindLocked} />,
    archive: <ArchiveScreen history={history} scoreColor={scoreColor} />,
    profile: <ProfileEditScreen currentUser={currentUser} saveStatus={profileSaveStatus} onSave={saveProfileEdit} />,
  };

  return (
    <AppShell
      screen={screen}
      authMode={!currentUser}
      activeSample={activeSample}
      activeThreadSample={activeThread?.sampleId}
      onNavigate={navigateWithSetupValidation}
      overlay={revealConfirmOpen
        ? <RevealConfirmSheet onCancel={() => setRevealConfirmOpen(false)} onConfirm={confirmRevealActiveClass} />
        : pickerOpen && (
          <FlavorPicker
            state={picker}
            selectedFlavors={selectedFlavors}
            onClose={() => {
              setPickerOpen(false);
              setPicker({ search: '', category: null, subcategory: null });
            }}
            onSearch={(search) => setPicker({ search, category: null, subcategory: null })}
            onCategory={(category) => setPicker({ search: '', category, subcategory: null })}
            onSubcategory={(subcategory) => setPicker((current) => ({ ...current, subcategory }))}
            onToggleFlavor={toggleFlavor}
            onSetIntensity={setFlavorIntensity}
            onRemoveFlavor={removeFlavor}
          />
        )}
    >
      {!authReady
        ? <div className="auth-screen auth-loading">Restoring session...</div>
        : currentUser ? screens[screen] || screens.classes : authScreens[screen] || authScreens.welcome}
    </AppShell>
  );
}
