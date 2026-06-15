import { useState } from 'react';
import { AppShell } from '../components/AppShell.jsx';
import { FlavorPicker } from '../components/FlavorPicker.jsx';
import { attrs, classChatRooms, classes as initialClasses, history, sampleThreads, samples, timerPresets, users as initialUsers } from '../data/mockData.js';
import { ArchiveScreen } from '../screens/ArchiveScreen.jsx';
import { LoginScreen, ProfileSetupScreen, SignupScreen, WelcomeScreen } from '../screens/AuthScreens.jsx';
import { ChatScreen } from '../screens/ChatScreen.jsx';
import { ClassesScreen } from '../screens/ClassesScreen.jsx';
import { EvaluationScreen } from '../screens/EvaluationScreen.jsx';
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

function initialsFor(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'Y';
}

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [users, setUsers] = useState(initialUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [accountDraft, setAccountDraft] = useState({ emailOrPhone: '', password: '', displayName: '', country: 'United States', experienceLevel: 'Intermediate' });
  const [classes, setClasses] = useState(initialClasses);
  const [activeClassId, setActiveClassId] = useState('c1');
  const [inviteCode, setInviteCode] = useState('');
  const [inviteStatus, setInviteStatus] = useState('');
  const [activeSample, setActiveSample] = useState('C');
  const [activeThreadId, setActiveThreadId] = useState('thread-c1-B');
  const [scores, setScores] = useState(initialScores);
  const [qualities, setQualities] = useState({ acidity: 'Bright', body: 'Round' });
  const [selectedFlavors, setSelectedFlavors] = useState([
    { name: 'Black Cherry', intensity: 2 },
    { name: 'Dark Chocolate', intensity: 3 },
    { name: 'Bergamot', intensity: 1 },
  ]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [picker, setPicker] = useState({ search: '', category: null, subcategory: null });

  const total = (Object.values(scores).reduce((sum, value) => sum + value, 0) + 36).toFixed(2);
  const scoreColor = (score) => !score ? 'var(--text-3)' : score >= 85 ? 'var(--olive)' : score >= 80 ? 'var(--amber)' : 'rgba(200,80,70,0.9)';

  function navigate(next) {
    setScreen(next);
  }

  function updateAccountDraft(field, value) {
    setAccountDraft((current) => ({ ...current, [field]: value }));
  }

  function startSignup() {
    setAccountDraft((current) => ({
      ...current,
      displayName: current.emailOrPhone.includes('@') ? current.emailOrPhone.split('@')[0] : '',
    }));
    setScreen('profile');
  }

  function finishProfile() {
    const id = `u${Date.now()}`;
    const displayName = accountDraft.displayName.trim() || 'Guest Cupper';
    const nextUser = {
      id,
      emailOrPhone: accountDraft.emailOrPhone || 'guest@example.com',
      displayName,
      country: accountDraft.country,
      experienceLevel: accountDraft.experienceLevel,
      profileImage: null,
      initials: initialsFor(displayName),
    };

    setUsers((current) => ({ ...current, [id]: nextUser }));
    setCurrentUser(nextUser);
    setClasses((current) => current.map((cls) => cls.id === 'c1' && !cls.participants.includes(id)
      ? { ...cls, participants: [...cls.participants, id] }
      : cls));
    setScreen('classes');
  }

  function login() {
    const found = Object.values(users).find((user) => user.emailOrPhone === accountDraft.emailOrPhone) || users.u5;
    setCurrentUser(found);
    setScreen('classes');
  }

  function openClass(cls) {
    setActiveClassId(cls.id);
    setScreen(cls.status === 'active' || cls.status === 'upcoming' ? 'session' : 'results');
  }

  function joinClass() {
    const normalized = inviteCode.trim().toUpperCase();
    const match = classes.find((cls) => normalized.includes(cls.inviteCode));

    if (!match) {
      setInviteStatus('Invite not found. Try LOT12A.');
      return;
    }

    setClasses((current) => current.map((cls) => cls.id === match.id && !cls.participants.includes(currentUser.id)
      ? { ...cls, participants: [...cls.participants, currentUser.id] }
      : cls));
    setActiveClassId(match.id);
    setInviteStatus(`Joined ${match.name}`);
    setInviteCode('');
    setScreen('session');
  }

  function openThread(threadId) {
    setActiveThreadId(threadId);
    setScreen('thread');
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

  const visibleClasses = classes
    .filter((cls) => currentUser && cls.participants.includes(currentUser.id))
    .map((cls) => ({
      ...cls,
      host: users[cls.hostUserId]?.displayName || 'Host',
      parts: cls.participants.map((userId) => users[userId]?.initials).filter(Boolean),
      role: cls.hostUserId === currentUser?.id ? 'host' : 'participant',
    }));
  const activeClass = classes.find((cls) => cls.id === activeClassId) || classes[0];
  const activeChatRoom = classChatRooms[activeClass.chatRoomId];
  const activeThread = sampleThreads[activeThreadId] || Object.values(sampleThreads)[0];

  const authScreens = {
    welcome: <WelcomeScreen onNavigate={navigate} />,
    signup: <SignupScreen form={accountDraft} onChange={updateAccountDraft} onSubmit={startSignup} onNavigate={navigate} />,
    login: <LoginScreen form={accountDraft} onChange={updateAccountDraft} onSubmit={login} onNavigate={navigate} />,
    profile: <ProfileSetupScreen form={accountDraft} onChange={updateAccountDraft} onSubmit={finishProfile} />,
  };

  const screens = {
    classes: <ClassesScreen classes={visibleClasses} currentUser={currentUser} inviteCode={inviteCode} inviteStatus={inviteStatus} scoreColor={scoreColor} onInviteCode={setInviteCode} onJoinClass={joinClass} onOpenClass={openClass} onNavigate={navigate} />,
    session: <SessionScreen activeClass={activeClass} users={users} samples={samples} scoreColor={scoreColor} timerPresets={timerPresets} setActiveSample={setActiveSample} onNavigate={navigate} />,
    setup: <SetupScreen onNavigate={navigate} />,
    samples: <SamplesScreen samples={samples} scoreColor={scoreColor} setActiveSample={setActiveSample} onNavigate={navigate} />,
    evaluation: <EvaluationScreen activeSample={activeSample} attrs={attrs} scores={scores} selectedFlavors={selectedFlavors} qualities={qualities} total={total} scoreColor={scoreColor} onScore={setScore} onQuality={setQuality} onRemoveFlavor={removeFlavor} onOpenFlavorPicker={() => setPickerOpen(true)} onNavigate={navigate} />,
    chat: <ChatScreen chatRoom={activeChatRoom} sampleThreads={sampleThreads} users={users} currentUser={currentUser} onOpenThread={openThread} />,
    thread: <ThreadScreen thread={activeThread} users={users} currentUser={currentUser} />,
    results: <ResultsScreen scoreColor={scoreColor} />,
    archive: <ArchiveScreen history={history} scoreColor={scoreColor} />,
  };

  return (
    <AppShell
      screen={screen}
      authMode={!currentUser}
      activeSample={activeSample}
      activeThreadSample={activeThread?.sampleId}
      onNavigate={navigate}
      overlay={pickerOpen && (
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
      {currentUser ? screens[screen] || screens.classes : authScreens[screen] || authScreens.welcome}
    </AppShell>
  );
}
