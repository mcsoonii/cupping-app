import { screenByTab, tabByScreen } from '../app/routes.js';

const tabs = [
  { id: 'classes', label: 'Classes', icon: GridIcon },
  { id: 'session', label: 'Session', icon: TargetIcon },
  { id: 'chat', label: 'Chat', icon: ChatIcon },
  { id: 'archive', label: 'Archive', icon: ArchiveIcon },
  { id: 'profile', label: 'Profile', icon: ProfileIcon },
];

export function BottomNav({ screen, onNavigate }) {
  const active = tabByScreen[screen] || 'classes';

  return (
    <nav className="bottom-nav" aria-label="Primary">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const selected = tab.id === active;
        return (
          <button key={tab.id} className={selected ? 'active' : ''} type="button" onClick={() => onNavigate(screenByTab[tab.id])}>
            <Icon active={selected} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function GridIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {[2, 12].map((x) => [2, 12].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />))}
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="11" cy="11" r="2" fill="currentColor" />
      <path d="M11 4v4M11 14v4M4 11h4M14 11h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M3 3h16a1 1 0 011 1v10a1 1 0 01-1 1H7l-4 3.5V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function ArchiveIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 8h10M6 12h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 19c1.2-3.8 3.5-5.7 7-5.7s5.8 1.9 7 5.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
