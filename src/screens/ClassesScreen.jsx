import { AvatarStack } from '../components/AvatarStack.jsx';

export function ClassesScreen({ classes, currentUser, inviteCode, inviteStatus, inviteError, scoreColor, onInviteCode, onJoinClass, onLogout, onOpenClass, onNavigate }) {
  return (
    <div className="scroll-page">
      <section className="account-strip">
        <div>
          <span>Signed in</span>
          <strong>{currentUser.displayName}</strong>
          <em>{currentUser.country}</em>
        </div>
        <button type="button" onClick={onLogout}>Log out</button>
        <i>{currentUser.initials}</i>
      </section>

      <section className={`invite-panel ${inviteError ? 'has-error' : ''}`}>
        <div>
          <span>Join with invite</span>
          <p>Use a class code or link from your host.</p>
        </div>
        <div className="invite-row">
          <input value={inviteCode} aria-invalid={Boolean(inviteError)} onChange={(event) => onInviteCode(event.target.value)} placeholder="LOT12A" />
          <button type="button" onClick={onJoinClass}>Join</button>
        </div>
        {inviteError && <em className="invite-error">{inviteError}</em>}
        {!inviteError && inviteStatus && <em>{inviteStatus}</em>}
      </section>

      <div className="section-label">Your classes</div>
      {classes.map((cls, index) => {
        const isActive = cls.status === 'active';
        const isPast = cls.status === 'past';
        const label = isActive ? 'Live' : isPast ? 'Past' : 'Upcoming';
        const statusClass = isActive ? 'olive' : isPast ? 'muted' : 'amber';

        if (index === 0 && isActive) {
          return (
            <button key={cls.id} className="class-card featured" type="button" onClick={() => onOpenClass(cls)}>
              <span className="top-line" />
              <span className="pill olive">Live</span>
              <h2>{cls.name}</h2>
              <p>{cls.host} · {cls.date}</p>
              <div className="progress-meta">
                <span>Progress</span>
                <strong>{cls.done}/{cls.samples} samples</strong>
              </div>
              <div className="progress-bar"><span style={{ width: `${(cls.done / cls.samples) * 100}%` }} /></div>
              <div className="card-footer">
                <AvatarStack people={cls.parts} />
                <span className="continue-pill">Continue -&gt;</span>
              </div>
            </button>
          );
        }

        return (
          <button key={cls.id} className="class-card compact" type="button" onClick={() => onOpenClass(cls)}>
            <div className="card-head">
              <div>
                <h2>{cls.name}</h2>
                <p>{cls.host} · {cls.date}</p>
              </div>
              <span className={`pill ${statusClass}`}>{label}</span>
            </div>
            <div className="card-footer">
              <div className="inline-meta">
                <span><strong>{cls.samples}</strong> samples</span>
                {isPast && cls.avg && <span style={{ color: scoreColor(cls.avg), fontWeight: 700 }}>{cls.avg.toFixed(1)} <em>avg</em></span>}
              </div>
              <AvatarStack people={cls.parts} />
            </div>
          </button>
        );
      })}
      <div className="page-pad">
        <button className="dashed-action" type="button" onClick={() => onNavigate('setup')}>+ Host a New Class</button>
      </div>
    </div>
  );
}
