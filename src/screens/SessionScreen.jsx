import { Avatar } from '../components/AvatarStack.jsx';
import { CuppingTimer } from '../components/CuppingTimer.jsx';

export function SessionScreen({ activeClass, users, samples, scoreColor, timerPresets, blindLocked = false, canReveal = false, revealedAt = null, revealedBy = null, onReveal, setActiveSample, onNavigate }) {
  const participantIds = activeClass?.participants || [];
  const completeCount = samples.filter((sample) => sample.status === 'complete').length;
  const activeOrNext = samples.find((sample) => sample.status === 'active') || samples.find((sample) => sample.status === 'pending') || samples[0];
  const progress = samples.length ? (completeCount / samples.length) * 100 : 0;
  const revealedByUser = users[revealedBy];

  return (
    <div className="scroll-page">
      <div className="live-row">
        <i />
        <span><strong>{participantIds.length} </strong>participants active</span>
        <code>14:32</code>
      </div>

      {(blindLocked || revealedAt) && (
        <section className="panel reveal-panel">
          <div>
            <span>{blindLocked ? 'Blind samples locked' : 'Samples revealed'}</span>
            <p>{blindLocked ? 'Metadata, results, and sample discussions unlock after host reveal.' : `Revealed by ${revealedByUser?.displayName || 'Host'}`}</p>
          </div>
          {canReveal && <button type="button" onClick={onReveal}>Reveal Samples</button>}
        </section>
      )}

      <CuppingTimer presets={timerPresets} />

      <section className="panel">
        <div className="progress-meta">
          <span>Progress</span>
          <span>{completeCount} / {samples.length} samples</span>
        </div>
        <div className="progress-bar"><span style={{ width: `${progress}%` }} /></div>
        <div className="sample-grid">
          {samples.map((sample) => (
            <button key={sample.id} className={`sample-tile ${sample.status}`} type="button" onClick={() => {
              setActiveSample(sample.id);
              onNavigate(sample.status === 'pending' ? 'samples' : 'evaluation');
            }}>
              <strong>{sample.id}</strong>
              {blindLocked && sample.score && <span>Hidden</span>}
              {!blindLocked && sample.score && <span style={{ color: scoreColor(sample.score) }}>{sample.score.toFixed(1)}</span>}
            </button>
          ))}
        </div>
      </section>

      <div className="page-pad tight">
        <button className="primary-action" type="button" onClick={() => {
          if (activeOrNext) setActiveSample(activeOrNext.id);
          onNavigate('samples');
        }}><b>{activeOrNext?.id || '-'}</b> Continue Evaluation</button>
      </div>

      <div className="quick-actions">
        <button type="button" onClick={() => onNavigate('chat')}>Class Chat</button>
        <button type="button" onClick={() => onNavigate('results')}>Results</button>
        <button type="button" onClick={() => onNavigate('setup')}>Setup</button>
      </div>

      <section className="panel">
        <div className="section-label in-panel">Participants</div>
        {participantIds.map((userId, index) => {
          const user = users[userId];
          const done = Math.min(completeCount + (index < 2 ? 1 : 0), samples.length);
          return (
            <div className="participant-row" key={userId}>
              <Avatar initials={user?.initials || '?'} index={index} />
              <span>{user?.displayName || 'Participant'}{userId === activeClass.hostUserId ? ' · Host' : ''}</span>
              <strong>{done}/{samples.length}</strong>
            </div>
          );
        })}
      </section>
    </div>
  );
}
