import { Avatar } from '../components/AvatarStack.jsx';

export function SessionScreen({ samples, scoreColor, setActiveSample, onNavigate }) {
  return (
    <div className="scroll-page">
      <div className="live-row">
        <i />
        <span><strong>4 </strong>participants active</span>
        <code>14:32</code>
      </div>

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
        <button type="button" onClick={() => onNavigate('chat')}>Chat</button>
        <button type="button" onClick={() => onNavigate('results')}>Results</button>
        <button type="button" onClick={() => onNavigate('setup')}>Setup</button>
      </div>

      <section className="panel">
        <div className="section-label in-panel">Participants</div>
        {['James T.', 'Mei L.', 'Arjun P.', 'Sofia C.'].map((name, index) => {
          const done = [3, 3, 2, 2][index];
          const initials = ['JT', 'ML', 'AP', 'SC'][index];
          return (
            <div className="participant-row" key={name}>
              <Avatar initials={initials} index={index} />
              <span>{name}{index === 0 ? ' · Host' : ''}</span>
              <strong>{done}/6</strong>
            </div>
          );
        })}
      </section>
    </div>
  );
}
