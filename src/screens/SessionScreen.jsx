import { Avatar } from '../components/AvatarStack.jsx';
import { CuppingTimer } from '../components/CuppingTimer.jsx';

export function SessionScreen({ activeClass, users, samples, scoreColor, timerPresets, setActiveSample, onNavigate }) {
  const participantIds = activeClass?.participants || [];

  return (
    <div className="scroll-page">
      <div className="live-row">
        <i />
        <span><strong>{participantIds.length} </strong>participants active</span>
        <code>14:32</code>
      </div>

      <CuppingTimer presets={timerPresets} />

      <section className="panel">
        <div className="progress-meta">
          <span>Progress</span>
          <span>3 / 6 samples</span>
        </div>
        <div className="progress-bar"><span style={{ width: '50%' }} /></div>
        <div className="sample-grid">
          {samples.map((sample) => (
            <button key={sample.id} className={`sample-tile ${sample.status}`} type="button" onClick={() => {
              setActiveSample(sample.id);
              onNavigate(sample.status === 'pending' ? 'samples' : 'evaluation');
            }}>
              <strong>{sample.id}</strong>
              {sample.score && <span style={{ color: scoreColor(sample.score) }}>{sample.score.toFixed(1)}</span>}
            </button>
          ))}
        </div>
      </section>

      <div className="page-pad tight">
        <button className="primary-action" type="button" onClick={() => onNavigate('samples')}><b>C</b> Continue Evaluation</button>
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
          const done = [3, 3, 2, 2, 1][index] || 0;
          return (
            <div className="participant-row" key={userId}>
              <Avatar initials={user?.initials || '?'} index={index} />
              <span>{user?.displayName || 'Participant'}{userId === activeClass.hostUserId ? ' · Host' : ''}</span>
              <strong>{done}/6</strong>
            </div>
          );
        })}
      </section>
    </div>
  );
}
