const headerConfig = {
  classes: { title: 'Classes' },
  session: { title: 'Ethiopia Natural', sub: 'Lot 12A  ·  Live', back: false },
  setup: { title: 'Session Setup', sub: 'Calibration', back: true, backLabel: 'Session', target: 'session' },
  samples: { title: 'Blind Samples', back: true, backLabel: 'Session', target: 'session' },
  evaluation: { title: 'Sample', back: true, backLabel: 'Samples', target: 'samples' },
  chat: { title: 'Class Chat', back: true, backLabel: 'Session', target: 'session' },
  thread: { title: 'Sample B', sub: 'Discussion', back: true, backLabel: 'Chat', target: 'chat' },
  results: { title: 'Results', back: true, backLabel: 'Session', target: 'session' },
  archive: { title: 'Archive' },
  profile: { title: 'Profile', sub: 'Settings' },
};

export function Header({ screen, activeSample, activeThreadSample, onNavigate }) {
  const cfg = headerConfig[screen] || headerConfig.classes;
  const title = screen === 'evaluation' ? `Sample ${activeSample}` : screen === 'thread' ? `Sample ${activeThreadSample}` : cfg.title;

  return (
    <header className="app-header">
      <div className="header-copy">
        {cfg.back && (
          <button className="back-button" type="button" onClick={() => onNavigate(cfg.target)}>
            <svg width="5" height="9" viewBox="0 0 5 9" fill="none" aria-hidden="true">
              <path d="M4.5 1L1 4.5 4.5 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{cfg.backLabel}</span>
          </button>
        )}
        <h1>{title}</h1>
        {cfg.sub && <p>{cfg.sub}</p>}
      </div>
      {screen === 'classes' && (
        <button className="round-icon olive" type="button" onClick={() => onNavigate('setup')} aria-label="Host a new class">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </header>
  );
}
